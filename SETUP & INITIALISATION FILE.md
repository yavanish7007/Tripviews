# TripViews Setup & Initialisation

## Current local setup

The README is the beginner-friendly source for running the current prototype. On the configured Windows computer, the short version is:

1. Open GitHub Desktop and select TripViews.
2. Choose **Repository → Open in PowerShell**.
3. Run `pnpm dev` and keep that window open.
4. Open `http://localhost:3000` in a browser.
5. Stop the server with **Ctrl+C** in PowerShell.

For first setup, Node.js 22.13+ and pnpm are used. Use `pnpm install` after cloning. See README for the full beginner walkthrough and phone-on-same-Wi-Fi instructions as appropriate.

## Current environment facts

- Package manager: pnpm (lockfile is `pnpm-lock.yaml`).
- Node recommendation documented in README: 22.13 or newer.
- Required current environment variables: none for the visual prototype.
- Supabase account/project: not yet required or configured.
- Storage account/bucket: not yet required or configured.
- `next.config.ts` has a LAN development origin matching the owner's current network; update only when local LAN address changes and consult installed Next.js guidance.
- Do not expose the development server to the public internet. A LAN preview is for trusted same-network review only.

## Future initialization checklist (not done)

1. Owner creates Supabase project after data/auth work is ready; decide region and project name.
2. Configure only required auth providers, callback URLs, recovery and session behavior.
3. Create environment files locally from a documented example; keep real secrets out of Git and the browser bundle.
4. Add database migrations with RLS and least-privilege grants before user data is stored.
5. Create private media bucket only after upload controls and retention are agreed.
6. Configure hosting adapter and deployment environment only after verifying compatibility with the installed Next.js version.
7. Set production HTTPS, domain, security headers, backup and incident contact.
8. Verify guest/owner/other-user/reviewer access with a separate non-production project before deployment.

Do not add placeholder secrets or copy production credentials into shared documents. Service-role keys must remain server-only.

## Owner setup moments

The owner does not need to open Supabase or a paid account to continue visual MVP work. Ask for account/project setup only when the next approved task actually depends on it. State cost, required permissions and exact setup steps first.
