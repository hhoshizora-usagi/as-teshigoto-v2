import { Reveal } from '@/components/Reveal';
import { sectionReveal } from '@/lib/motion';

export default function About() {
  return (
    <section id="about" className="border-t border-line py-28 md:py-40">
      <Reveal variants={sectionReveal} className="mx-auto grid max-w-[1280px] grid-cols-12 gap-x-6 gap-y-12 px-6 md:px-12">
        <p className="col-span-12 font-display text-lg text-ink-3 md:col-span-2">一　思い</p>
        <h2 className="col-span-12 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.8] tracking-[0.06em] text-ink md:col-span-7">
          余白があるから、
          <br />
          言葉はまっすぐ届く。
        </h2>
        <div className="col-span-12 space-y-6 font-body text-base leading-[2.1] text-ink-2 md:col-span-5 md:col-start-6">
          <p>
            たくさん詰め込むより、ひとつのことを丁寧に。
            わたしたちは、お店や会社がいちばん伝えたいことを見つけて、
            それがきちんと届くかたちを考えます。
          </p>
          <p>
            話を聞き、現場を見て、手で描く。時間はかかっても、
            長く使えるデザインをつくりたいと思っています。
          </p>
          <svg viewBox="0 0 120 8" className="h-2 w-28 text-accent2" aria-hidden="true">
            <line x1="0" y1="4" x2="120" y2="4" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <p className="font-display text-sm tracking-[0.2em] text-ink">代表　藤島 大地</p>
        </div>
      </Reveal>
    </section>
  );
}
