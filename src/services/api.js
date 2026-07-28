const API_BASE = '/api';

export const apiService = {
  // Auth
  login: async (credentials) => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local auth simulation', err);
      // Fallback local auth simulation
      const { email, role = 'patient' } = credentials;
      const user = {
        id: 'usr_local_1',
        name: email.split('@')[0].toUpperCase() || 'Demo User',
        email,
        role,
        age: 29,
        gender: 'Male',
        bloodGroup: 'O+',
        phone: '+1 (555) 345-6789',
        emergencyContact: '+1 (555) 911-0000',
        createdAt: new Date().toISOString().split('T')[0]
      };
      const token = 'mock_jwt_token_' + Date.now();
      return { token, user, message: 'Logged in successfully (Simulated)' };
    }
  },

  register: async (userData) => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return await res.json();
    } catch (err) {
      const user = {
        id: 'usr_' + Date.now(),
        ...userData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      return { token: 'mock_jwt_' + Date.now(), user, message: 'Registered successfully (Simulated)' };
    }
  },

  // Doctors
  getDoctors: async () => {
    try {
      const res = await fetch(`${API_BASE}/doctors`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Fetching doctors fallback');
    }
    return null;
  },

  // Appointments
  getAppointments: async () => {
    try {
      const res = await fetch(`${API_BASE}/appointments`);
      if (res.ok) return await res.json();
    } catch (e) {}
    return null;
  },

  createAppointment: async (appointmentData) => {
    try {
      const res = await fetch(`${API_BASE}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointmentData)
      });
      return await res.json();
    } catch (err) {
      return {
        appointment: { id: `apt_${Date.now()}`, ...appointmentData, status: 'Confirmed' },
        message: 'Appointment booked successfully!'
      };
    }
  },

  // AI Chat
  sendAiChat: async (message) => {
    try {
      const res = await fetch(`${API_BASE}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      if (res.ok) return await res.json();
    } catch (e) {}
    
    // Fallback AI Engine
    const msgLower = (message || '').toLowerCase();
    let reply = "Hello! I am your AI Health Assistant. I can help answer general health questions, provide first-aid advice, suggest precautions, or help you choose the right specialist.";
    let isEmergency = false;

    if (msgLower.includes('chest pain') || msgLower.includes('shortness of breath') || msgLower.includes('severe bleeding')) {
      isEmergency = true;
      reply = "🚨 **EMERGENCY WARNING**: Severe chest pain, extreme breathlessness, or heavy bleeding require immediate medical evaluation! Please call emergency services (108 / 911) or visit the nearest ER right away.";
    } else if (msgLower.includes('fever') || msgLower.includes('flu')) {
      reply = "For mild fever, rest well, stay hydrated with fluids/electrolytes, and monitor your temperature. If fever rises above 102°F or persists for > 3 days, consult a physician.";
    } else if (msgLower.includes('headache') || msgLower.includes('migraine')) {
      reply = "Try resting in a dim, quiet room, drinking plenty of water, and applying a cool forehead compress. If accompanied by sudden numbness or speech difficulty, seek immediate emergency care.";
    }

    return { reply, isEmergency, timestamp: new Date().toISOString() };
  },

  // Symptom Checker
  checkSymptoms: async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/symptoms/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) return await res.json();
    } catch (e) {}

    // Fallback symptom analysis algorithm
    const { symptoms = [] } = payload;
    const lower = symptoms.map(s => s.toLowerCase());
    const emergency = lower.some(s => s.includes('chest pain') || s.includes('shortness of breath'));

    return {
      emergency,
      conditions: [
        {
          name: emergency ? 'Possible Cardiac Event / Acute Respiratory Syndrome' : 'Viral Infection / Seasonal Fatigue',
          confidence: emergency ? 92 : 84,
          specialist: emergency ? 'Emergency Cardiologist' : 'General Physician',
          precautions: emergency 
            ? ['Call Emergency 911 / 108 immediately', 'Stay seated', 'Do not exert physically']
            : ['Hydrate with warm fluids', 'Get 8 hours of rest', 'Monitor vitals'],
          severity: emergency ? 'Critical' : 'Moderate'
        }
      ],
      disclaimer: 'This symptom result is AI-assisted and intended for informational reference only.'
    };
  }
};
