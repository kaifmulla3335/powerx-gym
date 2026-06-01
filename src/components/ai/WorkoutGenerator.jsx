import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Zap, RefreshCw, ChevronRight, AlertCircle, Copy, Check, Download } from 'lucide-react';
import { callAnyAI } from '../../hooks/useAIChat';
import { downloadWorkoutPDF } from '../../utils/generatePDF';

const SYSTEM = `You are an expert certified fitness coach. Create structured, practical workout plans.
Always format output EXACTLY like this:
DAY 1 — [Muscle Group]
1. Exercise Name | Sets x Reps | Rest: Xs
(4-6 exercises per day, then:)
WEEKLY TIPS:
- tip 1
- tip 2
No extra text before or after.`;

const MUSCLE_GROUPS = [
  { id:'chest',     label:'Chest',     icon:'💪' },
  { id:'back',      label:'Back',      icon:'🔙' },
  { id:'shoulders', label:'Shoulders', icon:'🏋️' },
  { id:'arms',      label:'Arms',      icon:'💪' },
  { id:'legs',      label:'Legs',      icon:'🦵' },
  { id:'core',      label:'Core',      icon:'🎯' },
  { id:'fullbody',  label:'Full Body', icon:'⚡' },
];
const LEVELS    = ['Beginner','Intermediate','Advanced'];
const DAYS_OPTS = [2,3,4,5,6];
const GOALS     = ['Muscle Gain','Fat Loss','Strength','Endurance','Toning'];
const EQUIPMENT = ['Full Gym','Dumbbells Only','Bodyweight','Home Gym'];

function parsePlan(text) {
  if (!text) return { days:[], tips:[] };
  const sections  = text.split(/\n(?=DAY \d|WEEKLY TIPS)/i);
  const dayBlocks = sections.filter(s => /^DAY \d/i.test(s));
  const tipsBlock = sections.find(s => /^WEEKLY TIPS/i.test(s));
  const tips      = tipsBlock
    ? tipsBlock.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.replace(/^-\s*/,''))
    : [];
  return { days:dayBlocks, tips };
}

function WorkoutGenerator({ panelMode = false }) {
  const [muscles,   setMuscles]   = useState([]);
  const [level,     setLevel]     = useState('Intermediate');
  const [days,      setDays]      = useState(4);
  const [goal,      setGoal]      = useState('Muscle Gain');
  const [equipment, setEquipment] = useState('Full Gym');
  const [plan,      setPlan]      = useState('');
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [copied,    setCopied]    = useState(false);
  const [pdfing,    setPdfing]    = useState(false);

  const copyPlan = () => {
    navigator.clipboard.writeText(plan).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePDF = async () => {
    setPdfing(true);
    const muscleList = muscles.includes('fullbody') ? 'Full Body'
      : muscles.map(m => MUSCLE_GROUPS.find(g => g.id === m)?.label).join(', ');
    await new Promise(r => setTimeout(r, 100));
    downloadWorkoutPDF({ plan, muscles: muscleList, level, days, goal, equipment });
    setPdfing(false);
  };

  const toggleMuscle = (id) => {
    if (id === 'fullbody') { setMuscles(['fullbody']); return; }
    setMuscles(prev => {
      const without = prev.filter(m => m !== 'fullbody');
      return without.includes(id) ? without.filter(m => m !== id) : [...without, id];
    });
  };

  const generate = async () => {
    if (muscles.length === 0) { setError('Select at least one muscle group!'); return; }
    setLoading(true); setError(''); setPlan('');
    const muscleList = muscles.includes('fullbody') ? 'Full Body'
      : muscles.map(m => MUSCLE_GROUPS.find(g => g.id === m)?.label).join(', ');
    const result = await callAnyAI([
      { role:'system', content:SYSTEM },
      { role:'user', content:`Create a ${days}-day/week workout plan:\n- Focus: ${muscleList}\n- Level: ${level}\n- Goal: ${goal}\n- Equipment: ${equipment}` },
    ]);
    if (result.ok) setPlan(result.text);
    else setError(result.error);
    setLoading(false);
  };

  const parsed = parsePlan(plan);

  return (
    <div className="glass rounded-2xl p-4 sm:p-6 border border-white/8">
      <div className="flex items-center gap-2 mb-5">
        <Zap size={18} className="text-cyan-400" strokeWidth={1.8} />
        <h3 className="text-base sm:text-lg font-display font-bold text-white">AI Workout Generator</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-5">
          <div>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">
              Target Muscles <span className="text-cyan-400">({muscles.length} selected)</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {MUSCLE_GROUPS.map(m => (
                <motion.button key={m.id} whileTap={{scale:0.95}} onClick={() => toggleMuscle(m.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-display font-semibold transition-all ${
                    muscles.includes(m.id)
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-400/40 text-cyan-400'
                      : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}>
                  <span>{m.icon}</span><span>{m.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Days / Week</label>
            <div className="flex gap-2">
              {DAYS_OPTS.map(d => (
                <button key={d} onClick={() => setDays(d)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-display font-bold transition-all border ${
                    days===d ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent' : 'border-white/8 text-slate-400 hover:border-white/25 hover:text-white'
                  }`}>{d}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Level</label>
              <div className="flex flex-col gap-1.5">
                {LEVELS.map(l => (
                  <button key={l} onClick={() => setLevel(l)}
                    className={`py-2 px-3 rounded-xl border text-xs font-display font-semibold text-left transition-all ${
                      level===l ? 'border-cyan-400/40 bg-cyan-400/8 text-cyan-400' : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                    }`}>
                    {l==='Beginner'?'🟢':l==='Intermediate'?'🟡':'🔴'} {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Goal</label>
              <div className="flex flex-col gap-1.5">
                {GOALS.map(g => (
                  <button key={g} onClick={() => setGoal(g)}
                    className={`py-2 px-3 rounded-xl border text-xs font-display font-semibold text-left transition-all ${
                      goal===g ? 'border-violet-400/40 bg-violet-400/8 text-violet-400' : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                    }`}>{g}</button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Equipment</label>
            <div className="grid grid-cols-2 gap-2">
              {EQUIPMENT.map(e => (
                <button key={e} onClick={() => setEquipment(e)}
                  className={`py-2 px-3 rounded-xl border text-xs font-display font-semibold transition-all ${
                    equipment===e ? 'border-blue-400/40 bg-blue-400/8 text-blue-400' : 'border-white/8 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}>
                  {e==='Full Gym'?'🏋️':e==='Dumbbells Only'?'🏃':e==='Bodyweight'?'💪':'🏠'} {e}
                </button>
              ))}
            </div>
          </div>

          <motion.button whileTap={{scale:0.97}} onClick={generate}
            disabled={loading || muscles.length===0}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3.5 rounded-xl font-display font-bold text-sm shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
            {loading ? (
              <><motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}
                className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>Generating...</>
            ) : (
              <><Dumbbell size={16} strokeWidth={2}/>Generate Workout Plan</>
            )}
          </motion.button>

          {error && (
            <div className="flex items-start gap-2 glass border border-amber-400/25 rounded-xl px-3 py-2.5"
              style={{background:'rgba(251,191,36,0.05)'}}>
              <AlertCircle size={14} className="text-amber-400 shrink-0 mt-0.5" strokeWidth={1.8}/>
              <p className="text-amber-300 text-xs font-mono leading-relaxed">{error}</p>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="flex flex-col items-center justify-center gap-4 py-12">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20"/>
                <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:1.2,ease:'linear'}}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400"/>
              </div>
              <p className="text-sm text-white font-display font-bold">Building your plan...</p>
            </motion.div>
          ) : plan ? (
            <motion.div key="plan" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
              className="space-y-3 max-h-[580px] overflow-y-auto no-scrollbar pr-1">
              <div className="flex flex-wrap gap-1.5 mb-2">
                {[
                  {label: muscles.includes('fullbody') ? 'Full Body' : muscles.slice(0,2).join(' + '), color:'text-cyan-400 bg-cyan-400/10 border-cyan-400/20'},
                  {label:`${days}x/week`, color:'text-blue-400 bg-blue-400/10 border-blue-400/20'},
                  {label:level,           color:'text-violet-400 bg-violet-400/10 border-violet-400/20'},
                  {label:goal,            color:'text-amber-400 bg-amber-400/10 border-amber-400/20'},
                ].map(({label,color}) => (
                  <span key={label} className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${color}`}>{label}</span>
                ))}
              </div>

              {parsed.days.length > 0 ? parsed.days.map((block,i) => {
                const lines = block.trim().split('\n');
                const exercises = lines.slice(1).filter(l => l.trim());
                return (
                  <motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
                    className="glass rounded-2xl border border-white/8 overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-white/6"
                      style={{background:'linear-gradient(to right,rgba(34,211,238,0.08),rgba(123,47,255,0.08))'}}>
                      <p className="text-xs font-display font-extrabold text-white">{lines[0]}</p>
                    </div>
                    <div className="p-3 space-y-2">
                      {exercises.map((ex,j) => (
                        <div key={j} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                          <ChevronRight size={12} className="text-cyan-400 mt-0.5 shrink-0" strokeWidth={2.5}/>
                          <span>{ex.replace(/^\d+\.\s*/,'')}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              }) : (
                <div className="glass rounded-2xl p-4 border border-white/8 text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{plan}</div>
              )}

              {parsed.tips.length > 0 && (
                <div className="glass rounded-2xl p-4 border border-violet-400/15 space-y-2">
                  <p className="text-[10px] font-mono text-violet-400 uppercase tracking-widest mb-2">💡 Weekly Tips</p>
                  {parsed.tips.map((tip,i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <ChevronRight size={12} className="text-violet-400 mt-0.5 shrink-0" strokeWidth={2.5}/>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                <motion.button whileTap={{scale:0.97}} onClick={generate}
                  className="glass border border-white/10 hover:border-cyan-400/30 text-slate-400 hover:text-white py-2.5 rounded-xl text-xs font-display font-semibold transition-all flex items-center justify-center gap-1.5">
                  <RefreshCw size={11} strokeWidth={2}/> Redo
                </motion.button>
                <motion.button whileTap={{scale:0.97}} onClick={copyPlan}
                  className="glass border border-white/10 hover:border-violet-400/30 text-slate-400 hover:text-violet-300 py-2.5 rounded-xl text-xs font-display font-semibold transition-all flex items-center justify-center gap-1.5">
                  {copied
                    ? <><Check size={11} strokeWidth={2.5} className="text-emerald-400"/> Copied!</>
                    : <><Copy size={11} strokeWidth={2}/> Copy</>
                  }
                </motion.button>
                <motion.button whileTap={{scale:0.97}} onClick={handlePDF} disabled={pdfing}
                  className="bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 hover:border-cyan-400/60 text-cyan-400 py-2.5 rounded-xl text-xs font-display font-semibold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50">
                  {pdfing
                    ? <motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}
                        className="block w-3 h-3 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full"/>
                    : <><Download size={11} strokeWidth={2}/> PDF</>
                  }
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{opacity:0}} animate={{opacity:1}}
              className="flex flex-col items-center justify-center h-full gap-4 py-12">
              <Dumbbell size={40} className="text-white/10" strokeWidth={1}/>
              <div className="text-center">
                <p className="text-sm text-slate-500 font-body">Select muscles & preferences</p>
                <p className="text-xs text-slate-600 mt-1 font-mono">AI will build your personalized plan</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
export default WorkoutGenerator;