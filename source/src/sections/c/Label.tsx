export function Eyebrow({ index, children, dark = false }: { index: string; children: string; dark?: boolean }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.14em] ${dark ? 'text-on-dark-soft' : 'text-ink-3'}`}>
      <span className="text-accent2">[{index}]</span>&nbsp;&nbsp;{children}
    </p>
  );
}

/** Crop-mark corners for framed figures */
export function CropMarks({ className = '' }: { className?: string }) {
  const c = 'absolute h-3 w-3 border-ink';
  return (
    <span aria-hidden className={`pointer-events-none ${className}`}>
      <span className={`${c} -left-1.5 -top-1.5 border-l border-t`} />
      <span className={`${c} -right-1.5 -top-1.5 border-r border-t`} />
      <span className={`${c} -bottom-1.5 -left-1.5 border-b border-l`} />
      <span className={`${c} -bottom-1.5 -right-1.5 border-b border-r`} />
    </span>
  );
}
