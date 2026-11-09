# TripViews Database Plan

**Status:** No database is implemented. Supabase PostgreSQL is the approved direction. The core Trip/TripDay/TripItem domain-shape proposal and intended access model were approved on 2026-10-22; migrations still require owner setup and feature-specific security review.

## Principles

- Do not create production schema until the shared TripViews domain shapes have been presented to and approved by the owner.
- Use least-privilege grants and enable/review RLS for every table exposed through Supabase APIs.
- Deny by default. Specify guest, owner, another user and reviewer/admin behavior for each table and operation.
- Do not trust client-supplied owner IDs, reviewer role flags, status values, prices or moderation decisions.
- Keep drafts, trips, reports and unapproved submissions private. Public endpoints expose approved, minimal fields only.
- Use server-side validation and authorization in addition to RLS; test both boundaries.
- Avoid storing passwords or raw share tokens. Authentication belongs to Supabase Auth. If share tokens are used, prefer high-entropy random values and a hash at rest.
- Keep secrets and service-role keys server-side; never place them in browser code.

## Candidate domain entities (proposed; not approved schema)

| Entity | Purpose | Likely ownership/visibility |
|---|---|---|
| profiles | Minimal app profile linked to auth user | Owner-editable; public fields must be explicitly selected. Instagram username optional, visibility undecided/private by default. |
| destinations | Published destination guide metadata | Public read of published fields; reviewer/admin controls publication. |
| places | Published points of interest linked to a destination | Public read of approved fields; creator/reviewer workflow subject to design. |
| trips | User's trip title, destination and settings | Owner-only except minimal shared view. |
| trip_days | Day grouping and ordering for trip itinerary | Inherits trip owner/share policy. |
| trip_items | Places/notes/order within an itinerary | Inherits trip owner/share policy; shared DTO excludes private notes unless intentionally shared. |
| contributions | Creator submitted place/tip/media metadata and state | Creator owner and reviewers only until approved; public only through approved publication fields. |
| media_assets | Storage key, type, size, checksum, dimensions, creator and review state | Private by default; scoped owner/reviewer reads; public delivery only after approval. |
| reports | User reports and resolution details | Reporter and reviewers only; reported user must not see private reporter details. |
| share_links | Hash, trip ID, expiry/revocation metadata | Owner controls; recipients receive only the explicitly scoped read-only view. |
| audit_events | Security-sensitive moderation/sharing events | Reviewer/operations-only; no secrets or unnecessary personal content. |

These are conceptual shapes for review, not finalized table names, columns or migrations.

## Owner-approved Trip and itinerary domain shapes — not a database migration

This proposal supports the My Trips creation flow, a day-by-day builder, an illustrative budget, and later PDF/share features. It is a domain model proposal, not a database migration.

| Shape | Proposed fields | Notes |
|---|---|---|
| `Trip` | `id`, `ownerUserId`, `title`, `primaryDestinationId` (optional), `originCity` (optional), `startDate` (optional), `endDate` (optional), `travelerCount` (default 1), `createdAt`, `updatedAt` | Private by default. Itinerary places can span destinations; primary destination is for display/filtering. `ownerUserId` always comes from the verified server session. Avoid storing a calculated estimate as authoritative price. |
| `TripDay` | `id`, `tripId`, `dayNumber`, `date` (optional), `title` (optional), `privateNote` (optional), `position` | Day order is controlled by the owner; dates must be valid and fall within trip dates when dates are present. |
| `TripItem` | `id`, `tripDayId`, `placeId` (optional), `label` (free-text place name), `category` (`route`, `viewpoint`, `cafe`, `must-visit`, `other`), `plannedTime` (optional local time), `position`, `privateNote` (optional) | Revised to support owner-requested custom route stops, cafés, viewpoints and temples beyond the finite public catalog. Validate text length and category on server; preserve itinerary order. Reordering/removing items must verify ownership through the parent trip. This is a proposal revision, not a migration. |
| `TripBudgetEstimate` (computed view, not stored initially) | `originCity`, destination, dates/duration, traveler count, transport choice, line-item estimates, total, per-person estimate, disclaimer | Estimate is illustrative and calculated from reviewed local rates. No booking, payment or live quote. Persist only if the owner approves a future snapshot/audit need. |

## Proposed place suggestion shapes — owner direction recorded 2026-11-09; not approved schema

| Shape | Proposed fields | Notes |
|---|---|---|
| `PlaceSuggestion` | `id`, `ownerUserId`, `placeName`, `regionOrNearestTown`, `itineraryText`, `status` (`sent`, `in_review`, `accepted`, `available_on_site`), `createdAt`, `updatedAt`, `reviewedBy` (nullable), `reviewNote` (private, nullable) | Private to the owner and authorized super-admin/reviewer queue. Status is server-managed, not client-editable. `available_on_site` means the linked guide is published; it should not itself publish a guide. |
| `SuggestionAttachment` | `id`, `suggestionId`, `ownerUserId`, `privateStorageKey`, `originalName` (display-only, bounded), `detectedType`, `sizeBytes`, `checksum`, `reviewState`, `createdAt`, `retentionUntil` | Optional JPEG/PNG/WebP screenshot, PDF, DOC or DOCX. Binary stays in private quarantine until checked. Never store a client-selected storage path as authority. Owner and authorized reviewer access only. |

The current `/dashboard` form is an unsent preview. It selects at most three files of up to 8 MB each for local display; it reads no file content and makes no request. The file extension and size checks are UX only. Guest eligibility, server limits/quotas, retention, malware/content-disarm policy, reviewer scope and deletion flow must be reviewed before migrations or storage setup.

Suggested first creation flow: signed-out user selects Create a trip and is sent to sign-in with the action preserved; signed-in user creates a private draft with a title and optional destination/origin/dates, then continues into the builder. Trip content is private until the owner explicitly shares a limited read-only projection. A recipient must authenticate to view the projection; “Add to My Trips” copies approved fields into a new trip owned by that recipient. The original remains unchanged.

### Proposed trip access matrix

| Data/action | Guest | Trip owner | Other signed-in user | Reviewer/admin |
|---|---|---|---|---|
| List/read private trips | Deny | Own trips only | Deny | Deny by default |
| Create/update/delete trip, days or items | Deny | Own trips only | Deny | Deny by default |
| Read shared trip | Deny; preserve return to sign-in | Owner can view original | Allow minimal read-only projection only after authentication and with an active, unexpired share | No special access by default |
| Copy shared trip to own account | Deny until authenticated | Not applicable | Allow a validated copy into own account; subsequent edits affect only the copy | Deny by default |
| Create/revoke share | Deny | Own trip only | Deny | Deny by default |
| Export PDF | Deny | Own trip after explicit action | Only their own copy; shared projection export is a future explicit decision | Deny by default |

Security controls before implementation: verify Supabase Auth on every server mutation/read; derive owner IDs from session, never request bodies; enforce ownership in server code and RLS on every exposed trip table; deny by default including reviewer access; validate dates, counts, text lengths and item ownership; bound trip/day/item counts; protect writes against CSRF; use safe errors and logs without private notes or tokens. Share tokens should be high-entropy, stored hashed, revocable/expiring, excluded from logs/referrers, and return only selected fields. Rate-limit create/update/copy/export/share actions with low-cost controls; identify any paid provider before reliance. No paid service is needed for this proposal.

Focused checks required when implemented: guest CRUD denied; owner CRUD allowed only for own records; cross-user ID/IDOR reads and writes denied; reviewer denied without a separately approved role; share projection read-only and unavailable before sign-in or after revocation/expiry; copying creates an independent recipient-owned trip; unsafe/oversized fields and excessive itinerary sizes rejected; private notes and identifiers omitted from PDF/share output unless explicitly approved. Remaining risks: retention/deletion, reviewer support access, exact sharing lifetime/scope, and India-specific privacy/legal review remain undecided.

## Candidate access matrix (must be refined per feature)

| Data/action | Guest | Owner | Other signed-in user | Reviewer/admin |
|---|---|---|---|---|
| Published destination/place | Read approved public fields | Same | Same | Read and moderate with audit trail |
| Private trip | Deny | Read/write own | Deny | Deny by default; access only if a narrowly justified support workflow is approved and audited |
| Shared trip | Deny; redirect to sign-in while preserving return action | Read/write original and revoke | Authenticated recipient may read minimal active shared projection only | No special access by default |
| Unapproved contribution/media | Deny | Read/edit own draft or submission as allowed | Deny | Read/review under assigned role |
| Approved contribution fields | Read published subset | Manage own creator-submission status as designed | Read published subset | Review/hide with audit |
| Report details | Submit; no list access | Read own report status only if decided | Deny | Read/resolve; minimize reporter identity exposure |
| Profile | No private profile read | Read/update own allowed fields | Only explicitly public fields | Minimal role administration; audit |

## Controls to settle before migration

- Primary keys, foreign keys, unique constraints, deletion/retention and publication state model.
- Supabase Auth user mapping and profile creation strategy.
- RLS policies for select/insert/update/delete including state transitions and reviewer role source.
- Service-role usage boundaries and RPC/function permissions, if any.
- Search indexing and query limits if data-backed search is added.
- Share-link lookup, hash handling, expiry, revocation and abuse controls.
- Backup, restore, retention, deletion requests and audit-log policy.

## Required verification when implemented

Use separate guest, owner, other-user and reviewer identities. Attempt both allowed and denied reads/writes directly through server/database paths; verify anonymous API access, cross-owner IDs, role escalation, unpublished rows and revoked shares. Never call a UI-only check sufficient.
