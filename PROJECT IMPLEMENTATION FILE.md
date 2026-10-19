# TripViews Project Implementation Plan

This file describes how to implement the approved product in reviewable stages. It is a plan, not a claim that all services or features exist.

## Stage 0 — Working prototype (current)

- Next.js App Router with TypeScript and authored CSS.
- Shared shell, responsive Home, Explore and destination guide UI.
- Static destination demo content, local image assets, client-side search/filter and illustrative calculator.
- No persistence, authentication, API, uploads, share links or production deployment.

## Stage 1 — Product foundations

1. Reconcile current Destination guide approval status.
2. Present and obtain approval for shared domain data shapes.
3. Agree on the feature threat-model template and access matrix.
4. Confirm environment/setup and hosting compatibility through a small technical prototype before relying on Cloudflare deployment.
5. Do not build the next screen until its prior page review gate is clear.

## Stage 2 — Complete public browse experience

- Build Place detail after Destination guide approval, then stop for review.
- Add destination/place content only from owner-provided or properly licensed sources.
- Preserve responsive layout, accessible interactions, shared style and safe text rendering.

## Stage 3 — Data and identity

- Owner creates Supabase account/project when requested.
- Confirm region, authentication providers, recovery flow, redirect URLs, keys and environment strategy.
- Approve data shapes and per-table RLS/access matrix before migrations.
- Implement Supabase Auth with server-side session validation and least privilege.
- Add private trips and saves only after direct authorization checks are ready.

## Stage 4 — Trip planning and sharing

- Build My Trips and Trip builder one screen at a time.
- Enforce owner-only access in server and RLS.
- Design share capability with limited read-only data, expiry/revocation and abuse limits before exposing links.

## Stage 5 — Creator contribution and review

- Build contribution form and status page.
- Implement private media intake and review queue only after storage threat model, quota, validation, moderation, rights and EXIF controls are approved.
- Publish only approved, minimal content.

## Stage 6 — Launch readiness

- Verify deployment adapter, secrets, HTTPS, headers, rate limits, dependency versions, backups and monitoring choices.
- Verify content, budget estimates and image rights.
- Complete focused feature security checks, accessibility/mobile review and owner legal/privacy review.
- Deploy only after the owner confirms the environment and launch action.

## Implementation constraints

- One page at a time; owner review after each page.
- Use explicit user approval for unresolved security-critical choices.
- Avoid paid services unless the owner approves after costs are stated.
- Do not call demo prices, copy or data verified.
- Update TASK, MEMORY, README and WORK UPDATE when the corresponding information changes.
