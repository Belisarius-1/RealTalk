'use client';

interface WaveformProps {
  isSpeaking: boolean;
}

const BARS = 28;

export default function Waveform({ isSpeaking }: WaveformProps) {
  return (
    <div
      className="flex items-center justify-center gap-[3px]"
      style={{ height: 40, width: BARS * 7 }}
      aria-hidden="true"
    >
      {Array.from({ length: BARS }).map((_, i) => {
        // Natural-looking height distribution
        const baseHeight = [
          6, 10, 14, 18, 22, 28, 32, 28, 36, 30, 24, 32, 38, 32, 24, 30, 36, 28, 32, 28, 22, 18, 14, 10, 8, 6, 4, 3
        ][i] ?? 8;

        return (
          <div
            key={i}
            style={{
              width: 3,
              borderRadius: 99,
              background: 'var(--gold)',
              opacity: isSpeaking ? 0.7 : 0.18,
              height: isSpeaking ? baseHeight : 3,
              transformOrigin: 'center',
              transition: isSpeaking
                ? 'none'
                : 'height 0.6s ease, opacity 0.6s ease',
              animation: isSpeaking
                ? `wave-bar ${0.6 + (i % 5) * 0.12}s ease-in-out ${(i * 0.04).toFixed(2)}s infinite alternate`
                : 'none',
              ['--bar-height' as string]: `${baseHeight}px`,
            }}
          />
        );
      })}
    </div>
  );
}
