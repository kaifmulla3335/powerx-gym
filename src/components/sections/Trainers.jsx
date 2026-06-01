import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { TRAINERS } from '../../constants';

const SportIcons = {
  Powerlifting: () => (
    <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
      <rect x="1"  y="17" width="5"  height="6"  rx="2"    fill="#22d3ee" opacity="0.7"/>
      <rect x="34" y="17" width="5"  height="6"  rx="2"    fill="#22d3ee" opacity="0.7"/>
      <rect x="6"  y="14" width="5"  height="12" rx="2.5"  fill="#22d3ee"/>
      <rect x="29" y="14" width="5"  height="12" rx="2.5"  fill="#22d3ee"/>
      <rect x="11" y="19" width="18" height="2.5" rx="1.25" fill="white" opacity="0.85"/>
    </svg>
  ),
  HIIT: () => (
    <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
      <defs>
        <linearGradient id="hiit-g" x1="4" y1="5" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee"/>
          <stop offset="100%" stopColor="#7B2FFF"/>
        </linearGradient>
      </defs>
      <path d="M20 5 L24 16 L36 16 L26 23 L30 34 L20 27 L10 34 L14 23 L4 16 L16 16 Z"
        fill="url(#hiit-g)" opacity="0.95"/>
    </svg>
  ),
  Boxing: () => (
    <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
      <rect x="8"  y="14" width="20" height="16" rx="6"   fill="#7B2FFF" opacity="0.9"/>
      <rect x="10" y="16" width="16" height="5"  rx="2.5" fill="white"   opacity="0.15"/>
      <rect x="8"  y="11" width="20" height="6"  rx="3"   fill="#5b21b6"/>
      <rect x="14" y="7"  width="8"  height="5"  rx="2.5" fill="#5b21b6"/>
    </svg>
  ),
  Yoga: () => (
    <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
      <circle cx="20" cy="9" r="4" fill="#22d3ee"/>
      <path d="M20 13 L20 24" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 18 L12 14" stroke="#7B2FFF" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 18 L28 14" stroke="#7B2FFF" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 24 L13 31" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 24 L27 31" stroke="#7B2FFF" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
};

const META = [
  {
    iconKey: 'Powerlifting',
    accent: '#22d3ee', accentBg: 'rgba(34,211,238,0.08)', accentBorder: 'rgba(34,211,238,0.2)',
    cardBorder: 'rgba(34,211,238,0.15)',
    topBar: 'linear-gradient(to right, transparent, #22d3ee, transparent)',
  },
  {
    iconKey: 'HIIT',
    accent: '#06b6d4', accentBg: 'rgba(6,182,212,0.08)', accentBorder: 'rgba(6,182,212,0.2)',
    cardBorder: 'rgba(123,47,255,0.15)',
    topBar: 'linear-gradient(to right, transparent, #22d3ee, #7B2FFF, transparent)',
  },
  {
    iconKey: 'Boxing',
    accent: '#a78bfa', accentBg: 'rgba(167,139,250,0.08)', accentBorder: 'rgba(167,139,250,0.2)',
    cardBorder: 'rgba(167,139,250,0.15)',
    topBar: 'linear-gradient(to right, transparent, #7B2FFF, transparent)',
  },
  {
    iconKey: 'Yoga',
    accent: '#22d3ee', accentBg: 'rgba(34,211,238,0.08)', accentBorder: 'rgba(34,211,238,0.2)',
    cardBorder: 'rgba(34,211,238,0.12)',
    topBar: 'linear-gradient(to right, transparent, #7B2FFF, #22d3ee, transparent)',
  },
];

function TrainerCard({ t, meta, i }) {
  const { ref, visible } = useScrollAnimation();
  const Icon = SportIcons[meta.iconKey];
  const tags = t.spec.split(' · ');

  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:24 }}
      animate={visible ? { opacity:1, y:0 } : {}}
      transition={{ delay: i*0.1, duration:0.5 }}
      whileHover={{ y:-5, transition:{ duration:0.2 } }}
      className="relative rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
        border: `1px solid ${meta.cardBorder}`,
        backdropFilter: 'blur(20px)',
      }}>

      {/* Top gradient bar */}
      <div className="h-0.5 w-full" style={{ background: meta.topBar }} />

      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none"
        style={{ background:`radial-gradient(circle at top right, ${meta.accent}18, transparent 70%)` }} />

      <div className="p-4 sm:p-5 relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: `linear-gradient(135deg, ${meta.accentBg}, rgba(255,255,255,0.03))`,
              border: `1px solid ${meta.accentBorder}`,
              boxShadow: `0 0 12px ${meta.accent}20`,
            }}>
            <Icon />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-extrabold text-white uppercase tracking-wide leading-none mb-1"
              style={{ fontSize:'clamp(0.85rem,2.5vw,1rem)' }}>
              {t.name}
            </h3>
            <p className="font-body font-semibold mb-1.5 truncate"
              style={{ fontSize:'0.78rem', color: meta.accent }}>
              {t.role}
            </p>
            <div className="flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                style={{ color:'#475569', flexShrink:0 }}>
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="font-body text-slate-500" style={{ fontSize:'0.72rem' }}>
                {t.exp} experience
              </span>
            </div>
          </div>
        </div>

        <div className="mb-3" style={{ height:'1px', background:`linear-gradient(to right, ${meta.accent}30, transparent)` }} />

        <div className="flex flex-wrap gap-1.5">
          {tags.map(tag => (
            <span key={tag}
              className="inline-flex items-center gap-1 font-body font-semibold rounded-full px-2.5 py-1"
              style={{
                fontSize: '0.7rem', color: meta.accent,
                background: meta.accentBg, border: `1px solid ${meta.accentBorder}`,
              }}>
              <span style={{ width:4, height:4, borderRadius:'50%', background:meta.accent, display:'inline-block', flexShrink:0 }} />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Trainers() {
  return (
    <section id="trainers" className="section-pad relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="Meet The Team" title="ELITE" highlight="TRAINERS" center />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TRAINERS.map((t, i) => (
            <TrainerCard key={t.name} t={t} meta={META[i]} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trainers;