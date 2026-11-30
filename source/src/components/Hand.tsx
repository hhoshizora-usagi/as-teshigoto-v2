import { motion } from 'framer-motion';
import { drawStroke } from '@/lib/motion';

/** Hand-drawn marks. All strokes use currentColor so colour comes from tokens. */

export function Underline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} aria-hidden="true">
      <motion.path
        d="M3 15 C 40 9, 85 18, 130 12 S 220 7, 262 13 C 276 15, 288 11, 297 9"
        fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"
        variants={drawStroke}
      />
      <motion.path
        d="M18 20 C 70 16, 150 21, 230 17"
        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"
        variants={drawStroke}
      />
    </svg>
  );
}

export function Circle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 110" preserveAspectRatio="none" className={className} aria-hidden="true">
      <motion.path
        d="M120 8 C 60 4, 10 22, 8 55 C 6 88, 70 104, 125 101 C 180 98, 214 78, 211 50 C 208 22, 160 6, 100 12 C 80 14, 62 20, 52 26"
        fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
        variants={drawStroke}
      />
    </svg>
  );
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden="true">
      <path d="M4 26 C 30 10, 62 8, 104 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" />
      <path d="M94 11 L 106 20 L 93 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The studio mark: a slightly wobbly sun rising over a line — "アス = 明日" */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M10 30 C 10 19, 17 11, 25 11 C 33 11, 39 19, 38.5 30" fill="var(--color-ochre)" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M4 31 C 15 29.5, 30 32, 44 30.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12 38 C 20 37, 28 38.6, 36 37.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function Squiggle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 20" className={className} aria-hidden="true">
      <path d="M2 10 C 8 2, 14 2, 18 10 S 28 18, 34 10 S 46 2, 50 10 S 62 18, 66 10 S 76 4, 78 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
