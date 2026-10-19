# TripViews Database Plan

**Status:** No database is implemented. Supabase PostgreSQL is the approved direction, pending owner account setup, data-shape review and a feature-specific threat model.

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

## Candidate access matrix (must be refined per feature)

| Data/action | Guest | Owner | Other signed-in user | Reviewer/admin |
|---|---|---|---|---|
| Published destination/place | Read approved public fields | Same | Same | Read and moderate with audit trail |
| Private trip | Deny | Read/write own | Deny | Deny by default; access only if a narrowly justified support workflow is approved and audited |
| Shared trip | Read limited view with valid, active share capability | Read/write and revoke | Read limited view only if authorized by share rule | No special access by default |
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
