import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const Toast: React.FC = () => {
  const { toastMessage, dismissToast } = usePlatform();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-cyan-500/30 bg-[#0F172A]/95 px-4 py-3 text-sm font-medium text-slate-100 shadow-lg backdrop-blur-md"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
      <span>{toastMessage}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-1 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
