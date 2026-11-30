import { useEffect, useState } from 'react';
import { navLinks } from '@/data/content';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'text-ink shadow-[0_1px_0_var(--color-border)]' : 'text-on-dark'}`}
      style={{ backgroundColor: solid ? 'oklch(98.8% 0.003 60 / 0.92)' : 'transparent' }}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10" aria-label="メインナビゲーション">
        <a href="#top" className="focus-ring rounded-sm font-display text-2xl tracking-tight">ASU</a>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="focus-ring rounded-sm font-body text-sm font-bold transition-opacity duration-150 hover:opacity-60">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className={`focus-ring inline-flex h-11 items-center rounded-full px-6 font-body text-sm font-bold transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
            solid ? 'bg-btn text-on-dark hover:bg-btn-hover' : 'bg-canvas text-ink hover:bg-paper-card'
          }`}
        >
          相談する
        </a>
      </nav>
    </header>
  );
}
