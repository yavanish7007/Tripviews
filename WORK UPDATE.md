# TripViews Work Update

This log tracks completed work, the next approval-gated step, and the remaining MVP work. Update it after each work session.

## 2026-10-15

### Completed

- Built the responsive Home page visual prototype for desktop, tablet, and mobile.
- Added the liquid-glass background and panels, destination hero layout, motion effects, and card hover interactions.
- Restored the navigation as a separate blurred glass capsule, as requested.
- Replaced the Home hero image with `public/images/my-hero-photo.png`.
- Added local setup and browser run instructions to the README.
- Confirmed the production build succeeds.

### Next step

- Present the shared TripViews data shapes and a concise threat model/access matrix for owner approval before data-backed features.
- After that approval, begin the Explore destinations screen and stop for review before starting another screen.

### Pending

- Build the remaining MVP screens in the approved page-map order, one at a time, with owner review after each screen.
- Design and implement Supabase Auth, database schema, least-privilege grants, and RLS before storing user-owned trips or contributions.
- Define server-side authorization and guest/owner/other-user/reviewer access behavior for each feature.
- Design private creator submission and media review flows, including secure upload, validation, limits, EXIF handling, and storage access controls.
- Implement revocable, read-only shared trips with limited exposed data.
- Add focused security checks, rate limits, safe rendering, security headers, and dependency/deployment review as each feature is implemented.
- Review India-specific privacy and legal questions with the product owner.

### Security status

The current Home page is a visual prototype. It does not implement authentication, persistence, sharing, creator uploads, reviewer access, or Supabase policies. No security review of those future features is implied by the successful build.

## 2026-10-17

### Completed

- Added the responsive Explore destinations visual prototype at `/destinations`, reusing the approved TripViews header, footer, visual tokens, motion, and local destination photos.
- Built the responsive Destination guide screen at `/destinations/[slug]` using one shared template and illustrative guide content for Kasar, Munsyari, Jibhi, and Sojha.
- Added a unique, evocative serif line to each destination hero and documented it as a required part of future guide entries.
- Refined Explore destination cards with a more compact glass copy panel, full-card destination photography, and shorter card height; shortened guide hero height and removed the reveal trigger that briefly hid its text on page entry.
- Set every destination guide hero to the same fixed, responsive frame and centered cover crop so each place has a consistent image shape without stretching portrait or landscape photos.
- Added a dark blurred glass budget calculator to all four destination guides. It offers Delhi, Lucknow, or Rishikesh; keeps the opened destination read-only; accepts dates; fixes the group at one person; and compares itemized bus and own-vehicle estimates with a 3D result reveal.
- Added an icon-only reset control that restores Delhi, one traveler, blank dates, and no estimate; added bottom breathing room to the empty calculator capsule.
- Replaced the browser-native departure dropdown and date picker popups with custom dark liquid-glass menus and a responsive in-page calendar that keeps the existing city allowlist and date bounds.
- Added a responsive eight-frame editorial gallery to every destination guide, with original short quote overlays, art-directed placeholders, darker blurred glass styling, staggered scroll reveals, and gentle hover depth. The frames are ready for destination photos when the owner adds them; no upload or See more flow was added.
- Recorded distance-based travel estimates and per-person cost splitting as later calculator work; current demo pricing remains fixed and for one traveler.
- Updated Home destination search so Enter or the circular icon-only button opens the matching Explore results and smoothly brings the first result into view. Reduced-motion preferences switch that movement to an immediate scroll.
- Added the same icon-only search action to Explore; live filtering remains active, and Enter or the button scrolls to the first visible card or the empty-results message.
- Kept a sliding glass selection effect on the Explore filter capsule. The highlight tracks pointer/touch movement and settles on release; click and keyboard activation remain available.
- Kept the shared header, footer, and scroll-motion controller in the persistent root site shell. The active navigation item follows the current route, and the same header appears on Home, Explore, and future pages.
- Deferred the navbar swipe/drag interaction because it did not work reliably. The navbar uses its regular route-selected glass treatment for now; no further navbar redesign was made.
- Added client-side search and multi-tag filters over a small static demo collection. Popular and Offbeat are independent tags, and each destination may also carry a region tag; selecting one tag shows all destinations carrying it. Home search terms now carry into Explore.
- Reworked the filter controls into a blurred liquid-glass capsule matching the navigation, with All, Popular, Offbeat, Uttarakhand, and Himachal options. Each destination can carry several tags, so it can appear in multiple matching filters.
- Added clear copy that destination descriptions, budget ranges, and Popular/Offbeat labels are illustrative and not verified travel advice.
- Rewrote the README's local run instructions as a beginner-friendly Windows walkthrough covering one-time setup, opening the site, and stopping the server.
- Updated the README build gate: Home and Explore are approved; the Destination guide is now current for review.
- Updated this work log with today's completed work and remaining steps.
- Confirmed TypeScript type-check and `git diff --check` pass.

### Review gate

- Home and Explore are approved. Stop for owner review of the Destination guide before starting Place detail.
- Guide routes use one shared page template for the four initial destinations.

### Explore screen security notes

- **Data and roles:** Only four static, public demo destination records and local image paths are rendered. Guest, signed-in owner, another user, and reviewer/admin all see the same demo list; there is no private or user-owned data in this screen.
- **Trust boundaries and abuse:** Search/filter state stays in the browser; no API, database, upload, or privileged operation is called. Search input is capped at 60 characters, filter values are a fixed allowlist, and navigation destinations use fixed internal paths. Multiple tags per destination are fixed demo data. React renders the fixed strings as text, so supplied content is not interpreted as HTML.
- **Controls and limits:** No authentication or RLS is needed for this static public prototype. Public scraping remains possible by design. Rate limits, server authorization, RLS/grants, approved-content filtering, and DTO minimization are required when destinations become data-backed. Demo budget ranges may be mistaken for advice despite the on-page notice; replace them with reviewed data before launch.
- **Focused checks:** TypeScript type-check and whitespace/diff check pass; reviewed both capsule controls in the browser. No DB/API authorization tests apply because no data-backed operation exists. Pointer dragging was implemented but has not had a dedicated automated gesture test.

### Home search security notes

- **Data and access matrix:** The submitted value is a public search term in the `q` URL parameter and is used only to filter the four static public destinations. Guests, signed-in owners, other users, and reviewers/admins all receive the same read-only results; this feature exposes no private or user-owned data.
- **Trust boundary and abuse cases:** Browser input crosses into the `/destinations` page as an untrusted GET parameter. Oversized or repeated parameters and script-like input are treated as plain search text. There is no write operation, database query, external redirect, or API call.
- **Controls:** The Home field caps input at 60 characters, the server takes only the first `q` value and caps it at 60 characters, the form posts to a fixed internal route, and React renders the query as text. Scroll behavior respects reduced-motion settings. Because this is a local demo with no authentication or data service, there is no login, RLS, or save rate-limit surface here; public page scraping remains possible by design.
- **Focused checks:** Confirmed the input and server-side query limits, fixed route, safe text rendering, empty-result scroll fallback, and reduced-motion branch by code review. TypeScript type-check and `git diff --check` pass. No API/database authorization checks apply to this static search.

### Explore search security notes

- **Data and access matrix:** The search term remains client-side state and filters the same four static public destination records. Guests, the signed-in owner, another user, and reviewer/admin all get the same read-only list.
- **Threats and controls:** Input is capped at 60 characters, compared only against fixed demo strings, and never interpolated into HTML, a URL, SQL, or a command. The submit handler prevents default navigation and only scrolls to the matching card or empty state. The control has an accessible name; reduced-motion preferences are respected. No API, database, upload, or private data is involved.
- **Focused checks:** Reviewed the form semantics, bounded input, fixed local search corpus, and submit path; TypeScript type-check and `git diff --check` pass. There is no authentication or database authorization surface for this static search. Public scraping remains possible by design.

### Destination guide security notes

- **Data and access matrix:** The guide uses a fixed, local demo data list and existing destination photos. Guest, signed-in owner, another user, and reviewer/admin all have the same public read-only access; the page contains no account, trip, or submission data.
- **Trust boundaries and abuse:** The route slug is untrusted URL input. It is looked up against the four known slugs and unknown values call Next.js `notFound()`. All guide copy is fixed demo text rendered by React; there are no user-controlled HTML fields, write actions, redirects, APIs, SQL, or shell commands.
- **Hero line control:** Each destination's poetic line is a required field in the fixed local data shape, so new destinations must provide one. It is static trusted copy rendered as React text; no user input or new trust boundary is introduced. Guests, owners, other users, and reviewers all see the same public line.
- **UI refinement checks:** The guide hero title and copy now render without the scroll-reveal hidden state, avoiding a flash before the observer activates. Confirmed all four destination hero frames have identical responsive heights and use a cover crop, and the Explore card images fill their cards in the browser. The cards and hero remain static public content; no API, database, write, or authorization paths changed. TypeScript and diff checks are run for this update.
- **Controls and limits:** No Supabase, storage access, upload, or rate-limited operation is used on this screen. Demo estimates and practical notes are labeled as illustrative and direct travelers to confirm local conditions. Local JPEG/PNG assets were checked for GPS EXIF tags; none were found. The images are public static demo assets, not private uploads.
- **Gallery security note:** The eight gallery frames are decorative local UI with fixed copy and no image or user input. Guest, owner, other user, and reviewer/admin all see the same public preview. There is no gallery API, upload, persistence, or database operation. When images are supplied, use only authorized public assets; future user uploads still require authenticated server checks, private storage, validation, quotas, moderation, safe metadata handling, and RLS/storage access rules before any media is published.
- **Focused checks:** Reviewed the slug allowlist, unknown-slug path, React text rendering, public access behavior, and the no-write/no-service data path. TypeScript type-check and `git diff --check` pass. Public scraping and inaccurate illustrative advice remain risks until content is verified; this screen is not a security review of future data-backed guides.

### Demo budget calculator security notes

- **Data and access matrix:** Calculator inputs and estimates exist only in the visitor's current browser session; no entered dates or departure city are persisted, logged, or sent to a service. The destination is selected from the existing route and shown read-only. Guest, signed-in owner, another user, and reviewer/admin all receive the same public calculator and demo rates; it does not save a trip or request sign-in.
- **Trust boundaries and abuse cases:** The departure city, dates, and route slug are treated as untrusted browser values. A modified form could attempt an unsupported city, malformed/reversed dates, an excessive date range, or a changed destination. No API, database, storage, redirect, or external URL is involved, so there is no IDOR, SQL, CSRF, SSRF, or private-data surface in this demo calculation.
- **Controls:** Departure cities are allowlisted; the destination slug is a TypeScript-checked key in the fixed rate profile; dates must be real `YYYY-MM-DD` calendar dates with return on or after departure; trips are bounded to 30 nights; traveler count is fixed at one; output amounts are calculated from fixed numeric rates and rendered as React text. No user-supplied HTML is rendered. This local computation needs no request rate limit or paid service. If estimates later use an API, account data, or saved itineraries, repeat validation and authorization on the server, add Supabase Auth/RLS where applicable, and rate-limit that endpoint before release.
- **Focused checks:** TypeScript and `git diff --check` pass. In the browser, confirmed the custom city menu selects only listed cities, the custom calendar opens with TripViews styling, and the reset clears dates and results, restores Delhi, and leaves the fixed destination unchanged; the empty capsule now has 20px below it. Earlier calculator checks submitted a 4-day/3-night estimate on all four destinations and confirmed the destination is prefilled and bus totals are lower than own-vehicle totals. Reversed dates and a trip longer than 30 nights returned errors and no result. Reviewed the fixed-city allowlist, date parser, destination type, one-person assumption, and no-network/no-persistence flow. Reset only clears client-side React state; no storage, API, database, or role-based access path is involved. Dates in progress before submission and the displayed result remain in browser memory only.
- **Remaining risk:** All prices are invented demo amounts, including travel, stays, food, and activities; seasonal availability, route fares, and actual costs are not checked. The page labels them illustrative and asks travelers to confirm locally. No authentication or server-side pricing exists yet. The existing India-specific privacy/legal review for TripViews remains pending; this calculator currently transmits no personal data.

### Pending

- Build the remaining MVP screens in approved page-map order, one at a time, with owner review after each screen.
- Before the first data-backed feature, confirm the shared data shapes and prepare that feature's threat model and guest/owner/other-user/reviewer access matrix.
- Design and implement Supabase Auth, database schema, least-privilege grants, and RLS before storing user-owned trips or contributions.
- Define server-side authorization and guest/owner/other-user/reviewer access behavior for each feature.
- Design private creator submission and media review flows, including secure upload, validation, limits, EXIF handling, and storage access controls.
- Implement revocable, read-only shared trips with limited exposed data.
- Add focused security checks, rate limits, safe rendering, security headers, and dependency/deployment review as each feature is implemented.
- Review India-specific privacy and legal questions with the product owner.

### End-of-day status

- **Completed today:** Added the responsive eight-frame quote gallery to all four destination guides, with abstract photo placeholders ready for owner-provided images; refined the calculator reset and themed dropdown/calendar controls; added the installed-project quick-start instructions to the README; documented today's changes and checks.
- **Checked today:** TypeScript check and `git diff --check` pass. Browser review confirmed eight gallery frames and quote captions on each destination guide at the current tablet viewport; there are no upload controls or data-backed gallery operations.
- **Waiting for review:** Destination guide, including the gallery and budget calculator. Add the owner's photos to `public/images/` and map them into the gallery after they are provided. Place detail remains gated on guide approval.
- **Deferred:** Navbar swipe/drag selection; revisit in a later session.
- **Calculator follow-up:** Distance-based travel pricing and dividing trip totals across multiple travelers for a per-person estimate are deferred; the current estimate remains fixed-rate and one-person.
- **Still to do:** Remaining approved MVP pages, data-backed features, authentication, database/RLS, secure creator submissions and media storage, revocable trip sharing, feature-specific security checks and rate limits, deployment, and India-specific privacy/legal review.

## 2026-10-20

### Completed

- Added a shared TripViews route-loading state so navigation gives immediate visual feedback while a page finishes rendering. This improves perceived responsiveness; it does not reduce the route's server-render time. The shared header already prefetches Home and Explore.
- Built the Place detail demo route for 12 sample places (three per initial destination), linked from the destination guides. It includes the Creator's perspective card, local demo copy, gallery placeholders, and clearly labeled non-functional save/report guidance.
- Added the Home field-notes interaction: optional preview, consent-required submit, warm confirmation popup with celebration, and clear/reset. The form is a non-saving preview and sends no Instagram messages.
- Created and populated the project reference files, including PRD, architecture, rules, design, task plan, memory, database/API/security/integration notes, setup, features, QA, and the place research template.
- Reconciled README, TASK, MEMORY, and feature notes so the current screen review gate is Place detail.

### Security notes and focused checks

- **Place detail:** Only fixed public demo copy and local assets are rendered. Slugs resolve against the known demo set; there is no user data, API, database, upload, or write action. Save and report guidance is not an authorization mechanism and is not connected to a backend. Public scraping and inaccurate placeholder travel information remain risks; verify facts before launch.
- **Field notes:** Instagram handle and message are held only in component memory and are not sent, persisted, exported, logged, or displayed publicly. Preview does not submit. The UI consent checkbox gates the local confirmation only; it is not a substitute for future server-side consent enforcement. Do not collect real submissions until private storage, retention, owner access, and deletion are designed.
- **Route loading:** Presentation-only fallback; no new data or authorization path. Home and Explore prefetch remain in the shared header. A loading fallback does not make server work faster.
- **Checked:** The running Next.js development server compiled the loading UI successfully. This closeout did not run a separate test suite or claim a complete mobile/security audit.

### Review gate and next work

- **Waiting for review:** Place detail at `/places/[slug]`, including its responsive layout and creator card. Stop here until approved; then begin My Trips.
- **Completed screens:** Home, Explore, and Destination guides have been iterated through owner review.
- **Still pending:** Approved shared data shapes; Supabase Auth, least-privilege grants and RLS; private submissions and uploads; secure revocable shared trips; rate limits and focused allow/deny checks; verified destination data and gallery images; deployment; India-specific privacy/legal review.
- **Deferred:** Instagram preview data storage/export or messaging, additional Instagram field-notes placements, and data-backed saves. Keep the current interaction non-persistent.
- **README:** No setup steps changed today. The page-map review status was updated; optional future addition: a one-page troubleshooting section for mobile LAN access and route loading.

### Daily closeout checklist

- When the owner says the day's work is done, update this work log with completed items, checks, the review gate, and deferred/pending work.
- Update the README when setup or project guidance changed, then mention useful README additions for the owner to consider.
- Check the working tree, commit the day's changes locally, and push the commit to the configured GitHub remote. If the environment requires an external-action approval for the push, request it after preparing and reviewing the commit.

## 2026-10-22

### Completed

- Built the responsive `/account` UI prototype with sign-in and create-account modes, a local-only password recovery notice, and optional Instagram profile information.
- Kept the prototype non-persistent: visible warning not to enter real credentials, no auth/API request or browser storage, no server form submission, and mock submit clears fields and says nothing was sent or saved.
- Documented the account screen's data, roles, trust boundary, abuse cases, future server/session/RLS controls, rate-limit considerations, and remaining auth decisions.
- Recorded the current verification direction: begin with email confirmation links; defer phone OTP until provider costs, expected usage, abuse controls and India-specific requirements are reviewed. No email/SMS provider is configured.
- Updated README, TASK, MEMORY, feature development and authentication/security notes to reflect the account-screen review gate.

### Focused checks

- `npm run typecheck` passes.
- `git diff --check` passes.
- Reviewed the account screen source for network calls, Supabase/auth calls, form submission, browser storage and credential logging; none are present. No backend authorization, database or rate-limit path exists in this UI-only prototype.

### Review gate and next work

- **Waiting for review:** `/account` at `http://localhost:3000/account`. Stop here until the owner approves this screen.
- After approval, continue with the private user dashboard UI prototype, keeping it fictional and non-persistent.
- Before production account access, configure Supabase Auth and email delivery; verify sessions server-side, enforce ownership in database RLS, define recovery/redirect/session policies, and test guest/owner/other-user/reviewer allow/deny behavior.

### Still pending

- Remaining UI prototypes, Supabase Auth and database/RLS, private creator submissions and uploads, secure revocable trip sharing, feature-specific security checks and rate limits, deployment, verified destination content, and India-specific privacy/legal owner review.

## 2026-11-07

### Visual foundation experiment (pending owner review)

- Added an isolated, reversible styling layer with twilight/saffron and regional tint variables, self-hosted DM Sans and Cormorant Garamond, shared type/spacing/layout tokens, hairlines, soft shadows, and a restrained grain layer.
- Added app-level Lenis + GSAP ScrollTrigger synchronization and replayable reveal motion; native touch scrolling stays intact, and reduced-motion preference disables the smooth motion.
- Kept pages, labels, routes, search, filters, demo data, forms, and security boundaries unchanged. No backend, API, database, storage, secret, or paid service was introduced.
- Owner review required before adopting this as the locked design system.
- TypeScript check passes and the local dev server returns HTTP 200. A production build did not finish in the available run and needs follow-up if production output is required.

### Completed

- Refined the site-wide dark theme into a more consistent near-black glass palette, including cards, forms, search controls, navigation, profile control, and action buttons.
- Adjusted the theme toggle size and spacing from the viewport edges, and kept the theme choice responsive across desktop, tablet, and mobile layouts.
- Extended the subtle glossy glass-wave effect across shared cards and containers while removing the stray horizontal bar caused by a positioning conflict in the home hero.
- Updated the shared design and memory notes to describe the current theme and visual direction.

### Focused checks

- `npm run typecheck` passes.
- `git diff --check` passes.
- CSS parsing passed; reviewed the hero positioning rules that caused the stray bar and removed the conflicting shared positioning override.
- No backend, storage, account data, or authorization behavior was added or changed in this visual update.

### Next session

- Review the owner-provided 3D design prompt, try it as a reversible visual experiment, and decide together whether to keep it. Do not treat the experiment as approved until reviewed.

### Still pending

- Remaining UI prototypes and owner reviews; Supabase Auth, database/RLS, private creator submissions and uploads, secure revocable trip sharing, feature-specific security checks and rate limits, verified destination content, deployment, and India-specific privacy/legal owner review.

## 2026-11-08

### Completed

- Recorded owner approval of the updated `/account` prototype.
- Built and refined the sample-only `/dashboard` visual prototype using the owner's glass dashboard reference, with scenic trip artwork, dark/light glass widgets, saved places, contribution preview, and profile shortcut.
- Added the supplied `public/Avatars/Avatar-1.png` as large decorative artwork in the dashboard feature panel. Its head now rises above the widget while the lower edge stays masked; scroll-linked motion moves it down as the feature enters view and returns it on reverse scroll. Reduced-motion remains respected.
- Recorded that 13 avatar assets are present. Only `Avatar-1.png` is used; ask the owner next session how to use the remaining 12 before integrating them.
- Updated README, TASK, MEMORY, DESIGN, feature development and security notes. The dashboard visual version is accepted for now; real dashboard data remains blocked on backend authorization.

### Focused checks and security

- `npm run typecheck` passes and `git diff --check` passes.
- The dashboard still contains fixed illustrative data and bundled public assets only. No account session, API, database, storage, or mutation was introduced. The dashboard is not a private dashboard until server authorization and RLS are implemented.
- The avatar image is decorative sample artwork, not user identity data or an upload. No security guarantees are claimed for future data-backed behavior.

### Next session

- First ask the owner how they want to use the 13 avatar assets in `public/Avatars`; do not use the remaining 12 until directed.
- Continue with the next UI page one screen at a time, pausing for owner review after each screen.

### Still pending

- User and super-admin dashboards backed by Supabase Auth, server-side authorization, least-privilege grants and RLS; remaining UI screens and review gates; secure sharing and creator workflows; verified place content; feature-specific rate limits and security checks; deployment and India-specific privacy/legal owner review.
- The daily code and documentation changes are committed on `main` and will be pushed to the configured GitHub remote in this closeout. The other 12 unused avatar images remain local until the owner decides how to use them.

## 2026-11-09

### Completed

- Added local-only avatar selection and profile editing to the user dashboard, with the supplied avatar set and responsive profile presentation.
- Added sample dashboard activity widgets, a place suggestion form with itinerary notes, and an illustrative status path: Sent → In review → Accepted → Available on site. Real status changes are reserved for the super-admin dashboard.
- Replaced the active attachment picker with a locked “Coming soon” card for screenshots, PDF and Word files. No files can be selected, uploaded or stored. The suggestion form also remains a local preview and does not send details to the super-admin yet.
- Replaced the saved shelf presentation with a moving “Recently visited” sample strip, pause control and reduced-motion behavior; clarified that browsing history is not tracked.
- Refined avatar and moving-card insets and updated README, TASK, MEMORY, DESIGN, feature, database/API and security notes.

### Focused checks and security

- `npm run typecheck` passes; `git diff --check` passes.
- The dashboard uses fictional data and local component state. No uploads, API, database, authentication or admin status updates are active.
- The attachment area is locked pending private storage, server-side file validation, Supabase Auth/RLS and owner/admin access rules. No paid service was added.

### Review gate and next session

- **Dashboard is not accepted yet:** the owner reports that the phone layout still has issues. Fix the mobile dashboard first, then recheck tablet and desktop before moving to another screen.
- User and super-admin dashboard data, private suggestions, status updates, uploads, authentication, storage and RLS remain backend work. Review India-specific privacy/retention questions before collecting real suggestions or files.
