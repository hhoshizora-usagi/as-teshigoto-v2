import { Reveal } from '@/components/Reveal';
import { sectionReveal } from '@/lib/motion';
import { services, process } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="bg-band py-24 text-on-dark md:py-36">
      <Reveal variants={sectionReveal} className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none tracking-[-0.02em]">SERVICES</h2>
          <p className="font-body text-base font-bold text-on-dark-soft">紙のことも、WEBのことも。</p>
        </div>
        <ol className="mt-14 border-t border-[oklch(40%_0.006_50)]">
          {services.map((s, i) => (
            <li key={s.title} className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b border-[oklch(40%_0.006_50)] py-7 md:grid-cols-[7rem_1fr_1.2fr] md:py-9">
              <span className="font-display text-2xl text-accent2 md:text-4xl">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.2] transition-transform duration-300 group-hover:translate-x-2">{s.title}</h3>
              <p className="col-start-2 mt-3 font-body text-[0.9375rem] font-medium leading-[1.9] text-on-dark-soft md:col-start-3 md:mt-0">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-24">
          <p className="font-body text-sm font-bold tracking-[0.2em] text-accent2">PROCESS</p>
          <ol className="mt-8 grid gap-3 md:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="rounded-[28px] bg-[oklch(24%_0.006_50)] p-7">
                <p className="font-display text-5xl text-on-dark">{i + 1}</p>
                <h3 className="mt-6 font-body text-lg font-bold">{p.title}</h3>
                <p className="mt-3 font-body text-sm font-medium leading-[1.9] text-on-dark-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
