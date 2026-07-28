import React, { useState, useRef, useEffect } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { apiService } from '../../../services/api';
import { Bot, Send, User, ShieldAlert, Sparkles, RefreshCw, AlertTriangle, Info } from 'lucide-react';

export const AiChatbot = () => {
  const { setActiveTab } = useHealthData();
  const [messages, setMessages] = useState([
    {
      id: 'msg_1',
      sender: 'ai',
      text: "Hello! I am your HealthPulse AI Assistant 🤖. Ask me any health-related questions, first-aid steps, diet tips, or symptom precautions!\n\n*Note: I provide general health guidance and am not a substitute for professional medical advice.*",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const res = await apiService.sendAiChat(input);

    const aiMsg = {
      id: `msg_${Date.now() + 1}`,
      sender: 'ai',
      text: res.reply,
      isEmergency: res.isEmergency,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  const quickPrompts = [
    "What to do for a mild fever?",
    "First aid guidance for a burn",
    "How to manage stress & improve sleep?",
    "Precautionary tips for high blood pressure"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-health-600 to-emerald-600 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Bot size={28} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold">AI Health Assistant</h2>
              <span className="px-2 py-0.5 bg-emerald-400 text-slate-950 font-black text-[10px] rounded-full uppercase">Online</span>
            </div>
            <p className="text-xs text-blue-100 mt-0.5">24/7 Virtual Health & First-Aid Guidance Engine</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('emergency')}
          className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5 shrink-0"
        >
          <ShieldAlert size={16} /> SOS Emergency
        </button>
      </div>

      {/* Prominent Medical Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-300">
        <AlertTriangle size={18} className="shrink-0 mt-0.5 text-amber-600" />
        <div>
          <strong className="font-bold">Medical Disclaimer:</strong> This AI Health Assistant provides general educational information only. It is <strong>NOT a replacement for professional medical advice, diagnosis, or treatment</strong>. If you experience severe symptoms, please consult a physician or call Emergency 911 / 108 immediately.
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden flex flex-col h-[550px]">
        {/* Messages Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gradient-to-tr from-emerald-500 to-teal-600 text-white shadow'
              }`}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>

              <div className={`max-w-lg p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : msg.isEmergency
                  ? 'bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-slate-800 dark:text-slate-100 rounded-tl-none font-medium'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-tl-none'
              }`}>
                {msg.isEmergency && (
                  <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-extrabold mb-2 pb-1 border-b border-rose-200 dark:border-rose-800">
                    <ShieldAlert size={16} /> CRITICAL WARNING
                  </div>
                )}
                <div className="whitespace-pre-line">{msg.text}</div>
                <div className="text-[10px] opacity-60 text-right mt-1.5 font-medium">{msg.timestamp}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-2xl text-xs text-slate-500 flex items-center gap-2">
                <RefreshCw size={14} className="animate-spin text-emerald-500" />
                <span>AI is analyzing medical response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-6 py-2 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2 overflow-x-auto text-[11px]">
          <span className="text-slate-400 font-bold shrink-0 flex items-center gap-1">
            <Sparkles size={12} className="text-amber-500" /> Quick Ask:
          </span>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => { setInput(prompt); }}
              className="px-3 py-1 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-full font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap transition"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type symptoms, health questions, or ask for first aid..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1.5"
          >
            <span>Send</span>
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
};
