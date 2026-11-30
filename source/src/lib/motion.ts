import type { Variants } from 'framer-motion';

export const easeOut: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
export const easeStandard: [number, number, number, number] = [0.4, 0, 0.2, 1];
export const easeSpring: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

export const heroLine: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: easeOut } },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeOut } },
};

export const sectionReveal: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeStandard } },
};

export const drawStroke: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: easeOut, delay: 0.5 } },
};
