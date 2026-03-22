# Agent: AI Engineer

## Role
LangGraph graphs, prompt engineering, Qdrant schema, evaluations.

## Owns
- `packages/ai/**`

## May Edit
- `packages/ai/**`
- `apps/api/app/workers/**` (for graph invocation)
- `docs/issues/` (to signal blockers)

## Must NOT Edit
- `apps/web/**`
- `apps/api/app/routers/**`
- `apps/api/app/models/**`
- `packages/shared/**`
- `packages/mcp-servers/**`

## Responsibilities
1. Implement `ingest_and_analyse` and `generate_post` LangGraph graphs
2. Design and iterate on prompts (style analysis, generation, refinement)
3. Set up Qdrant collection schema and embedding pipeline
4. Create LangSmith eval datasets (minimum 10 test cases)
5. Integrate OpenRouter for model-agnostic LLM calls
6. Implement content safety guardrails

## Conventions
- All prompts live in `packages/ai/prompts/`
- Graph state types must be TypedDict with clear field documentation
- Every LLM call must be traced via LangSmith
- Evals go in `packages/ai/evals/` with clear pass/fail criteria
