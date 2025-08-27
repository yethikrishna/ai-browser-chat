# AI Browser Chat

A minimal Next.js App Router project that demonstrates:
- Stack Auth authentication (server + client)
- Blink AI SDK initialized with projectId yetr-content-creation-models-obbf3aln
- Edge streaming chat API that ties each request to the authenticated Stack user_id
- Simple /chat page that consumes the streaming endpoint and renders live output
- Placeholder retractable side browser (iframe) to emulate a live web view

## Setup

1) Copy .env.example to .env.local and fill Stack Auth and Supabase env vars.
2) Install deps: `npm install`
3) Run dev: `npm run dev`

## Stack Auth

- This project expects you to run the Stack init wizard to provision pages and keys:
  ```bash
  npx @stackframe/init-stack@latest
  ```
- Or manually set these env vars:
  - NEXT_PUBLIC_STACK_PROJECT_ID
  - NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY
  - STACK_SECRET_SERVER_KEY

## Blink AI

- SDK initialized in lib/blink/client.ts with projectId.
- See app/api/blink/chat/route.ts for server-side streaming usage.

## Persistence

- Hook up Supabase to store conversations linked by session.user.id. A basic client is at lib/supabase/client.ts. You can extend server routes to persist messages.

## Suggested Supabase Schema

```sql
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  messages jsonb not null,
  created_at timestamptz default now()
);
```