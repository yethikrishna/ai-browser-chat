import { cookies, headers } from 'next/headers';
import { createServerStack } from '@stackframe/stack/server';

export function stackServer() {
  return createServerStack({
    // Stack Auth SDK reads env vars automatically
    // NEXT_PUBLIC_STACK_PROJECT_ID, NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY, STACK_SECRET_SERVER_KEY
    headers: headers(),
    cookies: cookies(),
  });
}

export async function getUserOrThrow() {
  const stack = stackServer();
  const session = await stack.getSession();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  return session.user;
}

export async function getOptionalUser() {
  const stack = stackServer();
  const session = await stack.getSession();
  return session?.user ?? null;
}