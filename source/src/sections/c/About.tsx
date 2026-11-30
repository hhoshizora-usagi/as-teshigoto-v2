import { Reveal } from '@/components/Reveal';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { motion } from 'framer-motion';
import { Eyebrow } from './Label';

const principles = [
  { k: 'P.01', t: '目的から考える', b: '「誰に・何を・どこで」を先に決めます。見た目はそのあとです。' },
  { k: 'P.02', t: '理由を説明できる', b: '色・書体・余白のひとつずつに、なぜそうしたかの理由を添えてお渡しします。' },
  { k: 'P.03', t: '使い続けられる', b: 'お店の人が自分で更新・展開できるよう、ルールまでまとめます。' },
];

export default function About() {
  return (
    <section id="about" className="border-b border-line py-24 md:py-32">
      <Reveal variants={staggerContainer} className="mx-auto grid max-w-[1320px] grid-cols-12 gap-x-4 gap-y-10 px-5 md:px-8">
        <motion.div variants={fadeUp} className="col-span-12 md:col-span-4">
          <Eyebrow index="01">About / 考え方</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.35] text-ink">
            感覚だけに頼らない、
            <br />
            説明できるデザイン。
          </h2>
          <p className="mt-6 font-body text-[0.9375rem] leading-[1.95] text-ink-2">代表　藤島 大地</p>
        </motion.div>
        <ol className="col-span-12 grid border-l border-t border-line md:col-span-8 md:grid-cols-3">
          {principles.map((p) => (
            <motion.li key={p.k} variants={fadeUp} className="border-b border-r border-line p-6">
              <p className="font-mono text-xs text-accent2">{p.k}</p>
              <h3 className="mt-8 font-display text-lg font-bold text-ink">{p.t}</h3>
              <p className="mt-3 font-body text-[0.9375rem] leading-[1.9] text-ink-2">{p.b}</p>
            </motion.li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
