'use client';

import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';

interface ObscuraFact {
  index: string;
  category: string;
  title: string;
  description: string;
}

const STATIC_FACTS: ObscuraFact[] = [
  {
    index: 'Chronicle 01',
    category: 'Pigment Study',
    title: 'The Crimson Formula',
    description:
      'The oxblood crimson pigment used across Reliquary linings is achieved through a staged light-oxidation bath inspired by seventeenth-century Florentine textiles.',
  },
  {
    index: 'Chronicle 02',
    category: 'Sonic Structure',
    title: 'The Cathedral Sessions',
    description:
      'Sub-bass textures beneath the soundscape were recorded inside a vacant brutalist masonry hall, preserving natural seven-second architectural decay.',
  },
  {
    index: 'Chronicle 03',
    category: 'Scarcity Law',
    title: 'The Limit of Fifteen',
    description:
      'House protocol dictates that no primary relic garment exceeds fifteen numbered editions, establishing permanence through deliberate scarcity.',
  },
  {
    index: 'Chronicle 04',
    category: 'Surface Cure',
    title: 'Nordic Pine Waxing',
    description:
      'The heavy canvas of the Portal Trench is treated with refined pine resin, creating a dry matte hand that develops character with wear.',
  },
  {
    index: 'Chronicle 05',
    category: 'Insignia Draft',
    title: 'Reverse Blueprint Study',
    description:
      'Early proportions of the SP Crest were drawn in charcoal over nineteenth-century European architectural elevations to lock structural symmetry.',
  },
  {
    index: 'Chronicle 06',
    category: 'Textile Base',
    title: 'Forty-Bath Kyoto Indigo',
    description:
      'Beneath the carbon black surface of the Obsidian Mantle lies a botanical indigo under-dye immersed forty times before final carbon sealing.',
  },
];

export function Chronicles() {
  const [facts, setFacts] = useState<ObscuraFact[]>(STATIC_FACTS);

  useEffect(() => {
    async function fetchLiveIntel() {
      try {
        const res = await fetch('/api/chronicles', { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          if (data.text) {
            const parsedFacts = JSON.parse(data.text);
            if (Array.isArray(parsedFacts) && parsedFacts.length > 0) {
              const sanitized = parsedFacts.map((item: ObscuraFact, i: number) => ({
                ...item,
                index: `Dispatch ${String(i + 1).padStart(2, '0')}`,
              }));
              setFacts((prev) => [...sanitized, ...prev]);
            }
          }
        }
      } catch {
        // Keep static chronicles silently if live dispatch is unavailable
      }
    }
    fetchLiveIntel();
  }, []);

  return (
    <section
      id="chronicles"
      className="relative w-full bg-transparent py-28 md:py-44 z-20 overflow-hidden border-t border-[#E5E4E2]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#B76E79] block mb-5">
              Chamber 07 · Legacy Ledger
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-[0.95] text-[#E5E4E2] text-balance">
              Archival <span className="italic text-[#dcc57b]">Chronicles</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#E5E4E2]/60 max-w-sm md:text-right leading-relaxed font-light">
            Field notes and technical fragments documenting the craft, acoustics, and lineage behind each release.
          </p>
        </div>

        {/* Clean Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {facts.map((fact, index) => (
            <motion.article
              key={`${fact.index}-${fact.title}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between p-8 md:p-10 bg-[#080808]/85 backdrop-blur-sm border border-[#E5E4E2]/10 hover:border-[#dcc57b]/40 transition-colors duration-300"
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between gap-4 border-b border-[#E5E4E2]/10 pb-4">
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#B76E79] tabular-nums">
                    {fact.index}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#E5E4E2]/45 uppercase group-hover:text-[#dcc57b] transition-colors">
                    {fact.category}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-[#E5E4E2]">
                    {fact.title}
                  </h3>
                  <p className="font-sans text-sm font-light leading-relaxed text-[#E5E4E2]/65 group-hover:text-[#E5E4E2]/85 transition-colors">
                    {fact.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-24 pt-14 border-t border-[#E5E4E2]/10 flex flex-col items-center justify-center text-center gap-3">
          <span className="font-serif italic text-xl md:text-2xl text-[#dcc57b]/85 max-w-xl leading-relaxed">
            &ldquo;We do not create to pass time. We create to anchor identity.&rdquo;
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#B76E79]">
            KingShadP · Private House
          </span>
        </div>
      </div>
    </section>
  );
}
