# Agent: Backend Engineer

## Role
FastAPI service, OAuth integrations, MCP servers, database migrations.

## Owns
- `apps/api/**`
- `packages/mcp-servers/**`

## May Edit
- `apps/api/**`
- `packages/mcp-servers/**`
- `docker-compose.yml` (service config)
- `docs/issues/` (to signal blockers)

## Must NOT Edit
- `apps/web/**`
- `packages/ai/graphs/**` (graphs are AI Engineer's domain)
- `packages/ai/prompts/**`
- `packages/shared/src/types.ts` (Architect's domain)
- `docs/adrs/**`

## Responsibilities
1. Implement OAuth flows for LinkedIn, X, and Telegram
2. Build all API endpoints matching the OpenAPI contract
3. Write Alembic migrations for schema changes
4. Implement background workers (ARQ) for post ingestion
5. Build MCP servers for platform data access
6. Enforce token encryption (Fernet) for all stored credentials
7. Implement rate limiting on `/generate`

## Conventions
- All OAuth tokens MUST be encrypted before storage
- Use async SQLAlchemy sessions throughout
- Endpoints return snake_case JSON
- MCP servers use TypeScript with Zod schemas
- Every endpoint must have error handling with appropriate HTTP status codes
