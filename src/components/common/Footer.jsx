import React from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { 
  Activity, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Heart,
  Calendar,
  Bot,
  Stethoscope,
  Pill,
  FileText
} from 'lucide-react';

export const Footer = () => {
  const { setActiveTab } = useHealthData();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-lg">
                <Activity size={24} />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                HealthPulse <span className="text-emerald-400">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Smart AI Healthcare Assistant & Clinical Management Platform. Empowers patients, doctors, and hospital administrators with real-time AI diagnostic tools, virtual consultations, and health trackers.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/80 text-emerald-400 border border-emerald-800 rounded-full text-xs font-semibold">
                <ShieldCheck size={14} /> HIPAA Compliant Architecture
              </span>
            </div>
          </div>

          {/* Quick Modules */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Modules</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-emerald-400 transition">Home Landing</button></li>
              <li><button onClick={() => setActiveTab('ai-assistant')} className="hover:text-emerald-400 transition flex items-center gap-1">AI Chatbot Assistant <span className="bg-blue-600 text-white text-[9px] px-1.5 rounded">AI</span></button></li>
              <li><button onClick={() => setActiveTab('symptoms')} className="hover:text-emerald-400 transition">Symptom Checker</button></li>
              <li><button onClick={() => setActiveTab('appointments')} className="hover:text-emerald-400 transition">Book Appointments</button></li>
              <li><button onClick={() => setActiveTab('doctors')} className="hover:text-emerald-400 transition">Certified Doctors</button></li>
              <li><button onClick={() => setActiveTab('emergency')} className="text-rose-400 hover:underline font-semibold">Emergency SOS Call</button></li>
            </ul>
          </div>

          {/* Health Tools */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Health Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActiveTab('medicines')} className="hover:text-emerald-400 transition">Medicine Reminders</button></li>
              <li><button onClick={() => setActiveTab('records')} className="hover:text-emerald-400 transition">Medical Vault (PDF)</button></li>
              <li><button onClick={() => setActiveTab('water')} className="hover:text-emerald-400 transition">Water Intake Tracker</button></li>
              <li><button onClick={() => setActiveTab('steps')} className="hover:text-emerald-400 transition">Step Counter</button></li>
              <li><button onClick={() => setActiveTab('bmi')} className="hover:text-emerald-400 transition">BMI Calculator</button></li>
              <li><button onClick={() => setActiveTab('blog')} className="hover:text-emerald-400 transition">Health Articles & Tips</button></li>
            </ul>
          </div>

          {/* Contact & Hotline */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">24/7 Helpline</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2 text-slate-300">
                <MapPin size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>450 Healthcare Boulevard, Suite 100, Medical City</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Phone size={16} className="text-emerald-400 shrink-0" />
                <a href="tel:911" className="font-bold text-rose-400 hover:underline">108 / 911 (SOS Hotline)</a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail size={16} className="text-emerald-400 shrink-0" />
                <span>support@healthpulse-ai.org</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Clock size={16} className="text-emerald-400 shrink-0" />
                <span>OPD: Mon - Sat (8:00 AM - 8:00 PM)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} HealthPulse AI. Built with ❤️ for Smart Healthcare. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-amber-500/80">⚠️ AI advice is for general info only. Consult certified physicians for diagnosis.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
