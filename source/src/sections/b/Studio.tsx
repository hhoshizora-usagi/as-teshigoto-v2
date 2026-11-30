import { Reveal } from '@/components/Reveal';
import { fadeUp } from '@/lib/motion';
import { company } from '@/data/content';

export default function Studio() {
  const rows: [string, string][] = [
    ['名称', company.name],
    ['代表', company.rep],
    ['所在地', `${company.zip}\n${company.address}`],
    ['業務内容', company.business],
    ['対応エリア', company.area],
  ];
  return (
    <section id="studio" className="py-24 md:py-36">
      <Reveal variants={fadeUp} className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-10 px-5 md:px-10">
        <h2 className="col-span-12 font-display text-[clamp(2.5rem,7vw,6rem)] leading-none tracking-[-0.02em] text-ink md:col-span-5">STUDIO</h2>
        <dl className="col-span-12 md:col-span-7">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b-2 border-ink py-5 first:border-t-2">
              <dt className="font-body text-sm font-bold text-ink">{k}</dt>
              <dd className="whitespace-pre-line font-body text-base font-medium leading-[1.8] text-ink-2">{v}</dd>
            </div>
          ))}
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="focus-ring mt-6 inline-flex h-12 items-center rounded-full bg-paper px-6 font-body text-sm font-bold text-ink transition-colors duration-150 hover:bg-paper-strong">
            地図をひらく ↗
          </a>
        </dl>
      </Reveal>
    </section>
  );
}
