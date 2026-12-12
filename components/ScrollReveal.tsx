'use client';

import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type MarginType = NonNullable<React.ComponentProps<typeof motion.div>['viewport']>['margin'];

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  viewportMargin?: MarginType;
}

export function ScrollReveal({ children, delay = 0, className = "", viewportMargin = "-10%" }: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{ 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1],
        delay: delay 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
