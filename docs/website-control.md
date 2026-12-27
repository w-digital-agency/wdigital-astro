# Website control playbook

This repository is the W Digital Agency website:

https://github.com/w-digital-agency/wdigital-astro

Grok Bot and other agents control the site by changing this repo, opening a pull request, and verifying the preview. Production publishes from `main`. Role and approval rules live in `docs/agent-management.md`.

## Control surface

| What to change | Where |
| --- | --- |
| Brand name, favicon, logo, theme colour, public URLs | `src/data/site.ts` → `brand` |
| Navigation and CTA labels | `src/data/site.ts` → `nav`, `cta` |
| Homepage hero, section headings, hero video | `src/data/site.ts` → `home` |
| Service offering and contact-form options | `src/data/site.ts` → `services`, `formServices` |
| About page copy and process steps | `src/data/site.ts` → `about` |
| FDE comparison, tools, data readiness | `src/data/site.ts` → `home.fde`, `home.tools`, `home.readiness` |
| Contact email and form endpoint | `src/data/site.ts` → `contact` |
| SEO defaults and organisation schema | `src/data/site.ts` → `seo`, plus page SEO fields |
| Visual system (colours, type) | `tailwind.config.mjs` and component classes |
| Analytics IDs | `src/data/site.ts` → `analytics` |

## Agent workflow

1. Read `AGENTS.md`, `docs/agent-management.md`, this file, and `docs/2027-rebrand.md`.
2. Confirm the requested change against owner-approved copy. Do not invent services, prices, stats, or testimonials.
3. Update `src/data/site.ts` first.
4. Change components only if the layout cannot express the new content.
5. Run `npm run build`.
6. Run `npm run dev` and check `/` and `/about` in the browser, including the contact form fields.
7. Open a pull request. Do not merge unless the owner explicitly asks.

## Guardrails

- Keep the site in Traditional Chinese written style (書面語), not colloquial Cantonese.
- Keep the cream, black, and gold visual system unless the owner asks to change it.
- The public layout follows a photo-led editorial format: full-bleed hero, large headlines, and scene photography. The homepage hero may use a muted looping harbour video. The tools section may use a muted looping dark grid video. Both keep a still image as fallback. Do not copy another brand's logo, colours, or copyrighted images.
- Keep Formspree, analytics IDs, and deployment config unless the owner asks to change them. The Google Analytics tag is `G-F3P521BE2K`.
- Do not publish social posts or send email as part of a website update.
