import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const isVercel = process.env.VERCEL === '1';
const githubPagesSite = 'https://frzz969.github.io';
const vercelFallbackSite = 'https://faraz-porto.vercel.app';
const githubPagesRoot = `${githubPagesSite}/portofolio-faraz`;

function toSiteOrigin(value, fallback) {
  const raw = value?.trim() || fallback;
  const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  return url.origin;
}

const vercelProjectProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const vercelUrl = process.env.VERCEL_URL?.trim();
const vercelSiteSource = vercelProjectProductionUrl || vercelUrl || vercelFallbackSite;
const activeSite = isVercel ? toSiteOrigin(vercelSiteSource, vercelFallbackSite) : githubPagesSite;

const accidentalRootDoubleSlashes =
  /(?<!https:)(?<!http:)\/\/(?=(?:_astro|ai-detector-mockup\.svg|case-study|certificates|cv-faras\.pdf|dextra-dashboard\.svg|experiments\.svg|favicon\.svg|fonts|icons|llms\.txt|mesh\.svg|og-image\.svg|portrait-faras\.png|portrait-faras\.svg|profile-identity\.png|robots\.txt|screenshots)(?:[/?#\s"'&]|$))/g;

async function repairRootConcatenations(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await repairRootConcatenations(path);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      const repaired = html.replace(accidentalRootDoubleSlashes, '/');
      if (repaired !== html) await writeFile(path, repaired);
    }
  }
}

async function repairVercelMetadata(directory) {
  for (const name of ['llms.txt', 'robots.txt']) {
    const path = join(directory, name);
    const contents = await readFile(path, 'utf8').catch(() => null);
    if (contents === null) continue;
    const repaired = contents.replaceAll(githubPagesRoot, activeSite);
    if (repaired !== contents) await writeFile(path, repaired);
  }
}

export default defineConfig({
  // GitHub Pages aktif: frzz969.github.io (divalidasi 28 Nov 2026).
  site: activeSite,
  output: 'static',
  base: isVercel ? '/' : '/portofolio-faraz',
  build: { inlineStylesheets: 'always' },
  // React island hanya untuk komponen interaktif; halaman tetap static.
  integrations: [
    react(),
    sitemap(),
    {
      name: 'repair-root-concatenations',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const outputDirectory = fileURLToPath(dir);
          await repairRootConcatenations(outputDirectory);
          if (isVercel) await repairVercelMetadata(outputDirectory);
        },
      },
    },
  ],
});
