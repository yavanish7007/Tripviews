# TripViews API Plan

**Status:** No TripViews application API routes or product data endpoints are implemented. Existing pages currently use static local data and browser-local demo behavior.

## Design requirements

- Define request/response contracts from approved domain data shapes before implementation.
- Prefer server handlers/actions with explicit schemas, bounded payloads and safe errors.
- Authenticate with Supabase Auth where the feature requires an account; enforce authorization server-side and again at database/storage boundaries.
- For every route define guest, owner, other-user and reviewer/admin allow/deny behavior.
- Validate path IDs, query parameters, body size, enum values, dates, counts, strings and file metadata. Do not trust client-provided ownership or moderation state.
- Use safe same-site request protections for writes, appropriate session/cookie handling, origin/CSRF protection as applicable, and rate limits.
- Return minimum necessary fields. Never return service credentials, private user data, storage secrets or stack traces.
- Render user strings as text; avoid HTML injection. Avoid user-controlled redirect destinations and user-provided fetch URLs.
- Add abuse handling and idempotency where repeated requests could create duplicate saves, shares or reports.

## Potential future API capabilities (not implemented)

| Capability | Access intent | Important controls |
|---|---|---|
| Public published destination/place read | Guest and signed-in users | Public-only fields; bounded pagination/search; no drafts. |
| Save/remove place | Authenticated owner only | Ownership from verified session, unique owner/place constraint, request rate limit. |
| Create/update trip | Authenticated owner only | Verify trip ownership on every mutation; validate itinerary IDs and lengths. |
| Create/revoke share | Trip owner only | High-entropy token, limited DTO, read-only behavior, revocation and throttling. |
| Shared trip read | Authenticated recipient with an active share link | Read-only minimal fields; sign-in required; expiration/revocation; avoid token leakage in logs/referrers. |
| Copy shared trip | Authenticated recipient | Create a new recipient-owned trip from an explicit allowlist of shared fields; never mutate the owner's original; enforce quotas and idempotency. |
| Export trip PDF | Authenticated owner of trip (or an explicitly approved shared projection later) | Owner check on server; explicit export action; omit account data/private notes/internal IDs by default; bounded response size; safe text rendering. |
| Submit/edit contribution | Authenticated creator | Server validates state, ownership, rights confirmation and quota; keep private. |
| Upload authorization/finalization | Authenticated creator; server-mediated | Type/size/quota checks, randomized scoped paths, short-lived capability, actual-file validation and private quarantine. |
| Review/moderate | Reviewer role only | Server and DB authorization, allowed state transitions, audit records and safe media preview. |
| Submit place suggestion | Planned authenticated owner; final guest policy undecided | Bounded place/region/itinerary input, session-derived owner, spam limits, private-by-default response and idempotency/rate controls. |
| Upload suggestion attachment | Planned authenticated owner; server-mediated | Private quarantine only; allowlist and actual content validation, size/count/combined quota, randomized owner-scoped keys, storage RLS, no public URLs. Supported candidate types: JPEG/PNG/WebP, PDF, DOC/DOCX. |
| Read suggestion status | Suggestion owner only; authorized super-admin queue | Owner-scoped query and RLS; never accept owner ID from client. Return only the owner's status and safe review note. |
| Update suggestion status | Super-admin only | Server-verified role and DB policy, constrained state transition, audit actor/time, no client-controlled publication. `available_on_site` follows a separately authorized guide publish action. |
| Submit report | Guest or authenticated user per final decision | Bounded input, abuse rate limit, avoid exposing reporter details, safe content handling. |

Names, HTTP methods, schemas and route locations are undecided. Do not create an endpoint just because it appears in this plan.

## Rate-limit plan (cost-conscious proposal)

Begin with provider-supported auth protections plus an application-level low-cost or self-hosted/shared-store limiter if available. In-memory limits alone do not protect a multi-instance deployment. Define limits for sign-in, recovery, saves, share creation/access, reports and uploads; include per-account and per-network controls while minimizing personal data retention. Identify and obtain approval for any paid provider before relying on it.

## Verification requirements

For each implemented endpoint, exercise valid and invalid payloads, guest denial, owner access, cross-owner IDOR attempts, reviewer allow/deny, rate limits, replay/duplicate requests, malformed IDs, oversized bodies, safe errors and logging redaction. Use a separate test project/dataset for data-backed checks.
