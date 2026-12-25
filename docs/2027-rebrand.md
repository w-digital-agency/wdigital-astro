# 2027 branding and service offering

The owner plans to renew W Digital branding and the service offering in 2027. This file is the holding brief for that work. It is not approval to change the live site.

## Current live website (until approved replacement)

The live Astro site still presents WDigital as an AI-powered digital marketing agency:

- Hero: "AI-Powered Growth. 4X Performance."
- Services: AI Coaching & Education, AI Consultation, N8N Automation, Digital Marketing with AI, Digital Advertising & Optimisation, E-Commerce Automation
- Visual system: dark primary, blue/cyan accents, gradients
- Contact: `info@wdigitalagency.com`

Source of truth for the live copy: `src/data/site.ts`.

## Inputs that exist, but are not website approval

These notes are context only. Do not apply them to the public website until the owner confirms they are the 2027 website brand and offering.

- Notion brand guideline v1.0 (2026-12-12) describes a white/black/gold social system for W Digital Agency, aimed at Hong Kong SME owners, with a weekly vertical rotation.
- December 2026 strategy notes discuss SME AI adoption, reducing AI anxiety, and a B2B advisor role. Those notes are directional, not website copy.

## What the owner still needs to approve

- Brand name treatment (WDigital vs W Digital Agency)
- Colour, type, and imagery rules for the website
- 2027 service list, packages, and prices
- Homepage headline, proof points, and calls to action
- Whether the AI course page stays, changes, or is retired
- Domain and SEO titles (`wdigital.tech`, `wdigitalagency.com`)

## How Grok Bot or another agent should run the 2027 update

1. Collect the approved brand and offering from the owner.
2. Update `src/data/site.ts`.
3. Update `tailwind.config.mjs` and component styling only after the visual system is approved.
4. Verify every page in the browser.
5. Open a pull request for review. Do not merge without explicit owner approval.
