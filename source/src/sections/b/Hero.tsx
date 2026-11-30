import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { images } from '@/lib/images';
import { heroLine, staggerContainer } from '@/lib/motion';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.img
        src={images.desk}
        alt="紙見本やポスターの試し刷りが並ぶ、光の差し込む作業机"
        style={{ y }}
        className="absolute inset-0 h-[118%] w-full object-cover object-[40%_50%]"
      />
      {/* scrim for legibility */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,oklch(15%_0.01_50_/_0.35)_0%,oklch(15%_0.01_50_/_0.15)_40%,oklch(12%_0.01_50_/_0.78)_100%)]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-32 text-on-dark md:px-10 md:pb-20"
      >
        <motion.p variants={heroLine} className="font-body text-sm font-bold tracking-[0.2em]">
          ASU DESIGN OFFICE — SAKAI, OSAKA
        </motion.p>
        <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[1.02] tracking-[-0.02em]">
          <motion.span variants={heroLine} className="block">まちに、</motion.span>
          <motion.span variants={heroLine} className="block">
            あたらしい<span className="text-accent2">光</span>を。
          </motion.span>
        </h1>
        <motion.div variants={heroLine} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[30em] font-body text-base font-medium leading-[1.9]">
            堺のデザイン事務所、合同会社アス。ロゴ、パッケージ、ポスター、ウェブサイトで、お店と会社をまっすぐ照らします。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="focus-ring inline-flex h-14 items-center rounded-full bg-canvas px-8 font-body text-base font-bold text-ink transition-[background-color,transform] duration-150 hover:bg-paper-card active:scale-[0.98]">
              相談する
            </a>
            <a href="#works" className="focus-ring inline-flex h-14 items-center rounded-full border-2 border-on-dark px-8 font-body text-base font-bold text-on-dark transition-[background-color,color] duration-150 hover:bg-canvas hover:text-ink">
              仕事を見る
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
