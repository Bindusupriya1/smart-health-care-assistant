import React, { useState } from 'react';
import { symptomsList } from '../../../data/mockData';
import { useHealthData } from '../../../context/HealthDataContext';
import { apiService } from '../../../services/api';
import { Stethoscope, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, Activity, Info } from 'lucide-react';

export const SymptomChecker = () => {
  const { setActiveTab } = useHealthData();
  const [selectedSymptoms, setSelectedSymptoms] = useState(['sym_1']);
  const [age, setAge] = useState('28');
  const [gender, setGender] = useState('Male');
  const [duration, setDuration] = useState('1-3 days');
  const [severity, setSeverity] = useState('Moderate');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const toggleSymptom = (id) => {
    setSelectedSymptoms(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);

    const symptomNames = selectedSymptoms.map(id => symptomsList.find(s => s.id === id)?.name || id);

    const res = await apiService.checkSymptoms({
      symptoms: symptomNames,
      age: parseInt(age, 10),
      gender,
      duration,
      severity
    });

    setResults(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Stethoscope size={22} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Diagnostic Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold">Smart AI Symptom Checker</h2>
        <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
          Select symptoms and patient parameters to analyze condition probabilities, specialist recommendations, and emergency warnings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleCheck} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
            <h3 className="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center gap-2">
              <Activity size={18} className="text-blue-600" />
              <span>Step 1: Patient Parameters</span>
            </h3>

            {/* Age, Gender, Duration */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Age</label>
                <input
                  type="number"
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                >
                  <option value="< 24 Hours">&lt; 24 Hours</option>
                  <option value="1-3 days">1-3 Days</option>
                  <option value="> 1 week">&gt; 1 Week</option>
                </select>
              </div>
            </div>

            {/* Symptom Selection */}
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                Step 2: Select Experienced Symptoms ({selectedSymptoms.length} selected)
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                {symptomsList.map((symptom) => {
                  const isSelected = selectedSymptoms.includes(symptom.id);
                  return (
                    <button
                      type="button"
                      key={symptom.id}
                      onClick={() => toggleSymptom(symptom.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      <span className="truncate">{symptom.name}</span>
                      {symptom.severe && <span className="text-[10px] bg-rose-500 text-white px-1.5 py-0.2 rounded font-extrabold shrink-0">SOS</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Run Analysis Button */}
            <button
              type="submit"
              disabled={selectedSymptoms.length === 0 || loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2"
            >
              {loading ? 'Analyzing Vitals & Symptoms...' : 'Analyze Health Conditions'}
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-5">
          {results ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
              {/* Emergency Banner */}
              {results.emergency ? (
                <div className="bg-rose-500 text-white p-4 rounded-2xl shadow-lg space-y-2 animate-pulse">
                  <div className="flex items-center gap-2 font-black text-sm">
                    <ShieldAlert size={20} /> EMERGENCY WARNING DETECTED
                  </div>
                  <p className="text-xs leading-relaxed">
                    Severe symptoms detected (Chest pain / Breathlessness). Please seek emergency medical care immediately!
                  </p>
                  <button
                    onClick={() => setActiveTab('emergency')}
                    className="w-full py-2 bg-white text-rose-600 rounded-xl font-extrabold text-xs shadow hover:bg-slate-100 transition"
                  >
                    View Emergency Contacts & Hospitals →
                  </button>
                </div>
              ) : (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                  <span>AI Analysis Complete ({results.conditions.length} condition matches)</span>
                </div>
              )}

              <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
                Matched Health Conditions
              </h3>

              <div className="space-y-4">
                {results.conditions.map((cond, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{cond.name}</h4>
                        <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">Specialist: {cond.specialist}</span>
                      </div>
                      <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 rounded-full font-black text-xs">
                        {cond.confidence}% Match
                      </span>
                    </div>

                    {/* Precautions */}
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Suggested Precautions:</p>
                      <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                        {cond.precautions.map((p, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => setActiveTab('appointments')}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition"
                    >
                      Book Consult with {cond.specialist}
                    </button>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 text-center italic border-t border-slate-100 dark:border-slate-700 pt-3">
                {results.disclaimer}
              </p>
            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-8 border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-400 space-y-3">
              <Stethoscope size={40} className="mx-auto opacity-30" />
              <p className="text-sm font-semibold">Select your symptoms on the left and click "Analyze Health Conditions" to view AI diagnosis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
