import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { sectionReveal } from '@/lib/motion';
import { SectionLabel } from '@/components/SectionLabel';
import { Mark } from '@/components/Hand';
import { studio } from '@/lib/images-v2';

const rows: [string, string][] = [
  ['名称', '合同会社アス'],
  ['代表', '藤島 大地'],
  ['所在地', '〒590-0950\n大阪府堺市堺区甲斐町西三丁4番4-401A号'],
  ['業務内容', 'ブランディング、グラフィックデザイン、パッケージデザイン、ウェブサイト制作、サイン計画'],
  ['対応エリア', '堺市・大阪府内を中心に、全国どこでも（オンライン打ち合わせ可）'],
];

export default function Studio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('大阪府堺市堺区甲斐町西3丁4-4');

  return (
    <section id="studio" className="px-3 md:px-6">
      <div className="rounded-[40px] bg-paper py-20 md:rounded-[56px] md:py-28">
      <motion.div
        ref={ref}
        variants={sectionReveal}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="mx-auto grid max-w-[1240px] grid-cols-12 gap-x-6 gap-y-12 px-5 md:px-10"
      >
        <div className="col-span-12 md:col-span-4">
          <SectionLabel no="05" en="Studio" ja="事務所" />
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.4] text-ink">
            堺の、
            <br />
            甲斐町にいます。
          </h2>
          <figure className="relative mt-8">
            <img
              src={studio}
              alt="窓から光が入る、資料やスケッチが広がった制作デスク"
              loading="lazy"
              className="aspect-[16/11] w-full rounded-[36px] object-cover shadow-paper"
            />
            <span className="tape -top-3 right-10 rotate-[6deg]" />
          </figure>
          <div className="mt-6 flex items-start gap-4 rounded-[28px] border-2 border-dashed border-[oklch(50%_0.016_70_/_0.45)] p-5">
            <Mark className="h-10 w-10 shrink-0 text-ink" />
            <p className="font-body text-sm leading-[1.9] text-ink-2">
              ご来所の際は、事前にご連絡ください。打ち合わせ中で留守にしていることもあります。
            </p>
          </div>
        </div>

        <dl className="col-span-12 md:col-span-7 md:col-start-6">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-5 first:border-t md:grid-cols-[8rem_1fr]">
              <dt className="font-body text-sm font-medium text-ink-3">{k}</dt>
              <dd className="whitespace-pre-line font-body text-base leading-[1.85] text-ink">{v}</dd>
            </div>
          ))}
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-canvas px-5 font-body text-[0.9375rem] font-medium text-ink shadow-[0_1px_0_var(--color-border)] transition-colors duration-150 hover:bg-paper-card"
          >
            地図をひらく
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">↗</span>
          </a>
        </dl>
      </motion.div>
      </div>
    </section>
  );
}
