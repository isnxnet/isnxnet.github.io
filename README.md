# Kevin Wu · Engineering portfolio

[isnxnet.github.io](https://isnxnet.github.io/) is a static Astro site with TypeScript, Tailwind CSS and Motion. All fonts, screenshots, diagrams and PDFs are local. It needs no API keys or external services at runtime.

## Local development

Use Node.js 24 or newer. The GitHub Pages workflow uses the version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run the following before publishing.

```sh
npm run check
npm run build
npm run preview
```

Preview serves the static build from `dist/`. Rebuild after changes. Check the mobile menu, keyboard focus, theme switcher, project layout switcher, detail pages and PDF links.

## Editing

| Content | Location |
| --- | --- |
| Contact, education, technical skills, experience and awards | `src/data/profile.ts` |
| Intro, research list and About | `src/pages/index.astro` |
| Projects and studies | `src/content/projects/*.json` |
| Project validation | `src/content.config.ts` |
| Gallery and detail layout | `src/components/Projects.astro`, `src/components/ProjectCard.astro`, `src/pages/projects/[slug].astro` |
| Navigation, footer and metadata | `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`, `src/layouts/BaseLayout.astro` |
| Typography, breakpoints and colour variables | `src/styles/global.css` |
| Downloadable résumé and paper | `public/kevin-wu-resume.pdf`, `public/papers/` |

### Adding a project

1. Copy `src/content/projects/lenslab.json` to a new lowercase, hyphenated filename. Its filename becomes the URL segment under `/projects/`. Keep existing filenames stable to preserve incoming links.
2. Update the text, tools, dates, sections and links. Remove `status` when no label is needed. Only include verified work and public links.
3. Add web-ready screenshots to `src/assets/`. Include descriptive alt text and a caption for each image. The first image appears in the gallery. Detail pages place each screenshot before the corresponding section. Use `tint` of `sky` or `iris`.
4. Set `order` to a positive integer. The first three technical projects get larger previews. Remaining projects use compact rows. All entries get detail pages automatically.
5. Run both checks above. Keep private notes, personal files and credentials out of source assets, screenshots and the public directory.

The default visual is `screen`. Use `study` for a paper in Research. The custom `spectrum`, `storage` and `route` visuals belong to LightMap, SideNote and the Unity project.

## Artwork and interaction

- The hero uses a custom procedural halftone mountain print in `public/range.webp`. The terrain is illustrative. `Terrain.astro` colours its luminance mask to match the theme.
- LensLab and PaperWeb show the applications’ documented sample workspaces. SideNote uses its [plugin icon](https://github.com/isnxnet/codex-sidenote) and a diagram of local storage. The Unity diagram describes the level sequence.
- The LightMap gallery chart uses illustrative input. The detail page samples the [team’s spectrum map](https://github.com/loilipopi/LightMap) for a single frequency bin and shows a frame from the project demo. It does not access audio devices. License notices are in `public/lightmap-license.txt` and `public/sidenote-license.txt`.
- The theme follows the system until a visitor chooses one. The project layout lasts for the browser session. Reduced motion disables transitions and reveal animations.

## Publishing

Push to `main` in `isnxnet/isnxnet.github.io`. In Settings → Pages the source should be **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` installs locked dependencies, checks the project, builds it and deploys only `dist/`. Check the Actions run, then open the published site and verify the changed pages. Do not commit `dist/`, `.astro/` or `node_modules/`.
