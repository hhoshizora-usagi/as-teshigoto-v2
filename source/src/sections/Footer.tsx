import { Mark } from '@/components/Hand';
import { useState } from 'react';
import { MenuCircle } from '@/components/MenuCircle';
import { footerMenu } from '@/data/menu';



export default function Footer() {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <footer className="mx-3 rounded-t-[40px] bg-paper md:mx-6 md:rounded-t-[56px]">
      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-12 md:px-10 md:pb-12 md:pt-14">
      <div className="relative grid gap-10 px-1 py-2 md:grid-cols-[1.2fr_1fr] md:px-0">
        <div>
          <a href="#top" className="focus-ring inline-flex items-center gap-2 rounded-md text-ink">
            <Mark className="h-9 w-9" />
            <span className="font-display text-xl font-bold">合同会社アス</span>
          </a>
          <address className="mt-5 font-body text-sm not-italic leading-[1.9] text-ink-2">
            〒590-0950 大阪府堺市堺区甲斐町西三丁4番4-401A号
          </address>
        </div>
        <nav aria-label="フッターナビゲーション">
          <ul className="grid grid-cols-3 gap-x-6 gap-y-4 font-body text-sm">
            {footerMenu.map((l) => (
              <li key={l.id} className="relative w-fit" onMouseEnter={() => setHovered(l.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(l.id)} onBlur={() => setHovered(null)}>
                <a href={`#${l.id}`} className="focus-ring relative z-10 rounded-sm px-1 text-ink-2 transition-colors duration-150 hover:text-ink">
                  {l.label}
                </a>
                <MenuCircle id={l.id} show={hovered === l.id} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-5 font-body text-xs text-ink-3 md:px-10">
          <p>© 2026 ASU LLC.</p>
          <p>※ 本ページはデザイン候補です。文章・写真・連絡先は仮のものです。</p>
        </div>
      </div>
    </footer>
  );
}
