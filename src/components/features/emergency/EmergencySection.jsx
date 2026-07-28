import React, { useState } from 'react';
import { emergencyContacts, nearbyHospitals } from '../../../data/mockData';
import { useHealthData } from '../../../context/HealthDataContext';
import { ShieldAlert, PhoneCall, MapPin, Ambulance, AlertOctagon, ExternalLink, CheckCircle2, Navigation } from 'lucide-react';

export const EmergencySection = () => {
  const { showToast } = useHealthData();
  const [sosActive, setSosActive] = useState(false);

  const triggerSOS = () => {
    setSosActive(true);
    showToast('🚨 SOS Emergency Alert Dispatched! Calling 108 / 911...', 'error');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* High Red SOS Trigger Hero */}
      <div className="bg-gradient-to-r from-rose-700 via-red-600 to-amber-600 rounded-3xl p-6 sm:p-10 text-white shadow-2xl space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
              Emergency Dispatch Center
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">One-Touch Emergency SOS</h2>
            <p className="text-xs sm:text-sm text-rose-100 max-w-xl">
              Tap the red trigger below for immediate 108 / 911 emergency hotline dispatch, ambulance routing, and trauma team notification.
            </p>
          </div>

          <button
            onClick={triggerSOS}
            className="w-full sm:w-auto px-8 py-5 bg-white text-rose-600 hover:bg-rose-50 rounded-2xl font-black text-base shadow-2xl hover:scale-105 active:scale-95 transition flex items-center justify-center gap-3 border-4 border-rose-200"
          >
            <ShieldAlert size={28} className="animate-pulse" />
            <span>TRIGGER SOS CALL</span>
          </button>
        </div>

        {sosActive && (
          <div className="bg-slate-900 text-white p-4 rounded-2xl border border-rose-500 flex items-center justify-between gap-4 animate-bounce">
            <div className="flex items-center gap-3">
              <PhoneCall size={24} className="text-rose-500 animate-spin" />
              <div>
                <h4 className="font-extrabold text-sm text-rose-400">Connecting to National Trauma Hotline (108 / 911)...</h4>
                <p className="text-xs text-slate-300">Live GPS Coordinates shared with Nearest Ambulance Dispatcher.</p>
              </div>
            </div>
            <button
              onClick={() => setSosActive(false)}
              className="px-3 py-1 bg-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-bold"
            >
              Cancel Call
            </button>
          </div>
        )}
      </div>

      {/* Emergency Helplines Grid */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
          <PhoneCall size={22} className="text-rose-600" />
          <span>Emergency Contact Helplines</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyContacts.map((contact, idx) => (
            <a
              key={idx}
              href={`tel:${contact.number}`}
              className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-rose-500 hover:shadow-md transition space-y-2 block group"
            >
              <span className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400">{contact.type}</span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-rose-600 transition">{contact.name}</h4>
              <p className="text-base font-black text-slate-800 dark:text-slate-100">{contact.number}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Nearby Hospitals */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin size={22} className="text-blue-600" />
            <span>Nearby Emergency Hospitals</span>
          </h3>
          <span className="text-xs font-bold text-slate-500">Live Location Active 📍</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nearbyHospitals.map((hosp, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 hover:shadow-md transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-extrabold rounded-full">
                    {hosp.distance}
                  </span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold rounded-full">
                    {hosp.bedsAvailable} Beds Free
                  </span>
                </div>

                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{hosp.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1">
                  <MapPin size={14} className="shrink-0 mt-0.5 text-blue-500" /> {hosp.address}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex gap-2">
                <a
                  href={`tel:${hosp.phone}`}
                  className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition text-center flex items-center justify-center gap-1 shadow"
                >
                  <PhoneCall size={13} /> Call ER
                </a>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(hosp.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1"
                >
                  <Navigation size={14} /> Map
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
