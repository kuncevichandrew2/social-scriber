# ADR-005: SSE over WebSocket for Generation Streaming

## Status
Accepted

## Context
The post generation feature streams LLM tokens to the frontend in real-time. We need a mechanism for server-to-client streaming.

## Decision
Use Server-Sent Events (SSE) instead of WebSocket.

## Consequences
- **Pro**: Simpler implementation — standard HTTP, no upgrade handshake
- **Pro**: Built-in browser reconnection support
- **Pro**: Sufficient for unidirectional token streaming
- **Pro**: Works naturally with FastAPI's `StreamingResponse` / `sse-starlette`
- **Con**: Unidirectional only (refinement requests use separate POST endpoint)
- **Con**: Some corporate proxies may buffer SSE connections
