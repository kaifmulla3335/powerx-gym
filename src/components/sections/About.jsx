import { motion } from 'framer-motion';
import { Trophy, Users, Dumbbell, Clock, Star, ShieldCheck } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useCountUp } from '../../hooks/useCountUp';

const ABOUT_STATS = [
  { icon: Users,    value: '10K+', label: 'Active Members'  },
  { icon: Dumbbell, value: '500+', label: 'Equipment Units' },
  { icon: Clock,    value: '24/7', label: 'Access'          },
  { icon: Trophy,   value: '3x',   label: 'Award Winner'    },
];

const FEATURES = [
  { icon: ShieldCheck, text: 'NABBA Certified Trainers'  },
  { icon: Star,        text: '4.9★ Google Rating'        },
  { icon: Trophy,      text: 'Best Gym — Mumbai 2022–24' },
];

function AboutStatCard({ icon: Icon, value, label, visible }) {
  const display = useCountUp(value, { start: visible, duration: 1600 });
  return (
    <div className="glass rounded-xl p-3 border border-white/6 text-center">
      <Icon size={18} className="text-cyan-400 mx-auto mb-2" />
      <div className="font-display font-extrabold gradient-text-blue leading-none mb-1"
        style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)' }}>{display}</div>
      <div className="font-body font-semibold text-slate-500 uppercase tracking-wide"
        style={{ fontSize: '0.62rem' }}>{label}</div>
    </div>
  );
}

function About() {
  const { ref, visible } = useScrollAnimation();
  return (
    <section id="about" className="section-pad relative" style={{ background: 'linear-gradient(to bottom, #060810, #080d1a)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          <motion.div ref={ref}
            initial={{ opacity: 0, x: -28 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}>
            <SectionHeader tag="Our Story" title="NOT JUST A" highlight="GYM." center={false} />
            <p className="text-slate-400 font-body font-medium leading-relaxed mb-4"
              style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1rem)' }}>
              Since 2012, PowerX has been Mumbai's premier destination for serious athletes and fitness
              beginners alike. Our 20,000 sq ft facility houses premium equipment from across the globe.
            </p>
            <p className="text-slate-400 font-body font-medium leading-relaxed mb-8"
              style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1rem)' }}>
              Our 50+ certified coaches bring championship-level expertise to every session.
              We don't just train bodies — we build champions.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {FEATURES.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 glass border border-cyan-400/15 rounded-full px-3 py-1.5">
                  <Icon size={13} className="text-cyan-400 shrink-0" />
                  <span className="text-xs font-body font-semibold text-slate-300">{text}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ABOUT_STATS.map(({ icon, value, label }) => (
                <AboutStatCard key={label} icon={icon} value={value} label={label} visible={visible} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="glass border border-cyan-400/15 rounded-3xl p-7 sm:p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 30%, #22d3ee, transparent 70%)' }} />
              <div className="relative z-10">
                <Trophy size={56} className="text-cyan-400 mx-auto mb-5" />
                <h3 className="font-display font-extrabold text-white uppercase tracking-wide mb-3"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)' }}>Award-Winning Facility</h3>
                <p className="text-slate-400 font-body font-medium text-sm leading-relaxed mb-5">
                  Best Gym in Western India<br />2022 · 2023 · 2024<br />
                  National Fitness Awards Finalist
                </p>
                <div className="flex justify-center gap-1 mb-2">
                  {[1,2,3,4,5].map(s => <Star key={s} size={20} className="text-cyan-400" fill="#22d3ee" />)}
                </div>
                <p className="text-slate-500 font-body text-xs tracking-wide">4.9/5 from 3,200+ verified reviews</p>

                <div className="mt-6 glass rounded-xl p-4 text-left border border-white/6">
                  <p className="text-slate-300 text-sm font-body font-medium italic leading-relaxed">
                    "Best investment I ever made. The coaches are world-class and the equipment is insane."
                  </p>
                  <p className="text-cyan-400 font-body font-bold text-xs mt-2 tracking-wide">— Rahul M., Pro Member</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export default About;