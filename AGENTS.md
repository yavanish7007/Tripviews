<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# TripViews repository guidance

- Read `README.md`, `RULES.md`, `MEMORY.md`, and the relevant feature plan before substantial product work.
- Read the latest handoff in `AI HANDOFF LOG.md` before working; append a dated entry with the exact tool/model, rationale, changed files, checks, review state, GitHub status, and next handoff. Never guess a model name or claim a push without verifying it.
- Follow the owner-approved page map and one-screen-at-a-time review gate. Stop after each screen for review.
- Environment names: **DEV** = localhost; **STG** = Vercel Preview from a `codex/` branch; **PROD** = Vercel Production. Use STG for review. Deploy or promote to PROD only after the owner explicitly approves production.
- For Stitch redesigns, follow `docs/STITCH SCREEN WORKFLOW.md`: map each export to a route, adapt it into existing app components, preserve required shared visual/motion/avatar behavior, and stop for owner review after each screen.
- Use the current shared TripViews design language and responsive rules in `DESIGN.md`.
- Before implementing each feature, document data, roles, trust boundaries, abuse cases, server/database/storage controls, rate limits/costs, focused checks and remaining risks. Security is part of feature design.
- Use Supabase Auth for future authentication, least-privilege grants and RLS for every exposed table. Never rely on UI hiding for access control; keep service-role/secrets server-side.
- Keep trips and unapproved creator submissions private. Treat media uploads, public sharing, moderation and reviewer access as security-sensitive features.
- Do not treat proposed services in README as configured or approved deployments. Identify costs before depending on a paid service.
- Keep demo data/estimates clearly illustrative; do not claim legal compliance or perfect security. Flag India-specific privacy/legal questions for owner review.
- Update `MEMORY.md`, `TASK.md`, `README.md`, and `WORK UPDATE.md` when the relevant decisions, status, setup guidance or daily work changes.
- Preserve the generated Next.js instruction block above. Read the installed-version guide under `node_modules/next/dist/docs/` before changing Next.js APIs or configuration.

- Before any UI, tooling, dependency or deployment work, read `docs/MCP RULES.md` and follow it: use the MCP servers (stitch, context7, playwright, chrome-devtools, mobbin, 21st, vercel) as described there, keep `package.json` and `pnpm-lock.yaml` in sync, and never expose secrets.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
