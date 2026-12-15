# MCP tools and build rules

Use the right tool without being asked. Skip a tool if it adds nothing.

| Need | Use |
|---|---|
| Design source, screens, design system | **stitch** |
| Current docs for non-Next.js libraries | **context7** |
| Run the app, click, scroll, screenshot, read console | **playwright** |
| Performance trace, Lighthouse, network and CSS checks | **chrome-devtools** |
| Real app UI patterns (reference only) | **mobbin** |
| Ready-made React components | **21st** |
| Deployment status and build logs | **vercel** |

## Tool rules

- **stitch**: project "TripViews 3D UI Redesign" (ID 13693598182496943540).
  Read the screen with get_screen and the export folder
  `stitch_tripviews_3d_ui_redesign` before UI work, following
  `docs/STITCH SCREEN WORKFLOW.md`. Stitch and `DESIGN.md` stay the source
  of truth for layout, copy, colors and fonts. Use generate_screen_from_text
  or edit_screens only when the owner asks for a new or changed design.
- **context7**: before using gsap (ScrollTrigger), lenis, motion, three,
  @react-three/fiber, @react-three/drei or any other library whose API may
  have changed, call resolve_library_id, then query_docs, and match the
  versions in package.json. For Next.js itself, use the installed docs in
  `node_modules/next/dist/docs/`, not context7.
- **playwright**: after UI changes, run the app and screenshot at 1920x1080
  and 1440x900, scroll the full page, check the console, and compare with
  the Stitch screenshot. Fix differences before reporting done. Check
  390px mobile when the change affects responsive layout.
- **chrome-devtools**: after adding motion, 3D or heavy images, run a
  performance trace while scrolling and report slow frames or layout
  shift. Run Lighthouse before a PROD request when asked.
- **mobbin**: reference only. Summarize the patterns found. Never replace
  the Stitch layout with a Mobbin layout unless the owner says so.
- **21st**: search only when asked for a component, or when it is clearly
  better than building from scratch. Show options first, then adapt the
  chosen one to the TripViews design language (colors, Playfair Display and
  Raleway, radii, motion tokens). Do not install anything that changes
  layout, copy or images.
- **vercel**: read-only use for deployment status and logs. Do not change
  environment variables, domains or project settings.

## Build and deploy checks

- Use pnpm only. After any dependency change, run `pnpm install` and commit
  `package.json` and `pnpm-lock.yaml` together. They must always match,
  because Vercel installs with a frozen lockfile and the build fails
  otherwise (this already broke a PROD deploy: next 16.4.1 vs 16.5.0).
- After merging or pulling main, check for conflict markers (`<<<<<<<`) and
  a mismatched lockfile before pushing.
- Run `pnpm build` successfully before saying a change is ready for STG.
- After a push, check the Vercel deployment status and report the result.

## Motion and 3D rules

- Build desktop first at full viewport width. No narrow fixed-width page
  wrappers. Backgrounds run edge to edge.
- Animate only transform and opacity. Respect prefers-reduced-motion.
- Motion tokens: card lift 280ms cubic-bezier(0.2, 0, 0, 1); section
  reveal 420ms cubic-bezier(0.16, 1, 0.3, 1).
- Keep text contrast at least 4.5:1 over imagery, with dark scrims.
- When adding motion, do not change layout, copy, colors or fonts.

## Secrets and tool configuration

- Never print, log, commit or paste API keys, tokens or `.env` contents,
  including Stitch, 21st, Mobbin and Vercel credentials.
- Never put keys in `.vscode/mcp.json` or any committed file. Use user-level
  config or environment variables.
- If a secret is found in the repo, stop and tell the owner.
- Do not change MCP server configs, auth or account settings unless asked.

## If a tool fails

- Say which tool failed, continue with a fallback, and do not guess the result.