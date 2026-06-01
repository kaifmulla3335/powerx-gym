import { motion } from 'framer-motion';

function Button({ children, variant = 'primary', onClick, className = '', type = 'button' }) {
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25',
    outline: 'border border-white/20 hover:border-cyan-400/50 text-white hover:text-cyan-400 bg-transparent',
    ghost: 'text-slate-400 hover:text-cyan-400 bg-transparent',
  };
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
export default Button;
