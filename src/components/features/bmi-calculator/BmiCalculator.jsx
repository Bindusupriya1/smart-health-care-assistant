import React, { useState } from 'react';
import { Activity, Scale, Ruler, Heart, Sparkles, AlertCircle } from 'lucide-react';

export const BmiCalculator = () => {
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(70);
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(9);
  const [weightLbs, setWeightLbs] = useState(154);

  // Compute BMI
  let bmi = 0;
  if (unit === 'metric') {
    const hM = heightCm / 100;
    if (hM > 0) bmi = weightKg / (hM * hM);
  } else {
    const totalInches = (heightFeet * 12) + parseFloat(heightInches || 0);
    if (totalInches > 0) bmi = (weightLbs * 703) / (totalInches * totalInches);
  }

  bmi = parseFloat(bmi.toFixed(1));

  let category = 'Normal Weight';
  let color = 'text-emerald-500 bg-emerald-50 border-emerald-200';
  let gaugePct = 40;
  let suggestion = 'Maintain balanced nutrition, stay hydrated, and continue 150 minutes of weekly moderate exercise.';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-blue-500 bg-blue-50 border-blue-200';
    gaugePct = 15;
    suggestion = 'Focus on nutrient-dense foods, lean protein, and strength training to build healthy muscle mass.';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = 'text-amber-500 bg-amber-50 border-amber-200';
    gaugePct = 70;
    suggestion = 'Incorporate brisk walking, limit refined sugars, and ensure adequate water consumption daily.';
  } else if (bmi >= 30) {
    category = 'Obese Range';
    color = 'text-rose-500 bg-rose-50 border-rose-200';
    gaugePct = 92;
    suggestion = 'Consult a nutritionist or clinical physician for a tailored cardiovascular metabolic plan.';
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">
            <Scale size={16} /> Body Mass Analysis
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Interactive BMI Calculator</h2>
          <p className="text-xs sm:text-sm text-amber-100 mt-1">Compute your Body Mass Index score and receive tailored wellness guidance.</p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
          <Activity size={32} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Measurement Unit</h3>
            <div className="bg-slate-100 dark:bg-slate-700 p-1 rounded-xl flex gap-1 text-xs font-bold">
              <button
                onClick={() => setUnit('metric')}
                className={`px-3 py-1 rounded-lg transition ${unit === 'metric' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow' : 'text-slate-500'}`}
              >
                Metric (cm / kg)
              </button>
              <button
                onClick={() => setUnit('imperial')}
                className={`px-3 py-1 rounded-lg transition ${unit === 'imperial' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow' : 'text-slate-500'}`}
              >
                Imperial (ft / lbs)
              </button>
            </div>
          </div>

          {unit === 'metric' ? (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Height: {heightCm} cm</span>
                  <span className="text-slate-400">100 - 230 cm</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="230"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Weight: {weightKg} kg</span>
                  <span className="text-slate-400">30 - 180 kg</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="180"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold block mb-1">Feet</label>
                  <input
                    type="number"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">Inches</label>
                  <input
                    type="number"
                    value={heightInches}
                    onChange={(e) => setHeightInches(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold block mb-1">Weight (lbs)</label>
                <input
                  type="number"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {/* BMI Output Gauge */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Body Mass Score</p>
          <div className="inline-block p-6 rounded-full bg-slate-50 dark:bg-slate-900 border-4 border-amber-500/20 shadow-inner">
            <span className="text-5xl font-black text-slate-900 dark:text-white">{bmi}</span>
            <span className="block text-xs font-bold text-slate-400 mt-1">kg/m²</span>
          </div>

          <div className={`px-4 py-2 rounded-2xl border font-black text-sm max-w-xs mx-auto ${color}`}>
            Category: {category}
          </div>

          {/* Progress gauge bar */}
          <div className="space-y-1">
            <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-rose-500 transition-all duration-300"
                style={{ width: `${gaugePct}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-bold px-1">
              <span>Under (&lt;18.5)</span>
              <span>Normal (18.5-24.9)</span>
              <span>Over (25-29.9)</span>
              <span>Obese (&gt;30)</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 leading-relaxed text-left">
            💡 <strong>Health Recommendation:</strong> {suggestion}
          </p>
        </div>
      </div>
    </div>
  );
};
