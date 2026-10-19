# TripViews Architecture

**Status:** Current architecture is a local Next.js prototype. The target architecture below records proposed directions, not deployed services.

## Current application

- Next.js 16.4.1 App Router, React 19.3.0, TypeScript 5.9.
- Root app directory: `app/`; shared shell, navigation and footer are React components in `app/`.
- Global responsive styling and design tokens live in `app/globals.css`; current site uses authored CSS rather than a Tailwind component system.
- Destination guide content and estimate profiles are local demo code. Images are served from `public/images/`.
- Explore filtering and budget calculations execute in the browser. No application API, database, authentication provider or object store is connected.
- `proxy.ts` sets a nonce-based Content Security Policy and baseline response headers. `next.config.ts` includes a LAN development origin for the current local setup; revisit this for other machines.
- Package scripts: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm typecheck`.

## Proposed target architecture (not implemented)

```mermaid
flowchart LR
  Browser[Traveler, creator or reviewer browser] --> Next[TripViews Next.js app]
  Next --> Auth[Supabase Auth]
  Next --> DB[(Supabase PostgreSQL with RLS)]
  Next --> Maps[External directions link]
  Next -->|Authorized short-lived upload URL| Server[Server-side authorization]
  Server --> R2[(Private Cloudflare R2 bucket)]
  Browser -->|Upload only to scoped signed URL| R2
  Repo[GitHub] --> Deploy[Hosting target: unconfirmed]
```

Supabase Auth/PostgreSQL and private Cloudflare R2 are proposed in README, but not yet selected through a deployment prototype or configured. Cloudflare Workers hosting is a proposed direction and must be validated against this Next.js version, runtime requirements, image handling and security headers before commitment. Keep storage behind an adapter so it can change.

## Trust zones and data flow

1. **Public browser:** May receive published destination/place fields only. Query strings and all submitted values are untrusted.
2. **Next.js server:** Validates inputs, authenticates sessions, authorizes every private action, shapes minimal responses, and keeps service credentials server-side.
3. **Database:** Enforces least privilege and row-level access independently of UI checks. Every exposed table needs reviewed RLS and grants.
4. **Object storage:** Private by default. Server issues narrowly scoped, short-lived upload/download capabilities after ownership and quota checks. Unapproved media is never public.
5. **Reviewer area:** A separate trusted role with auditable, narrowly scoped moderation powers; must not inherit broad service credentials in a client bundle.
6. **External map app:** Receives only deliberately selected public coordinates or destination details through a fixed, safe URL format.

## Architecture requirements

- Keep server-only secrets out of source, client bundles, logs and public errors.
- Authenticate and authorize on the server and enforce data ownership at the database/storage boundary.
- Use a session mechanism with secure, HttpOnly, SameSite cookies as appropriate to the selected Supabase/Next.js integration; verify official current guidance before implementing.
- Shared-trip tokens must be high entropy, revocable, read-only, scoped to minimal fields, and excluded from analytics/referrer leakage where practical. Hash tokens at rest if the selected design supports it.
- Avoid collecting unnecessary profile data. Instagram username is optional and its visibility is undecided.
- Use stable IDs and explicit foreign keys once data shapes are approved.
- Keep public published media separate from private submissions; publication should be an explicit moderation state transition.
- Add request-size limits, file limits and sensible per-user quotas before write endpoints or uploads.
- Avoid network calls based on user-provided URLs; this limits SSRF exposure.
- Do not add a paid service without describing its cost and obtaining owner direction.

## Availability and deployment

Development is local. The owner has used a LAN address to review on a phone; `allowedDevOrigins` currently contains that machine's address and may need an update if the laptop address changes. Public production hosting, environment management, backups, monitoring, domain and budget are undecided. Do not represent a local dev server as a secure public deployment.

## Architecture decisions still needed

- Confirm supported hosting and deployment adapter for Next.js 16.
- Confirm Supabase project/region and auth method after the owner creates the account.
- Confirm R2 or another private object store, upload size/media limits and retention policy.
- Confirm reviewer role source and whether admin review uses a separate account/project role.
- Confirm analytics/error monitoring; default is none until privacy and cost are discussed.
- Confirm whether PWA work belongs in MVP; README places it after responsive web validation.
