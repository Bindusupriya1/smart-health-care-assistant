import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useHealthData } from '../../../context/HealthDataContext';
import { 
  User, 
  Calendar, 
  Pill, 
  FileText, 
  Activity, 
  Droplet, 
  Footprints, 
  Heart, 
  Plus, 
  Clock, 
  ArrowRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

export const PatientDashboard = () => {
  const { user, updateProfile } = useAuth();
  const { appointments, medicines, healthRecords, waterIntake, stepsCount, setActiveTab } = useHealthData();

  const upcomingApts = appointments.filter(a => a.status === 'Confirmed');

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck size={16} /> Patient Health Dashboard
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Welcome back, {user?.name || 'Alex Johnson'}! 👋</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Here is your daily medical overview, upcoming consultations, medication checklists, and vitals stats.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('appointments')}
            className="px-4 py-2.5 bg-emerald-400 text-slate-950 hover:bg-emerald-300 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
          >
            <Plus size={16} /> Book Appointment
          </button>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Appointments Summary */}
        <div 
          onClick={() => setActiveTab('appointments')}
          className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
        >
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Calendar size={20} />
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-full">
              {upcomingApts.length} Active
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Upcoming Consults</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {upcomingApts.length > 0 ? upcomingApts[0].doctorName : 'None'}
          </p>
        </div>

        {/* Medicines Summary */}
        <div 
          onClick={() => setActiveTab('medicines')}
          className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
        >
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
              <Pill size={20} />
            </div>
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 px-2.5 py-1 rounded-full">
              {medicines.length} Prescriptions
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Daily Medication</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {medicines.length} Scheduled
          </p>
        </div>

        {/* Water Tracker Summary */}
        <div 
          onClick={() => setActiveTab('water')}
          className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
        >
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
              <Droplet size={20} />
            </div>
            <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950 px-2.5 py-1 rounded-full">
              {waterIntake} ml
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Water Intake Goal</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {Math.round((waterIntake / 2500) * 100)}% Logged
          </p>
        </div>

        {/* Steps Summary */}
        <div 
          onClick={() => setActiveTab('steps')}
          className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
        >
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Footprints size={20} />
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
              {stepsCount} steps
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase">Step Counter</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {Math.round((stepsCount / 10000) * 100)}% Goal
          </p>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upcoming Appointments & Vitals */}
        <div className="lg:col-span-8 space-y-6">
          {/* Upcoming Appointments Widget */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" />
                <span>Upcoming Appointments ({upcomingApts.length})</span>
              </h3>
              <button
                onClick={() => setActiveTab('appointments')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                View All →
              </button>
            </div>

            {upcomingApts.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">No upcoming consultations booked.</p>
            ) : (
              <div className="space-y-3">
                {upcomingApts.slice(0, 2).map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{apt.doctorName}</h4>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{apt.specialty}</p>
                      <p className="text-xs text-slate-400 mt-1">📅 {apt.date} at {apt.timeSlot} ({apt.type})</p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 font-bold text-xs rounded-full">
                      Confirmed
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Vitals Summary Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Heart size={18} className="text-rose-500" />
              <span>Live Patient Vitals Summary</span>
            </h3>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 bg-rose-50 dark:bg-slate-900 rounded-2xl border border-rose-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-400">Heart Rate</p>
                <p className="text-2xl font-black text-rose-600 dark:text-rose-400">72 <span className="text-xs">BPM</span></p>
                <span className="text-[10px] text-emerald-600 font-bold">Normal Rhythm</span>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-400">Blood Pressure</p>
                <p className="text-2xl font-black text-blue-600 dark:text-blue-400">120/80</p>
                <span className="text-[10px] text-emerald-600 font-bold">Optimal</span>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-slate-900 rounded-2xl border border-amber-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-400">Blood Sugar</p>
                <p className="text-2xl font-black text-amber-600 dark:text-amber-400">95 <span className="text-xs">mg/dL</span></p>
                <span className="text-[10px] text-emerald-600 font-bold">Fasting Target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Summary & Medical Vault Quick Access */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
              Patient Profile Card
            </h3>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-black text-lg flex items-center justify-center shadow">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{user?.name}</h4>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl text-xs space-y-1.5">
              <div className="flex justify-between"><span className="text-slate-400">Age / Gender:</span> <strong className="text-slate-900 dark:text-white">{user?.age || 28} yrs / {user?.gender || 'Male'}</strong></div>
              <div className="flex justify-between"><span className="text-slate-400">Blood Group:</span> <strong className="text-emerald-600 dark:text-emerald-400">{user?.bloodGroup || 'O+'}</strong></div>
              <div className="flex justify-between"><span className="text-slate-400">Emergency SOS:</span> <strong className="text-rose-500">{user?.emergencyContact || '+1 (555) 999-0000'}</strong></div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <FileText size={18} className="text-rose-500" />
                <span>Recent PDF Reports ({healthRecords.length})</span>
              </h3>
              <button
                onClick={() => setActiveTab('records')}
                className="text-xs font-bold text-rose-500 hover:underline"
              >
                Vault →
              </button>
            </div>

            <div className="space-y-2">
              {healthRecords.slice(0, 2).map((rec) => (
                <div key={rec.id} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-slate-100">{rec.title}</h5>
                    <p className="text-[10px] text-slate-400">{rec.date}</p>
                  </div>
                  <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">{rec.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
