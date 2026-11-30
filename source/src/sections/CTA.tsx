import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cardReveal } from '@/lib/motion';
import { Underline } from '@/components/Hand';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="px-5 py-20 md:px-10 md:py-28">
      <motion.div
        ref={ref}
        variants={cardReveal}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[40px] bg-ochre md:rounded-[56px] px-6 py-16 md:px-16 md:py-20"
      >
        <div aria-hidden className="absolute -right-16 -top-20 h-72 w-72 rounded-[52%_48%_60%_40%/45%_55%_45%_55%] bg-[oklch(67%_0.15_33_/_0.35)]" />
        <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="font-body text-xs font-medium tracking-[0.2em] text-ink-2">CONTACT ／ ご相談</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.25rem)] font-bold leading-[1.35] text-ink">
              まずは、お茶でも
              <br />
              <span className="relative inline-block">
                飲みながら。
                <Underline className="absolute -bottom-2 left-0 h-5 w-full text-canvas" />
              </span>
            </h2>
            <p className="mt-7 max-w-[30em] font-body text-base leading-[1.95] text-ink">
              「まだ何も決まっていない」段階のご相談も、よろこんで。
              内容をうかがって、できること・かかる期間・おおよその費用をお伝えします。
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <a
              href="mailto:info@example.jp?subject=%E3%81%94%E7%9B%B8%E8%AB%87%EF%BC%88%E5%90%88%E5%90%8C%E4%BC%9A%E7%A4%BE%E3%82%A2%E3%82%B9%EF%BC%89"
              className="focus-ring inline-flex h-14 items-center gap-3 rounded-full bg-btn px-9 font-body text-base font-bold tracking-[0.04em] text-on-dark shadow-paper transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-btn-hover active:translate-y-0"
            >
              メールで相談する
              <span aria-hidden>→</span>
            </a>
            <p className="font-body text-sm text-ink-2">ふつう2営業日以内にお返事します。</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
