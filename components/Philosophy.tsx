'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioProvider';

interface PhilosophySection {
  id: string;
  tag: string;
  title: string;
  italicTitle: string;
  summary: string;
  philosophy: string;
  example: string;
  metadata: { label: string; value: string }[];
}

const PHILOSOPHIES: PhilosophySection[] = [
  {
    id: '01',
    tag: 'Psychological Engine',
    title: 'The Divine',
    italicTitle: 'Duality',
    summary:
      'The internal tension between architectural sovereignty and the human cost of wearing the crown.',
    philosophy:
      'At the center of KingShadP sits the balance between the Creator—unyielding command and self-architecture—and the Create—vulnerability, fracture, and the private weight carried in solitude. That tension generates gravity, turning disciplined restraint into an unforgettable presence.',
    example:
      'Concealed inside the Obsidian Mantle is a single line of oxblood crimson silk—an unseen pulse beneath rigid black wool.',
    metadata: [
      { label: 'Sovereignty Axis', value: 'Creator · Create' },
      { label: 'Behavioral Tone', value: 'Calm Dominance' },
      { label: 'Proportional Rule', value: '60% Negative Space' },
    ],
  },
  {
    id: '02',
    tag: 'Symbolic Hierarchy',
    title: 'The Totems of',
    italicTitle: 'Sovereignty',
    summary: 'Three locked identifiers bridging physical craft and permanent mythology.',
    philosophy:
      'Symbols are never treated as promotional decoration. They are structural seals: the Giragon (guardian totem in bronze and silver), the SP Crest (intertwined S and P beneath the crown, pressed into metal and wax), and the serif Wordmark reserved for formal declarations.',
    example:
      'The SP Crest is never printed in loud textures; it is deep-stamped into card stock or cast in brushed rose-gold hardware.',
    metadata: [
      { label: 'Eternal Totem', value: 'The Giragon' },
      { label: 'House Seal', value: 'SP Monogram Crest' },
      { label: 'Display Voice', value: 'Editorial Serif' },
    ],
  },
  {
    id: '03',
    tag: 'Scarcity Protocol',
    title: 'Architecture of',
    italicTitle: 'Permanence',
    summary: 'Rejecting disposable cycles to forge numbered, heirloom artifacts.',
    philosophy:
      'What exists in this house belongs to a closed vault rather than mass retail. Primary relic releases are strictly capped at fifteen numbered pieces, finished using forty-bath Kyoto indigo dyeing and flame-tempered hardware built to age over decades.',
    example:
      'Every issued artifact receives a cryptographic provenance serial tied directly to its archival ledger entry.',
    metadata: [
      { label: 'Primary Cap', value: '15 Pieces Max' },
      { label: 'Textile Base', value: 'Kyoto Indigo & Pine Cure' },
      { label: 'Longevity', value: 'Generational Heirloom' },
    ],
  },
  {
    id: '04',
    tag: 'Visual Sanctum',
    title: 'Tactile Dark',
    italicTitle: 'Luxury',
    summary: 'A restrained universe sculpted from obsidian, rose gold, and oxblood crimson.',
    philosophy:
      'The aesthetic never begs for attention; it controls light. Void Black grounds the room, Platinum sharpens the linework, Oxblood Crimson supplies organic tension, and Rose Gold anchors every metallic reflection. Digital motion acts strictly as quiet seasoning.',
    example:
      'Zero-radius architectural framing and generous margins turn each screen into a dimly lit private gallery.',
    metadata: [
      { label: 'Foundation Canvas', value: 'Void Black (#050505)' },
      { label: 'Metallic Highlights', value: 'Rose Gold & Platinum' },
      { label: 'Motion Cadence', value: 'Unhurried Inertial' },
    ],
  },
];

export function Philosophy() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [interactiveMode, setInteractiveMode] = useState<'creator' | 'create'>('creator');
  const { playPulse } = useAudio();

  return (
    <section
      id="codex"
      className="relative w-full bg-transparent py-28 md:py-44 z-20 overflow-hidden border-t border-[#E5E4E2]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#B76E79] block mb-5">
              Chapter IV · The Codex
            </span>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-[#E5E4E2] leading-[0.96] text-balance">
              Codex of <span className="italic font-light text-[#dcc57b]">the Verse</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#E5E4E2]/60 max-w-md md:text-right leading-relaxed font-light">
            The psychological principles, symbolic hierarchy, and material rules governing every release from the house.
          </p>
        </div>

        {/* Main Interactive Monograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Navigation Column */}
          <div className="lg:col-span-4 flex flex-col gap-4 border-t border-[#E5E4E2]/15 pt-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#E5E4E2]/40 mb-2">
              Doctrines
            </span>

            {PHILOSOPHIES.map((item, idx) => {
              const active = activeTab === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playPulse();
                    setActiveTab(idx);
                  }}
                  className={`group text-left p-5 border transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                    active
                      ? 'border-[#dcc57b]/45 bg-[#0a0a0a]/90'
                      : 'border-[#E5E4E2]/10 bg-transparent hover:border-[#E5E4E2]/25'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#dcc57b]' : 'text-[#E5E4E2]/35'
                      }`}
                    >
                      {item.id}
                    </span>
                    <span className="text-[#E5E4E2]/20" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                        active ? 'text-[#B76E79]' : 'text-[#E5E4E2]/45 group-hover:text-[#E5E4E2]/70'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <span
                    className={`block font-serif text-2xl transition-colors ${
                      active ? 'text-[#E5E4E2]' : 'text-[#E5E4E2]/60 group-hover:text-[#E5E4E2]'
                    }`}
                  >
                    {item.title} <span className="italic font-light">{item.italicTitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Exhibit Column */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-10 bg-[#080808]/90 backdrop-blur-md border border-[#E5E4E2]/12 p-8 md:p-14 relative"
              >
                {/* Hairline corner accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#dcc57b]/60 pointer-events-none" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#dcc57b]/60 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#dcc57b]/60 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#dcc57b]/60 pointer-events-none" />

                <div className="flex flex-wrap justify-between items-center gap-3 pb-5 border-b border-[#E5E4E2]/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#B76E79] tabular-nums">
                    Doctrine {PHILOSOPHIES[activeTab].id}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E5E4E2]/45">
                    {PHILOSOPHIES[activeTab].tag}
                  </span>
                </div>

                <div className="flex flex-col gap-5">
                  <h3 className="font-serif text-3xl md:text-5xl tracking-tight text-[#E5E4E2] leading-tight">
                    {PHILOSOPHIES[activeTab].title}{' '}
                    <span className="italic font-light text-[#dcc57b]">
                      {PHILOSOPHIES[activeTab].italicTitle}
                    </span>
                  </h3>

                  <p className="font-serif italic text-lg md:text-xl text-[#E5E4E2]/85 py-4 border-y border-[#E5E4E2]/10 leading-relaxed">
                    &ldquo;{PHILOSOPHIES[activeTab].summary}&rdquo;
                  </p>

                  <p className="font-sans text-sm md:text-[15px] font-light leading-relaxed text-[#E5E4E2]/70 max-w-2xl">
                    {PHILOSOPHIES[activeTab].philosophy}
                  </p>
                </div>

                {/* Tactile Manifestation & Interactive Plates */}
                <div className="bg-[#050505]/90 border border-[#E5E4E2]/10 p-6 md:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#dcc57b] block mb-3">
                    Tactile Manifestation
                  </span>
                  <p className="font-sans text-sm font-light leading-relaxed text-[#E5E4E2]/80">
                    {PHILOSOPHIES[activeTab].example}
                  </p>

                  {activeTab === 0 && (
                    <div className="mt-8 pt-6 border-t border-[#E5E4E2]/10">
                      <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#B76E79] block mb-4">
                        Interactive Duality Lens
                      </span>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            playPulse();
                            setInteractiveMode('creator');
                          }}
                          className={`flex-1 font-mono text-xs uppercase tracking-[0.2em] py-3 text-center border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                            interactiveMode === 'creator'
                              ? 'bg-[#E5E4E2] border-[#E5E4E2] text-[#050505] font-medium'
                              : 'border-[#E5E4E2]/15 text-[#E5E4E2]/55 hover:text-[#E5E4E2]'
                          }`}
                        >
                          The Creator
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playPulse();
                            setInteractiveMode('create');
                          }}
                          className={`flex-1 font-mono text-xs uppercase tracking-[0.2em] py-3 text-center border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b] ${
                            interactiveMode === 'create'
                              ? 'bg-[#8A0F19] border-[#8A0F19] text-[#E5E4E2] font-medium'
                              : 'border-[#E5E4E2]/15 text-[#E5E4E2]/55 hover:text-[#E5E4E2]'
                          }`}
                        >
                          The Create
                        </button>
                      </div>
                      <div className="mt-4 p-5 bg-[#0a0a0a] border border-[#E5E4E2]/10 text-sm font-serif italic text-[#E5E4E2]/80 leading-relaxed">
                        {interactiveMode === 'creator'
                          ? '“I do not cater—I construct the standard.” The unyielding architectural will casting silhouettes of quiet authority.'
                          : '“Look at what was constructed, and feel the stillness required to sustain it.” The human fracture carried beneath the armor.'}
                      </div>
                    </div>
                  )}

                  {activeTab === 1 && (
                    <div className="mt-8 pt-6 border-t border-[#E5E4E2]/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="border border-[#E5E4E2]/10 bg-[#080808] p-4 flex flex-col items-center text-center gap-3">
                        <div className="relative w-14 h-14">
                          <Image src="/giragon1.png" alt="The Giragon" fill className="object-contain" />
                        </div>
                        <div>
                          <span className="block font-serif text-lg text-[#dcc57b]">The Giragon</span>
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-[#E5E4E2]/45 uppercase mt-1">
                            Guardian Totem
                          </span>
                        </div>
                      </div>
                      <div className="border border-[#E5E4E2]/10 bg-[#080808] p-4 flex flex-col items-center text-center gap-3">
                        <div className="relative w-14 h-14">
                          <Image src="/spsh1.png" alt="SP Crest" fill className="object-contain" />
                        </div>
                        <div>
                          <span className="block font-serif text-lg text-[#B76E79]">SP Crest</span>
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-[#E5E4E2]/45 uppercase mt-1">
                            House Seal
                          </span>
                        </div>
                      </div>
                      <div className="border border-[#E5E4E2]/10 bg-[#080808] p-4 flex flex-col items-center justify-center text-center gap-3">
                        <span className="font-serif italic text-xl tracking-[0.12em] text-[#E5E4E2] h-14 flex items-center">
                          KingShadP
                        </span>
                        <div>
                          <span className="block font-serif text-lg text-[#E5E4E2]">Wordmark</span>
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-[#E5E4E2]/45 uppercase mt-1">
                            Official Ledger
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E5E4E2]/10">
                  {PHILOSOPHIES[activeTab].metadata.map((meta, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E5E4E2]/40">
                        {meta.label}
                      </span>
                      <span className="font-sans text-sm text-[#dcc57b]">{meta.value}</span>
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
