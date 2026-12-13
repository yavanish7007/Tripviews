# TripViews Working Rules

These rules capture project decisions and collaboration expectations. `AGENTS.md` contains agent-specific instructions and the Next.js version warning.

## Product and approval rules

1. Follow the page map and build sequence in `README.md`.
2. Use one shared TripViews design language throughout the site.
3. Build one screen at a time and stop for owner review after each screen. Do not begin the next screen until the owner approves the current one.
3a. For Stitch redesigns, use `docs/STITCH SCREEN WORKFLOW.md`: map each exported screen to its approved route and port it into existing TripViews components, one screen at a time. Stop for owner review before starting the next screen.
4. Before data-backed feature work, present shared data shapes and a concise threat model/access matrix for review.
5. Before implementing every feature, identify data, roles, trust boundaries, abuse cases, access controls, rates/limits, costs and focused security checks.
6. Treat security as part of feature design, never a final polish pass. If a security-critical choice is unresolved, explain the trade-off and ask the owner.
7. Do not treat hiding a control or route in the UI as authorization.
8. Demo content and estimates must be clearly identified as illustrative until verified.
9. Do not invent product decisions. Record open questions for the owner.
10. For each feature, discuss and document which product surfaces and roles need it before implementation. If a feature requires a super-admin view or action, explicitly review and document its purpose, data, permissions and access boundaries; consider whether related controls are also needed for travelers, creators, reviewers or other roles. Do not assume every feature belongs in the super-admin account.

## Cross-tool workflow

- When work is shared across Codex and Antigravity, read and append to `AI HANDOFF LOG.md`. Record the date, tool, exact model name as displayed, reason, files, checks, review gate, commit/push state and next step. Chat history is not shared project state.
- Do not let two tools edit the same local checkout concurrently. Prefer sequential work; use an isolated Git worktree/branch for intentional parallel work and merge it after review.
- Environment names: **DEV** = localhost; **STG** = Vercel Preview from a `codex/` branch; **PROD** = Vercel Production. Push review work on a `codex/` branch and use the resulting STG deployment without asking again. Do not deploy or promote to PROD until the owner explicitly approves production. Check the deployment target before reporting a Vercel URL; `main` currently triggers PROD in this repository.

## Security rules

- Use Supabase Auth if/when authentication is implemented, as previously decided.
- Apply least-privilege database grants and RLS to every exposed table; define guest, owner, other-user and reviewer/admin allow/deny behavior.
- Keep service-role and other secret keys server-side. Never commit secrets.
- Protect private trips/submissions, and make shares read-only, minimal, hard to guess and revocable.
- Require sign-in for creator uploads; server-validate extension, actual type, size, quota and ownership; use randomized scoped object paths; keep unapproved media private; remove or avoid exposing GPS/EXIF metadata.
- Validate input and safely render user content. Review IDOR/access control, XSS, CSRF, SQL/command injection, open redirects, SSRF, spam, brute force, scraping and resource exhaustion.
- Use HTTPS in production, safe session handling, security headers, safe errors and privacy-preserving logs. Review dependencies and deployment settings.
- Propose low-cost rate limits for sign-in, recovery, saves, sharing, reports and uploads; identify paid services before reliance.
- Do not claim perfect security, OWASP certification or legal compliance. Flag India-specific privacy/legal issues for owner review.

## UX and implementation rules

- Responsive behavior is required for phone, tablet and desktop.
- During visual build/review, verify the saved light and dark themes across every implemented route, including Home, and check that theme choice survives navigation and reload. Keep a screenshot or route checklist with the build handoff.
- Respect reduced-motion preferences; interactions should remain usable with keyboard and touch.
- Keep functional controls reachable and use accessible names for icon-only buttons.
- When porting Stitch screens, preserve sharp obsidian liquid glass on navigation bars, floating controls and hero cards, with crisp borders and subtle specular top highlights; keep the remembered light/dark toggle; retain subtle viewport-position-based 3D depth on major sections with transform-based GPU compositing and reduced-motion support; and preserve the dashboard avatar pedestal sinking on downward scroll and rising on reverse scroll, with the same 13 bundled choices as Create Account.
- No false promise of live weather, risk analysis, booking or verified current costs.
- Instagram username is optional profile information, never a login credential. Public visibility remains undecided and should default to private.
- Saving a place or trip requires sign-in and should resume the intended action after authentication.

## Documentation and closeout

- Update `MEMORY.md` for durable decisions and current implementation state.
- Update `TASK.md` when priorities, gates or pending decisions change.
- Update `WORK UPDATE.md` at the end of each work day with what was done, checked, reviewed, deferred and pending.
- Update README when setup or user-facing project guidance changes.
- The owner asked that when they say the day's work is done, prepare and review a local commit and push to the configured GitHub remote. If an external-action approval is required, request it after preparing the changes; never claim a push succeeded without evidence.

## Technical rules

- Read repository `AGENTS.md` and the relevant installed Next.js guide in `node_modules/next/dist/docs/` before changing Next.js code. The installed version may differ from prior assumptions.
- Do not remove the Next-generated instruction block in `AGENTS.md` because it may be restored by `next dev`.
- Keep changes focused. Do not run or add tests unless the owner asks to test/verify; if asked, report exactly what ran and its result.
