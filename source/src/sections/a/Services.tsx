import { Reveal } from '@/components/Reveal';
import { sectionReveal } from '@/lib/motion';
import { services, process } from '@/data/content';

const kanji = ['一', '二', '三', '四', '五'];

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-40">
      <Reveal variants={sectionReveal} className="mx-auto grid max-w-[1280px] grid-cols-12 gap-x-6 gap-y-12 px-6 md:px-12">
        <div className="col-span-12 md:col-span-4">
          <p className="font-display text-lg text-ink-3">三　できること</p>
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.7] tracking-[0.06em] text-ink">
            紙から、
            <br />
            画面まで。
          </h2>
        </div>
        <dl className="col-span-12 md:col-span-7 md:col-start-6">
          {services.map((s, i) => (
            <div key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-7 last:border-b md:grid-cols-[3rem_15rem_1fr]">
              <dt className="font-display text-lg text-accent2">{kanji[i]}</dt>
              <dt className="font-display text-lg font-medium tracking-[0.04em] text-ink">{s.title}</dt>
              <dd className="col-start-2 mt-2 font-body text-[0.9375rem] leading-[1.95] text-ink-2 md:col-start-3 md:mt-0">{s.body}</dd>
            </div>
          ))}
        </dl>

        {/* process: four quiet columns */}
        <div className="col-span-12 mt-16 md:mt-24">
          <p className="font-display text-lg text-ink-3">四　進め方</p>
          <ol className="mt-10 grid border-l border-line sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="border-b border-r border-t border-line p-6 md:p-8">
                <p className="font-body text-xs tracking-[0.3em] text-ink-3">その{kanji[i]}</p>
                <h3 className="mt-4 font-display text-xl font-medium tracking-[0.04em] text-ink">{p.title}</h3>
                <p className="mt-4 font-body text-[0.9375rem] leading-[1.95] text-ink-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
