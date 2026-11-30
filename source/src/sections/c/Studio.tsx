import { Reveal } from '@/components/Reveal';
import { fadeUp } from '@/lib/motion';
import { company } from '@/data/content';
import { Eyebrow } from './Label';

export default function Studio() {
  const rows: [string, string, string][] = [
    ['Name', '名称', company.name],
    ['Rep.', '代表', company.rep],
    ['Address', '所在地', `${company.zip}\n${company.address}`],
    ['Scope', '業務内容', company.business],
    ['Area', '対応エリア', company.area],
  ];
  return (
    <section id="studio" className="border-b border-line py-24 md:py-32">
      <Reveal variants={fadeUp} className="mx-auto grid max-w-[1320px] grid-cols-12 gap-x-4 gap-y-10 px-5 md:px-8">
        <div className="col-span-12 md:col-span-4">
          <Eyebrow index="05">Studio / 事務所</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-ink">会社概要</h2>
        </div>
        <table className="col-span-12 w-full border-collapse md:col-span-8">
          <tbody>
            {rows.map(([en, ja, v]) => (
              <tr key={en} className="border-t border-line last:border-b">
                <th scope="row" className="w-28 py-5 pr-4 text-left align-top md:w-40">
                  <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3">{en}</span>
                  <span className="font-body text-sm font-medium text-ink-2">{ja}</span>
                </th>
                <td className="whitespace-pre-line py-5 font-body text-base leading-[1.85] text-ink">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-10 items-center gap-2 rounded-[4px] border border-ink px-4 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-150 hover:bg-ink hover:text-on-dark">
            Open map ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
