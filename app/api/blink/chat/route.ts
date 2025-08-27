import { NextRequest } from 'next/server';
import { stackServer } from '@/lib/stack/stack';
import blink from '@/lib/blink/client';

export const runtime = 'edge';

function sseFormat(data: string) {
  return `data: ${data}\n\n`;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const prompt = searchParams.get('prompt') || '';
  if (!prompt) {
    return new Response('Missing prompt', { status: 400 });
  }

  // authenticate user
  const stack = stackServer();
  const session = await stack.getSession();
  const userId = session?.user?.id;
  if (!userId) {
    return new Response('Unauthorized', { status: 401 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        await blink.ai.streamText(
          {
            prompt,
            model: 'gpt-4o-mini',
            maxTokens: 1500,
            search: false,
            // Optionally attach metadata for auditing
            metadata: { userId }
          },
          (chunk: string) => {
            controller.enqueue(encoder.encode(sseFormat(chunk)));
          }
        );
      } catch (e) {
        controller.enqueue(encoder.encode(sseFormat(`[error] ${(e as Error).message}`)));
      } finally {
        controller.enqueue(encoder.encode(sseFormat('[DONE]')));
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive'
    }
  });
}