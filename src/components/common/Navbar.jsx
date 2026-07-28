import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useHealthData } from '../../context/HealthDataContext';
import { 
  Activity, 
  Sun, 
  Moon, 
  Globe, 
  Bell, 
  Search, 
  User, 
  PhoneCall, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldAlert,
  Calendar,
  Bot,
  Stethoscope,
  Pill,
  Droplet,
  Footprints,
  FileText,
  HelpCircle,
  BookOpen
} from 'lucide-react';

export const Navbar = ({ onOpenSearch, onOpenNotifications, onOpenEmergency }) => {
  const { user, logout, openAuth, switchDemoRole } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { activeTab, setActiveTab, unreadCount } = useHealthData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t('navHome'), icon: Activity },
    { id: 'services', label: t('navServices'), icon: Stethoscope },
    { id: 'doctors', label: t('navDoctors'), icon: User },
    { id: 'ai-assistant', label: t('navAiAssistant'), icon: Bot, badge: 'AI' },
    { id: 'symptoms', label: 'Symptom Checker', icon: Stethoscope },
    { id: 'appointments', label: t('navAppointments'), icon: Calendar },
    { id: 'emergency', label: 'Emergency SOS', icon: ShieldAlert, highlight: true },
  ];

  const secondaryTools = [
    { id: 'medicines', label: 'Medicine Reminder', icon: Pill },
    { id: 'records', label: 'Health Vault', icon: FileText },
    { id: 'water', label: 'Water Tracker', icon: Droplet },
    { id: 'steps', label: 'Step Counter', icon: Footprints },
    { id: 'bmi', label: 'BMI Calculator', icon: Activity },
    { id: 'contact', label: t('navContact'), icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      {/* Top Banner - Emergency Quick Trigger & Demo Switcher */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 text-white text-xs px-4 py-1.5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="hidden sm:inline">24/7 Medical Hotline:</span>
          <a href="tel:911" className="font-bold underline hover:text-red-200 transition">108 / 911 (SOS Call)</a>
        </div>

        {/* Demo Role Switcher Header pill */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-blue-100 hidden md:inline">Demo Active Role:</span>
          <div className="relative">
            <button 
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold uppercase text-[10px] tracking-wider transition"
            >
              <span>{user?.role || 'Guest'} Mode</span>
              <ChevronDown size={12} />
            </button>
            {roleDropdownOpen && (
              <div 
                className="absolute right-0 mt-1 w-44 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 text-xs"
                onMouseLeave={() => setRoleDropdownOpen(false)}
              >
                <div className="px-3 py-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">Switch Testing Persona</div>
                <button 
                  onClick={() => { switchDemoRole('patient'); setRoleDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between"
                >
                  <span>Patient Persona</span>
                  {user?.role === 'patient' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>}
                </button>
                <button 
                  onClick={() => { switchDemoRole('doctor'); setRoleDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between"
                >
                  <span>Doctor Persona</span>
                  {user?.role === 'doctor' && <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>}
                </button>
                <button 
                  onClick={() => { switchDemoRole('admin'); setRoleDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between"
                >
                  <span>Admin Persona</span>
                  {user?.role === 'admin' && <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Activity size={24} className="animate-pulse" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 bg-clip-text text-transparent">
              HealthPulse
            </span>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 block -mt-1 tracking-wider uppercase">
              Smart AI Healthcare
            </span>
          </div>
        </div>

        {/* Desktop Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-150 relative ${
                  item.highlight
                    ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-sm font-semibold'
                    : isActive
                    ? 'bg-health-50 dark:bg-slate-800 text-health-600 dark:text-health-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.2 bg-emerald-500 text-white text-[9px] rounded-full font-extrabold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls & User Profile */}
        <div className="flex items-center gap-2">
          {/* Global Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Search Platform"
          >
            <Search size={18} />
          </button>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative"
            title="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
          </button>

          {/* Language Selector */}
          <div className="relative hidden sm:block">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
            >
              <option value="en">English (EN)</option>
              <option value="es">Español (ES)</option>
              <option value="hi">हिंदी (HI)</option>
              <option value="fr">Français (FR)</option>
              <option value="de">Deutsch (DE)</option>
            </select>
          </div>

          {/* Dashboard Button */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800'
            }`}
          >
            <Activity size={15} />
            <span>Dashboard</span>
          </button>

          {/* User Account / Auth */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow">
                  {user.name.charAt(0)}
                </div>
              </button>

              {userDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2 z-50"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                    <p className="font-semibold text-sm truncate">{user.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user.role} Account</p>
                  </div>
                  <button
                    onClick={() => { setActiveTab('dashboard'); setUserDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Activity size={15} /> My Dashboard
                  </button>
                  <button
                    onClick={() => { setActiveTab('records'); setUserDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <FileText size={15} /> Medical Vault
                  </button>
                  <div className="border-t border-slate-100 dark:border-slate-700 mt-1 pt-1">
                    <button
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 font-semibold"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => openAuth('login')}
              className="bg-health-600 hover:bg-health-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-md transition"
            >
              Sign In
            </button>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-1 max-h-[85vh] overflow-y-auto">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider py-1">Main Modules</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                  activeTab === item.id ? 'bg-health-50 dark:bg-slate-800 text-health-600 dark:text-health-400' : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge && <span className="bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{item.badge}</span>}
              </button>
            );
          })}

          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pt-3 py-1">Health Tools & Trackers</p>
          {secondaryTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => { setActiveTab(tool.id); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Icon size={16} />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
