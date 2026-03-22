# SocialScribe — MVP Build Plan

## 0. Product Vision (one paragraph)

SocialScribe lets a creator connect their social media accounts (LinkedIn, Twitter/X, Telegram), auto-ingests their historical posts, analyses their unique voice and style, and then — given rough notes or an article summary — drafts a publish-ready post in **their** voice for any of those platforms. The MVP is a single-user web app with a clear four-step wizard: Connect → Analyse → Style Profile → Generate.

---

## 1. Skills, Tools & MCPs

### 1.1 Prioritised Skills (Claude Code)

| Priority | Skill / Reference | What it covers for this project |
|----------|-------------------|-------------------------------|
| 1 | **`frontend-design`** | Polished React UI for the wizard, dashboard, post editor |
| 2 | **`mcp-builder`** | Custom MCP servers for LinkedIn, X, and Telegram data ingestion |
| 3 | **`skill-creator`** | Creating reusable Claude Code skills for style analysis, post generation prompts |
| 4 | **`product-self-knowledge`** | Correct use of Claude API / SDK for the inner LLM calls if bridging through Anthropic |

### 1.2 External Stack (User-specified)

| Layer | Technology | Role |
|-------|-----------|------|
| Orchestration | **LangGraph** | Multi-step agent graph: ingest → embed → analyse → generate |
| Observability | **LangSmith** | Tracing, eval datasets, prompt versioning |
| LLM Router | **OpenRouter** | Model-agnostic completions (GPT-4o, Claude, Mistral, etc.) |
| Vector DB | **Qdrant** | Post embeddings, similarity search for style exemplars |
| Auth / OAuth | **NextAuth.js** (or Clerk) | Social OAuth flows (LinkedIn, X) + session management |
| Backend | **FastAPI** (Python) | REST + WebSocket API; hosts LangGraph agents |
| Frontend | **Next.js 14 (App Router)** | React Server Components, server actions, Tailwind |
| Infra | **Docker Compose → fly.io / Railway** | Single-command local dev, one-click cloud deploy |

### 1.3 MCP Servers to Build

Each social platform needs an MCP server that Claude Code agents (and LangGraph nodes) can call:

1. **`mcp-linkedin`** — OAuth 2.0 → fetch user profile + posts via LinkedIn Marketing API
2. **`mcp-twitter`** — OAuth 2.0 → fetch user tweets via X API v2
3. **`mcp-telegram`** — Bot Token / Telethon → fetch channel/group messages authored by user

These MCPs follow the `mcp-builder` skill patterns (TypeScript, Streamable HTTP transport, Zod schemas) and are consumed both by Claude Code during development and by LangGraph at runtime.

---

## 2. Sub-Agents (Claude Code Teams)

Each agent has a dedicated `CLAUDE.md` with its scope, conventions, and forbidden actions. They collaborate via shared file tree and PR reviews.

### Agent Roster

| # | Agent Role | Owns | Key Outputs |
|---|-----------|------|-------------|
| 1 | **Architect** | System design, API contracts, data models, ADRs | `docs/architecture.md`, OpenAPI spec, DB schema, sequence diagrams |
| 2 | **AI Engineer** | LangGraph graphs, prompt engineering, Qdrant schema, evals | `ai/` directory: graphs, prompts, eval datasets |
| 3 | **Backend Engineer** | FastAPI service, OAuth integrations, MCP servers, migrations | `api/` directory, `mcp-servers/`, Alembic migrations |
| 4 | **Frontend Engineer** | Next.js app, UI components, API hooks, real-time streaming | `web/` directory |
| 5 | **QA / Integration** | E2E tests, contract tests, CI pipeline, deployment scripts | `tests/`, `.github/workflows/`, `docker-compose.yml` |

### Why this split (not 6, not 3)

- **Designer is folded into Frontend Engineer** — the `frontend-design` skill plus a strong design system prompt replaces a separate design agent. The Frontend agent's `CLAUDE.md` includes the full aesthetic guide.
- **DevOps is folded into QA / Integration** — for an MVP, deployment config and CI are small enough to live with the agent that also owns E2E tests.
- **No separate "Product Manager"** — the Architect agent owns the spec and prioritisation at MVP stage.

### Collaboration Protocol

```
Architect ──defines contracts──▶ all other agents
AI Engineer ──provides `/generate` endpoint spec──▶ Backend Engineer
Backend Engineer ──provides API client + types──▶ Frontend Engineer
QA / Integration ──writes tests against contracts──▶ catches drift
```

Each agent's `CLAUDE.md` specifies:
- Files it MAY edit (allowlist)
- Files it MUST NOT edit (other agents' domains)
- Shared conventions (naming, error handling, commit style)
- How to signal a blocker to another agent (create an issue file in `docs/issues/`)

---

## 3. Build Plan — LLM Prompt (for orchestrating the full build)

Below is a self-contained prompt you paste into your Claude Code Teams orchestrator (or run manually phase by phase). It includes the user flow, deployment plan, and acceptance criteria.

---

```markdown
# MASTER BUILD PROMPT — SocialScribe MVP

You are coordinating the build of SocialScribe, a web application that aggregates
a user's social media posts, analyses their writing style, and generates new posts
in their voice. The tech stack is:

- Frontend: Next.js 14 (App Router), Tailwind, shadcn/ui
- Backend: FastAPI (Python 3.12)
- AI Pipeline: LangGraph + LangSmith + OpenRouter + Qdrant
- Auth: NextAuth.js (LinkedIn OAuth, X OAuth 2.0 PKCE, Telegram Login Widget)
- Infra: Docker Compose (local), fly.io (production)

## USER FLOW (the source of truth for every feature)

### Step 1 — Connect Accounts
- User lands on `/onboarding`.
- Three cards: LinkedIn, X (Twitter), Telegram.
- Each card triggers an OAuth/auth flow.
  - LinkedIn: OAuth 2.0 authorization code → access token → stored encrypted in DB.
  - X: OAuth 2.0 PKCE → access token + refresh token → stored encrypted.
  - Telegram: Telegram Login Widget → bot verifies `hash` → user ID stored.
- Minimum 1 account required to proceed.
- After connecting, a background job (Celery / ARQ) fetches the last 100 posts
  per platform and stores raw content in Postgres + embeddings in Qdrant.

### Step 2 — Data Visualisation ("Your Voice Map")
- Route: `/dashboard/voice-map`
- The AI pipeline runs a "style fingerprint" analysis:
  1. Cluster posts by topic (Qdrant cosine similarity).
  2. Score each post on dimensions: formality, humour, storytelling,
     data-density, CTA-strength (1-10 scale via LLM judge).
  3. Extract top recurring phrases and sentence patterns.
- UI renders:
  - A radar chart of the 5 style dimensions (average scores).
  - A topic cluster bubble chart (sized by post count).
  - A "signature phrases" word cloud.
  - Timeline heatmap showing posting frequency.
- Design direction: editorial / magazine aesthetic. Dark background,
  accent colour derived from the user's most-used platform.
  Use the `frontend-design` skill principles: bold typography (Playfair Display
  headings + DM Sans body), asymmetric layout, subtle motion on scroll.

### Step 3 — Style Profile & Exemplars
- Route: `/dashboard/style-profile`
- The AI pipeline selects 1-3 "signature posts" — the ones that best represent
  the user's voice (highest cosine similarity to the cluster centroid of their
  largest topic cluster, weighted by engagement score if available).
- UI shows each exemplar as a large quote card with platform icon, date,
  and engagement stats.
- User can pin/unpin exemplars. Pinned exemplars become few-shot examples
  in the generation prompt.
- A concise "Style Summary" paragraph is generated (e.g. "You write with dry
  humour, favour short punchy sentences, often open with a provocative question,
  and close with a single-line CTA.").

### Step 4 — Generate a Post
- Route: `/dashboard/generate`
- Left panel: a rich text "Notes" editor (Tiptap).
  User pastes rough notes, bullet points, or an article URL.
- If an article URL is pasted, the backend fetches and summarises it
  (LangGraph node: `fetch_and_summarise`).
- User selects target platform (LinkedIn / X / Telegram).
  Platform selection adjusts constraints: character limits, hashtag norms,
  formatting rules (LinkedIn supports bold/italic; X does not).
- "Generate" button triggers a streaming SSE response:
  1. LangGraph `generate_post` graph runs:
     a. Retrieves style summary + pinned exemplars from DB.
     b. Retrieves top-3 similar past posts from Qdrant (semantic match to notes).
     c. Constructs a prompt: system (style guide) + few-shot (exemplars) + user (notes + platform constraints).
     d. Calls OpenRouter (model configurable, default: claude-sonnet-4-20250514).
     e. Streams tokens back via SSE.
  2. Frontend renders streaming text in a "Post Preview" card
     styled to look like the target platform.
- User can iterate: "Make it shorter", "More formal", "Add a hook".
  Each refinement appends to the LangGraph thread (stateful conversation).
- "Copy" button copies final text to clipboard.
  (V2: direct publish via platform APIs.)

## DATA MODEL (Postgres, managed by Alembic)

```
users
  id            UUID PK
  email         TEXT UNIQUE
  created_at    TIMESTAMPTZ

connected_accounts
  id            UUID PK
  user_id       FK → users
  platform      ENUM('linkedin', 'twitter', 'telegram')
  access_token  TEXT (encrypted)
  refresh_token TEXT (encrypted, nullable)
  platform_uid  TEXT
  connected_at  TIMESTAMPTZ

posts
  id            UUID PK
  user_id       FK → users
  platform      ENUM
  platform_post_id  TEXT
  content       TEXT
  posted_at     TIMESTAMPTZ
  engagement    JSONB (likes, shares, comments — nullable)
  qdrant_point_id  UUID

style_profiles
  id            UUID PK
  user_id       FK → users (UNIQUE)
  summary       TEXT
  dimensions    JSONB  {formality: 7, humour: 4, ...}
  exemplar_ids  UUID[]  (FK → posts)
  updated_at    TIMESTAMPTZ

generation_sessions
  id            UUID PK
  user_id       FK → users
  notes         TEXT
  target_platform ENUM
  thread_id     TEXT (LangGraph thread)
  final_output  TEXT (nullable)
  created_at    TIMESTAMPTZ
```

## QDRANT COLLECTION SCHEMA

```
Collection: "user_posts"
Vector size: 1536 (or model-dependent)
Distance: Cosine
Payload fields:
  - user_id: keyword
  - platform: keyword
  - posted_at: integer (unix timestamp)
  - topic_cluster: keyword (assigned post-clustering)
  - engagement_score: float
```

## LANGGRAPH GRAPHS

### Graph 1: `ingest_and_analyse`
Trigger: after accounts connected + posts fetched.
Nodes:
  1. `embed_posts` — batch-embed all posts via OpenRouter embeddings endpoint → upsert to Qdrant.
  2. `cluster_topics` — run HDBSCAN on Qdrant vectors, assign topic labels via LLM.
  3. `score_dimensions` — for each post, call LLM judge to score 5 dimensions.
  4. `select_exemplars` — pick 1-3 signature posts per algorithm above.
  5. `generate_style_summary` — produce the style summary paragraph.
  6. `persist` — write style_profiles row.

### Graph 2: `generate_post`
Trigger: user hits "Generate".
Nodes:
  1. `parse_notes` — clean up user notes; if URL detected, sub-graph `fetch_and_summarise`.
  2. `retrieve_context` — query Qdrant for top-3 similar past posts.
  3. `build_prompt` — assemble system + few-shot + user message.
  4. `stream_llm` — call OpenRouter with streaming; yield tokens via SSE.
  5. `refine` (loop) — if user sends a follow-up, append to thread and re-run from `build_prompt`.

## API ENDPOINTS (FastAPI)

```
POST   /auth/linkedin/callback
POST   /auth/twitter/callback
POST   /auth/telegram/callback
GET    /me                          → user + connected accounts
POST   /ingest                      → trigger ingest_and_analyse (async)
GET    /voice-map                   → style dimensions, clusters, phrases
GET    /style-profile               → summary + exemplars
PATCH  /style-profile/exemplars     → pin/unpin exemplars
POST   /generate                    → start generation (returns SSE stream)
POST   /generate/{session_id}/refine → refine existing generation
```

## DEPLOYMENT PLAN

### Local Development
- `docker-compose.yml` with services: postgres, qdrant, redis (for task queue), api, web, worker.
- `make dev` starts everything with hot-reload.
- `.env.example` documents all required secrets.

### Staging (fly.io)
- Postgres: Fly Postgres (managed).
- Qdrant: Qdrant Cloud free tier.
- Redis: Upstash Redis.
- API + Worker: single Fly Machine (Python, 1GB RAM).
- Web: Fly Machine (Node, 512MB RAM) or Vercel.
- Secrets managed via `fly secrets set`.
- CI: GitHub Actions → build Docker images → `fly deploy`.
- Domain: `staging.socialscribe.app`

### Production (V1, not MVP but planned)
- Upgrade to dedicated Fly Machines with autoscaling.
- Qdrant Cloud paid tier.
- Add CDN (Cloudflare) in front of web.
- Add rate limiting (Redis-based) on /generate.
- Add Sentry for error tracking.

## PHASED BUILD ORDER

Phase 0 — Scaffolding (Architect + QA)
  - Monorepo structure (Turborepo or Nx)
  - Docker Compose
  - CI pipeline (lint, type-check, test)
  - Shared types / OpenAPI spec
  - Empty Next.js + FastAPI apps that boot and pass health checks

Phase 1 — Auth & Ingestion (Backend + Frontend)
  - OAuth flows for all 3 platforms
  - Post fetching workers
  - DB migrations
  - Onboarding UI (connect cards)

Phase 2 — AI Pipeline (AI Engineer + Backend)
  - Qdrant collection setup
  - `ingest_and_analyse` graph
  - LangSmith tracing
  - Evals: 10-question eval set (does the style summary match a human rating?)

Phase 3 — Dashboard UI (Frontend)
  - Voice Map visualisations (radar, bubbles, word cloud, heatmap)
  - Style Profile page (exemplar cards, summary)
  - Design polish pass using `frontend-design` principles

Phase 4 — Post Generation (AI Engineer + Frontend + Backend)
  - `generate_post` graph
  - SSE streaming endpoint
  - Generation UI (notes editor, platform selector, streaming preview)
  - Refinement loop

Phase 5 — Integration & Deploy (QA + all agents)
  - E2E tests (Playwright)
  - Contract tests (Schemathesis for OpenAPI)
  - Docker build optimisation
  - Fly.io deployment
  - Smoke tests on staging

## ACCEPTANCE CRITERIA FOR MVP

1. User can connect at least 1 social account and see their posts ingested.
2. Voice Map shows radar chart + at least one other visualisation.
3. Style Profile displays 1-3 exemplar posts and a style summary.
4. User can type notes, select a platform, and receive a streamed post draft.
5. User can refine the draft at least once with a follow-up instruction.
6. The generated post demonstrably reflects the user's style (validated by eval set).
7. The app deploys to staging with a single `make deploy` command.
```

---

## 4. What's Missing — Additions

After reviewing the plan against real-world requirements, here are gaps that should be addressed either in the MVP or immediately after:

### 4.1 Must-have for MVP (added to plan)

| Gap | Why it matters | Where it fits |
|-----|---------------|---------------|
| **Token & API cost tracking** | OpenRouter charges per token; users need visibility and you need budget guards | Add a `usage_log` table + middleware in FastAPI that logs every LLM call. Surface a simple "credits used" counter in the UI. |
| **Rate limiting on `/generate`** | Without it, a single user can burn your entire OpenRouter budget in minutes | Redis-based sliding window rate limiter, configured per user tier. |
| **Encryption at rest for tokens** | OAuth tokens are crown jewels; storing them in plaintext is a launch blocker | Use Fernet (symmetric) with a master key from env. The Backend agent's `CLAUDE.md` must enforce this. |
| **Graceful OAuth token refresh** | LinkedIn and X tokens expire; silent refresh prevents broken experiences | Background job checks token expiry daily; refresh before expiration. If refresh fails, notify user to re-connect. |
| **Content safety filter** | The LLM might generate something inappropriate, especially with "make it edgier" refinements | Add a guardrail LangGraph node after `stream_llm` that flags toxic/spam content before it reaches the UI. |
| **Error states in UI** | OAuth fails, ingestion times out, LLM errors — the user needs clear feedback | Frontend agent must implement error boundaries + toast notifications for every async operation. |

### 4.2 Important for V1 (post-MVP)

| Gap | Notes |
|-----|-------|
| **Post scheduling & direct publishing** | Requires write scopes on all platform APIs; significant OAuth scope expansion |
| **Multi-user / team support** | Shared style profiles, brand voice, approval workflows |
| **Feedback loop for style accuracy** | User rates generated posts → fine-tune style profile over time (LangSmith datasets + annotation queue) |
| **Multi-language support** | Detect post language; generate in the same language; UI i18n |
| **Analytics on generated posts** | After publishing, pull engagement data and correlate with generation parameters |
| **A/B variant generation** | Generate 2-3 variants per request; let user pick; log preference for RLHF |
| **GDPR / data deletion** | "Delete my data" flow that purges Postgres + Qdrant + LangSmith traces |
| **Prompt injection hardening** | User notes are untrusted input; the generation prompt must be robust against injection |
| **Caching layer** | Cache Qdrant queries and style profiles in Redis to reduce latency on `/generate` |
| **Mobile-responsive UI** | MVP can be desktop-first, but V1 must work on phones (creators post from mobile) |

### 4.3 Architectural Decisions to Record (ADRs)

The Architect agent should produce ADRs for:

1. **Why LangGraph over a simple chain** — the refinement loop and branching (URL vs. plain notes) justify a graph.
2. **Why OpenRouter over direct API keys** — single billing, model switching, fallback routing.
3. **Why Qdrant over pgvector** — separate scaling, richer filtering, native HDBSCAN-friendly payloads.
4. **Why monorepo** — shared types, atomic PRs across frontend + backend, simpler CI.
5. **Why SSE over WebSocket for generation streaming** — simpler, HTTP-native, sufficient for one-directional token streaming.

---

## 5. Project Structure (reference for all agents)

```
socialscribe/
├── apps/
│   ├── web/                    # Next.js 14
│   │   ├── app/
│   │   │   ├── onboarding/     # Step 1: Connect
│   │   │   ├── dashboard/
│   │   │   │   ├── voice-map/  # Step 2: Visualisation
│   │   │   │   ├── style-profile/ # Step 3: Exemplars
│   │   │   │   └── generate/   # Step 4: Generate
│   │   │   └── api/auth/       # NextAuth routes
│   │   ├── components/
│   │   └── lib/
│   └── api/                    # FastAPI
│       ├── routers/
│       ├── models/
│       ├── services/
│       └── workers/            # Celery / ARQ tasks
├── packages/
│   ├── ai/                     # LangGraph graphs + prompts
│   │   ├── graphs/
│   │   ├── prompts/
│   │   └── evals/
│   ├── mcp-servers/
│   │   ├── linkedin/
│   │   ├── twitter/
│   │   └── telegram/
│   └── shared/                 # Shared types, constants
├── docs/
│   ├── architecture.md
│   ├── adrs/
│   └── issues/                 # Inter-agent blocker signals
├── docker-compose.yml
├── Makefile
├── .github/workflows/
└── .env.example
```