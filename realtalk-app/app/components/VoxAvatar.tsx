'use client';

import Image from 'next/image';

interface VoxAvatarProps {
  size?: number;
  isSpeaking?: boolean;
  isConnected?: boolean;
}

export default function VoxAvatar({ size = 240, isSpeaking = false, isConnected = false }: VoxAvatarProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size + 64, height: size + 64 }}>
      {/* Outermost ring — slow pulse when connected */}
      <div
        className="absolute rounded-full"
        style={{
          inset: 0,
          border: '1px solid rgba(200,184,154,0.12)',
          animation: isConnected ? 'pulse-ring 3.5s ease-in-out infinite' : 'none',
          borderRadius: '50%',
        }}
      />
      {/* Middle ring — faster pulse when speaking */}
      <div
        className="absolute rounded-full"
        style={{
          inset: 16,
          border: '1px solid rgba(200,184,154,0.08)',
          animation: isSpeaking ? 'pulse-ring 1.8s ease-in-out infinite' : 'none',
          borderRadius: '50%',
          opacity: isSpeaking ? 1 : 0.5,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Avatar image */}
      <div
        className="relative rounded-full overflow-hidden"
        style={{
          width: size,
          height: size,
          boxShadow: isSpeaking
            ? '0 0 0 1px rgba(200,184,154,0.3), 0 0 60px rgba(200,184,154,0.12), 0 32px 80px rgba(0,0,0,0.7)'
            : '0 0 0 1px rgba(200,184,154,0.15), 0 32px 80px rgba(0,0,0,0.6)',
          transition: 'box-shadow 0.5s ease',
        }}
      >
        <Image
          src="/8fc06c23-c7ca-4317-b373-0dfc5c0d7080.png"
          alt="VOX — AI Podcast Host"
          fill
          className="object-cover object-center scale-105"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.5) 100%)' }}
        />
      </div>

      {/* Live dot — only when connected */}
      {isConnected && (
        <div
          className="absolute"
          style={{ bottom: 28, right: 28 }}
        >
          <span
            className="block rounded-full"
            style={{
              width: 14,
              height: 14,
              background: isSpeaking ? '#C8B89A' : '#4ade80',
              boxShadow: isSpeaking
                ? '0 0 8px 3px rgba(200,184,154,0.5)'
                : '0 0 8px 3px rgba(74,222,128,0.45)',
              transition: 'background 0.4s ease, box-shadow 0.4s ease',
              animation: 'breathe 2.5s ease-in-out infinite',
            }}
          />
        </div>
      )}
    </div>
  );
}
