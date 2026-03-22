# ADR-001: LangGraph over Simple Chain

## Status
Accepted

## Context
The AI pipeline needs to handle:
- A multi-step ingestion process (embed → cluster → score → select → summarise)
- A generation flow with conditional branching (URL vs plain notes)
- A refinement loop (user feedback → re-generate)

## Decision
Use LangGraph for orchestrating AI workflows instead of simple LangChain chains.

## Consequences
- **Pro**: Native support for cycles (refinement loop), conditional edges (URL detection), and state management
- **Pro**: Built-in LangSmith tracing integration
- **Pro**: Typed state schemas improve reliability
- **Con**: Higher learning curve than simple chains
- **Con**: More boilerplate for simple linear flows
