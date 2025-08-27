"use client";
import { useState, useRef } from 'react';

export default function SideBrowser({ initialUrl = 'https://example.com' }: { initialUrl?: string }) {
  const [open, setOpen] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  return (
    <div style={{width: open ? '40%' : '0', transition:'width .3s ease', overflow:'hidden', borderRight:'1px solid #e5e7eb', position:'relative'}}>
      <button onClick={() => setOpen(false)} style={{position:'absolute', top:8, right:8, zIndex:10}}>Hide</button>
      <iframe ref={iframeRef} src={initialUrl} style={{width:'100%', height:'100%', border:0}} />
    </div>
  );
}