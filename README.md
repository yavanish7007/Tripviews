# TripViews

**Travel discovery and trip planning for travelers and creators.**

TripViews helps people find practical information about places, save travel and filming inspiration, and turn saved places into a simple trip plan.

> **Project status:** Product planning and repository setup are complete. The first release is a responsive, web-first travel discovery and trip-planning product; implementation has not started.

## Who it is for

- **Travelers** who want useful local recommendations, rough costs, food and stay ideas, access notes, and directions in one place.
- **Travel creators** who want to share original place knowledge, practical filming ideas, and media with clear credit.

## Initial destinations

The first destination set is **Kasar, Munsyari, Jibhi, and Sojha**. Content will be added progressively. Each guide should make its coverage and last-checked date clear.

## Visual direction

The primary visual reference is [AI Travel Website by Imran Hossen on Dribbble](https://dribbble.com/shots/27109974-AI-Travel-Website). Use it for inspiration, not as a template to copy. TripViews should have its own layout, copy, icons, and properly licensed or original imagery.

Design cues we want to explore:

- Cinematic mountain and destination photography with a muted sage/green palette and restrained teal accents.
- Selective blurred, translucent “liquid glass” panels over photography for navigation, place labels, and small information cards.
- Rounded cards, clear typography, and route or place markers that lead to useful destination details.
- Subtle, purposeful animation that supports discovery without delaying content or distracting from it.
- Responsive layouts designed for phones first, while remaining comfortable on tablets and laptops.
- Readable contrast over images and glass effects; honor reduced-motion preferences and keep effects lightweight on mobile.

The reference presents AI route optimization, real-time weather, and terrain-risk analysis. These are **not** TripViews MVP promises. The first release should show curated recommendations and practical trip information only; add live or safety-sensitive features only when reliable data and operations are available.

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

### Creator contributions

- Submit a place, practical tip, photo, or short video.
- Add attribution and confirm that the creator owns the media or has permission to share it.
- See whether a contribution is pending review, approved, or needs changes.
- Keep new submissions private until a reviewer approves them.

### Not in the first release

- Unlimited original video storage or 4K streaming.
- Downloading or reposting media from Instagram or other creators without permission.
- Booking checkout, direct messages, public comments, or a general social feed.
- AI trip planning or caption generation.
- Native iOS or Android apps.

These can be reconsidered after the basic discovery and planning flow has been tested with travelers.

## Main user workflow

```mermaid
flowchart LR
  A[Browse destination] --> B[Open place guide]
  B --> C[Save place or filming idea]
  C --> D[Arrange places into trip days]
  D --> E[Open directions in map app]
  D --> F[Share read-only trip plan]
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

These are the approved technology directions for the low-cost web-first product. The exact deployment configuration will be confirmed with a small prototype before launch.

| Area | Technology | Purpose |
|---|---|---|
| Web app | Next.js and TypeScript | Responsive pages and application logic |
| Styling | Tailwind CSS and accessible UI components | Consistent layouts for phone, tablet, and desktop |
| Source control | Git and GitHub | Code history, backup, and collaboration |
| Database and accounts | Supabase Auth and PostgreSQL | User accounts, places, trips, saved ideas, submissions, and review records |
| Web hosting | Cloudflare Workers | Run and deploy the website |
| Photo/video storage | Private Cloudflare R2 bucket | Store approved creator media separately from app data |
| Directions | Coordinates and links to an external map app | Help travelers navigate without an embedded map service in the first version |
| Mobile path | Responsive web app, then PWA | Make the website comfortable to use on mobile; evaluate native apps after web validation |

The Next.js deployment route on Cloudflare will be checked in a prototype. Keep media behind a storage layer so the provider can be changed later if needed.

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
