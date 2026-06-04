'use client';

import { ChatMessage } from '@/types';
import AppointmentSlots from './AppointmentSlots';
import BookingCard from './BookingCard';
import { AppointmentSuggestion } from '@/types';
import { Bot, User } from 'lucide-react';

interface Props {
  message: ChatMessage;
  onSelectSlot: (suggestion: AppointmentSuggestion) => void;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
}

export default function ChatMessageBubble({ message, onSelectSlot }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center
        ${isUser ? 'bg-blue-600' : 'bg-slate-200'}`}>
        {isUser
          ? <User className="w-4 h-4 text-white" />
          : <Bot className="w-4 h-4 text-slate-600" />
        }
      </div>

      {/* Bubble + extras */}
      <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
            ${isUser
              ? 'bg-blue-600 text-white rounded-tr-sm'
              : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-tl-sm'
            }`}
        >
          {message.content}
        </div>

        {/* Appointment suggestions */}
        {message.suggestions && message.suggestions.length >= 0 && (
          <div className="w-full">
            <AppointmentSlots suggestions={message.suggestions} onSelect={onSelectSlot} />
          </div>
        )}

        {/* Booking confirmation card */}
        {message.bookedAppointment && (
          <div className="w-full">
            <BookingCard appointment={message.bookedAppointment} />
          </div>
        )}

        <span className="text-xs text-slate-400 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
