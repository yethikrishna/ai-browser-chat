import { NextRequest } from 'next/server';
import { stackServer } from '@/lib/stack/stack';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const stack = stackServer();
  const session = await stack.getSession();
  const userId = session?.user?.id;
  if (!userId) return new Response('Unauthorized', { status: 401 });

  const { messages } = await req.json();
  if (!Array.isArray(messages)) return new Response('Invalid payload', { status: 400 });

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from('conversations')
    .insert([{ user_id: userId, messages }])
    .select('id')
    .single();

  if (error) {
    return new Response(`DB error: ${error.message}`, { status: 500 });
  }

  return Response.json({ ok: true, id: data.id });
}