'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { useAudio } from './AudioProvider';

export function FloatingAction() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();
  const { playPulse } = useAudio();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsVisible(latest > 320);
  });

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
    exit: {
      opacity: 0,
      y: 16,
      transition: {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  const cornerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 0.7,
      scale: 1,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleScrollToReliquary = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    playPulse();
    const el = document.getElementById('reliquary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 md:right-12 z-[85]">
      <AnimatePresence>
        {isVisible && (
          <motion.a
            href="#reliquary"
            onClick={handleScrollToReliquary}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={buttonVariants}
            className="group relative flex items-center justify-center px-6 py-4 bg-[#080808]/90 backdrop-blur-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] shadow-[0_16px_40px_rgba(0,0,0,0.75)] border border-[#dcc57b]/35 overflow-hidden gold-dust-hover whitespace-nowrap"
            aria-hidden="false"
          >
            <motion.span
              variants={itemVariants}
              className="relative z-10 font-mono text-[11px] uppercase tracking-[0.24em] font-medium gold-dust-text"
            >
              Acquire Relic
            </motion.span>

            <motion.div
              variants={cornerVariants}
              className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#dcc57b] z-10 pointer-events-none"
            />
            <motion.div
              variants={cornerVariants}
              className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[#dcc57b] z-10 pointer-events-none"
            />
            <motion.div
              variants={cornerVariants}
              className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[#dcc57b] z-10 pointer-events-none"
            />
            <motion.div
              variants={cornerVariants}
              className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#dcc57b] z-10 pointer-events-none"
            />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
