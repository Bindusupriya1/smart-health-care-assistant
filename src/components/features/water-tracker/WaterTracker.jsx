import React from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { Droplet, Plus, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';

export const WaterTracker = () => {
  const { waterGoal, setWaterGoal, waterIntake, addWater, resetWater } = useHealthData();

  const percentage = Math.min(100, Math.round((waterIntake / waterGoal) * 100));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-200 text-xs font-bold uppercase tracking-wider mb-1">
            <Droplet size={16} /> Daily Hydration Tracker
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Water Intake Dashboard</h2>
          <p className="text-xs sm:text-sm text-cyan-100 mt-1">Track your daily water goal to maintain energy, joint lubrication, and clear skin.</p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
          <Droplet size={32} className="animate-bounce" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Animated Water Bottle Graphic */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl flex flex-col items-center justify-center space-y-4">
          <div className="relative w-36 h-64 border-4 border-cyan-400 dark:border-cyan-600 rounded-3xl overflow-hidden bg-cyan-50 dark:bg-slate-900 shadow-inner flex flex-col justify-end">
            {/* Water Wave Fill */}
            <div
              className="w-full bg-gradient-to-t from-cyan-500 to-blue-400 transition-all duration-700 relative"
              style={{ height: `${percentage}%` }}
            >
              <div className="absolute top-0 inset-x-0 h-2 bg-white/40 animate-pulse"></div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-900 dark:text-white font-black text-2xl drop-shadow-md">
              <span>{percentage}%</span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-300">{waterIntake} / {waterGoal} ml</span>
            </div>
          </div>

          <div className="text-center">
            {percentage >= 100 ? (
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-full inline-flex items-center gap-1">
                <CheckCircle2 size={14} /> Daily Hydration Goal Completed! 🎉
              </span>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                {waterGoal - waterIntake} ml remaining today
              </span>
            )}
          </div>
        </div>

        {/* Quick Add Controls */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Quick Log Intake</h3>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => addWater(250)}
              className="p-4 rounded-2xl bg-cyan-50 dark:bg-slate-700 hover:bg-cyan-100 border border-cyan-200 dark:border-slate-600 transition text-center space-y-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-500 text-white mx-auto flex items-center justify-center font-bold group-hover:scale-110 transition">
                +250
              </div>
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">Glass Cup</p>
                <p className="text-[10px] text-slate-500">250 ml</p>
              </div>
            </button>

            <button
              onClick={() => addWater(500)}
              className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-700 hover:bg-blue-100 border border-blue-200 dark:border-slate-600 transition text-center space-y-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white mx-auto flex items-center justify-center font-bold group-hover:scale-110 transition">
                +500
              </div>
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">Water Bottle</p>
                <p className="text-[10px] text-slate-500">500 ml</p>
              </div>
            </button>

            <button
              onClick={() => addWater(1000)}
              className="p-4 rounded-2xl bg-indigo-50 dark:bg-slate-700 hover:bg-indigo-100 border border-indigo-200 dark:border-slate-600 transition text-center space-y-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white mx-auto flex items-center justify-center font-bold group-hover:scale-110 transition">
                +1000
              </div>
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">Large Jug</p>
                <p className="text-[10px] text-slate-500">1000 ml</p>
              </div>
            </button>
          </div>

          {/* Goal Selector */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Daily Target Goal</label>
              <select
                value={waterGoal}
                onChange={(e) => setWaterGoal(Number(e.target.value))}
                className="mt-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold outline-none"
              >
                <option value={2000}>2,000 ml (Standard)</option>
                <option value={2500}>2,500 ml (Active)</option>
                <option value={3000}>3,000 ml (High Activity)</option>
              </select>
            </div>

            <button
              onClick={resetWater}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-slate-200 transition"
            >
              <RefreshCw size={14} /> Reset Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
