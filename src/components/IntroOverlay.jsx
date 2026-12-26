import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'ansori_intro_seen';

const IntroOverlay = () => {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private mode
    }
    setShow(false);
  };

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(dismiss, 1750);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#070b14] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Subtle ambient radial glow */}
          <div className="absolute w-[420px] h-[420px] rounded-full bg-techBlue/10 blur-[120px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            {/* Monogram Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-12 h-12 rounded-xl bg-techBlue/15 border border-techBlue/40 flex items-center justify-center font-mono text-sm font-bold text-techBlue mb-6 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
            >
              MA
            </motion.div>

            {/* Masked Name Reveal */}
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
              >
                M. Ansori Mubarok
              </motion.h2>
            </div>

            <div className="overflow-hidden mt-1.5">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs font-mono uppercase tracking-[0.22em] text-techBlue"
              >
                Web Developer &amp; Network Engineer
              </motion.p>
            </div>

            {/* Progress Line */}
            <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mt-7">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-techBlue to-cyan-300 shadow-[0_0_10px_#06b6d4]"
              />
            </div>
          </div>

          {/* Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 text-xs font-mono text-slate-500 hover:text-slate-200 transition tracking-wider uppercase"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroOverlay;
