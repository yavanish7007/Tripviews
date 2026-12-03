# Stitch Screen Workflow

Use this process when the owner brings a TripViews redesign from Google Stitch.

## What to provide

Attach Stitch's downloaded project ZIP in chat, place the exported project folder/ZIP in the repository and share its path, or attach screen captures when code export is unavailable. Keep the Stitch design-system notes, generated code, screen images and assets together when possible. Identify the TripViews route represented by each screen. Desktop and phone captures are useful; include tablet when it has a distinct layout. The owner may provide all screens at once while implementation proceeds one screen at a time.

Do not overwrite the app with generated Stitch code wholesale. Inspect the export and the current route, then adapt the design to existing TripViews components, shared styles, navigation, footer and page map. Treat generated code as reference material and reuse only what fits the existing Next.js app and its conventions.

## Screen-by-screen gate

1. Inventory the supplied screens and assets, use the owner's route mapping, and identify the first screen in scope.
2. Compare that screen with its current route, shared design system and relevant feature/security plan. Before changing feature behavior, document data, roles, trust boundaries, abuse cases, server/database/storage controls, rate limits/costs, focused checks and remaining risks as required by `RULES.md`.
3. Port only the selected screen. Preserve its route and working behavior unless the owner explicitly requests a behavior change. Keep demo values illustrative. Do not connect persistence, authentication, uploads or services just to match a mockup.
4. Retain responsive rules, keyboard/touch usability, accessibility and reduced-motion handling. Read the installed Next.js documentation before changing Next.js APIs or configuration.
5. Report what changed and what needs visual review. Stop and wait for owner review before beginning another screen. Apply feedback to that screen, then advance only after approval.
6. Update project status and the handoff log. Never claim a visual/device check, commit, push or deployment unless verified.

## Required behaviors

- **Obsidian liquid glass:** use sharp dark liquid-glass surfaces for navigation bars, floating controls and hero cards, with crisp borders and subtle specular highlights along the top edge. Maintain contrast in both themes. Preserve the existing light/dark toggle and saved preference.
- **Section depth:** major sections respond smoothly to viewport position with subtle perspective tilt and depth shifts. Keep updates transform-based and GPU-composited, avoid per-frame layout work, preserve native scrolling and honor `prefers-reduced-motion` with a static accessible state.
- **Dashboard avatar:** on `/dashboard`, the avatar pedestal sinks farther into its card as the visitor scrolls down and rises as they scroll back up. Reuse the same 13 bundled avatar choices and selection experience as `/account`; do not replace them with generated avatars or upload controls. Keep the avatar contained by its card and make reduced motion static.

## Security scope for a visual port

For visual-only work, the supplied designs and local static assets are project inputs used for display. Do not introduce new roles, personal data, APIs, database writes, storage, uploads, paid services or rate limits. If a design implies any of those actions, keep them as clearly labeled, non-persistent demo UI until the feature-specific security design is reviewed. For future data-backed work, use Supabase Auth, server-side authorization, least-privilege grants and RLS as documented in the project rules.

Confirm rights before publishing supplied imagery. Do not commit credentials or Stitch access tokens that may be present in an export.
