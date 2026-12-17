// Strings for the shared Logs components (LogEndpoint, LogRoutes, LogFinder, LogTiles,
// LogSource, LogVerify, LogTroubleshooting). English lives here; the other locales are in
// ./translations.ts. Components follow the page language, like <AgentPrompt>.

import { getLanguageFromURL } from '../../util';
import { LOG_CATEGORIES, type LogCategoryId, type LogRouteId } from './sources';
import { LOGS_TRANSLATIONS } from './translations';

export interface LogsUI {
	endpoint: {
		title: string;
		segLabel: string;
		cloud: string;
		selfHosted: string;
		domain: string;
		ingestKey: string;
		keyPlaceholder: string;
		copy: string;
		copied: string;
		pressCopy: string;
		copyCode: string;
		hint: string;
	};
	routes: Record<LogRouteId, { title: string; body: string }>;
	finder: {
		label: string;
		/** `{n}` is the number of sources. */
		placeholder: string;
		/** `{q}` is what the reader typed. */
		noMatch: string;
		/** `{n}` is the number of matching guides (1 / any other count). */
		countOne: string;
		countOther: string;
	};
	/** Line under a guide's title: which route the source sends through. */
	sourceVia: Record<LogRouteId, string>;
	trouble: {
		response: string;
		meaning: string;
		/** HTML, keyed by status code. */
		rows: Record<'401' | '404' | '413' | '429', string>;
	};
	/** HTML. `bodyDelayed`: the source delivers in batches (CloudWatch, Event Hubs, Pub/Sub). */
	verify: { body: string; bodyDelayed: string };
	categories: Record<LogCategoryId, string>;
	/** Source names that are not product names, keyed by source id. */
	sourceNames: Record<string, string>;
}

const VERIFY_EN =
	'Generate a few log lines, then open <strong>Observability → Logs</strong> in OpenReplay and filter by the service name you set. New records usually appear within a few seconds';

const en: LogsUI = {
	endpoint: {
		title: 'Your endpoint',
		segLabel: 'Where OpenReplay runs',
		cloud: 'Cloud',
		selfHosted: 'Self-hosted',
		domain: 'Domain',
		ingestKey: 'Ingest key',
		keyPlaceholder: 'Optional, fills in the examples',
		copy: 'Copy',
		copied: 'Copied',
		pressCopy: 'Press ⌘C',
		copyCode: 'Copy code',
		hint: 'Examples on this page use these values. The domain is remembered in this browser; the key is kept only until you close the tab.',
	},
	routes: {
		otlp: {
			title: 'OTLP over HTTP',
			body: 'SDKs, agents and platforms with an OpenTelemetry exporter send straight to the ingest endpoint.',
		},
		collector: {
			title: 'OpenTelemetry Collector',
			body: 'The collector reads files, journals and cloud log services, then exports over OTLP/HTTP.',
		},
		json: {
			title: 'JSON over HTTP',
			body: 'Tools without OTLP post plain JSON batches; Fluentd, Logstash and Vector use this.',
		},
	},
	finder: {
		label: 'Filter sources',
		placeholder: 'Filter {n} sources: Python, NGINX, Lambda…',
		noMatch: 'No guide matches “{q}”. The generic routes below cover most other sources.',
		countOne: '{n} guide',
		countOther: '{n} guides',
	},
	sourceVia: {
		otlp: 'Sends through the OTLP over HTTP',
		collector: 'Sends through the OpenTelemetry Collector',
		json: 'Sends through the JSON over HTTP',
	},
	trouble: {
		response: 'Response',
		meaning: 'Meaning and fix',
		rows: {
			'401': 'The key is missing, revoked or belongs to an inactive project. Send <code>Authorization: Bearer &lt;key&gt;</code>.',
			'404': 'The path is wrong, or traces or metrics are being sent. OpenReplay accepts logs only.',
			'413': 'A request is larger than 4 MiB. Lower the batch size or turn on gzip.',
			'429': 'The project is sending faster than its ingest rate. Exporters retry after the <code>Retry-After</code> delay; sustained 429s mean the rate needs raising.',
		},
	},
	verify: {
		body: `${VERIFY_EN}.`,
		bodyDelayed: `${VERIFY_EN} of the source delivering them.`,
	},
	categories: Object.fromEntries(LOG_CATEGORIES.map((c) => [c.id, c.title])) as Record<LogCategoryId, string>,
	sourceNames: {},
};

export const LOGS_UI: Record<string, LogsUI> = { en, ...LOGS_TRANSLATIONS };

/**
 * Strings and link helper for the page being rendered.
 * `href` keeps the reader in the page's language: `/logs/otlp` → `/fr/logs/otlp` on a French page.
 */
export function getLogsUI(pathname: string) {
	const urlLang = getLanguageFromURL(pathname);
	const lang = urlLang in LOGS_UI ? urlLang : 'en';
	return {
		lang,
		ui: LOGS_UI[lang],
		href: (path: string) => (lang === 'en' ? path : `/${lang}${path}`),
		sourceName: (source: { id: string; name: string }) => LOGS_UI[lang].sourceNames[source.id] ?? source.name,
	};
}

/** A sidebar label in every language, e.g. `{ en: 'Log shippers', fr: '…' }`. */
export function localizedLogsText(pick: (ui: LogsUI) => string | undefined, fallback: string) {
	const text: Record<string, string> = { en: fallback };
	for (const [lang, ui] of Object.entries(LOGS_UI)) {
		if (lang !== 'en') text[lang] = pick(ui) ?? fallback;
	}
	return text as { en: string } & Record<string, string>;
}
