/**
 * Shared site content for all design candidates.
 * ※ 会社名・代表者・所在地以外はすべて仮の文章です。クライアント情報が届いたらここを差し替えてください。
 */
import { images } from '@/lib/images';

export const company = {
  name: '合同会社アス',
  nameEn: 'ASU LLC.',
  rep: '藤島 大地',
  zip: '〒590-0950',
  address: '大阪府堺市堺区甲斐町西三丁4番4-401A号',
  mail: 'info@example.jp', // 仮
  business: 'ブランディング、グラフィックデザイン、パッケージデザイン、ウェブサイト制作、サイン計画',
  area: '堺市・大阪府内を中心に、全国どこでも（オンライン打ち合わせ可）',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('大阪府堺市堺区甲斐町西3丁4-4'),
};

export const mailHref = `mailto:${company.mail}?subject=${encodeURIComponent('ご相談（合同会社アス）')}`;

export const works = [
  {
    no: '01',
    title: '刃物工房のブランドづくり',
    titleEn: 'Knife Workshop Identity',
    client: '堺市・刃物工房',
    scope: 'ロゴ／名刺／包装紙',
    year: '2026',
    img: images.knife,
    alt: '紺色の帯を巻いた包み、名刺、包丁が麻布の上に並ぶブランドツール一式',
  },
  {
    no: '02',
    title: '喫茶店の季節のポスター',
    titleEn: 'Seasonal Posters for a Café',
    client: '大阪市・喫茶店',
    scope: 'ポスター／リソグラフ印刷',
    year: '2026',
    img: images.poster,
    alt: '喫茶店の白い壁に飾られた、珊瑚色と黄土色と紺の3枚のポスター',
  },
  {
    no: '03',
    title: 'お香とお茶のパッケージ',
    titleEn: 'Incense & Tea Packaging',
    client: '堺市・老舗の香舗',
    scope: 'パッケージ／和紙',
    year: '2025',
    img: images.pkg,
    alt: '木の棚に並ぶ、和紙に幾何学模様を刷ったお香とお茶の箱',
  },
];

export const services = [
  { en: 'Branding', title: 'ブランドのかたちづくり', body: 'お店や会社の「らしさ」を、ロゴやマーク、色や書体のルールにまとめます。' },
  { en: 'Print', title: '印刷物のデザイン', body: '名刺やショップカードから、チラシ、ポスター、パンフレットまで。紙えらびからご相談ください。' },
  { en: 'Package', title: 'パッケージ', body: '手に取ったときの重さや手ざわりまで考えて、売り場で選ばれる箱やラベルをつくります。' },
  { en: 'Web', title: 'ウェブサイト', body: '更新しやすく、ちゃんと伝わるサイトを。写真や文章づくりもいっしょに進めます。' },
  { en: 'Signage', title: '看板・サイン', body: 'お店の顔になる看板や、店内の案内サインまで。まちの景色になじむものを。' },
];

export const process = [
  { en: 'Listen', title: 'お話をうかがう', body: 'お店や会社に伺って、困りごとや思いを聞かせてください。相談は無料です。' },
  { en: 'Sketch', title: '考えて、描く', body: '聞いたことを持ち帰り、ラフを描きながら方向を探ります。案は2〜3つご用意します。' },
  { en: 'Make', title: 'かたちにする', body: '紙えらびや色校正、撮影にも立ち会い、細部までいっしょに確認します。' },
  { en: 'Follow', title: '届けたあとも', body: 'できあがって終わりではなく、使ってみてどうだったか。また気軽に声をかけてください。' },
];

export const navLinks = [
  { href: '#about', label: '思い', en: 'About' },
  { href: '#works', label: '仕事', en: 'Works' },
  { href: '#services', label: 'できること', en: 'Services' },
  { href: '#studio', label: '事務所', en: 'Studio' },
];

export const draftNote = '※ 本ページはデザイン候補です。会社名・代表者・所在地以外の文章、写真、連絡先は仮のものです。';
