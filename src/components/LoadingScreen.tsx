import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      if (sessionStorage.getItem('aerova_intro_seen') === '1') return false;
      return true;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('aerova_intro_seen', '1');
      } catch {
        // Ignore storage restrictions
      }
    }, 1050);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071426] text-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, letterSpacing: '0.28em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.38em' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl font-medium tracking-[0.38em] pl-[0.38em]"
          >
            AEROVA
          </motion.div>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#D8B779] to-transparent"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-4 text-xs tracking-[0.22em] text-white/65"
          >
            Your Journey. Your World. Your Story.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
