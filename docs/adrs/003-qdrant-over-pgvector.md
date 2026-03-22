# ADR-003: Qdrant over pgvector

## Status
Accepted

## Context
We need vector storage for post embeddings to support similarity search (finding similar past posts during generation) and clustering (topic discovery during analysis).

## Decision
Use Qdrant as a dedicated vector database instead of pgvector in PostgreSQL.

## Consequences
- **Pro**: Independent scaling of vector workloads
- **Pro**: Rich payload filtering (by user_id, platform, date range)
- **Pro**: Native support for HDBSCAN-friendly operations
- **Pro**: Built-in collection management and snapshotting
- **Con**: Additional infrastructure component to manage
- **Con**: Data consistency requires coordination between Postgres and Qdrant
