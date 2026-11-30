import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { Circle, Squiggle } from '@/components/Hand';
import { SectionLabel } from '@/components/SectionLabel';

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="relative py-24 md:py-36">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="mx-auto grid max-w-[1240px] grid-cols-12 gap-x-6 gap-y-10 px-5 md:px-10"
      >
        <motion.div variants={fadeUp} className="col-span-12">
          <SectionLabel no="01" en="About" ja="わたしたちのこと" />
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="col-span-12 font-display text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-[1.45] text-ink md:col-span-8 md:col-start-2"
        >
          かっこいい、より
          <br />
          ちゃんと
          <span className="relative mx-1 inline-block px-2">
            伝わる
            <Circle className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] text-coral" />
          </span>
          を。
        </motion.h2>

        <motion.div variants={fadeUp} className="col-span-12 space-y-6 font-body text-base leading-[2] text-ink-2 md:col-span-5 md:col-start-2">
          <p>
            デザインは、見た目をきれいに整えることだけではないと思っています。
            お店の人がどんな気持ちで商品をつくっているのか。
            それを、受け取る人にまっすぐ届けるための道具です。
          </p>
          <p>
            だから、いきなり絵は描きません。
            まずは現場に行って、話を聞いて、手で触ってみる。
            そこから、そのお店らしい「かたち」を探していきます。
          </p>
        </motion.div>

        <motion.aside
          variants={fadeUp}
          className="relative col-span-12 self-end md:col-span-4 md:col-start-8"
        >
          <div className="rotate-[1.2deg] rounded-[32px] bg-paper-card p-7 shadow-paper md:p-8">
            <div className="mb-3 flex items-center justify-between">
              <Squiggle className="h-4 w-16 text-teal" />
              <svg viewBox="0 0 32 32" className="h-7 w-7 text-ochre" aria-hidden="true">
                <path d="M16 3 C 17 10, 19 13, 29 15 C 20 17, 17 20, 16 29 C 15 21, 12 18, 3 16 C 12 14, 15 11, 16 3 Z" fill="currentColor" />
              </svg>
            </div>
            <p className="font-display text-[1.0625rem] leading-[1.9] text-ink">
              「大きな会社じゃないからこそ、ひとつひとつの仕事に、ちゃんと時間をかけられる。」
            </p>
            <p className="mt-4 font-body text-sm text-ink-3">代表　藤島 大地</p>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
