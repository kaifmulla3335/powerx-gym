import { motion } from 'framer-motion';

function GlowCard({ children, className = '', hover = true, glow = 'cyan' }) {
  const glowMap = {
    cyan: 'hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]',
    violet: 'hover:border-violet-500/30 hover:shadow-[0_0_30px_rgba(123,47,255,0.1)]',
    blue: 'hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(0,102,255,0.1)]',
  };
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass rounded-2xl transition-all duration-300 ${glowMap[glow]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
export default GlowCard;
