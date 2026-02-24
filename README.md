# AI Chat

A web-based AI chat application with streaming responses, conversation history, and admin dashboard.

![AI Chat Screenshot](docs/images/chat-screenshot.png)

## Features

- **Real-time streaming chat** with stop/regenerate functionality
- **Conversation history** with search, rename, and delete
- **User authentication** (email/password + Google OAuth)
- **Theme support** (light/dark/system)
- **Rate limiting** per-user and per-IP
- **Content moderation** via OpenAI Moderation API
- **Admin dashboard** with metrics and controls

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js (Auth.js)
- **Styling**: TailwindCSS + shadcn/ui
- **LLM**: OpenAI API
- **Rate Limiting**: Upstash Redis

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- OpenAI API key
- Upstash Redis account (for rate limiting)

### Installation

1. Clone the repository and install dependencies:
   ```bash
   cd ai-chat
   npm install
   ```

2. Copy the environment example and configure:
   ```bash
   cp .env.example .env.local
   ```

3. Configure your `.env.local` with required values (see Environment Variables below)

4. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

5. Run database migrations:
   ```bash
   npm run db:push
   ```

6. (Optional) Seed admin user:
   ```bash
   npm run db:seed
   ```

7. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to access the application.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_URL` | Application URL (e.g., http://localhost:3000) | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth (generate with `openssl rand -base64 32`) | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | No |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | No |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL | Yes |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token | Yes |
| `SYSTEM_PROMPT` | Default system prompt for AI | No |
| `DEFAULT_MODEL` | Default OpenAI model (default: gpt-4o-mini) | No |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth.js handlers

### Conversations
- `GET /api/conversations` - List user conversations
- `POST /api/conversations` - Create new conversation
- `GET /api/conversations/[id]` - Get conversation with messages
- `PATCH /api/conversations/[id]` - Rename conversation
- `DELETE /api/conversations/[id]` - Soft delete conversation

### Messages
- `GET /api/conversations/[id]/messages` - Get messages
- `POST /api/conversations/[id]/messages` - Send message (non-streaming)
- `POST /api/conversations/[id]/stream` - Send message (SSE streaming)

### User
- `GET /api/user/settings` - Get user settings
- `PATCH /api/user/settings` - Update user settings
- `DELETE /api/user` - Delete user account

### Reports
- `POST /api/reports` - Submit content report

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:migrate   # Run Prisma migrations
npm run db:push      # Push schema to database
npm run db:seed      # Seed admin user
npm run db:studio    # Open Prisma Studio
```

## Project Structure

```
ai-chat/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Auth pages (login, register)
│   │   ├── (chat)/          # Chat interface
│   │   ├── admin/           # Admin dashboard
│   │   └── api/             # API routes
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── chat/            # Chat components
│   │   ├── layout/          # Layout components
│   │   └── providers/       # Context providers
│   ├── lib/
│   │   ├── auth/            # NextAuth configuration
│   │   ├── db/              # Prisma client
│   │   ├── llm/             # LLM provider abstraction
│   │   └── moderation/      # Content moderation
│   └── types/               # TypeScript types
├── prisma/                  # Database schema and migrations
└── public/                  # Static assets
```

## License

MIT
