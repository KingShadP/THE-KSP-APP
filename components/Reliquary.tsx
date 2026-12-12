'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image, { StaticImageData } from 'next/image';
import { Radar } from './Radar';
import { useAudio } from './AudioProvider';

import obsidianMantleImg from '../src/assets/images/reliquary_obsidian_mantle_1797060128522.jpg';
import portalTrenchImg from '../src/assets/images/reliquary_portal_trench_1797060131300.jpg';

interface ReliquaryArtifact {
  id: string;
  title: string;
  material: string;
  edition: string;
  img: StaticImageData | string;
}

const ARTIFACTS: ReliquaryArtifact[] = [
  {
    id: 'VAULT-001',
    title: 'Obsidian Mantle',
    material: 'Heavyweight Wool · Oxblood Silk Lining',
    edition: '1 of 50',
    img: obsidianMantleImg,
  },
  {
    id: 'VAULT-002',
    title: 'The Prime Crest',
    material: 'Forged Bronze Alloy · Matte Finish',
    edition: '1 of 25',
    img: '/spsh1.png',
  },
  {
    id: 'VAULT-003',
    title: 'The Portal Trench',
    material: 'Waxed Canvas · Rose-Gold Hardware',
    edition: '1 of 15',
    img: portalTrenchImg,
  },
];

export function Reliquary() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeArtifact, setActiveArtifact] = useState<ReliquaryArtifact | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [serialNumber, setSerialNumber] = useState('');
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { playPulse } = useAudio();

  const closeModal = useCallback(() => {
    setSubmitted(false);
    setActiveArtifact(null);
    setFormData({ name: '', email: '', message: '' });
    setSerialNumber('');
    setCopied(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeArtifact) {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArtifact, closeModal]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setMousePos({ x, y });
  };

  const generateSerialNumber = (id: string) => {
    const hex = Math.random().toString(16).slice(2, 8).toUpperCase();
    return `SP-${id}-${hex}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playPulse();
    if (activeArtifact) {
      setSerialNumber(generateSerialNumber(activeArtifact.id));
    }
    setSubmitted(true);
  };

  const handleCopySerial = () => {
    if (!serialNumber) return;
    navigator.clipboard?.writeText(serialNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="reliquary"
      className="relative w-full bg-transparent py-28 md:py-44 z-20 overflow-hidden border-t border-[#E5E4E2]/10"
      onMouseMove={handleMouseMove}
    >
      <Radar />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#B76E79] block mb-5">
              Chamber 06 · Provenance Vault
            </span>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-[#E5E4E2] leading-[0.95] text-balance">
              The <span className="italic font-light text-[#dcc57b]">Reliquary</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#E5E4E2]/60 max-w-sm md:text-right leading-relaxed font-light">
            Select an artifact to initiate an acquisition inquiry and mint a numbered Certificate of Provenance.
          </p>
        </div>

        {/* Staggered Artifact List */}
        <div className="flex flex-col relative z-20 border-t border-[#E5E4E2]/15">
          {ARTIFACTS.map((artifact, i) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: i * 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col lg:flex-row items-start lg:items-center justify-between border-b border-[#E5E4E2]/10 py-10 md:py-14 px-4 transition-colors duration-300 hover:bg-[#E5E4E2]/[0.03] cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => {
                playPulse();
                setActiveArtifact(artifact);
              }}
            >
              <div className="flex w-full lg:w-7/12 items-baseline gap-6 lg:gap-12">
                <span className="font-mono text-xs tabular-nums text-[#E5E4E2]/35 group-hover:text-[#dcc57b] transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col">
                  <h3 className="font-serif text-3xl md:text-5xl tracking-tight text-[#E5E4E2] group-hover:text-white transition-colors">
                    {artifact.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5E4E2]/45 mt-3 tabular-nums">
                    {artifact.id} · Edition {artifact.edition}
                  </p>
                </div>
              </div>

              <div className="mt-6 lg:mt-0 flex w-full lg:w-5/12 items-center justify-between lg:justify-end lg:gap-12 relative z-10">
                <div className="font-sans text-xs text-[#E5E4E2]/55 hidden lg:block text-right">
                  {artifact.material}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playPulse();
                    setActiveArtifact(artifact);
                  }}
                  className="font-mono text-[11px] uppercase tracking-[0.22em] px-7 py-3.5 border border-[#dcc57b]/40 bg-[#080808] gold-dust-hover transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
                >
                  <span className="relative z-10 gold-dust-text font-medium">Request Access</span>
                </button>
              </div>

              {/* Hover Specimen Preview */}
              <AnimatePresence>
                {hoveredIdx === i && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden lg:block absolute right-52 top-1/2 -translate-y-1/2 w-[260px] h-[340px] pointer-events-none z-20"
                  >
                    <motion.div
                      animate={{ x: mousePos.x * -18, y: mousePos.y * -18 }}
                      transition={{ type: 'spring', stiffness: 75, damping: 24 }}
                      className="relative w-full h-full overflow-hidden border border-[#dcc57b]/30 bg-[#070707] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                    >
                      <Image
                        src={artifact.img}
                        alt={artifact.title}
                        fill
                        sizes="260px"
                        className={
                          artifact.id === 'VAULT-002'
                            ? 'object-contain p-6'
                            : 'object-cover brightness-90 contrast-110'
                        }
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Acquisition & Provenance Certificate Modal */}
      <AnimatePresence>
        {activeArtifact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[110] flex items-center justify-center p-6 md:p-12"
            role="dialog"
            aria-modal="true"
            aria-label={`Acquisition request for ${activeArtifact.title}`}
          >
            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[620px] bg-[#080808] border border-[#E5E4E2]/15 p-8 md:p-12 relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-6 right-6 font-mono text-[11px] uppercase tracking-[0.24em] text-[#E5E4E2]/65 hover:text-[#dcc57b] border border-[#E5E4E2]/15 px-3 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
              >
                Close
              </button>

              <div className="mb-8 pr-20">
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#B76E79] block mb-2">
                  Acquisition Inquiry · {activeArtifact.id}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-[#E5E4E2]">
                  {activeArtifact.title}
                </h3>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative p-8 md:p-10 text-center flex flex-col items-center justify-center gap-6 bg-[#050505] border border-[#dcc57b]/35"
                >
                  <div className="relative w-20 h-20">
                    <Image
                      src="/spsh1.png"
                      alt="KingShadP Official Seal"
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h4 className="font-serif italic text-3xl text-[#E5E4E2]">
                      Certificate of Provenance
                    </h4>
                    <div className="w-12 h-px bg-[#dcc57b]/40 mx-auto mt-3" />
                  </div>

                  <div className="flex flex-col gap-5 w-full text-center">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-[#E5E4E2]/45 mb-1">
                        Authenticated Artifact
                      </span>
                      <span className="font-serif italic text-xl text-[#E5E4E2]">
                        {activeArtifact.title}
                      </span>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-[#E5E4E2]/45 mb-2">
                        Cryptographic Serial
                      </span>
                      <div className="inline-flex items-center gap-3 border border-[#dcc57b]/30 bg-[#0a0a0a] px-4 py-2">
                        <span className="font-mono text-xs tracking-widest text-[#dcc57b] tabular-nums">
                          {serialNumber}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopySerial}
                          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5E4E2]/70 hover:text-[#E5E4E2] border-l border-[#E5E4E2]/15 pl-3"
                        >
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-[#E5E4E2]/45 mb-1">
                        Date of Issue
                      </span>
                      <span className="font-mono text-xs tracking-widest text-[#E5E4E2]/70 tabular-nums">
                        {new Date().toISOString().split('T')[0]}
                      </span>
                    </div>
                  </div>

                  <p className="font-serif text-xs text-[#E5E4E2]/45 max-w-sm leading-relaxed border-t border-[#dcc57b]/20 pt-5">
                    This record authenticates your inquiry and reserves your provenance hash in the KingShadP archive.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="acq-name"
                      className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5E4E2]/60"
                    >
                      Full Name
                    </label>
                    <input
                      id="acq-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#050505] border border-[#E5E4E2]/15 p-3.5 font-sans text-sm text-[#E5E4E2] focus:outline-none focus:border-[#dcc57b] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="acq-email"
                      className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5E4E2]/60"
                    >
                      Email Address
                    </label>
                    <input
                      id="acq-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#050505] border border-[#E5E4E2]/15 p-3.5 font-sans text-sm text-[#E5E4E2] focus:outline-none focus:border-[#dcc57b] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="acq-msg"
                      className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5E4E2]/60"
                    >
                      Sizing or Provenance Note
                    </label>
                    <textarea
                      id="acq-msg"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-[#050505] border border-[#E5E4E2]/15 p-3.5 font-sans text-sm text-[#E5E4E2] focus:outline-none focus:border-[#dcc57b] transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 bg-[#8A0F19] hover:bg-[#dcc57b] hover:text-[#050505] text-[#E5E4E2] font-mono text-xs uppercase tracking-[0.26em] py-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
