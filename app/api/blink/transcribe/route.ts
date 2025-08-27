import { NextRequest } from 'next/server';
import blink from '@/lib/blink/client';
import { stackServer } from '@/lib/stack/stack';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const stack = stackServer();
  const session = await stack.getSession();
  const userId = session?.user?.id;
  if (!userId) return new Response('Unauthorized', { status: 401 });

  const { audioBase64, language = 'en', model = 'whisper-1' } = await req.json();
  if (!audioBase64) return new Response('Missing audioBase64', { status: 400 });

  const { text } = await blink.ai.transcribeAudio({ audio: audioBase64, language, model });
  return Response.json({ text });
}