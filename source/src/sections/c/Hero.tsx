import { motion } from 'framer-motion';
import { images } from '@/lib/images';
import { heroLine, staggerContainer, easeOut } from '@/lib/motion';
import { CropMarks } from './Label';

const meta = [
  ['Name', '合同会社アス'],
  ['Base', '大阪府堺市堺区'],
  ['Coord.', '34.58°N / 135.47°E'],
  ['Since', '— (仮)'],
];

export default function Hero() {
  return (
    <section id="top" className="grid-lines relative border-b border-line">
      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-x-4 px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="col-span-12 lg:col-span-7">
          <motion.p variants={heroLine} className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
            <span className="text-accent2">[00]</span>&nbsp;&nbsp;Graphic / Package / Web — Sakai, Osaka
          </motion.p>
          <h1 className="mt-8 font-display text-[clamp(2.75rem,6.6vw,5.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-ink">
            <motion.span variants={heroLine} className="block">かたちには、</motion.span>
            <motion.span variants={heroLine} className="block">
              理由が<span className="text-accent2">ある。</span>
            </motion.span>
          </h1>
          <motion.p variants={heroLine} className="mt-8 max-w-[32em] font-body text-[1.0625rem] leading-[1.95] text-ink-2">
            合同会社アスは、堺のデザイン事務所です。なんとなく、で線を引かない。
            伝えたいこと・使う場面・予算から逆算して、ロゴや印刷物、パッケージ、ウェブサイトを設計します。
          </motion.p>
          <motion.div variants={heroLine} className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="focus-ring inline-flex h-12 items-center gap-3 rounded-[4px] bg-accent2 px-6 font-body text-[0.9375rem] font-medium text-on-dark transition-[background-color,transform] duration-150 hover:bg-btn active:translate-y-px">
              相談する <span className="font-mono" aria-hidden>→</span>
            </a>
            <a href="#works" className="focus-ring inline-flex h-12 items-center gap-3 rounded-[4px] border border-ink px-6 font-body text-[0.9375rem] font-medium text-ink transition-colors duration-150 hover:bg-ink hover:text-on-dark">
              仕事を見る
            </a>
          </motion.div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.3 }}
          className="relative col-span-12 mt-14 lg:col-span-5 lg:mt-2"
        >
          <div className="relative">
            <CropMarks />
            <img src={images.desk} alt="紙見本やポスターの試し刷りが並ぶ作業机" className="aspect-[4/5] w-full object-cover object-[30%_50%]" />
          </div>
          <figcaption className="mt-4 flex justify-between font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3">
            <span>Fig.01 — Studio desk</span>
            <span>2026.11</span>
          </figcaption>
        </motion.figure>

        <dl className="col-span-12 mt-16 grid grid-cols-2 border-l border-t border-line bg-canvas md:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k} className="border-b border-r border-line px-4 py-4">
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3">{k}</dt>
              <dd className="mt-1 font-body text-sm font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
