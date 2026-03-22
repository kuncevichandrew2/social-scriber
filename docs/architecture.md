# SocialScribe — Architecture Overview

## System Diagram

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Next.js    │────▶│   FastAPI     │────▶│  LangGraph   │
│   Frontend   │◀────│   Backend     │◀────│  AI Pipeline │
└──────────────┘     └──────┬───────┘     └──────┬───────┘
                            │                     │
                     ┌──────┴───────┐      ┌──────┴───────┐
                     │  PostgreSQL  │      │    Qdrant     │
                     │  (data)      │      │  (vectors)    │
                     └──────────────┘      └──────────────┘
                            │
                     ┌──────┴───────┐
                     │    Redis     │
                     │ (queue/cache)│
                     └──────────────┘
```

## Key Design Decisions

1. **Monorepo (Turborepo)** — Shared types, atomic PRs, unified CI
2. **LangGraph over simple chains** — Refinement loops and branching justify a graph
3. **OpenRouter over direct API keys** — Single billing, model switching, fallback routing
4. **Qdrant over pgvector** — Separate scaling, richer filtering, native HDBSCAN support
5. **SSE over WebSocket** — Simpler, HTTP-native, sufficient for unidirectional streaming

## Data Flow

### Ingestion
1. User connects social account (OAuth)
2. Background worker fetches last 100 posts
3. Posts stored in Postgres, embeddings upserted to Qdrant
4. `ingest_and_analyse` graph runs: cluster → score → select exemplars → summarise

### Generation
1. User submits notes + selects platform
2. `generate_post` graph: parse → retrieve context → build prompt → stream LLM
3. Tokens streamed to frontend via SSE
4. User can refine (loops back to prompt building)

## Security

- OAuth tokens encrypted at rest (Fernet symmetric encryption)
- Rate limiting on `/generate` (Redis sliding window)
- Content safety filter post-generation
- User input treated as untrusted (prompt injection hardening)
