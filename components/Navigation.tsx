'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import Image from 'next/image';
import FocusTrap from 'focus-trap-react';
import { useAudio } from './AudioProvider';

const CHAMBERS = [
  { id: 'threshold', label: 'Threshold', num: '01' },
  { id: 'mandate', label: 'Mandate', num: '02' },
  { id: 'artifacts', label: 'Artifacts', num: '03' },
  { id: 'codex', label: 'Codex', num: '04' },
  { id: 'archive', label: 'Evidence', num: '05' },
  { id: 'reliquary', label: 'Reliquary', num: '06' },
  { id: 'chronicles', label: 'Chronicles', num: '07' },
];

export function Navigation() {
  const { isPlaying, toggleAudio, playPulse } = useAudio();
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'EN' | 'IT' | 'DE'>('EN');
  const [depthPercent, setDepthPercent] = useState(0);
  const [activeChamber, setActiveChamber] = useState('01 · Threshold');
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [headerVisible, setHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest <= 24) {
      setHeaderVisible(true);
      setIsScrolled(false);
    } else if (latest > lastScrollY.current + 6) {
      setHeaderVisible(false);
      setIsScrolled(true);
    } else if (latest < lastScrollY.current - 4) {
      setHeaderVisible(true);
      setIsScrolled(true);
    }
    lastScrollY.current = latest;
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const pct = Math.min(100, Math.max(0, Math.round(p * 100)));
    setDepthPercent(pct);

    if (p < 0.14) setActiveChamber('01 · Threshold');
    else if (p < 0.30) setActiveChamber('02 · Mandate');
    else if (p < 0.48) setActiveChamber('03 · Artifacts');
    else if (p < 0.65) setActiveChamber('04 · The Codex');
    else if (p < 0.78) setActiveChamber('05 · Material Archive');
    else if (p < 0.90) setActiveChamber('06 · The Reliquary');
    else setActiveChamber('07 · Chronicles');
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const openMenu = () => {
    playPulse();
    setMenuOpen(true);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  const navigateTo = (id: string) => {
    playPulse();
    closeMenu();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{
          y: headerVisible ? 0 : -100,
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[80] h-20 px-6 md:px-12 flex items-center justify-between gap-8 transition-colors duration-500 ${
          isScrolled
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-[#dcc57b]/20'
            : 'bg-gradient-to-b from-[#050505]/70 to-transparent border-b border-transparent'
        }`}
      >
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#threshold"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('threshold');
          }}
          className="font-serif text-base md:text-lg tracking-[0.22em] text-[#E5E4E2] uppercase font-semibold whitespace-nowrap shrink-0 hover:text-[#dcc57b] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
        >
          KingShadP
        </a>

        {/* Zone 2: Concise Single-Line Chamber Links */}
        <nav
          aria-label="Primary chambers"
          className="hidden md:flex items-center gap-8 text-xs tracking-[0.22em] uppercase text-[#E5E4E2]/70"
        >
          {[
            { id: 'mandate', label: 'Mandate' },
            { id: 'artifacts', label: 'Artifacts' },
            { id: 'codex', label: 'Codex' },
            { id: 'reliquary', label: 'Reliquary' },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(link.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E5E4E2] transition-colors after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#dcc57b] hover:after:w-full after:transition-all after:duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sound & Portal Menu Trigger */}
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={toggleAudio}
            className="group flex items-center gap-2.5 py-2 px-3 border border-[#E5E4E2]/10 hover:border-[#B76E79]/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
            aria-label={isPlaying ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E5E4E2]/70 group-hover:text-[#E5E4E2]">
              Sound {isPlaying ? 'On' : 'Off'}
            </span>
            <span className="flex items-end gap-[2px] h-3 w-5 justify-end">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className={`w-px block ${isPlaying ? 'bg-[#dcc57b]' : 'bg-[#E5E4E2]/35'}`}
                  initial={{ height: '3px' }}
                  animate={{
                    height: isPlaying
                      ? ['3px', `${4 + ((i * 3) % 8)}px`, '3px']
                      : '3px',
                  }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    delay: i * 0.16,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
          </button>

          <button
            type="button"
            onClick={openMenu}
            className="group relative font-mono text-xs tracking-[0.25em] uppercase px-4 py-2 border border-[#E5E4E2]/20 overflow-hidden gold-dust-hover whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
            aria-label="Open Navigation Menu"
          >
            <span className="relative z-10 gold-dust-text font-medium">Menu</span>
          </button>
        </div>
      </motion.header>

      {/* Subtle Spatial Depth Indicator (Bottom Left, Desktop) */}
      <div className="fixed bottom-6 left-6 md:left-12 z-[70] pointer-events-none hidden sm:flex items-center gap-4">
        <div className="w-16 h-px bg-[#E5E4E2]/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#dcc57b]/80 transition-all duration-150"
            style={{ width: `${depthPercent}%` }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E5E4E2]/50 tabular-nums">
          {activeChamber} · {String(depthPercent).padStart(2, '0')}%
        </span>
      </div>

      {/* Screen-Reader Accessible Asymmetric Portal Overlay */}
      <dialog
        ref={dialogRef}
        className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-transparent backdrop:bg-black/95 p-0 z-[100] open:flex open:flex-col"
        onCancel={closeMenu}
      >
        {menuOpen && (
          <FocusTrap
            focusTrapOptions={{
              initialFocus: false,
              onDeactivate: closeMenu,
            }}
          >
            <div className="w-full h-full bg-[#050505] text-[#E5E4E2] flex flex-col md:flex-row relative overflow-hidden">
              {/* Close Button */}
              <button
                type="button"
                onClick={closeMenu}
                className="absolute top-6 right-6 md:top-10 md:right-12 z-50 font-mono text-xs tracking-[0.3em] uppercase text-[#E5E4E2]/80 hover:text-[#dcc57b] border border-[#E5E4E2]/15 px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
                aria-label="Close Navigation Menu"
              >
                Close
              </button>

              {/* Left Side: Editorial Visual Plate (Asymmetrical 55%) */}
              <div className="w-full md:w-[55%] h-[36vh] md:h-full relative overflow-hidden bg-[#0a0a0a]">
                <Image
                  src="/ksp2.png"
                  alt="KingShadP editorial portrait on private rooftop terrace"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover object-top brightness-90 contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#050505]/90 hidden md:block" />
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 z-10 flex items-center gap-4">
                  <Image
                    src="/spsh1.png"
                    alt="SP House Crest"
                    width={44}
                    height={44}
                    className="object-contain opacity-90"
                  />
                  <div>
                    <p className="font-serif text-lg tracking-wide text-[#E5E4E2]">
                      The Sanctum Index
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#B76E79]">
                      Seven Chambers · Private Archive
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Pushed-Right Chamber Links & 44x44 Language Controls */}
              <div className="w-full md:w-[45%] h-[64vh] md:h-full flex flex-col justify-between items-end px-8 py-10 md:px-16 md:py-20 bg-[#050505] overflow-y-auto">
                <div className="hidden md:block" />

                <nav aria-label="Sanctum chambers" className="flex flex-col items-end gap-4 md:gap-6 my-auto">
                  {CHAMBERS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                      className="group flex items-baseline gap-5 font-serif text-3xl md:text-5xl tracking-tight text-[#E5E4E2]/80 hover:text-[#E5E4E2] hover:-translate-x-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
                    >
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#B76E79] opacity-60 group-hover:opacity-100 tabular-nums">
                        {item.num}
                      </span>
                      <span className="group-hover:italic">{item.label}</span>
                    </a>
                  ))}
                </nav>

                {/* Language Toggles - 44x44px minimum touch targets */}
                <div className="flex items-center gap-3 border-t border-[#E5E4E2]/15 pt-6 mt-6">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E5E4E2]/40 mr-2">
                    Edition
                  </span>
                  {(['EN', 'IT', 'DE'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        playPulse();
                        setLanguage(lang);
                      }}
                      className={`min-w-[44px] min-h-[44px] px-3 flex items-center justify-center font-mono text-[11px] tracking-widest border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                        language === lang
                          ? 'bg-[#E5E4E2] text-[#050505] border-[#E5E4E2]'
                          : 'border-[#E5E4E2]/15 text-[#E5E4E2]/65 hover:border-[#dcc57b]/60 hover:text-[#E5E4E2]'
                      }`}
                      aria-label={`Switch language to ${lang}`}
                      aria-pressed={language === lang}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FocusTrap>
        )}
      </dialog>
    </>
  );
}
