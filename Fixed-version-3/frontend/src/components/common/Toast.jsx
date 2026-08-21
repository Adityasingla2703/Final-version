import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toast, hideToast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />,
    info: <Info className="w-4 h-4 text-indigo-600 shrink-0" />
  };

  const borderStyles = {
    success: 'border-emerald-200',
    error: 'border-rose-200',
    info: 'border-indigo-200'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-200">
      <div className={`flex items-center gap-3 px-4 py-3 bg-white border rounded-xl shadow-xl text-sm text-slate-900 ${borderStyles[toast.type] || borderStyles.info}`}>
        {icons[toast.type] || icons.info}
        <p className="font-medium text-xs sm:text-sm text-slate-900">{toast.message}</p>
        <button 
          onClick={hideToast}
          className="text-slate-400 hover:text-slate-700 transition-colors ml-2 p-0.5 rounded-lg hover:bg-slate-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
