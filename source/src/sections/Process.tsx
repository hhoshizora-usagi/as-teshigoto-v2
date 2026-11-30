import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { Arrow } from '@/components/Hand';
import { SectionLabel } from '@/components/SectionLabel';

const steps = [
  { no: '01', title: 'まずは、お話を', body: 'お店や会社に伺って、困りごとや思いを聞かせてください。お茶でも飲みながら。', note: '相談は無料です' },
  { no: '02', title: '考えて、描いて', body: '聞いたことを持ち帰って、ラフを手で描きながら方向を探ります。案は2〜3つご用意します。', note: 'ここがいちばん楽しい' },
  { no: '03', title: 'かたちにする', body: '紙えらびや色校正、撮影なども立ち会います。細かいところまで、いっしょに確認しながら。', note: '印刷所にも行きます' },
  { no: '04', title: '届けたあとも', body: 'できあがって終わりではなく、使ってみてどうだったか。また気軽に声をかけてください。', note: '長いおつきあいを' },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <SectionLabel no="04" en="Process" ja="進め方" />
        <h2 className="mt-6 max-w-[18em] font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.4] text-ink">
          ご相談から、できあがるまで。
        </h2>

        <motion.ol
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {steps.map((s, i) => (
            <motion.li key={s.no} variants={fadeUp} className={`relative ${i % 2 === 1 ? 'lg:mt-10' : ''}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper-card font-display text-2xl font-bold text-ochre">{s.no}</span>
                {i < steps.length - 1 && <Arrow className="hidden h-8 w-20 text-ink-3 lg:block" />}
              </div>
              <h3 className="mt-5 font-display text-[1.25rem] font-bold text-ink">{s.title}</h3>
              <p className="mt-3 font-body text-[0.9375rem] leading-[1.95] text-ink-2">{s.body}</p>
              <p className="mt-4 inline-block -rotate-1 border-b-2 border-[oklch(67%_0.15_33_/_0.5)] font-display text-sm text-coral">{s.note}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
