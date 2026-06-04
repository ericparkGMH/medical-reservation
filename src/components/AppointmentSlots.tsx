'use client';

import { AppointmentSuggestion } from '@/types';
import { formatDate, formatTime, getDoctorColors } from '@/lib/utils';
import { Calendar, Clock, User, ChevronRight } from 'lucide-react';

interface Props {
  suggestions: AppointmentSuggestion[];
  onSelect: (suggestion: AppointmentSuggestion) => void;
}

export default function AppointmentSlots({ suggestions, onSelect }: Props) {
  if (suggestions.length === 0) {
    return (
      <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
        현재 해당 조건의 예약 가능한 시간이 없습니다. 다른 날짜나 시간대를 요청해 주세요.
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-2 animate-slide-up">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1">
        예약 가능한 시간 {suggestions.length}건
      </p>
      {suggestions.map((s) => {
        const colors = getDoctorColors(s.doctor.color);
        return (
          <button
            key={s.slot.id}
            onClick={() => onSelect(s)}
            className={`w-full text-left px-4 py-3 rounded-xl border ${colors.border} ${colors.bg} hover:shadow-md transition-all group`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold ${colors.badge}`}>
                  {s.doctor.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold text-sm ${colors.text}`}>
                      {s.doctor.name} 선생님
                    </span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${colors.badge}`}>
                      {s.doctor.specialty}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(s.slot.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTime(s.slot.startTime)}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
