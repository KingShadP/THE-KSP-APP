'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect } from 'react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => onComplete(), prefersReducedMotion ? 400 : 2100);
    return () => clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center pointer-events-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-16 h-16"
        >
          <Image
            src="/spsh1.png"
            alt="KingShadP Crest"
            fill
            priority
            className="object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-3xl md:text-5xl tracking-[0.18em] text-[#E5E4E2]"
        >
          KINGSHADP
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-mono text-[10px] tracking-[0.38em] uppercase text-[#B76E79]"
        >
          The Creator · The Create
        </motion.p>

        <div className="w-40 h-px bg-[#E5E4E2]/10 relative overflow-hidden mt-2">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#8A0F19] via-[#dcc57b] to-[#B76E79]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: prefersReducedMotion ? 0.3 : 1.7, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}
