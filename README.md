# Voxxed Days Thessaloniki

Static version of the Voxxed Days Thessaloniki website, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it locally

```sh
npm install
npm run dev            # http://localhost:4321
```

## Where things live

| What | Where |
| --- | --- |
| Menu, hero text, event dates, footer links, Connect links | `src/data/site.json` |
| Homepage content: about, tracks, session types, tickets, sponsors, venue | `src/data/home.json` |
| Program committee (name, title, photo, bio) | `src/data/committee.json` |
| Sponsorships and Press Kit page content | `src/data/sponsorships.json`, `src/data/press-kit.json` |
| Text pages (FAQ, Code of Conduct, ...): one HTML file each, the file name is the URL | `src/content/pages/` |
| Text page titles | `src/data/pages.json` |
| Homepage layout | `src/pages/index.astro` |
| Header, footer, `<head>` | `src/layouts/Base.astro` |
| Colours, fonts, layout | `src/styles/global.css`, `src/styles/dark.css` |
| Images | `public/images/` |

Common edits:

- **New edition:** update `event` and `hero` in `src/data/site.json`. The countdown appears on the homepage automatically while `countdownTo` is in the future.
- **Ticket batch changes:** in `src/data/home.json`, a tier with an `href` shows a buy button and `"active": true` highlights it; a tier without an `href` shows its `cta` text as a disabled label.
- **New sponsor:** add `{ "name", "href", "logo" }` to the right group under `sponsors.groups` in `src/data/home.json` and put the logo in `public/images/sponsors/`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repository settings, set **Pages → Source** to **GitHub Actions**.
