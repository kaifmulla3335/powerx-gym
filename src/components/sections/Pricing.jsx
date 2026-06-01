import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { PLANS } from '../../constants';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { scrollToSection } from '../../utils';

function PlanCard({ plan, i }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:30 }} animate={visible ? { opacity:1, y:0 } : {}}
      transition={{ delay: i*0.12 }} whileHover={{ y:-5, transition:{ duration:0.2 } }}
      className={`relative glass rounded-2xl p-5 sm:p-6 border transition-all duration-300 flex flex-col ${plan.color}`}>

      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[9px] sm:text-[10px] font-mono font-bold px-3 sm:px-4 py-1 rounded-full tracking-widest whitespace-nowrap">
            <Sparkles size={10} strokeWidth={2} /> MOST POPULAR
          </span>
        </div>
      )}

      <h3 className={`text-base sm:text-lg font-display font-extrabold mb-2 uppercase tracking-wider ${plan.popular ? 'gradient-text' : 'text-white'}`}>
        {plan.name}
      </h3>
      <div className="flex items-end gap-1 mb-1">
        <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">{plan.price}</span>
        <span className="text-slate-400 font-body text-sm mb-1">{plan.period}</span>
      </div>
      <div className="h-px bg-gradient-to-r from-cyan-500/30 to-transparent my-4" />

      <ul className="flex flex-col gap-2.5 mb-6 flex-1">
        {plan.features.map(f => (
          <li key={f} className="flex items-start gap-2.5 font-body" style={{ fontSize:'clamp(0.82rem,1.5vw,0.92rem)' }}>
            <Check size={14} className="text-cyan-400 mt-0.5 shrink-0" strokeWidth={2.5} />
            <span className="text-slate-300">{f}</span>
          </li>
        ))}
      </ul>

      <motion.button whileTap={{ scale:0.97 }} onClick={() => scrollToSection('contact')}
        className={`w-full py-2.5 sm:py-3 rounded-xl font-display font-bold text-xs sm:text-sm tracking-widest uppercase transition-all ${
          plan.popular
            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
            : 'border border-white/15 hover:border-cyan-400/40 text-white'
        }`}>
        {plan.cta}
      </motion.button>
    </motion.div>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section-pad relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader tag="Membership" title="CHOOSE YOUR" highlight="PLAN"
          subtitle="No hidden fees. Cancel anytime. Transform from day one." />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-start">
          {PLANS.map((plan, i) => <PlanCard key={plan.name} plan={plan} i={i} />)}
        </div>
      </div>
    </section>
  );
}
export default Pricing;
