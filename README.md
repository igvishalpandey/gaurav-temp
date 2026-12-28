# Digitalpreneurship

Next.js agency website for small businesses in India and worldwide. All 17 portfolio entries are illustrative concepts. Client work stays confidential.

## Before launch

- Confirm ownership of contact@digitalpreneurship.com and 8882998055 before setting STUDIO_EMAIL and STUDIO_PHONE. Configure WhatsApp separately only if confirmed.
- Verify SITE_URL, LEAD_WEBHOOK_URL and LEAD_WEBHOOK_TOKEN and test delivery to the intended team.
- Complete the privacy draft with the legal operator, hosting and intake providers, retention period, privacy email and deletion process. Obtain legal review before publishing.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Node 24 LTS works with this project. The lockfile uses Next.js 16.4.5, the newest version available in the workspace cache. The planning audit found 16.5.1 on the public registry. Update and rebuild against the current stable patch when registry access is available.

Run `npm run build` for the production build or `npm run typecheck` for TypeScript. The build script selects webpack because this workspace denies the local socket Turbopack needs for its CSS worker.

## Enquiries and publication

Copy `.env.example` to `.env.local` for deployment configuration. Set your production origin for canonical URLs and indexing, and enter contact channels the studio controls. The working privacy copy needs review against the operator’s hosting, form handling, privacy contacts and retention policy before deployment.

Development enquiries write one private JSON record per submission in `.local-leads/`. Preview success explicitly says it is local. In a normal production build, the form requires an HTTPS webhook and bearer token. The receiver accepts JSON with the enquiry ID, intent, supplied contact fields, selected topic, message and optional project ID. Return 2xx only after intake has been accepted. Deduplicate the `Idempotency-Key` header. Keep the preview directory outside public assets and remove test records when no longer needed. Add a deployment-level rate limit (or shared limit store when running multiple instances) before exposing live lead collection. The built-in limiter is process-local.

The consultation forms collect requests. Scheduling availability can be connected if the studio has a calendar provider. There are no configured live recipients by default.

## Visual assets

The built-in imagegen tool created the original imagery in [public/images](public/images). All exports are WebP. The hero is decorative and the portfolio art illustrates fictitious project concepts.

- [Glass-loop hero](public/images/glass-loop.webp). Prompt requested a square-format premium studio artwork with a floating rounded torus of layered translucent aqua glass, iridescent sage and emerald tints, dark forest-green backdrop, diagonal caustic light and cinematic shadows. No UI, people, lettering, logos or watermarks.
- [Portfolio art](public/images). Prompt requested a full-bleed 3-by-2 photographic contact sheet featuring an architecture studio interior, warm stoneware, a lavender laptop workspace, charcoal technical sports equipment, a terracotta hotel interior and translucent green architectural cubes. The six tiles were cropped into individual exports.
