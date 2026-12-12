'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useAudio } from './AudioProvider';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [inspectWireframe, setInspectWireframe] = useState(false);
  const { playPulse } = useAudio();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);

  const enterSanctum = () => {
    playPulse();
    const el = document.getElementById('mandate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="threshold"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-20 pb-16"
    >
      {/* Center Sovereign Totem Layer pushing through the Marble Portal */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none"
      >
        <div className="relative w-[min(78vw,640px)] h-[min(78vw,640px)] opacity-55">
          <Image
            src="/giragon2.png"
            alt="The Giragon Sovereign Totem"
            fill
            priority
            sizes="(max-width: 768px) 78vw, 640px"
            className={`object-contain transition-opacity duration-700 ${
              inspectWireframe ? 'opacity-20' : 'opacity-90'
            }`}
          />
          <Image
            src="/giragon3.png"
            alt="Giragon Architectural Blueprint"
            fill
            sizes="(max-width: 768px) 78vw, 640px"
            className={`object-contain transition-opacity duration-700 ${
              inspectWireframe ? 'opacity-85' : 'opacity-0'
            }`}
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.15)_0%,rgba(5,5,5,0.86)_72%)]" />
      </motion.div>

      {/* Main Typographic Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: textOpacity, y: textY }}
        className="relative z-10 flex flex-col items-center justify-center w-full max-w-[1400px] mx-auto px-6 md:px-12 text-center"
      >
        <div className="flex items-center gap-5 mb-8">
          <span className="w-8 h-px bg-[#B76E79]/50" />
          <span className="font-mono text-[11px] uppercase tracking-[0.42em] text-[#B76E79]">
            The Creator · The Create
          </span>
          <span className="w-8 h-px bg-[#B76E79]/50" />
        </div>

        <h1 className="font-serif text-[clamp(3.5rem,12vw,12.5rem)] font-semibold italic leading-[0.82] tracking-tight text-[#E5E4E2] drop-shadow-[0_24px_60px_rgba(0,0,0,0.9)] select-none text-balance">
          KINGSHADP
        </h1>

        <p className="mt-10 max-w-xl text-center font-sans text-sm md:text-base font-light leading-relaxed text-[#E5E4E2]/75">
          KingShadP exists for those who carry vision in silence, then enter the room like thunder. Originality is not a trend. It is a standard.
        </p>

        {/* Restrained Primary Action & Blueprint Toggle */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={enterSanctum}
            className="group relative px-8 py-4 border border-[#dcc57b]/40 bg-[#050505]/70 backdrop-blur-sm font-mono text-xs uppercase tracking-[0.26em] gold-dust-hover transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
          >
            <span className="relative z-10 gold-dust-text font-medium">Enter the Sanctum</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playPulse();
              setInspectWireframe((v) => !v);
            }}
            aria-pressed={inspectWireframe}
            className={`px-6 py-4 border font-mono text-[11px] uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
              inspectWireframe
                ? 'border-[#B76E79] bg-[#B76E79]/15 text-[#E5E4E2]'
                : 'border-[#E5E4E2]/15 bg-[#050505]/50 text-[#E5E4E2]/65 hover:border-[#E5E4E2]/35 hover:text-[#E5E4E2]'
            }`}
          >
            {inspectWireframe ? 'Totem: Blueprint' : 'Totem: Bronze'}
          </button>
        </div>
      </motion.div>

      {/* Subtle Scroll Depth Line */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-20 bg-[#E5E4E2]/10 overflow-hidden z-20">
        {!prefersReducedMotion && (
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#dcc57b]/70 to-transparent"
          />
        )}
      </div>
    </section>
  );
}
