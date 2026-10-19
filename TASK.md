# TripViews Task Plan

**Status:** Place detail demo screen is built and awaiting owner review. Home field-notes preview remains non-saving; route transitions now show an immediate branded loading state.

## Immediate next steps

1. Stop for owner review of the Place detail page and its mobile layout.
2. After approval, begin My Trips one screen at a time and stop for review.
3. Keep Instagram field notes non-persistent until private storage is designed and approved; do not send Instagram messages.
4. Before data-backed work, present the data shapes, access matrix and threat model for approval; Supabase is not required for static UI review.

## MVP screen queue

- [x] Home responsive visual prototype; reviewed in conversation.
- [x] Home Instagram field-notes preview; non-saving, with optional preview, consent-gated submit, celebratory confirmation, and clear/reset.
- [x] Explore responsive visual prototype, static search and multi-tag filters; reviewed in conversation.
- [x] Destination guide template exists for the four initial destinations; later owner-directed iterations led to the approved Place detail plan.
- [ ] Place detail demo screen built at `/places/[slug]`, linked from the guide and including the Creator's perspective card; awaiting owner review.
- [ ] My Trips.
- [ ] Trip builder.
- [ ] Read-only shared trip and revocation flow.
- [ ] Account/sign-in/create-account experience.
- [ ] Contribution submission.
- [ ] Creator submission status.
- [ ] Private reviewer queue and report workflow.
- [ ] About, Contact, Privacy, Terms.

## Cross-cutting work

- [ ] Owner approval of shared domain data shapes.
- [ ] Per-feature threat models and guest/owner/other-user/reviewer access matrices.
- [ ] Define private storage, consent wording, retention and owner-only access for Instagram field notes before collecting real submissions.
- [ ] Supabase Auth, PostgreSQL schema, least-privilege grants and RLS.
- [ ] Private creator-media storage, upload validation, quotas, moderation and EXIF policy.
- [ ] Rate limits and abuse handling for auth, saving, sharing, reports and uploads.
- [ ] Production hosting decision and deployment prototype.
- [ ] Source and verify destination information and budget rates; current numbers are illustrative.
- [ ] Map owner-provided gallery photos to the 8 gallery frames per destination.
- [ ] Decide distance-based pricing and multi-person/per-person estimate behavior.
- [ ] Decide safe, revocable share-link lifetime/audience and response fields.
- [ ] Accessibility, mobile-device and security-focused checks for each implemented control.
- [ ] India-specific privacy/legal owner review before collection or public launch.

## Not planned for MVP (revisit only with owner direction)

Bookings, direct messages, public comments, social feed, unlimited video/4K, AI planning, native mobile apps, and unverified live weather or route-risk claims.

## Decisions required from owner

See `MEMORY.md` section **Open decisions**. Do not infer a decision from the presence of a placeholder or a technology listed as proposed in README.
