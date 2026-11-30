import { Reveal } from '@/components/Reveal';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { motion } from 'framer-motion';
import { works } from '@/data/content';

const kanji = ['一', '二', '三'];

export default function Works() {
  return (
    <section id="works" className="bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-x-6">
          <p className="col-span-12 font-display text-lg text-ink-3 md:col-span-2">二　仕事</p>
          <h2 className="col-span-12 mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[0.06em] text-ink md:col-span-8 md:mt-0">
            最近の仕事
          </h2>
        </div>

        <Reveal as="ol" variants={staggerContainer} className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {works.map((w, i) => (
            <motion.li key={w.no} variants={fadeUp} className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
              <a
                href="#contact"
                className={`focus-ring group relative col-span-12 block overflow-hidden md:col-span-7 ${i % 2 === 1 ? 'md:order-2 md:col-start-6' : ''}`}
                aria-label={`${w.title}について相談する`}
              >
                <img src={w.img} alt={w.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                {/* monochrome layer fades away on hover to reveal colour */}
                <img
                  src={w.img}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-500 group-hover:opacity-0"
                />
              </a>
              <div className={`col-span-12 md:col-span-4 ${i % 2 === 1 ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}>
                <p className="font-display text-3xl text-ink-3">{kanji[i]}</p>
                <h3 className="mt-4 font-display text-[1.375rem] font-medium leading-[1.6] tracking-[0.04em] text-ink">{w.title}</h3>
                <dl className="mt-5 space-y-1 border-t border-line pt-4 font-body text-sm text-ink-2">
                  <div className="flex gap-4"><dt className="w-14 text-ink-3">依頼</dt><dd>{w.client}</dd></div>
                  <div className="flex gap-4"><dt className="w-14 text-ink-3">内容</dt><dd>{w.scope}</dd></div>
                  <div className="flex gap-4"><dt className="w-14 text-ink-3">年</dt><dd>{w.year}</dd></div>
                </dl>
              </div>
            </motion.li>
          ))}
        </Reveal>
        <p className="mt-20 font-body text-xs tracking-[0.08em] text-ink-3">※ 制作例・写真はデザイン確認用のイメージです。写真にカーソルを重ねると色が戻ります。</p>
      </div>
    </section>
  );
}
