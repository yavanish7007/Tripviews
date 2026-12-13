# TripViews Design System

**Status:** Visual direction has been approved and is in use; this is a working summary from the current implementation. Exact token values may be refined from `app/globals.css`.

## Visual direction

- **Stitch porting requirements:** sharp obsidian liquid glass for navigation bars, floating controls and hero cards, with crisp borders and subtle specular top highlights. Keep the existing light/dark toggle and saved preference. Apply subtle perspective tilt/depth to major sections based on viewport position using GPU-composited transforms, honoring `prefers-reduced-motion`. On `/dashboard`, make the avatar pedestal sink into its card while scrolling down and rise on reverse scroll; retain the same 13 bundled avatar choices available on `/account`.

- Use the README's AIVenture travel UI screenshot as inspiration for cinematic photography, shape-led hero imagery and a calm glassy interface. Do not copy its logo, composition, or branded assets.
- Keep TripViews branding and sage/forest/teal palette, warm cream surfaces and restrained amber details.
- Support both light and dark themes: start in dark mode on a first visit regardless of device preference, then remember the visitor's explicit toggle choice. Dark mode uses a near-black/charcoal base with restrained cool highlights, readable light text and crisp blurred liquid-glass surfaces across page backgrounds, cards, forms, and controls. Do not use forest-green fills or green-tinted gradients for dark-mode surfaces; reserve teal/green for small brand accents. Apply the black/charcoal treatment to inner components as well as the page background, including shared back-navigation links and their icon buttons. Keep the floating theme control compact (38px) and inset from the viewport edges.
- Theme review gate: whenever a screen, shared surface or production build is changed, smoke-check the saved dark and light themes on every implemented route; confirm the theme control remains reachable, text and controls retain contrast, and the choice survives route navigation/reload. Home must follow the same saved theme behavior as the rest of the app.
- Use liquid-glass panels selectively across page sections, with blur, translucent dark gradients, fine light borders and readable contrast. The owner has preferred blurrier, darker gradients over pale/weak glass.
- User dashboard visual direction: adapt the owner-provided glass analytics reference with an immersive sample profile panel, the owner's supplied avatar artwork and 13-option preview selector, restrained glass widgets, and saved-place shelf. The former Kasar feature-trip panel is replaced with clearly labeled fictional profile fields; never present sample name/email/avatar as verified identity. On desktop, put the optional Instagram edit strip directly below the profile at the same width, beside the planning shortcut; stack naturally on narrower layouts. Keep the avatar head raised above the frame and its base flush with a soft blurred blend. Scroll moves the avatar downward into the frame's lower mask by at most 42px and reverse scroll returns it; it must never spill past the card edge. Local edit controls are a non-persistent preview only. Use responsive 3D depth and scroll-linked section reveals, with reduced-motion fallback. The global navigation profile remains neutral until authentication exists. Maintain equivalent contrast and surface hierarchy in light mode; do not imply production account editing or persistence.
- Keep dashboards Apple-like in their information structure: a small set of distinct, glanceable widgets, clear labels, restrained charts and generous breathing room. Liquid-glass blur and translucent layered surfaces are a core TripViews visual language; reserve them for widgets, controls and floating navigation, and let the page canvas breathe without enclosing every page in a frame. The Super Admin view uses separate floating icon docks with clear hover/focus labels on desktop and visible labels on touch. Add labeled sample metrics, a private place-suggestion preview with itinerary/attachment affordances, and a simple status timeline to the user dashboard. Status controls belong in the separate super-admin dashboard; never make the user screen look like it can approve its own request. On phone/tablet, stack widgets cleanly and keep file choices and status labels readable.
- Destination imagery is prominent. Cards and hero containers use intentional, consistent rounded/organic shapes; hero guide frames keep a consistent height and crop across portrait and landscape sources.
- The Home landing hero is a borderless, transparent stage within the site frame. Keep its headline, search and destination gallery visually connected to the page background; reserve framed surfaces for the cards and controls inside it.
- Use expressive serif italic destination lines alongside clear sans-serif UI text.
- Motion should feel smooth and noticeable but remain controlled and respect reduced motion. Scroll reveals should replay as elements enter the viewport; image breathing and card hover lift are used where appropriate. On the user dashboard, the decorative avatar subtly drifts downward within its frame with scroll progress and returns on reverse scroll.
- Reuse the slow, glossy wave sheen from the My Trips hero across glass cards, forms, navigation-adjacent surfaces and page containers. Keep the sweep subtle enough to preserve text and image clarity, and disable its motion for reduced-motion preferences.
- Hovered cards should lift/pop smoothly without clipping content or making controls hard to reach.

## Shared patterns

- Persistent shared header/navigation, account entry, main content and footer.
- Keep the account entry as a circular profile slot at the end of the navigation capsule, so sign-in and future signed-in avatar states share one consistent control. Until authentication exists, show a neutral profile icon; do not fabricate a user avatar or expose profile data.
- On mobile and touch-first tablet layouts, keep the header in its normal top position initially, then dock only the navigation capsule near the bottom safe area after scrolling. On desktop, preserve the existing top-docked behavior.
- Keep the floating theme control inset from the viewport edges. The touch-screen dock must be fixed to the bottom safe area and keep every navigation label and the profile action readable above page content.
- Center the desktop navigation capsule both in the initial header and docked state, and keep its resting size consistent between both states. During active scrolling, give the capsule a very slight squeeze, then smoothly restore its normal shape shortly after scrolling stops. Release the squeeze immediately while returning near the top. Provide a small shared back-to-top button after scrolling, positioned clear of the bottom navigation on phones/tablets.
- Keep the theme toggle fixed in the viewport so header docking cannot hide it. Put the desktop Sign in link inside the shared nav; style it as a plain inactive item and apply the selected capsule only when its route is active, like Home. In an authenticated state, replace it with the My account profile icon in the same slot. On mobile, the fifth bottom-dock icon leads to Sign in or My account according to auth state. Keep authentication status server-verified when auth is connected; UI state alone is not authorization.
- Reuse navigation and Explore filter capsule styling, search forms, destination cards, glass information capsules, budget form controls, custom glass date/calendar controls, icon-only circular actions and guide gallery frames.
- Navigation is currently a distinct blurred glass capsule per owner direction; the request to connect it to the hero was reverted. Keep the current separate state unless explicitly changed.
- Use consistent selected, hover, focus-visible, disabled and pressed states. Keyboard and touch interaction must work without pointer dragging.
- Do not use browser-native popup menus/date-picker controls where the design requires custom glass styling; preserve keyboard accessibility and platform usability.

## Responsive principles

- Phone first, then tablet and desktop.
- Prevent horizontal overflow; keep controls comfortably touchable and text readable.
- Preserve all navigation options at small widths.
- Stack or reflow content intentionally; do not simply shrink desktop layouts.
- Keep budget calculator fields and result columns legible on narrow screens.
- Use stable aspect/height rules for destination hero media; use `object-fit: cover` rather than stretching.
- Verify on a real phone browser, as a desktop viewport alone does not catch all mobile behavior.
- Avoid input text under 16px on mobile search fields to prevent browser focus zoom.

## Motion and accessibility

- Honor `prefers-reduced-motion`.
- Avoid hydration-dependent random motion/layout. Keep server and client initial output consistent.
- Provide visible keyboard focus and accessible names for search, reset, nav and icon-only controls.
- Decorative SVGs must be hidden from assistive technology; meaningful icons need labels or accompanying text.
- Text over imagery needs sufficient contrast; do not rely on blur alone to improve legibility.

## Image workflow

- Owner-provided local images go in `public/images/` unless a more specific asset path is agreed.
- Current supplied assets include the Home hero and four destination images plus one creator image; verify exact current filenames before mapping new assets.
- Destination gallery currently has eight placeholders per guide; owner has not supplied the destination gallery sets yet.
- Obtain rights/permission before publishing imagery. Strip or avoid disclosing GPS/EXIF in future user media.

## Design decisions pending

- Final typeface choice/licensing and font loading strategy.
- Approved gallery images and creator image mapping.
- Whether Instagram usernames are ever publicly shown.
- Exact contrast/accessibility acceptance checks and whether to introduce a component library (current app uses CSS and React components).
