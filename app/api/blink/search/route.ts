import { NextRequest } from 'next/server';
import blink from '@/lib/blink/client';
import { stackServer } from '@/lib/stack/stack';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const stack = stackServer();
  const session = await stack.getSession();
  const userId = session?.user?.id;
  if (!userId) return new Response('Unauthorized', { status: 401 });

  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const limit = Number(searchParams.get('limit') || '20');
  if (!q) return new Response('Missing q', { status: 400 });

  const res = await blink.data.search(q, { limit });
  return Response.json({ results: res.organic_results });
}