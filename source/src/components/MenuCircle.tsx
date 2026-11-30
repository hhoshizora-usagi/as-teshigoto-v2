import { motion } from 'framer-motion';
import { Circle } from '@/components/Hand';

/** Hand-drawn circle that draws itself around a single menu item when `show` is true. */
export function MenuCircle({ show, id }: { show: boolean; id: string }) {
  if (!show) return null;
  return (
    <motion.span key={id} initial="hidden" animate="show" className="pointer-events-none absolute -inset-x-3 -inset-y-2.5">
      <Circle className="h-full w-full text-coral" />
    </motion.span>
  );
}
