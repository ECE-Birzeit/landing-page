<a href="https://birzeit.me"><img src="public/og.png" alt="ECE Hub, Birzeit University: lab manuals and schedules for ECE students." width="100%"></a>

# ECE Hub · birzeit.me

The site at [birzeit.me](https://birzeit.me) for students of the Department of Electrical & Computer Engineering at Birzeit University: the lab manuals, the weekly schedule of every course, instructor and room, free rooms, the academic calendar, and a timetable builder for registration.

**[Open birzeit.me](https://birzeit.me)** · [ENCS4110](https://encs4110.birzeit.me) · [ENCS4101](https://encs4101.birzeit.me) · [ENCS5150](https://encs5150.birzeit.me) · [ENCS5101](https://encs5101.birzeit.me)

## Run it locally

The site is built with [Astro](https://astro.build) (Node 22 or later):

```sh
git clone https://github.com/ECE-Birzeit/landing-page.git
cd landing-page
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # the finished site in dist/
npm run preview   # serve dist/
```

`/stats.json` is written by the deploy, so the numbers on the home and insights pages fall back to their defaults locally. Copy `https://birzeit.me/stats.json` into `dist/` (or `public/`) to see real ones.

## Project layout

| Path | Contents |
|:--|:--|
| `src/layouts/Base.astro` | What every page shares: the `<head>` (meta and link-preview tags, icons, fonts, analytics, the theme set before first paint), the header with the nav, the theme switch (it sends a `themechange` event that pages with theme-dependent drawings listen for), and the footer. Pages pass their title, description, path and nav item, add to the head through `slot="head"` and add footer links through `slot="footer"` |
| `src/components/Jump.astro` | The search box in the header (⌘K / Ctrl+K, or `/`): finds any page, lab, course, instructor or room and opens it; ⌘↵ on a course adds it to the timetable builder (`/timetable/?add=CODE`). Courses, instructors and rooms come from the bzu-course-catalog term file, loaded the first time the box opens; the last five picks are kept in `localStorage` under `ece-jump-recent` |
| `src/styles/base.css` | Shared styles: reset, the colour tokens for the light and dark themes (neutral paper, near-black ink, one green accent), type, the see-through header and the grey footer, and the parts every tool page uses (panels with a header bar, the week grid and its phone view, section tables, line icons, the one entrance animation). Geist for text and Fragment Mono for code; type steps of 11, 12, 13, 14, 16 and 18px; weights 400 to 600; spacing on a 4px grid |
| `src/pages/index.astro` | The home page at `/` (its words under `home` in `src/i18n/strings.ts`): one search box that opens the header's search; today's classes from the timetable pinned in the builder (`ece-pinned` in `localStorage`); the labs, each with a Continue link to the last experiment read there (from the `ece-last-<lab>` cookie); the schedule tools; the countdown to the next date from `calendar.json`; this semester's numbers; and the people who have contributed, read from GitHub at build time |
| `src/pages/labs/index.astro` | Every lab at `/labs/`, with search and filters for type, language and year, drawn from `public/labs/labs.json` |
| `src/pages/schedules/index.astro` | The weekly schedules at `/schedules/`: browse by instructor, course or room, with a sortable sections table. Reads the live JSON from [bzu-course-catalog](https://github.com/mabushelbaia/bzu-course-catalog) in the browser, so it stays current without redeploys. When the data is 7 or more days old, this page, Free rooms and the timetable builder say so |
| `src/pages/timetable/index.astro` | The timetable builder at `/timetable/`: pick courses and step through every combination of sections with no overlapping classes, with filters, per-section switches, a calendar (`.ics`) export and a shareable link. Choices are kept in `localStorage` under `ece-timetable` |
| `src/pages/rooms/index.astro` | Free rooms at `/rooms/`: every room with no class at the day and time picked, by building |
| `src/pages/s/` | Small share pages (`/s/course/encs4110/`, `/s/room/…`, `/s/instructor/…`) that give a schedule link its own preview, then send the visitor on. Built by `src/lib/share.ts` |
| `src/pages/404.astro` | The 404 page: moves old and guessable addresses on, and offers the search |
| `src/pages/widget/index.astro` | The semester as a small card for other sites to embed at `/widget/`: the teaching week, the bar to the exams and what's left (weeks of teaching, days to exams). No header, footer or analytics, and `noindex`. `?theme=light` or `?theme=dark` fixes the theme; `?transparent=1` drops the card's background and border |
| `src/pages/calendar/index.astro` | The academic calendar at `/calendar/`: every holiday, deadline, make-up day and exam period, month by month, with filters by kind and semester, what's coming up next, and a calendar (`.ics`) export of the dates shown. Reads `calendar.json` from [bzu-course-catalog](https://github.com/mabushelbaia/bzu-course-catalog) in the browser (from Ritaj's public academic calendar). `birzeit.ics.ts` builds the feed people subscribe to |
| `src/pages/stats/index.astro` | The insights page at `/stats/`, drawn from `/stats.json` |
| `public/` | Files served as they are: icons, `og.png` and its source `og.svg`, `sitemap.xml`, `robots.txt`, `CNAME`, `labs/labs.json`, the chart widgets in `assets/widgets.js` (shared by the home, insights and widget pages; `left()` writes the "9 weeks of teaching left · 66 days to exams" line), `assets/export.js` (the timetable builder's and weekly schedules' **Save image**, a landscape PNG of the week and its sections table laid out like the printed page, the switch to the light theme for **Print**, and **Copy link**), and the frozen old designs in `v1/`, `v2/` and `legacy/` |
| `scripts/stats.py` | Writes `/stats.json` during the deploy: manuals, experiments and code listings from the four lab repos, plus visitors from Google Analytics (keyless sign-in) counted from the semester's first teaching day |
| `.github/workflows/deploy.yml` | Builds the site, stamps the sitemap, writes `stats.json` and deploys to GitHub Pages |

The pages keep their scripts as plain JavaScript (`<script is:inline>`) and their styles as global CSS (`<style is:global>`), because most of what they style is drawn by those scripts at run time.

### Adding a lab

1. Add it to `public/labs/labs.json` (`id`, `code`, `name`, `url`, `pdf`, `setup`, `kind`, `langs`, `platform`, `boards`, `topics` and its `accent` colours for the light and dark theme) so it shows on `/labs/`.
2. To feature it on the home page, add it to the list in `src/lib/labs.ts` (`id`, code, name, board, experiment count, url) and add its accent colours to the `[data-lab=…]` rules in `src/styles/base.css`.
3. Add it to the structured data (`application/ld+json`) in `src/pages/index.astro` and its sitemap to `public/robots.txt`.
4. Add its repository to `LABS` in `scripts/stats.py`, so its experiments are counted.

### Versions

Old designs are frozen as plain files in `public/vN/` with `<meta name="robots" content="noindex">`, reachable at their folder but not linked from the site.

### Embedding the semester card

```html
<iframe src="https://birzeit.me/widget/" width="360" height="220" style="border:0" title="Birzeit semester"></iframe>
```

### Link preview

`public/og.png` is rendered from `public/og.svg` at 1200×630 in a browser engine, which loads Switzer from Fontshare.

## Contributing

[Open an issue](https://github.com/ECE-Birzeit/landing-page/issues/new/choose) or send a pull request. The [contributing guide](https://github.com/ECE-Birzeit/.github/blob/main/CONTRIBUTING.md) covers the rest.

## Branches

New features are tried on `dev` first: branch from `dev`, open the pull request into `dev`, and test it locally with `npm run dev`. `.github/workflows/check.yml` builds and tests every push to `dev` and every pull request, without deploying anything. When `dev` is ready, a pull request from `dev` into `main` ships it.

## Deployment

On every push to `main`, and once a day, `.github/workflows/deploy.yml` builds the site with Astro, writes the latest commit date into the sitemap, counts the platform into `stats.json`, tests the result and deploys `dist/` to GitHub Pages at [birzeit.me](https://birzeit.me). It then checks the live site, and puts the previous version back if it is broken; to go back by hand, use **Actions > Roll back**. The [pipeline guide](https://github.com/ECE-Birzeit/.github/blob/main/PIPELINE.md) covers both. The footer's "Updated" date is the latest commit's, read at build time.

## License

[MIT](LICENSE) © [Mohammad Abu-Shelbaia](https://mabushelbaia.com). The Birzeit University name and logo are the university's; they are not licensed here.

---

<sub>Part of [ECE Labs](https://birzeit.me) · Maintained by [Mohammad Abu-Shelbaia](https://mabushelbaia.com)</sub>
