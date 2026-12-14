// @ts-check
import { defineConfig } from 'astro/config';

// Change `site` once a custom domain is chosen.
export default defineConfig({
  site: 'https://play-integrity-modstand.pages.dev',
  trailingSlash: 'ignore',
  // External CSS only, so the CSP in public/_headers can forbid inline styles.
  build: { inlineStylesheets: 'never' },
  markdown: { syntaxHighlight: false },
  i18n: {
    defaultLocale: 'da',
    locales: ['da', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
