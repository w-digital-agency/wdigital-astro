# Agent management for the W Digital website

The W Digital website is managed by Muse, WorkBuddy, Grok Bot, and other agents. The owner remains the only person who can approve a production merge.

Repository: https://github.com/w-digital-agency/wdigital-astro

## Who does what

| Role | Agent examples | Job |
| --- | --- | --- |
| Website Developer | Grok Bot, Muse, WorkBuddy, Cursor Cloud Agent, and other coding agents | Change the repo, build, verify, open a pull request |
| Content Team | Muse, WorkBuddy, Grok Bot, or any writing agent | Draft Traditional Chinese website copy. Hand approved copy to Website Developer |
| Chief of Staff / reviewer | Grok Bot Chief of Staff or a review agent | Check the preview against the owner's request. QC is not merge approval |
| Owner | Tony | Approve production. Explicit wording is required |

## Shared rules for every agent

1. Read `AGENTS.md`, `docs/website-control.md`, and `docs/2027-rebrand.md`.
2. Edit `src/data/site.ts` first for brand, copy, services, contact, and SEO.
3. Do not invent 2027 branding, prices, services, stats, or testimonials.
4. Run `npm run build` and check `/` and `/about`. `/course` redirects home.
5. Open a pull request. Do not push to `main`.
6. Do not merge unless the owner explicitly says to merge, for example "merge" or "上線". "OK" is not approval.
7. Do not send email, publish social posts, or change DNS as part of a website edit.

## Handoff

When one agent finishes, leave:

- What changed
- Preview URL or local check result
- Pull request link
- Anything that still needs owner approval

The next agent continues from the pull request. It does not start a second live-site edit for the same request.

## Production

- Pull requests create Netlify and Cloudflare Pages previews.
- `main` is production. GitHub Pages also builds from `main`.
- A green preview is not permission to merge.
