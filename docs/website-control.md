# Website control playbook

This repository is the W Digital Agency website:

https://github.com/w-digital-agency/wdigital-astro

Grok Bot and other agents control the site by changing this repo, opening a pull request, and verifying the preview. Production publishes from `main`. Role and approval rules live in `docs/agent-management.md`.

## Control surface

| What to change | Where |
| --- | --- |
| Brand name, favicon, logo, theme colour, public URLs | `src/data/site.ts` → `brand` |
| Navigation and CTA labels | `src/data/site.ts` → `nav`, `cta` |
| Homepage hero, section headings | `src/data/site.ts` → `home` |
| Service offering and contact-form options | `src/data/site.ts` → `services`, `formServices` |
| Testimonials | `src/data/site.ts` → `testimonials` |
| About page copy, stats, partners | `src/data/site.ts` → `about` |
| Contact email and form endpoint | `src/data/site.ts` → `contact` |
| SEO defaults and organisation schema | `src/data/site.ts` → `seo`, plus page SEO fields |
| Visual system (colours, type) | `tailwind.config.mjs` and component classes |
| Course page body | `src/components/course/` |
| Analytics | `src/components/Analytics.astro` |

## Agent workflow

1. Read `AGENTS.md`, `docs/agent-management.md`, this file, and `docs/2027-rebrand.md`.
2. Confirm the requested change against owner-approved copy. Do not invent services, prices, stats, or testimonials.
3. Update `src/data/site.ts` first.
4. Change components only if the layout cannot express the new content.
5. Run `npm run build`.
6. Run `npm run dev` and check `/`, `/about`, and `/course` in the browser, including the contact form fields.
7. Open a pull request. Do not merge unless the owner explicitly asks.

## Guardrails

- Keep the current live look until a 2027 rebrand is approved.
- Keep Formspree, analytics IDs, and deployment config unless the owner asks to change them.
- Keep Traditional Chinese course copy unless the owner supplies replacements.
- Do not publish social posts or send email as part of a website update.
