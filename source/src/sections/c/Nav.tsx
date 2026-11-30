import { navLinks } from '@/data/content';

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <nav className="mx-auto grid h-14 max-w-[1320px] grid-cols-12 items-center gap-x-4 px-5 md:px-8" aria-label="メインナビゲーション">
        <a href="#top" className="focus-ring col-span-6 w-fit rounded-sm font-mono text-sm font-medium uppercase tracking-[0.18em] text-ink md:col-span-3">
          ASU&nbsp;/&nbsp;Design&nbsp;Office
        </a>
        <ul className="col-span-6 hidden items-center gap-6 md:flex">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="focus-ring rounded-sm font-body text-sm text-ink-2 transition-colors duration-150 hover:text-accent2">
                <span className="mr-1.5 font-mono text-[0.6875rem] text-ink-3">0{i + 1}</span>{l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="col-span-6 flex justify-end md:col-span-3">
          <a href="#contact" className="focus-ring inline-flex h-10 items-center gap-2 rounded-[4px] bg-btn px-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-on-dark transition-colors duration-150 hover:bg-accent2 active:translate-y-px">
            Contact <span aria-hidden>→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
