'use client';

import { motion, useReducedMotion } from 'motion/react';

export function Radar() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-20 mix-blend-screen"
      aria-hidden="true"
    >
      <div className="relative w-[760px] h-[760px] rounded-full border border-[#B76E79]/15 flex items-center justify-center">
        <div className="absolute w-[560px] h-[560px] rounded-full border border-[#B76E79]/20" />
        <div className="absolute w-[360px] h-[360px] rounded-full border border-[#dcc57b]/20" />
        <div className="absolute w-[180px] h-[180px] rounded-full border border-[#5E0008]/35" />
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#dcc57b]/80" />

        <div className="absolute w-full h-px bg-[#B76E79]/15" />
        <div className="absolute h-full w-px bg-[#B76E79]/15" />

        {!prefersReducedMotion && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[380px] h-[380px] origin-bottom-right top-0 left-0"
            style={{
              background:
                'conic-gradient(from 90deg at 100% 100%, transparent 0deg, rgba(183, 110, 121, 0.28) 80deg, rgba(220, 197, 123, 0.5) 90deg, transparent 92deg)',
            }}
          />
        )}

        {!prefersReducedMotion && (
          <>
            <motion.div
              initial={{ scale: 0.4, opacity: 0.8 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.4, ease: 'easeOut' }}
              className="absolute top-[190px] left-[240px] w-3 h-3 rounded-full border border-[#8A0F19] bg-[#8A0F19]/40"
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0.8 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.2, ease: 'easeOut' }}
              className="absolute bottom-[230px] right-[160px] w-2.5 h-2.5 rounded-full border border-[#dcc57b] bg-[#dcc57b]/30"
            />
          </>
        )}
      </div>
    </div>
  );
}
