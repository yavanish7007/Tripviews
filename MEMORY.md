# TripViews Project Memory

This file records durable decisions and the current product state. It is not a substitute for source code, a privacy policy or a security audit. Last consolidated: 2026-10-22.

## Durable decisions

- Product: responsive travel discovery and trip-planning web app, initially for mountain destination guides.
- Initial destinations: Kasar, Munsyari, Jibhi and Sojha.
- Use the approved page map in README and build one screen at a time; stop at each screen for owner review.
- Use the shared TripViews visual style throughout: sage/forest/teal, dark blurred liquid glass, destination photography, intentional organic shapes and smooth restrained motion.
- The My Trips hero glossy wave is the shared glass-surface sheen reference. Reuse a subtler slow wave across cards, forms and main page containers, respecting reduced-motion preferences.
- Navigation stays its own blurred capsule for now; the attempted connection/overlap with the hero was reverted at the owner's direction.
- The account entry is a circular profile slot inside the navigation capsule. Until authentication exists, use a neutral profile icon; later show only the signed-in user's avatar in that same slot.
- After scrolling, only the navigation capsule remains docked; hide the TripViews mark/name. Keep the capsule floating gently, dock it smoothly without shifting page content, and honor reduced-motion preferences.
- On mobile and touch-first tablets, dock that capsule at the bottom safe area after scrolling; leave the initial header at the top. Desktop remains top-docked.
- Theme preference starts in dark mode regardless of device setting and remembers a manual light/dark toggle. The requested dark direction is near-black/slate with subtle cool highlights and clear, shiny blurred glass across page and inner surfaces (not a green page background); use a 38px toggle comfortably inset from the viewport edges and a neutral charcoal profile action in dark mode.
- Keep the desktop capsule centered and the same resting size in initial and docked header states. Briefly squeeze it very slightly during active scrolling, restore it smoothly after scrolling stops, and release the squeeze immediately while returning near the top. Show a small shared back-to-top control after scrolling, clear of the mobile/tablet dock.
- Design for desktop, tablet and mobile. Mobile controls must function, not only look correct.
- Every destination hero gets a place-specific poetic line; maintain a consistent image frame/crop.
- Saving places or trips requires sign-in. Signed-out users should resume the action after signing in.
- Instagram username is optional profile information, not a login credential. Public visibility is undecided; default private.
- Creator submissions require sign-in and must be private pending approval, with permission and attribution captured.
- First-release decision: do not offer user photo/video uploads or creator media attachments in v1. Keep contribution submissions text-only initially; use the resulting storage, moderation and media-processing savings toward ads and marketing. Curated site photography provided by the owner is still allowed as static project assets. Revisit user uploads after launch based on budget and demand; if reintroduced, retain all required server-side validation, private storage, moderation, quota and access controls.
- First-release feature proposal: let travelers request a guide for a place missing from TripViews, with requests reviewed in the super-admin area. Suggestions must remain private. Before implementation, decide guest vs sign-in submission, minimum fields, retention/deletion, abuse limits and server/database controls; do not imply a requested place is guaranteed to be added.
- Feature-placement rule: before building a feature, discuss and document which page/account surfaces and user roles need it. Whenever a feature needs a super-admin view or action, explicitly decide and record why, what data/actions it includes, and its access boundaries; also consider whether travelers, creators, reviewers or other roles need a related surface. Do not automatically route every feature to super-admin.
- Content-management direction: add a structured place/destination form to the super-admin dashboard so the owner can create and manage guide records without code changes. It must provide the same structured fields and repeatable content sections as the current Kasar/Munsyari/Jibhi/Sojha guides, including pictures/hero/gallery references, captions, credits and permissions, plus research sources and last-checked dates. Public users see published content only; drafts and edits stay private. Only server-verified super-admins can create/edit/publish/unpublish/remove; reviewers and regular users are denied by default. Build after agreeing field shapes and securing server/database authorization. Visitor photo upload remains out of v1; how admins select or manage images is a separate open decision.
- Shared trips are read-only, limited to intended content, hard to guess and revocable.
- Trip sharing direction: owner can export an itinerary as PDF or share a link, including through the device share sheet/Instagram Story. A recipient must sign in to view the shared trip, which is read-only; “Add to My Trips” creates a separate editable copy under the recipient's account. Never let a recipient edit the owner's original trip through the share link. Link issuance, revocation, fields exposed, expiration and copy behavior require approved data shapes and security design before implementation.
- Owner approved the core Trip/TripDay/TripItem shape proposal and its access intent on 2026-10-22. Detailed limits, share lifetime/scope, retention and PDF field policy remain open. Approval is for the proposed domain shapes, not a database schema or authorization implementation.
- The owner considers the current `/trips/new` day-wise itinerary preview good enough to move forward, but wants to provide a visual reference before we revisit or finalize that layout. Ask for/use that reference at the next Create Trip layout revision; do not treat the current design as final.
- Owner-approved sequencing: complete UI prototypes for the planned pages first, then begin backend integration. Keep security requirements documented during UI design. Use only clearly labeled fictional/demo data for account, personal dashboard, sharing and super-admin prototypes; never present mock gates as real authorization or enable real account/admin actions before server/database controls exist.
- My Trips should eventually include a per-trip budget calculator. Until local prices and data are verified, its results remain illustrative estimates, not bookings or current quotes. PDF export should expose only an explicit, reviewed trip snapshot and must not leak private account details or internal identifiers.
- Supabase Auth is the chosen direction for accounts. Least-privilege grants and RLS are required on every exposed table. No auth/database exists yet.
- Initial verification direction: use an email confirmation link for account email verification; defer phone OTP until expected usage, SMS provider cost, rate limits/CAPTCHA, and India-specific requirements are reviewed. Production email delivery needs custom SMTP; Supabase's built-in mail service is for testing and has strict limits. This is a planning decision only; providers are not configured.
- Required future account surfaces: an immersive private user dashboard at `/dashboard`; an account screen at `/account` with sign-in/login and create-account modes; and a separate super-admin dashboard at `/admin`. The user dashboard may show only the signed-in user's authorized records. `/admin` must deny ordinary users, guests, and reviewers unless separately granted the super-admin role. Never trust a client-supplied role or allow users to grant themselves elevated access.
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
- Place detail routes now share a responsive template for 12 demo place concepts (three per destination), linked from destination guide cards. The screen includes clearly labeled placeholder content, area-search directions, disabled save messaging, report-process messaging, a Creator's perspective demo card, gallery image placeholders, and a dark glass Instagram/community invite. “Share your experience” links to the Home field-notes preview; the Instagram profile row is a non-clickable placeholder until the owner supplies the public profile URL. No auth, persistence, Instagram messages, or database behavior is connected; owner approved the screen on 2026-10-22.
- The Place detail creator card invites a personal point of view. Optional Instagram profile information remains private by default; public visibility is still undecided.
- Route changes now show a shared branded loading state while the destination route finishes rendering. This improves feedback but does not reduce underlying server-render time. Home and Explore prefetch are enabled in the shared header.
- Public image assets live under `public/images/`.
- `proxy.ts` sets a CSP and response security headers. This is not a substitute for feature authorization or a production security review.
- Next.js dev origins automatically include the laptop's active private IPv4 interfaces, so LAN phone/tablet preview can follow DHCP address changes without manual config edits. Start the dev server with `--hostname 0.0.0.0`; keep it on the trusted local network only.
- No Supabase, database, APIs for product data, sessions, trip saving, share tokens, creator upload, moderation queue or production deployment is connected.
- My Trips at `/trips` has three fixed illustrative itinerary cards and links to public destination guides; the screen was approved 2026-10-22. `/trips/new` is a client-only non-saving preview with title, destination, optional origin/date range and traveler count; day cards; editable route text; categorized free-text stops; optional visit time; manual days without dates; and grouped preview. Edits remain in page memory only. The owner considers the layout good enough to proceed but will provide a reference before it is revisited/finalized.
- `/trips/example-kasar` is an owner-approved Trip builder visual demo with fixed sample content and page-local edits. Its budget selector switches between bus/train and own vehicle and recalculates the illustrative travel line and total from fixed sample figures. It is not a real/private trip; there is no API, auth, database, or save action.
- `/share/example-kasar` is an owner-approved shared-trip UI prototype using one fixed public example. Its demo gate and “add to My Trips” notice are local presentation only; there is no real authentication, share token, private trip lookup, or copy/save operation. The real shared-trip gate must be enforced by server/database controls later.

## Current review state

`/account` sign-in/create-account UI prototype is non-persistent, shows a do-not-enter-real-credentials warning, offers a local recovery notice, and keeps optional Instagram username separate from login (private by default; public visibility undecided). The updated screen with opposite-direction destination rails, pause control, reduced-motion fallback, and social links marked coming soon was approved 2026-11-08. No auth is connected.

The `/dashboard` user dashboard visual prototype was accepted for now on 2026-11-08. The owner supplied a glass analytics dashboard as visual inspiration; the TripViews adaptation uses a scenic featured-plan panel with the owner's large decorative `/public/Avatars/Avatar-1.png`, glass contribution/planning widgets, a small illustrative profile chip and saved-destination shelf. The shared navigation still uses its neutral profile control; the large artwork is not user-specific. Its head rises above the featured panel while its lower edge stays masked, and the pronounced scroll-linked drift moves downward as the feature card travels through view and returns upward on reverse scroll; widgets also use reversible ScrollTrigger reveals. Motion respects reduced-motion preferences. Both dark and light themes are styled. It uses fixed sample content, local public destination images and internal links only; no profile, trip, saved-place or contribution data is loaded or saved. Production dashboard access must be owner-scoped on the server and enforced by RLS before real records are displayed.

The owner has added 13 files under `public/Avatars`. Only `Avatar-1.png` is currently used on the dashboard. At the next work session, ask how the owner wants the avatar set used before integrating or moving the remaining assets. The other 12 large images remain local and uncommitted until their intended use is decided.

Home, Explore, Destination guide, Place detail, My Trips, Trip builder demo, shared-trip preview at `/share/example-kasar`, the updated `/account` prototype and the current `/dashboard` visual prototype have been reviewed/accepted for now. The core trip data-shape proposal was approved on 2026-10-22. The owner accepted `/trips/new` as good enough to proceed, with a reference still needed before its layout is revisited. At the next session, first ask how to use the 13 supplied avatar assets. Then continue one screen at a time with the remaining creator/reviewer and role-restricted super-admin screens. Keep all previews fictional and non-persistent; do not enable real trip persistence or admin actions before Supabase Auth, server authorization, least-privilege grants and RLS are implemented and reviewed.

## Open decisions

- 2026-11-07: A reversible sitewide studio-polish pass adds a short staggered page-entry reveal, shared interaction easing/focus treatment, and tiered surface shadows. The existing brand palette, page layouts, copy, routes and behavior are unchanged; owner review is pending.
- Premium visual-foundation experiment started 2026-11-07: an isolated stylesheet adds twilight/saffron and regional color tokens, self-hosted DM Sans/Cormorant Garamond, shared layout/type/spacing tokens, subtle grain, and app-level Lenis + GSAP ScrollTrigger motion. It is a reversible trial pending owner review, not an approved replacement for the existing design direction. No page behavior, text, routes, filters, search, data, API or security boundary was changed.

- Should Explore receive an Instagram/community invite? Place detail now has an invite card that links to the non-saving Home field-notes preview; no Instagram profile URL has been provided yet.
- Which hosting provider/deployment adapter will be used for the installed Next.js version? README proposes Cloudflare Workers but it is unvalidated.
- Confirm Supabase project, region, supported authentication methods and account recovery settings when integration begins.
- Confirm object storage provider (Cloudflare R2 is proposed), file formats, max size/duration, per-user quotas, retention and public image processing.
- Who can be a reviewer/admin, how that role is granted, and whether multiple reviewer levels are required?
- Should an Instagram username ever be public? No public exposure until explicitly decided.
- How long shared-trip links remain valid, what exact fields they expose, and how owners revoke them. Current direction is sign-in required, read-only viewing, and a separate editable copy after “Add to My Trips.”
- Which fields should PDF exports include by default, and which private notes or personal details must be excluded unless the owner explicitly chooses them?
- What precise source/review process and freshness labels are needed for travel facts and estimates?
- Owner review of India-specific privacy/legal requirements, retention, consent, grievance/contact process and creator rights.
- For Instagram field notes: choose a private storage/retention and owner export workflow before collecting real submissions; never imply a message will definitely be delivered. Meta's messaging API may require the Instagram user to initiate contact.
- Is PWA a later milestone? Is analytics/error monitoring desired, and what privacy/cost limits apply?
- Which free/paid geocoding, maps, email delivery, image processing, rate-limit or MCP integrations are needed? No paid service is approved.

## Current image knowledge

README records `public/images/my-hero-photo.png` as the Home hero. Owner previously added four destination images and one creator image; verify exact filenames and current mappings from the repository before further edits. Destination gallery sets remain pending.
