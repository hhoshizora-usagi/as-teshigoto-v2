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
    <section id="studio" className="border-t border-line bg-paper py-28 md:py-36">
      <Reveal variants={fadeUp} className="mx-auto grid max-w-[1280px] grid-cols-12 gap-x-6 gap-y-10 px-6 md:px-12">
        <div className="col-span-12 md:col-span-4">
          <p className="font-display text-lg text-ink-3">五　事務所</p>
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[0.06em] text-ink">事務所について</h2>
        </div>
        <dl className="col-span-12 md:col-span-7 md:col-start-6">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-line py-5 last:border-b md:grid-cols-[8rem_1fr]">
              <dt className="font-body text-sm tracking-[0.1em] text-ink-3">{k}</dt>
              <dd className="whitespace-pre-line font-body text-base leading-[1.9] text-ink">{v}</dd>
            </div>
          ))}
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="focus-ring mt-6 inline-block rounded-sm border-b border-ink-3 pb-1 font-body text-sm tracking-[0.12em] text-ink transition-colors duration-150 hover:border-ink">
            地図をひらく ↗
          </a>
        </dl>
      </Reveal>
    </section>
  );
}
