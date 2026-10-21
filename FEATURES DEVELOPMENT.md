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

Use the approved page map and `TASK.md`. Place detail is built and awaiting owner review; start My Trips only after approval. Data-backed saves, trips, accounts and creator flows require approved data shapes first.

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
| Place detail | Static demo guide at `/places/[slug]`; awaiting owner review | No account data, save operation, API, database or uploads. |
| Route loading feedback | Shared branded fallback for route transitions | UI-only; user data and authorization paths do not change. |
| Responsive navigation, account entry and return-to-top | Desktop capsule is centered in the initial and docked headers and keeps the same resting size; it briefly squeezes very slightly during active scrolling and smoothly restores after scrolling stops. It docks at the top on desktop and bottom safe area on mobile/touch-first tablets. A circular profile/sign-in control sits inside it; a small back-to-top control appears after scrolling. | Guests, signed-in users and reviewers see the same internal links. Current profile icon is a static UI fallback; no user data, API, database, authorization decision or write action. Future avatar must be shown only for the authenticated user. Keep keyboard/touch access, focus visibility and reduced-motion behavior; verify the phone/tablet dock during owner review. |
| Authentication/saves/trips | Not implemented | Require approved shapes, Supabase Auth, RLS and per-feature access tests. |
| Contributions/moderation | Not implemented | Require private media strategy, review state model, rights and role controls. |
| Shared trips | Not implemented | Require scoped read-only, revocable access design. |

## Demo-to-production rule

Do not quietly replace static demo data with a live service. Present data shapes, data provenance, authorization, limits, cost and security checks first; obtain owner approval at the project gate.
