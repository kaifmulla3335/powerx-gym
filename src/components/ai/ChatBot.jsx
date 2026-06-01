import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, RefreshCw, AlertCircle } from 'lucide-react';
import { useAIChat } from '../../hooks/useAIChat';

const SYSTEM = `You are PowerX AI Coach — an expert fitness and nutrition coach at PowerX Gym, Mumbai.
Help members with personalized workout plans, diet advice, motivation, and fitness tips.
Keep responses concise (3-5 sentences), actionable and motivating. Use 1-2 emojis max.
For diet, always include Indian food options (dal, roti, rice, paneer, chicken, eggs etc).
Always encourage members to visit PowerX Gym for in-person training.`;

const QUICK = [
  '7-day weight loss plan',
  'Indian diet for muscle gain',
  'Best beginner exercises',
  'Daily calorie calculation',
];

// Lightweight markdown renderer — handles bold, bullets, line breaks
function SimpleMarkdown({ text }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const isBullet = /^[-*•]\s/.test(line.trim());
        const content = line.replace(/^[-*•]\s/, '');
        const parts = content.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
          p.startsWith('**') && p.endsWith('**')
            ? <strong key={j} className="text-white font-semibold">{p.slice(2,-2)}</strong>
            : p
        );
        return isBullet
          ? <div key={i} className="flex items-start gap-1.5"><span className="text-cyan-400 mt-0.5 shrink-0">•</span><span>{parts}</span></div>
          : <div key={i}>{parts}</div>;
      })}
    </div>
  );
}

function ChatBot() {
  const { messages, loading, error, sendMessage, reset } = useAIChat(SYSTEM);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (messages.length > 0 || loading) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const send = (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    sendMessage(msg);
    setInput('');
  };

  return (
    <div className="glass rounded-2xl border border-white/8 overflow-hidden flex flex-col"
      style={{ height: 'clamp(460px, 55vw, 560px)' }}>

      <div className="flex items-center justify-between px-4 py-3 border-b border-white/6 shrink-0"
        style={{ background: 'rgba(255,255,255,0.025)' }}>
        <div className="flex items-center gap-2.5">
          <div className="relative shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-sm">
              🤖
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2"
              style={{ borderColor: '#0a0d18' }} />
          </div>
          <div>
            <p className="text-sm font-display font-bold text-white leading-none mb-0.5">PowerX AI Coach</p>
            <div className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-400 inline-block animate-pulse-slow" />
              <span className="text-[10px] font-body text-emerald-400">Online</span>
            </div>
          </div>
        </div>
        <button onClick={reset}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all"
          title="Clear chat">
          <RefreshCw size={13} strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 sm:p-4 flex flex-col gap-3 no-scrollbar">

        {messages.length === 0 && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <div className="flex items-start gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs shrink-0 mt-0.5">
                🤖
              </div>
              <div className="bg-white/5 border border-white/6 rounded-2xl rounded-tl-sm px-3.5 py-3 font-body text-slate-200 leading-relaxed max-w-[88%]"
                style={{ fontSize:'clamp(0.82rem,1.5vw,0.9rem)' }}>
                Hey! I'm your PowerX AI Fitness Coach 💪 Tell me your goals and I'll craft your perfect plan!
              </div>
            </div>

            <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mb-2 px-1">Quick questions</p>
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
              {QUICK.map(q => (
                <motion.button key={q} onClick={() => send(q)}
                  whileTap={{ scale: 0.97 }}
                  className="text-left font-body font-medium text-slate-400 hover:text-cyan-400 bg-white/3 hover:bg-white/5 border border-white/6 hover:border-cyan-400/25 rounded-xl px-3 py-2.5 transition-all flex items-center justify-between gap-2"
                  style={{ fontSize:'clamp(0.75rem,1.5vw,0.82rem)' }}>
                  <span>{q}</span>
                  <span className="text-slate-600 shrink-0">→</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end msg-out' : 'justify-start msg-in'}`}>
            {m.role !== 'user' && (
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-[10px] shrink-0 mb-0.5">
                🤖
              </div>
            )}
            <div className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl font-body leading-relaxed break-words ${
              m.role === 'user'
                ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-br-sm'
                : 'bg-white/5 border border-white/6 text-slate-200 rounded-bl-sm'
            }`} style={{ fontSize:'clamp(0.82rem,1.5vw,0.9rem)' }}>
              {m.role === 'user' ? m.text : <SimpleMarkdown text={m.text} />}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-end gap-2 msg-in">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-[10px] shrink-0">
              🤖
            </div>
            <div className="bg-white/5 border border-white/6 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
              {[0,1,2].map(d => (
                <span key={d} className="dot-bounce w-1.5 h-1.5 rounded-full bg-cyan-400 block"
                  style={{ animationDelay:`${d*0.15}s` }} />
              ))}
            </div>
          </div>
        )}

        {error && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            className="flex items-start gap-2 rounded-xl px-3 py-2.5 border border-amber-400/20"
            style={{ background:'rgba(251,191,36,0.05)' }}>
            <AlertCircle size={13} className="text-amber-400 shrink-0 mt-0.5" strokeWidth={1.8} />
            <p className="text-amber-300 font-body leading-relaxed" style={{ fontSize:'0.78rem' }}>{error}</p>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="px-3 py-2.5 border-t border-white/6 flex gap-2 shrink-0"
        style={{ background:'rgba(255,255,255,0.02)' }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask about workouts, diet, recovery…"
          className="flex-1 bg-white/5 border border-white/8 rounded-full px-4 py-2.5 text-white font-body placeholder:text-slate-600 transition-all"
          style={{ fontSize:'clamp(0.82rem,1.5vw,0.9rem)' }} />
        <motion.button onClick={() => send()} disabled={loading} whileTap={{ scale:0.92 }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 transition-all"
          style={{
            background: loading ? '#1e293b' : 'linear-gradient(135deg,#22d3ee,#0066FF)',
            boxShadow: loading ? 'none' : '0 4px 16px rgba(34,211,238,0.3)',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}>
          <Send size={14} strokeWidth={2} />
        </motion.button>
      </div>
    </div>
  );
}
export default ChatBot;