# TripViews MCP Connection

**Status:** No MCP server is configured or required by the current TripViews prototype.

## Current understanding

MCP (Model Context Protocol) can let an AI client call explicitly configured tools or access exposed resources. It is not needed for the website to render, search static demo content, calculate local illustrative estimates, or serve images. Do not add an MCP connection just because a planning document exists.

## Possible future uses (unapproved)

- Internal content-entry or review assistance.
- Read-only access to selected project documentation.
- Carefully scoped integration with an approved travel/content data source.

No public-facing feature should depend on an MCP connection unless a product need, security model, service owner and fallback are approved.

## Security requirements if considered

- Identify the server, operator, endpoint, transport, data flow, auth method, scopes, retention and cost.
- Use least-privilege credentials and keep secrets server-side; never expose a broad tool token in the browser.
- Treat tool output as untrusted input; validate and encode before storage/rendering.
- Do not provide access to private trips, creator drafts or personal data unless each operation has explicit user consent and server-side authorization.
- Review prompt injection/tool output risks, auditability, revocation, rate limits and provider incident posture.
- Prefer read-only access initially and provide manual fallback.
- Use official current provider documentation and obtain owner approval before configuring external access.

## Pending owner decisions

Whether TripViews needs MCP at all; which system would be connected; what data/scopes are allowed; who operates and pays for it; and whether the proposed free plugin/tool has acceptable security and data handling. No MCP or paid integration is currently approved.
