# TripViews

**Current local review:** The Stitch Home refresh is implemented and awaiting owner feedback. It uses the Obsidian Glass & Slate system, a desktop 3D scroll gallery, a short-window desktop fit, and a CSS gallery fallback on phones. Run `pnpm install` and `pnpm dev`; Home screenshots are `home-desktop-1280.png`, `home-desktop-compact-after.png`, and `home-mobile-390.png`. No other screen has been started in this review pass.

**Travel discovery and trip planning for travelers and creators.**

TripViews helps people find practical information about places, save travel and filming inspiration, and turn saved places into a simple trip plan.

> **Project status:** UI-first sequencing is approved: prototype the planned screens using clearly labeled demo content, then move into backend integration. Home, Explore, Destination guides, Place detail, My Trips, Trip builder, shared trip preview, `/account`, `/dashboard`, `/contribute`, and `/creator/submissions` have accepted UI prototypes. The owner approved the current mobile views for `/account` and `/dashboard`, `/contribute`, and `/creator/submissions` on 2026-11-14. Contribution and creator status screens do not load, submit, or save real account data. The dashboard has a sample profile with 13 local avatar choices, editable preview fields, sample metrics, place suggestions with itinerary notes, a locked “Coming soon” attachment area, a sample status timeline, and a moving recently-visited strip. Suggestions are preview-only and never sent or saved. The shared 3D scroll reveal now applies to marked sections and simple unmarked panels across existing routes; mobile/tablet use smaller motion and reduced-motion settings disable it. The 2026-11-17 performance passes switch shared reveals to IntersectionObserver state changes, cache scroll geometry instead of reading layout every frame, remove per-card Home scroll writes and full-page blur/noise layers, and keep the browser's native scroll input. The Home ring is an outward, image-only 3D gallery (16/16/12 cards on desktop/tablet/mobile) with larger mobile cards; its two decorative side callouts are removed at all sizes. The Home hero is a transparent, borderless stage so its gallery connects with the site background; search controls and cards retain their own surfaces. Home cards, the Home hero gallery, and Explore cards use one shared static destination list in `app/destinations/destination-data.ts`; it is not yet the planned Super Admin editor. The Explore destination-photo carousel remains a visual-only, Explore-specific experiment behind its intro and search/filter controls. The owner-referenced Super Admin `/admin` overview is now a responsive demo-only prototype with a borderless page canvas, core liquid-glass widgets and floating side docks, sample metrics, guide links, review and activity previews, plus local search across fictional profiles and a count of sample Instagram usernames. Stop for owner review before starting `/admin/review`. No account, admin workflow, database or storage is connected; `/admin` is not protected and is not suitable for real admin data or production use.

## Current Vercel deployment

The Home/Explore ring update is live at https://tripviews.vercel.app/ from GitHub commit `5aad1a080343e2e3a51316f34ba461f0c4a4aa14`. The same commit is also available on the SSO-protected test Preview `https://tripviews-git-codex-home-gallery-preview-ash-c1b1.vercel.app/`. The project protection mode is `all_except_custom_domains`; confirm access control before sharing the production alias broadly. A project-level Automation Protection Bypass secret was created during an earlier CLI verification; keep it private and revoke it from Vercel Deployment Protection settings when no longer needed.

## Who it is for

- **Travelers** who want useful local recommendations, rough costs, food and stay ideas, access notes, and directions in one place.
- **Travel creators** who want to share original place knowledge, practical filming ideas, and media with clear credit.

## Initial destinations

The first destination set is **Kasar, Munsyari, Jibhi, and Sojha**. Content will be added progressively. Each guide should make its coverage and last-checked date clear.

## Product build sequence and review gates

Build TripViews in this order. The owner reviews and approves each foundation before the next one is locked:

1. Map every MVP page, its sections, and how users move between pages. **Owner-approved.**
2. Lock one shared design system: colors, typography, spacing, layout rules, and reusable components. **Visual direction approved; keep using shared tokens and components rather than introducing page-specific styles.**
3. Define the shared TripViews data shapes before data-backed features. **Present them for owner review before implementation.** Use domain entities such as destinations, places, trips/itineraries, creator contributions, and media rather than store-specific product/order entities.
4. Build one screen at a time, following the approved map and design system. Stop after each screen and wait for owner review before beginning the next. Home, Explore destinations, Destination guides, Place detail, My Trips, Trip builder, shared trip preview, `/account` and `/dashboard` have reviewed UI prototypes; the current account/dashboard mobile views were owner-approved on 2026-11-14. The Home hero has an inward-curved gallery and a new scroll-linked depth pass across its lower sections; this motion pass awaits owner review. The core Trip/TripDay/TripItem shape proposal is owner-approved; other domain shapes remain pending. Create Trip is provisionally accepted to proceed, with a reference needed before its layout is revisited. Do not connect persistence until Supabase Auth, server authorization and RLS are implemented and reviewed.

## MVP page map — owner-approved

This is a proposed information architecture, not a screen design. Routes are illustrative and can be adjusted when the map is approved.

| Order | Page / route | Sections in order | Connects to |
|---|---|---|---|
| Shared | Site shell on all pages | Header: TripViews, Explore, My Trips, Contribute, account/profile entry; page content; grouped Explore/Plan/More footer links and social profile placeholders | Main navigation and footer pages |
| 1 | Home `/` | Destination search; featured mountain destinations; useful trip-planning highlights; creator filming inspiration; how TripViews works | Explore results, destination guides, sign-in, contribution flow |
| 2 | Explore destinations `/destinations` | Search; lightweight filters; destination cards with image, short description, planning snapshot; entry point to suggest a missing place | Destination guide, place suggestion form |
| 3 | Destination guide `/destinations/[slug]` | Overview; public demo budget calculator (departure city, dates, one traveler, bus/own-vehicle comparison); estimated budget and access snapshot; eight-frame editorial photo gallery; how to reach; best time/practical notes; places to visit; food and stays; creator filming ideas; build-a-trip action | Place details, trip builder, external directions, report flow |
| 4 | Place detail `/places/[slug]` | Original/approved media gallery with creator credit; place description and category; approximate cost; access/timing notes; local tip or filming idea; directions; save to trip (requires sign-in); report information | Destination guide, account, trip builder, external map app, report flow |
| 5 | My Trips `/trips` | Create a trip; saved trip cards; continue editing; trip budget calculator; export a trip as PDF; manage a read-only share link and share it through the device's sharing options | Create Trip form, Trip builder, shared trip |
| 5a | Create Trip `/trips/new` | Trip title; primary destination; optional departure city and dates; day-wise route from/to and free-text stops for route detours, viewpoints, cafés/restaurants, must-visit places/temples or other; optional visit time; non-saving preview until authenticated persistence is implemented | My Trips, Trip builder |
| 6 | Trip builder `/trips/[tripId]` | Trip name/destination; day-by-day itinerary; add/reorder places; notes; rough budget summary with bus/train or own-vehicle travel choice; directions links; share controls | Place details, destination guide, shared trip |
| 7 | Shared trip `/share/[token]` | Sign-in gate; read-only trip overview; day-by-day plan; included place details; rough budget; directions links; creator/content credits; add a copy to My Trips | Destination guide, place details, editable personal trip copy |
| 8 | Sign in / create account `/account` | Sign in/login and create-account modes; recovery; optional Instagram username in profile setup; choose one of 13 bundled avatar previews; opposite-direction public destination preview rails; return to the action the user started | User dashboard, save places/trips, submit contribution |
| 9 | User dashboard `/dashboard` | Private profile and account controls; choose/change avatar; saved places and trip ideas; compact activity widgets; suggest a place with a day-wise itinerary and optional itinerary attachments; view super-admin-managed suggestion status | My Trips, trip builder, saved place, My Contributions, account settings, private place-suggestion review |
| 10 | Submit contribution `/contribute` | Select destination; submit a place or practical tip as text; attribution; submission confirmation | Account, destination guide, My Contributions |
| 11 | My Contributions `/creator/submissions` | Submission list; pending/approved/changes-needed status; reviewer feedback | Edit/resubmit contribution, published destination/place where approved |
| 12 | Super-admin dashboard `/admin` | Restricted operational overview; owner-configurable widgets and aggregate metrics; structured destination/place guide management; appropriate review/status operations; account/reviewer administration; audited actions. Build this screen first, following the owner's prototype. | Place and destination guides, review queue, place suggestions, account administration, operational settings |
| 13 | Private review queue `/admin/review` | Pending creator submissions and reports; submission preview; attribution and rights details; approve, request changes, reject, or hide content, scoped to assigned reviewers | My Contributions, published destination/place, report flow |
| 14 | About, Contact, Privacy, Terms | Purpose and contact route; privacy, terms, content rights and reporting details | Footer links and relevant report/contribution flows |

### Working with Codex and Antigravity

Use [AI HANDOFF LOG](AI%20HANDOFF%20LOG.md) as the shared session record. It explains local-folder versus remote-agent GitHub setup, gives the current next task, and provides a dated entry template to record which tool/model made each change and why. Work in one tool at a time in the local folder; for a separate Antigravity cloud project, sync through a reviewed Git branch/commit before switching back.

### Bringing Stitch redesigns into TripViews

Attach Stitch's exported ZIP here, or put the exported folder in the project and share its path. Screenshots also work. Identify the route for each screen and include desktop/phone views when available. We will port one screen at a time into existing TripViews components, then stop for owner review before proceeding. Follow [`docs/STITCH SCREEN WORKFLOW.md`](docs/STITCH%20SCREEN%20WORKFLOW.md). Preserve obsidian liquid glass, the saved light/dark toggle, reduced-motion-aware 3D section depth, and the dashboard's scroll-reactive avatar pedestal with the 13 account avatars.

### Development, staging and production

Use three short environment names consistently: **DEV** is localhost, **STG** is the Vercel **Preview** deployment from a `codex/` branch, and **PROD** is Vercel Production. Review screens in STG before any release. This repository currently treats `main` as PROD, so do not push review work to `main`. Deploying or promoting to PROD requires the owner's explicit approval.

### Proposed page connections

```mermaid
flowchart LR
  HOME[Home] --> EXPLORE[Explore destinations]
  EXPLORE --> DEST[Destination guide]
  DEST --> PLACE[Place detail]
  PLACE --> BUILDER[Trip builder]
  DEST --> BUILDER
  BUILDER --> TRIPS[My Trips]
  BUILDER --> SHARE[Read-only shared trip]
  SHARE --> DEST
  SHARE --> PLACE
  HOME --> ACCOUNT[Sign in / create account]
  ACCOUNT --> CONTRIB[Submit contribution]
  CONTRIB --> STATUS[My Contributions]
  STATUS --> REVIEW[Private review queue]
  REVIEW -->|Approved| DEST
  DEST -. report information .-> REVIEW
  PLACE -. report information .-> REVIEW
```

Saving a place or trip requires sign-in. If a signed-out visitor tries to save, return them to the original place/trip action after account creation or sign-in. Shared itinerary links are intended to require sign-in to view and remain read-only; a recipient can add a separate copy to their own trips and edit that copy. PDF export and link-sharing are planned features, not implemented. The Instagram username is optional profile information, not a login credential; whether it appears publicly will be decided during profile-flow design. A public creator-profile directory is not included in this MVP proposal; creator credit appears on the submitted content itself.

## Visual direction

The primary visual reference is [AI Travel Website by Imran Hossen on Dribbble](https://dribbble.com/shots/27109974-AI-Travel-Website). Use it for inspiration, not as a template to copy. TripViews should have its own layout, copy, icons, and properly licensed or original imagery.

Design cues we want to explore:

- Cinematic mountain and destination photography with a muted sage/green palette and restrained teal accents.
- Selective blurred, translucent “liquid glass” panels over photography for navigation, place labels, and small information cards.
- Rounded cards, clear typography, and route or place markers that lead to useful destination details.
- Subtle, purposeful animation that supports discovery without delaying content or distracting from it.
- Every destination hero has a distinct, place-specific poetic line, set in an elegant serif italic style. Keep this required when adding destinations to the shared guide data.
- Responsive layouts designed for phones first, while remaining comfortable on tablets and laptops.
- Start visitors in dark mode regardless of their device setting; remember their explicit light/dark choice for later visits.
- Readable contrast over images and glass effects; honor reduced-motion preferences and keep effects lightweight on mobile.

The owner requested a reversible premium visual-foundation experiment (November 2026) with a twilight/saffron palette, self-hosted display and body fonts, shared spacing and layout tokens, subtle grain, and Lenis/GSAP scroll motion. It is currently pending owner review and is not yet the locked TripViews design system; remove the experiment marker/import and its stylesheet to roll it back.

The reference presents AI route optimization, real-time weather, and terrain-risk analysis. These are **not** TripViews MVP promises. The first release should show curated recommendations and practical trip information only; add live or safety-sensitive features only when reliable data and operations are available.

The destination guide budget calculator is a public, local demo using illustrative fixed rates for Delhi, Lucknow, and Rishikesh, with one traveler and up to 30 nights. It makes no booking or live-price requests. Its departure-city menu and date calendars use custom TripViews glass styling; the calendar enforces the trip date range in the browser, and the calculation validates it again before showing a result. Add a matching entry to `app/destinations/[slug]/budget-rates.ts` whenever a destination is added; the guide slug type requires a rate profile for each guide. Verify every amount with local sources before treating it as travel advice. Later improvements can use the origin-to-destination distance for travel estimates and divide a trip total by the selected number of travelers to show an approximate per-person amount; those calculations are intentionally deferred.

### Updating destination cards

The Home featured cards, decorative Home hero carousel, and Explore cards read their names, images, descriptions, tags, and sample planning snapshots from [`app/destinations/destination-data.ts`](app/destinations/destination-data.ts). Add a destination there once and those card previews update together; the Home carousel is non-clickable and adjusts its repeated card count to keep the image order seamless. This is still a source-code preview, not the planned Super Admin editor. A complete destination also needs a guide entry, an illustrative budget-rate profile, and approved local images in `public/images/`; current demo prices must be researched before being presented as real travel advice.

Scroll reveals across pages now use one passive, frame-batched driver that reads untransformed layout positions before applying styles, avoiding transform feedback and layout thrash. Page sections and marked cards receive reversible depth motion; Home keeps its custom gallery motion. Scroll-time blur and delayed image parallax were removed. Review on desktop, tablet and phone; verify reduced-motion behavior before extending the effect.

The guide gallery currently has eight decorative photo placeholders per destination, with original short quote overlays, scroll reveals, hover motion, and dark blurred glass captions. No destination photos have been assigned to these frames yet; add approved local images to `public/images/` and map each file to its destination gallery entry when they are provided. There is no See more action, user upload, API, database, or storage operation in this preview. Before enabling creator uploads, require sign-in and enforce server-side file/type/size/quota validation, private storage paths and access rules, moderation before public display, safe EXIF handling, and focused authorization checks.

![AIVenture travel UI visual reference](docs/design-references/aiventure-travel-ui-reference.png)

Screenshot reference saved in this repository: [`docs/design-references/aiventure-travel-ui-reference.png`](docs/design-references/aiventure-travel-ui-reference.png).

## First release

The first version is a responsive website that works well on phones, tablets, and laptops.

### Traveler features

- Browse destination and place guides without creating an account.
- Find places by type, such as viewpoints, food, stays, activities, or filming spots.
- View location, creator tips, approximate cost range, access context, and a link to directions.
- Save places and filming ideas to a trip board.
- Arrange saved places by day, add notes, and share a read-only trip plan.
- Report information that is incorrect, unsafe, or no longer current.
- Suggest a place that is not covered yet; the request is private and appears in the super-admin review area.
- Include a rough day-wise itinerary and optional screenshot, PDF or Word document with a place suggestion; view its progress from sent through available on site. This is a planned private workflow, not connected to uploads or a database yet.

### Creator contributions

- Submit a place or practical tip as text.
- See whether a contribution is pending review, approved, or needs changes.
- Keep new submissions private until a reviewer approves them.

User photo/video upload is excluded from the first release to avoid storage, moderation, and media-processing costs. The planned savings can go toward ads and marketing. Curated photography supplied by the owner may still be included as static site assets. Revisit user uploads after launch; if added later, implement the required upload security and moderation controls first.

### Place suggestions

- Let travelers request a guide for a place that is not on TripViews yet.
- Keep suggestions private; only the super-admin can review them. A suggestion is a request, not a promise that the place will be added.
- Before building, decide whether guests can submit, the minimum fields to collect, retention/deletion, and spam controls. Never expose submissions in public APIs or to ordinary users/reviewers by default.
- Planned dashboard fields: place name, region/nearest town, itinerary notes, and optional screenshot/PDF/DOC/DOCX attachments. Only the super-admin changes the owner-visible status (`sent`, `in_review`, `accepted`, `available_on_site`); status transitions and publication are server-verified and audited. Final guest eligibility, limits and retention remain owner decisions before backend work.
- The current UI preview may select up to three local files of up to 8 MB each from the JPEG/PNG/WebP/PDF/DOC/DOCX allowlist, but it does not upload, store or transmit them. These client limits improve the preview only and are not security controls for a future endpoint.

### Super-admin place management

- Add and manage destination and place guide content through a structured form in the super-admin dashboard, so routine content updates do not require editing application code.
- Published guide content is public; drafts and unpublished edits remain private. Only a server-verified super-admin may create, edit, publish, unpublish, or remove records. Reviewers and ordinary users do not receive these permissions by default.
- Make the editor a structured field-for-field match for the content shown on current destination and place guides—not a single generic text box. Include the current guide sections and repeatable items, image/hero/gallery references and captions, plus the research template's credits, permissions, sources, and last-checked details.
- Validate fields on the server and at the database boundary, use safe text rendering, keep an audit trail for publish and edit actions, and test guest/owner/other-user/reviewer/super-admin permissions.
- No visitor photo uploads are included in v1. Decide whether the admin editor selects approved static site assets or needs a separately secured owner-only media workflow; include image credits and permission checks either way.

### Not in the first release

- User photo or video uploads and creator media attachments.
- Unlimited original video storage or 4K streaming.
- Downloading or reposting media from Instagram or other creators without permission.
- Booking checkout, direct messages, public comments, or a general social feed.
- AI trip planning or caption generation.
- Native iOS or Android apps.

These can be reconsidered after the basic discovery and planning flow has been tested with travelers.

## Run TripViews locally

You can start the website yourself from Windows whenever you want to show it to someone. If Node.js, pnpm, and the project dependencies are already installed, use the quick steps first. The setup steps are only for a new computer or first-time checkout.

### Quick start — everything is already installed

1. Open **GitHub Desktop** and select **TripViews**.
2. Choose **Repository → Open in PowerShell**.
3. In the PowerShell window, type `pnpm dev` and press Enter.
4. Keep that window open while the server runs.
5. Open Chrome or another browser and go to [http://localhost:3000](http://localhost:3000).

To stop the server, click the PowerShell window and press **Ctrl+C**. Next time, repeat these five steps. This address opens the site on the same computer running the server.

### Open TripViews on a phone or tablet

1. Connect the phone/tablet and laptop to the same non-guest Wi-Fi network.
2. In the project PowerShell window, start the server with `pnpm dev -- --hostname 0.0.0.0` and leave that window open.
3. On Windows, open Command Prompt and type `ipconfig`. Find the laptop's active Wi-Fi or Ethernet adapter and note its **IPv4 Address**. This can change when the router renews the connection.
4. On the phone/tablet, open `http://<laptop-IPv4>:3000` (for example, `http://192.168.31.130:3000`). Use the current address shown by `ipconfig`.

Next.js dev resources are allowed for the laptop's current private network addresses automatically. If the phone cannot connect, check that both devices are on the same Wi-Fi, confirm the current IPv4 address, and allow Node.js through Windows Firewall on private networks if Windows asks. This is for local review only; do not expose the development server to the public internet.

### First-time setup on a new computer

1. **Install Node.js.** Download and install Node.js 22.13 or newer from [nodejs.org](https://nodejs.org/). Choose the recommended LTS download. This also gives you `npm`, which we use to install pnpm.
2. **Install GitHub Desktop** from [desktop.github.com](https://desktop.github.com/) and open it.
3. **Download the TripViews project.** In GitHub Desktop, choose **File → Clone repository…**. Open the **URL** tab, paste `https://github.com/yavanish7007/Tripviews.git`, choose where you want the project saved, and click **Clone**.
4. **Install pnpm.** Open the Windows Start menu, type **Command Prompt**, and open it. Copy this line into the window and press Enter:

   ```text
   npm install --global pnpm
   ```

   Wait for it to finish, then close Command Prompt. If Windows asks you to restart, do that before continuing.
5. **Install the project’s parts.** In GitHub Desktop, choose **Repository → Open in PowerShell**. In the PowerShell window that opens, type this and press Enter:

   ```text
   pnpm install
   ```

   Wait until it finishes. You only need to do this setup step once, unless the project’s dependencies change.

**If `pnpm` is not recognized:** close PowerShell, open Command Prompt again, run `npm install --global pnpm`, then reopen PowerShell and try again.

The current visual prototype does not need a Supabase account, password, or environment setup. Authentication, database access, and creator media features are not connected yet. Keep any future secret keys out of GitHub.

### Optional production preview

To build and run the production version locally:

```bash
pnpm build
pnpm start
```

Then open [http://localhost:3000](http://localhost:3000). For a quick TypeScript check, run `pnpm typecheck`.

See [WORK UPDATE](WORK%20UPDATE.md) for completed work, the next step, and pending items.

## Main user workflow

```mermaid
flowchart LR
  A[Browse destination] --> B[Open place guide]
  B --> C{Signed in?}
  C -->|Yes| D[Save place or filming idea]
  C -->|No| G[Sign in or create account]
  G --> D
  D --> E[Arrange places into trip days]
  E --> H[Open directions in map app]
  E --> I[Share read-only trip plan]
```

### Creator review workflow

```mermaid
flowchart LR
  A[Creator submits owned media and details] --> B[Submission stays private]
  B --> C[Reviewer checks rights, accuracy, and safety]
  C -->|Approved| D[Publish with creator credit]
  C -->|Changes needed| E[Return draft with a reason]
  C -->|Reported later| F[Review, hide if needed, and resolve]
```

## Proposed technology

These are the approved technology directions for the low-cost web-first product. Vercel is selected for the initial deployment prototype; the app has not been linked or deployed, and plan eligibility/cost and compatibility with the installed Next.js version still need confirmation before launch.

| Area | Technology | Purpose |
|---|---|---|
| Web app | Next.js and TypeScript | Responsive pages and application logic |
| Styling | Tailwind CSS and accessible UI components | Consistent layouts for phone, tablet, and desktop |
| Source control | Git and GitHub | Code history, backup, and collaboration |
| Database and accounts | Supabase Auth and PostgreSQL | User accounts, places, trips, saved ideas, submissions, and review records |
| Web hosting | Vercel (initial prototype) | Run and deploy the website |
| Photo/video storage | Private Cloudflare R2 bucket | Store approved creator media separately from app data |
| Directions | Coordinates and links to an external map app | Help travelers navigate without an embedded map service in the first version |
| Mobile path | Responsive web app, then PWA | Make the website comfortable to use on mobile; evaluate native apps after web validation |

The Vercel CLI and MCP are authenticated. The `tripviews` project is connected to `yavanish7007/Tripviews` on GitHub. A private test deployment is ready at `https://tripviews.vercel.app/`; Vercel labels its initial target `Production` because it requires the first deployment to use that target. Vercel Authentication is enabled for all deployment URLs, including this test deployment. The GitHub `main` branch is the production branch, so pushes there create protected Production-target deployments; non-production branches create previews. This is a private test, not a public launch or marketing site. The account remains subject to Hobby's personal, non-commercial use restriction. Real public launch still requires application authentication, authorization and RLS. Keep media behind a storage layer so the provider can be changed later if needed.

## High-level architecture

```mermaid
flowchart TD
  U[Traveler or creator on web browser] --> W[TripViews web app]
  W --> AUTH[Supabase Auth]
  W --> DB[(Supabase PostgreSQL)]
  W --> MAP[External map directions]
  W -->|Request short-lived upload link| API[Server-side authorization]
  API --> DB
  API --> R2[(Private Cloudflare R2 media)]
  U -->|Upload directly using signed link| R2
  ADM[Reviewer] --> W
  GH[GitHub repository] -->|Deploy| W
```

### Data and trust basics

- Public pages show approved content only.
- A user's trip boards and drafts are private unless they choose to share them.
- Media uploads require authentication, file limits, and a rights confirmation.
- Store media files in object storage; keep their metadata and storage keys in the database.
- Do not commit passwords, API keys, service-role keys, or private user data to GitHub.
- Do not upload or publish media without the creator's permission and attribution details.

## Learning path

You do not need to master every tool before contributing. A useful order is:

1. **GitHub Desktop and Git:** repositories, commits, branches, and pull requests.
2. **HTML, CSS, and JavaScript:** page structure, styling, and browser behavior.
3. **TypeScript and React:** typed data, components, and interactive screens.
4. **Next.js:** how pages and server-side application logic fit together.
5. **SQL and Supabase:** tables, relationships, authentication, and access rules.
6. **Cloudflare Workers and R2:** deployment and media storage.
7. **PWA basics:** installable mobile web experience.

## Collaboration

- Discuss a feature or fix in an issue before starting substantial work.
- Use a separate branch for changes and open a pull request for review.
- Keep changes focused and explain how a user will benefit.
- Never commit credentials, personal financial/account details, or unlicensed creator content.
- Everyone with access to this private repository can read its files. Keep owner-only planning and account information outside the repository.

### Rotating Home and Explore galleries — deployed for testing (2026-11-29)

Both hero galleries now use a shared fixed-frame/centered-ring component. The Home ring no longer receives scroll-based position/scale changes or pointer-follow tilt; the visible card angles remain fixed and only the inner ring rotates. The code is on GitHub `main` and deployed for testing at https://tripviews.vercel.app/; protected branch Preview: https://tripviews-git-codex-home-gallery-preview-ash-c1b1.vercel.app/.
