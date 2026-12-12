'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useVelocity,
} from 'motion/react';

import portalEntranceImg from '../src/assets/images/portal_entrance_hall_1797060128907.jpg';
import sanctumChamberImg from '../src/assets/images/sanctum_throne_chamber_1797060129196.jpg';
import vaultCorridorImg from '../src/assets/images/obsidian_vault_corridor_1797060129555.jpg';

interface Mote {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  warm: boolean;
}

export function AtmosphericBackground() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 22,
    mass: 1.1,
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const velocityRef = useRef(0);

  useEffect(() => {
    return scrollVelocity.on('change', (v) => {
      velocityRef.current = v;
    });
  }, [scrollVelocity]);

  // Subtle spatial pointer tilt (calm, heavy, never chaotic)
  const tiltX = useSpring(0, { stiffness: 35, damping: 24 });
  const tiltY = useSpring(0, { stiffness: 35, damping: 24 });
  const lightShiftX = useSpring(0, { stiffness: 25, damping: 28 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      tiltY.set(nx * 1.4);
      tiltX.set(ny * -1.1);
      lightShiftX.set(nx * 28);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [prefersReducedMotion, tiltX, tiltY, lightShiftX]);

  // Chamber 1: Portal Entrance Hall (0.0 -> 0.36)
  const room1Opacity = useTransform(smoothProgress, [0, 0.22, 0.36], [0.58, 0.45, 0]);
  const room1Scale = useTransform(smoothProgress, [0, 0.36], [1.02, 1.34]);
  const room1Y = useTransform(smoothProgress, [0, 0.36], ['0%', '-4%']);

  // Chamber 2: Brutalist Basalt & Marble Sanctum (0.20 -> 0.68)
  const room2Opacity = useTransform(smoothProgress, [0.18, 0.34, 0.56, 0.7], [0, 0.52, 0.48, 0]);
  const room2Scale = useTransform(smoothProgress, [0.18, 0.7], [0.96, 1.26]);
  const room2Y = useTransform(smoothProgress, [0.18, 0.7], ['3%', '-4%']);

  // Chamber 3: Obsidian & Bronze Vault Corridor (0.52 -> 0.92)
  const room3Opacity = useTransform(smoothProgress, [0.5, 0.66, 0.84, 0.96], [0, 0.54, 0.48, 0.18]);
  const room3Scale = useTransform(smoothProgress, [0.5, 0.96], [0.95, 1.28]);
  const room3Y = useTransform(smoothProgress, [0.5, 0.96], ['2%', '-3%']);

  // Chamber 4: Sovereign Finale Glow (0.78 -> 1.0)
  const room4Opacity = useTransform(smoothProgress, [0.76, 0.92, 1], [0, 0.38, 0.45]);
  const room4Scale = useTransform(smoothProgress, [0.76, 1], [0.94, 1.12]);

  // Fog moves at an independent speed from architectural plates
  const fog1Y = useTransform(smoothProgress, [0, 1], ['6%', '-18%']);
  const fog2Y = useTransform(smoothProgress, [0, 1], ['-8%', '14%']);

  // Rose-gold & champagne architectural light sweeps move separately
  const goldSweepX = useTransform(smoothProgress, [0, 0.5, 1], ['-12%', '6%', '-6%']);
  const goldSweepOpacity = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0.35, 0.5, 0.3, 0.48, 0.4]);

  // Subtle architectural dust motes in volumetric light (no random neon particles)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const motes: Mote[] = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 137.5) % 100) / 100,
      y: ((i * 73.1) % 100) / 100,
      z: 0.35 + ((i * 19) % 65) / 100,
      vx: (((i % 5) - 2) * 0.00004),
      vy: -0.00006 - (i % 3) * 0.00002,
      size: 0.7 + (i % 3) * 0.45,
      alpha: 0.12 + (i % 4) * 0.06,
      warm: i % 3 !== 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const scrollPush = Math.min(Math.max(velocityRef.current, -1.5), 1.5);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy - scrollPush * 0.0022 * m.z;

        if (m.y < -0.05) m.y = 1.05;
        if (m.y > 1.05) m.y = -0.05;
        if (m.x < -0.05) m.x = 1.05;
        if (m.x > 1.05) m.x = -0.05;

        const px = m.x * width;
        const py = m.y * height;

        ctx.beginPath();
        ctx.arc(px, py, m.size * (0.7 + m.z * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = m.warm
          ? `rgba(220, 197, 123, ${m.alpha})`
          : `rgba(229, 228, 226, ${m.alpha * 0.8})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#050505]">
        <Image
          src={portalEntranceImg}
          alt=""
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/60 to-[#050505]/90" />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050505]"
      style={{ perspective: '1400px' }}
      aria-hidden="true"
    >
      {/* 3D Architectural Chamber Stage */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-[-4%] w-[108%] h-[108%]"
      >
        {/* Chamber 01: Marble Portal Threshold */}
        <motion.div
          style={{
            opacity: room1Opacity,
            scale: room1Scale,
            y: room1Y,
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={portalEntranceImg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.82] contrast-[1.08]"
          />
        </motion.div>

        {/* Chamber 02: Brutalist Basalt & Rose-Gold Sanctum */}
        <motion.div
          style={{
            opacity: room2Opacity,
            scale: room2Scale,
            y: room2Y,
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={sanctumChamberImg}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[0.78] contrast-[1.1]"
          />
        </motion.div>

        {/* Chamber 03: Obsidian & Bronze Vault Corridor */}
        <motion.div
          style={{
            opacity: room3Opacity,
            scale: room3Scale,
            y: room3Y,
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={vaultCorridorImg}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[0.8] contrast-[1.12]"
          />
        </motion.div>

        {/* Chamber 04: Deep Crown Relic Atmosphere */}
        <motion.div
          style={{
            opacity: room4Opacity,
            scale: room4Scale,
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/giragon2.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55 brightness-[0.72] contrast-[1.15]"
          />
        </motion.div>
      </motion.div>

      {/* Independent Parallax Volumetric Fog Planes */}
      <motion.div
        style={{ y: fog1Y }}
        className="absolute inset-[-15%] pointer-events-none opacity-65 mix-blend-screen"
      >
        <div className="absolute top-[15%] left-[10%] w-[65vw] h-[55vh] rounded-full blur-[120px] bg-[radial-gradient(circle,rgba(183,110,121,0.14)_0%,transparent_70%)]" />
        <div className="absolute bottom-[10%] right-[5%] w-[60vw] h-[50vh] rounded-full blur-[130px] bg-[radial-gradient(circle,rgba(94,0,8,0.22)_0%,transparent_72%)]" />
      </motion.div>

      <motion.div
        style={{ y: fog2Y }}
        className="absolute inset-[-10%] pointer-events-none opacity-55"
      >
        <div className="absolute top-[45%] left-[35%] w-[50vw] h-[45vh] rounded-full blur-[110px] bg-[radial-gradient(circle,rgba(220,197,123,0.08)_0%,transparent_70%)]" />
      </motion.div>

      {/* Independent Rose-Gold & Champagne Light Sweeps */}
      <motion.div
        style={{
          x: goldSweepX,
          opacity: goldSweepOpacity,
        }}
        className="absolute inset-0 pointer-events-none mix-blend-screen"
      >
        <motion.div
          style={{ x: lightShiftX }}
          className="absolute -top-[20%] left-[22%] w-[38vw] h-[140vh] rotate-[18deg] bg-gradient-to-r from-transparent via-[#dcc57b]/[0.08] to-transparent blur-2xl"
        />
        <motion.div
          style={{ x: lightShiftX }}
          className="absolute -top-[10%] right-[18%] w-[24vw] h-[130vh] -rotate-[14deg] bg-gradient-to-r from-transparent via-[#B76E79]/[0.07] to-transparent blur-3xl"
        />
      </motion.div>

      {/* Subtle Dust Motes in Volumetric Light */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
      />

      {/* Architectural Hairline Framing & Portal Guides */}
      <div className="absolute inset-6 md:inset-10 border border-[#E5E4E2]/[0.04] pointer-events-none" />

      {/* Fine Film Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Measured Contrast & Vignette Scrim (ensures 4.5:1+ text readability) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/72 via-[#050505]/45 to-[#050505]/88" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.78)_100%)]" />
    </div>
  );
}
