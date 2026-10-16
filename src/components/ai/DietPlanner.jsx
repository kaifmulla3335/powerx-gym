import { useState } from 'react';
import { motion } from 'framer-motion';
import { callAnyAI } from '../../hooks/useAIChat';
import { AlertCircle, Download, Copy, Check } from 'lucide-react';
import { downloadDietPDF, parsePlan } from '../../utils/generatePDF';

const GOALS      = ['Weight Loss', 'Muscle Gain', 'Maintain Weight', 'Athletic Performance'];
const DIETS      = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Eggetarian'];
const ACTIVITIES = ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'];

function DietPlanner() {
  const [form, setForm] = useState({
    weight: '', height: '', age: '',
    goal: 'Weight Loss', diet: 'Non-Vegetarian', activity: 'Moderate',
  });
  const [plan,    setPlan]    = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [copied,  setCopied]  = useState(false);
  const [pdfing,  setPdfing]  = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const copyPlan = () => {
    navigator.clipboard.writeText(plan).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePDF = async () => {
    setPdfing(true);
    await new Promise(r => setTimeout(r, 100));
    downloadDietPDF({ plan, form });
    setPdfing(false);
  };

  const generate = async () => {
    if (!form.weight || !form.height || !form.age) {
      setError('Please fill in weight, height and age before generating.');
      return;
    }
    setLoading(true); setError(''); setPlan('');

    const prompt = `Create a practical 7-day Indian diet plan.

User Details:
- Weight: ${form.weight}kg
- Height: ${form.height}cm
- Age: ${form.age} years
- Goal: ${form.goal}
- Diet Type: ${form.diet}
- Activity Level: ${form.activity}

Include for each day:
- Breakfast, Lunch, Dinner, Snacks
- Daily calories target
- Protein intake target

Use affordable Indian foods like dal, rice, roti, paneer, chicken, eggs, oats, banana, milk, sabzi etc.
Keep response clean and easy to read. Format with Day 1, Day 2... headers.`;

    const result = await callAnyAI([
      { role: 'system', content: 'You are an expert Indian fitness and nutrition coach. Create detailed, practical Indian diet plans with specific meals, portions and timings. Use common Indian foods available in local markets.' },
      { role: 'user',   content: prompt },
    ]);

    if (result.ok) setPlan(result.text);
    else setError(result.error || 'Failed to generate diet plan. Check your API key.');
    setLoading(false);
  };

  return (
    <div className="glass rounded-2xl p-5 sm:p-6 border border-white/8">
      <h3 className="text-lg font-display font-bold mb-5 flex items-center gap-2">
        <span>🥗</span> Indian Diet Planner
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {[['weight','Weight (kg)','70'],['height','Height (cm)','175']].map(([k,l,p]) => (
          <div key={k}>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">{l}</label>
            <input type="number" placeholder={p} value={form[k]}
              onChange={e => set(k, e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-cyan-400/40 transition-colors" />
          </div>
        ))}
        <div>
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Age</label>
          <input type="number" placeholder="25" value={form.age}
            onChange={e => set('age', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-cyan-400/40 transition-colors" />
        </div>
        <div>
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Activity</label>
          <select value={form.activity} onChange={e => set('activity', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-cyan-400/40 transition-colors">
            {ACTIVITIES.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div>
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Goal</label>
          <div className="flex flex-col gap-1">
            {GOALS.map(g => (
              <button key={g} onClick={() => set('goal', g)}
                className={`text-xs px-3 py-2 rounded-lg border transition-all text-left ${
                  form.goal===g ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-400' : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                }`}>{g}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Diet Type</label>
          <div className="flex flex-col gap-1">
            {DIETS.map(d => (
              <button key={d} onClick={() => set('diet', d)}
                className={`text-xs px-3 py-2 rounded-lg border transition-all text-left ${
                  form.diet===d ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-400' : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                }`}>{d}</button>
            ))}
          </div>
        </div>
      </div>

      <motion.button whileTap={{ scale:0.97 }} onClick={generate} disabled={loading}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-display font-bold text-sm mb-4 disabled:opacity-50 flex items-center justify-center gap-2">
        {loading
          ? <><motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}
              className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>Generating...</>
          : '🥗 Generate My Diet Plan'
        }
      </motion.button>

      {error && (
        <div className="flex items-start gap-2 glass border border-amber-400/25 rounded-xl px-3 py-2.5 mb-3"
          style={{background:'rgba(251,191,36,0.05)'}}>
          <AlertCircle size={14} className="text-amber-400 shrink-0 mt-0.5" strokeWidth={1.8}/>
          <p className="text-amber-300 text-xs font-mono leading-relaxed">{error}</p>
        </div>
      )}

      {plan && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="space-y-3">
          <div className="max-h-96 overflow-y-auto no-scrollbar space-y-2 pr-1">
            {parsePlan(plan, 'diet').map((item, index) => item.kind === 'day' ? (
              <div key={index} className="rounded-xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/25 px-4 py-3 mt-4 first:mt-0">
                <p className="text-sm font-display font-bold text-white">Day {item.number}{item.text ? ` - ${item.text}` : ''}</p>
              </div>
            ) : item.kind === 'section' ? (
              <div key={index} className="text-xs font-display font-bold uppercase tracking-wider text-violet-300 pt-3">{item.text}</div>
            ) : (
              <div key={index} className={`rounded-xl border px-3 py-2.5 text-xs leading-relaxed ${item.kind === 'metric' ? 'bg-emerald-500/10 border-emerald-400/20 text-emerald-200' : 'bg-white/5 border-white/8 text-slate-300'}`}>
                {item.kind === 'meal' && <span className="font-bold text-cyan-300 mr-2">{item.label}:</span>}
                {item.text}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <motion.button whileTap={{scale:0.97}} onClick={copyPlan}
              className="glass border border-white/10 hover:border-violet-400/30 text-slate-400 hover:text-violet-300 py-2.5 rounded-xl text-xs font-display font-semibold transition-all flex items-center justify-center gap-1.5">
              {copied
                ? <><Check size={11} strokeWidth={2.5} className="text-emerald-400"/> Copied!</>
                : <><Copy size={11} strokeWidth={2}/> Copy Plan</>
              }
            </motion.button>
            <motion.button whileTap={{scale:0.97}} onClick={handlePDF} disabled={pdfing}
              className="bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 hover:border-cyan-400/60 text-cyan-400 py-2.5 rounded-xl text-xs font-display font-semibold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50">
              {pdfing
                ? <motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}
                    className="block w-3 h-3 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full"/>
                : <><Download size={11} strokeWidth={2}/> Download PDF</>
              }
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
export default DietPlanner;
