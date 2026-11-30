import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { easeOut } from '@/lib/motion';

/**
 * Hand-drawn loop (same feel as the circle around 「伝わる」) that wraps any box.
 * The path is generated in real pixel space from the element's size, so corners
 * never get stretched — wide headers and tall footers both keep a natural pen line.
 */
function loopPath(w: number, h: number, r: number, j = 0) {
  const R = Math.min(r, h / 2 - 2, w / 2 - 2);
  const sx = w * 0.56;
  const ex = w * 0.4;
  const p = (n: number) => n.toFixed(1);
  return [
    `M ${p(sx)} ${p(3 + j)}`,
    `C ${p(w * 0.36)} ${p(1 + j)}, ${p(w * 0.16)} ${p(6 - j)}, ${p(R)} ${p(4 + j)}`,
    `C ${p(R * 0.35)} ${p(5)}, ${p(3 + j)} ${p(R * 0.4)}, ${p(3 + j)} ${p(R)}`,
    `C ${p(1 - j)} ${p(h * 0.45)}, ${p(6 + j)} ${p(h * 0.6)}, ${p(5)} ${p(h - R)}`,
    `C ${p(5)} ${p(h - R * 0.4)}, ${p(R * 0.45)} ${p(h - 3 + j)}, ${p(R)} ${p(h - 4 + j)}`,
    `C ${p(w * 0.35)} ${p(h - 1 - j)}, ${p(w * 0.65)} ${p(h - 6 + j)}, ${p(w - R)} ${p(h - 4)}`,
    `C ${p(w - R * 0.4)} ${p(h - 3)}, ${p(w - 4 - j)} ${p(h - R * 0.4)}, ${p(w - 4 - j)} ${p(h - R)}`,
    `C ${p(w - 2)} ${p(h * 0.6)}, ${p(w - 7 + j)} ${p(h * 0.4)}, ${p(w - 5)} ${p(R)}`,
    `C ${p(w - 5)} ${p(R * 0.4)}, ${p(w - R * 0.4)} ${p(3 + j)}, ${p(w - R)} ${p(3 + j)}`,
    `C ${p(w * 0.8)} ${p(2)}, ${p(w * 0.62)} ${p(8 + j)}, ${p(ex)} ${p(11 + j)}`,
  ].join(' ');
}

export function HandLoop({
  radius = 36,
  strokeWidth = 2.6,
  delay = 0.2,
  className = '',
}: {
  radius?: number;
  strokeWidth?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {w > 0 && h > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 overflow-visible">
          <motion.path
            d={loopPath(w, h, radius)}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.3, ease: easeOut, delay }}
          />
          {/* faint second pass, like a pen going over the line once more */}
          <motion.path
            d={loopPath(w, h, radius + 4, 1.6)}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth * 0.5}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 0.72, opacity: 0.35 } : {}}
            transition={{ duration: 1.1, ease: easeOut, delay: delay + 0.5 }}
          />
        </svg>
      )}
    </div>
  );
}
