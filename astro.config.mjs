import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';

/** Expose /sitemap.xml as the sitemap index for crawlers and static hosts. */
function sitemapXmlAlias() {
  return {
    name: 'sitemap-xml-alias',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const indexPath = new URL('sitemap-index.xml', dir);
        const aliasPath = new URL('sitemap.xml', dir);
        writeFileSync(aliasPath, readFileSync(indexPath));
      },
    },
  };
}

// Use environment variable to determine deployment target
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGitHubPages ? 'https://w-digital-agency.github.io' : 'https://www.wdigitalagency.com',
  base: isGitHubPages ? '/wdigital-astro' : '/',
  redirects: {
    '/course': '/',
  },
  integrations: [
    tailwind(),
    sitemap(),
    sitemapXmlAlias(),
    !import.meta.env.DEV && partytown({
      config: {
        forward: ["gtag", "dataLayer.push"],
      },
    }),
  ].filter(Boolean),
});

