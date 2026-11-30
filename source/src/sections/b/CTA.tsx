import { Reveal } from '@/components/Reveal';
import { cardReveal } from '@/lib/motion';
import { mailHref } from '@/data/content';

export default function CTA() {
  return (
    <section id="contact" className="bg-accent2 py-24 text-ink md:py-32">
      <Reveal variants={cardReveal} className="mx-auto max-w-[1440px] px-5 md:px-10">
        <p className="font-body text-sm font-bold tracking-[0.2em]">CONTACT</p>
        <a href={mailHref} className="focus-ring group mt-6 block rounded-sm">
          <h2 className="font-display text-[clamp(2.75rem,9vw,8rem)] leading-[1.05] tracking-[-0.02em]">
            相談してみる
            <span aria-hidden className="ml-4 inline-block transition-transform duration-300 group-hover:translate-x-4">→</span>
          </h2>
        </a>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[32em] font-body text-base font-bold leading-[1.9]">
            「まだ何も決まっていない」段階でも大丈夫。内容をうかがって、できること・期間・費用の目安をお伝えします。
          </p>
          <a href={mailHref} className="focus-ring inline-flex h-14 w-fit items-center rounded-full bg-btn px-8 font-body text-base font-bold text-on-dark transition-[background-color,transform] duration-150 hover:bg-btn-hover active:scale-[0.98]">
            メールで相談する
          </a>
        </div>
      </Reveal>
    </section>
  );
}
