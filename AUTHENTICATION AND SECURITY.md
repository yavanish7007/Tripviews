# Authentication and Security

**Status:** Authentication and user-owned persistence are not implemented. Supabase Auth is the selected direction for future accounts. This document is a security plan, not a claim of certification or compliance.

## UI-first prototype boundary

The owner approved completing visual prototypes before backend integration. Prototypes for sign-in, personal dashboards, shared trips, and super-admin operations may use fictional fixed data and local-only interactions. They must visibly say when a gate/action is illustrative. A UI mock, disabled control, demo toggle, or hidden navigation item is not authentication or authorization. Do not show real personal/admin data or enable persistence/admin mutations until the server and database access controls below are implemented and reviewed.

The `/account` prototype must warn users not to enter real credentials. Its controls must not POST form fields, call an auth provider, persist credentials, or log them. The optional Instagram username is profile information only, never a login credential; treat visibility as private until the owner decides otherwise. The mock recovery flow sends no email. No production auth method, password policy, confirmation policy, or callback behavior is implied by the visual form.

The current `/account` prototype uses a local non-submitting control flow: native browser validation runs without application code reading credential values; valid fields are cleared and a notice says nothing was sent or saved. Recovery only displays a notice. This is not an authentication mechanism and must not be presented as one.

### Avatar choice in account-creation preview (2026-11-09)

- **Prototype data:** one selected ID from a fixed 13-item list of bundled, optimized local thumbnails. The chosen image is shown in a profile preview. Component state only; it is discarded on navigation/reload. No upload, external image URL, API, database, filesystem write, or credential handling is involved in avatar selection.
- **Roles/access today:** guest and every signed-in role can view/use the same local mock control; there is no real account or authorization yet. It appears only in create-account mode. It is explicitly labeled as an unsaved preview.
- **Trust boundary and abuse:** bundled files and compile-time paths are trusted; never accept a client-provided file path or URL. Main risks are path manipulation, oversized asset delivery, keyboard inaccessibility, or users mistaking preview state for a saved identity. Mitigations: finite allowlist, resized WebP thumbnails, native buttons with accessible labels/pressed state, no upload/persist action, clear preview disclosure.
- **Future allow/deny target:** guest—may choose locally, cannot save; owner—may read/update own allowlisted avatar ID; another user—deny access to owner profile mutation; reviewer/admin—deny by default. Verify Supabase session on the server, derive owner ID from the verified session, validate avatar ID against the server allowlist, and enforce owner-only profile writes with least-privilege grants and RLS. UI state must never grant identity or access.
- **Abuse limits/cost:** no endpoint exists, so no request rate limit or paid service is needed for the mock selector. When real profile writes exist, apply auth/profile abuse controls and ordinary request limits; do not introduce image uploads for avatar selection.
- **Focused checks and risks:** verify all 13 static choices, create-only display, selected preview, local-only label, no network/write, both themes, keyboard interaction, responsive thumbnails and reduced-motion treatment. Future server/database allow-deny checks cannot be done before backend integration. No production profile data is currently saved.

### Dashboard profile-card revision

- **Data:** fixed fictional display name and reserved-domain email, `avatar_id` from the same fixed 13-item local allowlist, and static labels for optional profile details. These are sample content, not user records.
- **Roles/access today:** all visitors see identical examples and can change the avatar in local component memory. No real session, profile read, account edit or persistence exists.
- **Trust boundary and abuse:** every value and image path is bundled/fixed. There is no user input or network/storage write in this visual revision. Risks are visitors mistaking sample identity data for their own, an unsafe dynamic avatar path in future work, and invalid profile access if account data is later connected. Keep sample labels visible; map choices through the fixed allowlist; render values as React text.
- **Future allow/deny:** guest—deny private profile; owner—read/update own profile only; another user—deny; reviewer/admin—deny by default. Verify Supabase session server-side, derive owner from session, validate avatar ID, use least-privilege grants and RLS. Never expose actual email publicly by default.
- **Rate/cost and focused checks:** no endpoint or paid service is added and no rate limit is needed for local state. Check demo labels, no browser storage/API calls, allowlisted avatar changes, keyboard/touch behavior, responsive fit, both themes, reduced motion, and no app animation writes before dashboard hydration completes. Backend denials and private email handling remain unverified until real authentication is designed.

### Account place showcase and site footer preview

- **Data:** fixed public destination names, regions, short descriptions, four existing local image assets and internal guide links. The social area shows Instagram, Facebook and YouTube as unavailable placeholders until the owner supplies the real profile URLs. It collects no user data.
- **Roles:** guests and signed-in users may view the same public preview. Owners/admins receive no additional data or action on this screen. No private dashboard or admin resource is present.
- **Trust boundaries:** content and image paths are bundled with the application; there are no user-controlled URLs, external social redirects, API calls, database reads/writes, or uploads. Place cards link only to existing public guide routes.
- **Likely abuse:** malformed links or unsafe user content, external redirect abuse, oversized repeated media requests, and motion that can cause discomfort. Controls: fixed local content, fixed internal destinations, no active social links, a finite set of optimized local images, pause control, keyboard focus, and a reduced-motion static layout.
- **Access matrix:** guest—allow public rails/footer and public guide navigation; owner—same; another user—same, with no access to private records; reviewer/admin—same, with no privileged data or controls.
- **Rate limits and cost:** none are needed for the static preview because it has no write endpoint or account operation. It adds no paid service; image optimization uses the existing Next.js deployment path.
- **Focused checks:** verify all four route slugs and image paths, ensure cloned motion cards are absent from the accessibility tree and keyboard order, confirm pause/reduced-motion behavior, and review both theme selectors. TypeScript and diff checks should pass. Remaining risks: actual small-device rendering still needs owner review; real social links and owner-provided banners remain pending.

### User dashboard preview

- **Data:** fixed fictional trip title/progress, three public destination cards, a sample contribution status, bundled images and 13 allowlisted avatar illustrations supplied by the owner. The current client-only selection ID switches the dashboard avatar preview in the profile chip and large artwork; it is not stored. No email, Instagram handle, user ID, session data or private record is read or stored.
- **Roles/access today:** this UI-only route is publicly reachable and renders the same clearly labeled sample for guest, owner, another user and reviewer/admin. It provides no privileged/admin view. This is not a real private dashboard.
- **Trust boundary and abuse:** sample values/routes and the 13 local asset paths are fixed; selection is a bounded client-side integer and never becomes a path/URL. There is no external URL, fetch, API, database, browser storage or account mutation. Main risks are sample data being mistaken for account data, path manipulation if selection later becomes dynamic, and future IDOR/XSS if dynamic fields are added. Clear sample/not-saved labels on the trip, contribution and avatar components, the fixed allowlist, accessible native buttons, fixed internal links and escaped React text are controls.
- **Production allow/deny target:** guest—deny private dashboard; owner—read/update own records only; another user—deny; reviewer/admin—deny by default. Require Supabase Auth session verification on the server and owner-scoped RLS for every exposed table/query. UI route hiding alone is insufficient.
- **Rate limits/cost:** no write or auth operation exists here, so no rate limit or new paid service is needed for this preview.
- **Focused checks:** inspect the route for API/network calls, user-controlled identifiers and unsafe HTML; check sample labels and intended internal links; verify the 13 choices switch the profile chip and artwork without writing data; confirm avatar imagery is not claimed as verified identity; verify the avatar drifts down on scroll and returns on reverse scroll, widget reveals replay, and all motion remains static for reduced motion; review both themes. Run TypeScript and diff checks. Remaining risks: owner-scoped behavior, server denials and RLS cannot be verified until backend work; avatar choice is not saved and phone/tablet rendering needs owner review.

### Dashboard place suggestions and itinerary attachments (preview only, 2026-11-09)

- **Data shown/collected today:** fictional widget metrics and one fixed sample suggestion/status. The local form accepts place name, region, itinerary notes and up to three selected file names (JPG/JPEG/PNG/WebP/PDF/DOC/DOCX, up to 8 MB each) in browser component state only. The browser does not read file contents or send, upload, store, log, or persist anything; selected names disappear on reload. The confirmation explicitly says the suggestion was not sent. Client-side extension/size checks are preview UX only, not a security boundary.
- **Roles today:** every visitor sees the same sample-only dashboard. There is no actual suggestion submission, user-specific history, reviewer queue or admin status control.
- **Future data and trust boundaries:** `place_suggestions` contains a verified owner ID, bounded place/region text, itinerary text, status, timestamps and review metadata. `suggestion_attachments` holds a randomized private storage key and validated metadata; binary files are untrusted. Itinerary text and original filenames are untrusted text. The intended states are `sent`, `in_review`, `accepted`, `available_on_site`; a verified super-admin alone changes state and publication remains a separate authorized action.
- **Future allow/deny target:** guest—deny dashboard submission and private status; owner—create a suggestion and read their own status/attachments; another user—deny; reviewer—deny by default unless later explicitly assigned the queue; super-admin—read/manage the private queue and set allowed statuses. Derive owner from Supabase Auth server session, enforce owner-only DB RLS, private Storage RLS, server-side checks for every operation, and audit status changes. Never accept client-supplied owner IDs, roles, status or storage paths.
- **Upload controls before enabling:** narrow extension allowlist plus server-side file-signature/content validation (not trusting browser MIME); limits on each file, combined request, count, account quota and request frequency; randomized owner-scoped paths; private quarantine; owner and authorized-super-admin reads only; prevent overwrite/arbitrary delete; malware/content-disarm review where justified; safe download headers and no public URLs; retention/deletion process; review uploaded image metadata and strip GPS/EXIF. Keep secrets/service-role keys server-side. Add safe errors and avoid logging file contents, private itinerary text or credentials.
- **Abuse/cost/decisions:** likely threats include spoofed/malicious documents, XSS through text/filename, IDOR, unauthorized status changes, spam, resource exhaustion, private attachment leakage and reviewer misuse. Use authentication and per-account/network submission and upload quotas/rate limits; use provider/bucket limits as a second layer. No paid scanner or storage service is selected or approved. Before backend: decide guest eligibility (dashboard direction implies signed-in, but owner confirmation is needed), exact limits, retention/deletion, assigned reviewer access, and whether docx/pdf scanning is required. India-specific privacy notice, retention, grievance and deletion questions need owner review.
- **Focused checks for this prototype:** verify allowed extensions/8 MB/3-file cap in local selection UX, remove-file control, long filename wrapping, text-only rendering, clear not-sent label, no upload/network/browser-storage path, sample-only metrics/status labels, both themes, keyboard operation and phone/tablet layouts. Remaining risks: client validation is bypassable; no actual persistence, private access or super-admin workflow exists, so do not present the preview as a submitted request.
- **Current guidance to apply before backend work:** [Next.js Server Actions configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions) documents same-origin checks and a default 1 MB request-body limit; do not raise it casually for file uploads. [Supabase Storage access control](https://supabase.com/docs/guides/storage/security/access-control) and [private bucket guidance](https://supabase.com/docs/guides/storage/buckets/fundamentals) require policy-based access for private objects. Follow the current [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) for allowlists, content validation, safe names, authorization and size limits.

**Owner direction, later 2026-11-09:** the dashboard attachment picker is now locked and labeled “Coming soon”; there is no file input or file selection in the current UI. The place/region/itinerary form only prepares an on-screen preview and does not send the details to the super-admin yet. The sample “Recently visited” cards are fictional; the page does not track browsing history. Keep the private upload and suggestion controls inactive until the server, storage, RLS, sign-in policy, quotas and retention rules are reviewed.

## Product decisions

- Public destination browsing does not require an account.
- Saving places or trips requires sign-in; restore the pending action after authentication.
- Instagram username is optional profile information, not a login credential. Public visibility is undecided; default to private and do not include it in public responses.
- Current owner direction for a future first verification flow: use email confirmation links initially; defer phone OTP until expected usage, provider costs, rate limits/CAPTCHA and India-specific requirements are reviewed. This does not select/configure a production SMTP or SMS provider. Supabase's built-in mail service is for testing; production email requires custom SMTP. See [Supabase custom SMTP guidance](https://supabase.com/docs/guides/auth/auth-smtp) and [phone sign-in guidance](https://supabase.com/docs/guides/auth/phone-login).
- Creator submission requires sign-in; unapproved submissions and media remain private.
- Shared trip recipients have read-only access to a limited view; owners can revoke sharing.
- Planned account screens include `/account` for sign-in/login and account creation, `/dashboard` for the signed-in user's private records, and `/admin` for a separately restricted super-admin surface.
- Super-admin access must be granted through a protected owner-controlled process, never through client input or a user-editable profile field. Guests, ordinary users and reviewers are denied `/admin` and its data/actions by default. Verify the role on the server and at the database boundary for every operation; require strong authentication (MFA should be evaluated before release), least privilege, and audit privileged changes without logging secrets or unnecessary personal data.
- A dashboard UI is not an authorization boundary. User dashboard queries must scope records to the verified session owner. Super-admin UI and APIs must not load sensitive data until server-side role verification succeeds; hiding navigation alone is insufficient.

## Implementation requirements

- Use Supabase Auth after owner project setup and review current official Supabase and Next.js guidance.
- Define allowed auth methods, email verification, recovery, callback URLs, session rotation/expiry, sign-out, account deletion and abuse limits before release.
- Use secure HTTPS, HttpOnly/Secure/SameSite cookie settings appropriate to the integration, CSRF protections for state changes, safe redirect allowlists and server-side session verification.
- Never trust a client role or user ID. Derive identity from the validated session and check ownership for each operation.
- Enable least-privilege grants and RLS on each exposed table; test denials directly as guest, owner, another user and reviewer/admin.
- Keep service-role/secret keys on the server only. Use public/anon keys only where official Supabase guidance allows and RLS is correctly enforced.
- Protect login and recovery from brute force with provider controls and low-cost application limits; avoid account enumeration in responses.
- Avoid logging passwords, auth tokens, reset links, private trip content, uploaded media contents, or full share tokens.
- Provide safe generic errors, security headers, dependency updates and production secret management.

## Creator media security

## Dashboard profile edit preview (2026-11-09)

- **Data:** fictional name and reserved example email, optional Instagram handle, and bundled avatar ID. The profile bar explicitly states that changes are preview-only and nothing is saved or shared.
- **Roles/access:** guests and signed-in roles see the same mock profile. Any visitor can edit only their current page's in-memory sample. There is no read or write path to another person's records; reviewer/admin has no special access. Future production access is guest deny, owner read/update own profile, other user deny, reviewer/admin deny by default.
- **Trust boundary/abuse:** name/email/handle are browser input. Length and basic format checks are applied before local state changes; Instagram is optional. Values render through React text nodes, with no HTML injection, network request, redirect or persistence. The reserved email is illustrative only. Instagram is not a credential and its public visibility remains undecided.
- **Controls:** no API, database, storage, cookie, localStorage/sessionStorage, upload or third-party service; no cost or server rate-limit dependency. Production profile updates must use Supabase Auth, session-derived owner identity, server validation, least-privilege grants and RLS on every exposed profile table. Store avatar IDs from a fixed allowlist rather than paths.
- **Focused checks:** invalid/overlong values are rejected; edit/save/cancel is keyboard operable; sample changes remain local and reset on leaving/reloading; text is safely rendered; check both themes and phone/tablet layouts. Remaining risk: all client validation can be bypassed and does not protect real account data; do not connect persistence until server/database controls and owner/other-user/guest/admin denial checks are implemented.

## Creator media security

- Require authenticated ownership; enforce authorization on the server and storage layer.
- Validate file extension, MIME claim and actual file signature; set size/count/duration limits; use randomized non-user-controlled paths.
- Store uploads in a private quarantine area. Validate before approval and publish through an explicit state transition.
- Limit short-lived upload/read access, constrain object keys to the authenticated creator, prevent arbitrary overwrite/delete, and apply per-user quotas/rate limits.
- Remove or avoid exposing GPS/EXIF metadata; check image dimensions and safe processing behavior.
- Require rights/permission confirmation and attribution. Have a report/hide/removal process.
- Identify any scanning/transcoding vendor and cost before relying on it; a paid media service is not approved.

## Threats to review

Broken access control/IDOR, XSS, CSRF, SQL/command injection, open redirects, SSRF, session theft, brute force, enumeration, spam, scraping, resource exhaustion, malicious uploads, metadata leakage, share-link leakage and insider/reviewer misuse.

## Access matrix baseline

| Resource | Guest | Owner | Other user | Reviewer/admin |
|---|---|---|---|---|
| Approved public guide | Read public fields | Same | Same | Read; moderation tools are separately authorized |
| Private trip/draft | Deny | Read/write own | Deny | Deny by default; any exceptional access must be justified and audited |
| Shared trip | Limited read only with active share permission | Manage and revoke | Limited read only if share rule permits | No implicit access |
| Unapproved contribution/media | Deny | Read/edit own within allowed state | Deny | Read/review with assigned role |
| Instagram username | Deny unless owner explicitly makes it public later | Read/update own | Deny by default | Only if needed for review/admin task |

Refine this matrix for each feature, operation and table; do not use it as a substitute for policies.

## Owner review / legal questions

Review India-specific privacy/legal duties, notice and consent language, account/data deletion, retention, grievance/contact route, cross-border processing, children/minor handling, creator rights/licensing and breach response with qualified owner counsel before launch. This document does not assert legal compliance.
