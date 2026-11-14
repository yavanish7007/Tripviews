# TripViews Task Plan

**Status:** UI-first sequence owner-approved: complete planned UI prototypes before backend integration, while keeping security boundaries documented and all personal/admin pages clearly demo-only. My Trips and Trip builder are approved; Create Trip is accepted provisionally, with a visual reference to come before revisiting it. No authentication or persistence is connected.

## Immediate next steps

1. Review the Home hero's inward-curved gallery with the newly added scroll-linked depth on desktop, tablet and phone, in both themes and with reduced motion.
2. Owner reviews this Home motion pass before any further Home visual work or expansion of the effects.
3. After the motion review, the next planned screen is the Super Admin dashboard `/admin`, before `/admin/review`. Its image and layout notes are saved in `docs/references/super-admin-dashboard.png` and `docs/references/super-admin-dashboard.md`. Present the adapted scope/layout and unresolved navigation details for approval before building it.
4. Request/use the owner's visual reference before revisiting or finalizing the Create Trip itinerary layout.
5. After the UI prototypes are reviewed, prepare Supabase Auth, server authorization, least-privilege grants and RLS before connecting real trip forms or personal data.
6. Keep Instagram field notes non-persistent until private storage is designed and approved; do not send Instagram messages.
7. Continue documenting data shapes, access matrices and threat models; complete feature-specific security review before any data-backed implementation.
8. For each proposed feature, decide and document its page/account surface and required roles. Explicitly discuss super-admin access and related controls for other roles.

## MVP screen queue

- [x] Home responsive visual prototype; reviewed in conversation.
- [ ] Review the current Home hero gallery and scroll-linked depth pass on DMT, both themes and reduced motion.
- [x] Home Instagram field-notes preview; non-saving, with optional preview, consent-gated submit, celebratory confirmation, and clear/reset.
- [x] Explore responsive visual prototype, static search and multi-tag filters; reviewed in conversation.
- [x] Destination guide template exists for the four initial destinations; later owner-directed iterations led to the approved Place detail plan.
- [x] Place detail demo screen built at `/places/[slug]`, including the Creator's perspective and community invite; approved 2026-10-22.
- [x] My Trips visual demo built at `/trips`; approved 2026-10-22. Create a trip opens the non-saving form preview at `/trips/new`.
- [x] Core Trip/TripDay/TripItem shape proposal and guest/owner/other/reviewer access intent approved 2026-10-22; detailed limits, share lifetime and PDF field policy remain to settle before backend work.
  - [x] Create Trip non-saving preview at `/trips/new`; owner considers it good enough to proceed on 2026-10-22. Layout is provisional; owner will provide a visual reference before a future revision.
- [x] Trip builder demo at `/trips/example-kasar`; fixed illustrative data and page-local edits only, including a bus/train vs own-vehicle budget selector. Owner approved 2026-10-22; no persistence or auth.
- [x] Shared trip preview at `/share/example-kasar`; owner approved. Read-only sample, prototype sign-in gate and copy explanation only; no real tokens or backend access.
- [x] Review the updated `/account` screen; owner approved 2026-11-08. Current mobile view, including avatar choice, approved 2026-11-14. No auth is connected.
- [x] Review the `/dashboard` sample-only user dashboard prototype; owner accepted the visual version for now on 2026-11-08. Current mobile view, including profile and footer layout, approved 2026-11-14. Production dashboard must show only the authenticated user's own records after authorization is implemented.
- [ ] Super Admin dashboard `/admin` (next screen, before `/admin/review`): owner-focused, desktop-first and responsive; left admin-section dock and a right capsule/icon dock whose labels are available on hover, keyboard focus and touch; configurable widget layout; illustrative operational statistics; structured guide/page content management; review/status operations. Wait for the owner's prototype before UI design. Current version remains a static demo with no real data or admin actions.
- [ ] Security plan for `/admin`: guests, ordinary users and creators denied; reviewers limited to explicitly assigned review tasks; only server-verified super-admin gets separately granted admin capabilities. No client role trust or self-grant; future actions require server checks, RLS, least privilege and audit events.
- [ ] Include super-admin place/destination content management: structured add/edit/publish/unpublish flow so routine guide additions do not require code edits. Match the current destination/place guide fields and repeatable sections, including hero/gallery image references, captions, credits and permissions; use the research template for factual source/verification fields. Keep drafts private and published records public. Decide approved static image selection separately because visitor photo uploads are excluded from v1.
- [ ] My Trips real features: private saved-trip list, create/continue planning, per-trip illustrative budget calculator, PDF export, and revocable share-link management. Requires Supabase Auth and server/database access controls before persistence.
- [x] Trip builder visual demo with editable day-by-day itinerary and illustrative budget; real persistence remains pending.
- [ ] Sign-in-gated, read-only shared trip; recipient can add an editable personal copy; owner can revoke link.
- [x] Review updated `/account` sign-in/create-account screen; owner approved 2026-11-08. No auth is connected.
- [x] Review `/account` create-account avatar selection and live profile preview; 13 bundled choices, no upload or persistence. Owner approved the current mobile view on 2026-11-14.
- [x] Review `/dashboard`: sample profile and 13 local avatar choices; local-only profile edits; Instagram bar; sample metrics; place suggestion with itinerary; locked attachment “Coming soon” card; sample status timeline; moving recently-visited strip. Owner approved the current mobile view on 2026-11-14. Nothing submits or persists; super-admin status updates and secure private uploads remain backend work.
- [x] Dashboard mobile follow-up review: owner approved the profile/avatar layout, widget stacking, recent-views rail and footer on 2026-11-14.
- [x] Review responsive `/account` sign-in/create-account mobile view; owner approved 2026-11-14.
- [x] Review sample-only `/dashboard` prototype; visual version accepted for now 2026-11-08. Production private user dashboard still requires backend authorization.
- [ ] Complete the Super Admin scope, data shapes and access matrix in `FEATURES DEVELOPMENT.md` before any backend/admin functionality is connected.
- [ ] Build the private reviewer queue `/admin/review` after `/admin` has been built and reviewed. The queue handles creator submissions and reports with reviewer-assignment limits; only server-verified, appropriately assigned reviewers can perform allowed review actions. The separate Super Admin screen handles wider administration.
- [ ] Build the private “Suggest a place” request and super-admin review/status operations. Status flow: sent → in review → accepted → available on site; only server-verified super-admin can change status. Decide guest/sign-in eligibility, quotas/file limits, retention/deletion, content scanning, spam controls and allow/deny checks before any backend/storage implementation.
- [ ] Instagram Story/device-share entry point for the same share link; no direct Instagram API integration planned.
- [x] `/contribute` contribution composer UI prototype; local preview only, not submitted or stored. Owner approved for now on 2026-11-14.
- [ ] Real sign-in-gated contribution submission, private status access, and reviewer workflow after the UI screens and data shapes are approved.
- [x] `/creator/submissions` sample-only status list with local filters and example reviewer feedback; owner approved for now on 2026-11-14.
- [ ] Private reviewer queue and report workflow.
- [ ] About, Contact, Privacy, Terms.

## Cross-cutting work

- [x] Core Trip/TripDay/TripItem domain shapes approved; [ ] approve remaining domain shapes as their features are designed.
- [ ] Per-feature threat models and guest/owner/other-user/reviewer access matrices.
- [ ] Define private storage, consent wording, retention and owner-only access for Instagram field notes before collecting real submissions.
- [ ] Supabase Auth, PostgreSQL schema, least-privilege grants and RLS.
- [Later phase] If user photo/video uploads are reintroduced after v1, implement private creator-media storage, server-side validation, quotas, moderation and EXIF policy before enabling them.
- [ ] Rate limits and abuse handling for auth, saving, sharing, reports and uploads.
- [ ] Production hosting decision and deployment prototype.
- [ ] Source and verify destination information and budget rates; current numbers are illustrative.
- [ ] Map owner-provided gallery photos to the 8 gallery frames per destination.
- [ ] Decide distance-based pricing and multi-person/per-person estimate behavior.
- [ ] Decide safe, revocable share-link lifetime/audience and response fields.
- [ ] Define PDF fields and default exclusions for private notes/account data; specify token entropy, link expiry/revocation, permitted shared fields, and server/RLS allow/deny behavior before implementation.
- [ ] Accessibility, mobile-device and security-focused checks for each implemented control.
- [ ] India-specific privacy/legal owner review before collection or public launch.

## Not planned for MVP (revisit only with owner direction)

Bookings, direct messages, public comments, social feed, user photo/video uploads in the first release, unlimited video/4K, AI planning, native mobile apps, and unverified live weather or route-risk claims. Revisit creator media uploads after v1; planned cost savings are intended for ads and marketing.

## Decisions required from owner

- [ ] Review the reversible sitewide studio-polish pass: page-entry reveal, tiered shadows, shared interaction timing and focus treatment.
- [ ] Review the reversible premium visual-foundation trial in the browser and decide whether to keep, revise, or roll it back before treating its palette and typography as the shared design system.
- [ ] Review the sitewide scroll-depth motion trial on desktop, tablet and phone. It gives marked sections and otherwise-unmarked main-page panels a restrained 3D reveal that tracks both scroll directions, with reduced depth on touch-sized screens and reduced-motion support. Decide whether to keep, tune, or revert after device review.
- [ ] Review the Home curved gallery after the continuous-loop fix: it rotates the full ring without a hover/focus pause or hard edge cutoff, and pauses only offscreen or when the tab is hidden. Check initial load, scroll down/up, refresh, desktop/tablet/phone and reduced motion.

See `MEMORY.md` section **Open decisions**. Do not infer a decision from the presence of a placeholder or a technology listed as proposed in README.
