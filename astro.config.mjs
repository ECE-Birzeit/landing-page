// @ts-check
import { defineConfig } from 'astro/config';

// A static site for GitHub Pages at birzeit.me: every page builds to /<page>/index.html
export default defineConfig({
  site: 'https://birzeit.me',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // English only for now. The Arabic pages that lived under /ar/ are switched off (src/i18n/strings.ts keeps
  // their words); links to them land on the English page
  redirects: Object.fromEntries(['', 'labs/', 'schedules/', 'timetable/', 'calendar/', 'stats/'].map((p) => ['/ar/' + p, '/' + p])),
  devToolbar: { enabled: false }
});
