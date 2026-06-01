import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { scrollToSection } from '../../utils';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (href) => { setOpen(false); scrollToSection(href.replace('#','')); };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-white/8 shadow-xl shadow-black/30' : ''
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">

          {/* Logo */}
          <button onClick={() => go('#home')} className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
              <Zap size={13} className="text-white fill-white" strokeWidth={2} />
            </div>
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white">
              POWER<span className="gradient-text">X</span>
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map(link => (
              <button key={link.label} onClick={() => go(link.href)}
                className="text-[10px] xl:text-xs font-mono tracking-widest uppercase text-slate-400 hover:text-cyan-400 transition-colors duration-200 whitespace-nowrap">
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}
              onClick={() => go('#contact')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-display font-bold tracking-wider shadow-lg shadow-cyan-500/20">
              JOIN NOW
            </motion.button>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(v => !v)}
            className="lg:hidden p-2 -mr-1 text-white rounded-lg transition-colors"
            aria-label="Toggle menu">
            <AnimatePresence mode="wait" initial={false}>
              {open
                ? <motion.span key="x"    initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:0.18}}><X    size={22}/></motion.span>
                : <motion.span key="menu" initial={{rotate:90, opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.18}}><Menu size={22}/></motion.span>
              }
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity:0, x:'100%' }}
            animate={{ opacity:1, x:0 }}
            exit={{ opacity:0, x:'100%' }}
            transition={{ duration:0.26, ease:'easeInOut' }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ background:'rgba(6,8,16,0.98)', backdropFilter:'blur(20px)', paddingTop:'56px' }}>
            <div className="flex flex-col h-full px-6 py-8 overflow-y-auto">
              <div className="flex flex-col gap-0.5 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button key={link.label}
                    initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }}
                    transition={{ delay: i*0.05 }}
                    onClick={() => go(link.href)}
                    className="text-left py-4 border-b border-white/5 last:border-0 group flex items-center justify-between">
                    <span className="font-display font-bold text-xl text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">
                      {link.label}
                    </span>
                    <span className="text-slate-600 group-hover:text-cyan-400 transition-colors text-lg">→</span>
                  </motion.button>
                ))}
              </div>
              <motion.button
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
                whileTap={{ scale:0.97 }}
                onClick={() => go('#contact')}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-display font-bold text-base tracking-widest mt-6 shadow-xl shadow-cyan-500/20">
                JOIN NOW
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export default Navbar;
