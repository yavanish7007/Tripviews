# TripViews QA Testing Plan

**Status:** Documentation of planned checks. No new tests are added by this document. Run checks only when requested or as part of an explicitly authorized implementation task.

## Current project checks

Available package scripts:

- `pnpm typecheck`
- `pnpm build`

Prior work log reports these checks passing during earlier sessions. That historical result does not prove the current tree is clean or production-ready. Verify against the current changes when the owner requests checks. There is no documented dedicated automated unit, integration, security or E2E test suite yet.

## Per-screen UX verification

- Desktop, tablet and real phone browsers; portrait and landscape as appropriate.
- No horizontal overflow, clipped text, broken card alignment or offscreen controls.
- Search by button and Enter; scroll to results and usable empty state.
- Filter click, touch, keyboard and optional drag behavior; do not make drag the only selection method.
- Guide calculator dropdown, date selection, validation, reset, result reveal and mobile tap behavior.
- Navigation route and active state; readable touch targets.
- Image loading/crop across portrait and landscape sources; no layout jumps.
- Motion replay on scroll up/down and reduced-motion behavior.
- Focus visibility, labels, icon-only accessible names, semantic order and contrast.
- Search input focus on mobile does not trigger unwanted browser zoom (16px mobile text).

## Security test matrix for future data features

For each endpoint, action, exposed table and storage operation, test:

| Actor | Verify |
|---|---|
| Guest | Only public approved content is readable; all private writes/reads are denied. |
| Owner | Can perform intended actions only on their own records and permitted states. |
| Other user | Cannot read/change another user's trip, draft, media, report details or profile-private fields; attempt ID substitution. |
| Reviewer/admin | Can access only assigned review functions; all moderation transitions are constrained and auditable. |

Also test malformed/oversized payloads, XSS strings, CSRF, injection attempts, redirects, SSRF, replay, enumeration, rate limits, storage path guessing, cross-user object access, revoked/expired shares, unapproved media exposure, quota exhaustion and log/error leakage.

## Release checks

- Build, typecheck and dependency review using current package state.
- Verify production CSP/security headers and HTTPS behind the chosen platform; avoid assuming local behavior equals production.
- Confirm secrets are absent from repository history, client bundles and logs.
- Verify database grants/RLS through direct role-based requests, not only UI flows.
- Verify storage privacy and media metadata handling.
- Review content sources, budget estimates, rights/attribution and freshness dates.
- Backups/restore, deletion/retention and incident contact are documented before production user data.
- Review India-specific privacy/legal questions with the owner and qualified counsel.

## Current known limitations

- No live Supabase project, data, APIs, auth, storage, contribution review, share flow, production deployment or automated browser test suite.
- Local demo estimates and content are not verified travel advice.
- Public static content can be scraped by design.
- A browser extension previously injected DOM attributes and produced a hydration warning in development logs; investigate clean-browser hydration separately if it persists without the extension. Do not dismiss an unexplained warning as fixed.
- Real iPhone behavior must be confirmed on the owner's device; desktop emulation is not equivalent.
