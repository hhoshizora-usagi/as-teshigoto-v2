// 見出しの小さい番号（01〜05）はタミルさんのご意見で外しました（no は残しても表示されません）
export function SectionLabel({ en, ja }: { no?: string; en: string; ja: string }) {
  return (
    <div className="flex items-baseline gap-3 font-body text-xs font-medium tracking-[0.18em] text-ink-3">
      <span className="uppercase">{en}</span>
      <span className="tracking-[0.1em] text-ink-2">／ {ja}</span>
    </div>
  );
}
