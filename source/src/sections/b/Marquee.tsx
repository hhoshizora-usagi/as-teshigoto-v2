import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const words = ['LOGO', 'PACKAGE', 'POSTER', 'WEB', 'SIGN', 'BOOK', 'LOGO', 'PACKAGE', 'POSTER', 'WEB'];

/** Scroll-driven type band: moves with scroll position, never auto-loops. */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  return (
    <div ref={ref} className="overflow-hidden bg-accent2 py-5 text-ink" aria-hidden="true">
      <motion.p style={{ x }} className="flex whitespace-nowrap font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">
        {words.map((w, i) => (
          <span key={i} className="flex items-center">
            {w}
            <span className="mx-8 inline-block h-4 w-4 rounded-full bg-ink md:h-5 md:w-5" />
          </span>
        ))}
      </motion.p>
    </div>
  );
}
