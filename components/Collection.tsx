'use client';

import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useAudio } from './AudioProvider';

import obsidianMantleImg from '../src/assets/images/reliquary_obsidian_mantle_1797060128522.jpg';
import portalTrenchImg from '../src/assets/images/reliquary_portal_trench_1797060131300.jpg';

interface ArtifactItem {
  id: string;
  num: string;
  title: string;
  material: string;
  weight: string;
  edition: string;
  provenance: string;
  img: StaticImageData | string;
}

const ARCHIVE: ArtifactItem[] = [
  {
    id: 'V-01',
    num: '01',
    title: 'Obsidian Mantle',
    material: 'Heavyweight Wool & Cotton · Oxblood Silk Lining',
    weight: '680 GSM',
    edition: '1 of 15',
    provenance: 'Kyoto Forty-Bath Indigo Base',
    img: obsidianMantleImg,
  },
  {
    id: 'V-02',
    num: '02',
    title: 'The Prime SP Crest',
    material: 'Forged Bronze Alloy · Hand-Burnished Crown',
    weight: '142 Grams',
    edition: '1 of 25',
    provenance: 'Turin Precision Foundry',
    img: '/spsh1.png',
  },
  {
    id: 'V-03',
    num: '03',
    title: 'The Portal Trench',
    material: 'Waxed Canvas · Brushed Rose-Gold Clasps',
    weight: '540 GSM',
    edition: '1 of 15',
    provenance: 'Scandinavian Pine Resin Cure',
    img: portalTrenchImg,
  },
  {
    id: 'V-04',
    num: '04',
    title: 'Atrium Lounge Uniform',
    material: 'Brushed Fleece · Embroidered Gold Giragon',
    weight: '490 GSM',
    edition: '1 of 30',
    provenance: 'Private Salon Capsule',
    img: '/ksp1.png',
  },
];

export function Collection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [blueprintMode, setBlueprintMode] = useState<boolean>(false);
  const { playPulse } = useAudio();

  const activeItem = ARCHIVE[activeIdx];

  const handleSelect = (idx: number) => {
    playPulse();
    setActiveIdx(idx);
  };

  const handleAcquireJump = () => {
    playPulse();
    document.getElementById('reliquary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="artifacts"
      className="bg-transparent py-28 md:py-44 text-[#E5E4E2] border-t border-[#E5E4E2]/10 relative z-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.36em] text-[#B76E79] block mb-5">
              Chamber 03 · Private Exhibition
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[0.94] text-balance">
              Wearable <span className="italic font-light text-[#dcc57b]">Artifacts</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#E5E4E2]/65 max-w-sm md:text-right leading-relaxed font-light">
            Physical evidence from the world of KingShadP. Inspect each piece or toggle the architectural wireframe overlay.
          </p>
        </div>

        {/* Two-Column Asymmetric Specimen Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Artifact Ledger */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E5E4E2]/15">
            {ARCHIVE.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => handleSelect(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(idx);
                    }
                  }}
                  className={`group flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E5E4E2]/10 py-8 md:py-10 px-4 transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                    isSelected ? 'bg-[#E5E4E2]/[0.04]' : 'hover:bg-[#E5E4E2]/[0.02]'
                  }`}
                >
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isSelected ? 'text-[#dcc57b]' : 'text-[#E5E4E2]/35 group-hover:text-[#B76E79]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3
                        className={`font-serif text-2xl md:text-4xl tracking-tight transition-colors ${
                          isSelected ? 'text-[#E5E4E2]' : 'text-[#E5E4E2]/70 group-hover:text-[#E5E4E2]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#E5E4E2]/45 uppercase">
                        <span>{item.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.edition}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.weight}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-0 flex items-center gap-6 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAcquireJump();
                      }}
                      className={`font-mono text-[11px] uppercase tracking-[0.22em] px-5 py-2.5 border transition-all duration-300 gold-dust-hover whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                        isSelected
                          ? 'border-[#dcc57b]/60 bg-[#0a0a0a]'
                          : 'border-[#E5E4E2]/15 bg-transparent opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <span className="relative z-10 gold-dust-text">Inspect</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Dedicated Specimen Viewport */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="border border-[#E5E4E2]/15 bg-[#080808]/90 backdrop-blur-md p-5 md:p-6 relative">
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E5E4E2]/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B76E79] tabular-nums">
                  Specimen {activeItem.id}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playPulse();
                    setBlueprintMode((b) => !b);
                  }}
                  aria-pressed={blueprintMode}
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                    blueprintMode
                      ? 'border-[#dcc57b] bg-[#dcc57b]/15 text-[#dcc57b]'
                      : 'border-[#E5E4E2]/15 text-[#E5E4E2]/65 hover:text-[#E5E4E2]'
                  }`}
                >
                  {blueprintMode ? 'Layer: Blueprint' : 'Layer: Studio Plate'}
                </button>
              </div>

              {/* Specimen Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050505] border border-[#E5E4E2]/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeItem.img}
                      alt={activeItem.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className={`object-cover transition-all duration-500 ${
                        activeItem.id === 'V-02' ? 'object-contain p-10 bg-[#070707]' : 'object-top'
                      } ${blueprintMode ? 'opacity-25 grayscale contrast-125' : 'opacity-100'}`}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Giragon Architectural Wireframe Overlay */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 flex items-center justify-center p-8 ${
                    blueprintMode ? 'opacity-85' : 'opacity-0'
                  }`}
                >
                  <Image
                    src="/giragon3.png"
                    alt=""
                    fill
                    sizes="420px"
                    className="object-contain p-8 opacity-80"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl text-[#E5E4E2]">{activeItem.title}</p>
                    <p className="font-sans text-xs text-[#E5E4E2]/65 mt-1">{activeItem.material}</p>
                  </div>
                </div>
              </div>

              {/* Technical Spec Strip */}
              <div className="grid grid-cols-2 gap-4 pt-5 mt-5 border-t border-[#E5E4E2]/10">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                    Provenance
                  </span>
                  <span className="font-sans text-xs text-[#E5E4E2]/85">{activeItem.provenance}</span>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                    Allocation
                  </span>
                  <span className="font-mono text-xs text-[#dcc57b] tabular-nums">
                    {activeItem.edition}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
