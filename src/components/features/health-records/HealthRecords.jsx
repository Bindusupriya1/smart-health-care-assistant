import React, { useState } from 'react';
import { useHealthData } from '../../../context/HealthDataContext';
import { FileText, Upload, Search, Download, Trash2, Eye, Plus, ShieldCheck, X } from 'lucide-react';

export const HealthRecords = () => {
  const { healthRecords, addHealthRecord, deleteHealthRecord, showToast } = useHealthData();
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewRecord, setPreviewRecord] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Lab Reports');
  const [doctor, setDoctor] = useState('Dr. Sarah Jenkins');
  const [notes, setNotes] = useState('');

  const categories = ['All', 'Lab Reports', 'Imaging', 'Prescriptions', 'Vaccination'];

  const filteredRecords = healthRecords.filter(rec => {
    const matchesCategory = categoryFilter === 'All' || rec.category === categoryFilter;
    const matchesSearch = rec.title.toLowerCase().includes(searchQuery.toLowerCase()) || rec.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addHealthRecord({
      title,
      category,
      doctor,
      notes: notes || 'Standard medical report document',
      fileSize: '2.4 MB',
      fileType: 'PDF'
    });

    setIsUploadOpen(false);
    setTitle('');
    setNotes('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-700 via-pink-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-rose-200 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck size={16} /> Encrypted Digital Vault
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Health Records & PDF Vault</h2>
          <p className="text-xs sm:text-sm text-rose-100 mt-1">Upload, organize, view, and share your blood panels, imaging scans, and prescriptions.</p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="px-5 py-2.5 bg-white text-rose-700 hover:bg-rose-50 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 shrink-0"
        >
          <Upload size={16} /> Upload New Report (PDF)
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                categoryFilter === cat
                  ? 'bg-rose-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search report title or doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
          />
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRecords.map((rec) => (
          <div
            key={rec.id}
            className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-slate-700 text-rose-600 dark:text-rose-400 font-bold shrink-0">
                  <FileText size={22} />
                </div>
                <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-full uppercase">
                  {rec.category}
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1">{rec.title}</h4>
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">{rec.doctor}</p>
                <p className="text-[11px] text-slate-400 mt-1">Uploaded: {rec.date} • {rec.fileSize}</p>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60 line-clamp-2">
                "{rec.notes}"
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
              <button
                onClick={() => setPreviewRecord(rec)}
                className="flex-1 py-2 bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-300 hover:bg-blue-100 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
              >
                <Eye size={14} /> Preview
              </button>

              <button
                onClick={() => showToast(`Downloading ${rec.title}.pdf...`, 'info')}
                className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 rounded-xl text-xs font-bold transition"
                title="Download PDF"
              >
                <Download size={15} />
              </button>

              <button
                onClick={() => deleteHealthRecord(rec.id)}
                className="p-2 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 rounded-xl text-xs font-bold transition"
                title="Remove Record"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Upload Medical Report</h3>
              <button onClick={() => setIsUploadOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Report Document Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lipid Profile & Blood Panel"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  >
                    <option value="Lab Reports">Lab Reports</option>
                    <option value="Imaging">Imaging / X-Ray</option>
                    <option value="Prescriptions">Prescriptions</option>
                    <option value="Vaccination">Vaccination</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Attending Physician</label>
                  <input
                    type="text"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    placeholder="Dr. Sarah Jenkins"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Report Summary Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Summary findings or doctor remarks..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                />
              </div>

              {/* Drag and Drop Simulation Box */}
              <div className="border-2 border-dashed border-rose-300 dark:border-slate-700 rounded-2xl p-6 text-center bg-rose-50/50 dark:bg-slate-900 cursor-pointer">
                <Upload size={28} className="mx-auto text-rose-500 mb-1" />
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Click or Drag PDF Report File Here</p>
                <p className="text-[10px] text-slate-400">Max file size 25MB (Encrypted HIPAA Vault)</p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow transition mt-2"
              >
                Save Record to Vault
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{previewRecord.title}</h3>
              <button onClick={() => setPreviewRecord(null)} className="p-1 hover:bg-slate-100 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl space-y-3 text-xs">
              <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span>Category: {previewRecord.category}</span>
                <span>Date: {previewRecord.date}</span>
              </div>
              <p className="text-sm font-semibold text-emerald-400">Physician: {previewRecord.doctor}</p>
              <p className="text-slate-300 leading-relaxed font-mono">
                [PDF REPORT SIMULATION PREVIEW]<br/>
                Result Summary: {previewRecord.notes}<br/>
                Status: Verified & Signed by Clinical Lab.
              </p>
            </div>

            <button
              onClick={() => { showToast('Downloading PDF file...', 'info'); setPreviewRecord(null); }}
              className="w-full py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow"
            >
              Download PDF Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
