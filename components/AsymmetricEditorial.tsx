'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useAudio } from './AudioProvider';

export function AsymmetricEditorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [plateMode, setPlateMode] = useState<'salon' | 'rooftop'>('salon');
  const { playPulse } = useAudio();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawY1 = useTransform(scrollYProgress, [0, 1], ['14%', '-14%']);
  const rawY2 = useTransform(scrollYProgress, [0, 1], ['26%', '-26%']);
  const rawY3 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  const physicsConfig = { damping: 26, stiffness: 115, mass: 1.4 };

  const y1 = useSpring(rawY1, physicsConfig);
  const y2 = useSpring(rawY2, physicsConfig);
  const y3 = useSpring(rawY3, physicsConfig);

  const m1 = prefersReducedMotion ? undefined : { y: y1 };
  const m2 = prefersReducedMotion ? undefined : { y: y2 };
  const m3 = prefersReducedMotion ? undefined : { y: y3 };

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-transparent py-28 md:py-44 z-20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Broken Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 relative min-h-[680px] items-center">
          {/* Primary Visual Plate */}
          <motion.div
            style={m1}
            className="md:col-span-7 md:col-start-1 relative h-[58vh] md:h-[740px] w-full overflow-hidden border border-[#E5E4E2]/10 bg-[#0a0a0a]"
          >
            <Image
              src={plateMode === 'salon' ? '/ksp1.png' : '/ksp2.png'}
              alt={
                plateMode === 'salon'
                  ? 'KingShadP wearing cream crew and heather slate trousers in marble lobby'
                  : 'KingShadP at golden hour on private rooftop terrace'
              }
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-top transition-all duration-700 brightness-95 contrast-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-[#050505]/25" />
            <div className="absolute inset-4 border border-[#E5E4E2]/10 z-10 pointer-events-none" />

            {/* Plate caption */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5E4E2]/80">
                {plateMode === 'salon' ? 'Plate 01 · Private Atrium' : 'Plate 02 · Golden Hour Terrace'}
              </span>
              <div className="flex items-center gap-1 bg-[#050505]/80 backdrop-blur-sm border border-[#E5E4E2]/15 p-1">
                <button
                  type="button"
                  onClick={() => {
                    playPulse();
                    setPlateMode('salon');
                  }}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    plateMode === 'salon'
                      ? 'bg-[#E5E4E2] text-[#050505]'
                      : 'text-[#E5E4E2]/65 hover:text-[#E5E4E2]'
                  }`}
                >
                  Atrium
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playPulse();
                    setPlateMode('rooftop');
                  }}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    plateMode === 'rooftop'
                      ? 'bg-[#E5E4E2] text-[#050505]'
                      : 'text-[#E5E4E2]/65 hover:text-[#E5E4E2]'
                  }`}
                >
                  Terrace
                </button>
              </div>
            </div>
          </motion.div>

          {/* Overlapping Editorial Container */}
          <motion.div
            style={m2}
            className="md:col-span-6 md:col-start-7 z-20 bg-[#080808]/95 backdrop-blur-md border border-[#E5E4E2]/15 p-8 md:p-14 lg:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.85)] relative mt-[-12%] md:mt-0"
          >
            <div className="flex items-center justify-between mb-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#B76E79]">
                Spatial Monograph
              </span>

              <a
                href="#codex"
                onClick={(e) => {
                  e.preventDefault();
                  playPulse();
                  document.getElementById('codex')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex w-11 h-11 border border-[#E5E4E2]/20 items-center justify-center text-[#E5E4E2] hover:bg-[#E5E4E2] hover:text-[#050505] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
                aria-label="Jump to the Design Codex"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                >
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                </svg>
              </a>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#E5E4E2] leading-[1.02] mb-8 text-balance">
              Physical <span className="italic font-light text-[#dcc57b]">Tension</span>
            </h2>

            <p className="font-sans text-sm md:text-[15px] font-light text-[#E5E4E2]/75 leading-relaxed mb-10 max-w-lg">
              Negative space is not an absence—it is structural authority. Every silhouette, architectural room, and inertial transition is calibrated to feel physically grounded before it feels mythic.
            </p>

            <motion.div style={m3} className="pt-8 border-t border-[#E5E4E2]/10 grid grid-cols-3 gap-6">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                  Atmosphere
                </span>
                <span className="font-serif text-lg text-[#E5E4E2]">60% Space</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                  Totem Weight
                </span>
                <span className="font-serif text-lg text-[#dcc57b]">25% Crest</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                  Motion
                </span>
                <span className="font-serif text-lg text-[#B76E79]">Inertial</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
