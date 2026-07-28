import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage = () => {
  const { showToast } = useHealthData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been sent to HealthPulse support!', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Contact HealthPulse Support</h2>
        <p className="text-xs sm:text-sm text-blue-100 mt-1">
          Have questions about OPD schedules, AI diagnosis tools, or clinical partnership? Reach out below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
              Main Medical Center
            </h3>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Hospital Address</strong>
                  450 Healthcare Boulevard, Suite 100, Medical City
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-rose-500 shrink-0" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">24/7 SOS Emergency Hotline</strong>
                  <a href="tel:911" className="text-rose-600 font-bold hover:underline">108 / 911</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Email Enquiries</strong>
                  support@healthpulse-ai.org
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={18} className="text-purple-500 shrink-0" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">OPD Working Hours</strong>
                  Mon - Sat (8:00 AM - 8:00 PM)
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Map Frame */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl h-56 relative">
            <iframe
              title="Hospital Location Map"
              width="100%"
              height="100%"
              frameBorder="0"
              src="https://maps.google.com/maps?q=Harvard%20Medical%20School&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">Send Us a Direct Message</h3>

          {submitted ? (
            <div className="bg-emerald-50 dark:bg-emerald-950 p-6 rounded-2xl text-center text-emerald-800 dark:text-emerald-300 space-y-2">
              <CheckCircle2 size={40} className="mx-auto text-emerald-500" />
              <h4 className="font-extrabold text-base">Message Sent Successfully!</h4>
              <p className="text-xs">Our medical desk team will reply to {email} within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@health.com"
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold block mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Appointment Inquiry or AI Feedback"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold block mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your health inquiry details here..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
