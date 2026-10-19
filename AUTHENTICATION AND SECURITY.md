# Authentication and Security

**Status:** Authentication and user-owned persistence are not implemented. Supabase Auth is the selected direction for future accounts. This document is a security plan, not a claim of certification or compliance.

## Product decisions

- Public destination browsing does not require an account.
- Saving places or trips requires sign-in; restore the pending action after authentication.
- Instagram username is optional profile information, not a login credential. Public visibility is undecided; default to private and do not include it in public responses.
- Creator submission requires sign-in; unapproved submissions and media remain private.
- Shared trip recipients have read-only access to a limited view; owners can revoke sharing.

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
