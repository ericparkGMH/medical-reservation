import { Stethoscope } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
      <div className="max-w-2xl mx-auto px-4 h-[72px] flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-sm">
          <Stethoscope className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 leading-tight text-base">진료 예약 도우미</h1>
          <p className="text-xs text-slate-400">서울 중앙 의원 · AI 자동 예약</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs text-slate-500">운영 중</span>
        </div>
      </div>
    </header>
  );
}
