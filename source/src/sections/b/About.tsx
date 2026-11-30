import { Reveal } from '@/components/Reveal';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { motion } from 'framer-motion';

const values = ['話を聞く', '現場へ行く', '手で描く', '長く使える'];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <Reveal variants={staggerContainer} className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-10 px-5 md:px-10">
        <motion.p variants={fadeUp} className="col-span-12 font-body text-sm font-bold tracking-[0.2em] text-accent2">ABOUT</motion.p>
        <motion.h2 variants={fadeUp} className="col-span-12 font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.1] tracking-[-0.02em] text-ink md:col-span-10">
          目立つより、
          <br />
          選ばれるデザインを。
        </motion.h2>
        <motion.p variants={fadeUp} className="col-span-12 font-body text-[1.0625rem] font-medium leading-[2] text-ink-2 md:col-span-6 md:col-start-7">
          派手さだけでは、お客さんの心には残りません。わたしたちは、お店の人の思いをまっすぐ伝えて、
          「また来たい」「これを買いたい」と思ってもらえるデザインをつくります。代表の藤島 大地を中心に、ひとつずつ丁寧に。
        </motion.p>
        <motion.ul variants={fadeUp} className="col-span-12 flex flex-wrap gap-3 md:col-span-6 md:col-start-7">
          {values.map((v) => (
            <li key={v} className="rounded-full bg-paper px-5 py-2.5 font-body text-sm font-bold text-ink">{v}</li>
          ))}
        </motion.ul>
      </Reveal>
    </section>
  );
}
