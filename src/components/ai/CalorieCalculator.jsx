import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACTIVITY_LEVELS = [
  { label: 'Sedentary',     desc: 'Little or no exercise',          multiplier: 1.2   },
  { label: 'Light',         desc: '1-3 days/week',                  multiplier: 1.375 },
  { label: 'Moderate',      desc: '3-5 days/week',                  multiplier: 1.55  },
  { label: 'Active',        desc: '6-7 days/week',                  multiplier: 1.725 },
  { label: 'Very Active',   desc: 'Athlete / physical job',         multiplier: 1.9   },
];

const GOALS = [
  { label: 'Lose Weight',     adjust: -500, color: 'text-cyan-400',   bg: 'bg-cyan-400/10 border-cyan-400/25'   },
  { label: 'Maintain',        adjust: 0,    color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/25'   },
  { label: 'Gain Muscle',     adjust: 300,  color: 'text-violet-400', bg: 'bg-violet-400/10 border-violet-400/25'},
];

function MacroBar({ label, grams, cal, totalCal, color }) {
  const pct = totalCal > 0 ? Math.round((cal / totalCal) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</span>
        <span className={`text-xs font-bold ${color}`}>{grams}g <span className="text-slate-500 font-normal">· {pct}%</span></span>
      </div>
      <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`h-full rounded-full ${color.replace('text-', 'bg-')}`}
        />
      </div>
    </div>
  );
}

function CalorieCalculator() {
  const [form, setForm] = useState({
    age: '', weight: '', height: '', gender: 'male',
    activity: 1, goal: 1,
  });
  const [result, setResult] = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    const { age, weight, height, gender, activity, goal } = form;
    if (!age || !weight || !height) return;

    const w = Number(weight), h = Number(height), a = Number(age);

    // Mifflin-St Jeor BMR
    const bmr = gender === 'male'
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;

    const tdee    = Math.round(bmr * ACTIVITY_LEVELS[activity].multiplier);
    const target  = tdee + GOALS[goal].adjust;

    // Macros
    const protein = Math.round(w * 2.0);           // 2g per kg
    const fat     = Math.round((target * 0.25) / 9);
    const carbs   = Math.round((target - protein * 4 - fat * 9) / 4);

    setResult({ bmr: Math.round(bmr), tdee, target, protein, fat, carbs });
  };

  const goalLabel = GOALS[form.goal]?.label;

  return (
    <div className="glass rounded-2xl p-4 sm:p-6 border border-white/8">
      <h3 className="text-base sm:text-lg font-display font-bold mb-5 flex items-center gap-2">
        <span>🔥</span> Calorie & Macro Calculator
      </h3>

      <div className="grid grid-cols-1 gap-5">

        {/* LEFT — Inputs */}
        <div className="space-y-4">

          {/* Basic info */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { k: 'age',    l: 'Age',         p: '25', t: 'number' },
              { k: 'weight', l: 'Weight (kg)', p: '70', t: 'number' },
              { k: 'height', l: 'Height (cm)', p: '175',t: 'number' },
            ].map(({ k, l, p, t }) => (
              <div key={k} className={k === 'height' ? 'col-span-2 xs:col-span-1' : ''}>
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">{l}</label>
                <input
                  type={t} placeholder={p} value={form[k]}
                  onChange={e => set(k, e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-cyan-400/40 transition-colors"
                />
              </div>
            ))}

            {/* Gender */}
            <div>
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Gender</label>
              <div className="flex gap-2">
                {['male', 'female'].map(g => (
                  <button key={g} onClick={() => set('gender', g)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all capitalize ${
                      form.gender === g
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent'
                        : 'border-white/10 text-slate-400 hover:border-white/25'
                    }`}>
                    {g === 'male' ? '♂ Male' : '♀ Female'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Activity */}
          <div>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Activity Level</label>
            <div className="space-y-1.5">
              {ACTIVITY_LEVELS.map((a, i) => (
                <button key={a.label} onClick={() => set('activity', i)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-all ${
                    form.activity === i
                      ? 'border-cyan-400/40 bg-cyan-400/8 text-white'
                      : 'border-white/8 text-slate-400 hover:border-white/20'
                  }`}>
                  <span className="text-xs font-semibold">{a.label}</span>
                  <span className="text-[10px] text-slate-500">{a.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Goal</label>
            <div className="grid grid-cols-3 gap-2">
              {GOALS.map((g, i) => (
                <button key={g.label} onClick={() => set('goal', i)}
                  className={`py-2.5 px-2 rounded-xl border text-[10px] sm:text-xs font-bold transition-all ${
                    form.goal === i
                      ? `${g.bg} ${g.color} border-transparent`
                      : 'border-white/8 text-slate-400 hover:border-white/20'
                  }`}>
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={calculate}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-display font-bold text-sm shadow-lg shadow-cyan-500/20"
          >
            🔥 Calculate
          </motion.button>
        </div>

        {/* RIGHT — Results */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {/* Calorie cards */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { l: 'BMR',    v: result.bmr,    tip: 'At complete rest', color: 'text-slate-300' },
                  { l: 'TDEE',   v: result.tdee,   tip: 'Maintenance',      color: 'text-blue-400'  },
                  { l: 'TARGET', v: result.target, tip: goalLabel,          color: 'text-cyan-400'  },
                ].map(({ l, v, tip, color }) => (
                  <div key={l} className="glass rounded-2xl p-3 text-center border border-white/8">
                    <p className={`text-xl sm:text-2xl font-display font-extrabold ${color}`}>{v}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mt-0.5">{l}</p>
                    <p className="text-[9px] text-slate-600 mt-0.5">{tip}</p>
                  </div>
                ))}
              </div>

              {/* Daily target highlight */}
              <div className="glass rounded-2xl p-4 border border-cyan-400/15 text-center">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Daily Calorie Target</p>
                <p className="text-4xl font-display font-extrabold gradient-text">{result.target}</p>
                <p className="text-xs text-slate-400 mt-1">calories / day for <span className="text-cyan-400">{goalLabel}</span></p>
              </div>

              {/* Macros */}
              <div className="glass rounded-2xl p-4 border border-white/8 space-y-3">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Daily Macros</p>
                <MacroBar label="Protein" grams={result.protein} cal={result.protein * 4} totalCal={result.target} color="text-cyan-400"   />
                <MacroBar label="Carbs"   grams={result.carbs}   cal={result.carbs * 4}   totalCal={result.target} color="text-blue-400"   />
                <MacroBar label="Fat"     grams={result.fat}     cal={result.fat * 9}     totalCal={result.target} color="text-violet-400" />
              </div>

              {/* Tip */}
              <div className="bg-white/4 rounded-xl p-3 border border-white/6">
                <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed">
                  💡 <span className="text-white font-semibold">Tip:</span>{' '}
                  {form.goal === 0 && 'Eat in a 500 cal deficit — you\'ll lose ~0.5kg/week. Prioritize protein to preserve muscle.'}
                  {form.goal === 1 && 'Hit your TDEE consistently. Track meals for 2 weeks to confirm your maintenance.'}
                  {form.goal === 2 && 'Eat 300 cal surplus with high protein (2g/kg). Train progressive overload 4-5x/week.'}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full gap-4 py-8"
            >
              <div className="text-5xl opacity-20">🔥</div>
              <div className="text-center">
                <p className="text-sm text-slate-500">Fill in your details</p>
                <p className="text-xs text-slate-600 mt-1">Get your personalized calorie & macro targets</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default CalorieCalculator;