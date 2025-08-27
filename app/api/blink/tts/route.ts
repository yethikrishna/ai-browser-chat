import { NextRequest } from 'next/server';
import blink from '@/lib/blink/client';
import { stackServer } from '@/lib/stack/stack';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const stack = stackServer();
  const session = await stack.getSession();
  const userId = session?.user?.id;
  if (!userId) return new Response('Unauthorized', { status: 401 });

  const { text, voice = 'nova', speed = 1.0 } = await req.json();
  if (!text) return new Response('Missing text', { status: 400 });

  const { url } = await blink.ai.generateSpeech({ text: String(text).slice(0, 4000), voice: voice as any, speed });
  return Response.json({ url });
}