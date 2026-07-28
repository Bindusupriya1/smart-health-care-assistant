import React, { useState } from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { Search, X, User, Stethoscope, Bot, Calendar, Pill, FileText, Activity, ShieldAlert } from 'lucide-react';

export const GlobalSearchModal = ({ isOpen, onClose }) => {
  const { doctors, setActiveTab } = useHealthData();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const searchableModules = [
    { title: 'AI Health Assistant Chatbot', tab: 'ai-assistant', icon: Bot, desc: 'Ask general medical & first aid questions' },
    { title: 'Interactive Symptom Checker', tab: 'symptoms', icon: Stethoscope, desc: 'Analyze symptoms and get condition probabilities' },
    { title: 'Book Doctor Appointment', tab: 'appointments', icon: Calendar, desc: 'Find specialists and reserve consult slots' },
    { title: 'Medicine Tracker & Reminders', tab: 'medicines', icon: Pill, desc: 'Schedule dosage alerts and daily log' },
    { title: 'Health Records & PDF Vault', tab: 'records', icon: FileText, desc: 'Upload, view, and organize medical reports' },
    { title: 'Water Intake Tracker', tab: 'water', icon: Activity, desc: 'Monitor daily hydration bottle goal' },
    { title: 'Step Counter Dashboard', tab: 'steps', icon: Activity, desc: 'Track steps, calories, and distance' },
    { title: 'BMI Health Calculator', tab: 'bmi', icon: Activity, desc: 'Calculate BMI and get tailored health advice' },
    { title: 'Emergency SOS & Nearby Hospitals', tab: 'emergency', icon: ShieldAlert, desc: 'Quick 108/911 hotline and hospital directory' }
  ];

  const matchedModules = searchableModules.filter(m => 
    m.title.toLowerCase().includes(query.toLowerCase()) || 
    m.desc.toLowerCase().includes(query.toLowerCase())
  );

  const matchedDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.specialty.toLowerCase().includes(query.toLowerCase()) ||
    d.hospital.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl overflow-hidden flex flex-col">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
          <Search size={22} className="text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search doctors, symptoms, appointment tools, or trackers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-800 dark:text-slate-100 text-sm sm:text-base outline-none font-medium placeholder-slate-400"
          />
          <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500">
            <X size={20} />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Matched Doctors */}
          {matchedDoctors.length > 0 && (
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Doctors & Specialists</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedDoctors.map(doc => (
                  <div
                    key={doc.id}
                    onClick={() => { setActiveTab('appointments'); onClose(); }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 bg-slate-50 dark:bg-slate-900 cursor-pointer flex items-center gap-3 transition"
                  >
                    <img src={doc.image} alt={doc.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div className="truncate">
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{doc.name}</h4>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">{doc.specialty}</p>
                      <p className="text-[10px] text-slate-400 truncate">{doc.hospital}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Tools */}
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Platform Features & Tools</p>
            <div className="space-y-2">
              {matchedModules.map(mod => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.tab}
                    onClick={() => { setActiveTab(mod.tab); onClose(); }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700/60 cursor-pointer flex items-center gap-3 transition"
                  >
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{mod.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{mod.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
