import { Reveal } from '@/components/Reveal';
import { cardReveal } from '@/lib/motion';
import { mailHref } from '@/data/content';

export default function CTA() {
  return (
    <section id="contact" className="px-5 py-20 md:px-8 md:py-28">
      <Reveal variants={cardReveal} className="mx-auto grid max-w-[1320px] gap-10 rounded-[4px] bg-accent2 px-6 py-14 text-on-dark md:grid-cols-12 md:px-12 md:py-16">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em]">[06]&nbsp;&nbsp;Contact / ご相談</p>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.25rem)] font-bold leading-[1.3]">
            まずは、目的を
            <br />
            いっしょに整理しましょう。
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-5 md:col-span-4 md:col-start-9">
          <p className="font-body text-[0.9375rem] leading-[1.9]">ご相談・お見積りは無料です。できること・期間・費用の目安をお伝えします。お返事はふつう2営業日以内。</p>
          <a href={mailHref} className="focus-ring inline-flex h-12 w-fit items-center gap-3 rounded-[4px] bg-canvas px-6 font-body text-[0.9375rem] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-paper-card active:translate-y-px">
            メールで相談する <span className="font-mono" aria-hidden>→</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
