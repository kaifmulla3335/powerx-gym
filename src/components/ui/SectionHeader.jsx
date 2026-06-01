import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function SectionHeader({ tag, title, highlight, subtitle, center = true }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`mb-10 md:mb-14 ${center ? 'text-center' : ''}`}
    >
      {tag && (
        <div className={`inline-flex items-center gap-2 mb-4 ${center ? 'justify-center' : ''}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-slow block shrink-0" />
          <p className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-cyan-400">{tag}</p>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-slow block shrink-0" />
        </div>
      )}
      <h2
        className="font-display font-extrabold leading-[0.95] tracking-tight uppercase"
        style={{ fontSize: 'clamp(1.9rem, 5.5vw, 4rem)' }}
      >
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-slate-400 mt-4 font-body leading-relaxed px-2 max-w-2xl mx-auto"
          style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
export default SectionHeader;
