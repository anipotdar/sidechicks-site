# kintsugi

Tiny, free, open-source fixes for the gaps big platforms ignore. Named after the Japanese art of mending cracks with gold. This is the code behind the site, live at [sidechicks-site.aniruddha-f1a.workers.dev](https://sidechicks-site.aniruddha-f1a.workers.dev).

Built with [Astro](https://astro.build). Static, no backend, no trackers. Live numbers come straight from the public GitHub API in the visitor's browser.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Needs Node 22 or newer.

## Fill in your details

Search the repo for `YOUR_` and replace each one. Nearly all of them live in two files:

| File | What to set |
|---|---|
| `src/config.ts` | GitHub username, BMC username, Substack name, X and LinkedIn handles, coffee and reader counts |
| `src/data/tools.ts` | StickStack's real launch date, repo and Chrome Web Store link |
| `src/pages/now.astro` | What you're building, learning and reading, plus the date |
| `LICENSE` | Your full name |

## How the pieces work

- **Hero:** cycles through the `gap` of every tool in `src/data/tools.ts`. Add a tool and the hero picks it up. Click the headline to skip ahead.
- **The shelf:** one row per tool from `src/data/tools.ts`. Statuses: `live`, `beta`, `building`, `next`.
- **Gap board:** reads open issues labelled `gap` in this repo, sorted by 👍. People pitch through the issue form in `.github/ISSUE_TEMPLATE/gap.yml`. Until there are pitches, the starter list in `src/data/gaps.ts` shows instead. **Create a `gap` label in the repo** so the template can apply it.
- **Newsletter:** the form hands the email to `<your-substack>.substack.com/subscribe` in a new tab, where the reader confirms.
- **Numbers:** GitHub stars are fetched live; coffees and readers come from `src/config.ts`.
- **Footer telemetry:** real load figures for each visitor, read from the browser's Performance API.
- **Night shift:** dark mode, remembered per visitor.

## Deploy free on Cloudflare Pages

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
3. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`.
4. Once you own a domain, go to Settings → Domains & Routes → add it, then update `url` in `src/config.ts` and `site` in `astro.config.mjs`.

Every push to `main` redeploys automatically.

## License

MIT. Take it, fork it, make it yours.
