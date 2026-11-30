import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mark, Circle } from '@/components/Hand';
import { headerMenu } from '@/data/menu';
import { HandLoop } from '@/components/HandLoop';



export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // highlight the menu item of the section currently on screen
  useEffect(() => {
    const els = headerMenu.map((m) => document.getElementById(m.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setActive(null);
    window.addEventListener('scroll', top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', top);
    };
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <div
        className={`relative mx-auto max-w-[1240px] rounded-full transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'shadow-paper backdrop-blur-md' : ''
        }`}
        style={{ backgroundColor: scrolled ? 'oklch(98.4% 0.013 85 / 0.9)' : 'transparent' }}
      >
        <HandLoop radius={34} className="text-coral" />
      <nav className="relative flex h-16 items-center justify-between pl-6 pr-3 md:pl-8" aria-label="メインナビゲーション">
        <a href="#top" className="focus-ring group flex items-center gap-2 rounded-md text-ink">
          <Mark className="h-8 w-8 transition-transform duration-200 group-hover:-rotate-6" />
          <span className="font-display text-lg font-bold tracking-wide">アス</span>
          <span className="hidden font-body text-xs text-ink-3 sm:inline">design office</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {headerMenu.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`focus-ring relative z-10 rounded-sm px-1 font-body text-[0.9375rem] font-medium transition-colors duration-150 hover:text-ink ${
                    isActive ? 'text-ink' : 'text-ink-2'
                  }`}
                >
                  {l.label}
                </a>
                {isActive && (
                  <motion.span key={l.id} initial="hidden" animate="show" className="pointer-events-none absolute -inset-x-3 -inset-y-2.5">
                    <Circle className="h-full w-full text-coral" />
                  </motion.span>
                )}
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          className="focus-ring inline-flex h-11 items-center rounded-full bg-btn px-6 font-body text-sm font-bold tracking-[0.04em] text-on-dark transition-[background-color,transform] duration-150 hover:bg-btn-hover active:translate-y-px"
        >
          相談する
        </a>
      </nav>
      </div>
    </header>
  );
}
