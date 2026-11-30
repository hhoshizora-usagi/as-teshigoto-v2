import { motion } from 'framer-motion';
import { heroDesk, heroTools } from '@/lib/images-v2';
import { heroLine, staggerContainer, easeOut } from '@/lib/motion';
import { Underline, Arrow } from '@/components/Hand';

const things = ['ロゴ', '名刺', 'パッケージ', 'ポスター', 'ウェブサイト', '看板', 'パンフレット'];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft paper blot behind the photo */}
      <div aria-hidden className="absolute -right-24 top-10 h-[520px] w-[520px] rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-paper-card" />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-12 gap-x-6 px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
        <motion.div
          className="col-span-12 lg:col-span-7 lg:pt-10"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={heroLine} className="mb-8 flex items-center gap-3 font-body text-xs font-medium tracking-[0.2em] text-ink-3">
            <span className="inline-block h-2 w-2 rounded-full bg-coral" />
            DESIGN OFFICE ／ 大阪・堺
          </motion.p>

          <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.1rem)] font-bold leading-[1.18] tracking-[-0.01em] text-ink">
            <motion.span variants={heroLine} className="block">あしたの景色を、</motion.span>
            <motion.span variants={heroLine} className="relative inline-block">
              <span className="relative z-10">手で</span>
              <Underline className="absolute -bottom-1 left-[-4%] z-0 h-5 w-[108%] text-ochre md:-bottom-2 md:h-6" />
            </motion.span>
            <motion.span variants={heroLine} className="inline-block">つくる。</motion.span>
          </h1>

          <motion.p variants={heroLine} className="mt-8 max-w-[34em] font-body text-[1.0625rem] leading-[1.95] text-ink-2">
            合同会社アスは、堺のまちにある小さなデザイン事務所です。
            ロゴや名刺から、パッケージ、ウェブサイトまで。
            まずはお話を聞くところから、いっしょに考えます。
          </motion.p>

          <motion.div variants={heroLine} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="focus-ring inline-flex h-12 items-center gap-2 rounded-full bg-btn px-7 font-body text-[0.9375rem] font-bold tracking-[0.04em] text-on-dark shadow-paper transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-btn-hover active:translate-y-0"
            >
              まずは相談してみる
            </a>
            <a href="#about" className="focus-ring group inline-flex items-center gap-2 rounded-full py-2 font-body text-[0.9375rem] font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-coral">
              わたしたちのこと
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </motion.div>

        {/* photo, pinned like a print on the wall */}
        <motion.figure
          className="relative col-span-12 mt-14 lg:col-span-5 lg:mt-0"
          initial={{ opacity: 0, rotate: 0, y: 30 }}
          animate={{ opacity: 1, rotate: -1.6, y: 0 }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.35 }}
        >
          <div className="relative rounded-[32px] bg-canvas p-3 pb-14 shadow-paper md:p-4 md:pb-16">
            <span className="tape -top-3 left-8 rotate-[-5deg]" />
            <span className="tape -right-6 top-10 rotate-[38deg]" />
            <img
              src={heroDesk}
              alt="窓辺の机に、ノートや紙見本、植木鉢が並ぶ事務所の一角"
              className="aspect-[4/5] w-full rounded-[22px] object-cover object-[50%_60%] md:aspect-[5/6]"
            />
            <figcaption className="absolute bottom-4 left-[36%] right-6 flex flex-col items-end gap-0.5 text-right font-display text-sm text-ink-2 md:bottom-5">
              <span><span className="hidden sm:inline">いつもの机。だいたい紙だらけです。</span><span className="sm:hidden">いつもの机。</span></span>
              <span className="font-body text-xs text-ink-3">2026.11</span>
            </figcaption>
          </div>
          <p className="tategaki absolute -left-10 top-6 hidden font-display text-sm tracking-[0.3em] text-ink-3 xl:block">
            堺のちいさなデザイン事務所
          </p>
          {/* round cut-out photo, overlapping the frame */}
          <motion.div
            className="absolute -bottom-8 -left-5 w-[38%] max-w-[190px] md:-left-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.8 }}
          >
            <img
              src={heroTools}
              alt="革の道具入れ、鉛筆、紙見本が置かれた作業机"
              className="aspect-square w-full rotate-[4deg] rounded-full border-[6px] border-canvas object-cover object-[30%_55%] shadow-paper"
            />
          </motion.div>
          <div className="absolute -bottom-16 left-[34%] hidden items-center gap-1 text-coral md:flex">
            <span className="font-display text-sm">紙えらびが好き</span>
            <Arrow className="h-8 w-20 -rotate-12" />
          </div>
        </motion.figure>
      </div>

      {/* what we make — a quiet ruled strip */}
      <div className="mx-3 rounded-[32px] bg-paper md:mx-6 md:rounded-full">
        <ul className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-2.5 gap-y-2 px-5 py-3.5 font-display text-[0.9375rem] text-ink-2 md:px-10">
          {things.map((t) => (
            <li key={t} className="rounded-full bg-canvas px-4 py-1.5 shadow-[0_1px_0_var(--color-border)]">
              {t}
            </li>
          ))}
          <li className="ml-auto hidden font-body text-xs text-ink-3 md:block">— などなど、紙もWEBも。</li>
        </ul>
      </div>
    </section>
  );
}
