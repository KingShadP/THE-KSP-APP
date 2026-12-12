'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

const DOCTRINES = [
  {
    num: '01',
    text: 'Command complete attention without ever needing to raise your voice.',
  },
  {
    num: '02',
    text: 'Treat the vessel as structural luxury. Every seam and proportion carries intent.',
  },
  {
    num: '03',
    text: 'Maintain disciplined distance. Let permanence speak louder than noise.',
  },
];

export function Mandate() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0.08, 0.32], [0.2, 1]);
  const y = useTransform(scrollYProgress, [0.08, 0.32], [40, 0]);

  return (
    <section id="mandate" className="relative w-full bg-transparent py-28 md:py-44 z-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E5E4E2]/15 to-transparent mb-24" />

        <motion.div
          ref={ref}
          style={prefersReducedMotion ? undefined : { opacity, y }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start"
        >
          {/* Left Column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <span className="font-mono text-[11px] tracking-[0.34em] uppercase text-[#B76E79]">
              Doctrine 01 · House Standard
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#E5E4E2] leading-[1.06] tracking-tight text-balance">
              The Architecture <br />
              <span className="italic font-light text-[#dcc57b]">of Identity.</span>
            </h2>
          </div>

          <div className="hidden md:block md:col-span-1" />

          {/* Right Column */}
          <div className="md:col-span-6 flex flex-col gap-10 font-sans md:pt-4">
            <div className="text-sm md:text-base leading-relaxed text-[#E5E4E2]/75 font-light space-y-5 max-w-2xl">
              <p>
                We reject the transient pace of disposable merchandise. Every work forged inside this vault is wearable evidence pulled from a private mythology—engineered to outlast seasons and anchor presence.
              </p>
              <p className="font-serif italic text-lg md:text-xl text-[#E5E4E2]/90">
                This is not a label. It is a permanent ledger.
              </p>
            </div>

            <div className="flex flex-col border-t border-[#E5E4E2]/10 pt-8 gap-6">
              {DOCTRINES.map((item) => (
                <div
                  key={item.num}
                  className="flex items-baseline gap-6 group py-2 border-b border-[#E5E4E2]/[0.05] last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#B76E79] tabular-nums shrink-0">
                    {item.num}.
                  </span>
                  <p className="text-sm md:text-[15px] tracking-wide text-[#E5E4E2]/70 group-hover:text-[#E5E4E2] transition-colors duration-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
