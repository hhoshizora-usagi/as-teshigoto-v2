import { motion } from 'framer-motion';
import { images } from '@/lib/images';
import { heroLine, staggerContainer, easeOut } from '@/lib/motion';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-x-6 gap-y-12 px-6 pb-20 md:px-12 md:pb-32">
        {/* vertical headline */}
        <motion.h1
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="order-1 col-span-12 font-display text-[clamp(2rem,3vw,2.9rem)] font-medium leading-[1.6] tracking-[0.12em] text-ink md:order-3 md:col-span-2 md:col-start-11 md:h-[31rem] md:justify-self-end md:[writing-mode:vertical-rl]"
        >
          <motion.span variants={heroLine} className="block">伝えたいことを、</motion.span>
          <motion.span variants={heroLine} className="block md:pt-12">静かに、確かに。</motion.span>
        </motion.h1>

        <motion.figure
          className="relative order-2 col-span-12 md:col-span-5 md:col-start-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.2 }}
        >
          <img
            src={images.desk}
            alt="紙見本や試し刷りのポスターが並ぶ、事務所の作業机（モノクロ）"
            className="aspect-[4/5] w-full object-cover object-[35%_50%] grayscale-[0.9] contrast-[1.05]"
          />
          <figcaption className="mt-3 flex justify-between font-body text-xs tracking-[0.12em] text-ink-3">
            <span>事務所の机より</span>
            <span>堺市堺区</span>
          </figcaption>
        </motion.figure>

        <motion.div
          className="order-3 col-span-12 flex flex-col justify-end md:order-1 md:col-span-4 md:col-start-1 md:row-start-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.6 }}
        >
          <p className="font-body text-xs tracking-[0.3em] text-ink-3">堺のデザイン事務所</p>
          <p className="mt-6 max-w-[24em] font-body text-base leading-[2.1] text-ink-2">
            合同会社アスは、大阪・堺の小さなデザイン事務所です。
            声を大きくするより、ちゃんと届くことを大切に。
            ロゴ、印刷物、パッケージ、ウェブサイトをつくっています。
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="focus-ring inline-flex h-12 items-center rounded-full bg-btn px-7 font-body text-sm font-medium tracking-[0.12em] text-on-dark transition-colors duration-150 hover:bg-btn-hover active:translate-y-px"
            >
              ご相談はこちら
            </a>
            <a href="#works" className="focus-ring rounded-sm border-b border-ink-3 pb-1 font-body text-sm tracking-[0.12em] text-ink transition-colors duration-150 hover:border-ink">
              仕事を見る
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
