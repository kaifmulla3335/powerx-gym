import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import BackgroundOrbs from '../ui/BackgroundOrbs';
import { scrollToSection } from '../../utils';
import { STATS } from '../../constants';
import { useCountUp } from '../../hooks/useCountUp';

const WORDS = ['POWER', 'STRENGTH', 'ENDURANCE', 'LEGEND'];

function HeroStatCard({ stat }) {
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), 1200); return () => clearTimeout(t); }, []);
  const display = useCountUp(stat.value, { start: started, duration: 1600 });
  return (
    <motion.div whileHover={{ y: -3 }}
      className="glass rounded-2xl p-3 sm:p-4 text-center border border-white/6 hover:border-cyan-400/20 transition-all">
      <p className="font-display font-extrabold gradient-text-blue leading-none"
        style={{ fontSize: 'clamp(1.4rem, 5vw, 2.2rem)' }}>{display}</p>
      <p className="font-body font-semibold text-slate-500 uppercase tracking-widest mt-1"
        style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)' }}>{stat.label}</p>
    </motion.div>
  );
}

function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 pt-20 pb-12 overflow-hidden grid-bg">
      <BackgroundOrbs />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 glass border border-cyan-400/20 rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
          <span className="text-[9px] xs:text-[10px] sm:text-xs font-body font-semibold text-cyan-400 tracking-[0.15em] uppercase">
            Premium Fitness Club — Est. 2012
          </span>
        </div>
      </motion.div>

      <div className="text-center relative z-10 max-w-4xl mx-auto w-full">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-display font-extrabold leading-[0.95] tracking-tight text-white"
          style={{ fontSize: 'clamp(2.4rem, 10vw, 6.5rem)' }}>
          FORGE YOUR
          <br />
          <motion.span
            key={wordIdx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="gradient-text inline-block">
            {WORDS[wordIdx]}
          </motion.span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="text-slate-400 mt-4 font-body font-medium max-w-xl mx-auto leading-relaxed px-2"
          style={{ fontSize: 'clamp(0.85rem, 2.5vw, 1.1rem)' }}>
          PowerX Gym — world-class equipment, elite coaching and AI-powered fitness intelligence. All in one place.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
          className="flex flex-col xs:flex-row gap-3 justify-center mt-8 px-0">
          <motion.button whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3.5 rounded-2xl font-display font-bold tracking-wider shadow-lg shadow-cyan-500/25 w-full xs:w-auto flex items-center justify-center gap-2 text-sm">
            START TODAY <ArrowRight size={15} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('programs')}
            className="glass border border-white/15 text-white px-6 py-3.5 rounded-2xl font-display font-bold tracking-wider w-full xs:w-auto text-sm">
            OUR PROGRAMS
          </motion.button>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-3xl mx-auto mt-10 sm:mt-14 w-full relative z-10">
        {STATS.map((s) => (
          <HeroStatCard key={s.label} stat={s} />
        ))}
      </motion.div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30">
        <div className="w-px h-6 bg-gradient-to-b from-cyan-400 to-transparent" />
        <ChevronDown size={14} className="text-cyan-400" />
      </motion.div>
    </section>
  );
}
export default Hero;