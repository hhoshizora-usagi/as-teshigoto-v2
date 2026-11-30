import { company, draftNote, navLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-band text-on-dark">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-2 md:px-10">
        <div>
          <p className="font-display text-4xl">ASU</p>
          <p className="mt-4 font-body text-sm font-medium text-on-dark-soft">{company.name}<br />{company.zip} {company.address}</p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} className="focus-ring rounded-sm font-body text-sm font-bold transition-opacity duration-150 hover:opacity-60">{l.label}</a></li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 border-t border-[oklch(32%_0.006_50)] px-5 py-5 font-body text-xs text-on-dark-soft md:px-10">
        <p>© 2026 {company.nameEn}</p>
        <p>{draftNote}</p>
      </div>
    </footer>
  );
}
