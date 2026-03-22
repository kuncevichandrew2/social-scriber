# SocialScribe — Root CLAUDE.md

## Project Overview
SocialScribe is an AI-powered web app that analyses a creator's social media voice and generates platform-specific posts in their style. See `VISION.md` for the full product spec.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), Tailwind, shadcn/ui
- **Backend**: FastAPI (Python 3.12), SQLAlchemy, Alembic
- **AI Pipeline**: LangGraph, LangSmith, OpenRouter, Qdrant
- **Auth**: NextAuth.js (LinkedIn, X, Telegram OAuth)
- **Infra**: Docker Compose (local), fly.io (prod)
- **Monorepo**: Turborepo with npm workspaces

## Project Structure
```
apps/web/        → Next.js frontend
apps/api/        → FastAPI backend
packages/ai/     → LangGraph graphs + prompts
packages/shared/ → Shared TypeScript types
packages/mcp-servers/{linkedin,twitter,telegram}/ → MCP servers
docs/            → Architecture, ADRs, issues
```

## Conventions
- **Commits**: imperative mood, concise subject, body explains "why"
- **Python**: ruff for linting, mypy for types, pytest for tests
- **TypeScript**: ESLint + Prettier, strict mode
- **Branches**: `feature/<name>`, `fix/<name>`, `chore/<name>`
- **API**: RESTful, snake_case for Python, camelCase for TypeScript responses

## Commands
- `make dev` — start all services with hot-reload
- `make test` — run all tests
- `make lint` — lint everything
- `make db-migrate` — run Alembic migrations
- `make docker-up` — start Docker services

## Security Rules
- NEVER store OAuth tokens in plaintext — use Fernet encryption
- NEVER log access tokens or secrets
- ALWAYS validate user input at API boundaries
- ALWAYS use parameterised queries (SQLAlchemy handles this)
