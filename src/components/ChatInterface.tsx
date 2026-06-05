'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage, AppointmentSuggestion, BookedAppointment } from '@/types';
import { callOpenRouter, SYSTEM_PROMPT, OpenRouterMessage } from '@/lib/openrouter';
import { getAvailableSlots } from '@/lib/mockSchedule';
import { genId, parseAppointmentRequest, stripAppointmentTag } from '@/lib/utils';
import ChatMessageBubble from './ChatMessage';
import TypingIndicator from './TypingIndicator';
import ConfirmModal from './ConfirmModal';
import { Send, RefreshCw, CalendarDays } from 'lucide-react';
import confetti from 'canvas-confetti';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `안녕하세요! 좋은문화병원 예약 도우미입니다 😊

진료 예약을 도와드리겠습니다. 불편하신 증상이나 원하시는 진료과를 말씀해 주세요.

예) "요즘 소화가 안 되고 속이 불편해요"
예) "피부에 발진이 생겼는데 피부과 예약하고 싶어요"
예) "다음 주 오전에 이비인후과 예약 가능한가요?"`,
  timestamp: new Date(),
};

const QUICK_MSGS = [
  '내과 예약하고 싶어요',
  '감기 증상이 있어요',
  '피부과 상담받고 싶어요',
  '내일 오전 예약 가능한가요?',
];

interface Props {
  apiKey: string;
  onResetKey: () => void;
}

export default function ChatInterface({ apiKey, onResetKey }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingSuggestion, setPendingSuggestion] = useState<AppointmentSuggestion | null>(null);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const buildHistory = useCallback((msgs: ChatMessage[]): OpenRouterMessage[] => {
    return msgs
      .filter(m => m.id !== 'welcome')
      .map(m => ({ role: m.role, content: m.content }));
  }, []);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    setError('');

    const userMsg: ChatMessage = {
      id: genId(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const history = buildHistory(newMessages);
      const fullHistory: OpenRouterMessage[] = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
      ];

      const raw = await callOpenRouter(fullHistory, apiKey);
      const request = parseAppointmentRequest(raw);
      const cleanContent = stripAppointmentTag(raw);

      let suggestions: AppointmentSuggestion[] | undefined;

      if (request) {
        const slots = getAvailableSlots(
          request.specialty,
          request.preferredDate,
          request.preferredTime
        );
        suggestions = slots;
      }

      const assistantMsg: ChatMessage = {
        id: genId(),
        role: 'assistant',
        content: cleanContent,
        timestamp: new Date(),
        suggestions,
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (e: unknown) {
      const errMsg = e instanceof Error ? e.message : '알 수 없는 오류';
      setError(`오류: ${errMsg}`);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSelectSlot(suggestion: AppointmentSuggestion) {
    setPendingSuggestion(suggestion);
  }

  function handleConfirm(patientName: string) {
    if (!pendingSuggestion) return;

    const booked: BookedAppointment = {
      id: genId(),
      patientName,
      slot: pendingSuggestion.slot,
      doctor: pendingSuggestion.doctor,
      symptoms: '',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('booked_appointments') || '[]');
      localStorage.setItem('booked_appointments', JSON.stringify([...existing, booked]));
    } catch {
      // ignore storage errors
    }

    const confirmMsg: ChatMessage = {
      id: genId(),
      role: 'assistant',
      content: `${patientName} 고객님, 예약이 완료되었습니다!\n\n진료 당일 10분 전에 내원해 주시면 더욱 원활한 진료가 가능합니다. 궁금한 점이 있으시면 언제든지 문의해 주세요 😊`,
      timestamp: new Date(),
      bookedAppointment: booked,
    };

    setMessages(prev => [...prev, confirmMsg]);
    setPendingSuggestion(null);

    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { x: 0.1, y: 0.7 }, angle: 60 }), 200);
    setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { x: 0.9, y: 0.7 }, angle: 120 }), 200);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function resetChat() {
    setMessages([{ ...WELCOME_MESSAGE, timestamp: new Date() }]);
    setError('');
  }

  return (
    <div className="flex flex-col h-[calc(100vh-72px)] max-w-2xl mx-auto">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays className="w-4 h-4 text-blue-500" />
          <span>좋은문화병원 AI 예약 시스템</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetChat}
            className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-100 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> 새 대화
          </button>
          <button
            onClick={onResetKey}
            className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1 rounded-lg hover:bg-slate-100 transition"
          >
            키 변경
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {messages.map(msg => (
          <ChatMessageBubble key={msg.id} message={msg} onSelectSlot={handleSelectSlot} />
        ))}
        {loading && <TypingIndicator />}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl animate-fade-in">
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {QUICK_MSGS.map(q => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 pb-4">
        <div className="flex items-end gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="증상이나 예약 내용을 입력하세요..."
            rows={1}
            className="flex-1 resize-none text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent leading-relaxed max-h-32"
            style={{ minHeight: '24px' }}
            onInput={e => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = `${Math.min(target.scrollHeight, 128)}px`;
            }}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-200 flex items-center justify-center transition flex-shrink-0"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
        <p className="text-xs text-slate-400 text-center mt-2">
          Enter로 전송 · Shift+Enter로 줄바꿈
        </p>
      </div>

      {/* Confirm modal */}
      {pendingSuggestion && (
        <ConfirmModal
          suggestion={pendingSuggestion}
          onConfirm={handleConfirm}
          onClose={() => setPendingSuggestion(null)}
        />
      )}
    </div>
  );
}
