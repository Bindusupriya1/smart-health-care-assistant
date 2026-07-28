import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'smart_healthcare_secret_key_2026';

app.use(cors());
app.use(express.json());

// In-Memory Database / Mock Store with Seed Data
const database = {
  users: [
    {
      id: 'usr_pat_1',
      name: 'Alex Johnson',
      email: 'patient@health.com',
      passwordHash: bcrypt.hashSync('password123', 10),
      role: 'patient',
      age: 28,
      gender: 'Male',
      bloodGroup: 'O+',
      phone: '+1 (555) 234-5678',
      emergencyContact: '+1 (555) 999-0000',
      createdAt: '2026-01-15',
    },
    {
      id: 'usr_doc_1',
      name: 'Dr. Sarah Jenkins',
      email: 'doctor@health.com',
      passwordHash: bcrypt.hashSync('password123', 10),
      role: 'doctor',
      specialty: 'Cardiology',
      experience: '12 years',
      rating: 4.9,
      phone: '+1 (555) 876-5432',
      hospital: 'St. Jude Heart Institute',
      fee: '$120',
      availability: 'Mon - Fri (9:00 AM - 4:00 PM)',
      createdAt: '2025-11-10',
    },
    {
      id: 'usr_adm_1',
      name: 'Admin Chief',
      email: 'admin@health.com',
      passwordHash: bcrypt.hashSync('password123', 10),
      role: 'admin',
      createdAt: '2025-08-01',
    }
  ],
  doctors: [
    {
      id: 'doc_1',
      name: 'Dr. Sarah Jenkins',
      specialty: 'Cardiology',
      qualification: 'MD, FACC - Harvard Medical',
      experience: '12 years',
      rating: 4.9,
      reviewsCount: 142,
      fee: '$120',
      availability: 'Mon - Fri (09:00 AM - 04:00 PM)',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      hospital: 'St. Jude Heart Institute',
      about: 'Specialist in non-invasive cardiology, preventive cardiac care, and hypertension management.'
    },
    {
      id: 'doc_2',
      name: 'Dr. Marcus Vance',
      specialty: 'Neurology',
      qualification: 'MD, PhD - Johns Hopkins',
      experience: '15 years',
      rating: 4.8,
      reviewsCount: 98,
      fee: '$150',
      availability: 'Tue - Sat (10:00 AM - 05:00 PM)',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      hospital: 'Central Neuro & Spine Center',
      about: 'Focuses on stroke prevention, migraine treatments, epilepsy, and cognitive neurology.'
    },
    {
      id: 'doc_3',
      name: 'Dr. Emily Chen',
      specialty: 'Pediatrics',
      qualification: 'MD - Stanford Health',
      experience: '9 years',
      rating: 4.95,
      reviewsCount: 215,
      fee: '$90',
      availability: 'Mon - Thu (08:30 AM - 03:30 PM)',
      image: 'https://images.unsplash.com/photo-1594824813566-88855ce78c91?auto=format&fit=crop&q=80&w=400',
      hospital: 'Sunshine Children Hospital',
      about: 'Compassionate pediatric care, neonatal checkups, growth monitoring, and adolescent health.'
    },
    {
      id: 'doc_4',
      name: 'Dr. Robert Rivera',
      specialty: 'Dermatology',
      qualification: 'MD, FAAD - Mayo Clinic',
      experience: '11 years',
      rating: 4.7,
      reviewsCount: 110,
      fee: '$110',
      availability: 'Mon, Wed, Fri (11:00 AM - 06:00 PM)',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
      hospital: 'DermaCare Wellness Center',
      about: 'Specializes in clinical dermatology, acne therapy, skin cancer screening, and cosmetic care.'
    },
    {
      id: 'doc_5',
      name: 'Dr. Aris Thorne',
      specialty: 'Orthopedics',
      qualification: 'MS, FRCS - Oxford Health',
      experience: '14 years',
      rating: 4.88,
      reviewsCount: 167,
      fee: '$140',
      availability: 'Mon - Fri (10:00 AM - 04:00 PM)',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
      hospital: 'Apex Joint & Sports Rehab',
      about: 'Expert in joint replacement surgery, sports injury rehab, and arthroscopic procedures.'
    }
  ],
  appointments: [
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
  ],
  medicines: [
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
  ],
  healthRecords: [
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
  ],
  feedback: [
    {
      id: 'fb_1',
      user: 'Alex Johnson',
      email: 'patient@health.com',
      rating: 5,
      message: 'The AI Symptom Checker and easy appointment booking saved me so much time!',
      date: '2026-07-24'
    }
  ]
};

// Helper middleware for JWT check
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Authentication required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// --- AUTH ROUTES ---
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  const user = database.users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(400).json({ message: 'User not found with this email' });
  }

  const validPassword = bcrypt.compareSync(password, user.passwordHash);
  if (!validPassword) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { passwordHash, ...userData } = user;
  res.json({ token, user: userData, message: 'Login successful' });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role = 'patient', age, gender, bloodGroup, phone } = req.body;

  const existing = database.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ message: 'User already exists with this email' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role,
    age: age || 25,
    gender: gender || 'Unspecified',
    bloodGroup: bloodGroup || 'O+',
    phone: phone || '',
    emergencyContact: '',
    createdAt: new Date().toISOString().split('T')[0]
  };

  database.users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { passwordHash, ...userData } = newUser;
  res.status(201).json({ token, user: userData, message: 'Registration successful' });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = database.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { passwordHash, ...userData } = user;
  res.json({ user: userData });
});

app.put('/api/auth/profile', authenticateToken, (req, res) => {
  const index = database.users.findIndex(u => u.id === req.user.id);
  if (index === -1) return res.status(404).json({ message: 'User not found' });

  const updatedUser = { ...database.users[index], ...req.body };
  database.users[index] = updatedUser;

  const { passwordHash, ...userData } = updatedUser;
  res.json({ user: userData, message: 'Profile updated successfully' });
});

// --- DOCTOR ROUTES ---
app.get('/api/doctors', (req, res) => {
  res.json(database.doctors);
});

app.get('/api/doctors/:id', (req, res) => {
  const doctor = database.doctors.find(d => d.id === req.params.id);
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
  res.json(doctor);
});

// --- APPOINTMENTS ROUTES ---
app.get('/api/appointments', (req, res) => {
  res.json(database.appointments);
});

app.post('/api/appointments', (req, res) => {
  const newAppointment = {
    id: `apt_${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
    status: 'Confirmed',
    ...req.body
  };
  database.appointments.unshift(newAppointment);
  res.status(201).json({ appointment: newAppointment, message: 'Appointment booked successfully!' });
});

app.put('/api/appointments/:id', (req, res) => {
  const index = database.appointments.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Appointment not found' });

  database.appointments[index] = { ...database.appointments[index], ...req.body };
  res.json({ appointment: database.appointments[index], message: 'Appointment updated successfully' });
});

app.delete('/api/appointments/:id', (req, res) => {
  database.appointments = database.appointments.filter(a => a.id !== req.params.id);
  res.json({ message: 'Appointment cancelled successfully' });
});

// --- MEDICINES ROUTES ---
app.get('/api/medicines', (req, res) => {
  res.json(database.medicines);
});

app.post('/api/medicines', (req, res) => {
  const newMed = {
    id: `med_${Date.now()}`,
    userId: req.body.userId || 'usr_pat_1',
    takenToday: [false],
    ...req.body
  };
  database.medicines.unshift(newMed);
  res.status(201).json({ medicine: newMed, message: 'Medicine added to schedule' });
});

app.put('/api/medicines/:id', (req, res) => {
  const index = database.medicines.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Medicine not found' });

  database.medicines[index] = { ...database.medicines[index], ...req.body };
  res.json({ medicine: database.medicines[index] });
});

// --- HEALTH RECORDS ROUTES ---
app.get('/api/records', (req, res) => {
  res.json(database.healthRecords);
});

app.post('/api/records', (req, res) => {
  const newRecord = {
    id: `rec_${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  database.healthRecords.unshift(newRecord);
  res.status(201).json({ record: newRecord, message: 'Medical record uploaded successfully' });
});

// --- SYMPTOM CHECKER API ---
app.post('/api/symptoms/check', (req, res) => {
  const { symptoms = [], age, gender } = req.body;

  let emergency = false;
  let conditions = [];

  const lowerSymptoms = symptoms.map(s => s.toLowerCase());

  if (lowerSymptoms.includes('chest pain') || lowerSymptoms.includes('difficulty breathing') || lowerSymptoms.includes('severe bleeding')) {
    emergency = true;
    conditions.push({
      name: 'Possible Cardiac / Acute Respiratory Distress',
      confidence: 94,
      specialist: 'Emergency Cardiologist / ER Trauma Unit',
      precautions: ['Call 911 / 108 Emergency immediately', 'Keep calm and rest in a comfortable position', 'Do not try to walk or exert physical effort'],
      severity: 'Critical'
    });
  }

  if (lowerSymptoms.includes('fever') || lowerSymptoms.includes('cough') || lowerSymptoms.includes('fatigue')) {
    conditions.push({
      name: 'Viral Respiratory Infection / Influenza',
      confidence: 85,
      specialist: 'General Physician / Pulmonologist',
      precautions: ['Stay well hydrated with warm fluids', 'Rest adequately', 'Monitor body temperature periodically'],
      severity: 'Moderate'
    });
  }

  if (lowerSymptoms.includes('headache') || lowerSymptoms.includes('nausea') || lowerSymptoms.includes('sensitivity to light')) {
    conditions.push({
      name: 'Migraine / Tension Headache',
      confidence: 78,
      specialist: 'Neurologist',
      precautions: ['Rest in a quiet, dark room', 'Apply a cool compress to forehead', 'Maintain consistent sleep hygiene'],
      severity: 'Mild to Moderate'
    });
  }

  if (conditions.length === 0) {
    conditions.push({
      name: 'General Health Stress / Minor Immune Reaction',
      confidence: 65,
      specialist: 'General Physician',
      precautions: ['Drink plenty of water', 'Ensure 7-8 hours of sleep', 'Schedule a checkup if symptoms persist for > 3 days'],
      severity: 'Mild'
    });
  }

  res.json({
    emergency,
    conditions,
    disclaimer: 'This symptom evaluation is AI-generated for educational reference and does not substitute professional medical diagnosis.'
  });
});

// --- AI CHATBOT ROUTE ---
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  const msgLower = (message || '').toLowerCase();

  let reply = '';
  let isEmergency = false;

  if (msgLower.includes('chest pain') || msgLower.includes('heart attack') || msgLower.includes('breathless')) {
    isEmergency = true;
    reply = "🚨 **EMERGENCY WARNING**: Chest pain and acute shortness of breath can be signs of a medical emergency. Please call your local emergency hotline (108 / 911) or visit the nearest emergency room immediately! Do not attempt to drive yourself.";
  } else if (msgLower.includes('fever') || msgLower.includes('temperature')) {
    reply = "For a fever, ensure you get plenty of rest and drink fluids (water, clear broths). A mild fever helps your body fight infections. If your fever exceeds 102°F (38.9°C) or lasts over 3 days, please consult a physician.";
  } else if (msgLower.includes('headache') || msgLower.includes('migraine')) {
    reply = "Headaches can be caused by dehydration, stress, eye strain, or sleep deprivation. Try drinking a large glass of water, resting in a dim room, and easing tension around your neck. If accompanying blurred vision occurs, seek immediate care.";
  } else if (msgLower.includes('water') || msgLower.includes('hydrate')) {
    reply = "Hydration is essential! The average adult should consume 2.5 to 3 Liters of water daily. Staying hydrated improves energy, digestive health, skin clarity, and joint lubrication.";
  } else if (msgLower.includes('diet') || msgLower.includes('food') || msgLower.includes('weight')) {
    reply = "A balanced diet consists of lean proteins, fiber-rich vegetables, whole grains, and healthy fats. Limit refined sugars and processed foods. Combine nutrition with 150 minutes of moderate weekly exercise.";
  } else {
    reply = "Hello! I am your AI Health Assistant. I can help answer general wellness questions, provide first-aid guidance, suggest healthy habits, or direct you to specialists. How can I support your health today?\n\n*Note: Always consult a certified physician for medical advice.*";
  }

  res.json({
    reply,
    isEmergency,
    timestamp: new Date().toISOString()
  });
});

// --- ADMIN API ---
app.get('/api/admin/analytics', (req, res) => {
  res.json({
    totalPatients: database.users.filter(u => u.role === 'patient').length + 1420,
    totalDoctors: database.doctors.length,
    totalAppointments: database.appointments.length + 840,
    completedConsultations: 780,
    satisfactionRate: '98.4%'
  });
});

app.get('/api/admin/users', (req, res) => {
  const sanitizedUsers = database.users.map(({ passwordHash, ...u }) => u);
  res.json(sanitizedUsers);
});

app.post('/api/admin/feedback', (req, res) => {
  const item = {
    id: `fb_${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  database.feedback.unshift(item);
  res.status(201).json({ message: 'Feedback submitted successfully', feedback: item });
});

// Root & Health check
app.get('/', (req, res) => {
  res.send('Smart Healthcare Assistant API Server is running clean.');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
