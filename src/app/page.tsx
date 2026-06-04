'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ChatInterface from '@/components/ChatInterface';
import ApiKeySetup from '@/components/ApiKeySetup';

export default function Home() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const envKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
    const storedKey = localStorage.getItem('openrouter_api_key');

    if (envKey) {
      setApiKey(envKey);
    } else if (storedKey) {
      setApiKey(storedKey);
    }
    setMounted(true);
  }, []);

  function handleApiKeySubmit(key: string) {
    localStorage.setItem('openrouter_api_key', key);
    setApiKey(key);
  }

  function handleResetKey() {
    localStorage.removeItem('openrouter_api_key');
    setApiKey(null);
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0s_infinite]" />
          <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0.2s_infinite]" />
          <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0.4s_infinite]" />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      {!apiKey ? (
        <ApiKeySetup onSubmit={handleApiKeySubmit} />
      ) : (
        <ChatInterface apiKey={apiKey} onResetKey={handleResetKey} />
      )}
    </main>
  );
}
