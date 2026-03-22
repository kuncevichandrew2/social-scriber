# ADR-004: Monorepo Structure

## Status
Accepted

## Context
The project has multiple packages: Next.js frontend, FastAPI backend, AI pipeline, MCP servers, and shared types. These could live in separate repos or a monorepo.

## Decision
Use a Turborepo monorepo with npm workspaces.

## Consequences
- **Pro**: Shared TypeScript types between frontend and MCP servers
- **Pro**: Atomic PRs across frontend + backend
- **Pro**: Simplified CI — one pipeline tests everything
- **Pro**: Easier local development with `make dev`
- **Con**: Larger repository size
- **Con**: Python packages (api, ai) coexist with Node packages — requires careful tooling
