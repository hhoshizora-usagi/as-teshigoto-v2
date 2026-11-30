import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cardReveal } from '@/lib/motion';
import { SectionLabel } from '@/components/SectionLabel';

/** Hand-drawn "papers being prepared" illustration — all colours come from tokens. */
function PreparingIllustration() {
  return (
    <svg viewBox="0 0 360 300" className="mx-auto h-auto w-full max-w-[360px]" role="img" aria-label="準備中の作品を描いたイラスト">
      <g transform="rotate(-9 150 160)">
        <rect x="70" y="60" width="170" height="200" rx="22" fill="var(--color-surface-strong)" stroke="var(--color-text-primary)" strokeWidth="2.4" />
      </g>
      <g transform="rotate(6 200 150)">
        <rect x="120" y="40" width="170" height="210" rx="22" fill="var(--color-teal)" stroke="var(--color-text-primary)" strokeWidth="2.4" />
        <circle cx="245" cy="95" r="20" fill="var(--color-ochre)" />
      </g>
      <g transform="rotate(-2 170 175)">
        <rect x="88" y="92" width="168" height="186" rx="22" fill="var(--color-bg)" stroke="var(--color-text-primary)" strokeWidth="2.4" />
        <path d="M142 168 C 142 148, 154 134, 170 134 C 186 134, 198 148, 197 168" fill="var(--color-ochre)" stroke="var(--color-text-primary)" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M128 170 C 150 167, 180 172, 212 168" fill="none" stroke="var(--color-text-primary)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M118 205 C 150 203, 190 206, 226 203" fill="none" stroke="var(--color-border)" strokeWidth="6" strokeLinecap="round" />
        <path d="M118 225 C 145 223, 170 226, 196 224" fill="none" stroke="var(--color-border)" strokeWidth="6" strokeLinecap="round" />
        <path d="M118 245 C 140 243, 158 246, 176 244" fill="none" stroke="var(--color-border)" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M140 84 L 196 80 L 199 98 L 142 103 Z" fill="var(--color-surface-card)" opacity="0.92" />
      <g transform="rotate(32 300 230)">
        <rect x="250" y="222" width="96" height="16" rx="8" fill="var(--color-coral)" stroke="var(--color-text-primary)" strokeWidth="2.2" />
        <path d="M250 222 L 232 230 L 250 238 Z" fill="var(--color-surface-card)" stroke="var(--color-text-primary)" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <path d="M40 70 C 41 80, 44 83, 54 85 C 44 87, 41 90, 40 100 C 39 90, 36 87, 26 85 C 36 83, 39 80, 40 70 Z" fill="var(--color-ochre)" />
      <path d="M318 40 C 319 46, 321 48, 327 49 C 321 50, 319 52, 318 58 C 317 52, 315 50, 309 49 C 315 48, 317 46, 318 40 Z" fill="var(--color-coral)" />
      <circle cx="60" cy="250" r="5" fill="var(--color-teal)" />
    </svg>
  );
}

export default function Works() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <SectionLabel no="02" en="Works" ja="仕事" />
        <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.35] text-ink">
          これまでの仕事
        </h2>

        <motion.div
          ref={ref}
          variants={cardReveal}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mt-12 rounded-[40px] bg-paper-card p-3 md:mt-16 md:rounded-[56px] md:p-4"
        >
          <div className="grid items-center gap-10 rounded-[32px] border-2 border-dashed border-[oklch(50%_0.016_70_/_0.35)] px-6 py-12 md:grid-cols-[1.1fr_1fr] md:rounded-[44px] md:px-14 md:py-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-ochre px-4 py-1.5 font-display text-sm font-bold text-ink">
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
                現在準備中
              </span>
              <h3 className="mt-6 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-bold leading-[1.45] text-ink">
                ただいま、
                <br />
                ていねいに準備しています。
              </h3>
              <p className="mt-6 max-w-[30em] font-body text-base leading-[2] text-ink-2">
                これまでに手がけた仕事を、写真と文章でひとつずつまとめています。
                公開まで、もう少しだけお待ちください。
                「こんなものを作ってほしい」というご相談は、先にお気軽にどうぞ。
              </p>
              <a
                href="#contact"
                className="focus-ring group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-btn px-7 font-body text-[0.9375rem] font-bold tracking-[0.04em] text-on-dark shadow-paper transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-btn-hover active:translate-y-0"
              >
                先に相談してみる
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </div>
            <div className="w-full">
              <PreparingIllustration />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
