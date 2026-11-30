import { Reveal } from '@/components/Reveal';
import { cardReveal, staggerContainer } from '@/lib/motion';
import { motion } from 'framer-motion';
import { works } from '@/data/content';
import { Eyebrow } from './Label';

export default function Works() {
  return (
    <section id="works" className="border-b border-line bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="02">Works / 仕事</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-ink">最近のプロジェクト</h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">3 projects — sample images</p>
        </div>
        <Reveal as="ul" variants={staggerContainer} className="mt-12 grid gap-4 md:grid-cols-3">
          {works.map((w) => (
            <motion.li key={w.no} variants={cardReveal}>
              <a href="#contact" className="focus-ring group block h-full rounded-[4px] border border-line bg-canvas transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent2">
                <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3">
                  <span>No.{w.no}</span>
                  <span>{w.year}</span>
                </div>
                <div className="overflow-hidden">
                  <img src={w.img} alt={w.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent2">{w.titleEn}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{w.title}</h3>
                  <dl className="mt-5 grid grid-cols-[4rem_1fr] gap-y-1.5 border-t border-line pt-4 text-sm">
                    <dt className="font-mono text-[0.6875rem] uppercase leading-6 tracking-[0.1em] text-ink-3">Client</dt>
                    <dd className="font-body text-ink-2">{w.client}</dd>
                    <dt className="font-mono text-[0.6875rem] uppercase leading-6 tracking-[0.1em] text-ink-3">Scope</dt>
                    <dd className="font-body text-ink-2">{w.scope}</dd>
                  </dl>
                </div>
              </a>
            </motion.li>
          ))}
        </Reveal>
        <p className="mt-8 font-body text-xs text-ink-3">※ 制作例・写真はデザイン確認用のイメージです。</p>
      </div>
    </section>
  );
}
