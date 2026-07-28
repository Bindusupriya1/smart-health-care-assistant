import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { HealthDataProvider, useHealthData } from './context/HealthDataContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';
import { NotificationCenter } from './components/common/NotificationCenter';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { AccessibilityBar } from './components/common/AccessibilityBar';
import { AuthModal } from './components/auth/AuthModal';

import { HomePage } from './components/home/HomePage';
import { ServicesPage } from './components/home/ServicesPage';
import { DoctorsPage } from './components/home/DoctorsPage';
import { AiChatbot } from './components/features/ai-assistant/AiChatbot';
import { SymptomChecker } from './components/features/symptom-checker/SymptomChecker';
import { AppointmentManager } from './components/features/appointments/AppointmentManager';
import { MedicineReminder } from './components/features/medicine-reminder/MedicineReminder';
import { HealthRecords } from './components/features/health-records/HealthRecords';
import { BmiCalculator } from './components/features/bmi-calculator/BmiCalculator';
import { WaterTracker } from './components/features/water-tracker/WaterTracker';
import { StepCounter } from './components/features/step-counter/StepCounter';
import { EmergencySection } from './components/features/emergency/EmergencySection';
import { DashboardView } from './components/dashboards/DashboardView';
import { ContactPage } from './components/features/contact/ContactPage';

const MainContent = () => {
  const { activeTab, setActiveTab } = useHealthData();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const renderModule = () => {
    switch (activeTab) {
      case 'home': return <HomePage />;
      case 'services': return <ServicesPage />;
      case 'doctors': return <DoctorsPage />;
      case 'ai-assistant': return <AiChatbot />;
      case 'symptoms': return <SymptomChecker />;
      case 'appointments': return <AppointmentManager />;
      case 'medicines': return <MedicineReminder />;
      case 'records': return <HealthRecords />;
      case 'bmi': return <BmiCalculator />;
      case 'water': return <WaterTracker />;
      case 'steps': return <StepCounter />;
      case 'emergency': return <EmergencySection />;
      case 'dashboard': return <DashboardView />;
      case 'contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      {/* Top Accessibility Bar */}
      <AccessibilityBar />

      {/* Navbar */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotifOpen(true)}
        onOpenEmergency={() => setActiveTab('emergency')}
      />

      {/* Main Page Body Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderModule()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <NotificationCenter isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      <AuthModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <HealthDataProvider>
            <MainContent />
          </HealthDataProvider>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
