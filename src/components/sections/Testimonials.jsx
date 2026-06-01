import { useRef } from 'react';
import { TESTIMONIALS } from '../../constants';
import SectionHeader from '../ui/SectionHeader';

const CARDS = [...TESTIMONIALS, ...TESTIMONIALS];

function TestimonialCard({ t }) {
  return (
    <div className="glass rounded-2xl p-5 sm:p-6 border border-white/8 hover:border-cyan-400/20 transition-all shrink-0"
      style={{ width: 'clamp(280px, 38vw, 360px)' }}>
      <div className="flex gap-0.5 mb-3">
        {'★★★★★'.split('').map((s, j) => (
          <span key={j} className="text-cyan-400 text-sm">{s}</span>
        ))}
      </div>
      <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-400/20 flex items-center justify-center text-sm font-bold text-cyan-400 shrink-0">
          {t.name[0]}
        </div>
        <div>
          <p className="text-sm font-display font-semibold text-white">{t.name}</p>
          <p className="text-xs text-cyan-400 font-mono">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const trackRef = useRef(null);

  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Members Say" title="SUCCESS" highlight="STORIES" center />
      </div>

      <div className="relative mt-10"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}>

        <style>{`
          .marquee-track { animation: marquee 32s linear infinite; }
          .marquee-track:hover { animation-play-state: paused; }
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>

        <div ref={trackRef}
          className="marquee-track flex gap-4"
          style={{ width: 'max-content' }}>
          {CARDS.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;