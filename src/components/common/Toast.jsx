import React from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export const Toast = () => {
  const { toast } = useHealthData();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />,
    warning: <AlertTriangle className="text-amber-500 shrink-0" size={20} />,
    error: <XCircle className="text-rose-500 shrink-0" size={20} />,
    info: <Info className="text-blue-500 shrink-0" size={20} />
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 max-w-md">
        {icons[toast.type] || icons.info}
        <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
      </div>
    </div>
  );
};
