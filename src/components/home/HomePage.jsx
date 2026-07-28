import React, { useState } from 'react';
import { useHealthData } from '../../context/HealthDataContext';
import { useLanguage } from '../../context/LanguageContext';
import { initialServices, healthBlogs, faqsList } from '../../data/mockData';
import { 
  Activity, 
  Stethoscope, 
  Bot, 
  Calendar, 
  Pill, 
  ShieldCheck, 
  Heart, 
  Star, 
  ArrowRight, 
  PhoneCall, 
  FileText, 
  Users, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp,
  Droplet,
  Footprints
} from 'lucide-react';

export const HomePage = () => {
  const { setActiveTab, doctors } = useHealthData();
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-16 pb-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              24/7 AI-Powered Smart Clinical Platform
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {t('heroTitle')}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab('appointments')}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/30 transition flex items-center gap-2"
              >
                <Calendar size={18} />
                <span>{t('btnBook')}</span>
              </button>

              <button
                onClick={() => setActiveTab('ai-assistant')}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-sm rounded-xl transition flex items-center gap-2"
              >
                <Bot size={18} className="text-emerald-400" />
                <span>{t('btnAiChat')}</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-xs">
              <div>
                <p className="text-2xl font-extrabold text-white">50k+</p>
                <p className="text-slate-400 text-[11px]">Patients Assisted</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-400">120+</p>
                <p className="text-slate-400 text-[11px]">Verified Doctors</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-blue-400">99.2%</p>
                <p className="text-slate-400 text-[11px]">AI Diagnostic Accuracy</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl space-y-4 shadow-2xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                  <Stethoscope size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Smart Health Assistant</h4>
                  <p className="text-[11px] text-slate-300">Live AI Vitals & Symptom Analysis</p>
                </div>
              </div>

              {/* Sample AI response preview widget */}
              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/10 text-xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Bot size={14} /> AI Health Analysis
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  "Based on reported symptoms (Fever 101°F + Fatigue), confidence score is 88% for Seasonal Viral Infection. Recommended hydration: 2.8L water."
                </p>
                <button
                  onClick={() => setActiveTab('symptoms')}
                  className="mt-2 w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-[11px] transition"
                >
                  Run Full Symptom Check →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS HEALTH TRACKERS BAR */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => setActiveTab('symptoms')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition">
            <Stethoscope size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Symptom Checker</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">AI Condition Analysis</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('medicines')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-500 shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition">
            <Pill size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Medicine Reminders</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Dosage Alerts & Schedule</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('water')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-cyan-500 shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-110 transition">
            <Droplet size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Water Tracker</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Daily Hydration Bottle</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('steps')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition">
            <Footprints size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Step Counter</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">10,000 Daily Goal</p>
          </div>
        </div>
      </section>

      {/* HEALTHCARE SERVICES SECTION */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Our Medical Services</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Complete Digital Health Ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
            Seamlessly integrating AI diagnostics, doctor appointments, and personalized vitals tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialServices.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl ${service.color} text-white flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition`}>
                <Stethoscope size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">{service.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{service.description}</p>
              <button
                onClick={() => setActiveTab('services')}
                className="mt-4 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Learn More <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS SHOWCASE SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Certified Specialists</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Top Rated Doctors Available
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('doctors')}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            View All Doctors ({doctors.length})
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.slice(0, 3).map((doc) => (
            <div key={doc.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition">
              <div className="relative h-48 bg-slate-100 dark:bg-slate-700">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-amber-500 shadow">
                  <Star size={13} fill="currentColor" /> {doc.rating} ({doc.reviewsCount})
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{doc.name}</h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{doc.specialty}</p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{doc.qualification}</p>
                <div className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-700">
                  <span>Fee: <strong className="text-slate-900 dark:text-white">{doc.fee}</strong></span>
                  <span>Exp: <strong>{doc.experience}</strong></span>
                </div>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow transition"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HEALTH BLOG ARTICLES */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Medical Insights</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Latest Health & Wellness Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {healthBlogs.map((blog) => (
            <div key={blog.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
              <img src={blog.image} alt={blog.title} className="w-full h-40 object-cover" />
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="px-2 py-0.5 bg-blue-100 dark:bg-slate-700 text-blue-700 dark:text-blue-300 font-bold rounded-full">{blog.category}</span>
                  <span>{blog.readTime}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">{blog.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{blog.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs ACCORDION */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Got questions? We have answers.</p>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          {faqsList.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === idx && (
                <div className="p-4 bg-slate-50 dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
