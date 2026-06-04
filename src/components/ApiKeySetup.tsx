'use client';

import { useState } from 'react';
import { KeyRound, ArrowRight, ExternalLink } from 'lucide-react';

interface Props {
  onSubmit: (key: string) => void;
}

export default function ApiKeySetup({ onSubmit }: Props) {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = key.trim();
    if (!trimmed.startsWith('sk-')) {
      setError('올바른 OpenRouter API 키를 입력해주세요 (sk-로 시작)');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('https://openrouter.ai/api/v1/models', {
        headers: { Authorization: `Bearer ${trimmed}` },
      });
      if (!res.ok) throw new Error('인증 실패');
      onSubmit(trimmed);
    } catch {
      setError('API 키 인증에 실패했습니다. 키를 확인해주세요.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-72px)] px-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <KeyRound className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">OpenRouter API 키 설정</h2>
            <p className="text-sm text-slate-500 mt-2 text-center">
              진료 예약 AI를 사용하려면 OpenRouter API 키가 필요합니다
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                API 키
              </label>
              <input
                type="password"
                value={key}
                onChange={e => setKey(e.target.value)}
                placeholder="sk-or-..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-mono transition"
                required
              />
              {error && (
                <p className="text-red-500 text-xs mt-1.5">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !key}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <span className="flex gap-1">
                  <span className="w-2 h-2 bg-white rounded-full animate-[pulseDot_1.4s_ease-in-out_0s_infinite]" />
                  <span className="w-2 h-2 bg-white rounded-full animate-[pulseDot_1.4s_ease-in-out_0.2s_infinite]" />
                  <span className="w-2 h-2 bg-white rounded-full animate-[pulseDot_1.4s_ease-in-out_0.4s_infinite]" />
                </span>
              ) : (
                <>시작하기 <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 text-center">
              API 키는 브라우저에만 저장되며 서버로 전송되지 않습니다.
              <br />
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline inline-flex items-center gap-0.5 mt-1"
              >
                OpenRouter에서 키 발급받기 <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
