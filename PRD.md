# TripViews Product Requirements Document

**Status:** Working product brief based on the owner-approved MVP page map and subsequent decisions in this project. Review open questions before treating this as a launch specification.

## Product summary

TripViews is a responsive travel discovery and trip-planning website focused initially on practical mountain destination guides in Uttarakhand and Himachal Pradesh. Travelers should be able to discover places, understand practical access and cost context, and assemble a simple itinerary. Creators should eventually be able to submit original, permission-cleared information and media for review.

## Audiences

- **Guest traveler:** Browses public destination and place information and uses public demo tools.
- **Registered traveler:** Saves places and trips, manages trip plans, and controls sharing.
- **Creator:** Submits original or permitted destination information and media; checks review status.
- **Reviewer/admin:** Reviews submissions and reports, and controls publication or removal.

Reviewer/admin capabilities and role assignment are not yet implemented or fully specified.

## Product goals

1. Make useful local travel details easier to find than scattered social posts.
2. Present destination guides with consistent, readable, mobile-friendly layouts.
3. Allow travelers to keep their own saved places and trip plans once accounts are available.
4. Attribute creators and keep their unapproved submissions private.
5. Keep the first release low-cost and avoid promising live, safety-critical or booking information without reliable sources.

## MVP scope and route order

The following page map is approved in the README. Routes shown are the agreed working routes.

| Order | Page | Required content and connections |
|---|---|---|
| Shared | Site shell | TripViews brand, Home, Explore, My Trips, Contribute, account entry, page content, footer links; route-aware navigation. |
| 1 | Home `/` | Search, featured destinations, useful planning highlights, creator inspiration, how it works. Links to Explore, guides, account and contribution flow. |
| 2 | Explore `/destinations` | Search, filters, destination cards and planning snapshots. Links to each guide. |
| 3 | Destination guide `/destinations/[slug]` | Overview, public illustrative budget tool, access/practical notes, gallery, places, food/stays and creator ideas. Links to place details, trip building, directions and reporting. |
| 4 | Place detail `/places/[slug]` | Place information, approved media/creator credit, cost and access notes, directions, save action. Saving requires sign-in. |
| 5 | My Trips `/trips` | Private trip list, create trip and saved place management. Requires sign-in. |
| 6 | Trip builder `/trips/[tripId]` | Private itinerary, days, notes, ordering, rough budget and sharing controls. Owner access only. |
| 7 | Shared trip `/share/[token]` | Read-only, minimal trip view for intended recipients; revocable and difficult to guess. |
| 8 | Account `/account` | Sign in/create account and return to the action started. Instagram username is optional profile information, never a login credential. |
| 9 | Contribute `/contribute` | Authenticated submission of a place/tip and permitted media, attribution and rights confirmation. New submissions remain private. |
| 10 | My Contributions `/creator/submissions` | Owner-only submissions, statuses, feedback and resubmission. |
| 11 | Review `/admin/review` | Reviewer-only queue for submissions and reports, with approve, request-changes, reject and hide actions. |
| 12 | About, Contact, Privacy, Terms | Product information, contact and owner-reviewed policy pages. |

### Product behavior decisions

- Browsing public guides does not require sign-in.
- Saving a place or trip requires sign-in. After sign-in, return the user to the action they started.
- Instagram username is optional profile information and not an authentication credential. Whether it is publicly visible is **undecided**; do not expose it by default.
- A public creator directory is outside the MVP. Approved content may display creator attribution.
- Shared trips are read-only for recipients, limited to intended fields, hard to guess, and revocable by the owner.
- Creator submissions and media stay private until review approval.
- Initial destination set: Kasar, Munsyari, Jibhi and Sojha.
- The reference UI informs the visual direction; it must not be copied as a finished design.

## Current implementation status

- Home and Explore have responsive visual prototypes and were reviewed in the conversation.
- Destination guide templates exist for the four initial places. They include a local demo budget calculator and an eight-frame gallery with placeholders.
- Search and Explore filters use a small static client-side demo collection. Filters are multi-tag.
- The budget estimator uses illustrative fixed rates for Delhi, Lucknow and Rishikesh; one traveler; a maximum 30-night stay; no network request or persistence.
- Mobile behavior has received iterative layout and control fixes. Test on real phones before release.
- Authentication, database persistence, public APIs, uploads, sharing, moderation and deployment are not connected.
- The README and WORK UPDATE file still call Destination guide the current approval gate, but later conversation indicates substantial guide review and acceptance. Confirm that gate before beginning Place detail.

## Not in the first release

Booking checkout, direct messages, comments, general social feed, unlimited video/4K hosting, unpermitted reposting, AI trip planning, native apps and unverified live weather/terrain-risk promises.

## Acceptance expectations

- Responsive and usable on phone, tablet and desktop.
- Shared TripViews visual language across pages, readable contrast and reduced-motion support.
- No guest access to private trips, drafts or unapproved media once those features exist.
- Server and database/storage authorization for every private read/write; UI visibility is not an authorization control.
- Demo travel estimates are clearly labeled as illustrative until sourced and reviewed.
- Build each page in the approved order and stop for owner review after each screen.
- Before implementing each feature, present its data, roles, trust boundaries, abuse cases, security controls, cost implications and focused verification plan.

## Open product decisions

See `TASK.md` and `MEMORY.md` for the owner decision list, including Instagram visibility, precise sharing audience, reviewer role model, launch hosting, verified travel data and India-specific privacy/legal questions.
