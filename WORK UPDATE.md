# TripViews Work Update

## 2026-12-13 — Shared nav, phone dock, and theme polish

- The shared desktop nav now docks at the top after a short scroll and shrinks once with a transform transition. Scroll handlers update state only at thresholds; removed repeated Home/Explore manual prefetches from the shared header effect.
- Added a fixed, safe-area-aware mobile bottom nav on every route. Home's hero cards sit higher behind the copy; the phone gallery uses eight card planes, with four eager image instances. Lenis uses a more responsive interpolation value.
- Added a light-theme palette for all rebuilt Home sections. Updated the build review rule: test saved light/dark themes across every implemented route.
- **Checks:** Playwright route sweep across 13 routes confirmed theme state responds and one theme toggle exists after hydration on each route; actual toggle clicks on Home and Explore changed and saved the theme. Desktop sticky state verified at scrollY 240 with `scale(.95,.96)`. Mobile nav and 8-card gallery checked at the browser's mobile viewport; no horizontal overflow. Home mobile screenshots: `artifacts/home-mobile-bottom-nav-final.png` and `artifacts/home-mobile-light-final.png`. `pnpm typecheck` and `git diff --check` pass.
- Chrome DevTools performance tooling reconnected to `about:blank` during capture, so it did not produce a trustworthy scroll trace. Scroll responsiveness was improved through the higher Lenis interpolation and reduced mobile gallery work; no frame-time claim is made from the detached trace.
- **Review:** shared navigation and Home only; waiting for owner feedback. DEV remains at `http://localhost:3000/`; no commit, push, PR or deployment.

## 2026-12-13 — Home section motion

- Added staggered transform/opacity reveals for destination, planning, and How cards. Destination cards get fine-pointer tilt, lift, and a transform/opacity specular highlight; the filming photo moves slightly in depth while its copy fades in.
- Kept motion at desktop size; mobile and reduced-motion use static cards. No layout properties animate and no `will-change` was added. Existing Stage 1 remains intact.
- Chrome DevTools trace at 1920×1080 (1× CPU, unthrottled network) scrolled through the full 2,857px page. No slow frames were reported during scroll. The trace identified one-time GSAP/Lenis initialization reflow: reduced from 119ms to 57ms by removing the extra global refresh and sharing three timelines across the related scenes. No layout shift (CLS 0.00), console errors, or horizontal overflow observed. `pnpm typecheck` and `git diff --check` pass.
- **Review:** Home only; waiting for owner feedback. Local DEV remains at `http://localhost:3000/`; no commit, push, PR, or deployment.

- Added a Home-only Lenis loop synced with GSAP ScrollTrigger on desktop. The hero copy fades/lifts slightly, the destination ring parallax moves less than scroll, and the five-card caption/photo strip gains a shallow CSS 3D arc as it passes upward.
- At scroll zero card transforms remain identity; layout, copy, colors, fonts and spacing are unchanged. Mobile keeps native scrolling and a static strip. Reduced motion disables all Home motion. No WebGL, blur, or explicit `will-change` was added.
- Added `motion` as requested; GSAP and Lenis were already installed. Current Context7 docs were checked for GSAP/ScrollTrigger, Lenis and React Three Fiber; CSS 3D made WebGL unnecessary.
- **Checks:** `pnpm typecheck` passed. Playwright at 1920×1080 captured page scroll 0%, 25% and 50%; intermediate strip transforms confirmed the curved state; document width equals viewport content width; reduced motion returned hero opacity to 1 and transforms/ring animation to static; fresh load had 0 console errors. One Next.js LCP hint appeared for the Kasar image.
- Follow-up after owner reported the desktop hero clipped at the right: made the gallery radius responsive (`min(760px, 40vw)`) and scaled its depth with the radius. At 1911×910, the heading center matches the hero center, all card bounds stay inside the hero, and document width equals viewport width; 1440×900 geometry is also within bounds. Captured `artifacts/home-fit-1920x1080.png`.
- **Review:** Home only; waiting for owner feedback. No production deployment.

## 2026-12-13 — Restore the Home hero

- Replaced only the Home hero with the prior “Find your next view from here” heading, search and fixed-position circular photo ring. Preserved the new image strip and all new sections below it.
- The ring rotates continuously at its existing 78-second pace, without scroll-linked movement. It pauses when offscreen or the tab is hidden and stops when `prefers-reduced-motion` is enabled. Removed inline ring-position styles in favor of CSS angle rules to keep CSP behavior consistent; aligned image quality with the installed Next config and added the TripViews brand icon to avoid the default favicon 404.
- **Data/security:** public local destination photos and existing bounded search only; no roles, APIs, database/storage, user data or writes changed. No rate limits or service costs added.
- **Checks:** Playwright checked desktop (1920×1080, 1440×900) and mobile (390px), verified the ring transform changes over time and remains independent of scroll, no horizontal overflow, and reduced motion disables animation. Fresh load has 0 console errors/warnings. `pnpm typecheck`, `pnpm build`, and `git diff --check` pass.
- **Review/GitHub:** Home only; pushed at `0130db7` to `codex/next-security-upgrade`, awaiting feedback before the next screen. No PR or production deployment.

## 2026-12-05 — Home gallery scroll focus

- Added one restrained depth cue to the centered curved gallery. Scrolling pauses the idle rotation, brings the center image slightly forward, and lets outer images recede and soften. Depth is reduced on smaller screens; the existing reduced-motion path stays static.
- No data, role, route, auth, API, database, storage, external service or cost change.
- `pnpm typecheck`, `pnpm build`, and `git diff --check` pass. Home only; pushed to `codex/next-security-upgrade` at `ded2d88`. No PR or deployment. Awaiting owner visual review.

## 2026-12-05 — Next.js security update

- Used `next upgrade --agent=security`; the official workflow selected Next.js 16.5.0 as the safe target for affected 16.4.1. Applied in an isolated worktree based on the current committed revision, branch `codex/next-security-upgrade`; the original checkout and its uncommitted Home review changes are untouched.
- Updated `next`, `pnpm-lock.yaml`, and `next.config.ts` (`experimental.agentUpgrade: "security"`). No app route or data behavior changed.
- `pnpm install --frozen-lockfile`, `pnpm exec next --version` (v16.5.0), `pnpm typecheck`, and `pnpm build` passed. The upgrade workflow found no matching open security-upgrade PR. The live `origin` lookup was unavailable due DNS; existing local remote refs had no matching upgrade branch/commit.
- Review state: verified and committed in the isolated worktree. The branch was later pushed at `ded2d88` with the Home scroll-focus follow-up; no PR or deployment. Review before integrating with any other Home changes.

This log tracks completed work, the next approval-gated step, and the remaining MVP work. Update it after each work session.

## 2026-12-03 — Stitch redesign export received

- Found the owner-provided `stitch_tripviews_3d_ui_redesign/` export. It contains a design-system Markdown file, 24 generated HTML screens, and three image assets. Screen names cover Home, Explore, destination guide, place detail, account, dashboard, trips, trip builder, shared trip, contribution and creator submissions, with several desktop/mobile variants.
- Added a repo workflow that maps exports to routes and ports one screen at a time into existing components, stopping for owner review between screens. It preserves obsidian glass, theme toggle, accessible reduced-motion 3D section depth, and the dashboard avatar behavior with the 13 bundled choices.
- No app implementation changed. Documentation and `git diff --check` reviewed; no tests/build run.
- Review state: export is available. Begin with the first screen the owner wants reviewed; do not implement multiple screens before feedback.
- GitHub: committed and pushed to `origin/main` at `7384895` (`docs: add Stitch redesign handoff and screens`). Vercel automatically built deployment `dpl_HvQHJtCZrbwGQTfYsMvVKWtcU3UX` as **Production/READY** because `main` is configured as the production branch; only docs and design reference files changed, with no app screen code changes.

## 2026-12-03 — DEV / STG / PROD workflow

- Owner clarified the environment flow and selected the short names: **DEV** (localhost), **STG** (Vercel Preview on `codex/` branches), **PROD** (Vercel Production). STG is the review environment; PROD requires owner approval.
- The `main` push above auto-triggered PROD under the current Vercel configuration. For screen work, use `codex/` branches to trigger STG Preview instead of `main`.
- STG is READY at `https://tripviews-fgpldcmw5-ash-c1b1.vercel.app/` from commit `09b65c0`. No app code changed. `git diff --check` passed; no production promotion requested.

## 2026-11-29 — Home gallery matched to Explore

- Changed the Home hero gallery to the outward 3D curve, removed decorative card captions and numbers, and brought the radius closer to Explore so the moving row has less empty spacing. Increased card dimensions and count on tablet/phone; disabled the per-card animated sheen to keep the image ring lighter to render.
- Existing search, copy, routes, destination data, cards below the hero, and navigation are unchanged. The carousel remains decorative, transform-only, paused offscreen/hidden-tab, and static for reduced motion.
- `npm run typecheck` and `git diff --check` pass. Reviewed the refreshed Home hero in Chrome at desktop width. A device-sized phone viewport was not independently checked.
- Local review is open at `http://localhost:3000/`; not committed or pushed pending owner approval.

### Home gallery vertical alignment follow-up

- Raised the Home gallery cards slightly across desktop, tablet and phone without moving the hero text or search controls. `npm run typecheck` and `git diff --check` pass; awaiting owner review at `http://localhost:3000/`. Not pushed.

## 2026-11-29 — Protected Vercel Preview

- Uploaded the current local working tree using `vercel deploy --yes` to protected Preview `https://tripviews-jtay4ij98-ash-c1b1.vercel.app/` (`dpl_5bsr8yJL2XAaksqfNLL6aJDSGpCK`). Vercel reports `READY`, `target: null` (Preview), and `vercel_authentication` protection. The page responded HTTP 200 through authenticated Vercel CLI verification.
- No Git commit or push; GitHub `main` and the production alias were not changed. Source represents the same pending Home/Explore ring audit and polish being reviewed locally.
- Verification note: `vercel curl` created a project-level Automation Protection Bypass secret for the authenticated request. SSO protection remains enabled; the bypass secret must be revoked from Deployment Protection settings when no longer required. Its value was not printed or shared.
- Next: owner reviews the protected Preview on desktop/tablet/phone, then decides whether to approve the changes for GitHub.

## 2026-11-29 — GitHub push and production test deployment

- Owner explicitly asked to push the current code and deploy it at `https://tripviews.vercel.app/`. Created `codex/home-gallery-preview`, committed the tested carousel work as `5aad1a080343e2e3a51316f34ba461f0c4a4aa14`, and pushed the same commit to GitHub `main` after the user requested the final Vercel URL.
- Vercel's Git integration built production deployment `dpl_Ex5JmL2NuTsA5DdgQiyxfndnMqTv` from `main`; state `READY`, alias includes `tripviews.vercel.app`. The protected branch Preview remains at `https://tripviews-git-codex-home-gallery-preview-ash-c1b1.vercel.app/`. A direct Preview-to-production promotion request returned HTTP 422, so publishing used the connected GitHub `main` branch, which triggered the production build.
- `npm run typecheck`, `npm run build`, and `git diff --check` passed before publishing. No lint script is configured. Changes are UI-only; deployment is for testing, not a claim of production readiness.
- Project protection mode reports `all_except_custom_domains`; treat the final domain as potentially public until access is checked in Vercel settings. A project-level Automation Protection Bypass secret from earlier CLI verification is still present; revoke it when no longer needed.
- **Files:** `app/destination-ring-motion.tsx`, `app/destinations/curved-cards-background.tsx`, `app/home-curved-gallery.tsx`, `app/globals.css`, `app/scroll-motion.tsx`, `next-env.d.ts`, `README.md`, `MEMORY.md`, `TASK.md`, `WORK UPDATE.md`, and `AI HANDOFF LOG.md`.
- **Next handoff:** owner checks the deployed production URL on desktop/tablet/phone and reports any remaining visual or performance issues.

## 2026-11-17 — Responsive, image and scroll-performance pass

### Completed

- Replaced the shared per-scroll reveal scan with `IntersectionObserver` entry/exit updates, so sections animate only when they enter or leave view.
- Removed per-frame writes across Home's 32-card ring; the hero still scrubs its group depth while the ring drift is a single CSS transform animation that pauses offscreen and in hidden tabs.
- Removed unused Lenis runtime setup/styles to restore native scroll input, disabled the full-page animated blur and fractal-noise layers, and removed heavy blur from each repeated gallery caption.
- Synced the saved dark/light preference when the route changes so the theme toggle remains aligned with the current page.
- Enlarged Home destination cards on phones, raised the gallery, hid the two decorative pills that collided with the bottom dock, and reduced the extra footer reserve from 114px to 72px.
- Requested the first 12 transformed Home gallery images eagerly. Checked that the four destination filenames and other image references map to existing files; destination JPEG signatures are valid.

### Checks and review

- `pnpm typecheck` passed; `git diff --check` passed. The local `pnpm build` stalled at “Creating an optimized production build” (the same local behavior noted previously) and was stopped; a browser could not connect to the local preview, so direct desktop/tablet/phone visual review and image-network verification remain open.
- No content, routes, search, filters, or data were changed. No user data or new service is involved.
- Pushed code to `origin/main` in `343b673` (`fix: improve responsive motion and image loading`); Vercel deployment `dpl_6SueUfgMGgPwupRoHpFMLDVdjjV2` completed `READY`. The handoff-only follow-up `54393a0` also deployed `READY` as `dpl_DajrESwtk84kLHfm9doeTR2H2dea`; `https://tripviews.vercel.app/` points to that latest build.

### Next handoff

- Review the updated protected Vercel build on desktop and phone; verify the eager gallery images load, theme survives route navigation, and native scrolling feels smooth. Then address any image URLs shown as failed in the browser network panel.

## 2026-11-17 — Vercel setup

### Completed

- Installed and verified Vercel CLI 65.17.0 globally.
- Installed Vercel's official coding-agent plugin for Codex.
- Added the official Vercel MCP server (`https://mcp.vercel.com`) to Codex and completed OAuth; `codex mcp list` now shows `OAuth`.
- Signed the Vercel CLI into the owner's personal account; `vercel whoami` verified the login.
- Updated the deployment direction to Vercel for the initial prototype.

### Waiting on owner

- Read-only Vercel documentation search and team listing passed after MCP authorization. The app uses Next.js 16.4.1. No project has been linked or deployed.
- Before a preview, decide whether Hobby's personal/non-commercial terms fit TripViews and protect the demo-only `/admin`. Production waits for secure authentication, authorization and RLS.

### Checks and GitHub

- Verified CLI version and MCP registration. No code or app project settings were changed; no test/build was run. GitHub status not checked and no push was made.

### Deployment follow-up

- Created Vercel project `tripviews` in the owner's Hobby team and enabled Vercel Authentication on all deployment URLs before any deployment.
- Linked the local folder; Vercel generated an ignored local `.env.local` OIDC token file and added `.vercel`/`.env*` to `.gitignore`. The token file is not tracked or printed.
- `pnpm typecheck` passed. `pnpm build` did not complete; it stalled at “Creating an optimized production build.”
- The owner connected the GitHub repository; Vercel then linked `yavanish7007/Tripviews` to the existing project. `main` is configured as the production branch.
- The protected initial deployment is READY at `https://tripviews.vercel.app/` (deployment `dpl_25FuKF5qB56VAbmc9zLR248dCErg`). Vercel marks its target Production because it was the project's first deployment; Vercel Authentication protects all deployment URLs. HTTP 200 verified through Vercel's protected fetch.
- Cloud build compiled successfully in 7.6s and TypeScript completed in 6.2s. The earlier local build stall did not reproduce on Vercel. Local `pnpm typecheck` passed.
- Share link was generated for private testing and expires 2026-11-18 at 1:49 PM (time zone as shown by Vercel). Keep it out of Git and share only with intended testers. Hobby use must remain personal/non-commercial; no public launch until application auth/authorization/RLS.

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

## 2026-11-14

### Completed

- Saved the owner-provided Super Admin dashboard screenshot and recorded its layout in `docs/references/super-admin-dashboard.png` and `docs/references/super-admin-dashboard.md`.
- Began the owner-approved MotionSites-inspired scroll treatment on the Home page only: staggered heading letters and a restrained scroll-linked hero photo drift/fade into the hero surface. Existing copy, search, links, routes and data are unchanged.
- Removed the extra call on GSAP context callbacks after the owner reported `context.add(...) is not a function`; in the installed version, `context.add(callback)` already executes the callback. Removed Lenis wheel interpolation on fine-pointer desktop to avoid extra scroll lag; touch-device behavior is retained.
- Reduced the effect on touch-sized screens and kept reduced-motion behavior static. No new package, service, API or stored data was added.
- Updated the feature security notes, project memory, task order and AI handoff record.

### Checks and review gate

- `git diff --check` passes (Git reports existing LF-to-CRLF conversion notices).
- No application tests or browser/device visual review were run. The Home motion trial is awaiting owner review; do not extend it to other pages until approved.
- Next planned new screen remains `/admin`, before `/admin/review`; present its adapted scope/layout for approval using the saved reference.
- No commit or push was requested or performed.

### Explore Vertex-inspired visual experiment — 2026-11-14

- Adapted the supplied Vertex design prompt to TripViews as a restrained scene wash and scroll-driven 3D fan-in for the four existing destination cards on `/destinations` only.
- Preserved destination copy, imagery, routes, search, filters and their behavior. Added no API, account data, storage, external service, or paid dependency.
- Reduced motion intensity on touch/small screens and kept the scene static for `prefers-reduced-motion`.
- The fixed canvas, 37-card carousel, fake browser preview and e-commerce content from the pasted prompt were not carried over.
- **Review gate:** owner review on desktop, tablet, phone, light/dark themes, search/filter updates and reduced-motion behavior. Keep the experiment on Explore until approved.
- **Checks:** `pnpm typecheck` and `git diff --check` passed; no application tests or device visual review run.
- **Changed files:** `app/destinations/explore-browser.tsx`, `app/scroll-motion.tsx`, `app/globals.css`, `README.md`, `TASK.md`, `MEMORY.md`, `FEATURES DEVELOPMENT.md`, `WORK UPDATE.md`, `AI HANDOFF LOG.md`.
- **GitHub:** no commit or push requested/performed.

### Explore visibility follow-up — 2026-11-14

- The owner's first screenshot ended above the destination cards, so it could not show the scroll-linked card motion. The initial intro wash was also too faint.
- Increased the dark/light scene wash contrast and made the card fan-in and opacity change more noticeable; the trigger starts as cards enter the viewport.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. No visual/device review run.
- Ask the owner to scroll past the search/filter controls to the destination cards. Keep changes scoped to Explore pending review.

### Explore entry reveal follow-up — 2026-11-14

- The owner waited at the top of `/destinations`; the prior motion was scroll-triggered, so it did not run while idle.
- Added a short staggered reveal for the existing intro content and a scene wash on page entry. The destination-card fan-in remains tied to scrolling into the results.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. The page and four destination cards are present in Chrome; no visual animation/device check was performed.

### Explore curved-card-row correction — 2026-11-14

- The owner clarified that the target is a curved, perspective card row like the Vertex reference; the prior two-column card grid and subtle background did not satisfy it.
- Reworked the real four destination cards into a curved 3D row on desktop, a lighter two-column curve on tablet, and a horizontally swipeable row on phone. Added a dark scene panel behind the row. Search, filters, links and destination content remain unchanged.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; visual review is pending.

### Explore opening-scene correction — 2026-11-14

- The owner clarified the composition: the curved destination photo row must sit behind the opening headline, note and search/filter controls and animate in sequence as Explore opens. The previous result-grid curve was the wrong placement.
- Added four decorative background photos to the opening stage and a sequential, perspective entry animation. Restored the regular clickable destination cards below; their links and search/filter behavior are unchanged.
- Kept the scene responsive and theme-aware, with a static reduced-motion version.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; visual review pending.

### Explore carousel refinement — 2026-11-14

- Replaced the previous four-photo backdrop with a reusable rotating 3D cylinder of the existing destination photos, behind the existing Explore hero content and controls.
- Added a center-out load reveal followed by a slow 78-second continuous drift; it pauses when the carousel is offscreen or the tab is hidden. Desktop/tablet/mobile show 10/7/5 cards, with theme-token overlays and a reduced-motion static arc.
- Removed the prior tinted hero band so the photo carousel is the only added background treatment. Existing copy, search, filters, routes, data, and result cards remain unchanged.
- **Security:** visual-only public local assets; no roles, APIs, storage/database access, uploads, added services or dependencies. Decorative markup is hidden from assistive technology and does not receive pointer events.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; owner visual review pending across DMT, themes and reduced-motion.

### Explore carousel depth and brightness correction — 2026-11-14

- Fixed the apparent fade: dimness was attached to a card's original angle, so as the ring rotated those dim cards moved into the front. Cards now remain fully opaque; normalized current angles control position, scale, subtle center blur and edge shadow without accumulating values.
- Reversed the cylinder depth so its center recedes and its sides come forward, with side cards yawing inward. Removed the broad theme wash; only the headline and glass controls use local theme-token scrims/surfaces, keeping destination photos vivid in light mode.
- Kept the endless 78-second loop, its entrance, offscreen/tab pause, reduced-motion static fallback, and 11/7/5 responsive card counts. Explore content, layout, copy, search, filters, links, routes and result cards are unchanged.
- **Security:** unchanged visual-only use of public local images; no user data or server/database/storage actions.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; visual review on DMT and both themes remains with the owner.

### Explore carousel curve direction restored — 2026-11-14

- Restored the outward/convex depth by changing only the card radii for desktop, tablet and mobile. The center now comes forward and the sides recede again.
- Kept constant opacity, normalized-angle depth cues, vivid light-mode images, readable theme glass, and all existing page behavior/content.
- **Security:** visual-only; no data, permissions, APIs, storage, or costs changed.
- **Checks:** not run for this CSS-only direction adjustment; owner visual review pending.

### Explore carousel spacing and scene sizing — 2026-11-14

- Re-spaced the outward arc to stop destination cards colliding. Reduced card dimensions and the carousel's vertical footprint; widened the curved depth so center cards remain prominent while edge cards recede.
- Kept the hero content, search, filters, destination results, routes, and copy unchanged. The carousel remains decorative and theme-aware, with constant opacity and its existing motion/accessibility behavior.
- **Security:** visual-only; no data, permissions, APIs, storage, or costs changed.
- **Checks:** formatting diff check only; owner visual review pending.

### Removed Explore headline oval — 2026-11-14

- Removed the radial oval scrim behind the Explore headline after owner review. Carousel, glass controls, page content, and layout remain unchanged.
- **Checks:** formatting diff check only.

### Explore card sizing and shared scroll reveal — 2026-11-14

- Reduced the Explore destination cards to 310px on desktop, 300px on tablet and 265px on phone.
- Extended the existing 3D scroll reveal from Home to marked and unmarked content panels across routes. Home hero/headline and Explore carousel motions remain page-specific. Desktop reveal progress now follows native scroll without added settling delay; touch/tablet use the existing lower-intensity values and reduced-motion still disables effects.
- No copy, data, routes, search/filter behavior or security boundary changed; no new dependency or service.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Owner DMT visual review pending.

## 2026-11-14 — Home hero gallery iteration

### Completed for review

- Updated only the Home hero with an inward-curved, 3D ring of the four supplied destination images; visible card counts are 9 desktop, 7 tablet and 3 phone.
- Preserved all Home copy, search behavior, routes, navigation, theme toggle, footer and sections below the hero.
- Added a staggered entrance followed by 78-second drift, fine-pointer desktop tilt, hover/focus lift with drift pause, pause when hidden/offscreen, liquid-glass theme surfaces and reduced-motion fallback.
- Kept it visual-only: no new API, database, storage, upload, authentication, dependency, paid service or user-data access.

### Checks and review gate

- `pnpm typecheck` and `git diff --check` pass. The diff check reports only line-ending warnings. Chrome inspection timed out while connecting, so desktop/tablet/phone, both themes, reduced motion and long-run drift still need review.
- Stop for owner review of the Home hero before starting the separate below-hero scroll-linked effect task.

### Home curved gallery refresh/overlap fix — 2026-11-14

- Kept at least 82% of the card arc during scroll flattening. The prior 90% collapse brought neighboring cards into the same screen position, causing the messy overlap shown in the screenshots.
- Visibility now follows each card's normalized facing angle before flattening, and initial markup hides cards outside the front arc. This prevents reverse-facing cards from flashing on refresh or when returning to the top.
- **Security/data scope:** visual-only local asset and viewport motion; no user data, APIs, routes, forms, auth, database, storage or uploads changed.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; only Git line-ending notices remain. Desktop/tablet/phone visual review is still required.
- Made the desktop ring a multiple of the four destination images and assigned images by signed angular position, keeping their order consistent across the loop seam.
- Removed the Home-only 40° visibility cutoff and moved drift onto the ring transform, matching Explore’s full-ring motion. Front-facing cards remain interactive; backs are hidden. Typecheck and diff check pass; visual review is still needed.

### Home carousel continuity and shared destination list — 2026-11-14

- Removed the hover/focus pause that made the Home loop appear to stop. It continues while visible and pauses when the page is offscreen or the browser tab is hidden.
- Added a shared static destination list for Home cards, the Home hero carousel, and Explore cards. Add a destination once there to update the name/image/description/tag preview across those surfaces; the carousel chooses a ring size divisible by the number of destinations for a clean image sequence at desktop, tablet and phone sizes.
- **Security/data scope:** authored static public preview content only; no user data, APIs, database, storage, uploads, auth or role checks changed. This does not replace the planned Super Admin editor. A complete new destination still needs its guide and budget-rate entries.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Visual review remains needed.

### Home gallery made decorative — 2026-11-15

- Removed navigation and keyboard focus from the Home gallery cards, matching Explore's non-interactive moving background. Disabled card hover lift and pointer interaction so cursor contact cannot interrupt or alter the carousel.
- The ring still pauses while offscreen or when the browser tab is hidden, and reduced-motion remains static. Destination preview content and all other Home links/cards are unchanged.
- **Security/data scope:** static public display only; no user data, API, database, storage or authentication behavior.
- **Checks:** `pnpm typecheck` and `git diff --check` pass.
- **Review:** Home visual check on desktop/tablet/phone remains needed.

### Next

- Owner reviews the Home hero on desktop, tablet and phone; then give feedback on this screen only.
- After approval, begin the separately planned below-hero scroll-linked depth treatment.

### Home motion performance follow-up — 2026-11-15

- Replaced per-element scrub triggers with one shared, frame-batched reveal driver across pages. It reads untransformed section/card positions before writing styles, preventing layout thrash and transform feedback that could stall progress. Non-Home top-level sections now receive depth reveals; Home keeps its custom section and gallery motion.
- Removed section blur during scroll and the 240ms image-parallax translation transition that made photos trail the user's scroll. Depth reverses with scroll position. Mobile/tablet retain reduced depth and reduced-motion stays static.
- **Security/data scope:** static viewport/DOM motion only; no user data, API, storage, auth or uploads.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Browser scroll/performance review remains pending.
- **Review:** inspect Home, Explore, dashboard, account, contribute and admin scroll down/up on desktop, tablet and phone before further motion work.

### Home hero connected canvas — 2026-11-15

- Removed the enclosing panel look from the Home hero: no outer fill, border, rounded container or shadow. The stage now blends into the shared page canvas; search and gallery cards keep their individual surfaces.
- Kept hero content, search behavior, navigation, gallery motion, and responsive heights in place.
- **Security/data scope:** visual-only; no data, routes, permissions or services changed.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Browser review across desktop/tablet/phone and both themes is pending.
- **GitHub:** not committed or pushed.

### Home hero shadow edge cleanup — 2026-11-15

- Removed the later premium-theme overrides that restored the Home hero's shadow and surface fill after the borderless canvas change. Top and bottom now blend into the page in both themes.
- **Checks:** `pnpm typecheck` and `git diff --check` pass; browser visual review pending.
- **GitHub:** not committed or pushed.

## 2026-11-14 — Home scroll-linked 3D depth

- Added reversible scroll-linked depth to the Home hero gallery and the five requested sections below it. The arc gradually flattens, shifts back/up and scales down; the hero copy moves at a slower rate.
- Added replayable section depth and staggered, viewport-distance tilt on the four “Places to begin” cards. Tablet and mobile use reduced depth; phone card tilt is disabled.
- Used a passive scroll listener and one RAF loop to ease CSS custom properties; no React state updates per scroll. Existing content, navigation, routes, theme toggle, search and footer remain unchanged.
- Visual-only: reads static DOM geometry; no new data, roles, requests, API/database/storage, auth, uploads, dependencies, paid services or rate-limit requirements.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Desktop/tablet/mobile, both themes, reduced motion and anchor jumps could not be visually verified in the browser during this pass.
- **Review:** awaiting owner review before further Home changes.
- **GitHub:** not committed or pushed.

### Home hero positioning and motion performance follow-up

- Raised the destination card arc so it appears higher behind the hero copy/search composition on initial load; adjusted tablet and phone stage positions as well.
- Replaced the per-card 78-second drift updates with one parent-ring transform and limited `will-change` to that ring. Scroll progress now tracks each animation frame directly to avoid a delayed, lagging feel; reveal blur is much lighter and the entrance animation clears its temporary transforms after settling.
- Fixed the visible-card accessibility test to use normalized angles during rotation.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Live DMT visual/performance review remains pending.

### Super Admin overview prototype — 2026-11-15

- Built `/admin` from the saved dashboard reference with a desktop-first widget layout, left section rail, right quick dock, sample metrics/chart, review queue, destination catalog, activity list and access preview. Added responsive layouts for tablet and phone and retained both existing themes.
- Data/roles/security: static fictional examples only. No authentication or authorization is connected; no live accounts, APIs, database/storage, mutations, review decisions or writes. Admin access controls, RLS, audit logging, rate limits and production metric definitions remain before backend work.
- **Checks:** `pnpm typecheck` and `git diff --check` pass. Browser/device visual review remains with the owner.
- **Review gate:** review `/admin` only; wait for approval before `/admin/review`.
- **GitHub:** not committed or pushed.

### Super Admin liquid-glass and user search follow-up — 2026-11-15

- Removed the enclosing dashboard frame so `/admin` rests on the same open page canvas as Home. Reworked both navigation rails into separate floating liquid-glass docks; blur, saturation, highlights, hover lift and subtle entrance motion now match the site’s core material language. Desktop docks float at the sides; touch layouts return them to labeled in-flow bars to avoid obstructing content or the site’s bottom navigation.
- Added a local-only sample profile directory: search name/email/Instagram handle and see the count of sample profiles that include an Instagram username. Every record is fictional; nothing is fetched or persisted.
- `pnpm typecheck` and `git diff --check` pass. Browser/device visual review is pending.

### Admin dock sizing and footer alignment follow-up — 2026-11-15

- Traced the full-height rails and visible dashboard frame to admin overrides being placed earlier in the stylesheet than the original admin component styles, allowing later rules to restore the frame and grid stretch. Moved the override block to the end of the stylesheet so it wins consistently.
- Replaced viewport-fixed docks with short, sticky side docks sized to their menu contents. Kept them in-flow on touch layouts. Aligned the admin canvas and its local footer note with the site footer and reduced the gap between them. Corrected the user search accessible label so it is screen-reader-only.
- `pnpm typecheck` and `git diff --check` pass. Browser confirmation remains pending.

### Admin background panel removal — 2026-11-15

- Removed the remaining dark-mode background and ambient shadow from the admin workspace container. The page canvas now matches the seamless Home canvas; individual glass widgets and floating docks retain their own surfaces.
- `pnpm typecheck` and `git diff --check` pass. Browser visual confirmation is pending.

### 2026-11-29 — Home and Explore rotating ring correction (review pending)

- Audited the latest pushed interrupted-session commit `1119d12`; the Home ring combined its CSS spin with scroll-driven translateY/translateZ/scale and desktop pointer tilt, while Explore had separate ring markup and rotation rules.
- Added shared `app/destination-ring-motion.tsx` with a static depth frame and a centered inner ring. Both pages now use the same transform-only `rotateY` animation; Home scroll/pointer ring movement was removed. Existing card images, content, stage layout, and theme styling were retained.
- `npm run typecheck` passed; `npm run build` passed; `git diff --check` passed. `npm run lint` is unavailable because `package.json` has no lint script. The Next dev server reports ready at `http://localhost:3000`, but the in-session browser and HTTP check could not reach this host, so visual review is pending.
- GitHub status: uncommitted and not pushed, per the owner's request to review locally first.
- Next handoff: owner reviews Home and Explore on localhost, including tablet/phone and reduced motion. Apply requested changes, then commit and push only after approval.
## 2026-12-05 — Static Stitch Home rebuild

- Replaced the Home route with the Stitch-structured static page, including full-width hero, caption plus four-photo strip, destination guides, practical planning cards, creator banner, steps and grouped footer. The attached screenshots were old-UI references only; no old screenshot image was used in the design. The Stitch project screen list did not contain those images as screen entries.
- Kept Obsidian Glass & Slate colors and fonts. No 3D or scroll animation is present on Home. A remote banner image required Stitch authentication, so the banner uses the locally extracted Sojha photo to avoid a broken image.
- **Data/security:** static display-only links and public bundled images; no user data, roles, APIs, database, storage, writes, auth boundary, or paid services added. No new abuse surface or rate limit/cost exposure. Main remaining risk is visual difference from the Stitch screenshot, which the MCP did not provide; reviewed against downloaded Stitch HTML and assets instead.
- **Checks:** Playwright screenshots at 1920×1080, 1440×900, and 390×844; scrolled through all seven Home sections; checked document width and images. Fresh Home load has zero browser errors/warnings; full-page screenshot produced one LCP advisory during capture. `pnpm typecheck`, `pnpm build`, and `git diff --check` pass.
- **Review/GitHub:** Home only, awaits owner feedback at `http://localhost:3000/`. Pushed to `codex/next-security-upgrade` at `3981f59`; no PR or deployment.
- **Next:** wait for owner feedback before changing Home or starting another screen.

### 2026-12-13 — Home nav and theme control follow-up

- Kept the theme toggle in a body-level fixed portal so moving the shared header into its dock cannot detach the control. The desktop Sign in button remains in the initial header and is hidden from the dock; mobile uses the requested five-icon floating dock, with Sign in as the final icon.
- Desktop and mobile navigation now squeeze slightly only while scrolling and return to resting scale after 180ms without scroll input. The near-top state clears the dock and squeeze.
- **Security/data:** navigation only; no data, roles, trust boundary, API, database, storage, persistence, or paid service changes. Existing account route is linked; authentication remains a non-persistent preview.
- **Checks:** `pnpm typecheck`, `git diff --check`; Playwright verified theme button remains fixed at scrollY 600 and returns with no refresh, desktop dock removes Sign in and relaxes after scroll settles, mobile dock exposes all five accessible links with header Sign in hidden, and no horizontal overflow at 390px. Console check after the current Home load reports 0 errors and 0 warnings. The already-running DEV server is `http://localhost:3000/`.
- **Review/GitHub:** Home/shared chrome only, awaiting owner review; changes are local and uncommitted/unpushed on `codex/next-security-upgrade` at base `4aabcdb`. No PR or deployment.
- **Next:** owner reviews the Home header and gives feedback; wait before starting another page.

## 2026-12-13 — Put Sign in inside the nav capsule

- Moved Home Sign in from the separate right-side header utility into the desktop navigation capsule. The account slot switches to a profile icon linking to `/dashboard` when `SiteShell` receives authenticated state. The mobile fifth icon uses the same destination/accessible-label switch.
- **Data/security:** UI-only link behavior. No session, credential, profile, API, database, storage, or persistence changes. The account page remains a non-persistent preview and `SiteShell` currently renders signed-out state; future auth must be server-verified and must not trust client-only visibility.
- **Changed files:** `app/site-chrome.tsx`, `app/site-shell.tsx`, `app/globals.css`, `README.md`, `TASK.md`, `DESIGN.md`, `MEMORY.md`, `WORK UPDATE.md`, and this log.
- **Checks:** no new tests requested or run. DEV is still available at `http://localhost:3000/`; visual review is pending.
- **GitHub/review:** changes remain local and uncommitted/unpushed on `codex/next-security-upgrade`, base `4aabcdb`. Home only; wait for owner feedback.

## 2026-12-13 — Match Sign in to active-nav styling

- Removed the always-on button capsule from desktop Sign in. It now appears as a regular unselected nav item; when `/account` is the active route, it gets the same selected capsule treatment as Home. The authenticated account icon stays in the same slot.
- **Data/security:** visual-only state styling; no identity, session, or authorization changes.
- **Review:** Home/shared nav update, awaiting owner feedback. No tests run. DEV remains at `http://localhost:3000/`; changes are local and unpushed.

## 2026-12-13 — Correct Sign in capsule cascade

- The first styling change did not fully show in the dark Home theme: a higher-specificity shared account-button rule kept its border and shadow. Added a dark-mode override for the inactive Sign in state; it now computes as transparent with no border or shadow. Active route styling remains highlighted like Home.
- Reloaded the dev page with a fresh stylesheet and captured `artifacts/home-sign-in-nav-plain.png` to inspect the result. The existing browser tab had stale CSS; one hard refresh will load the updated style.
- No tests run. Local/unpushed; Home only.

## 2026-12-13 — Home Preview release and image sizing

- Investigated the previously deployed Home gallery: its image requests succeeded, but production CSP blocked inline positioning from `next/image` fill, leaving tall cards partly black. Changed the carousel to CSS-based image sizing and optimized the same Home photos to roughly 1.3 MB total (about 90% smaller than the original set).
- Allowed style attributes in production CSP for app-authored motion and image layout; script execution remains nonce-gated. No user-controlled values are placed in style attributes.
- `pnpm build` passes (Next.js 16.5.0); `git diff --check` passes. Preview deployment and post-deploy image/theme verification remain pending.
- Scope: Home and shared navigation/theme only. Push to `codex/next-security-upgrade`, deploy Preview; leave Production alias unchanged.
