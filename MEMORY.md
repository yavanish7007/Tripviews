# TripViews Project Memory

This file records durable decisions and the current product state. It is not a substitute for source code, a privacy policy or a security audit. Last consolidated: 2026-10-21.

## Durable decisions

- Product: responsive travel discovery and trip-planning web app, initially for mountain destination guides.
- Initial destinations: Kasar, Munsyari, Jibhi and Sojha.
- Use the approved page map in README and build one screen at a time; stop at each screen for owner review.
- Use the shared TripViews visual style throughout: sage/forest/teal, dark blurred liquid glass, destination photography, intentional organic shapes and smooth restrained motion.
- Navigation stays its own blurred capsule for now; the attempted connection/overlap with the hero was reverted at the owner's direction.
- The account entry is a circular profile slot inside the navigation capsule. Until authentication exists, use a neutral profile icon; later show only the signed-in user's avatar in that same slot.
- After scrolling, only the navigation capsule remains docked; hide the TripViews mark/name. Keep the capsule floating gently, dock it smoothly without shifting page content, and honor reduced-motion preferences.
- On mobile and touch-first tablets, dock that capsule at the bottom safe area after scrolling; leave the initial header at the top. Desktop remains top-docked.
- Keep the desktop capsule centered and the same resting size in initial and docked header states. Briefly squeeze it very slightly during active scrolling, restore it smoothly after scrolling stops, and release the squeeze immediately while returning near the top. Show a small shared back-to-top control after scrolling, clear of the mobile/tablet dock.
- Design for desktop, tablet and mobile. Mobile controls must function, not only look correct.
- Every destination hero gets a place-specific poetic line; maintain a consistent image frame/crop.
- Saving places or trips requires sign-in. Signed-out users should resume the action after signing in.
- Instagram username is optional profile information, not a login credential. Public visibility is undecided; default private.
- Creator submissions require sign-in and must be private pending approval, with permission and attribution captured.
- Shared trips are read-only, limited to intended content, hard to guess and revocable.
- Supabase Auth is the chosen direction for accounts. Least-privilege grants and RLS are required on every exposed table. No auth/database exists yet.
- Current budget calculator is public demo-only, local to the browser, with Delhi/Lucknow/Rishikesh origins, fixed destination, one person, date bounds and illustrative costs.
- Distance-based travel pricing and per-person cost division for multiple travelers are future work.
- Gallery is currently eight decorative frames per guide with quotes; no upload or See more behavior exists. Owner images should be mapped from `public/images/` once supplied.
- Security must be designed for each feature; do not trade away a control to ease UI implementation.
- Flag India-specific privacy/legal issues for owner review; do not claim legal compliance or perfect security.

## Current implementation snapshot

- Framework: Next.js 16.4.1, React 19.3.0, TypeScript 5.9; pnpm scripts documented in README.
- Home and Explore routes exist and have been reviewed through owner feedback.
- Home now includes an Instagram field-notes interaction in non-saving preview mode. Preview is independent of consent and renders a styled note card; Submit requires the Instagram-message opt-in and shows a celebratory popup with confetti, while unchecked consent gets a light reminder. Values remain in component memory only; no database, spreadsheet, external request or Instagram message is used.
- Shared site shell, route-aware header, footer, CSS design tokens, motion system and responsive rules exist.
- Explore supports static demo search and multi-tag filters; current demo destinations are fixed local data.
- Four destination guide routes share a template, local demo copy, illustrative calculator, custom glass dropdown/calendar and gallery placeholders.
- Place detail routes now share a responsive template for 12 demo place concepts (three per destination), linked from destination guide cards. The screen includes clearly labeled placeholder content, area-search directions, disabled save messaging, report-process messaging, a Creator's perspective demo card, and gallery image placeholders. It has no auth, persistence, submission, or database behavior and is awaiting owner review.
- The Place detail creator card invites a personal point of view. Optional Instagram profile information remains private by default; public visibility is still undecided.
- Route changes now show a shared branded loading state while the destination route finishes rendering. This improves feedback but does not reduce underlying server-render time. Home and Explore prefetch are enabled in the shared header.
- Public image assets live under `public/images/`.
- `proxy.ts` sets a CSP and response security headers. This is not a substitute for feature authorization or a production security review.
- LAN dev-origin config is specific to the owner's current local network and may need updating if their address changes.
- No Supabase, database, APIs for product data, sessions, trip saving, share tokens, creator upload, moderation queue or production deployment is connected.

## Current review state

Home, Explore and the Destination guide have been reviewed through owner-directed iterations. Place detail is the current screen awaiting owner review. Do not start My Trips until it is approved.

## Open decisions

- Should Home's field-notes preview also appear on Explore and place detail pages? The owner requested placement across multiple pages; implement one screen at a time after approval.
- Which hosting provider/deployment adapter will be used for the installed Next.js version? README proposes Cloudflare Workers but it is unvalidated.
- Confirm Supabase project, region, supported authentication methods and account recovery settings when integration begins.
- Confirm object storage provider (Cloudflare R2 is proposed), file formats, max size/duration, per-user quotas, retention and public image processing.
- Who can be a reviewer/admin, how that role is granted, and whether multiple reviewer levels are required?
- Should an Instagram username ever be public? No public exposure until explicitly decided.
- Which recipients can access a shared trip, and for how long? Link possession vs recipient account requirement is undecided.
- What precise source/review process and freshness labels are needed for travel facts and estimates?
- Owner review of India-specific privacy/legal requirements, retention, consent, grievance/contact process and creator rights.
- For Instagram field notes: choose a private storage/retention and owner export workflow before collecting real submissions; never imply a message will definitely be delivered. Meta's messaging API may require the Instagram user to initiate contact.
- Is PWA a later milestone? Is analytics/error monitoring desired, and what privacy/cost limits apply?
- Which free/paid geocoding, maps, email delivery, image processing, rate-limit or MCP integrations are needed? No paid service is approved.

## Current image knowledge

README records `public/images/my-hero-photo.png` as the Home hero. Owner previously added four destination images and one creator image; verify exact filenames and current mappings from the repository before further edits. Destination gallery sets remain pending.
