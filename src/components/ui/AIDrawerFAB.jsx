import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Bot, Zap, Timer, Flame, Activity, Salad, ChevronLeft
} from 'lucide-react';
import ChatBot           from '../ai/ChatBot';
import WorkoutGenerator  from '../ai/WorkoutGenerator';
import WorkoutTimer      from '../ai/WorkoutTimer';
import CalorieCalculator from '../ai/CalorieCalculator';
import BMICalculator     from '../ai/BMICalculator';
import DietPlanner       from '../ai/DietPlanner';

function SparkleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L13.8 9.8L22 12L13.8 14.2L12 22L10.2 14.2L2 12L10.2 9.8Z"/>
      <path d="M19 2L19.9 5.1L23 6L19.9 6.9L19 10L18.1 6.9L15 6L18.1 5.1Z" opacity="0.5"/>
    </svg>
  );
}

const TOOLS = [
  { id:'chat',      label:'AI Chat',         desc:'Ask fitness & diet questions',  Icon:Bot,      color:'#22d3ee', bg:'rgba(34,211,238,0.1)'  },
  { id:'generator', label:'Workout Planner',  desc:'Generate personalized plans',   Icon:Zap,      color:'#0066FF', bg:'rgba(0,102,255,0.1)'   },
  { id:'timer',     label:'Workout Timer',    desc:'HIIT, Tabata & interval timer', Icon:Timer,    color:'#7B2FFF', bg:'rgba(123,47,255,0.1)'  },
  { id:'calorie',   label:'Calorie Counter',  desc:'Track daily calories & macros', Icon:Flame,    color:'#f97316', bg:'rgba(249,115,22,0.1)'  },
  { id:'bmi',       label:'BMI Calculator',   desc:'Check your body mass index',    Icon:Activity, color:'#22c55e', bg:'rgba(34,197,94,0.1)'   },
  { id:'diet',      label:'Indian Diet Plan', desc:'Custom diet with Indian foods',  Icon:Salad,    color:'#a78bfa', bg:'rgba(167,139,250,0.1)' },
];

function ToolCard({ tool, onClick }) {
  const { label, desc, Icon, color, bg } = tool;
  return (
    <motion.button whileHover={{ x:3 }} whileTap={{ scale:0.97 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors"
      style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}
      onMouseEnter={e => e.currentTarget.style.background = bg}
      onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background:bg, border:`1px solid ${color}33` }}>
        <Icon size={18} style={{ color }} strokeWidth={2}/>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-white text-sm leading-tight">{label}</p>
        <p className="text-slate-500 font-body text-xs mt-0.5 truncate">{desc}</p>
      </div>
      <span className="text-slate-600 shrink-0 text-sm">→</span>
    </motion.button>
  );
}

function ToolSkeleton() {
  return (
    <div className="p-3 space-y-3 animate-pulse">
      <div className="h-10 rounded-xl" style={{background:'rgba(255,255,255,0.05)'}}/>
      <div className="h-24 rounded-xl" style={{background:'rgba(255,255,255,0.04)'}}/>
      <div className="h-10 rounded-xl" style={{background:'rgba(255,255,255,0.05)'}}/>
      <div className="grid grid-cols-2 gap-2">
        <div className="h-8 rounded-xl" style={{background:'rgba(255,255,255,0.04)'}}/>
        <div className="h-8 rounded-xl" style={{background:'rgba(255,255,255,0.04)'}}/>
      </div>
      <div className="h-12 rounded-xl" style={{background:'rgba(255,255,255,0.06)'}}/>
    </div>
  );
}

function PanelHeader({ tool, activeTool, goBack, closeAll, closeRef }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b shrink-0"
      style={{ borderColor:'rgba(255,255,255,0.08)' }}>
      <div className="flex items-center gap-2.5">
        {tool && (
          <motion.button initial={{opacity:0}} animate={{opacity:1}}
            onClick={goBack}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 transition-all mr-0.5">
            <ChevronLeft size={16} strokeWidth={2.5}/>
          </motion.button>
        )}
        <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: activeTool ? activeTool.bg : 'rgba(34,211,238,0.1)',
            border: `1px solid ${activeTool ? activeTool.color+'33' : 'rgba(34,211,238,0.25)'}`,
          }}>
          {activeTool
            ? <activeTool.Icon size={15} style={{ color:activeTool.color }} strokeWidth={2}/>
            : <span style={{ color:'#22d3ee', display:'flex' }}><SparkleIcon /></span>
          }
        </div>
        <div>
          <p className="font-display font-bold text-sm text-white leading-none">
            {activeTool ? activeTool.label : 'AI Coach'}
          </p>
          <p className="text-[10px] font-mono mt-0.5"
            style={{ color: activeTool ? activeTool.color : '#22d3ee' }}>
            {activeTool ? activeTool.desc : 'Powered by AI'}
          </p>
        </div>
      </div>
      <button ref={closeRef} onClick={closeAll}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all">
        <X size={15} strokeWidth={2}/>
      </button>
    </div>
  );
}

function PanelContent({ tool, activeTool, goBack, closeAll, openTool, closeRef }) {
  const [showSkeleton, setShowSkeleton] = useState(false);
  const prevTool = useRef(null);

  useEffect(() => {
    if (tool && tool !== prevTool.current) {
      setShowSkeleton(true);
      const t = setTimeout(() => setShowSkeleton(false), 220);
      prevTool.current = tool;
      return () => clearTimeout(t);
    }
    if (!tool) prevTool.current = null;
  }, [tool]);

  return (
    <>
      <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
        <div className="w-9 h-1 rounded-full" style={{ background:'rgba(255,255,255,0.15)' }}/>
      </div>

      <PanelHeader tool={tool} activeTool={activeTool} goBack={goBack} closeAll={closeAll} closeRef={closeRef}/>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {!tool ? (
            <motion.div key="picker"
              initial={{ opacity:0, x:-12 }} animate={{ opacity:1, x:0 }}
              exit={{ opacity:0, x:-12 }} transition={{ duration:0.18 }}
              className="p-3 flex flex-col gap-2">
              <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest px-1 pt-1 pb-2">
                Select a tool to get started
              </p>
              {TOOLS.map(t => (
                <ToolCard key={t.id} tool={t} onClick={() => openTool(t.id)}/>
              ))}
            </motion.div>
          ) : (
            <motion.div key={tool}
              initial={{ opacity:0, x:12 }} animate={{ opacity:1, x:0 }}
              exit={{ opacity:0, x:12 }} transition={{ duration:0.18 }}
              className="p-3">
              {showSkeleton ? <ToolSkeleton /> : (
                <div>
                  {tool==='chat'      && <ChatBot />}
                  {tool==='generator' && <WorkoutGenerator panelMode={true} />}
                  {tool==='timer'     && <WorkoutTimer />}
                  {tool==='calorie'   && <CalorieCalculator />}
                  {tool==='bmi'       && <BMICalculator />}
                  {tool==='diet'      && <DietPlanner />}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ height:'env(safe-area-inset-bottom,0px)', flexShrink:0 }}/>
    </>
  );
}

export default function AIDrawerFAB() {
  const [open,  setOpen]  = useState(false);
  const [tool,  setTool]  = useState(null);
  const closeRef = useRef(null);
  const activeTool = TOOLS.find(t => t.id === tool);

  const closeAll = () => { setOpen(false); setTool(null); };
  const goBack   = () => setTool(null);
  const openTool = (id) => setTool(id);
  const toggleOpen = () => {
    setOpen(v => {
      if (!v) setTimeout(() => closeRef.current?.focus(), 50);
      return !v;
    });
  };

  const panelProps = { tool, activeTool, goBack, closeAll, openTool, closeRef };

  return (
    <>
      <motion.button
        onClick={() => toggleOpen()}
        initial={{ opacity:0, scale:0 }}
        animate={{ opacity:1, scale:1 }}
        transition={{ delay:1.2, type:'spring', bounce:0.5 }}
        whileHover={{ scale:1.1 }}
        whileTap={{ scale:0.92 }}
        className="fixed z-50 flex items-center justify-center"
        style={{
          bottom:'1.5rem', right:'1.25rem',
          width:52, height:52, borderRadius:16,
          border:'none', cursor:'pointer',
          background: open
            ? 'linear-gradient(135deg,#1a0a2e,#0a1428)'
            : 'linear-gradient(135deg,#0d1f3c,#0a0f20)',
          boxShadow: open
            ? '0 0 0 1px rgba(123,47,255,0.5), 0 8px 32px rgba(0,0,0,0.5)'
            : '0 0 0 1px rgba(34,211,238,0.35), 0 8px 32px rgba(34,211,238,0.15)',
          transition:'box-shadow 0.3s, background 0.3s',
          WebkitTapHighlightColor:'transparent',
        }}>
        <div style={{
          position:'absolute', inset:-1, borderRadius:17,
          background:'linear-gradient(135deg,#22d3ee,#7B2FFF,#0066FF)',
          padding:1,
          WebkitMask:'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
          WebkitMaskComposite:'xor', maskComposite:'exclude',
          animation:'borderFlow 4s linear infinite',
          backgroundSize:'300% 300%',
          pointerEvents:'none',
        }}/>
        {!open && (
          <div style={{
            position:'absolute', top:-2, right:-2,
            width:10, height:10, borderRadius:'50%',
            background:'#22c55e', border:'2px solid #060810',
            animation:'pulse 2s ease-in-out infinite',
          }}/>
        )}
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x"
                initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}}
                exit={{rotate:90,opacity:0}} transition={{duration:0.2}}>
                <X size={20} style={{color:'#a78bfa'}} strokeWidth={2.5}/>
              </motion.span>
            : <motion.span key="ai" style={{color:'#22d3ee'}}
                initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}}
                exit={{rotate:-90,opacity:0}} transition={{duration:0.2}}>
                <SparkleIcon/>
              </motion.span>
          }
        </AnimatePresence>

        <style>{`
          @keyframes borderFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
          @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,0.4)}70%{box-shadow:0 0 0 6px rgba(34,197,94,0)}}
        `}</style>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              transition={{ duration:0.2 }}
              onClick={closeAll}
              className="fixed inset-0 z-40"
              style={{ background:'rgba(0,0,0,0.55)', backdropFilter:'blur(3px)' }}
            />

            <motion.div
              initial={{ y:'100%' }} animate={{ y:0 }} exit={{ y:'100%' }}
              transition={{ type:'spring', bounce:0.1, duration:0.38 }}
              className="fixed bottom-0 left-0 right-0 z-50 flex flex-col sm:hidden"
              style={{
                height:'min(90dvh, 640px)',
                background:'#080c18',
                borderRadius:'20px 20px 0 0',
                borderTop:'1px solid rgba(255,255,255,0.1)',
                overflow:'hidden',
              }}>
              <PanelContent {...panelProps}/>
            </motion.div>

            <motion.div
              initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }}
              exit={{ opacity:0, x:40 }}
              transition={{ type:'spring', bounce:0.1, duration:0.35 }}
              className="fixed z-50 hidden sm:flex flex-col"
              style={{
                bottom:'5.5rem', right:'1.5rem',
                width: 'min(400px, calc(100vw - 3rem))',
                maxHeight:'min(82dvh, 660px)',
                background:'#080c18',
                borderRadius:20,
                border:'1px solid rgba(255,255,255,0.1)',
                boxShadow:'0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,211,238,0.08)',
                overflow:'hidden',
              }}>
              <PanelContent {...panelProps}/>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}