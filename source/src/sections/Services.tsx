import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { sectionReveal } from '@/lib/motion';
import { serviceIllust } from '@/lib/images-services';

const services = [
  { no: '01', img: 'brand', title: 'ブランドのかたちづくり', body: 'お店や会社の「らしさ」を、ロゴやマーク、色や書体のルールにまとめます。', tags: ['ロゴ', 'シンボルマーク', 'ブランドガイド'] },
  { no: '02', img: 'print', title: '印刷物のデザイン', body: '名刺やショップカードから、チラシ、ポスター、パンフレットまで。紙えらびからご相談ください。', tags: ['名刺', 'チラシ', 'ポスター', '冊子'] },
  { no: '03', img: 'package', title: 'パッケージ', body: '手に取ったときの重さや手ざわりまで考えて、売り場で選ばれる箱やラベルをつくります。', tags: ['箱', 'ラベル', '包装紙'] },
  { no: '04', img: 'web', title: 'ウェブサイト', body: '更新しやすく、ちゃんと伝わるサイトを。写真や文章づくりもいっしょに進めます。', tags: ['コーポレートサイト', 'お店のサイト'] },
  { no: '05', img: 'sign', title: '看板・サイン', body: 'お店の顔になる看板や、店内の案内サインまで。まちの景色になじむものを。', tags: ['看板', '店内サイン'] },
];

// 絵の位置：'right'（右側）または 'left'（左側）。左側版は designs/teshigoto-v2-illust-left.html
const ILLUST_SIDE: 'left' | 'right' = 'right';
const right = ILLUST_SIDE === 'right';

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="px-3 md:px-6">
      <div className="relative overflow-hidden rounded-[40px] bg-teal py-20 text-on-dark md:rounded-[56px] md:py-28">
      <motion.div
        ref={ref}
        variants={sectionReveal}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="mx-auto grid max-w-[1240px] grid-cols-12 gap-x-6 gap-y-12 px-5 md:px-10"
      >
        <div className="col-span-12 md:col-span-4">
          <div className="flex items-baseline gap-3 font-body text-xs font-medium tracking-[0.18em] text-on-dark-soft">
            <span>SERVICES ／ できること</span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.4]">
            紙のことも、
            <br />
            WEBのことも。
          </h2>
          <p className="mt-6 max-w-[22em] font-body text-[0.9375rem] leading-[1.95] text-on-dark-soft">
            「こんなこと頼めるのかな？」というご相談も歓迎です。
            内容が決まっていなくても大丈夫。
          </p>
        </div>

        <ol className="col-span-12 space-y-1 md:col-span-8">
          {services.map((s) => (
            <li
              key={s.no}
              className={`group grid gap-x-4 rounded-[28px] px-3 py-6 transition-colors duration-200 hover:bg-[oklch(26%_0.04_195_/_0.55)] md:px-6 ${
                right ? 'grid-cols-[1fr_3.5rem] md:grid-cols-[1fr_auto_4.5rem] md:gap-x-6' : 'grid-cols-[3.5rem_1fr] md:grid-cols-[5rem_1fr_auto]'
              }`}
            >
              <img
                src={serviceIllust[s.img]}
                alt=""
                aria-hidden="true"
                width={64}
                height={64}
                loading="lazy"
                className={`${right ? 'col-start-2 row-start-1 justify-self-end md:col-start-3 group-hover:rotate-3' : 'group-hover:-rotate-3'} h-14 w-14 rounded-[18px] object-cover shadow-[0_6px_16px_-8px_rgb(0_0_0_/_0.5)] ring-1 ring-[oklch(80%_0.02_190_/_0.25)] transition-transform duration-300 md:h-16 md:w-16 md:rounded-[20px]`}
              />
              <div className={right ? 'col-start-1 row-start-1' : ''}>
                <h3 className="font-display text-[1.3rem] font-bold leading-[1.4]">{s.title}</h3>
                <p className="mt-2 max-w-[34em] font-body text-[0.9375rem] leading-[1.9] text-on-dark-soft">{s.body}</p>
              </div>
              <ul className={`${right ? 'col-start-1 row-start-2 md:col-start-2 md:row-start-1' : 'col-start-2 md:col-start-3'} mt-4 flex flex-wrap content-start items-start self-start gap-2 md:mt-1 md:max-w-[13rem] md:justify-end`}>
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full border border-[oklch(80%_0.02_190_/_0.4)] px-3 py-1 font-body text-xs text-on-dark">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </motion.div>
      </div>
    </section>
  );
}
