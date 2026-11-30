# 手しごと v2 — ソース

## メニューの切り替え（ヘッダー・フッター別々に）

`src/data/menu.ts` の `header` / `footer` を `true` / `false` にするだけで、
ヘッダーとフッターそれぞれに出す項目を個別に切り替えられます。

```ts
{ id: 'works', label: '仕事', header: false, footer: true }, // ヘッダーだけ非表示
```

- 並び順は配列の順番です。
- ヘッダーでは、いま見ている欄のメニューに手描きの丸がつきます。

## 1ファイルのHTMLに書き出す

```bash
pnpm install
bash scripts/bundle-artifact.sh   # → bundle.html（designs/teshigoto-v2.html と同じもの）
```

※ 会社名・代表者・所在地以外の文章、写真（AI生成のイメージ）、連絡先は仮のものです。
