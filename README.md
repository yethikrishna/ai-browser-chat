<!--
SEO Keywords: AI browser chat, retractable browser AI, Stack Auth, Blink AI streaming, Supabase, Next.js edge runtime, AI chat interface, web AI assistant, edge streaming chat, AI side panel browser, real-time AI chat
-->

<div align="center">

# ai-browser-chat

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Stack Auth](https://img.shields.io/badge/Stack_Auth-Auth-4F46E5?style=for-the-badge&logo=auth0&logoColor=white)](https://stack-auth.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Blink AI](https://img.shields.io/badge/Blink_AI-Streaming-FF6B35?style=for-the-badge)](https://blink.new/)
[![Edge Runtime](https://img.shields.io/badge/Edge-Runtime-000000?style=for-the-badge&logo=cloudflare&logoColor=white)](https://nextjs.org/docs/app/api-reference/edge)

**An AI chat application with a retractable side browser panel, featuring Stack Auth authentication, Blink AI streaming responses, and Supabase data persistence - all running on Next.js Edge Runtime.**

[Report Bug](https://github.com/yethikrishna/ai-browser-chat/issues) · [Request Feature](https://github.com/yethikrishna/ai-browser-chat/issues)

</div>

---

## Overview

**ai-browser-chat** is a cutting-edge AI chat interface that combines conversational AI with an integrated retractable browser panel. Users can interact with AI while simultaneously browsing web content in a side-by-side view. The app uses Stack Auth for seamless user authentication, Blink AI SDK for streaming LLM responses, Supabase for data persistence, and runs on Next.js Edge Runtime for low-latency, globally distributed performance.

## Features

- **Streaming AI Chat** - Real-time streaming responses via Blink AI SDK
- **Retractable Side Browser** - Built-in iframe browser panel that slides in/out for seamless web viewing alongside AI
- **Edge Runtime** - Next.js Edge Runtime for ultra-low-latency API responses
- **User Authentication** - Stack Auth integration (server + client components)
- **Supabase Integration** - Persistent chat history and user data via Supabase
- **Authenticated Streaming** - Each AI request tied to authenticated Stack user ID
- **Type-Safe** - Full TypeScript support with strict configuration
- **Modern UI** - Clean, responsive chat interface
- **Real-Time Updates** - Server-sent events for live AI response streaming
- **User Sessions** - Secure session management via @supabase/ssr
- **API Route Handlers** - Edge-optimized API routes for chat completions

## Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | Next.js (App Router) | 14.2.x |
| Runtime | Edge Runtime | - |
| UI Library | React | 18.3.x |
| Auth | Stack Auth (@stackframe/stack) | 2.x |
| AI SDK | Blink AI SDK (@blinkdotnew/sdk) | 0.3.x |
| Database | Supabase | 2.45.x |
| Supabase SSR | @supabase/ssr | 0.5.x |
| Language | TypeScript | 5.6.x |
| Linting | ESLint + eslint-config-next | 8.x |
| Node | >= 18.17 | - |

## Quick Start

### Prerequisites

- Node.js 18.17+
- A Stack Auth account and project
- A Blink AI account with project ID
- A Supabase project

### Installation

```bash
# Clone the repository
git clone https://github.com/yethikrishna/ai-browser-chat.git
cd ai-browser-chat

# Install dependencies
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```env
# Stack Auth
NEXT_PUBLIC_STACK_PROJECT_ID=your_stack_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_stack_publishable_key
STACK_SECRET_SERVER_KEY=your_stack_secret_key

# Blink AI
# Blink SDK is initialized with projectId in code (yetr-content-creation-models-obbf3aln)
# BLINK_PROJECT_ID=your_blink_project_id

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Development

```bash
# Start development server (port 3000)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## Project Structure

```
ai-browser-chat/
├── app/                    # Next.js App Router
│   ├── api/               # API route handlers (Edge runtime)
│   │   └── chat/         # Streaming chat endpoint
│   ├── chat/              # Chat page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── chat-interface.tsx # Main chat UI
│   └── side-browser.tsx   # Retractable browser panel
├── lib/                   # Utility libraries
│   ├── supabase/         # Supabase client/server helpers
│   └── stack-auth/       # Stack Auth configuration
├── public/                # Static assets
├── .env.example          # Environment variable template
├── next.config.mjs       # Next.js configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Deployment

### Vercel (Recommended)

The easiest way to deploy is on Vercel, which supports Edge Runtime natively:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yethikrishna/ai-browser-chat)

### Other Platforms

Any platform supporting Next.js Edge Runtime will work (Cloudflare Pages, Netlify Edge Functions, etc.).

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Related Projects

- [yetisai](https://github.com/yethikrishna/yetisai) - Yeti AI flagship platform
- [yetichat-v1](https://github.com/yethikrishna/yetichat-v1) - CometChat messaging app
- [krisp-ai-noise-cancellation](https://github.com/yethikrishna/krisp-ai-noise-cancellation-web-app-o5cfwc2e) - AI noise cancellation

---

<div align="center">

Built with passion by [Yethikrishna R](https://github.com/yethikrishna)

</div>
