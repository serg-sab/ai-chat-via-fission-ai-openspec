## 1. Project Setup

- [x] 1.1 Initialize Next.js 14+ project with TypeScript and App Router
- [x] 1.2 Configure TailwindCSS and shadcn/ui
- [x] 1.3 Set up Prisma with PostgreSQL connection
- [x] 1.4 Configure ESLint, Prettier, and project structure
- [x] 1.5 Set up environment variables (.env.local, .env.example)
- [x] 1.6 Configure Upstash Redis for rate limiting

## 2. Database Schema

- [x] 2.1 Create Prisma schema for User model
- [x] 2.2 Create Prisma schema for Account and Session models (NextAuth)
- [x] 2.3 Create Prisma schema for Conversation model
- [x] 2.4 Create Prisma schema for Message model with metadata JSON
- [x] 2.5 Run initial migration and seed admin user

## 3. Authentication

- [x] 3.1 Install and configure NextAuth.js (Auth.js)
- [x] 3.2 Implement email/password credentials provider
- [x] 3.3 Implement Google OAuth provider
- [x] 3.4 Create login page UI
- [x] 3.5 Create registration page UI
- [x] 3.6 Implement protected route middleware
- [x] 3.7 Add session provider to app layout
- [x] 3.8 Implement sign-out functionality

## 4. Layout and Navigation

- [x] 4.1 Create main app layout with sidebar and main panel
- [x] 4.2 Implement responsive sidebar (collapsible on mobile)
- [x] 4.3 Add "New chat" button to sidebar
- [x] 4.4 Create user menu with settings and sign-out
- [x] 4.5 Implement theme toggle (light/dark/system)

## 5. LLM Integration

- [x] 5.1 Create LLM provider abstraction layer
- [x] 5.2 Implement OpenAI provider with streaming support
- [x] 5.3 Add retry logic with exponential backoff
- [x] 5.4 Implement token counting utilities
- [x] 5.5 Create system prompt configuration
- [x] 5.6 Implement context window management (truncation)

## 6. Chat Streaming API

- [x] 6.1 Create POST /api/conversations endpoint (new conversation)
- [x] 6.2 Create POST /api/conversations/[id]/messages endpoint (send message)
- [x] 6.3 Implement SSE streaming for assistant responses
- [x] 6.4 Add stop generation endpoint (abort controller)
- [x] 6.5 Implement regenerate response endpoint
- [x] 6.6 Store messages with token counts and latency metadata

## 7. Chat UI Components

- [x] 7.1 Create message composer with multi-line input
- [x] 7.2 Implement Enter to send, Shift+Enter for newline
- [x] 7.3 Create message bubble component (user and assistant variants)
- [x] 7.4 Implement Markdown rendering with sanitization
- [x] 7.5 Add syntax highlighting for code blocks
- [x] 7.6 Create copy button for code blocks
- [x] 7.7 Create copy button for full messages
- [x] 7.8 Implement streaming text display with typing indicator
- [x] 7.9 Add stop generation button during streaming
- [x] 7.10 Add regenerate button on assistant messages
- [x] 7.11 Implement edit button on user messages

## 8. Chat Scrolling and UX

- [x] 8.1 Implement auto-scroll during streaming
- [x] 8.2 Detect user scroll-up and pause auto-scroll
- [x] 8.3 Add "Jump to latest" button
- [x] 8.4 Handle loading states and error displays

## 9. Conversation History

- [x] 9.1 Create GET /api/conversations endpoint (list)
- [x] 9.2 Create GET /api/conversations/[id] endpoint (single)
- [x] 9.3 Create PATCH /api/conversations/[id] endpoint (rename)
- [x] 9.4 Create DELETE /api/conversations/[id] endpoint (soft delete)
- [x] 9.5 Implement conversation list in sidebar
- [x] 9.6 Add auto-title generation after first response
- [x] 9.7 Implement rename conversation UI
- [x] 9.8 Implement delete conversation with confirmation
- [x] 9.9 Add conversation search in sidebar
- [x] 9.10 Implement conversation navigation and URL routing

## 10. User Settings

- [x] 10.1 Create settings page UI
- [x] 10.2 Implement theme preference persistence
- [x] 10.3 Implement default model selection (if multiple models)
- [x] 10.4 Add privacy opt-out toggle
- [x] 10.5 Implement delete account flow with confirmation

## 11. Rate Limiting

- [x] 11.1 Implement per-user rate limiting middleware
- [x] 11.2 Implement per-IP rate limiting
- [x] 11.3 Configure stricter limits for anonymous users
- [x] 11.4 Implement daily usage quota tracking
- [x] 11.5 Add rate limit error responses with retry-after

## 12. Content Moderation

- [x] 12.1 Integrate OpenAI Moderation API
- [x] 12.2 Implement input moderation before LLM call
- [x] 12.3 Implement output moderation on responses
- [x] 12.4 Create safe refusal messages for blocked content
- [x] 12.5 Add report button on assistant messages
- [x] 12.6 Create report submission API and storage

## 13. Admin Dashboard

- [x] 13.1 Create admin layout with navigation
- [x] 13.2 Implement admin role check middleware
- [x] 13.3 Create request volume metrics display
- [x] 13.4 Create latency metrics display (P50, P95, P99)
- [x] 13.5 Create error rate metrics display
- [x] 13.6 Create token usage and cost display
- [x] 13.7 Create top users by usage table
- [x] 13.8 Implement model kill switch control
- [x] 13.9 Implement feature flags UI
- [x] 13.10 Add admin action logging

## 14. Anonymous User Support

- [x] 14.1 Implement anonymous session handling
- [x] 14.2 Store anonymous conversations in session/local storage
- [x] 14.3 Add sign-up prompts for anonymous users
- [x] 14.4 Apply stricter rate limits for anonymous users

## 15. Accessibility and Polish

- [x] 15.1 Add keyboard navigation for sidebar
- [x] 15.2 Add keyboard navigation for message actions
- [x] 15.3 Implement screen reader announcements for streaming
- [x] 15.4 Ensure WCAG 2.1 AA color contrast
- [x] 15.5 Add focus indicators and skip links
- [x] 15.6 Test with screen reader and keyboard-only navigation

## 16. Security Hardening

- [x] 16.1 Configure Content Security Policy headers
- [x] 16.2 Add CSRF protection
- [x] 16.3 Implement input validation on all endpoints
- [x] 16.4 Sanitize all user-generated content output
- [x] 16.5 Configure secure cookie settings
- [x] 16.6 Add rate limiting to auth endpoints

## 17. Testing and Documentation

- [x] 17.1 Write unit tests for LLM provider abstraction
- [x] 17.2 Write unit tests for rate limiting logic
- [x] 17.3 Write integration tests for auth flows
- [x] 17.4 Write integration tests for chat API
- [x] 17.5 Create README with setup instructions
- [x] 17.6 Document environment variables
- [x] 17.7 Document API endpoints
