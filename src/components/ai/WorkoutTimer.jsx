import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';

const PRESETS = [
  { name:'HIIT',     work:40, rest:20, rounds:8,  color:'from-cyan-500 to-blue-600'   },
  { name:'Tabata',   work:20, rest:10, rounds:8,  color:'from-violet-500 to-blue-600' },
  { name:'Strength', work:45, rest:90, rounds:5,  color:'from-blue-500 to-cyan-500'   },
  { name:'Cardio',   work:60, rest:30, rounds:10, color:'from-cyan-400 to-violet-500' },
];

const pad = n => String(n).padStart(2,'0');

function beep(ctx, freq=880, dur=0.12, vol=0.4) {
  if (!ctx) return;
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.connect(g); g.connect(ctx.destination);
  o.frequency.value=freq;
  g.gain.setValueAtTime(vol,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
  o.start(ctx.currentTime); o.stop(ctx.currentTime+dur);
}

// FIX: tripleBeep — use setTimeout so each beep fires at correct offset
function tripleBeep(ctx) {
  if (!ctx) return;
  [0, 180, 360].forEach(ms => setTimeout(() => beep(ctx, 1100, 0.15, 0.5), ms));
}

function WorkoutTimer() {
  const [preset,   setPreset]   = useState(0);
  const [workSec,  setWorkSec]  = useState(PRESETS[0].work);
  const [restSec,  setRestSec]  = useState(PRESETS[0].rest);
  const [rounds,   setRounds]   = useState(PRESETS[0].rounds);
  // FIX: added 'done' phase so "Workout Complete" banner can show
  const [phase,    setPhase]    = useState('idle'); // idle | work | rest | done
  const [timeLeft, setTimeLeft] = useState(0);
  const [curRound, setCurRound] = useState(1);
  const [running,  setRunning]  = useState(false);
  const audioCtx   = useRef(null);
  const intervalRef= useRef(null);
  const workRef    = useRef(workSec);
  const restRef    = useRef(restSec);
  const roundsRef  = useRef(rounds);

  useEffect(() => { workRef.current=workSec; },  [workSec]);
  useEffect(() => { restRef.current=restSec; },  [restSec]);
  useEffect(() => { roundsRef.current=rounds; }, [rounds]);

  const getAudio = () => {
    if (!audioCtx.current) audioCtx.current=new (window.AudioContext||window.webkitAudioContext)();
    return audioCtx.current;
  };

  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false); setPhase('idle'); setTimeLeft(0); setCurRound(1);
  },[]);

  const start = useCallback(() => {
    beep(getAudio(),880,0.15);
    setPhase('work'); setCurRound(1); setTimeLeft(workRef.current); setRunning(true);
  },[]);

  const pause = useCallback(() => {
    if (running) { clearInterval(intervalRef.current); setRunning(false); }
    else setRunning(true);
  },[running]);

  useEffect(() => {
    if (!running) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setPhase(curPhase => {
            if (curPhase === 'work') {
              setCurRound(cr => {
                if (cr >= roundsRef.current) {
                  clearInterval(intervalRef.current);
                  setRunning(false);
                  tripleBeep(getAudio());
                  setPhase('done');
                  return cr;
                }
                beep(getAudio(),660,0.2);
                setPhase('rest');
                setTimeLeft(restRef.current);
                return cr;
              });
            } else {
              beep(getAudio(),880,0.15);
              setPhase('work');
              setTimeLeft(workRef.current);
              setCurRound(cr => cr+1);
            }
            return curPhase;
          });
          return 0;
        }
        if ([4,3,2].includes(prev)) beep(getAudio(),660,0.08,0.25);
        return prev-1;
      });
    },1000);
    return () => clearInterval(intervalRef.current);
  },[running]);

  const applyPreset = i => {
    stop();
    setPreset(i); setWorkSec(PRESETS[i].work); setRestSec(PRESETS[i].rest); setRounds(PRESETS[i].rounds);
  };

  const isIdle = phase==='idle';
  const isWork = phase==='work';
  const isRest = phase==='rest';
  const isDone = phase==='done';
  const total  = isWork ? workSec : isRest ? restSec : workSec;
  const pct    = total>0 ? ((total-timeLeft)/total)*100 : 0;
  const RADIUS = 80;
  const CIRC   = 2*Math.PI*RADIUS;

  return (
    <div className="glass rounded-2xl p-4 sm:p-6 border border-white/8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">⏱️</span>
        <h3 className="text-base sm:text-lg font-display font-bold text-white">Workout Timer</h3>
      </div>

      <div className="grid grid-cols-2 xs:grid-cols-4 gap-2 mb-5">
        {PRESETS.map((p,i) => (
          <button key={p.name} onClick={() => applyPreset(i)}
            className={`py-2 px-2 rounded-xl text-xs font-display font-bold tracking-wider transition-all border ${
              preset===i
                ? `bg-gradient-to-r ${p.color} text-white border-transparent shadow-lg`
                : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
            }`}>{p.name}</button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 mb-5">
        <div className="relative shrink-0 w-full flex items-center justify-center">
          <div style={{ width:'clamp(140px, 45vw, 170px)', aspectRatio:'1' }} className="relative mx-auto">
            <svg viewBox="0 0 200 200" style={{ transform:'rotate(-90deg)', width:'100%', height:'100%' }}>
              <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
              <motion.circle cx="100" cy="100" r={RADIUS} fill="none"
                stroke={isRest ? '#7B2FFF' : isDone ? '#22c55e' : '#22d3ee'}
                strokeWidth="8" strokeLinecap="round"
                strokeDasharray={CIRC}
                strokeDashoffset={isDone ? 0 : CIRC-(CIRC*pct)/100}
                transition={{ duration:0.5 }}/>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                {isIdle ? (
                  <motion.div key="idle" initial={{opacity:0}} animate={{opacity:1}} className="text-center">
                    <p className="font-display font-extrabold gradient-text" style={{fontSize:'1.35rem', letterSpacing:'0.1em', lineHeight:'1'}}>GO</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">Press Start</p>
                  </motion.div>
                ) : isDone ? (
                  <motion.div key="done" initial={{scale:0.7,opacity:0}} animate={{scale:1,opacity:1}} className="text-center">
                    <p className="text-2xl mb-1">🎉</p>
                    <p className="font-display font-extrabold text-emerald-400" style={{fontSize:'0.85rem', lineHeight:'1'}}>DONE!</p>
                  </motion.div>
                ) : (
                  <motion.div key={phase+curRound} initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center">
                    <p className={`font-display font-extrabold ${isWork?'text-cyan-400':'text-violet-400'}`}
                      style={{fontSize:'1.3rem', letterSpacing:'-0.5px', lineHeight:'1'}}>
                      {pad(Math.floor(timeLeft/60))}:{pad(timeLeft%60)}
                    </p>
                    <p className={`text-[10px] font-mono tracking-widest uppercase mt-0.5 ${isWork?'text-cyan-400':'text-violet-400'}`}>
                      {isWork?'WORK':'REST'}
                    </p>
                    <p className="text-[9px] text-slate-500 font-mono mt-0.5">R {curRound}/{rounds}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3 max-w-xs">
          {[
            {label:'Work (sec)',val:workSec,set:setWorkSec,min:5, max:120,color:'text-cyan-400'},
            {label:'Rest (sec)',val:restSec,set:setRestSec,min:5, max:120,color:'text-violet-400'},
            {label:'Rounds',    val:rounds, set:setRounds, min:1, max:20, color:'text-blue-400'},
          ].map(({label,val,set,min,max,color}) => (
            <div key={label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</span>
                <span className={`text-sm font-display font-bold ${color}`}>{val}</span>
              </div>
              <input type="range" min={min} max={max} value={val} step="1"
                onChange={e => { if (!running&&isIdle) set(Number(e.target.value)); }}
                disabled={running||!isIdle}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer disabled:opacity-40"
                style={{background:`linear-gradient(to right,#22d3ee ${((val-min)/(max-min))*100}%,rgba(255,255,255,0.1) 0)`}}/>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[['Total',`${Math.round((workSec+restSec)*rounds/60)}min`],['Work',`${workSec}s`],['Rest',`${restSec}s`]].map(([l,v]) => (
              <div key={l} className="text-center bg-white/4 rounded-xl py-2 border border-white/6">
                <p className="text-xs font-display font-bold text-white">{v}</p>
                <p className="text-[9px] font-mono text-slate-500 uppercase">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        {isIdle || isDone ? (
          <motion.button whileTap={{scale:0.96}} onClick={isDone ? stop : start}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-display font-bold text-sm shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2">
            {isDone
              ? <><RotateCcw size={15} strokeWidth={2}/> Go Again</>
              : <><Play size={16} strokeWidth={2}/> Start Workout</>
            }
          </motion.button>
        ) : (
          <>
            <motion.button whileTap={{scale:0.96}} onClick={pause}
              className="flex-1 glass border border-white/15 hover:border-cyan-400/40 text-white py-3 rounded-xl font-display font-bold text-sm transition-all flex items-center justify-center gap-2">
              {running ? <><Pause size={14} strokeWidth={2}/>Pause</> : <><Play size={14} strokeWidth={2}/>Resume</>}
            </motion.button>
            <motion.button whileTap={{scale:0.96}} onClick={stop}
              className="glass border border-red-500/20 hover:border-red-500/50 text-red-400 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all flex items-center gap-1.5">
              <Square size={13} strokeWidth={2}/> Stop
            </motion.button>
          </>
        )}
      </div>

      <AnimatePresence>
        {isDone && (
          <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}
            className="mt-4 text-center bg-emerald-400/10 border border-emerald-400/20 rounded-xl py-3">
            <p className="text-sm font-display font-bold text-emerald-400">🎉 Workout Complete!</p>
            <p className="text-xs text-slate-400 mt-1">{rounds} rounds · {Math.round((workSec*rounds)/60)} min of work</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default WorkoutTimer;