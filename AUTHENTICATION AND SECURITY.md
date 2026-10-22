# Authentication and Security

**Status:** Authentication and user-owned persistence are not implemented. Supabase Auth is the selected direction for future accounts. This document is a security plan, not a claim of certification or compliance.

## UI-first prototype boundary

The owner approved completing visual prototypes before backend integration. Prototypes for sign-in, personal dashboards, shared trips, and super-admin operations may use fictional fixed data and local-only interactions. They must visibly say when a gate/action is illustrative. A UI mock, disabled control, demo toggle, or hidden navigation item is not authentication or authorization. Do not show real personal/admin data or enable persistence/admin mutations until the server and database access controls below are implemented and reviewed.

The `/account` prototype must warn users not to enter real credentials. Its controls must not POST form fields, call an auth provider, persist credentials, or log them. The optional Instagram username is profile information only, never a login credential; treat visibility as private until the owner decides otherwise. The mock recovery flow sends no email. No production auth method, password policy, confirmation policy, or callback behavior is implied by the visual form.

The current `/account` prototype uses a local non-submitting control flow: native browser validation runs without application code reading credential values; valid fields are cleared and a notice says nothing was sent or saved. Recovery only displays a notice. This is not an authentication mechanism and must not be presented as one.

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
