# AGENTS.md

Instructions for Muse, WorkBuddy, Grok Bot, and any other coding agent working in this repository.

## Cursor Cloud specific instructions

This is the W Digital website: [w-digital-agency/wdigital-astro](https://github.com/w-digital-agency/wdigital-astro). It is a Traditional Chinese static Astro site for Hong Kong SMEs. There is **no backend, no database, and no external services** required for local development.

### Services

| Service | Command | Port | Notes |
|---------|---------|------|-------|
| Astro dev server | `npm run dev` | 4321 | Only service needed |

### Key commands

See `package.json` scripts and the README for the full list. Summary:

- **Dev server**: `npm run dev` (port 4321)
- **Build**: `npm run build` (outputs to `dist/`)
- **Type check**: `npm run check` (requires `@astrojs/check` and `typescript` — install with `npm install @astrojs/check typescript` if missing)
- **Lint**: `npm run lint` (currently a no-op echo placeholder)

### Website control surface

Agents that update this site should start in `src/data/site.ts`. That file holds brand, navigation, homepage copy, services, testimonials, contact details, about-page copy, and SEO.

- Edit `src/data/site.ts` for copy, services, contact, and SEO changes.
- Edit Astro components only when layout or interaction must change.
- Edit `tailwind.config.mjs` when brand colours change.
- Read `docs/agent-management.md` for roles, handoff, and approval gates.
- Read `docs/website-control.md` before making site updates.
- Read `docs/2027-rebrand.md` before any 2027 branding or service-offering work.

Do not invent prices, client results, testimonials, or official partnership claims. Wait for owner-approved copy. Keep the site in Traditional Chinese written style (書面語).

### Approval gates

- Open a pull request for every site change.
- Preview deploys on Netlify and Cloudflare Pages are for review only.
- Do not merge to `main` unless the owner explicitly asks to merge or publish.
- "OK" is not merge approval.
- Do not send email or publish social posts from a website task.

### Caveats

- `npm run check` exits with errors in `src/components/Analytics.astro` due to inline Google Analytics/GTM scripts in strict TypeScript mode. These are pre-existing and do not affect builds or runtime.
- The `astro check` command will interactively prompt to install `@astrojs/check` and `typescript` if they are not present as dependencies.
- Google Analytics is disabled in some local setups; analytics-related features may not fire in `npm run dev`.
