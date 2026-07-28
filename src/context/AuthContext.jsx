import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('health_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_pat_1',
      name: 'Alex Johnson',
      email: 'patient@health.com',
      role: 'patient',
      age: 28,
      gender: 'Male',
      bloodGroup: 'O+',
      phone: '+1 (555) 234-5678',
      emergencyContact: '+1 (555) 999-0000',
      createdAt: '2026-01-15',
    };
  });

  const [token, setToken] = useState(() => localStorage.getItem('health_jwt_token') || 'mock_jwt_demo_token');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'forgot'

  useEffect(() => {
    if (user) {
      localStorage.setItem('health_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('health_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('health_jwt_token', token);
    } else {
      localStorage.removeItem('health_jwt_token');
    }
  }, [token]);

  const login = async (email, password, role = 'patient') => {
    const res = await apiService.login({ email, password, role });
    if (res.user) {
      setUser(res.user);
      setToken(res.token);
      setIsAuthModalOpen(false);
      return { success: true, user: res.user, message: res.message };
    }
    return { success: false, message: res.message || 'Login failed' };
  };

  const register = async (userData) => {
    const res = await apiService.register(userData);
    if (res.user) {
      setUser(res.user);
      setToken(res.token);
      setIsAuthModalOpen(false);
      return { success: true, user: res.user, message: res.message };
    }
    return { success: false, message: res.message || 'Registration failed' };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const switchDemoRole = (roleName) => {
    if (roleName === 'patient') {
      const p = {
        id: 'usr_pat_1',
        name: 'Alex Johnson',
        email: 'patient@health.com',
        role: 'patient',
        age: 28,
        gender: 'Male',
        bloodGroup: 'O+',
        phone: '+1 (555) 234-5678',
        emergencyContact: '+1 (555) 999-0000',
        createdAt: '2026-01-15',
      };
      setUser(p);
    } else if (roleName === 'doctor') {
      const d = {
        id: 'usr_doc_1',
        name: 'Dr. Sarah Jenkins',
        email: 'doctor@health.com',
        role: 'doctor',
        specialty: 'Cardiology',
        experience: '12 years',
        rating: 4.9,
        phone: '+1 (555) 876-5432',
        hospital: 'St. Jude Heart Institute',
        fee: '$120',
        createdAt: '2025-11-10',
      };
      setUser(d);
    } else if (roleName === 'admin') {
      const a = {
        id: 'usr_adm_1',
        name: 'Admin Chief',
        email: 'admin@health.com',
        role: 'admin',
        createdAt: '2025-08-01',
      };
      setUser(a);
    }
  };

  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const openAuth = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      register,
      logout,
      switchDemoRole,
      updateProfile,
      isAuthModalOpen,
      setIsAuthModalOpen,
      authMode,
      setAuthMode,
      openAuth,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
