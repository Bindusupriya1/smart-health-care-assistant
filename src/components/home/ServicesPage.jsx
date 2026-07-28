import React from 'react';
import { initialServices } from '../../data/mockData';
import { useHealthData } from '../../context/HealthDataContext';
import { Stethoscope, ArrowRight } from 'lucide-react';

export const ServicesPage = () => {
  const { setActiveTab } = useHealthData();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-8 text-white shadow-xl text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold">Healthcare Services & Clinical Modules</h2>
        <p className="text-xs sm:text-sm text-blue-100 mt-2">
          Discover our full suite of AI-driven diagnostic features, virtual consultations, and health tracking tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialServices.map((srv) => (
          <div key={srv.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition space-y-4">
            <div className={`w-12 h-12 rounded-2xl ${srv.color} text-white flex items-center justify-center font-bold shadow`}>
              <Stethoscope size={24} />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{srv.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{srv.description}</p>
            <button
              onClick={() => setActiveTab('symptoms')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow transition flex items-center gap-1"
            >
              Open Tool <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
