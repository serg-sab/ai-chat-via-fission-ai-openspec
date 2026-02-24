## Why

Users need a fast, reliable web-based AI chat application for daily conversational AI interactions. Current solutions lack the combination of streaming responses, conversation history management, and proper safety controls needed for a production-ready experience. Building this MVP establishes the foundation for a scalable AI chat platform.

## What Changes

- New web application with real-time streaming chat interface
- User authentication system (email/password + Google OAuth)
- Persistent conversation history with search, rename, and delete
- LLM integration with context management and rate limiting
- Content moderation and safety controls
- Admin dashboard for monitoring usage, costs, and errors
- Responsive UI following ChatGPT-style patterns (sidebar + main chat panel)

## Capabilities

### New Capabilities

- `chat-streaming`: Real-time streaming chat with stop/regenerate, message editing, markdown rendering, and code highlighting
- `conversation-history`: Persistent conversation storage with sidebar list, search, rename, delete, and auto-titling
- `user-auth`: Authentication via email/password, magic link, or Google OAuth with session management
- `user-settings`: User preferences including theme, default model, and privacy controls
- `llm-orchestration`: LLM provider integration with context management, system prompts, retry/backoff, and token budgeting
- `rate-limiting`: Per-user and per-IP rate limits with stricter anonymous limits
- `content-moderation`: Input/output moderation, content blocking, and user reporting
- `admin-dashboard`: Metrics dashboard showing request volume, latency, errors, token usage, and incident controls

### Modified Capabilities

## Impact

- **Frontend**: New React/Next.js application with TailwindCSS, streaming UI components, sidebar navigation
- **Backend**: API routes for auth, conversations, messages, streaming (SSE), admin endpoints
- **Database**: New tables for users, conversations, messages, attachments
- **External Services**: LLM provider integration (e.g., OpenAI), OAuth providers, moderation APIs
- **Infrastructure**: WebSocket/SSE support, session storage, file storage (optional), metrics collection
