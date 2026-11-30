/**
 * サイトのメニュー設定（ヘッダー・フッター共通）
 * ─────────────────────────────────────────
 * header / footer を true・false にするだけで、
 * それぞれのメニューに出す項目を個別に切り替えられます。
 *   例）仕事をヘッダーから外す → works の header を false に
 * 並び順はこの配列の順番です。
 */
export type MenuItem = {
  id: string; // ページ内の欄のID（#about など）
  label: string; // 表示名
  header: boolean; // ヘッダーに出す
  footer: boolean; // フッターに出す
};

export const menu: MenuItem[] = [
  { id: 'about', label: '思い', header: true, footer: true },
  { id: 'works', label: '仕事', header: true, footer: true },
  { id: 'services', label: 'できること', header: true, footer: true },
  { id: 'process', label: '進め方', header: true, footer: true },
  { id: 'studio', label: '事務所', header: true, footer: true },
  { id: 'contact', label: 'ご相談', header: false, footer: true },
];

export const headerMenu = menu.filter((m) => m.header);
export const footerMenu = menu.filter((m) => m.footer);
