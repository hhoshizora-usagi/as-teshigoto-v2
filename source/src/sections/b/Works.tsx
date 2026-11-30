import { Reveal } from '@/components/Reveal';
import { cardReveal, staggerContainer } from '@/lib/motion';
import { motion } from 'framer-motion';
import { works } from '@/data/content';

const layout = [
  'md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-full',
  'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
  'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
];

export default function Works() {
  return (
    <section id="works" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none tracking-[-0.02em] text-ink">WORKS</h2>
          <p className="max-w-[22em] font-body text-[0.9375rem] font-medium leading-[1.9] text-ink-2">最近の仕事から。※ 制作例・写真はデザイン確認用のイメージです。</p>
        </div>
        <Reveal as="ul" variants={staggerContainer} className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-12 md:grid-rows-[minmax(0,30rem)_minmax(0,30rem)] md:gap-4">
          {works.map((w, i) => (
            <motion.li key={w.no} variants={cardReveal} className={`relative overflow-hidden ${layout[i]}`}>
              <a href="#contact" className="focus-ring group relative block h-full w-full">
                <img src={w.img} alt={w.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,oklch(12%_0.01_50_/_0.75)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-on-dark md:p-7">
                  <div>
                    <p className="font-body text-xs font-bold tracking-[0.2em] text-on-dark-soft">{w.no} — {w.scope}</p>
                    <h3 className="mt-2 font-display text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.25]">{w.title}</h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas text-ink transition-transform duration-200 group-hover:-rotate-45" aria-hidden>→</span>
                </div>
              </a>
            </motion.li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
