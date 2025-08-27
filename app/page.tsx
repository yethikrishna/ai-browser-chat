import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">AI Browser Chat</h1>
      <p className="mt-2">Welcome. Head to the chat to try streaming.</p>
      <Link href="/chat" className="text-blue-600 underline mt-4 inline-block">Go to Chat</Link>
    </main>
  );
}