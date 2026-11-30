export function SectionLabel({ no, en, ja }: { no: string; en: string; ja: string }) {
  return (
    <div className="flex items-baseline gap-3 font-body text-xs font-medium tracking-[0.18em] text-ink-3">
      <span className="font-display text-sm tracking-normal text-coral">{no}</span>
      <span className="h-px w-8 translate-y-[-3px] bg-line" />
      <span className="uppercase">{en}</span>
      <span className="tracking-[0.1em] text-ink-2">／ {ja}</span>
    </div>
  );
}
