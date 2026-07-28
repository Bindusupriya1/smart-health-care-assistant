import React, { useState } from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { Bell, X, CheckCheck, Trash2, Calendar, Pill, Activity, ShieldAlert } from 'lucide-react';

export const NotificationCenter = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, clearAllNotifications } = useHealthData();
  const [filter, setFilter] = useState('all');

  if (!isOpen) return null;

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'appointment') return n.type === 'appointment';
    if (filter === 'medicine') return n.type === 'medicine';
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'appointment': return <Calendar size={16} className="text-blue-500" />;
      case 'medicine': return <Pill size={16} className="text-purple-500" />;
      case 'emergency': return <ShieldAlert size={16} className="text-rose-500" />;
      default: return <Activity size={16} className="text-emerald-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-health-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell size={20} />
            <h3 className="font-bold text-lg">Notifications Center</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg text-white">
            <X size={20} />
          </button>
        </div>

        {/* Filters */}
        <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 overflow-x-auto text-xs">
          <div className="flex items-center gap-1">
            {['all', 'unread', 'appointment', 'medicine'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full font-semibold capitalize transition ${
                  filter === f ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={clearAllNotifications}
            className="text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 font-semibold shrink-0"
          >
            <Trash2 size={13} /> Clear
          </button>
        </div>

        {/* List */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Bell size={36} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">No notifications in this filter</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => markNotificationRead(item.id)}
                className={`p-3.5 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                  item.read
                    ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/60 opacity-80'
                    : 'bg-blue-50/60 dark:bg-slate-700/60 border-blue-200 dark:border-slate-600 shadow-sm'
                }`}
              >
                <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm shrink-0">
                  {getIcon(item.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{item.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{item.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
