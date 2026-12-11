<div align="center">

# Portfolio Faras Fadhil Firdaus

Personal portfolio and case-study site, built with Astro as a static site and deployed to GitHub Pages.

[![Live site](https://img.shields.io/badge/live-frzz969.github.io%2Fportofolio--faraz-7C3AED?style=flat-square&logo=astro&logoColor=white)](https://frzz969.github.io/portofolio-faraz/)
[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-222222?style=flat-square&logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

</div>

## Overview

The site introduces Faras Fadhil Firdaus, lists selected projects, work experience, skills, and certifications, and opens four longer case studies. Everything is static HTML after the build. There is no backend and no runtime data fetch.

Content lives in `src/data/`, so most updates change a TypeScript file instead of layout code. The live site is at https://frzz969.github.io/portofolio-faraz/.

## Features

- Home page with hero, about, selected projects, education, experience, certifications, skills, interests, and contact sections.
- Four case studies: `ai-detector`, `dextra`, `faraz-flow-hub`, and `pmr-wira-skansa`, plus a custom 404 page.
- Two React islands: `ProjectPreview.tsx` for project previews and `CertificationsGallery.tsx` for the certificate gallery.
- Motion from the `motion` package, with reduced-motion handling in `src/styles/motion.css`.
- Custom CSS in `src/styles/global.css`, self-hosted fonts under `public/fonts/` with their OFL license files.
- Downloadable CV at `public/cv-faras.pdf`, `llms.txt` summary, Open Graph image, and a sitemap from `@astrojs/sitemap`.
- Case-study screenshots stored in `public/screenshots/`.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 5, static output |
| UI islands | React 19 via `@astrojs/react` |
| Language | TypeScript 5 |
| Styling | Custom CSS: `src/styles/global.css`, `src/styles/motion.css` |
| Motion | `motion` |
| Icons | `lucide-react`, plus SVG files in `public/icons/` |
| SEO | `@astrojs/sitemap`, `robots.txt`, `llms.txt`, Open Graph tags |
| Deploy | GitHub Actions to GitHub Pages, Vercel fallback in `astro.config.mjs` |

## Project Structure

```text
portofolio-faraz/
├── .github/workflows/deploy.yml   # build and deploy to GitHub Pages
├── public/
│   ├── certificates/              # certificate images and PDFs
│   ├── fonts/                     # self-hosted woff2 files and OFL licenses
│   ├── icons/                     # SVG icons
│   ├── screenshots/               # case-study screenshots
│   ├── cv-faras.pdf               # downloadable CV
│   ├── llms.txt                   # machine-readable site summary
│   └── og-image.svg
├── src/
│   ├── components/                # Hero, About, Projects, Certifications, ...
│   ├── data/                      # projects, experience, skills, credentials, interests
│   ├── layouts/Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   └── case-study/            # one page per project
│   └── styles/                    # global.css, motion.css
├── astro.config.mjs
└── package.json
```

## Requirements

- Node.js 20 or newer, the version used in the deploy workflow.
- npm, which ships with Node.js.

## Installation

```bash
git clone https://github.com/frzz969/portofolio-faraz.git
cd portofolio-faraz
npm install
```

## Usage

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Astro dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the built site locally |
| `npm run check` | Run Astro and TypeScript checks |

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `astro.config.mjs` sets the Pages `site` and the `/portofolio-faraz` base. If the repository name changes, update both. The same config switches to the Vercel production URL when it detects a Vercel build.

## Screenshots

Real screenshots used on the case-study pages:

| Preview | Project | Source |
| --- | --- | --- |
| ![DEXTRA dashboard](public/screenshots/dextra.webp) | DEXTRA | Captured from the live dashboard at https://dextra-office-agent.vercel.app/overview |
| ![AI Detector analysis view](public/screenshots/ai-detector.webp) | AI Detector Mahasiswa | Captured from https://ai-detector-mahasiswa.vercel.app |
| ![Faraz Flow Hub dashboard](public/screenshots/faraz-flow-dashboard.png) | Faraz Flow Hub | Captured from a local build with seeded data |
| ![PMR Wira Skansa result page](public/screenshots/pmr-wira-skansa.png) | PMR Wira Skansa | Captured from the public site |

`public/screenshots/README.md` records where each image came from and the capture date.

## Author

**Faras Fadhil Firdaus**
- GitHub: [@frzz969](https://github.com/frzz969)
- Portfolio: https://frzz969.github.io/portofolio-faraz/
