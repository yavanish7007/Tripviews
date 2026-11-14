# Super Admin dashboard visual reference

**Received:** 2026-11-14  
**Source:** Owner-provided image `codex-clipboard-839882d0-1691-4ad2-840c-cf2333c7aa78.png`.  
**Saved asset:** [`super-admin-dashboard.png`](super-admin-dashboard.png).  
**State:** Reference is saved in the repository. No screen or code has been created from it yet.

## What the reference shows

- A desktop-first dashboard presented as one large, rounded workspace over a dark, atmospheric background.
- A slim vertical icon rail on the left, with a clearly highlighted current section and compact secondary icons below it.
- A wide central content area and a narrower right-hand column for profile/quick actions and recent activity.
- A compact page heading and a top row of summary metric tiles.
- A primary statistics panel with a line chart and a time/filter control.
- Smaller goal/savings widgets beneath the main chart, with transaction/activity cards in the right column.
- Soft translucent panels, fine borders, warm light accents and restrained shadows. Information is grouped into widgets rather than one long page.

## TripViews adaptation notes

- Keep the established TripViews typography, labels and brand marks. Adapt the reference's warm, layered atmosphere without copying its banking content or adding generic financial UI.
- Dark mode uses the agreed near-black/charcoal palette across the page and inner widgets; avoid green-tinted large surfaces. Light mode uses the established sage/cream palette.
- Map the reference's summary and chart widgets to aggregate TripViews operations, such as registered accounts, a yet-to-be-defined active-account count, published places, pending suggestions and review workload. All numbers in the first UI prototype must be explicitly sample data.
- Use the left icon rail for primary Super Admin sections. Preserve the owner's previously requested right-side capsule/icon dock as a secondary quick-navigation or contextual dock; its exact purpose and position relative to the reference layout still need owner confirmation during screen-scope review. Labels must be available through hover, keyboard focus and touch.
- The dashboard is primarily used on desktop/laptop, but its columns and dock controls must reflow cleanly on tablet and phone.
- The owner wants to customize the dashboard's visual layout/widgets. This is a presentation preference and must not grant or change permissions.
- Use forms for adding destinations/guides through approved structured templates. The reference does not imply arbitrary generation of new routes, page layouts or app behavior.

## Not specified by this reference

- Actual statistics definitions, data sources or time windows (especially what “active account” means).
- Exact admin sections, labels, chart time ranges or chart types.
- Whether the requested right-side capsule is a second navigation system or a contextual action dock.
- Which reviewers, if any, appear in activity widgets; private personal data must not be exposed in aggregate cards.
- Dashboard preference persistence, owner account provisioning/MFA, audit retention or any live service configuration.

These are open until the owner reviews the proposed `/admin` screen scope. This visual reference alone does not approve production data, admin capabilities or backend behavior.
