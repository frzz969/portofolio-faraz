<div align="center">

# Portfolio — Faras Fadhil Firdaus

**Personal portfolio and case-study site for my projects, credentials, and experience.**

[![Live site](https://img.shields.io/badge/live-frzz969.github.io%2Fportofolio--faraz-7C3AED?style=flat-square&logo=astro&logoColor=white)](https://frzz969.github.io/portofolio-faraz/)
[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

</div>

## About

This repository holds my personal portfolio: an introduction, selected projects, work experience, skills, certifications, and longer case studies. It is a static Astro site with a small React island for interactive previews.

**Live:** https://frzz969.github.io/portofolio-faraz/

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, about, what I do, selected projects, experience, skills, certifications, contact |
| `/case-study/ai-detector` | AI Detector Mahasiswa case study |
| `/case-study/dextra` | DEXTRA case study |
| `/case-study/faraz-flow-hub` | Faraz Flow Hub case study |
| `/case-study/pmr-wira-skansa` | PMR Wira SKANSA case study |
| `/404` | Not found page |

Content lives in `src/data/` (`projects.ts`, `experience.ts`, `skills.ts`, `credentials.ts`, `interests.ts`), so most updates do not touch layout code.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 5 (static output) |
| UI islands | React 19 |
| Language | TypeScript |
| Styling | Custom CSS (`src/styles/global.css`, `src/styles/motion.css`) |
| Motion | `motion` |
| Icons | `lucide-react` |
| Deploy | GitHub Actions to GitHub Pages; Vercel fallback in `astro.config.mjs` |

## Project structure

```text
portofolio-faraz/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── public/
│   ├── certificates/              # certificate images and PDFs
│   ├── cv-faras.pdf               # downloadable CV
│   ├── llms.txt                   # machine-readable site summary
│   └── og-image.svg
├── src/
│   ├── components/                # Hero, About, Projects, Experience, Skills, ...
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

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # Astro dev server
npm run build      # static build to dist/
npm run preview    # preview the build
npm run check      # Astro + TypeScript checks
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml` and publish `dist/` to GitHub Pages. `astro.config.mjs` sets the Pages `site` and `base`; if the repository name changes, update both. The config also contains a Vercel fallback URL.

## License

No license file yet.

## Author

**Faras Fadhil Firdaus**

- GitHub: [@frzz969](https://github.com/frzz969)
- Portfolio: https://frzz969.github.io/portofolio-faraz/
- Email: [farasfirdaus564@gmail.com](mailto:farasfirdaus564@gmail.com)
