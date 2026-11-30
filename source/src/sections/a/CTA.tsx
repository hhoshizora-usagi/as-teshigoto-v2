import { Reveal } from '@/components/Reveal';
import { cardReveal } from '@/lib/motion';
import { mailHref } from '@/data/content';

export default function CTA() {
  return (
    <section id="contact" className="bg-band py-24 text-on-dark md:py-32">
      <Reveal variants={cardReveal} className="mx-auto grid max-w-[1280px] grid-cols-12 gap-x-6 gap-y-10 px-6 md:px-12">
        <div className="col-span-12 md:col-span-7">
          <p className="font-display text-lg text-on-dark-soft">ご相談</p>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.7] tracking-[0.06em]">
            まだ形になっていない
            <br />
            お話から、どうぞ。
          </h2>
        </div>
        <div className="col-span-12 flex flex-col justify-end gap-5 md:col-span-4 md:col-start-9">
          <p className="font-body text-[0.9375rem] leading-[2] text-on-dark-soft">
            内容をうかがい、できること・期間・おおよその費用をお伝えします。お返事はふつう2営業日以内です。
          </p>
          <a
            href={mailHref}
            className="focus-ring inline-flex h-12 w-fit items-center rounded-full bg-canvas px-8 font-body text-sm font-medium tracking-[0.12em] text-ink transition-[background-color,transform] duration-150 hover:bg-paper-card active:translate-y-px"
          >
            メールで相談する
          </a>
        </div>
      </Reveal>
    </section>
  );
}
