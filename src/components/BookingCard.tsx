'use client';

import { BookedAppointment } from '@/types';
import { formatDate, formatTime, getDoctorColors } from '@/lib/utils';
import { CheckCircle2, Calendar, Clock } from 'lucide-react';

interface Props {
  appointment: BookedAppointment;
}

export default function BookingCard({ appointment }: Props) {
  const colors = getDoctorColors(appointment.doctor.color);

  return (
    <div className={`mt-3 rounded-xl border ${colors.border} overflow-hidden animate-slide-up`}>
      <div className={`${colors.bg} px-4 py-3 flex items-center gap-2`}>
        <CheckCircle2 className={`w-5 h-5 ${colors.text}`} />
        <span className={`font-bold text-sm ${colors.text}`}>예약이 확정되었습니다!</span>
      </div>
      <div className="bg-white px-4 py-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">환자명</span>
          <span className="font-semibold text-slate-800">{appointment.patientName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">진료과</span>
          <span className="font-semibold text-slate-800">{appointment.doctor.specialty}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">담당의</span>
          <span className="font-semibold text-slate-800">{appointment.doctor.name} 선생님</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />날짜</span>
          <span className="font-semibold text-slate-800">{formatDate(appointment.slot.date)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />시간</span>
          <span className="font-semibold text-slate-800">
            {formatTime(appointment.slot.startTime)}
          </span>
        </div>
      </div>
    </div>
  );
}
