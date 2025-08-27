import { NextRequest } from 'next/server';
import { stackServer } from '@/lib/stack/stack';
import blink from '@/lib/blink/client';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url');
  if (!url) return new Response('Missing url', { status: 400 });

  const stack = stackServer();
  const session = await stack.getSession();
  if (!session?.user?.id) return new Response('Unauthorized', { status: 401 });

  // Extract and summarize
  const extracted = await blink.data.extractFromUrl(url);
  const { text } = await blink.ai.generateText({
    prompt: `Analyze the following web page content and extract key insights, entities, and a brief summary.\n\nURL: ${url}\n\nContent:\n${extracted}`,
    maxTokens: 600,
  });

  return Response.json({ text });
}