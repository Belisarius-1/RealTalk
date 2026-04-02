'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const AGENT_ID = 'agent_5701kanze3dredd9fhtjr6qxvwwj';

export default function ConversationPage() {
  const router = useRouter();

  useEffect(() => {
    if (document.querySelector('script[data-elevenlabs]')) return;
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
    script.async = true;
    script.type = 'text/javascript';
    script.setAttribute('data-elevenlabs', '1');
    document.body.appendChild(script);
  }, []);

  return (
    <main className="relative flex flex-col min-h-screen bg-[#050505] text-white overflow-hidden">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-white/[0.03] blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-6xl mx-auto w-full">
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back
        </button>
        <span className="text-sm font-medium tracking-widest uppercase text-white/40 select-none">
          RealTalk
        </span>
      </nav>

      {/* Content */}
      <section className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 pb-16 text-center">

        {/* VOX avatar */}
        <div className="relative mb-6 animate-float">
          <div className="absolute inset-[-10px] rounded-full border border-white/10 animate-pulse-ring" />
          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-1 ring-white/10 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200&q=80"
              alt="VOX"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
          </div>
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[#050505] shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]" />
        </div>

        <h1 className="text-2xl font-semibold tracking-tight animate-fade-up">VOX</h1>
        <p
          className="text-sm text-white/40 mt-1.5 mb-10 animate-fade-up"
          style={{ animationDelay: '80ms', opacity: 0 }}
        >
          AI Podcast Host · Ready to talk
        </p>

        {/* ElevenLabs widget — floats fixed to bottom of viewport */}
        <elevenlabs-convai agent-id={AGENT_ID} />

        <p
          className="mt-4 text-xs text-white/20 animate-fade-up"
          style={{ animationDelay: '160ms', opacity: 0 }}
        >
          Tap the mic button to start talking with VOX
        </p>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-8 text-xs text-white/20 tracking-wide">
        © {new Date().getFullYear()} RealTalk
      </footer>
    </main>
  );
}
