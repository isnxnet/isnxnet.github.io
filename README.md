# Kevin Wu · Engineering portfolio

A static Astro portfolio for [isnxnet.github.io](https://isnxnet.github.io/). It uses TypeScript, Tailwind CSS, and Motion, with fonts and images served from the same site. Light and dark modes follow the system preference until the visitor selects a theme. Motion respects reduced-motion preferences.

## Run locally

Use Node.js 24 and npm. If you use a Node version manager, `.nvmrc` specifies the version used in GitHub Actions.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, usually `http://localhost:4321`.

```sh
npm run check    # Check Astro, TypeScript, and project content
npm run build    # Generate the static site in dist/
npm run preview  # Serve the production build locally
```

## Update the portfolio

| What to change | Where to edit |
| --- | --- |
| Education, interests, volunteer roles, activities, awards, skills, and contact links | `src/data/profile.ts` |
| Introductory and about copy | `src/pages/index.astro` |
| Projects and case studies | `src/content/projects/*.json` |
| Theme, typography, and layout | `src/styles/global.css` |
| Public résumé download | `public/kevin-wu-resume.pdf` and the `resume` path in `src/data/profile.ts` |

The profile follows the supplied résumé’s education, technical projects, skills, volunteer experience, awards, and activities sections. When the source résumé changes, update `src/data/profile.ts`, the relevant project entries, and the public PDF. The public copy includes email and profile links and omits the phone number.

### Add a project

1. Add a cover image to `src/assets/`.
2. Create `src/content/projects/your-project.json`. Its filename becomes the route `/projects/your-project/`.
3. Set `featured` to `true` to include it in the homepage grid. Lower `order` values appear first. All entries generate detail pages and appear in the next-project sequence.

```json
{
  "title": "Your project title",
  "category": "Project",
  "cover": "../../assets/your-project.webp",
  "coverAlt": "Describe what the cover image shows",
  "featured": true,
  "order": 7
}
```

Add a `summary` for the homepage and detail page, `sections` with `heading` and `paragraphs` fields for the case study, and `links` with `label` and `url` fields for public resources. For a hosted paper, place the PDF under `public/papers/` and give its URL as `/papers/filename.pdf`. Optional fields include `subtitle`, `period`, `coverCaption`, and `accent` (`mist`, `sand`, or `slate`). The existing covers are editorial illustrations. See `src/content.config.ts` for the full schema.

## Deploy to GitHub Pages

1. In the [repository’s Pages settings](https://github.com/isnxnet/isnxnet.github.io/settings/pages), select **GitHub Actions** under **Build and deployment → Source**.
2. Commit the source and push to `main`. The [deployment workflow](.github/workflows/deploy.yml) installs the locked dependencies, checks the project, builds `dist/`, and publishes it to GitHub Pages. You can also run the workflow manually from `main` in the **Actions** tab.
3. Open the successful workflow run for its deployment URL. The site is configured to serve from the root of `https://isnxnet.github.io/`.
