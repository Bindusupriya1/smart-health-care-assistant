import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { Pill, Plus, Check, Clock, AlertTriangle, Calendar, Trash2, X } from 'lucide-react';

export const MedicineReminder = () => {
  const { medicines, addMedicine, toggleMedicineTaken, showToast } = useHealthData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('1 Tablet');
  const [frequency, setFrequency] = useState('Twice Daily');
  const [time1, setTime1] = useState('08:00 AM');
  const [time2, setTime2] = useState('08:00 PM');
  const [instructions, setInstructions] = useState('Take after meals');
  const [remainingDays, setRemainingDays] = useState(7);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addMedicine({
      name,
      dosage,
      frequency,
      timing: frequency === 'Once Daily' ? [time1] : [time1, time2],
      instructions,
      remainingDays: parseInt(remainingDays, 10) || 7
    });

    setIsModalOpen(false);
    setName('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
            <Pill size={16} /> Prescription Compliance Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Medicine Reminder & Scheduler</h2>
          <p className="text-xs sm:text-sm text-purple-100 mt-1">Never miss a dose. Track daily intake, remaining pills, and audio reminder alerts.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-white text-purple-700 hover:bg-purple-50 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 shrink-0"
        >
          <Plus size={16} /> Add Prescription Medicine
        </button>
      </div>

      {/* Daily Timeline Checklist */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <Clock size={20} className="text-purple-600" />
          <span>Today's Dosage Timeline</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medicines.map((med) => (
            <div
              key={med.id}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                    <Pill size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-900 dark:text-white">{med.name}</h4>
                    <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{med.dosage} ({med.frequency})</p>
                  </div>
                </div>

                {med.remainingDays <= 3 && (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950 text-[10px] font-bold rounded-full flex items-center gap-1">
                    <AlertTriangle size={11} /> Refill Soon ({med.remainingDays}d left)
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                "{med.instructions}"
              </p>

              {/* Dose checklist */}
              <div className="space-y-2 border-t border-slate-100 dark:border-slate-700 pt-3">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Dosage Schedule:</p>
                <div className="flex flex-wrap gap-2">
                  {med.timing.map((time, idx) => {
                    const isTaken = med.takenToday && med.takenToday[idx];
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleMedicineTaken(med.id, idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isTaken
                            ? 'bg-emerald-500 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        <Clock size={13} />
                        <span>{time}</span>
                        {isTaken ? <Check size={14} /> : <span className="text-[10px] text-slate-400">(Tap to Mark Taken)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Medicine Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Add Medicine Schedule</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Medicine Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Paracetamol 500mg"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold block mb-1">Dosage</label>
                  <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="1 Tablet"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  >
                    <option value="Once Daily">Once Daily</option>
                    <option value="Twice Daily">Twice Daily</option>
                    <option value="Three Times Daily">Three Times Daily</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Instructions</label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Take after meals with warm water"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow transition mt-2"
              >
                Save Prescription Reminder
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
