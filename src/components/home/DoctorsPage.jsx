import React, { useState } from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { Star, Search, Calendar, Stethoscope } from 'lucide-react';

export const DoctorsPage = () => {
  const { doctors, setActiveTab } = useHealthData();
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = doctors.filter(doc => {
    const matchSpec = specialtyFilter === 'All' || doc.specialty.toLowerCase() === specialtyFilter.toLowerCase();
    const matchSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSpec && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-8 text-white shadow-xl text-center">
        <h2 className="text-3xl font-extrabold">Verified Medical Specialists</h2>
        <p className="text-xs sm:text-sm text-blue-100 mt-1">Book certified doctors across Cardiology, Neurology, Pediatrics, Dermatology & Orthopedics.</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'Psychiatry'].map(spec => (
            <button
              key={spec}
              onClick={() => setSpecialtyFilter(spec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                specialtyFilter === spec ? 'bg-blue-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search doctor or hospital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
          />
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div key={doc.id} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition space-y-4">
            <div className="relative h-48 bg-slate-100 dark:bg-slate-700">
              <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-amber-500 shadow">
                <Star size={13} fill="currentColor" /> {doc.rating} ({doc.reviewsCount})
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{doc.name}</h3>
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400">{doc.specialty}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{doc.hospital}</p>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{doc.about}</p>

              <div className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-700">
                <span>Fee: <strong className="text-slate-900 dark:text-white">{doc.fee}</strong></span>
                <span>Exp: <strong>{doc.experience}</strong></span>
              </div>

              <button
                onClick={() => setActiveTab('appointments')}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow transition flex items-center justify-center gap-1.5"
              >
                <Calendar size={15} /> Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
