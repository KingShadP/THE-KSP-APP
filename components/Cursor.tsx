'use client';

import { useState, useEffect } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';

export function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const dotX = useSpring(-100, { damping: 32, stiffness: 450, mass: 0.2 });
  const dotY = useSpring(-100, { damping: 32, stiffness: 450, mass: 0.2 });

  const ringX = useSpring(-100, { damping: 24, stiffness: 180, mass: 0.5 });
  const ringY = useSpring(-100, { damping: 24, stiffness: 180, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

    const mouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const mouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hoverSelector = 'a, button, input, textarea, select, [role="button"], [data-cursor]';
      setIsHovering(Boolean(target.closest(hoverSelector)));
    };

    const mouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', mouseMove, { passive: true });
    window.addEventListener('mouseover', mouseOver, { passive: true });
    document.addEventListener('mouseleave', mouseLeave);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mouseover', mouseOver);
      document.removeEventListener('mouseleave', mouseLeave);
    };
  }, [dotX, dotY, ringX, ringY, isVisible, prefersReducedMotion]);

  if (prefersReducedMotion || !isVisible) return null;

  const ringSize = isHovering ? 52 : 34;

  return (
    <>
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#dcc57b] rounded-full pointer-events-none z-[110] hidden md:block"
      />

      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[109] transition-[width,height,border-color,background-color] duration-200 hidden md:block border ${
          isHovering
            ? 'border-[#dcc57b]/80 bg-[#B76E79]/10'
            : 'border-[#E5E4E2]/30 bg-transparent'
        }`}
      />
    </>
  );
}
