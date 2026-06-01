import { motion } from 'framer-motion';
import { Dumbbell, Flame, Shield, Leaf, Zap, Waves, ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../../constants';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const ICONS = {
  'POWERLIFTING':    Dumbbell,
  'HIIT & CARDIO':   Flame,
  'BOXING & MMA':    Shield,
  'YOGA & MOBILITY': Leaf,
  'CROSSFIT':        Zap,
  'CYCLE STUDIO':    Waves,
};

const colorMap = {
  cyan:   'border-cyan-400/15 hover:border-cyan-400/40 from-cyan-500/5',
  blue:   'border-blue-500/15 hover:border-blue-500/40 from-blue-500/5',
  violet: 'border-violet-500/15 hover:border-violet-500/40 from-violet-500/5',
};
const tagColor = {
  cyan:   'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
  blue:   'bg-blue-500/10 text-blue-400 border-blue-500/20',
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
};
const iconColor = {
  cyan: 'text-cyan-400', blue: 'text-blue-400', violet: 'text-violet-400',
};

function ProgramCard({ p, i }) {
  const { ref, visible } = useScrollAnimation();
  const Icon = ICONS[p.title] || Zap;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.08, duration: 0.5 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`relative p-4 sm:p-5 rounded-2xl border bg-gradient-to-br ${colorMap[p.color]} to-transparent transition-all duration-300 cursor-pointer group`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${iconColor[p.color]} shrink-0`}
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Icon size={20} strokeWidth={1.8} />
        </div>
        <span className={`text-[9px] font-mono font-semibold tracking-widest px-2.5 py-1 rounded-full border ${tagColor[p.color]}`}>
          {p.tag}
        </span>
      </div>
      <h3 className="text-sm sm:text-base font-display font-extrabold mb-2 text-white uppercase tracking-wide">{p.title}</h3>
      <p className="text-slate-400 font-body leading-relaxed" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>{p.desc}</p>
      <div className={`mt-4 flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase group-hover:gap-2.5 transition-all ${iconColor[p.color]}`}>
        <span>Explore</span>
        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

function Programs() {
  return (
    <section id="programs" className="section-pad relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="What We Offer" title="ELITE" highlight="PROGRAMS"
          subtitle="From raw strength to mindful recovery — we have a program built for your goals." />
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          {PROGRAMS.map((p, i) => <ProgramCard key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
export default Programs;
