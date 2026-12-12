'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioProvider';

import obsidianMantleImg from '../src/assets/images/reliquary_obsidian_mantle_1797060128522.jpg';

interface ArchivalObject {
  id: string;
  vaultStatus: 'Sealed' | 'Active' | 'Distributed';
  dateForged: string;
  objectTitle: string;
  italicClassification: string;
  materialComposition: string;
  physicalWeight: string;
  forensicLog: string;
  containmentZone: string;
  plateImg?: StaticImageData | string;
  specs: { label: string; value: string }[];
}

const MATERIAL_ARCHIVE: ArchivalObject[] = [
  {
    id: '01',
    vaultStatus: 'Sealed',
    dateForged: 'Autumn 2024',
    objectTitle: 'The Master',
    italicClassification: 'Blueprint',
    materialComposition: '1884 Bleached Drafting Paper · Compressed Charcoal',
    physicalWeight: '320 GSM',
    forensicLog:
      'The first physical study of the Giragon and SP geometry, traced by hand prior to digital vectorization. Heavy charcoal grooves anchor the symmetry and proportion.',
    containmentZone: 'Paris Vault 04',
    plateImg: '/giragon3.png',
    specs: [
      { label: 'Oxidation', value: 'Minimal' },
      { label: 'Preservation', value: 'Vacuum Glass' },
    ],
  },
  {
    id: '02',
    vaultStatus: 'Active',
    dateForged: 'Winter 2025',
    objectTitle: 'Low-Frequency',
    italicClassification: 'Resonator Master',
    materialComposition: '1/4-inch Magnetic Tape · Machined Aluminum Spool',
    physicalWeight: '450 Grams',
    forensicLog:
      'The master analog capture of the 28Hz sub-bass anchor tones. Recorded in a cavernous brutalist sanctuary to preserve natural low-end decay.',
    containmentZone: 'Berlin Archive',
    specs: [
      { label: 'Frequency', value: '28Hz Sub-Anchor' },
      { label: 'Decay Tail', value: '7.8 Seconds' },
    ],
  },
  {
    id: '03',
    vaultStatus: 'Distributed',
    dateForged: 'Spring 2025',
    objectTitle: 'The Indigo',
    italicClassification: 'Fracture Swatch',
    materialComposition: 'Heavyweight Cotton · Kyoto Indigo Dye · Crimson Silk',
    physicalWeight: '600 GSM',
    forensicLog:
      'First successful union of concealed oxblood crimson silk against matte carbon wool. Forty successive indigo immersions yield depth that resists flat black.',
    containmentZone: 'Kyoto · Private',
    plateImg: obsidianMantleImg,
    specs: [
      { label: 'Weave Density', value: 'Industrial Heavy' },
      { label: 'Dye Baths', value: '40 Immersions' },
    ],
  },
  {
    id: '04',
    vaultStatus: 'Sealed',
    dateForged: 'Summer 2026',
    objectTitle: 'Forged Crest',
    italicClassification: 'Master Matrix',
    materialComposition: 'Milled Bronze & Grade 5 Titanium · Rose-Gold Finish',
    physicalWeight: '142 Grams',
    forensicLog:
      'The master casting plate for the SP House Seal. Precision-milled 2mm deep and hand-burnished so every hardware clasp carries identical weight.',
    containmentZone: 'Turin Foundry',
    plateImg: '/spsh1.png',
    specs: [
      { label: 'Tensile Rating', value: '900 MPa' },
      { label: 'Surface', value: 'Bead-Blasted Bronze' },
    ],
  },
];

export function Timeline() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeObject = MATERIAL_ARCHIVE[activeIndex];
  const { playPulse } = useAudio();

  return (
    <section
      id="archive"
      className="relative w-full bg-transparent py-28 md:py-44 z-20 overflow-hidden border-t border-[#E5E4E2]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Title Block */}
        <div className="mb-16 md:mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#B76E79] block mb-5">
              Chapter V · Material Archive
            </span>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-[#E5E4E2] leading-[0.95] text-balance">
              Physical <span className="italic font-light text-[#E5E4E2]/55">Evidence</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#E5E4E2]/60 leading-relaxed font-light max-w-md lg:text-right">
            Time measured not by noise, but by the physical anchors left behind across studios, foundries, and vaults.
          </p>
        </div>

        {/* Interactive Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Selector Rail */}
          <div className="lg:col-span-5 flex flex-col border-t border-[#E5E4E2]/15">
            {MATERIAL_ARCHIVE.map((obj, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => {
                    playPulse();
                    setActiveIndex(idx);
                  }}
                  className={`relative text-left py-7 px-6 transition-all duration-300 border-b border-[#E5E4E2]/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                    isActive ? 'bg-[#0a0a0a]/90 pl-9' : 'hover:bg-[#E5E4E2]/[0.02]'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors duration-300 ${
                      isActive ? 'bg-[#dcc57b]' : 'bg-transparent'
                    }`}
                  />
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] mb-2 tabular-nums">
                    <span className={isActive ? 'text-[#dcc57b]' : 'text-[#E5E4E2]/35'}>
                      {obj.id}
                    </span>
                    <span className="text-[#E5E4E2]/20" aria-hidden="true">
                      ·
                    </span>
                    <span className={isActive ? 'text-[#B76E79]' : 'text-[#E5E4E2]/40'}>
                      {obj.dateForged}
                    </span>
                  </div>
                  <h3
                    className={`font-serif text-2xl md:text-3xl tracking-tight transition-colors ${
                      isActive ? 'text-[#E5E4E2]' : 'text-[#E5E4E2]/50 hover:text-[#E5E4E2]/80'
                    }`}
                  >
                    {obj.objectTitle}{' '}
                    <span className="italic font-light">{obj.italicClassification}</span>
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Detail Exhibit */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="border border-[#E5E4E2]/12 p-8 md:p-12 relative bg-[#080808]/90 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-[#E5E4E2]/10 pb-5">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.24em] px-3 py-1 border ${
                      activeObject.vaultStatus === 'Sealed'
                        ? 'border-[#8A0F19] bg-[#5E0008]/40 text-[#E5E4E2]'
                        : 'border-[#E5E4E2]/20 bg-[#E5E4E2]/5 text-[#E5E4E2]/80'
                    }`}
                  >
                    Status: {activeObject.vaultStatus}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dcc57b]">
                    {activeObject.containmentZone}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
                  <div className="md:col-span-8">
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5E4E2]/45 block mb-2">
                      Material Composition
                    </span>
                    <p className="font-sans text-sm text-[#E5E4E2]/85 font-light mb-6">
                      {activeObject.materialComposition}
                    </p>
                    <h4 className="font-serif text-3xl md:text-5xl tracking-tight text-[#E5E4E2] leading-tight">
                      {activeObject.objectTitle}{' '}
                      <span className="italic font-light text-[#dcc57b]">
                        {activeObject.italicClassification}
                      </span>
                    </h4>
                  </div>

                  {/* Specimen Plate */}
                  <div className="md:col-span-4 relative aspect-square w-full border border-[#E5E4E2]/10 bg-[#050505] overflow-hidden flex items-center justify-center">
                    {activeObject.plateImg ? (
                      <Image
                        src={activeObject.plateImg}
                        alt={activeObject.objectTitle}
                        fill
                        sizes="200px"
                        className="object-contain p-3 opacity-90"
                      />
                    ) : (
                      <svg
                        viewBox="0 0 120 80"
                        className="w-full h-full p-4 text-[#B76E79]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      >
                        <path d="M5 40 Q 20 10, 35 40 T 65 40 T 95 40 T 115 40" />
                        <path d="M5 40 Q 20 65, 35 40 T 65 40 T 95 40 T 115 40" opacity="0.45" />
                        <line x1="0" y1="40" x2="120" y2="40" stroke="#E5E4E2" strokeOpacity="0.15" />
                      </svg>
                    )}
                  </div>
                </div>

                <div className="bg-[#050505]/90 border border-[#E5E4E2]/10 p-6 mb-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] block mb-3 text-[#B76E79]">
                    Archival Note
                  </span>
                  <p className="font-sans text-sm md:text-[15px] font-light leading-relaxed text-[#E5E4E2]/75">
                    {activeObject.forensicLog}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E4E2]/10">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                      Physical Weight
                    </span>
                    <span className="font-sans text-sm text-[#E5E4E2] tabular-nums">
                      {activeObject.physicalWeight}
                    </span>
                  </div>
                  {activeObject.specs.map((spec, i) => (
                    <div key={i}>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/40 mb-1">
                        {spec.label}
                      </span>
                      <span className="font-sans text-sm text-[#E5E4E2] tabular-nums">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
