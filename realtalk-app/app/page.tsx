'use client';

import { useState, useCallback } from 'react';
import { useConversation } from '@11labs/react';
import VoxAvatar from './components/VoxAvatar';
import Waveform from './components/Waveform';

const AGENT_ID = 'agent_5701kanze3dredd9fhtjr6qxvwwj';

type View = 'hero' | 'transitioning-in' | 'conversation' | 'transitioning-out';

const VALUE_PROPS = [
  'AI-powered podcast conversations',
  'Instant insights, zero prep',
  'Feels like a real host',
];

export default function Home() {
  const [view, setView] = useState<View>('hero');

  const conversation = useConversation({
    onConnect: () => setView('conversation'),
    onDisconnect: () => {
      setView('transitioning-out');
      setTimeout(() => setView('hero'), 600);
    },
    onError: (err) => console.error('VOX error:', err),
  });

  const { status, isSpeaking } = conversation;
  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';

  const startConversation = useCallback(async () => {
    setView('transitioning-in');
    try {
      await conversation.startSession({ agentId: AGENT_ID });
    } catch (err) {
      console.error('Failed to start session:', err);
      setView('hero');
    }
  }, [conversation]);

  const endConversation = useCallback(async () => {
    await conversation.endSession();
    // onDisconnect handles transition back
  }, [conversation]);

  const showHero = view === 'hero' || view === 'transitioning-out';
  const showConversation = view === 'conversation' || view === 'transitioning-in';

  const statusLabel = isConnecting
    ? 'Connecting...'
    : isSpeaking
    ? 'Speaking...'
    : isConnected
    ? 'Listening...'
    : '';

  return (
    <main className="relative flex flex-col min-h-screen bg-[#080808] text-[#F5F0E8] overflow-hidden">

      {/* ── Ambient glow ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[900px] h-[560px] rounded-full"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,184,154,0.055) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[600px] h-[320px] rounded-full"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,184,154,0.025) 0%, transparent 70%)' }}
        />
      </div>

      {/* ════════════════════════════════
           HERO STATE
      ════════════════════════════════ */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{
          opacity: showHero ? 1 : 0,
          transform: showHero ? 'translateY(0)' : 'translateY(-40px)',
          transition: 'opacity 0.55s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1)',
          pointerEvents: showHero ? 'auto' : 'none',
          zIndex: showHero ? 10 : 5,
        }}
      >
        {/* Nav */}
        <nav className="flex items-center justify-between px-8 md:px-12 py-7 max-w-6xl mx-auto w-full">
          <span
            className="text-xs font-semibold tracking-[0.22em] uppercase"
            style={{ color: 'var(--gold)', fontFamily: 'var(--font-sora)' }}
          >
            RealTalk
          </span>
        </nav>

        {/* Hero content */}
        <section className="flex flex-col items-center justify-center flex-1 px-6 pt-4 pb-24 text-center">

          {/* Avatar */}
          <div className="animate-float mb-14">
            <VoxAvatar size={220} isSpeaking={false} isConnected={false} />
          </div>

          {/* Eyebrow */}
          <p
            className="text-xs tracking-[0.22em] uppercase mb-5 animate-fade-up"
            style={{ color: 'var(--gold-dim)', fontFamily: 'var(--font-sora)', animationDelay: '60ms', opacity: 0 }}
          >
            AI Podcast Host
          </p>

          {/* Headline */}
          <h1
            className="font-semibold tracking-tight leading-[1.06] max-w-2xl animate-fade-up"
            style={{
              fontFamily: 'var(--font-sora)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
              color: 'var(--off-white)',
              animationDelay: '130ms',
              opacity: 0,
            }}
          >
            Talk to VOX.
            <br />
            <span style={{ color: 'var(--muted)' }}>Your AI Podcast Host.</span>
          </h1>

          {/* Subheadline */}
          <p
            className="mt-6 leading-relaxed max-w-sm animate-fade-up"
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: '1.0625rem',
              color: 'var(--muted)',
              animationDelay: '210ms',
              opacity: 0,
            }}
          >
            Have real conversations.
            <br />
            Generate podcast-level insights instantly.
          </p>

          {/* CTA button */}
          <div
            className="mt-12 animate-fade-up"
            style={{ animationDelay: '300ms', opacity: 0 }}
          >
            <button
              onClick={startConversation}
              className="group inline-flex items-center gap-3 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: 'var(--off-white)',
                color: '#080808',
                fontFamily: 'var(--font-sora)',
                fontWeight: 600,
                fontSize: '0.9rem',
                letterSpacing: '0.01em',
                padding: '0.875rem 2rem',
                borderRadius: '100px',
                boxShadow: '0 0 0 1px rgba(245,240,232,0.1), 0 8px 40px rgba(200,184,154,0.1)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ opacity: 0.5 }}>
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
              Start Conversation
            </button>
          </div>

          {/* Divider + value props */}
          <div
            className="mt-20 flex flex-col items-center gap-8 animate-fade-up"
            style={{ animationDelay: '400ms', opacity: 0 }}
          >
            <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, transparent, rgba(200,184,154,0.2), transparent)' }} />
            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-10">
              {VALUE_PROPS.map((label) => (
                <span key={label} className="text-sm" style={{ color: 'var(--very-muted)', fontFamily: 'var(--font-dm-sans)' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ════════════════════════════════
           CONVERSATION STATE
      ════════════════════════════════ */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{
          opacity: showConversation ? 1 : 0,
          transform: showConversation ? 'translateY(0)' : 'translateY(60px)',
          transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          pointerEvents: showConversation ? 'auto' : 'none',
          zIndex: showConversation ? 10 : 5,
        }}
      >
        {/* Back link */}
        <div className="flex items-center justify-between px-8 md:px-12 py-7 max-w-6xl mx-auto w-full">
          <button
            onClick={endConversation}
            className="flex items-center gap-2 text-sm transition-colors duration-200"
            style={{ color: 'var(--muted)', fontFamily: 'var(--font-dm-sans)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </button>
          <span
            className="text-xs font-semibold tracking-[0.22em] uppercase"
            style={{ color: 'var(--gold)', fontFamily: 'var(--font-sora)' }}
          >
            RealTalk
          </span>
        </div>

        {/* Conversation center */}
        <section className="flex flex-col items-center justify-center flex-1 px-6 pb-20 text-center">

          {/* Avatar with reactive rings */}
          <div style={{ animation: isConnected ? 'float 7s ease-in-out infinite' : 'none' }}>
            <VoxAvatar size={240} isSpeaking={isSpeaking} isConnected={isConnected} />
          </div>

          {/* VOX name */}
          <h2
            className="mt-8 font-semibold tracking-tight"
            style={{ fontFamily: 'var(--font-sora)', fontSize: '1.5rem', color: 'var(--off-white)' }}
          >
            VOX
          </h2>

          {/* Status label */}
          <div className="mt-2 h-6 flex items-center justify-center">
            <p
              className="text-sm transition-all duration-300"
              style={{
                fontFamily: 'var(--font-dm-sans)',
                color: isSpeaking ? 'var(--gold)' : 'var(--muted)',
                opacity: statusLabel ? 1 : 0,
                letterSpacing: '0.05em',
              }}
            >
              {statusLabel}
            </p>
          </div>

          {/* Waveform */}
          <div className="mt-6">
            <Waveform isSpeaking={isSpeaking} />
          </div>

          {/* End conversation button */}
          <div className="mt-14">
            <button
              onClick={endConversation}
              className="flex items-center justify-center transition-all duration-200 hover:scale-[1.06] active:scale-[0.95]"
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171',
                boxShadow: '0 0 24px rgba(239,68,68,0.08)',
              }}
              aria-label="End conversation"
            >
              {/* Phone hang-up icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
            </button>
            <p
              className="mt-3 text-xs"
              style={{ color: 'var(--very-muted)', fontFamily: 'var(--font-dm-sans)' }}
            >
              End Conversation
            </p>
          </div>
        </section>
      </div>

      {/* ── Footer ── */}
      <footer
        className="relative z-20 text-center pb-7 text-xs tracking-widest uppercase"
        style={{ color: 'var(--very-muted)', fontFamily: 'var(--font-sora)' }}
      >
        © {new Date().getFullYear()} RealTalk
      </footer>
    </main>
  );
}
