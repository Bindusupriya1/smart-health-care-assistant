# 🩺 Smart Healthcare Assistant - Full Stack Web Application

A modern, responsive, AI-powered Smart Healthcare Assistant and Clinical Management Platform built with a clean, professional healthcare theme using white, deep blue, and emerald green colors.

![Smart Healthcare Assistant](https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200)

---

## 🌟 Key Features & Modules

### 1. 🏠 Home Page & Landing
- **Hero Section**: Feature banners, quick CTAs (*Book Appointment*, *Talk to AI Assistant*), and live platform stats.
- **Service Cards Grid**: 6 interactive service modules (AI Symptom Checker, Appointment Booking, AI Health Assistant, Medicine Reminders, Health Vault, Vitals & Fitness Trackers).
- **Verified Doctors Showcase**: Specialty badges, consultation fees, experience, and star ratings.
- **Health Articles & FAQs**: Educational blog cards and expandable FAQ accordions.

### 2. 🔐 User Authentication & Roles
- **Multi-Role System**: Supports **Patient**, **Doctor**, and **Admin** accounts.
- **Instant Demo Mode**: One-click demo role switcher to test Patient, Doctor, or Admin personas out-of-the-box.
- **JWT Authentication**: Token management and profile updating.

### 3. 📊 Patient Dashboard
- Personalized greeting and quick metric summary cards.
- Live Vitals summary (Heart Rate, BP, Blood Sugar).
- Upcoming consultations timeline and medical report vault quick view.

### 4. 👨‍⚕️ Doctor Dashboard
- Today's appointment queue with status actions (*Accept*, *Complete*, *Reschedule*).
- **Digital Prescription Generator**: Write medications, dosage, instructions, and apply digital doctor signatures.
- Doctor working schedule & availability manager.

### 5. 📅 Appointment Management
- **4-Step Booking Wizard**: Specialization selection, Doctor choice, Date & Time slot picker, and Visit Type (*In-Person* vs. *Video Call*).
- Instant digital appointment confirmation slip download.
- Reschedule and Cancellation options.

### 6. 🤖 AI Health Assistant Chatbot
- 24/7 conversational AI health engine with real-time response generation.
- **Emergency Symptom Detection**: Automatically flags critical symptoms (chest pain, breathlessness) and triggers emergency alerts.
- Quick prompt buttons and medical advice disclaimer.

### 7. 🩺 Interactive Symptom Checker
- Searchable symptom selector with severe condition tags.
- Calculates matched conditions with percentage confidence scores.
- Suggests precautions and relevant specialist doctor types.

### 8. 💊 Medicine Reminder & Scheduler
- Dosage frequency, timings, and instruction configuration.
- Today's dosage checklist (mark as taken/missed).
- Pill inventory count and refill alerts.

### 9. 📁 Health Records Digital Vault
- Upload PDF reports, lab test results, imaging scans, and prescriptions.
- Category filtering (*Lab Reports*, *Imaging*, *Prescriptions*, *Vaccination*) and search.
- Document preview modal and simulated PDF download.

### 10. ⚖️ BMI Calculator
- Metric (cm/kg) and Imperial (ft-in/lbs) unit toggles.
- Visual BMI score gauge with color-coded categories (*Underweight*, *Normal*, *Overweight*, *Obese*).
- Tailored diet and exercise suggestions.

### 11. 💧 Water Intake Tracker
- Daily water goal target with an animated water bottle filling visualizer.
- Quick add buttons (+250ml cup, +500ml bottle, +1000ml jug).

### 12. 👣 Step Counter Dashboard
- Daily steps gauge and 10,000 steps goal progress.
- Interactive weekly activity bar chart (Mon - Sun).
- Calories burned, distance covered (km), and manual step log tool.

### 13. 🚨 Emergency Section & SOS Center
- One-touch red **SOS Emergency Call** trigger button (108 / 911 simulation).
- Personal & National emergency helpline contacts directory.
- Nearby hospitals list with bed availability, distance, emergency phone, and Google Maps direction links.

### 14. 🛠️ Admin Dashboard
- System Analytics overview (Patients count, Active doctors, Total appointments, Revenue stats).
- User Management table (View, filter, edit, or deactivate accounts).
- Doctor verification oversight and feedback management.

### 15. 🔔 Notification Center & Global Search
- Unread badge count and filterable alert categories (*Appointments*, *Medicines*, *Health Tips*).
- Global search modal searching across doctors, symptoms, features, and tools.

### 16. 📞 Contact Page
- Validated contact form with instant ticket confirmation.
- Embedded Google Maps frame for Main Medical Center.

### 17. 🌐 Accessibility & Multi-Language
- **Dark Mode**: Theme switcher with persistent storage.
- **Multilingual Support**: English, Spanish, Hindi, French, German.
- **Accessibility Toolbar**: Font size adjustment (A, A+, A++) & High Contrast toggle.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Tailwind CSS, Lucide Icons, Recharts, Framer Motion, Vite.
- **Backend**: Node.js, Express.js.
- **Database / Store**: MongoDB Mongoose connection layer with in-memory JSON fallback seed.
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt password hashing.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Bindusupriya1/smart-health-care-assistant.git
   cd smart-health-care-assistant
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Full-Stack Dev Server** (Frontend + Backend concurrently):
   ```bash
   npm run dev
   ```
   - Frontend app will run on `http://localhost:3000`
   - Express Backend API will run on `http://localhost:5000`

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
