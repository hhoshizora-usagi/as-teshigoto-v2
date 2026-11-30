import { company, draftNote } from '@/data/content';

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 py-8 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3 md:px-8">
        <p>{company.nameEn} — {company.zip} {company.address}</p>
        <p>© 2026</p>
      </div>
      <p className="mx-auto max-w-[1320px] px-5 pb-6 font-body text-xs text-ink-3 md:px-8">{draftNote}</p>
      <p aria-hidden className="select-none px-3 font-mono text-[clamp(6rem,24vw,22rem)] font-medium leading-[0.8] tracking-[-0.04em] text-paper-strong translate-y-[8%]">ASU/</p>
    </footer>
  );
}
