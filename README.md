# as-teshigoto-v2
合同会社アス｜手しごと（ブラッシュアップ版・丸み調整）デザイン

## v4.0 複数ページ版（2026-12-08）※ 子テーマではなく、そのまま開けるHTML
- `site-v4/index.html` … トップページ（フォルダごとダウンロードして、ブラウザで開けば全ページ見られます）
- GitHub Pages：https://hhoshizora-usagi.github.io/as-teshigoto-v2/site-v4/

### ページの構成（全21ページ）
| ページ | ファイル |
|---|---|
| トップ（About us・Point・Service・Pickup） | site-v4/index.html |
| サービス一覧／10のサービス | site-v4/service/index.html ／ site-v4/service/○○/index.html |
| 料金 | site-v4/price/index.html |
| おすすめ一覧／セット割／採用まるごとプラン | site-v4/pickup/index.html ／ pickup/set/ ／ pickup/recruit/ |
| ご利用の流れ | site-v4/flow/index.html |
| 会社概要 | site-v4/company/index.html |
| お問い合わせ（フォームつき） | site-v4/contact/index.html |
| サイトマップ | site-v4/sitemap/index.html |
| プライバシーポリシー（仮） | site-v4/privacy/index.html |

### v4.0 で変わったところ
- 1枚ページから、Forestaのような複数ページの構成に（いままでの内容は削らずに、それぞれのページへ移動）
- メニューを Service／Price／Pickup／Flow／Company＋Contact に
- 「ホームページ」を「WEBサイト」に変更。WEBサイトのページに「WEBサイト制作」と「保守・運用」の内容を追加
- 会社概要を別ページに（アスについて・会社の情報・ご来所について・地図）
- おすすめ（セット割・採用まるごとプラン）にそれぞれのページを追加
- お問い合わせページにフォームを追加（確認用：送信するとメールソフトが開きます）
- すべてのページの下に「Company／Contact」へのリンクの帯
- 画像・CSS・JS は `site-v4/asu/` にまとめています

## WordPress 子テーマ v3.5（2026-12-04）短い線を削除
- `wordpress-v3.5/seeed_tcd105_child_asu_v3.5.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3.5/preview/index.html` … ブラウザで見られる確認用ページ

### v3.5 で変わったところ
- セクションの見出し（About us・Point・Service など）の下の短い線を削除
- サービスのページの上の帯の見出し、説明文の下の短い線を削除
- メニューにカーソルを合わせたとき・いま見ている場所に出ていた短い下線を削除（文字の色の変化は残しています）
- ヒーローの「Scroll」の下の短い線を削除

## WordPress 子テーマ v3.4（2026-12-04）サービスの個別ページ
- `wordpress-v3.4/seeed_tcd105_child_asu_v3.4.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3.4/preview/index.html` … ブラウザで見られる確認用ページ（`preview/service/` に一覧と10ページ）

### v3.4 で変わったところ
- Service の写真を押すと、くわしいページに移動（例：`/service/logo/`、`/service/web/`）
- サービス一覧ページ（`/service/`）を追加。トップの Service の下に「サービス一覧を見る」ボタン
- くわしいページ：写真・説明・「こんな方におすすめです」・料金のめやす（名刺／パンフレット／ホームページ）・前後のサービス・ほかのサービス
- WordPress で固定ページを作らなくても、テーマだけで表示されます
- 文章と写真の一覧を `inc/asu-content.php` に、ヘッダー・フッターを `parts/` にまとめました

### サービスのアドレス
| サービス | アドレス |
|---|---|
| ロゴマーク | /service/logo/ |
| 名刺 | /service/card/ |
| リーフレット | /service/leaflet/ |
| パンフレット | /service/brochure/ |
| 看板 | /service/signboard/ |
| 展示会ツール | /service/exhibition/ |
| ノベルティ | /service/novelty/ |
| ホームページ | /service/web/ |
| 写真撮影 | /service/photo/ |
| 動画 | /service/movie/ |

※ もしサービスのページが「見つかりません」になるときは、WordPress の「設定 → パーマリンク」を開いて、何も変えずに「変更を保存」を押してください。

## WordPress 子テーマ v3.3（2026-12-04）代表のひとこと削除・サービス写真
- `wordpress-v3.3/seeed_tcd105_child_asu_v3.3.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3.3/preview.html` … ブラウザで見られる確認用ページ

### v3.3 で変わったところ
- About の「代表 藤島 大地」さんのひとことを削除
- Service の10項目を、線のアイコンからオリジナルの写真に差し替え（`asu/img/service-*.jpg`／墨の背景にコーラルを1色だけ入れた、統一した写真）
- 「くわしく見る」の小窓にも同じ写真を表示

## WordPress 子テーマ v3.2（2026-12-04）写真をオリジナルに差し替え
- `wordpress-v3.2/seeed_tcd105_child_asu_v3.2.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3.2/preview.html` … ブラウザで見られる確認用ページ

### v3.2 で変わったところ
- 写真・イラスト10点を、参考サイトの構図から離れたオリジナルの内容で作り直し（色はカラーパレットD「墨とコーラル」のまま）
  - ヒーロー：和紙に日の出マークを手で描く手もと／夜明けの堺の町並みを走る路面電車
  - About：堺の町家と路面電車、朝日のイラスト
  - Point：刃物工房での聞き取り／ルーペで色校正／納品後のコーヒースタンド
  - Pickup：箱に詰めたブランドキット／採用説明会のブース
  - Contact：夕方の町のあかり（ぼかし）／Company：窓から町が見える打ち合わせ席
- 写真の説明文（alt）も新しい写真に合わせて変更

## WordPress 子テーマ v3.1（2026-12-04）カラーパレットD に決定
- `wordpress-v3.1/seeed_tcd105_child_asu_v3.1.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3.1/seeed_tcd105_child_asu/` … 子テーマの中身（色は `asu/css/asu.css` の先頭、文章は `template-asu.php` の上のほうにまとめてあります）
- `wordpress-v3.1/preview.html` … ブラウザで見られる確認用ページ

### v3.1 で変わったところ
- 色をカラーパレットD「墨とコーラル」に（メイン：墨 #2b2b2b／差し色：コーラル #c8472f／うす色 #fbece8／背景 #f5f4f2／文字 #1e1e1e）
- 写真・イラスト10点を、墨とコーラルに合わせて作り直し（写真はイメージです）

## カラーパレット候補（2026-12-04）
- `palettes/index.html` … 5案の一覧（A 藍と朱／B 手しごとの色／C 深緑とテラコッタ／D 墨とコーラル／E 灰桜とプラム）
- `palettes/a-ai.html` など … v3.0 の色だけを入れ替えたページ（写真は v3.0 のまま）

## WordPress 子テーマ v3.0（2026-12-04）
- `wordpress-v3/seeed_tcd105_child_asu_v3.0.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」で入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress-v3/seeed_tcd105_child_asu/` … 子テーマの中身（文章は `template-asu.php` の上のほうにまとめてあります）
- `wordpress-v3/preview.html` … ブラウザで見られる確認用ページ

### v3.0 で変わったところ
- デザインを作り直しました：白と金色を基本に、写真を大きく使うレイアウト
- ヒーロー：2枚の写真を斜めに組み合わせ、明朝体のキャッチコピーを中央に
- About us／Point（写真が丸く入った3つの理由、2つめは写真を横いっぱいに）／Service（10この線アイコン、クリックでくわしい説明）／Price／Pickup／Flow／Company／Contact
- 写真・イラスト9点を新しく作成（写真はイメージです）
- v2.0（手しごとデザイン）は `wordpress/` にそのまま残しています

## WordPress 子テーマ v2.0（2026-12-04）
- `wordpress/seeed_tcd105_child_asu_v2.0.zip` … 「外観 → テーマ → 新規追加 → テーマのアップロード」でそのまま入れられます（親テーマ：SEEED／seeed_tcd105）
- `wordpress/seeed_tcd105_child_asu/` … 子テーマの中身（文章は `template-asu.php` の上のほうにまとめてあります）
- `wordpress/preview.html` … ブラウザで見られる確認用ページ

### v2.0 で変わったところ
- 「強み（アスが選ばれる3つの理由）」を追加
- 「できること」を10項目に（ロゴマーク／名刺・カード／リーフレット／パンフレット／看板・サイン／展示会ツール／ノベルティ／ウェブサイト／写真撮影／動画）。各項目に「くわしく」の説明つき
- 「料金のめやす」（名刺・パンフレット・ウェブサイト）と「おすすめ」（セット割・採用まるごとプラン）を追加
- 「進め方」を6ステップに
- 事務所の情報に営業時間・定休日を追加
- 新しい項目用の手描きアイコン5点（名刺・パンフレット・展示会・写真・動画）を追加

※社名・代表名・住所以外は仮の内容です。写真はイメージです。
