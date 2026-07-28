import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useHealthData } from '../../../context/HealthDataContext';
import { Stethoscope, Calendar, User, FileText, CheckCircle2, Clock, Plus, ShieldCheck, Edit, Save, X } from 'lucide-react';

export const DoctorDashboard = () => {
  const { user } = useAuth();
  const { appointments, updateAppointmentStatus, addMedicine, showToast } = useHealthData();
  const [activeTab, setActiveTab] = useState('queue'); // 'queue' | 'prescription' | 'schedule'
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Digital Prescription Generator state
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('1 Tablet');
  const [medInstructions, setMedInstructions] = useState('Take after breakfast');

  // Schedule management state
  const [availability, setAvailability] = useState('Mon - Fri (09:00 AM - 04:00 PM)');

  const docAppointments = appointments.filter(a => 
    a.doctorId === user?.id || a.doctorName?.includes(user?.name) || true
  );

  const handlePrescriptionSubmit = (e) => {
    e.preventDefault();
    if (!medName.trim()) return;

    addMedicine({
      name: medName,
      dosage: medDosage,
      frequency: 'Once Daily',
      timing: ['09:00 AM'],
      instructions: medInstructions,
      remainingDays: 10
    });

    showToast(`Prescription for ${medName} assigned to patient!`, 'success');
    setMedName('');
    setSelectedPatient(null);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-emerald-600 to-blue-700 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            <Stethoscope size={16} /> Clinical Physician Desk
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{user?.name || 'Dr. Sarah Jenkins'} Dashboard</h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
            {user?.specialty || 'Cardiology Specialist'} • {user?.hospital || 'St. Jude Heart Institute'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('queue')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'queue' ? 'bg-white text-emerald-800 shadow' : 'bg-white/10 text-white'}`}
          >
            Today's Queue ({docAppointments.length})
          </button>
          <button
            onClick={() => setActiveTab('prescription')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'prescription' ? 'bg-white text-emerald-800 shadow' : 'bg-white/10 text-white'}`}
          >
            Write Prescription
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'schedule' ? 'bg-white text-emerald-800 shadow' : 'bg-white/10 text-white'}`}
          >
            Schedule
          </button>
        </div>
      </div>

      {/* TODAY'S APPOINTMENTS QUEUE */}
      {activeTab === 'queue' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center gap-2">
            <Calendar size={22} className="text-emerald-600" />
            <span>Patient Consultation Appointments</span>
          </h3>

          <div className="space-y-4">
            {docAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{apt.patientName}</h4>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-full">{apt.type}</span>
                  </div>
                  <p className="text-xs text-slate-500">Phone: {apt.patientPhone} • Time: {apt.date} ({apt.timeSlot})</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 italic">Reason: "{apt.reason}"</p>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={() => { setSelectedPatient(apt); setActiveTab('prescription'); }}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1"
                  >
                    <Plus size={14} /> Add Prescription
                  </button>

                  {apt.status === 'Confirmed' && (
                    <button
                      onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                      className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DIGITAL PRESCRIPTION GENERATOR */}
      {activeTab === 'prescription' && (
        <form onSubmit={handlePrescriptionSubmit} className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 max-w-2xl mx-auto">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center gap-2">
            <FileText size={22} className="text-emerald-600" />
            <span>Create Digital Prescription</span>
          </h3>

          <div>
            <label className="text-xs font-bold block mb-1">Target Patient</label>
            <input
              type="text"
              readOnly
              value={selectedPatient ? `${selectedPatient.patientName} (${selectedPatient.id})` : 'Alex Johnson (usr_pat_1)'}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border rounded-xl text-xs font-bold"
            />
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Medication Name</label>
            <input
              type="text"
              required
              value={medName}
              onChange={(e) => setMedName(e.target.value)}
              placeholder="e.g. Lipitor 20mg / Atorvastatin"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold block mb-1">Dosage</label>
              <input
                type="text"
                value={medDosage}
                onChange={(e) => setMedDosage(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Doctor Signature</label>
              <input
                type="text"
                readOnly
                value={user?.name || 'Dr. Sarah Jenkins (MD)'}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border rounded-xl text-xs font-bold text-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Instructions & Advice</label>
            <textarea
              rows={3}
              value={medInstructions}
              onChange={(e) => setMedInstructions(e.target.value)}
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-lg transition"
          >
            Issue Signed Prescription & Sync to Patient Vault
          </button>
        </form>
      )}

      {/* SCHEDULE MANAGEMENT */}
      {activeTab === 'schedule' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 max-w-xl mx-auto">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center gap-2">
            <Clock size={22} className="text-blue-600" />
            <span>Doctor Working Schedule</span>
          </h3>

          <div>
            <label className="text-xs font-bold block mb-1">Current Working Slot</label>
            <input
              type="text"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-bold outline-none"
            />
          </div>

          <button
            onClick={() => showToast('Schedule availability updated!', 'success')}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow transition"
          >
            Save Schedule Preferences
          </button>
        </div>
      )}
    </div>
  );
};
