'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Preloader } from './Preloader';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Mandate } from './Mandate';
import { AsymmetricEditorial } from './AsymmetricEditorial';
import { Collection } from './Collection';
import { Philosophy } from './Philosophy';
import { Timeline } from './Timeline';
import { Reliquary } from './Reliquary';
import { Chronicles } from './Chronicles';
import { ArtifactsChart } from './ArtifactsChart';
import { Footer } from './Footer';
import { FloatingAction } from './FloatingAction';
import { ScrollReveal } from './ScrollReveal';
import { AtmosphericBackground } from './AtmosphericBackground';

export function ReliquaryApp() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative bg-[#050505] min-h-screen text-[#E5E4E2] selection:bg-[#93000a] selection:text-white overflow-x-clip">
      
      {/* 0. Parallax Atmospheric Background */}
      <AtmosphericBackground />

      {/* 1. Preloader Entrance */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* 2. Main High-End Luxury Interface Reveal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full relative z-10"
      >
        {/* Persistent sound, navigation, and brand-coordinate telemetry HUD */}
        <Navigation />

        {/* Global sticky FAB per constraint */}
        <FloatingAction />

        {/* Monolithic Title Hero Cover */}
        <ScrollReveal viewportMargin="0px">
          <Hero />
        </ScrollReveal>

        {/* Aesthetic Mandate & Core Doctrines */}
        <ScrollReveal>
          <Mandate />
        </ScrollReveal>

        {/* Parallax Blueprint Section (Broken Grid, Inertial Staggers) */}
        <ScrollReveal>
          <AsymmetricEditorial />
        </ScrollReveal>

        {/* Wearable Artifacts Showcase Catalog */}
        <ScrollReveal>
          <Collection />
        </ScrollReveal>

        {/* The Core KINGSHADP Philosophy & Design Codex */}
        <ScrollReveal>
          <Philosophy />
        </ScrollReveal>

        {/* The Archival Timeline */}
        <ScrollReveal>
          <Timeline />
        </ScrollReveal>

        {/* D3 Scarcity & Allocation Matrix Chart */}
        <ScrollReveal>
          <section className="bg-transparent py-12 relative z-20">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-24">
              <ArtifactsChart />
            </div>
          </section>
        </ScrollReveal>

        {/* Certificate Acquisition & Interactive COA Vault */}
        <ScrollReveal>
          <Reliquary />
        </ScrollReveal>

        {/* Historic Chronicles & Archival Trivia */}
        <ScrollReveal>
          <Chronicles />
        </ScrollReveal>

        {/* Anchor Ground Footer */}
        <ScrollReveal>
          <Footer />
        </ScrollReveal>
      </motion.div>
    </div>
  );
}
