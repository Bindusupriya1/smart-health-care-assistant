import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { useAuth } from '../../../context/AuthContext';
import { Calendar, Clock, User, Stethoscope, CheckCircle2, AlertCircle, Plus, FileText, X } from 'lucide-react';

export const AppointmentManager = () => {
  const { doctors, appointments, addAppointment, cancelAppointment, showToast } = useHealthData();
  const { user } = useAuth();

  const [activeSubTab, setActiveSubTab] = useState('list'); // 'list' | 'book'
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [date, setDate] = useState('2026-08-05');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [reason, setReason] = useState('');
  const [visitType, setVisitType] = useState('In-Person');
  const [confirmedModal, setConfirmedModal] = useState(null);

  const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'Psychiatry'];

  const filteredDoctors = selectedSpecialty === 'All'
    ? doctors
    : doctors.filter(d => d.specialty.toLowerCase() === selectedSpecialty.toLowerCase());

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!selectedDoctor) {
      showToast('Please select a doctor first!', 'warning');
      return;
    }

    const newApt = {
      patientId: user?.id || 'usr_pat_1',
      patientName: user?.name || 'Alex Johnson',
      patientPhone: user?.phone || '+1 (555) 234-5678',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date,
      timeSlot,
      reason: reason || 'General Healthcare Consultation',
      type: visitType,
      notes: `Consultation fee: ${selectedDoctor.fee}`
    };

    addAppointment(newApt);
    setConfirmedModal(newApt);
    setActiveSubTab('list');
    setSelectedDoctor(null);
    setReason('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar size={16} /> Clinical Scheduling Platform
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Appointment Management</h2>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">Book, reschedule, or manage your doctor consultations with ease.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('list')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'list' ? 'bg-white text-blue-700 shadow' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            My Appointments ({appointments.length})
          </button>

          <button
            onClick={() => setActiveSubTab('book')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'book' ? 'bg-emerald-400 text-slate-950 shadow' : 'bg-emerald-500 text-white hover:bg-emerald-600'
            }`}
          >
            <Plus size={16} /> Book Appointment
          </button>
        </div>
      </div>

      {/* BOOK APPOINTMENT WIZARD */}
      {activeSubTab === 'book' ? (
        <form onSubmit={handleBookSubmit} className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center gap-2">
            <Stethoscope size={22} className="text-blue-600" />
            <span>Book New Consultation</span>
          </h3>

          {/* Step 1: Select Specialty */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              1. Select Medical Specialization
            </label>
            <div className="flex flex-wrap gap-2">
              {specialties.map(spec => (
                <button
                  type="button"
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    selectedSpecialty === spec
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Doctor */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              2. Choose Doctor ({filteredDoctors.length} available)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredDoctors.map(doc => {
                const isSelected = selectedDoctor?.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoctor(doc)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-md ring-2 ring-emerald-500'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-blue-400'
                    }`}
                  >
                    <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div className="truncate">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">{doc.name}</h4>
                      <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">{doc.specialty}</p>
                      <p className="text-[10px] text-slate-400">Fee: {doc.fee}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Date, Time & Visit Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Time Slot</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold outline-none"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Consultation Type</label>
              <select
                value={visitType}
                onChange={(e) => setVisitType(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold outline-none"
              >
                <option value="In-Person">In-Person Hospital Visit</option>
                <option value="Video Call">Secure Video Consultation</option>
              </select>
            </div>
          </div>

          {/* Step 4: Visit Reason */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Reason for Visit / Symptoms</label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Describe symptoms, health concerns, or routine checkup reason..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold rounded-xl text-xs shadow-lg transition"
          >
            Confirm & Reserve Appointment Slot
          </button>
        </form>
      ) : (
        /* APPOINTMENT LIST VIEW */
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center text-slate-400 border border-slate-200 dark:border-slate-700">
              <Calendar size={48} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm font-semibold">No appointments scheduled yet.</p>
              <button
                onClick={() => setActiveSubTab('book')}
                className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl shadow"
              >
                Book Your First Appointment
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">ID: {apt.id}</span>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{apt.doctorName}</h4>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{apt.specialty}</p>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase ${
                      apt.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : apt.status === 'Completed'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}>
                      {apt.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-blue-500" />
                      <span>{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-emerald-500" />
                      <span>{apt.timeSlot}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    "{apt.reason}" ({apt.type})
                  </p>

                  {apt.status === 'Confirmed' && (
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => cancelAppointment(apt.id)}
                        className="w-full py-2 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 rounded-xl text-xs font-bold transition"
                      >
                        Cancel Appointment
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CONFIRMATION SLIP MODAL */}
      {confirmedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-500 mx-auto flex items-center justify-center">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Appointment Confirmed!</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Digital Slip # {confirmedModal.id}</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl text-left text-xs space-y-2 border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-400">Doctor:</span>
                <strong className="text-slate-900 dark:text-white">{confirmedModal.doctorName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date & Time:</span>
                <strong className="text-slate-900 dark:text-white">{confirmedModal.date} at {confirmedModal.timeSlot}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Patient:</span>
                <strong className="text-slate-900 dark:text-white">{confirmedModal.patientName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Mode:</span>
                <strong className="text-emerald-600 dark:text-emerald-400">{confirmedModal.type}</strong>
              </div>
            </div>

            <button
              onClick={() => setConfirmedModal(null)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition"
            >
              Done & View Appointments
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
