import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialDoctors } from '../data/mockData';
import { apiService } from '../services/api';

const HealthDataContext = createContext();

export const HealthDataProvider = ({ children }) => {
  // Navigation View State
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'doctors' | 'ai-assistant' | 'appointments' | 'symptoms' | 'medicines' | 'records' | 'bmi' | 'water' | 'steps' | 'emergency' | 'dashboard' | 'contact' | 'blog'

  // Doctors
  const [doctors, setDoctors] = useState(initialDoctors);

  // Appointments
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('health_appointments');
    return saved ? JSON.parse(saved) : [
      {
        id: 'apt_101',
        patientId: 'usr_pat_1',
        patientName: 'Alex Johnson',
        patientPhone: '+1 (555) 234-5678',
        doctorId: 'doc_1',
        doctorName: 'Dr. Sarah Jenkins',
        specialty: 'Cardiology',
        date: '2026-08-02',
        timeSlot: '10:30 AM',
        status: 'Confirmed',
        reason: 'Annual Cardiac Checkup & BP Review',
        type: 'In-Person',
        notes: 'Please bring recent blood pressure logs.',
        createdAt: '2026-07-20',
      },
      {
        id: 'apt_102',
        patientId: 'usr_pat_1',
        patientName: 'Alex Johnson',
        patientPhone: '+1 (555) 234-5678',
        doctorId: 'doc_4',
        doctorName: 'Dr. Robert Rivera',
        specialty: 'Dermatology',
        date: '2026-07-15',
        timeSlot: '02:00 PM',
        status: 'Completed',
        reason: 'Skin Rash & Consultation',
        type: 'Video Call',
        notes: 'Prescribed topical ointment.',
        createdAt: '2026-07-10',
      }
    ];
  });

  // Medicines
  const [medicines, setMedicines] = useState(() => {
    const saved = localStorage.getItem('health_medicines');
    return saved ? JSON.parse(saved) : [
      {
        id: 'med_1',
        userId: 'usr_pat_1',
        name: 'Amoxicillin 500mg',
        dosage: '1 Capsule',
        frequency: 'Twice Daily',
        timing: ['08:00 AM', '08:00 PM'],
        instructions: 'Take after food with water',
        remainingDays: 5,
        takenToday: [true, false],
      },
      {
        id: 'med_2',
        userId: 'usr_pat_1',
        name: 'Multivitamin Complex',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        timing: ['09:00 AM'],
        instructions: 'Take with morning breakfast',
        remainingDays: 20,
        takenToday: [true],
      }
    ];
  });

  // Health Records
  const [healthRecords, setHealthRecords] = useState(() => {
    const saved = localStorage.getItem('health_records');
    return saved ? JSON.parse(saved) : [
      {
        id: 'rec_1',
        userId: 'usr_pat_1',
        title: 'Comprehensive Blood Panel',
        category: 'Lab Reports',
        date: '2026-06-10',
        doctor: 'Dr. Sarah Jenkins',
        fileSize: '1.8 MB',
        fileType: 'PDF',
        url: '#',
        notes: 'Normal cholesterol, hemoglobin 14.5 g/dL'
      },
      {
        id: 'rec_2',
        userId: 'usr_pat_1',
        title: 'Chest X-Ray Digital Scan',
        category: 'Imaging',
        date: '2026-05-04',
        doctor: 'Dr. Marcus Vance',
        fileSize: '4.2 MB',
        fileType: 'DICOM/PDF',
        url: '#',
        notes: 'Clear lung fields, no abnormalities noted.'
      }
    ];
  });

  // Water Tracker
  const [waterGoal, setWaterGoal] = useState(2500); // ml
  const [waterIntake, setWaterIntake] = useState(() => {
    const saved = localStorage.getItem('health_water_intake');
    return saved ? JSON.parse(saved) : 1250;
  });

  // Step Counter
  const [stepGoal, setStepGoal] = useState(10000);
  const [stepsCount, setStepsCount] = useState(() => {
    const saved = localStorage.getItem('health_steps');
    return saved ? JSON.parse(saved) : 6420;
  });

  // Notifications
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('health_notifications');
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif_1',
        title: 'Upcoming Appointment',
        message: 'Reminder: Doctor appointment with Dr. Sarah Jenkins on Aug 02 at 10:30 AM.',
        time: '10 mins ago',
        type: 'appointment',
        read: false
      },
      {
        id: 'notif_2',
        title: 'Medicine Due',
        message: 'Time to take Amoxicillin 500mg (8:00 PM dose).',
        time: '1 hour ago',
        type: 'medicine',
        read: false
      },
      {
        id: 'notif_3',
        title: 'Hydration Target',
        message: 'You have reached 50% of your daily water goal!',
        time: '3 hours ago',
        type: 'health',
        read: true
      }
    ];
  });

  // Toast System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('health_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('health_medicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('health_records', JSON.stringify(healthRecords));
  }, [healthRecords]);

  useEffect(() => {
    localStorage.setItem('health_water_intake', JSON.stringify(waterIntake));
  }, [waterIntake]);

  useEffect(() => {
    localStorage.setItem('health_steps', JSON.stringify(stepsCount));
  }, [stepsCount]);

  useEffect(() => {
    localStorage.setItem('health_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Appointment Actions
  const addAppointment = (data) => {
    const newApt = {
      id: `apt_${Date.now()}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString().split('T')[0],
      ...data
    };
    setAppointments(prev => [newApt, ...prev]);

    // Add notification
    addNotification({
      title: 'Appointment Booked',
      message: `Your appointment with ${data.doctorName} for ${data.date} at ${data.timeSlot} is confirmed.`,
      type: 'appointment'
    });

    showToast('Appointment booked successfully!', 'success');
  };

  const updateAppointmentStatus = (id, newStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    showToast(`Appointment status updated to ${newStatus}`, 'info');
  };

  const cancelAppointment = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a));
    showToast('Appointment has been cancelled', 'warning');
  };

  // Medicine Actions
  const addMedicine = (medData) => {
    const newMed = {
      id: `med_${Date.now()}`,
      takenToday: [false],
      ...medData
    };
    setMedicines(prev => [newMed, ...prev]);
    showToast('Medicine added to daily reminder schedule!', 'success');
  };

  const toggleMedicineTaken = (id, doseIndex) => {
    setMedicines(prev => prev.map(m => {
      if (m.id === id) {
        const updated = [...(m.takenToday || [false])];
        updated[doseIndex] = !updated[doseIndex];
        return { ...m, takenToday: updated };
      }
      return m;
    }));
    showToast('Medicine dosage updated', 'success');
  };

  // Health Record Actions
  const addHealthRecord = (recordData) => {
    const newRec = {
      id: `rec_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      ...recordData
    };
    setHealthRecords(prev => [newRec, ...prev]);
    showToast('Health report uploaded successfully!', 'success');
  };

  const deleteHealthRecord = (id) => {
    setHealthRecords(prev => prev.filter(r => r.id !== id));
    showToast('Medical report removed', 'info');
  };

  // Water Tracker Actions
  const addWater = (amount) => {
    setWaterIntake(prev => Math.min(waterGoal + 1000, prev + amount));
    showToast(`Logged +${amount} ml water intake!`, 'success');
  };

  const resetWater = () => {
    setWaterIntake(0);
    showToast('Water counter reset for the day', 'info');
  };

  // Step Tracker Actions
  const addSteps = (count) => {
    setStepsCount(prev => prev + count);
    showToast(`Logged +${count} steps!`, 'success');
  };

  // Notification Actions
  const addNotification = (notif) => {
    const item = {
      id: `notif_${Date.now()}`,
      time: 'Just now',
      read: false,
      ...notif
    };
    setNotifications(prev => [item, ...prev]);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast('Notifications cleared', 'info');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <HealthDataContext.Provider value={{
      activeTab,
      setActiveTab,
      doctors,
      appointments,
      addAppointment,
      updateAppointmentStatus,
      cancelAppointment,
      medicines,
      addMedicine,
      toggleMedicineTaken,
      healthRecords,
      addHealthRecord,
      deleteHealthRecord,
      waterGoal,
      setWaterGoal,
      waterIntake,
      addWater,
      resetWater,
      stepGoal,
      setStepGoal,
      stepsCount,
      addSteps,
      notifications,
      addNotification,
      markNotificationRead,
      clearAllNotifications,
      unreadCount,
      toast,
      showToast
    }}>
      {children}
    </HealthDataContext.Provider>
  );
};

export const useHealthData = () => useContext(HealthDataContext);
