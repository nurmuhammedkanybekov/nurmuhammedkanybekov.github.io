# nurmuhammedkanybekov.github.io

My personal site: [nurmuhammedkanybekov.github.io](https://nurmuhammedkanybekov.github.io).
Built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the build
```

## Editing

All text lives in `src/data/site.ts`. Components only render it.

| I want to... | Do this |
| --- | --- |
| Change the hero | `hero`: the role, the italic line, the intro and the three "Now" items. |
| Change a big project | `work`: eyebrow, title, dek (the italic line), body, facts, image, caption, links. |
| Add a small project | Add an entry to `more`. |
| Change experience | `path`. Wrap a number in `<strong>` to set it in bold. `ladder` is the row of roles. |
| Add my CV | Put it at `public/resume.pdf`. Résumé links appear on the next build. |
| Change my photo | Replace `public/me.jpg` (square). |
| Replace a screenshot | Replace the file in `public/work/` (16:10, 1400 × 875). |
| Write a note | Copy `src/content/notes/_example.md`, drop the `_`, set `draft: false`. The Notes link and sitemap entry show up once one post exists. |

## How it looks

The site follows Nurissimo, the design I wrote for tdJamaat: an engraved page in gold, lit from one place.

- **Type:** Oranienbaum for names and titles, Source Serif 4 for reading, small capitals with wide spacing for labels.
- **Colour:** warm night by default, warm paper by day. Tokens are in `src/styles/global.css`; never hardcode a colour in a component.
- **Page:** flat, ruled with 1px hairlines. No rounded cards, no shadows. A section opens with a gold rule ending in a diamond (`SectionHead.astro`).
- **Diamonds** are the one shape: bullets, markers, the current role. Filled is now, outlined is done.
- **Ornaments** (the flag sun, the tunduk, the ram's horn border) are in `src/components/Ornament.astro`, thin and faint, and take their colour from `--accent`.
- **Words:** short sentences, plain facts, digits for numbers, no exclamation marks, no long dashes.

## Things to know

- GitHub Pages must be set to **Settings → Pages → Source: GitHub Actions**.
- The Remnant game lives in its own repo and is served at `/remnant`. Don't add a `public/remnant/` folder, it would shadow the game.
