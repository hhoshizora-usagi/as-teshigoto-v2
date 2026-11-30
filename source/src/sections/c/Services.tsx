import { Reveal } from '@/components/Reveal';
import { sectionReveal } from '@/lib/motion';
import { services, process } from '@/data/content';
import { Eyebrow } from './Label';

export default function Services() {
  return (
    <section id="services" className="bg-band py-24 text-on-dark md:py-32">
      <Reveal variants={sectionReveal} className="mx-auto max-w-[1320px] px-5 md:px-8">
        <Eyebrow index="03" dark>Services / できること</Eyebrow>
        <h2 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold">紙からウェブまで、ひとつの設計で。</h2>
        <ul className="mt-12 grid border-l border-t border-[oklch(34%_0.04_266)] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} className="group border-b border-r border-[oklch(34%_0.04_266)] p-6 transition-colors duration-200 hover:bg-[oklch(23%_0.05_266)] md:p-8">
              <p className="flex justify-between font-mono text-xs uppercase tracking-[0.14em] text-on-dark-soft">
                <span>S.0{i + 1}</span>
                <span>{s.en}</span>
              </p>
              <h3 className="mt-10 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 font-body text-[0.9375rem] leading-[1.9] text-on-dark-soft">{s.body}</p>
            </li>
          ))}
          <li className="border-b border-r border-[oklch(34%_0.04_266)] bg-accent2 p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em]">S.06 — Other</p>
            <h3 className="mt-10 font-display text-xl font-bold">その他のご相談</h3>
            <p className="mt-3 font-body text-[0.9375rem] leading-[1.9]">「これも頼めるかな？」も歓迎です。</p>
            <a href="#contact" className="focus-ring mt-6 inline-flex h-10 items-center rounded-[4px] bg-canvas px-4 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-150 hover:bg-paper-card">Ask →</a>
          </li>
        </ul>

        <div className="mt-20">
          <Eyebrow index="04" dark>Process / 進め方</Eyebrow>
          <ol className="mt-8 grid gap-0 md:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="relative border-t border-[oklch(40%_0.05_266)] pr-6 pt-6 pb-8">
                <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent2" />
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-dark-soft">Step_0{i + 1} / {p.en}</p>
                <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-3 font-body text-sm leading-[1.9] text-on-dark-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
