'use client';

import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6 text-center">

      <h1 className="text-4xl md:text-6xl font-semibold mb-6">
        Talk to VOX — Your AI Podcast Host
      </h1>

      <p className="text-gray-400 mb-8">
        Have real conversations. Generate podcast-level insights instantly.
      </p>

      <Image
        src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80"
        alt="VOX"
        width={300}
        height={300}
        className="rounded-2xl mb-8"
      />

      <button
        onClick={() => (window.location.href = '/conversation')}
        className="bg-white text-black px-6 py-3 rounded-xl text-lg hover:bg-gray-200 transition"
      >
        Start Conversation
      </button>

    </main>
  );
}