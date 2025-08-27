"use client";
import { useEffect, useRef, useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<{role:'user'|'assistant'; content:string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);
  const sideBrowserRef = useRef<HTMLIFrameElement | null>(null);
  const [browserOpen, setBrowserOpen] = useState(true);

  useEffect(() => {
    return () => {
      eventSourceRef.current?.close();
    };
  }, []);

  async function send() {
    const query = input.trim();
    if (!query || loading) return;
    setInput('');
    setMessages(prev => [...prev, {role:'user', content: query}, {role:'assistant', content: ''}]);
    setLoading(true);

    const es = new EventSource(`/api/blink/chat?prompt=${encodeURIComponent(query)}`);
    eventSourceRef.current = es;

    es.onmessage = async (e) => {
      const data = e.data;
      if (data === "[DONE]") {
        es.close();
        setLoading(false);
        // persist conversation
        try {
          const res = await fetch('/api/conversations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages })
          });
          if (!res.ok) {
            console.warn('Failed to save conversation');
          }
        } catch (err) {
          console.warn('Save error', err);
        }
        return;
      }
      if (data.startsWith('[error]')) {
        console.error(data);
        return;
      }
      setMessages(prev => {
        const copy = [...prev];
        const last = copy[copy.length-1];
        if (last?.role === 'assistant') {
          last.content += data;
        }
        return copy;
      });
    };

    es.onerror = () => {
      es.close();
      setLoading(false);
    };
  }

  return (
    <div style={{display:'flex', height:'100vh', overflow:'hidden'}}>
      {/* Side browser drawer */}
      <div style={{width: browserOpen ? '40%' : '0', transition:'width 0.3s ease', borderRight:'1px solid #e5e7eb', overflow:'hidden', position:'relative'}}>
        <button onClick={() => setBrowserOpen(false)} style={{position:'absolute', top:8, right:8, zIndex:10}}>Hide</button>
        <iframe ref={sideBrowserRef} src="https://example.com" style={{width:'100%', height:'100%', border:'0'}} />
      </div>

      {/* Chat area */}
      <div style={{flex:1, display:'flex', flexDirection:'column'}}>
        <div style={{borderBottom:'1px solid #e5e7eb', padding:8, display:'flex', justifyContent:'space-between'}}>
          <div style={{fontWeight:600}}>Chat</div>
          <button onClick={() => setBrowserOpen(v=>!v)}>{browserOpen ? 'Retract Browser' : 'Open Browser'}</button>
        </div>

        <div style={{flex:1, padding:16, overflowY:'auto'}}>
          {messages.map((m, i) => (
            <div key={i} style={{whiteSpace:'pre-wrap', marginBottom:12}}>
              <strong>{m.role === 'user' ? 'You' : 'AI'}:</strong> {m.content}
            </div>
          ))}
          {!messages.length && (
            <div style={{color:'#6b7280'}}>Start by asking a question. The AI will stream its answer and we will save the conversation to your account.</div>
          )}
        </div>

        <div style={{display:'flex', gap:8, padding:8, borderTop:'1px solid #e5e7eb'}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') send(); }} placeholder="Ask something..." style={{flex:1, padding:8, border:'1px solid #d1d5db', borderRadius:6}} />
          <button onClick={send} disabled={loading} style={{padding:'8px 12px'}}>{loading ? 'Thinking...' : 'Send'}</button>
        </div>
      </div>
    </div>
  );
}