import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { Footprints, Flame, Navigation, Clock, Plus, Award, CheckCircle2 } from 'lucide-react';

export const StepCounter = () => {
  const { stepGoal, setStepGoal, stepsCount, addSteps } = useHealthData();
  const [manualInput, setManualInput] = useState('');

  const distanceKm = (stepsCount * 0.000762).toFixed(2); // Avg stride
  const caloriesBurned = Math.round(stepsCount * 0.04);
  const activeMinutes = Math.round(stepsCount / 100);
  const completionPct = Math.min(100, Math.round((stepsCount / stepGoal) * 100));

  const weeklyData = [
    { day: 'Mon', steps: 8400 },
    { day: 'Tue', steps: 10200 },
    { day: 'Wed', steps: 7800 },
    { day: 'Thu', steps: 9500 },
    { day: 'Fri', steps: 11200 },
    { day: 'Sat', steps: 6420 },
    { day: 'Sun', steps: 4100 }
  ];

  const handleManualAdd = (e) => {
    e.preventDefault();
    const val = parseInt(manualInput, 10);
    if (val && val > 0) {
      addSteps(val);
      setManualInput('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-1">
            <Footprints size={16} /> Activity & Fitness Monitor
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Step Counter Dashboard</h2>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1">Track daily steps, active calorie expenditure, and weekly walking trends.</p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
          <Footprints size={32} className="animate-pulse" />
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Steps */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Footprints size={20} />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Daily Steps</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{stepsCount.toLocaleString()}</p>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${completionPct}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-400 text-right">{completionPct}% of {stepGoal.toLocaleString()} goal</p>
        </div>

        {/* Calories */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-slate-700 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
            <Flame size={20} />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Calories Burned</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{caloriesBurned} <span className="text-xs font-semibold text-slate-400">kcal</span></p>
          <p className="text-[11px] text-emerald-600 font-bold">+12% vs yesterday</p>
        </div>

        {/* Distance */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
            <Navigation size={20} />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Distance Covered</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{distanceKm} <span className="text-xs font-semibold text-slate-400">km</span></p>
          <p className="text-[11px] text-slate-400">Outdoor walk & jog</p>
        </div>

        {/* Active Time */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
            <Clock size={20} />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Active Duration</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{activeMinutes} <span className="text-xs font-semibold text-slate-400">mins</span></p>
          <p className="text-[11px] text-purple-600 font-bold">Target: 45 mins</p>
        </div>
      </div>

      {/* Weekly Activity Bar Chart Visual */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Weekly Step Trends</h3>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            Avg: 8,260 steps/day
          </span>
        </div>

        <div className="h-48 flex items-end justify-between gap-2 pt-6">
          {weeklyData.map((item, idx) => {
            const barHeightPct = Math.min(100, Math.round((item.steps / 12000) * 100));
            const isToday = item.day === 'Sat';
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-bold text-slate-400 group-hover:text-emerald-500 transition">{item.steps.toLocaleString()}</span>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-xl h-36 relative flex items-end overflow-hidden">
                  <div
                    className={`w-full transition-all duration-500 ${
                      isToday ? 'bg-gradient-to-t from-emerald-600 to-teal-400' : 'bg-blue-500/80 hover:bg-blue-600'
                    }`}
                    style={{ height: `${barHeightPct}%` }}
                  ></div>
                </div>
                <span className={`text-xs font-bold ${isToday ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Manual Step Logger */}
      <form onSubmit={handleManualAdd} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-white">Manual Step Log</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">Add steps manually from a treadmill session or smartwatch.</p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="number"
            placeholder="e.g. 1500"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            className="w-full sm:w-36 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow transition shrink-0"
          >
            + Add Steps
          </button>
        </div>
      </form>
    </div>
  );
};
