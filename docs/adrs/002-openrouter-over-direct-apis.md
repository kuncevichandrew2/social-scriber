# ADR-002: OpenRouter over Direct API Keys

## Status
Accepted

## Context
The application needs LLM completions for style analysis, scoring, and post generation. We could call provider APIs directly (Anthropic, OpenAI) or use a routing layer.

## Decision
Use OpenRouter as the LLM gateway.

## Consequences
- **Pro**: Single billing account, simplified cost tracking
- **Pro**: Easy model switching without code changes
- **Pro**: Automatic fallback routing if a model is unavailable
- **Pro**: Access to multiple providers through one API
- **Con**: Additional latency (small, ~10-50ms)
- **Con**: Dependency on a third-party routing service
