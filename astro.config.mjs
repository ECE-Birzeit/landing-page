// @ts-check
import { defineConfig } from 'astro/config';

// A static site for GitHub Pages at birzeit.me: every page builds to /<page>/index.html
export default defineConfig({
  site: 'https://birzeit.me',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // English at the root, Arabic under /ar/ (src/pages/ar/ renders the same page files; src/i18n has the words)
  i18n: { locales: ['en', 'ar'], defaultLocale: 'en', routing: { prefixDefaultLocale: false } },
  devToolbar: { enabled: false }
});
