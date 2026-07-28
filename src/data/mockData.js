export const initialDoctors = [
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
    about: 'Specialist in non-invasive cardiology, preventive cardiac care, hypertension management, and echocardiography.'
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
    about: 'Focuses on stroke prevention, migraine treatments, epilepsy, neuro-rehabilitation, and cognitive neurology.'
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
    about: 'Compassionate pediatric care, neonatal checkups, growth monitoring, adolescent wellness, and immunizations.'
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
    about: 'Specializes in clinical dermatology, acne therapy, eczema care, skin cancer screening, and laser aesthetics.'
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
    about: 'Expert in joint replacement surgery, arthroscopy, sports injury recovery, and spinal wellness.'
  },
  {
    id: 'doc_6',
    name: 'Dr. Elena Rostova',
    specialty: 'Psychiatry',
    qualification: 'MD - Yale School of Medicine',
    experience: '10 years',
    rating: 4.92,
    reviewsCount: 134,
    fee: '$130',
    availability: 'Mon - Fri (09:00 AM - 03:00 PM)',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400',
    hospital: 'Mind Care Institute',
    about: 'Specialized in cognitive behavioral therapy, anxiety disorders, depression recovery, and stress management.'
  }
];

export const initialServices = [
  {
    id: 'srv_1',
    title: 'AI Symptom Checker',
    icon: 'Stethoscope',
    description: 'Analyze symptoms instant with smart confidence scores and recommended specialist types.',
    color: 'bg-blue-500'
  },
  {
    id: 'srv_2',
    title: 'Appointment Booking',
    icon: 'Calendar',
    description: 'Book instant in-person or video consultations with certified medical specialists.',
    color: 'bg-emerald-500'
  },
  {
    id: 'srv_3',
    title: 'AI Health Assistant',
    icon: 'Bot',
    description: '24/7 intelligent health chatbot for remedies, first-aid, precautions, and general advice.',
    color: 'bg-indigo-500'
  },
  {
    id: 'srv_4',
    title: 'Medicine Reminders',
    icon: 'Pill',
    description: 'Never miss a dose with automated schedules, audio alerts, and refill tracking.',
    color: 'bg-purple-500'
  },
  {
    id: 'srv_5',
    title: 'Digital Health Vault',
    icon: 'FileText',
    description: 'Securely upload, organize, view, and share lab reports and medical prescriptions.',
    color: 'bg-rose-500'
  },
  {
    id: 'srv_6',
    title: 'Vitals & Fitness Trackers',
    icon: 'Activity',
    description: 'Log and track BMI, daily step counter goals, and animated water intake levels.',
    color: 'bg-amber-500'
  }
];

export const symptomsList = [
  { id: 'sym_1', name: 'Fever', category: 'General' },
  { id: 'sym_2', name: 'Cough', category: 'Respiratory' },
  { id: 'sym_3', name: 'Chest Pain', category: 'Cardiac', severe: true },
  { id: 'sym_4', name: 'Shortness of Breath', category: 'Respiratory', severe: true },
  { id: 'sym_5', name: 'Headache', category: 'Neurology' },
  { id: 'sym_6', name: 'Fatigue', category: 'General' },
  { id: 'sym_7', name: 'Skin Rash', category: 'Dermatology' },
  { id: 'sym_8', name: 'Joint Pain', category: 'Orthopedics' },
  { id: 'sym_9', name: 'Nausea / Vomiting', category: 'Digestive' },
  { id: 'sym_10', name: 'Dizziness', category: 'Neurology' },
  { id: 'sym_11', name: 'Sore Throat', category: 'ENT' },
  { id: 'sym_12', name: 'Abdominal Cramps', category: 'Digestive' },
];

export const healthBlogs = [
  {
    id: 'blog_1',
    title: '10 Essential Habits for a Heart-Healthy Lifestyle',
    category: 'Cardiology',
    readTime: '4 min read',
    date: 'July 24, 2026',
    author: 'Dr. Sarah Jenkins',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
    summary: 'Simple everyday changes like 30 minutes of brisk walking, reducing sodium, and stress management can reduce cardiac risk by up to 50%.',
    content: `Maintaining a healthy heart is a lifelong commitment. Here are 10 proven strategies to strengthen your cardiovascular system:
1. **Prioritize Daily Movement**: Aim for at least 150 minutes of moderate aerobic activity per week.
2. **Follow a Mediterranean-Style Diet**: Rich in olive oil, leafy greens, berries, and omega-3 fatty acids.
3. **Keep Hydrated**: Water reduces strain on the heart by aiding effective blood pumping.
4. **Monitor Blood Pressure regularly**: Early detection of hypertension prevents silent vascular damage.
5. **Get 7-8 hours of Sleep**: Quality sleep regulates heart rate and cortisol levels.`
  },
  {
    id: 'blog_2',
    title: 'Understanding Digital Fatigue and Eye Care in the Tech Era',
    category: 'Wellness',
    readTime: '5 min read',
    date: 'July 20, 2026',
    author: 'Dr. Robert Rivera',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    summary: 'Prevent digital eye strain with the 20-20-20 rule, proper ergonomic lighting, and adequate hydration breaks.',
    content: `Extended screen time can cause dry eyes, headache, and blurred vision. Follow the 20-20-20 rule: every 20 minutes, look at an object 20 feet away for 20 seconds.`
  },
  {
    id: 'blog_3',
    title: 'Nutrition Tips for Building Strong Immunity Year-Round',
    category: 'Nutrition',
    readTime: '6 min read',
    date: 'July 15, 2026',
    author: 'Dr. Emily Chen',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=600',
    summary: 'Discover key vitamins, probiotic foods, and immune-boosting remedies to keep seasonal infections at bay.',
    content: `A resilient immune system relies on key micronutrients: Vitamin C, Vitamin D3, Zinc, and gut-friendly probiotics like yogurt and kefir.`
  }
];

export const faqsList = [
  {
    q: 'How does the AI Symptom Checker work?',
    a: 'Our Symptom Checker evaluates selected symptoms along with age and gender against clinical algorithm data to estimate potential conditions, display probability confidence ratings, and suggest the right specialist doctor.'
  },
  {
    q: 'Can I talk directly to doctors through this platform?',
    a: 'Yes! You can book in-person hospital consultations or secure video call appointments with verified doctors directly from the appointment manager.'
  },
  {
    q: 'Is my health data and medical report private and secure?',
    a: 'Absolutly. We prioritize medical data privacy using JWT authorization protocols, encrypted client storage, and strict access controls.'
  },
  {
    q: 'What should I do in case of a medical emergency?',
    a: 'In case of severe symptoms (such as acute chest pain or difficulty breathing), click the red SOS Emergency button in the header or Emergency section to instantly view emergency contacts and nearby hospital dispatch info.'
  }
];

export const emergencyContacts = [
  { name: 'National Emergency Hotline', number: '911 / 108', type: 'Instant SOS Hotline' },
  { name: 'Ambulance Dispatch', number: '1-800-555-0199', type: '24/7 Response' },
  { name: 'Poison Control Center', number: '1-800-222-1222', type: 'Toxics Support' },
  { name: 'St. Jude Cardiac ER', number: '+1 (555) 911-0011', type: 'Trauma Unit' }
];

export const nearbyHospitals = [
  {
    name: 'St. Jude Medical & Heart Center',
    address: '450 Healthcare Boulevard, Suite 100',
    distance: '1.2 km away',
    phone: '+1 (555) 019-2834',
    bedsAvailable: 14,
    emergencyOpen: true
  },
  {
    name: 'Central General Hospital & Trauma Care',
    address: '880 Metro Science Parkway',
    distance: '3.4 km away',
    phone: '+1 (555) 048-9122',
    bedsAvailable: 8,
    emergencyOpen: true
  },
  {
    name: 'City Children & Maternity Hospital',
    address: '12 Sunshine Drive, Westside',
    distance: '4.8 km away',
    phone: '+1 (555) 088-3344',
    bedsAvailable: 22,
    emergencyOpen: true
  }
];
