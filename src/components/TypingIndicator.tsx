import { Bot } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full flex-shrink-0 bg-slate-200 flex items-center justify-center">
        <Bot className="w-4 h-4 text-slate-600" />
      </div>
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0s_infinite]" />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0.2s_infinite]" />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-[pulseDot_1.4s_ease-in-out_0.4s_infinite]" />
      </div>
    </div>
  );
}
