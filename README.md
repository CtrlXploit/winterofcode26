# Winter of Code 9.0 (2026)

The original Cyber Labs event site, built as a static Astro page. The build keeps the original artwork, sections, project dialogs, and FAQs.

## Development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate `dist/` and `npm run preview` to preview the build. Any static host can serve `dist/`.

Edit the page in `src/pages/index.astro`, project briefs in `src/data/projects/`, and FAQs in `src/data/faq.json`.

Social and email icons are from [Font Awesome Free 5.5](https://fontawesome.com/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
