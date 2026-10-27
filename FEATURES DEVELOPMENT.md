# TripViews Feature Development

## Feature workflow

Before coding each feature, write a concise feature note containing:

1. User problem and intended behavior.
2. Data read, created, updated and deleted.
3. Roles: guest, owner, another signed-in user and reviewer/admin.
4. Trust boundaries and untrusted input.
5. Likely misuse/abuse and privacy impact.
6. Server, database and storage authorization controls.
7. Validation, rate limits/quotas, logging and safe errors.
8. External services, costs and owner decisions.
9. Focused checks for implemented controls and remaining risks.
10. Screen review gate and acceptance criteria.

Do not start implementation if a security-critical decision is unresolved; explain the trade-off and ask the owner. For layout-only work, explicitly say that no data/API/auth boundary changed.

## MVP feature order

Use the approved page map and `TASK.md`. Owner-approved sequencing is UI prototypes first and backend integration afterward. Keep security boundaries documented, and keep account, personal dashboard, sharing and admin prototypes fictional/non-persistent. Place detail, My Trips, and the core Trip/TripDay/TripItem shapes are approved. The Trip builder and shared-trip preview demos are approved. The owner is satisfied enough with Create Trip to proceed, but wants to provide a visual reference before its itinerary layout is revisited. The account screen is built and awaiting review; stop before the next screen. Real data-backed saves, trips, accounts and creator flows still require authentication, server authorization and RLS before writes.

## Security review checklist per feature

- Broken access control, IDOR and privilege escalation.
- XSS and unsafe user-content rendering.
- CSRF and session abuse for writes.
- SQL/command injection and untrusted sort/filter/query values.
- Open redirects and SSRF.
- Spam, brute force, scraping and resource exhaustion.
- Private data exposure through responses, storage paths, URLs, logs, cache or referrers.
- File upload actual type, size, extension, quota, content scanning/moderation, EXIF and retrieval permissions.
- Rate limits appropriate to impact and low budget.
- Focused allow/deny checks at server and database/storage layers.
- Current official Next.js and Supabase guidance plus current OWASP material before relevant security implementation.

## Current feature inventory

| Feature | State | Important boundary |
|---|---|---|
| Home search | Static local demo; bounded text query and internal Explore route | No private data or product API. |
| Explore filters/search | Static local demo; multi-tag filters | No persistence or API; public data. |
| Guide calculator | Browser-only illustrative demo | No live fare data, API or save behavior. |
| Guide gallery | Eight decorative frames per guide | No image submission, public media API or upload path. |
| Instagram field notes | Home-only, non-saving preview; optional preview and consent-gated celebratory submit | No persistence, spreadsheet export, external request or Instagram messaging. Storage and retention must be designed before collection. |
| Place detail | Static demo guide at `/places/[slug]`; owner-approved 2026-10-22. Includes a community invite linking to the Home field-notes preview; Instagram profile link is a placeholder pending the public URL. | No account data, save operation, external Instagram link, API, database or uploads. The linked field-notes form remains preview-only and saves/sends nothing. |
| My Trips | Static visual demo at `/trips`; three illustrative itinerary examples, responsive cards and public guide links; visual screen approved 2026-10-22. Create Trip opens `/trips/new`. | Shared examples are public and identical for guests, owner, other user and reviewer/admin. No personal trip rows or persistence. No paid service or rate limit is needed for fixed public fixtures. |
| Create Trip preview | Interactive UI at `/trips/new`; title/destination, optional origin/date range and travelers, day-wise route text and categorized free-text stops with optional time; grouped local preview only. Owner is satisfied enough to proceed, but will provide a visual reference before layout revision. | Values stay in client component state and render as escaped React text. Bounded fields and preview-only validations; no API, DB, storage, account lookup or write. All visitor roles see the same local-only flow. Remaining risk: preview could be mistaken for saved data; the not-saved label stays visible. Before persistence, enforce server authorization and RLS with guest denial, owner-only access, cross-user IDOR denial and reviewer default denial. No paid service. |
| Trip builder demo | `/trips/[tripId]` displays one fixed sample itinerary with editable day/stop fields in browser memory; no personal trip is loaded or saved. Includes a transport selector (bus/train or own vehicle) that updates the illustrative travel line and total from fixed demo figures. | Data is static sample content plus bounded untrusted text and an allowlisted transport choice in local component state. Guests, owner, another user and reviewer see the same demo; there is no role distinction, API, DB, storage, share token or account data. React text rendering avoids HTML injection. The demo route identifier is only a selector for public sample content, not an authorization token. No rate limit or paid service applies to this non-persistent demo. Remaining risks: visitors may confuse the sample editor with their own saved trip or treat estimates as quotes; clearly label sample data and figures. For real trips, authorize each read/write at the server and RLS layer, derive ownership from Supabase Auth, deny guests/other users/reviewers by default, and add direct allow/deny IDOR, limits, session/CSRF and safe-error checks before enabling writes. |
| Shared trip preview | Planned UI prototype at `/share/example-kasar`; depicts sign-in-before-viewing, a limited read-only itinerary, and an add-copy action without creating a real token or copying data. | Real access matrix remains: guest denied until sign-in; owner reads/edits original and may revoke; another authenticated user reads only the approved projection for an active share and can copy to their own account; reviewer/admin has no automatic access. Prototype must use only a fixed public sample and visibly state that demo interactions do not authenticate or protect private data. No API, token lookup, DB, persistence, or rate-limited operation in this UI-only step. Future implementation requires high-entropy hashed/revocable/expiring tokens, server-side session/ownership checks, RLS, minimal DTO, no private notes, safe referrer/log handling and direct guest/owner/recipient/reviewer denial tests. |
| Account screen prototype | Built `/account` sign-in/create-account UI with recovery notice and optional Instagram username on account creation; awaits owner visual review. | Input data (email, password, optional Instagram handle) is sensitive/untrusted. Guests and all roles see the same prototype; no authenticated session or roles exist. Visible demo warning says not to enter real credentials; no form POST/action, request, database, or local/session storage; mock submit checks native field validity without reading passwords, clears inputs and displays a local-only notice. Instagram is not a credential, is optional, and is stated private by default while public visibility remains undecided. Abuse controls/rate limits do not apply because no auth endpoint exists. Future Supabase Auth implementation requires server-side field validation, secure cookie sessions, generic account-safe errors, recovery callback allowlists, provider/app rate limits and abuse controls; profile writes must derive owner from session and be protected by RLS. Remaining decisions: auth methods, email verification, password policy, recovery/session settings, MFA policy, and private profile schema. No paid service is assumed for this prototype. |
| Place suggestions | Planned first-release request form for travelers to name a place not yet covered; private super-admin review queue. | Untrusted place names/details may contain spam, scripts or private contact data. Proposed access: guest may submit only if owner approves that choice; submitter receives no private queue data; only explicitly authorized super-admin may read/manage requests; ordinary users and reviewers denied by default. Before implementation, decide the smallest fields, guest eligibility, retention/deletion and anti-spam approach. Validate and bound inputs server-side; use authenticated server writes, least-privilege grants/RLS, safe text rendering and rate limits. No uploads. Estimate service cost before choosing CAPTCHA or paid anti-abuse tools. Focused future checks must cover guest submit policy and guest/owner/other-user/reviewer/super-admin read/write allow-deny cases. |
| Account, user dashboard and super-admin dashboard | Planned screens: `/account` sign-in/create account; `/dashboard` for private owner data; `/admin` for super-admin operations. No screens or account data are implemented yet. | High-impact trust boundaries. Guest: no personal dashboard/admin data. Owner: own dashboard records only. Other user: denied those records. Reviewer: no super-admin access by default. Super-admin: only explicitly granted, server-verified role; no self-grant. Future controls: Supabase Auth, secure sessions, server-side role and ownership checks plus RLS/least-privilege grants; MFA evaluation; audit privileged changes; safe errors/log redaction; auth rate limits. No UI-only hiding. Before implementation, define dashboard data/metrics, admin operations and role assignment flow; test guest, owner, other-user, reviewer and super-admin allow/deny paths directly. No paid service is assumed; price/cost review required before any add-on. Remaining owner decisions: admin role provisioning, MFA policy, dashboard metric scope and privacy/retention. |
| Route loading feedback | Shared branded fallback for route transitions | UI-only; user data and authorization paths do not change. |
| Responsive navigation, account entry and return-to-top | Desktop capsule is centered in the initial and docked headers and keeps the same resting size; it briefly squeezes very slightly during active scrolling and smoothly restores after scrolling stops. It docks at the top on desktop and bottom safe area on mobile/touch-first tablets. A circular profile/sign-in control sits inside it; a small back-to-top control appears after scrolling. | Guests, signed-in users and reviewers see the same internal links. Current profile icon is a static UI fallback; no user data, API, database, authorization decision or write action. Future avatar must be shown only for the authenticated user. Keep keyboard/touch access, focus visibility and reduced-motion behavior; verify the phone/tablet dock during owner review. |
| Authentication/saves/trips | Not implemented | Planned access: guest cannot view personal trips; owner can edit/export/share own trips; another signed-in user must not read/edit the owner's original, but can view the approved read-only share and create a separate editable copy; reviewer/admin gets no automatic access without an explicitly granted role. My Trips is planned to include a trip-level illustrative budget, explicit PDF export, and revocable share links. Shared links require sign-in and are read-only; “Add to My Trips” creates a separate recipient-owned copy. PDF/share responses include only explicitly selected fields, never private account data or internal IDs by default. Before implementation, approve shapes and define server authorization, RLS, high-entropy token generation, revocation/expiry, share scope, rate limits, CSRF/session handling and focused allow/deny checks. No paid service is assumed; platform/device PDF and share capabilities are preferred if they meet these controls. |
| Contributions/moderation | Not implemented | Require private media strategy, review state model, rights and role controls. |
| Shared trips | Not implemented | Require scoped read-only, revocable access design. |

## Demo-to-production rule

Do not quietly replace static demo data with a live service. Present data shapes, data provenance, authorization, limits, cost and security checks first; obtain owner approval at the project gate.
