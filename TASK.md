# TripViews Task Plan

**Status:** UI-first sequence owner-approved: complete planned UI prototypes before backend integration, while keeping security boundaries documented and all personal/admin pages clearly demo-only. The Stitch Home redesign is implemented locally and awaiting owner review; stop here before starting another screen. My Trips and Trip builder are approved; Create Trip is accepted provisionally, with a visual reference to come before revisiting it. No authentication or persistence is connected. The Vercel production-build repair (PR #4) is merged. As of 2026-12-18 production runs `7580514`: the Stitch Home was restored after a merge regression (PR #5) and the Explore ring rotates after navigating from Home (PR #6).

## Immediate next steps

0. Review the local Stitch Home redesign at `http://localhost:3000/` using `home-desktop-1280.png` and `home-mobile-390.png`; it includes a desktop Three.js gallery, mobile CSS fallback, GSAP ScrollTrigger camera movement and Lenis. Build, typecheck and scroll trace are complete. Home only; wait for owner feedback before any other screen. The package manifest and pnpm lockfile now align on Next.js 16.5.0.
1. Owner reviews the `/admin` Super Admin overview prototype on desktop, tablet and phone, in both themes.
2. Wait for approval or requested changes on `/admin`; do not start the next screen before review.
3. After `/admin` approval, build the private review queue `/admin/review` as its own screen and stop for review.
4. Review the refreshed Stitch Home at desktop and phone widths, both themes, and reduced motion; verify story, gallery and scroll motion before approving the Home gate.
5. Request/use the owner's visual reference before revisiting or finalizing the Create Trip itinerary layout.
6. After the UI prototypes are reviewed, prepare Supabase Auth, server authorization, least-privilege grants and RLS before connecting real trip forms or personal data.
6. Keep Instagram field notes non-persistent until private storage is designed and approved; do not send Instagram messages.
7. Continue documenting data shapes, access matrices and threat models; complete feature-specific security review before any data-backed implementation.
8. For each proposed feature, decide and document its page/account surface and required roles. Explicitly discuss super-admin access and related controls for other roles.
9. Owner supplied a Stitch redesign export at `stitch_tripviews_3d_ui_redesign/stitch_tripviews_3d_ui_redesign/` with screen HTML and a design-system note. Map the screens to routes, then port one selected screen at a time and stop for owner review between screens. Preserve required glass/theme/section-depth/dashboard-avatar behaviors. See `docs/STITCH SCREEN WORKFLOW.md`.
10. Use **DEV** (localhost), **STG** (Vercel Preview on `codex/` branches), and **PROD** (Vercel Production). Pushes to `main` currently trigger PROD. Do not deploy/promote to PROD without explicit owner approval.

## MVP screen queue

- [x] Home responsive visual prototype; reviewed in conversation.
- [ ] Review `/admin` overview demo on DMT and both themes. It contains only static sample data, does not save or perform administrative actions, and is not protected.
- [ ] After `/admin` approval, build and review `/admin/review` as a separate screen.
- [ ] Owner review the Stitch Home refresh: 1280px/390px screenshots, reduced-motion check, desktop 3D canvas, phone CSS fallback, scroll trace. No next screen before approval.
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
- [x] Build the `/admin` overview visual prototype: owner-focused desktop workspace with responsive left/right docks, sample operational metrics, catalog preview, activity and review widgets. Static sample content only; widget customization, structured guide editing and review actions remain future screens/features.
- [x] Document `/admin` security scope: guest/user/creator deny, reviewers only assigned review tasks, explicit server-verified super-admin grants, no client role trust or self-grant. Real admin access/actions still require server checks, RLS, least privilege and audit events.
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
- [x] Complete the initial Super Admin scope and access matrix in `FEATURES DEVELOPMENT.md`; detailed backend data shapes and security implementation remain pending before any real data/admin functionality is connected.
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
- [x] Protected Vercel test deployment is live at `https://tripviews.vercel.app/`; Vercel Authentication protects all deployment URLs. GitHub `main` is the production branch, and non-main branches create previews. Keep Hobby use personal/non-commercial; do not make the app public until application auth, authorization and RLS are implemented.
- [ ] Source and verify destination information and budget rates; current numbers are illustrative.
- [ ] Map owner-provided gallery photos to the 8 gallery frames per destination.
- [ ] Decide distance-based pricing and multi-person/per-person estimate behavior.
- [ ] Decide safe, revocable share-link lifetime/audience and response fields.
- [ ] Define PDF fields and default exclusions for private notes/account data; specify token entropy, link expiry/revocation, permitted shared fields, and server/RLS allow/deny behavior before implementation.
- [x] Home release candidate: full Home UI, motion, responsive navigation/theme and optimized photos prepared on `codex/next-security-upgrade`; validate and push Vercel Preview. Production promotion still needs explicit owner approval.
- [ ] Accessibility, mobile-device and security-focused checks for each implemented control.
- [ ] India-specific privacy/legal owner review before collection or public launch.

## Not planned for MVP (revisit only with owner direction)

Bookings, direct messages, public comments, social feed, user photo/video uploads in the first release, unlimited video/4K, AI planning, native mobile apps, and unverified live weather or route-risk claims. Revisit creator media uploads after v1; planned cost savings are intended for ads and marketing.

## Decisions required from owner

- [ ] Review the reversible sitewide studio-polish pass: page-entry reveal, tiered shadows, shared interaction timing and focus treatment.
- [ ] Review the reversible premium visual-foundation trial in the browser and decide whether to keep, revise, or roll it back before treating its palette and typography as the shared design system.
- [ ] Review the shared sitewide scroll-depth motion on desktop, tablet and phone after the performance fix. It keeps native desktop scrolling, uses a single frame-batched read-then-write driver with untransformed geometry, and avoids scroll-time blur; Home retains its dedicated gallery motion. Confirm depth is visible and reversible on each page and reduced motion remains static.
- [ ] Review the decorative Home curved gallery: cards are non-clickable, non-focusable and have no hover lift; the ring moves continuously without interaction pauses or a hard edge cutoff, and pauses only offscreen or when the tab is hidden. Check initial load, scroll down/up, refresh, desktop/tablet/phone and reduced motion.

See `MEMORY.md` section **Open decisions**. Do not infer a decision from the presence of a placeholder or a technology listed as proposed in README.
