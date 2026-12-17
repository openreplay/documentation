// Stage only the build files whose content differs from what is already in S3.
//
// `aws s3 sync` decides by size + mtime, and every build writes fresh files, so it
// re-uploaded all ~22k HTML pages on every deploy (4-6 min). This script compares
// each file's MD5 with the object's ETag instead and hard-links the files that
// differ into <outDir>/{assets,static,html}; deploy.yml uploads those directories.
//
// Usage: node scripts/select-changed-for-s3.mjs <distDir> <remoteListing.json> <outDir>
//   remoteListing.json: output of
//     aws s3api list-objects-v2 --bucket <bucket> --query 'Contents[].[Key,ETag]' --output json
//
// Files of 8 MiB and up are uploaded in parts, and S3 gives those an ETag of the
// form <md5 of the part md5s>-<part count> instead of the file's MD5. The script
// recomputes that form too, otherwise every large GIF is re-uploaded on each deploy.
//
// Anything that cannot be proven identical is staged for upload: a missing object,
// or an ETag in neither form (SSE-KMS, a different part size). A wrong guess
// therefore costs a redundant upload, never a stale page.

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const [distDir, listingFile, outDir] = process.argv.slice(2);
if (!distDir || !listingFile || !outDir) {
	console.error('Usage: select-changed-for-s3.mjs <distDir> <remoteListing.json> <outDir>');
	process.exit(2);
}

// An empty bucket makes the CLI print `null`.
const listing = JSON.parse(fs.readFileSync(listingFile, 'utf8')) ?? [];
if (!Array.isArray(listing)) {
	console.error(`${listingFile} is not a [Key, ETag] list; refusing to guess what is in S3.`);
	process.exit(1);
}
const remoteEtags = new Map(listing.map(([key, etag]) => [key, String(etag).replace(/"/g, '')]));

// Part size `aws s3 cp` uses for multipart uploads: the CLI default
// (multipart_chunksize), which deploy.yml does not override. If that setting ever
// changes, multipart ETags stop matching and those files simply upload again.
const PART_SIZE = 8 * 1024 * 1024;

const md5 = (buffer) => createHash('md5').update(buffer).digest();

/** ETag S3 assigns to an object uploaded in PART_SIZE parts. */
function multipartEtag(buffer) {
	const partDigests = [];
	for (let offset = 0; offset < buffer.length; offset += PART_SIZE) {
		partDigests.push(md5(buffer.subarray(offset, offset + PART_SIZE)));
	}
	return `${md5(Buffer.concat(partDigests)).toString('hex')}-${partDigests.length}`;
}

/** True only when the object's ETag proves S3 already holds exactly these bytes. */
function matchesRemote(buffer, etag) {
	if (!etag) return false;
	return etag.includes('-') ? etag === multipartEtag(buffer) : etag === md5(buffer).toString('hex');
}

/** Tiers mirror the Cache-Control tiers in deploy.yml. */
const tierOf = (key) =>
	key.startsWith('_astro/') ? 'assets' : key.endsWith('.html') ? 'html' : 'static';

const stats = {
	assets: { total: 0, changed: 0 },
	static: { total: 0, changed: 0 },
	html: { total: 0, changed: 0 },
};

fs.rmSync(outDir, { recursive: true, force: true });
for (const tier of Object.keys(stats)) fs.mkdirSync(path.join(outDir, tier), { recursive: true });

function stage(file, tier, key) {
	const target = path.join(outDir, tier, key);
	fs.mkdirSync(path.dirname(target), { recursive: true });
	try {
		fs.linkSync(file, target);
	} catch {
		// Different filesystem, or hard links unsupported.
		fs.copyFileSync(file, target);
	}
}

function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const file = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			walk(file);
			continue;
		}
		if (!entry.isFile()) continue;
		const key = path.relative(distDir, file).split(path.sep).join('/');
		const tier = tierOf(key);
		stats[tier].total++;
		if (matchesRemote(fs.readFileSync(file), remoteEtags.get(key))) continue;
		stats[tier].changed++;
		stage(file, tier, key);
	}
}
walk(distDir);

for (const [tier, { total, changed }] of Object.entries(stats)) {
	console.log(`${tier}: ${changed} of ${total} files to upload`);
}

// Let deploy.yml skip an upload step that has nothing to send.
if (process.env.GITHUB_OUTPUT) {
	const lines = Object.entries(stats).map(([tier, { changed }]) => `${tier}=${changed}\n`);
	fs.appendFileSync(process.env.GITHUB_OUTPUT, lines.join(''));
}
