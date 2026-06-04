'use client';

import { useState } from 'react';
import { AppointmentSuggestion } from '@/types';
import { formatDate, formatTime, getDoctorColors } from '@/lib/utils';
import { X, CalendarCheck, User, Calendar, Clock, Stethoscope } from 'lucide-react';

interface Props {
  suggestion: AppointmentSuggestion;
  onConfirm: (patientName: string) => void;
  onClose: () => void;
}

export default function ConfirmModal({ suggestion, onConfirm, onClose }: Props) {
  const [name, setName] = useState('');
  const colors = getDoctorColors(suggestion.doctor.color);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className={`${colors.bg} ${colors.border} border-b rounded-t-2xl px-6 py-5 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <CalendarCheck className={`w-5 h-5 ${colors.text}`} />
            <h2 className={`font-bold text-lg ${colors.text}`}>예약 확인</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Doctor info */}
          <div className={`rounded-xl border ${colors.border} ${colors.bg} p-4`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${colors.badge}`}>
                {suggestion.doctor.name[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`font-bold ${colors.text}`}>{suggestion.doctor.name} 선생님</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${colors.badge}`}>
                    {suggestion.doctor.specialty}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{suggestion.doctor.description}</p>
              </div>
            </div>
          </div>

          {/* Appointment details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-slate-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">날짜</p>
                <p className="font-semibold text-slate-800">{formatDate(suggestion.slot.date)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-slate-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">시간</p>
                <p className="font-semibold text-slate-800">
                  {formatTime(suggestion.slot.startTime)} ~ {formatTime(suggestion.slot.endTime)}
                </p>
              </div>
            </div>
          </div>

          {/* Patient name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <User className="w-4 h-4" /> 환자 이름
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="홍길동"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
              autoFocus
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition"
            >
              취소
            </button>
            <button
              onClick={() => name.trim() && onConfirm(name.trim())}
              disabled={!name.trim()}
              className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-200 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              예약 확정
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
