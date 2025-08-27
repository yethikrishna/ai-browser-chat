"use server";
import { stackServer } from '@/lib/stack/stack';

export async function getCurrentUserId() {
  const stack = stackServer();
  const session = await stack.getSession();
  return session?.user?.id ?? null;
}