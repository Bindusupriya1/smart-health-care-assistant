import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { Users, Stethoscope, Calendar, DollarSign, ShieldAlert, Star, Search, CheckCircle2, UserCheck, Trash2 } from 'lucide-react';

export const AdminDashboard = () => {
  const { doctors, appointments, showToast } = useHealthData();
  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics' | 'users' | 'doctors' | 'feedback'
  const [searchUser, setSearchUser] = useState('');

  const [usersList, setUsersList] = useState([
    { id: 'usr_pat_1', name: 'Alex Johnson', email: 'patient@health.com', role: 'patient', status: 'Active' },
    { id: 'usr_pat_2', name: 'Maria Garcia', email: 'maria@health.com', role: 'patient', status: 'Active' },
    { id: 'usr_doc_1', name: 'Dr. Sarah Jenkins', email: 'doctor@health.com', role: 'doctor', status: 'Verified' },
    { id: 'usr_doc_2', name: 'Dr. Marcus Vance', email: 'vance@health.com', role: 'doctor', status: 'Verified' }
  ]);

  const toggleUserStatus = (id) => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
    showToast('User status updated', 'info');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-indigo-700 to-blue-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert size={16} /> Platform System Control
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Administrator Dashboard</h2>
          <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
            Monitor clinical analytics, verify doctors, manage user accounts, and oversee platform feedback.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['analytics', 'users', 'doctors', 'feedback'].map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition ${
                activeTab === t ? 'bg-white text-purple-900 shadow' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ANALYTICS SECTION */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <Users size={20} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase">Total Patients</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">1,462</p>
              <span className="text-[11px] text-emerald-600 font-bold">+18% growth this month</span>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Stethoscope size={20} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase">Active Doctors</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{doctors.length}</p>
              <span className="text-[11px] text-emerald-600 font-bold">100% Verified</span>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                <Calendar size={20} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase">Appointments</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{appointments.length + 840}</p>
              <span className="text-[11px] text-purple-600 font-bold">98.4% Completion</span>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-slate-700 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <Star size={20} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase">Satisfaction Score</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">4.92 / 5.0</p>
              <span className="text-[11px] text-amber-500 font-bold">Based on 340+ reviews</span>
            </div>
          </div>
        </div>
      )}

      {/* USERS MANAGEMENT SECTION */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">Platform Users Directory</h3>
            <div className="relative w-64">
              <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search user..."
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold uppercase">
                <tr>
                  <th className="p-3">User ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y border-t border-slate-200 dark:border-slate-700">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="p-3 font-mono font-bold text-slate-400">{u.id}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{u.name}</td>
                    <td className="p-3 text-slate-500">{u.email}</td>
                    <td className="p-3 capitalize font-semibold">{u.role}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.status === 'Active' || u.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700 rounded-lg font-bold text-[11px]"
                      >
                        Toggle Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
