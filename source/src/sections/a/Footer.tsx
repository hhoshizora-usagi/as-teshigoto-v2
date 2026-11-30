import { company, draftNote } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-canvas">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-6 px-6 py-12 md:px-12">
        <div>
          <p className="font-display text-xl font-bold tracking-[0.12em] text-ink">{company.name}</p>
          <address className="mt-3 font-body text-sm not-italic text-ink-2">{company.zip} {company.address}</address>
        </div>
        <div className="text-right font-body text-xs leading-[1.9] text-ink-3">
          <p>© 2026 {company.nameEn}</p>
          <p>{draftNote}</p>
        </div>
      </div>
    </footer>
  );
}
