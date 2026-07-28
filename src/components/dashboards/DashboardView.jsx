import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { PatientDashboard } from './patient/PatientDashboard';
import { DoctorDashboard } from './doctor/DoctorDashboard';
import { AdminDashboard } from './admin/AdminDashboard';

export const DashboardView = () => {
  const { user } = useAuth();

  if (user?.role === 'doctor') {
    return <DoctorDashboard />;
  }

  if (user?.role === 'admin') {
    return <AdminDashboard />;
  }

  return <PatientDashboard />;
};
