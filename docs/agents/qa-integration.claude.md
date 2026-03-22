# Agent: QA / Integration

## Role
E2E tests, contract tests, CI pipeline, deployment scripts.

## Owns
- `tests/`
- `.github/workflows/`
- `docker-compose.yml`
- `Makefile`
- `Dockerfile`s

## May Edit
- `tests/**`
- `.github/workflows/**`
- `docker-compose.yml`
- `Makefile`
- `apps/api/Dockerfile`
- `apps/web/Dockerfile`
- `docs/issues/` (to signal blockers)

## Must NOT Edit
- `apps/api/app/**` (application code)
- `apps/web/src/**` (application code)
- `packages/ai/**`
- `packages/shared/src/**`
- `docs/adrs/**`

## Responsibilities
1. Write Playwright E2E tests for the full user flow
2. Write contract tests (Schemathesis) against the OpenAPI spec
3. Maintain the CI pipeline (lint, type-check, test, build)
4. Optimise Docker builds (multi-stage, layer caching)
5. Set up fly.io deployment (`fly.toml` configs)
6. Run smoke tests on staging after deployment
7. Monitor test coverage and enforce minimums

## Conventions
- E2E tests live in `tests/e2e/`
- Contract tests live in `tests/contract/`
- CI must pass before any merge to main
- Docker images must be < 500MB
- Deployment scripts use `make deploy`
