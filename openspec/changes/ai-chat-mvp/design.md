## Context

Building a new web-based AI chat application from scratch. No existing codebase—this is a greenfield MVP. The application must support real-time streaming responses, persistent conversation history, user authentication, and admin observability. Target is 500 concurrent users with P95 time-to-first-token under 2 seconds.

Key constraints:
- Must integrate with external LLM provider (OpenAI API or compatible)
- Streaming responses via SSE for simplicity
- WCAG 2.1 AA accessibility compliance
- OWASP Top 10 security coverage
- GDPR-style data handling capabilities

## Goals / Non-Goals

**Goals:**
- Deliver a production-ready MVP with core chat, auth, history, and admin features
- Achieve sub-2s time-to-first-token for streaming responses
- Support 500 concurrent active users
- Implement proper security, rate limiting, and content moderation
- Create a maintainable, extensible architecture for future phases

**Non-Goals:**
- Voice mode, image generation, on-device inference
- Enterprise features (SSO, SCIM, RBAC, data residency)
- Agent automations, tool calling, scheduled tasks
- File upload/RAG (Phase 2)
- Conversation branching UI (Phase 2)
- Share links (Phase 2)

## Decisions

### 1. Tech Stack

**Decision**: Next.js 14+ (App Router) with TypeScript, TailwindCSS, shadcn/ui

**Rationale**: 
- Next.js provides SSR, API routes, and streaming support out of the box
- App Router enables React Server Components for better performance
- TypeScript ensures type safety across frontend and backend
- TailwindCSS + shadcn/ui accelerates UI development with accessible components

**Alternatives considered**:
- Remix: Good streaming but smaller ecosystem
- Vite + Express: More flexibility but more setup overhead
- Create React App: No SSR, deprecated patterns

### 2. Database

**Decision**: PostgreSQL with Prisma ORM

**Rationale**:
- PostgreSQL handles relational data (users, conversations, messages) well
- Prisma provides type-safe queries and easy migrations
- Supports JSON columns for flexible settings/metadata
- Good full-text search capabilities for conversation search

**Alternatives considered**:
- MongoDB: Better for unstructured data but conversations are relational
- SQLite: Not suitable for concurrent production workloads
- Drizzle: Newer, less mature ecosystem

### 3. Authentication

**Decision**: NextAuth.js (Auth.js) with credentials + Google OAuth

**Rationale**:
- Built-in support for multiple providers
- Session management with JWT or database sessions
- Easy integration with Next.js App Router
- Handles OAuth complexity

**Alternatives considered**:
- Clerk/Auth0: Additional cost, external dependency
- Custom JWT: More work, security risks
- Supabase Auth: Ties to Supabase ecosystem

### 4. Streaming Architecture

**Decision**: Server-Sent Events (SSE) via Next.js API routes

**Rationale**:
- Simpler than WebSockets for unidirectional streaming
- Native browser support, no additional libraries
- Works well with LLM provider streaming APIs
- Easy to implement stop/cancel via AbortController

**Alternatives considered**:
- WebSockets: Overkill for unidirectional streaming
- Long polling: Higher latency, more requests
- gRPC streaming: Browser support issues

### 5. LLM Integration

**Decision**: OpenAI SDK with abstraction layer for provider flexibility

**Rationale**:
- OpenAI API is the de facto standard
- Abstraction layer allows switching providers (Anthropic, local models)
- SDK handles streaming, retries, and error handling

**Alternatives considered**:
- Direct fetch: More control but more boilerplate
- LangChain: Heavy dependency for simple chat use case
- Vercel AI SDK: Good option, may use for streaming utilities

### 6. Rate Limiting

**Decision**: Upstash Redis for distributed rate limiting

**Rationale**:
- Serverless-friendly, works with edge/serverless deployments
- Built-in rate limiting primitives
- Handles per-user and per-IP limits
- Low latency

**Alternatives considered**:
- In-memory: Doesn't work across serverless instances
- PostgreSQL: Higher latency for frequent checks
- Cloudflare: Platform-specific

### 7. Content Moderation

**Decision**: OpenAI Moderation API + custom rules

**Rationale**:
- Free to use with OpenAI API
- Covers common harmful content categories
- Can layer custom rules for app-specific policies

**Alternatives considered**:
- Perspective API: Additional integration
- Custom ML model: Too complex for MVP
- Manual review only: Doesn't scale

### 8. Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (login, register)
│   ├── (chat)/            # Main chat interface
│   ├── admin/             # Admin dashboard
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── chat/             # Chat-specific components
│   └── layout/           # Layout components
├── lib/                   # Shared utilities
│   ├── db/               # Prisma client, queries
│   ├── llm/              # LLM provider abstraction
│   ├── auth/             # Auth utilities
│   └── moderation/       # Content moderation
├── prisma/               # Database schema, migrations
└── types/                # TypeScript types
```

### 9. Data Model

```
User
  - id: uuid (PK)
  - email: string (unique)
  - passwordHash: string (nullable for OAuth)
  - name: string
  - settings: jsonb (theme, defaultModel, privacy)
  - createdAt: timestamp
  - updatedAt: timestamp

Conversation
  - id: uuid (PK)
  - userId: uuid (FK)
  - title: string
  - createdAt: timestamp
  - updatedAt: timestamp
  - deletedAt: timestamp (soft delete)

Message
  - id: uuid (PK)
  - conversationId: uuid (FK)
  - role: enum (user, assistant, system)
  - content: text
  - metadata: jsonb (model, tokens, latency, safetyFlags)
  - createdAt: timestamp

Account (for OAuth - NextAuth)
  - id: uuid (PK)
  - userId: uuid (FK)
  - provider: string
  - providerAccountId: string
  - ...NextAuth fields

Session (NextAuth)
  - ...NextAuth fields
```

## Risks / Trade-offs

**[LLM Provider Dependency]** → Single provider creates availability risk
- *Mitigation*: Abstraction layer allows adding fallback providers; implement graceful degradation with friendly error messages

**[Cost Overruns]** → Unbounded LLM usage can be expensive
- *Mitigation*: Strict rate limits, token budgets per user/day, context truncation for long conversations

**[Streaming Complexity]** → SSE edge cases (reconnection, partial failures)
- *Mitigation*: Client-side retry logic, message deduplication, clear error states in UI

**[Security Surface]** → Auth, user input, LLM outputs all need protection
- *Mitigation*: NextAuth handles auth security; sanitize all outputs; CSP headers; input validation

**[Scalability Limits]** → PostgreSQL full-text search may not scale
- *Mitigation*: Acceptable for MVP; can add Elasticsearch/Typesense in Phase 2 if needed

**[Context Window Management]** → Long conversations exceed model limits
- *Mitigation*: Implement sliding window with recent messages; summarization as Phase 2 enhancement
