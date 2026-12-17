import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";
import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';
import rehypeSlug from 'rehype-slug';
import rehypeAutoLink from 'rehype-autolink-headings';
import remarkGFM from 'remark-gfm';
import remarkSmarty from 'remark-smartypants';
import { toString } from 'hast-util-to-string';
import { h } from 'hastscript';
import { escape } from 'html-escaper';
import { astroSpoilers } from './integrations/astro-spoilers';
import { sitemap } from './integrations/sitemap';
import { rehypeTasklistEnhancer } from './plugins/rehype-tasklist-enhancer';
import { rehypeEnglishHeadingIds } from './plugins/rehype-english-heading-ids';
import { remarkFallbackLang } from './plugins/remark-fallback-lang';
import { remarkLocalizeLinks } from './plugins/remark-localize-links';
import { remarkCodeSnippets } from './integrations/astro-code-snippets';
import remarkDirective from 'remark-directive';
import remarkCopy from 'remark-copy-linked-files'
import dotenv from 'dotenv';

dotenv.config();

// DOCS_KEY is inlined into the client bundle (used by the AI chatbot). It comes from
// the env (CI secret in deploy.yml / local .env loaded above). In CI, fail loudly if
// it's missing rather than silently shipping an empty key; locally, fall back to ''.
const docsKey = process.env.DOCS_KEY;
if (!docsKey && process.env.CI) {
  throw new Error('DOCS_KEY is not set in CI — refusing to build the chatbot with an empty key.');
}
//import remarkCopyLinkedFiles from 'remark-copy-linked-files';

function addDefaultLayout() {
  // All remark and rehype plugins return a separate function
  return function (tree, file) {
    file.data.astro.frontmatter.layout = '~/layouts/MainLayout.astro';
    //file.data.astro.frontmatter.setup = AsideAsideAsideide.astro"; global.${AsideTagname} = ${AsideTagname};`
  };
}

const AnchorLinkIcon = h('svg', {
  width: 16,
  height: 16,
  version: 1.1,
  viewBox: '0 0 16 16',
  xlmns: 'http://www.w3.org/2000/svg'
}, h('path', {
  fillRule: 'evenodd',
  fill: 'currentcolor',
  d: 'M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z'
}));
const createSROnlyLabel = (text: string) => {
  const node = h('span.sr-only', `Section titled ${escape(text)}`);
  node.properties!['is:raw'] = true;
  return node;
};

// https://astro.build/config
export default defineConfig({
  site: 'https://docs.openreplay.com/',
  build: {
    // Render pages in parallel (default is 1). Speeds up the many
    // dynamic-route renders (i18n fallback pages, redirect stubs).
    concurrency: 4
  },
  legacy: {
    astroFlavoredMarkdown: true
  },
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'slack-dark',
      transformers: [{
        // ```yaml title="config.yaml" → <pre data-title="config.yaml">; redesign.css shows it in the block header.
        pre(node) {
          const title = this.options.meta?.__raw?.match(/title=["']([^"']+)["']/)?.[1];
          if (title) node.properties['data-title'] = title;
        }
      }]
    },
    remarkPlugins: [remarkCodeSnippets()]
  },



  integrations: [tailwind(), preact({
    compat: true
  }), sitemap(), mdx({
    remarkPlugins: [addDefaultLayout, remarkGFM, [remarkSmarty, {
      dashes: false
    }], remarkFallbackLang(), remarkLocalizeLinks(), remarkDirective,
[remarkCopy,{
      destinationDir: 'public/images',
      staticPath: 'images'
    } ]
    // These are here because setting custom plugins disables the default plugins
    ],

    // rehypeEnglishHeadingIds must run before rehypeSlug: translated headings get the
    // English page's ids so `#anchor` links work in every language.
    rehypePlugins: [rehypeEnglishHeadingIds(), rehypeSlug, [rehypeAutoLink, {
      properties: {
        class: 'anchor-link'
      },
      behavior: 'after',
      group: ({
        tagName
      }) => h(`div.heading-wrapper.level-${tagName}`, {
        tabIndex: -1
      }),
      content: heading => [h(`span.anchor-icon`, {
        ariaHidden: 'true'
      }, AnchorLinkIcon), createSROnlyLabel(toString(heading))]
    }], rehypeTasklistEnhancer()]
  }),
  //	astroAsides(),
  astroSpoilers()
  //	astroCodeSnippets()
  ],
  vite: {
    define: {
      'process.env.DOCS_KEY': JSON.stringify(docsKey ?? '')
    }
  }
});
