import { useRef, type ReactNode } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

/** Scroll-triggered wrapper: plays the given variants once when the block enters the viewport. */
export function Reveal({
  variants,
  children,
  className = '',
  as = 'div',
  id,
}: {
  variants: Variants;
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'ol';
  id?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const Comp = motion[as];
  return (
    <Comp ref={ref} id={id} variants={variants} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </Comp>
  );
}
