import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ChevronRight } from 'lucide-react';

function computeBMI(h, w) {
  const hm = parseFloat(h) / 100;
  const wk = parseFloat(w);
  if (!hm || !wk || hm <= 0 || wk <= 0) return null;
  const bmi  = parseFloat((wk / (hm * hm)).toFixed(1));
  const cat  = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal Weight' : bmi < 30 ? 'Overweight' : 'Obese';
  const color = cat === 'Normal Weight' ? '#22c55e' : cat === 'Underweight' ? '#22d3ee' : cat === 'Overweight' ? '#f97316' : '#ef4444';
  const tip   = cat === 'Normal Weight' ? 'Keep it up! Maintain with consistent training.' :
                cat === 'Underweight'   ? 'Focus on caloric surplus + strength training.' :
                cat === 'Overweight'    ? 'HIIT + caloric deficit is your best combo.' :
                                          'Consult our coaches for a safe weight-loss plan.';
  const pct  = Math.min(100, Math.max(2, ((bmi - 10) / 30) * 100));
  return { bmi, cat, color, tip, pct };
}

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const calc = () => setResult(computeBMI(height, weight));

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body placeholder:text-slate-600 transition-colors";

  return (
    <div className="glass rounded-2xl border border-white/8 p-5 sm:p-7">
      <div className="flex items-center gap-2.5 mb-1">
        <Activity size={18} className="text-cyan-400" strokeWidth={1.8} />
        <h3 className="font-display font-extrabold uppercase tracking-wide text-white"
          style={{ fontSize:'clamp(1rem,2vw,1.2rem)' }}>BMI Calculator</h3>
      </div>
      <p className="text-slate-500 font-mono text-xs tracking-wide mb-6">Body Mass Index — quick health snapshot</p>

      <div className="flex flex-col gap-4 mb-5">
        <div>
          <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Height (cm)</label>
          <input type="number" min="1" placeholder="e.g. 175" value={height}
            onChange={e => setHeight(e.target.value)} className={inputCls}
            style={{ fontSize:'clamp(0.85rem,1.5vw,0.95rem)' }} />
        </div>
        <div>
          <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Weight (kg)</label>
          <input type="number" min="1" placeholder="e.g. 75" value={weight}
            onChange={e => setWeight(e.target.value)} className={inputCls}
            style={{ fontSize:'clamp(0.85rem,1.5vw,0.95rem)' }} />
        </div>
      </div>

      <button onClick={calc}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-display font-bold text-sm tracking-widest uppercase mb-6 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
        <Activity size={15} strokeWidth={2} />
        Calculate BMI
      </button>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div key="result" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            className="glass border border-white/6 rounded-xl p-4 sm:p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-400 font-body text-sm">Your BMI</span>
              <span className="font-display font-extrabold leading-none" style={{ fontSize:'2.8rem', color:result.color }}>
                {result.bmi}
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden mb-2" style={{ background:'rgba(255,255,255,0.06)' }}>
              <div className="bmi-bar h-full rounded-full"
                style={{ width:`${result.pct}%`, background:'linear-gradient(to right,#22d3ee,#22c55e,#f97316,#ef4444)' }} />
            </div>
            <div className="flex justify-between font-mono text-[9px] text-slate-600 mb-4">
              <span>Under</span><span>Normal</span><span>Over</span><span>Obese</span>
            </div>
            <div className="rounded-xl p-3.5 flex items-start gap-2.5"
              style={{ background:`${result.color}12`, border:`1px solid ${result.color}30` }}>
              <ChevronRight size={14} style={{ color:result.color }} className="mt-0.5 shrink-0" strokeWidth={2.5} />
              <div>
                <p className="font-display font-bold text-sm mb-0.5" style={{ color:result.color }}>{result.cat}</p>
                <p className="text-slate-400 font-body text-xs leading-relaxed">{result.tip}</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity:0 }} animate={{ opacity:1 }}
            className="text-center py-6 text-slate-600">
            <Activity size={32} className="mx-auto mb-3 opacity-30" strokeWidth={1} />
            <p className="font-body text-sm">Enter height & weight to see your BMI</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default BMICalculator;
