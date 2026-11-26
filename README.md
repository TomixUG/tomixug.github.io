# Tomáš Soušek — Portfolio

A one-page personal portfolio built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com). Fully static, no client-side framework,
light and minimal by design.

Live content is English; the downloadable CV is the English version too.

## Requirements

- Node.js `>=22.12` (Astro 6)
- npm
- `tectonic` (only needed to rebuild the CV PDF)

## Commands

```sh
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:4321
npm run build      # build the static site into dist/
npm run preview    # preview the production build
npm run build:cv   # rebuild public/cv.pdf from cv/main.tex
```

## Editing content

All text, projects, jobs, skills and certifications live in a single file:

```
src/data/site.ts
```

Change it there and the page updates. To add a project, copy an entry in the
`projects` array and point `image` at a file in `public/projects/`.

## Structure

```
public/                 static assets (project covers, CV, favicon, OG image)
src/components/         page sections (Hero, Projects, About, …)
src/data/site.ts        all content
src/layouts/            HTML shell, meta tags, structured data
src/pages/index.astro   the single page
src/styles/global.css   design tokens, base styles, components
cv/                     English LaTeX CV source
```

## CV

`public/cv.pdf` is generated from the LaTeX source in `cv/`. The public version
intentionally leaves out the phone number. Edit `cv/index.tex`, then run:

```sh
npm run build:cv
```

## Assets

- `public/og.png` — social preview image (1200×630). Regenerate by taking a
  screenshot of the hero at that size.
- `public/favicon.svg` and `public/apple-touch-icon.png` — monogram icons.
- `public/projects/*.webp` — project covers (1440×900).
- The site uses self-hosted Fontsource webfonts, so no requests go to Google
  Fonts.

## Deployment

The site is published at **https://tomixug.github.io** via GitHub Pages. Every
push to `main` triggers `.github/workflows/deploy.yml`, which installs
dependencies, runs `npm run build`, and publishes `dist/`.

No manual deploy step is needed. To check a deployment:

```sh
gh run list --workflow deploy.yml
gh run watch
```
