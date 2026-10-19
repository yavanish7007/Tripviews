# TripViews Integrations

**Status:** No external product integration is connected. README technology entries are proposed directions unless noted below.

| Integration | Current status | Future purpose / constraints |
|---|---|---|
| Next.js / React / TypeScript | Implemented locally | Current web framework and UI runtime. Follow installed package docs. |
| pnpm / GitHub | Used for local dependency management/source control | Keep lockfile; never commit credentials or private content. |
| Supabase Auth/PostgreSQL | Proposed; not configured | Accounts, trips, submissions and relational data; requires owner project setup, approved shapes, RLS and security review. |
| Cloudflare Workers | Proposed hosting direction; not validated | Confirm compatibility with this Next.js version, runtime, image optimization and headers before choosing. |
| Cloudflare R2 | Proposed object storage; not configured | Private creator media; require scoped upload/read permissions and moderation. |
| External map apps | Proposed via safe outbound directions links | No embedded map or map API currently used; avoid user-controlled redirect/fetch URLs. |
| Email provider | Not selected | May be needed for verification/recovery; compare cost, privacy and abuse protections before selection. |
| Analytics/error monitoring | None connected | Decide only after data minimization, consent/privacy and costs are understood. |
| Image scanning/transcoding | None connected | Set allowed size/type and safe processing approach; identify any paid service before use. |
| MCP | None configured | Not required by current product; see `MCP CONNECTION.md`. |

## Integration approval checklist

Before adding a provider, document the product need, data shared, auth scopes, trust boundary, abuse cases, fallback, region/retention, costs, official security guidance and owner approval. Use server-only credentials. Confirm that a free tier is sufficient without relying on an unannounced paid upgrade.

## Owner decisions

Hosting, object storage, email, maps/geocoding, analytics/error reporting and any paid provider are undecided. Supabase is the chosen auth/database direction, but account creation and setup are deferred until data-backed work is ready.
