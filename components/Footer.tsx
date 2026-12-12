'use client';

import Image from 'next/image';

export function Footer() {
  return (
    <footer className="relative w-full bg-transparent pt-28 pb-20 z-20 overflow-hidden border-t border-[#E5E4E2]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-14 border-b border-[#E5E4E2]/10 pb-14">
          <div className="flex items-center gap-5">
            <div className="relative w-12 h-12 shrink-0">
              <Image src="/spsh1.png" alt="SP Crest" fill className="object-contain" />
            </div>
            <h2 className="font-serif italic text-5xl md:text-7xl leading-none tracking-tight text-[#E5E4E2]">
              KINGSHADP
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-px bg-[#B76E79]/50" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#B76E79]">
              The Creator · The Create
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[#E5E4E2]/50">
          <div className="flex flex-col gap-2">
            <span className="text-[#E5E4E2]/75">KingShadP House</span>
            <span>Standard Dictated. Presence Enforced.</span>
          </div>

          <div className="flex flex-wrap gap-10 md:gap-20">
            <div className="flex flex-col gap-2.5">
              <span className="text-[#E5E4E2]/30 mb-1">Chambers</span>
              <a href="#mandate" className="hover:text-[#dcc57b] transition-colors">
                Mandate
              </a>
              <a href="#artifacts" className="hover:text-[#dcc57b] transition-colors">
                Artifacts
              </a>
              <a href="#reliquary" className="hover:text-[#dcc57b] transition-colors">
                Reliquary
              </a>
            </div>
            <div className="flex flex-col gap-2.5 md:text-right">
              <span className="text-[#E5E4E2]/30 mb-1">Archival</span>
              <span className="tabular-nums">© {new Date().getFullYear()} KingShadP</span>
              <span>All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
