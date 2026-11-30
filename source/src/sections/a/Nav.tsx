import { navLinks } from '@/data/content';

export default function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <nav className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-12" aria-label="メインナビゲーション">
        <a href="#top" className="focus-ring flex items-baseline gap-3 rounded-sm text-ink">
          <span className="font-display text-2xl font-bold tracking-[0.12em]">アス</span>
          <span className="hidden font-body text-[0.6875rem] tracking-[0.3em] text-ink-3 sm:inline">ASU DESIGN OFFICE</span>
        </a>
        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="focus-ring rounded-sm font-body text-sm tracking-[0.12em] text-ink-2 transition-colors duration-150 hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="focus-ring inline-flex h-11 items-center rounded-full bg-btn px-6 font-body text-sm font-medium tracking-[0.1em] text-on-dark transition-colors duration-150 hover:bg-btn-hover active:translate-y-px"
          >
            ご相談
          </a>
        </div>
      </nav>
    </header>
  );
}
