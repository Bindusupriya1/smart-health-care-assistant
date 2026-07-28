import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Type, Eye, Check } from 'lucide-react';

export const AccessibilityBar = () => {
  const { fontSize, setFontSize, highContrast, toggleHighContrast } = useTheme();

  return (
    <div className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 py-1.5 px-4 text-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
          <Type size={14} className="text-blue-600 dark:text-blue-400" />
          <span>Accessibility Adjustments:</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Font Size controls */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 rounded-md p-1 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                fontSize === 'normal' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              A (Default)
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2 py-0.5 rounded text-[12px] font-medium transition ${
                fontSize === 'large' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              A+ (Large)
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`px-2 py-0.5 rounded text-[13px] font-medium transition ${
                fontSize === 'xlarge' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              A++ (XL)
            </button>
          </div>

          {/* High Contrast Toggle */}
          <button
            onClick={toggleHighContrast}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
              highContrast
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <Eye size={13} />
            <span>High Contrast</span>
            {highContrast && <Check size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
};
