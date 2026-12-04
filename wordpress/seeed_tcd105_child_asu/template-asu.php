<?php
/**
 * Template Name: アス トップページ
 * Template Post Type: page
 */
defined( 'ABSPATH' ) || exit;

// ページの文章はここで変更できます。
$copy = array(
	'menu' => array(
		'about' => '思い',
		'point' => '強み',
		'works' => '仕事',
		'services' => 'できること',
		'price' => '料金',
		'process' => '進め方',
		'studio' => '事務所',
		'contact' => 'ご相談',
	),
	'hero_tags' => array( 'ロゴ', '名刺', 'リーフレット', 'パンフレット', '看板', '展示会ツール', 'ノベルティ', 'ウェブサイト', '写真', '動画' ),
	'header' => array(
		'header-nav-aria-label' => 'メインナビゲーション',
		'header-name' => 'アス',
		'header-caption' => 'design office',
		'header-contact' => '相談する',
	),
	'hero' => array(
		'hero-eyebrow' => 'DESIGN OFFICE ／ 大阪・堺',
		'hero-title-first' => 'あしたの景色を、',
		'hero-hand-label' => '手で',
		'hero-title-last' => 'つくる。',
		'hero-description' => '合同会社アスは、堺のまちにある小さなデザイン事務所です。 ロゴや名刺、パンフレット、看板、ウェブサイト、写真や動画まで。 あなたの「伝えたい」を、まるごとかたちにします。',
		'primary-link' => 'まずは相談してみる',
		'hero-about-link' => 'わたしたちのこと',
		'hero-photo-image-alt' => '窓辺の机に、ノートや紙見本、植木鉢が並ぶ事務所の一角',
		'caption-long' => 'いつもの机。だいたい紙だらけです。',
		'caption-short' => 'いつもの机。',
		'hero-date' => '2026.12',
		'hero-vertical' => '堺のちいさなデザイン事務所',
		'hero-inset-image-alt' => '革の道具入れ、鉛筆、紙見本が置かれた作業机',
		'hero-photo-note-text' => '紙えらびが好き',
		'hero-tags-note' => '— などなど、紙もWEBも。',
	),
	'about' => array(
		'label-en' => 'About',
		'label-ja' => '／ わたしたちのこと',
		'about-title' => 'かっこいい、より',
		'about-title-2' => 'ちゃんと',
		'about-marked' => '伝わる',
		'about-title-3' => 'を。',
		'p' => '伝えたいことを、ちゃんと「かたち」にする。 パンフレットやウェブサイト、ロゴ、チラシ、看板、動画まで、デザインのことはまとめてお手伝いします。',
		'p-2' => '「まだ何をつくるか決まっていない」というご相談も大歓迎です。 まずはお店や会社に伺って、話を聞いて、手で触ってみる。 そこから、そのお店らしい「かたち」を探していきます。',
		'quote-text' => '「大きな会社じゃないからこそ、ひとつひとつの仕事に、ちゃんと時間をかけられる。」',
		'quote-credit' => '代表　藤島 大地',
	),
	'point' => array(
		'label-en' => 'Point',
		'label-ja' => '／ アスの強み',
		'title' => 'アスが選ばれる、',
		'title-2' => '3つの理由。',
		'items' => array(
			array(
				'number' => '01',
				'heading' => 'その会社だけの、',
				'heading-2' => 'オリジナルデザイン',
				'copy' => 'お店や会社ごとの個性や強みをていねいに汲み取り、「何を、どう伝えるか」から考えます。 テンプレートに当てはめるだけでは、その会社ならではの魅力は伝わりません。',
				'copy-2' => 'デザイナーが直接お話をうかがい、伝えるべきことを整理してから、ぴったりの表現を探します。',
				'note' => '直接お話しします',
			),
			array(
				'number' => '02',
				'heading' => 'ご予算にあわせて、',
				'heading-2' => '質の高いものを',
				'copy' => 'ご予算やご希望をうかがって、仕上がりと費用のバランスがいちばん良いつくり方をご提案します。',
				'copy-2' => 'たとえばウェブサイトなら、ノーコードツールで費用をおさえながら、見た目の仕上がりとスピードを両立。 ほかの制作物も、プランや仕様を柔軟に組み立てます。',
				'note' => 'まずはご予算を教えてください',
			),
			array(
				'number' => '03',
				'heading' => 'つくって終わりにしない、',
				'heading-2' => '使い方までサポート',
				'copy' => 'ウェブサイトやパンフレットは、できあがってからが本当のスタート。 その先の使い方まで考えて、長くおつきあいします。',
				'copy-2' => 'つくったものを「どう届けるか」も大切です。 SNS広告で届けたい人にきちんと届けて、売上につながることも。 納品後の運用や、ちょっとした相談も気軽にどうぞ。',
				'note' => '長いおつきあいを',
			),
		),
	),
	'works' => array(
		'label-en' => 'Works',
		'label-ja' => '／ 仕事',
		'works-title' => 'これまでの仕事',
		'works-badge' => '現在準備中',
		'works-heading' => 'ただいま、',
		'works-heading-2' => 'ていねいに準備しています。',
		'works-copy' => 'これまでに手がけた仕事を、写真と文章でひとつずつまとめています。 公開まで、もう少しだけお待ちください。 「こんなものを作ってほしい」というご相談は、先にお気軽にどうぞ。',
		'works-contact' => '先に相談してみる',
		'works-art-aria-label' => '準備中の作品を描いたイラスト',
	),
	'services' => array(
		'span' => 'SERVICES ／ できること',
		'services-title' => '紙のことも、',
		'services-title-2' => 'WEBのことも。',
		'services-copy' => '企画から制作まで、まるごとお任せください。 「こんなこと頼めるのかな？」というご相談も歓迎です。 内容が決まっていなくても大丈夫。',
		'more' => 'くわしく',
		// 画像ファイル名／名前／ひとこと／タグ／くわしい説明
		'items' => array(
			array( 'brand.webp', 'ロゴマーク', '会社やお店の「顔」になるマーク。想いや背景をじっくり聞いて、長く愛されるかたちに。', array( 'ロゴ', 'シンボルマーク', 'ブランドガイド' ), 'ロゴマークは、会社の理念や想いを一瞬で伝える、いちばん大切な「顔」です。 見た目を整えるだけでなく、事業の背景やお客さま像、これからの展望までじっくりうかがって、その会社らしさをぎゅっと詰めこみます。 名刺やウェブサイト、ノベルティなど、どこに使ってもぶれないように、使い方のルールまでまとめてお渡しします。 新しいブランドの立ち上げはもちろん、今あるロゴの見直しやリブランディングもご相談ください。' ),
			array( 'card.webp', '名刺・カード', 'いちばん手渡しされる、小さな広告。書体や色、紙の手ざわりまで考えます。', array( '名刺', 'ショップカード', 'スタンプカード' ), '名刺やショップカードは、はじめて会った人の手もとに残る、小さな自己紹介です。 会社やお店の雰囲気が伝わる書体や色、紙の手ざわりまで考えて、思わず取っておきたくなる一枚をつくります。 ロゴといっしょにつくると、ほかの制作物とも統一感を出せます。' ),
			array( 'print.webp', 'リーフレット', '商品やサービスの魅力を、一枚にぎゅっと。自然に読み進められる紙面にまとめます。', array( 'チラシ', '商品案内', 'イベント告知' ), 'リーフレットは、商品やサービスの魅力をコンパクトにまとめて、必要な情報をわかりやすく届けるための道具です。 「誰に、何を伝えて、どう動いてほしいのか」を整理してから、写真や文章、図をうまく組み合わせて、自然に読み進められる紙面を考えます。 情報が多いときも、優先順位をはっきりさせて、伝えたいことが埋もれないように。 会社案内、商品紹介、お店の紹介、イベント告知など、目的に合わせて折り方やサイズからご提案します。' ),
			array( 'brochure.webp', 'パンフレット', '会社案内や商品カタログを、ページをめくる流れまで考えて。', array( '会社案内', '採用案内', 'カタログ' ), 'パンフレットは、会社やサービスの魅力を順序立てて伝えて、理解や信頼につなげるための大切な道具です。 会社案内や事業紹介、採用案内、商品カタログなど、目的に合わせて情報を整理し、ページをめくる流れまで考えて組み立てます。 「最初に何を伝えて、最後に何を残すか」というストーリーを大切に。 数ページの小冊子から、情報量の多い冊子まで、長く使える一冊をつくります。' ),
			array( 'sign.webp', '看板・サイン', 'お店の顔になる看板から、案内サインまで。まちの景色になじむものを。', array( '店舗看板', '壁面サイン', '案内板' ), '看板は、まちの中で人の目にふれて、一瞬で情報を伝える大切な広告です。 置く場所や見る人との距離、まわりの景色まで考えて、短い時間でも読み取れる文字の大きさや色、レイアウトを設計します。 ただ目立たせるだけでなく、お店のイメージをこわさず、記憶に残るデザインに。 店舗看板、壁面サイン、案内板、スタンド看板、屋外広告など、場所や用途に合わせてご提案します。' ),
			array( 'exhibition.webp', '展示会ツール', 'パネルやバナー、配布物までそろえて。「立ち止まりたくなる」ブースに。', array( 'パネル', 'バナー', 'タペストリー', '配布資料' ), '展示会やイベントでは、限られた時間の中で来場者の興味を引き、商品やサービスの魅力をわかりやすく伝えることが大切です。 ブース全体の印象を考えながら、パネル、ポスター、タペストリー、バナー、配布資料に統一感をもたせて、離れた場所からでも伝わるデザインに。 来場者の目の動きを考えて、「立ち止まる」「興味をもつ」「話を聞く」へつながる見せ方を考えます。 ツール単体から、ブース全体のビジュアルまで対応します。' ),
			array( 'package.webp', 'ノベルティ', 'ふだん使いの中で、会社を思い出してもらえるように。思わず使いたくなるものを。', array( 'バッグ', '文具', 'ステッカー', 'ウェア' ), 'ノベルティは、会社やブランドを身近に感じてもらい、長く覚えていてもらうためのコミュニケーションの道具です。 ロゴを入れるだけでなく、渡す相手や使う場面、もののかたちまで考えて、思わず使いたくなるデザインに。 ふだんの暮らしの中で、自然にブランドとの接点が生まれることを大切にしています。 バッグや文具、ステッカー、ウェア、雑貨など、印刷方法やサイズに合わせてつくります。' ),
			array( 'web.webp', 'ウェブサイト', '更新しやすく、ちゃんと伝わるサイトを。写真や文章づくりもいっしょに進めます。', array( 'コーポレートサイト', 'お店のサイト', 'LP' ), 'ウェブサイトは、会社やサービスを知りたい人が、最初に訪れる大切な「窓口」です。 見た目のきれいさだけでなく、誰に何を伝えるサイトなのかを整理して、ほしい情報に迷わずたどりつける構成とデザインを考えます。 パソコンでもスマートフォンでも見やすく、ブランドらしさと使いやすさを両立。 コーポレートサイト、サービスサイト、お店のサイト、ランディングページなど、更新しやすく長く使えるサイトをつくります。' ),
			array( 'photo.webp', '写真撮影', 'その会社ならではの空気感が伝わる写真を。使う場所を決めてから撮ります。', array( '人物', '店舗', '商品', 'オフィス' ), '写真は、商品やお店、会社の雰囲気を、言葉以上にまっすぐ伝えてくれます。 ウェブサイトやパンフレット、SNSなど、どこで使うのかを先に確認して、必要な構図やイメージを整理してから撮影します。 きれいな写真を撮るだけでなく、その会社ならではの魅力や空気感が自然に伝わるように。 人物、店舗、オフィス、商品、仕事の様子など、デザインとそろえた撮影にも対応します。' ),
			array( 'movie.webp', '動画', '映像と音とことばで、想いを短い時間でしっかりと。企画から編集まで。', array( '会社紹介', '採用', 'SNS', 'イベント' ), '動画は、映像と音とことばを組み合わせて、商品やサービスの魅力、会社の想いを短い時間で印象的に伝えられるメディアです。 まず「誰に、何を伝えて、どう動いてほしいのか」を整理して、企画・構成から撮影、編集まで一貫して制作します。 派手な演出だけをめざすのではなく、ブランドの雰囲気に合った、見やすくわかりやすい映像に。 会社紹介、商品紹介、採用、SNS、イベント、ウェブサイト用など、幅広く対応します。' ),
		),
	),
	'price' => array(
		'label-en' => 'Price',
		'label-ja' => '／ 料金のめやす',
		'title' => '料金のめやす',
		'lead' => '下のお値段は、参考価格です。 内容や仕様によって変わるので、お話をうかがってから、正式なお見積もりをお出しします。',
		'yen' => '円〜',
		// 名前／金額／ひとこと／ふくまれるもの
		'items' => array(
			array( '名刺', '3,000', '構成から考える、オリジナルデザイン（1案）', array( '印刷・送料こみ', '一般的な名刺サイズ・100枚', 'マットコート紙 220kg' ) ),
			array( 'パンフレット', '10,000', '構成から考える、オリジナルデザイン（1案）', array( '印刷・送料こみ', 'A3二つ折り・300部', 'マットコート紙 135kg' ) ),
			array( 'ウェブサイト', '50,000', '縦に長い1ページのサイト（ノーコードツールでつくる場合）', array( 'オリジナルデザイン（1案）', 'SSL対応（https）', 'スマートフォン対応', 'お問い合わせフォームつき' ) ),
		),
		'note' => '※ ここにない制作物も、お気軽にご相談ください。',
	),
	'pickup' => array(
		'label' => 'PICKUP ／ おすすめ',
		'title' => 'いまの、おすすめ。',
		'set-tag' => 'セット割',
		'set-title' => '2つ以上の注文で、デザイン費が10％OFF',
		'set-copy' => '2つ以上の制作物を同時にご注文いただくと、デザイン費が10％オフになります。 ウェブサイト＋パンフレットのように、まとめてつくると、費用をおさえながら見た目やことばもそろえられます。',
		'set-stamp' => '10%',
		'set-stamp-2' => 'OFF',
		'recruit-tag' => '採用まるごとプラン',
		'recruit-title' => '採用活動を、まるごとサポート',
		'recruit-copy' => '「人が集まらない」という悩みに。 パンフレットやウェブサイト、SNS、説明会の会場装飾まで、採用で使うものをまとめてつくります。 すべてのツールでデザインとことばがそろうので、会社の魅力がまっすぐ伝わります。',
		'recruit-note' => '※ セット割の対象です',
		'link' => 'このプランで相談する',
	),
	'process' => array(
		'label-en' => 'Process',
		'label-ja' => '／ 進め方',
		'process-title' => 'ご相談から、できあがるまで。',
		// 番号／見出し／説明／手書きメモ
		'steps' => array(
			array( '01', 'お問い合わせ', 'メールかお電話で、気軽に声をかけてください。 全国どこからのご相談でも大丈夫です。', '相談は無料です' ),
			array( '02', '無料お見積もり', 'ご要望やご予算をうかがって、ぴったりのプランをご提案します。 お見積もりは、1〜3営業日でお送りします。', '1〜3営業日で' ),
			array( '03', 'ご契約', 'お見積もりの内容に納得いただけたら、ご契約です。 はじめてのお取引のときだけ、前金でのお支払いをお願いしています。', 'はじめてだけ前金です' ),
			array( '04', '打ち合わせ', 'いまの状況や困りごと、目的を、デザイナーが直接ていねいにうかがいます。 近くの方なら、お店や会社まで伺います。お茶でも飲みながら。', 'こちらから伺います' ),
			array( '05', 'デザイン・制作', 'うかがった内容をもとに、方向性や構成、スケジュールを組み立てます。 確認していただいてから、デザインから仕上げまで一貫して進めます。', 'ここがいちばん楽しい' ),
			array( '06', '納品・公開', 'できあがったものを最後に確認していただき、問題がなければ納品・公開です。 届け先やタイミングにも合わせます。', '届けたあとも、長いおつきあいを' ),
		),
	),
	'studio' => array(
		'label-en' => 'Studio',
		'label-ja' => '／ 事務所',
		'studio-title' => '堺の、',
		'studio-title-2' => '甲斐町にいます。',
		'studio-image-alt' => '窓から光が入る、資料やスケッチが広がった制作デスク',
		'studio-visit-copy' => 'ご来所の際は、事前にご連絡ください。打ち合わせ中で留守にしていることもあります。',
		// 項目名／内容
		'rows' => array(
			array( '名称', '合同会社アス' ),
			array( '代表', '藤島 大地' ),
			array( '所在地', "〒590-0950\n大阪府堺市堺区甲斐町西三丁4番4-401A号" ),
			array( '営業時間', '10:00〜18:00' ),
			array( '定休日', '土曜日・日曜日・祝日' ),
			array( '業務内容', "デザイン制作、ウェブサイト制作、広告まわりのお手伝い全般\n（ロゴ、印刷物、看板、展示会ツール、ノベルティ、写真・動画撮影など）" ),
			array( '対応エリア', '堺市・大阪府内を中心に、全国どこでも（オンライン打ち合わせ可）' ),
		),
		'studio-map' => '地図をひらく',
	),
	'contact' => array(
		'contact-label' => 'CONTACT ／ ご相談',
		'contact-title' => 'まずは、お茶でも',
		'contact-marked' => '飲みながら。',
		'contact-copy' => 'あなたの「伝えたい」を、まるごとデザインします。 「まだ何も決まっていない」段階のご相談も、よろこんで。 内容をうかがって、できること・かかる期間・おおよその費用をお伝えします。',
		'contact-email' => 'メールで相談する',
		'contact-response' => 'ふつう2営業日以内にお返事します。',
	),
	'footer' => array(
		'footer-name' => '合同会社アス',
		'footer-address' => '〒590-0950 大阪府堺市堺区甲斐町西三丁4番4-401A号',
		'nav-aria-label' => 'フッターナビゲーション',
		'p' => '© 2026 ASU LLC.',
	),
	'footer_notice' => '※ 本ページはデザイン候補です。文章・写真・料金・連絡先は仮のものです。',
);

$image_uri = get_stylesheet_directory_uri() . '/asu/img/';
$email = sanitize_email( get_theme_mod( 'asu_email', 'info@example.jp' ) );
$email_link = $email ? 'mailto:' . $email . '?subject=' . rawurlencode( 'ご相談（合同会社アス）' ) : '';
$map_link = get_theme_mod( 'asu_map', seeed_child_asu_default_map() );

// メニューの丸は、本文の「伝わる」と同じ線を使っています。
$menu_circle = static function () {
	?>
	<svg viewBox="0 0 220 110" preserveAspectRatio="none" class="menu-circle" aria-hidden="true"><path pathLength="1" d="M120 8 C 60 4, 10 22, 8 55 C 6 88, 70 104, 125 101 C 180 98, 214 78, 211 50 C 208 22, 160 6, 100 12 C 80 14, 62 20, 52 26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>
	<?php
};
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php echo esc_attr( get_bloginfo( 'charset' ) ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'asu-page' ); ?> style="margin: 0;">
<?php wp_body_open(); ?>
<div class="asu" lang="ja">
	<header class="header">
		<div class="header-shell">
			<nav aria-label="<?= esc_attr( $copy['header']['header-nav-aria-label'] ) ?>" class="header-nav">
				<a href="<?= esc_url( '#top' ) ?>" class="header-logo"><svg viewBox="0 0 48 48" aria-hidden="true" class="header-mark">
						<path d="M10 30 C 10 19, 17 11, 25 11 C 33 11, 39 19, 38.5 30" fill="var(--color-ochre)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"></path>
						<path d="M4 31 C 15 29.5, 30 32, 44 30.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path>
						<path d="M12 38 C 20 37, 28 38.6, 36 37.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.55"></path>
					</svg><span class="header-name"><?= esc_html( $copy['header']['header-name'] ) ?></span><span class="header-caption"><?= esc_html( $copy['header']['header-caption'] ) ?></span></a>
				<ul class="header-menu" data-asu-menu>
					<?php foreach ( $copy['menu'] as $section_id => $label ) : ?>
						<?php if ( 'contact' === $section_id ) { continue; } ?>
						<li class="header-menu-item">
							<a href="<?= esc_url( '#' . $section_id ) ?>" class="header-menu-link"><?= esc_html( $label ) ?></a>
							<?php $menu_circle(); ?>
						</li>
					<?php endforeach; ?>
				</ul>
				<a href="<?= esc_url( '#contact' ) ?>" class="header-contact"><?= esc_html( $copy['header']['header-contact'] ) ?></a>
			</nav>
		</div>
	</header>
	<main>
		<section id="top" class="hero">
			<div aria-hidden="true" class="hero-blob"></div>
			<div class="hero-layout">
				<div class="hero-copy">
					<p class="hero-eyebrow" data-hero><span class="hero-dot"></span><?= esc_html( $copy['hero']['hero-eyebrow'] ) ?></p>
					<h1 class="hero-title"><span class="hero-title-first" data-hero><?= esc_html( $copy['hero']['hero-title-first'] ) ?></span><span class="hero-title-hand" data-hero><span class="hero-hand-label"><?= esc_html( $copy['hero']['hero-hand-label'] ) ?></span><svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" class="hero-underline">
								<path d="M3 15 C 40 9, 85 18, 130 12 S 220 7, 262 13 C 276 15, 288 11, 297 9" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" pathLength="1"></path>
								<path d="M18 20 C 70 16, 150 21, 230 17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.6" pathLength="1"></path>
							</svg></span><span class="hero-title-last" data-hero><?= esc_html( $copy['hero']['hero-title-last'] ) ?></span></h1>
					<p class="hero-description" data-hero><?= esc_html( $copy['hero']['hero-description'] ) ?></p>
					<div class="hero-actions" data-hero>
						<a href="<?= esc_url( '#contact' ) ?>" class="primary-link"><?= esc_html( $copy['hero']['primary-link'] ) ?></a>
						<a href="<?= esc_url( '#about' ) ?>" class="hero-about-link"><?= esc_html( $copy['hero']['hero-about-link'] ) ?><span aria-hidden="true" class="link-arrow">→</span></a>
					</div>
				</div>
				<figure class="hero-photo" data-hero>
					<div class="hero-photo-frame">
						<span class="hero-tape-left"></span>
						<span class="hero-tape-right"></span>
						<img src="<?= esc_url( $image_uri . 'hero-desk.jpg' ) ?>" alt="<?= esc_attr( $copy['hero']['hero-photo-image-alt'] ) ?>" class="hero-photo-image">
						<figcaption class="hero-caption">
							<span><span class="caption-long"><?= esc_html( $copy['hero']['caption-long'] ) ?></span><span class="caption-short"><?= esc_html( $copy['hero']['caption-short'] ) ?></span></span>
							<span class="hero-date"><?= esc_html( $copy['hero']['hero-date'] ) ?></span>
						</figcaption>
					</div>
					<p class="hero-vertical"><?= esc_html( $copy['hero']['hero-vertical'] ) ?></p>
					<div class="hero-inset" data-hero>
						<img src="<?= esc_url( $image_uri . 'hero-detail.jpg' ) ?>" alt="<?= esc_attr( $copy['hero']['hero-inset-image-alt'] ) ?>" class="hero-inset-image">
					</div>
					<div class="hero-photo-note">
						<span class="hero-photo-note-text"><?= esc_html( $copy['hero']['hero-photo-note-text'] ) ?></span>
						<svg viewBox="0 0 120 40" aria-hidden="true" class="hero-photo-note-arrow">
							<path d="M4 26 C 30 10, 62 8, 104 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"></path>
							<path d="M94 11 L 106 20 L 93 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
						</svg>
					</div>
				</figure>
			</div>
			<div class="hero-tags">
				<ul class="hero-tags-list">
					<?php foreach ( $copy['hero_tags'] as $tag ) : ?>
						<li class="hero-tag"><?= esc_html( $tag ) ?></li>
					<?php endforeach; ?>
					<li class="hero-tags-note"><?= esc_html( $copy['hero']['hero-tags-note'] ) ?></li>
				</ul>
			</div>
		</section>

		<section id="about" class="about">
			<div class="about-layout">
				<div class="about-intro" data-reveal>
					<div class="section-label">
						<span class="label-en"><?= esc_html( $copy['about']['label-en'] ) ?></span>
						<span class="label-ja"><?= esc_html( $copy['about']['label-ja'] ) ?></span>
					</div>
				</div>
				<h2 class="about-title" data-reveal><?= esc_html( $copy['about']['about-title'] ) ?><br><?= esc_html( $copy['about']['about-title-2'] ) ?><span class="about-marked"><?= esc_html( $copy['about']['about-marked'] ) ?><svg viewBox="0 0 220 110" preserveAspectRatio="none" aria-hidden="true" class="about-circle">
							<path d="M120 8 C 60 4, 10 22, 8 55 C 6 88, 70 104, 125 101 C 180 98, 214 78, 211 50 C 208 22, 160 6, 100 12 C 80 14, 62 20, 52 26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" pathLength="1"></path>
						</svg></span><?= esc_html( $copy['about']['about-title-3'] ) ?></h2>
				<div class="about-copy" data-reveal>
					<p><?= esc_html( $copy['about']['p'] ) ?></p>
					<p><?= esc_html( $copy['about']['p-2'] ) ?></p>
				</div>
				<aside class="about-quote" data-reveal>
					<div class="quote-paper">
						<div class="quote-decor">
							<svg viewBox="0 0 80 20" aria-hidden="true" class="quote-wave">
								<path d="M2 10 C 8 2, 14 2, 18 10 S 28 18, 34 10 S 46 2, 50 10 S 62 18, 66 10 S 76 4, 78 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path>
							</svg>
							<svg viewBox="0 0 32 32" aria-hidden="true" class="quote-star">
								<path d="M16 3 C 17 10, 19 13, 29 15 C 20 17, 17 20, 16 29 C 15 21, 12 18, 3 16 C 12 14, 15 11, 16 3 Z" fill="currentColor"></path>
							</svg>
						</div>
						<p class="quote-text"><?= esc_html( $copy['about']['quote-text'] ) ?></p>
						<p class="quote-credit"><?= esc_html( $copy['about']['quote-credit'] ) ?></p>
					</div>
				</aside>
			</div>
		</section>

		<section id="point" class="point">
			<div class="section-wrap">
				<div class="section-label">
					<span class="label-en"><?= esc_html( $copy['point']['label-en'] ) ?></span>
					<span class="label-ja"><?= esc_html( $copy['point']['label-ja'] ) ?></span>
				</div>
				<h2 class="point-title" data-reveal><?= esc_html( $copy['point']['title'] ) ?><br><?= esc_html( $copy['point']['title-2'] ) ?></h2>
				<ol class="point-list">
					<?php foreach ( $copy['point']['items'] as $point ) : ?>
						<li class="point-card" data-reveal>
							<div class="point-head">
								<span class="point-number"><?= esc_html( $point['number'] ) ?></span>
								<svg viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true" class="point-scribble">
									<path d="M3 14 C 22 8, 40 18, 60 12 S 98 8, 117 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path>
								</svg>
							</div>
							<h3 class="point-heading"><?= esc_html( $point['heading'] ) ?><br><?= esc_html( $point['heading-2'] ) ?></h3>
							<p class="point-copy"><?= esc_html( $point['copy'] ) ?></p>
							<p class="point-copy"><?= esc_html( $point['copy-2'] ) ?></p>
							<p class="point-note"><?= esc_html( $point['note'] ) ?></p>
						</li>
					<?php endforeach; ?>
				</ol>
			</div>
		</section>

		<section id="works" class="works">
			<div class="section-wrap">
				<div class="section-label">
					<span class="label-en"><?= esc_html( $copy['works']['label-en'] ) ?></span>
					<span class="label-ja"><?= esc_html( $copy['works']['label-ja'] ) ?></span>
				</div>
				<h2 class="works-title" data-reveal><?= esc_html( $copy['works']['works-title'] ) ?></h2>
				<div class="works-paper" data-reveal>
					<div class="works-layout">
						<div>
							<span class="works-badge"><span aria-hidden="true" class="works-dot"></span><?= esc_html( $copy['works']['works-badge'] ) ?></span>
							<h3 class="works-heading"><?= esc_html( $copy['works']['works-heading'] ) ?><br><?= esc_html( $copy['works']['works-heading-2'] ) ?></h3>
							<p class="works-copy"><?= esc_html( $copy['works']['works-copy'] ) ?></p>
							<a href="<?= esc_url( '#contact' ) ?>" class="works-contact"><?= esc_html( $copy['works']['works-contact'] ) ?><span aria-hidden="true" class="link-arrow">→</span></a>
						</div>
						<div class="works-illustration">
							<svg viewBox="0 0 360 300" role="img" aria-label="<?= esc_attr( $copy['works']['works-art-aria-label'] ) ?>" class="works-art">
								<g transform="rotate(-9 150 160)">
									<rect x="70" y="60" width="170" height="200" rx="22" fill="var(--color-surface-strong)" stroke="var(--color-text-primary)" stroke-width="2.4"></rect>
								</g>
								<g transform="rotate(6 200 150)">
									<rect x="120" y="40" width="170" height="210" rx="22" fill="var(--color-teal)" stroke="var(--color-text-primary)" stroke-width="2.4"></rect>
									<circle cx="245" cy="95" r="20" fill="var(--color-ochre)"></circle>
								</g>
								<g transform="rotate(-2 170 175)">
									<rect x="88" y="92" width="168" height="186" rx="22" fill="var(--color-bg)" stroke="var(--color-text-primary)" stroke-width="2.4"></rect>
									<path d="M142 168 C 142 148, 154 134, 170 134 C 186 134, 198 148, 197 168" fill="var(--color-ochre)" stroke="var(--color-text-primary)" stroke-width="2.4" stroke-linejoin="round"></path>
									<path d="M128 170 C 150 167, 180 172, 212 168" fill="none" stroke="var(--color-text-primary)" stroke-width="2.6" stroke-linecap="round"></path>
									<path d="M118 205 C 150 203, 190 206, 226 203" fill="none" stroke="var(--color-border)" stroke-width="6" stroke-linecap="round"></path>
									<path d="M118 225 C 145 223, 170 226, 196 224" fill="none" stroke="var(--color-border)" stroke-width="6" stroke-linecap="round"></path>
									<path d="M118 245 C 140 243, 158 246, 176 244" fill="none" stroke="var(--color-border)" stroke-width="6" stroke-linecap="round"></path>
								</g>
								<path d="M140 84 L 196 80 L 199 98 L 142 103 Z" fill="var(--color-surface-card)" opacity="0.92"></path>
								<g transform="rotate(32 300 230)">
									<rect x="250" y="222" width="96" height="16" rx="8" fill="var(--color-coral)" stroke="var(--color-text-primary)" stroke-width="2.2"></rect>
									<path d="M250 222 L 232 230 L 250 238 Z" fill="var(--color-surface-card)" stroke="var(--color-text-primary)" stroke-width="2.2" stroke-linejoin="round"></path>
								</g>
								<path d="M40 70 C 41 80, 44 83, 54 85 C 44 87, 41 90, 40 100 C 39 90, 36 87, 26 85 C 36 83, 39 80, 40 70 Z" fill="var(--color-ochre)"></path>
								<path d="M318 40 C 319 46, 321 48, 327 49 C 321 50, 319 52, 318 58 C 317 52, 315 50, 309 49 C 315 48, 317 46, 318 40 Z" fill="var(--color-coral)"></path>
								<circle cx="60" cy="250" r="5" fill="var(--color-teal)"></circle>
							</svg>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section id="services" class="services">
			<div class="services-band">
				<div class="services-layout services-layout--grid" data-reveal>
					<div class="band-intro services-intro">
						<div>
							<div class="services-label">
								<span><?= esc_html( $copy['services']['span'] ) ?></span>
							</div>
							<h2 class="services-title"><?= esc_html( $copy['services']['services-title'] ) ?><br><?= esc_html( $copy['services']['services-title-2'] ) ?></h2>
						</div>
						<p class="services-copy"><?= esc_html( $copy['services']['services-copy'] ) ?></p>
					</div>
					<ol class="services-list services-grid">
						<?php foreach ( $copy['services']['items'] as list( $image, $title, $description, $tags, $detail ) ) : ?>
							<li class="service service--card">
								<img src="<?= esc_url( $image_uri . $image ) ?>" alt="" aria-hidden="true" width="64" height="64" loading="lazy" class="service-image">
								<div class="service-body">
									<h3 class="service-title"><?= esc_html( $title ) ?></h3>
									<p class="service-copy"><?= esc_html( $description ) ?></p>
									<ul class="service-tags">
										<?php foreach ( $tags as $tag ) : ?>
											<li class="service-tag"><?= esc_html( $tag ) ?></li>
										<?php endforeach; ?>
									</ul>
									<details class="service-more">
										<summary class="service-more-button"><?= esc_html( $copy['services']['more'] ) ?><span aria-hidden="true" class="service-more-icon"></span></summary>
										<p class="service-more-copy"><?= esc_html( $detail ) ?></p>
									</details>
								</div>
							</li>
						<?php endforeach; ?>
					</ol>
				</div>
			</div>
		</section>

		<section id="price" class="price">
			<div class="section-wrap">
				<div class="section-label">
					<span class="label-en"><?= esc_html( $copy['price']['label-en'] ) ?></span>
					<span class="label-ja"><?= esc_html( $copy['price']['label-ja'] ) ?></span>
				</div>
				<div class="price-head">
					<h2 class="price-title" data-reveal><?= esc_html( $copy['price']['title'] ) ?></h2>
					<p class="price-lead" data-reveal><?= esc_html( $copy['price']['lead'] ) ?></p>
				</div>
				<ul class="price-list">
					<?php foreach ( $copy['price']['items'] as list( $name, $amount, $summary, $includes ) ) : ?>
						<li class="price-card" data-reveal>
							<span class="price-tape" aria-hidden="true"></span>
							<h3 class="price-name"><?= esc_html( $name ) ?></h3>
							<p class="price-amount"><span class="price-number"><?= esc_html( $amount ) ?></span><span class="price-yen"><?= esc_html( $copy['price']['yen'] ) ?></span></p>
							<p class="price-summary"><?= esc_html( $summary ) ?></p>
							<ul class="price-includes">
								<?php foreach ( $includes as $include ) : ?>
									<li class="price-include"><?= esc_html( $include ) ?></li>
								<?php endforeach; ?>
							</ul>
						</li>
					<?php endforeach; ?>
				</ul>
				<p class="price-note"><?= esc_html( $copy['price']['note'] ) ?></p>

				<div id="pickup" class="pickup">
					<p class="pickup-label"><?= esc_html( $copy['pickup']['label'] ) ?></p>
					<h2 class="pickup-title" data-reveal><?= esc_html( $copy['pickup']['title'] ) ?></h2>
					<div class="pickup-list">
						<article class="pickup-card pickup-card--set" data-reveal>
							<div class="pickup-stamp" aria-hidden="true">
								<svg viewBox="0 0 120 120" class="pickup-stamp-ring">
									<path d="M60 6 C 92 5, 115 28, 114 60 C 113 92, 90 115, 58 114 C 27 113, 6 90, 7 59 C 8 30, 30 8, 64 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
									<path d="M60 16 C 85 15, 104 34, 104 60 C 104 85, 85 104, 60 104 C 34 104, 16 86, 16 60 C 16 35, 35 16, 60 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5" stroke-linecap="round"></path>
								</svg>
								<span class="pickup-stamp-text"><b><?= esc_html( $copy['pickup']['set-stamp'] ) ?></b><?= esc_html( $copy['pickup']['set-stamp-2'] ) ?></span>
							</div>
							<span class="pickup-tag"><?= esc_html( $copy['pickup']['set-tag'] ) ?></span>
							<h3 class="pickup-heading"><?= esc_html( $copy['pickup']['set-title'] ) ?></h3>
							<p class="pickup-copy"><?= esc_html( $copy['pickup']['set-copy'] ) ?></p>
							<a href="<?= esc_url( '#contact' ) ?>" class="pickup-link"><?= esc_html( $copy['pickup']['link'] ) ?><span aria-hidden="true" class="link-arrow">→</span></a>
						</article>
						<article class="pickup-card pickup-card--recruit" data-reveal>
							<svg viewBox="0 0 120 90" aria-hidden="true" class="pickup-doodle">
								<circle cx="38" cy="30" r="13" fill="var(--color-ochre)" stroke="currentColor" stroke-width="2.4"></circle>
								<path d="M14 78 C 14 58, 24 48, 38 48 C 52 48, 62 58, 62 78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path>
								<circle cx="84" cy="34" r="10" fill="none" stroke="currentColor" stroke-width="2.2"></circle>
								<path d="M66 78 C 66 62, 74 54, 84 54 C 95 54, 103 62, 103 78" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path>
								<path d="M100 10 C 101 15, 103 17, 108 18 C 103 19, 101 21, 100 26 C 99 21, 97 19, 92 18 C 97 17, 99 15, 100 10 Z" fill="var(--color-coral)"></path>
							</svg>
							<span class="pickup-tag"><?= esc_html( $copy['pickup']['recruit-tag'] ) ?></span>
							<h3 class="pickup-heading"><?= esc_html( $copy['pickup']['recruit-title'] ) ?></h3>
							<p class="pickup-copy"><?= esc_html( $copy['pickup']['recruit-copy'] ) ?></p>
							<p class="pickup-note"><?= esc_html( $copy['pickup']['recruit-note'] ) ?></p>
							<a href="<?= esc_url( '#contact' ) ?>" class="pickup-link"><?= esc_html( $copy['pickup']['link'] ) ?><span aria-hidden="true" class="link-arrow">→</span></a>
						</article>
					</div>
				</div>
			</div>
		</section>

		<section id="process" class="process">
			<div class="section-wrap">
				<div class="section-label">
					<span class="label-en"><?= esc_html( $copy['process']['label-en'] ) ?></span>
					<span class="label-ja"><?= esc_html( $copy['process']['label-ja'] ) ?></span>
				</div>
				<h2 class="process-title" data-reveal><?= esc_html( $copy['process']['process-title'] ) ?></h2>
				<ol class="process-list process-list--six">
					<?php foreach ( $copy['process']['steps'] as $index => list( $number, $heading, $step_copy, $note ) ) : ?>
						<li class="process-step" data-reveal>
							<div class="process-marker">
								<span class="process-number"><?= esc_html( $number ) ?></span>
								<?php if ( $index < count( $copy['process']['steps'] ) - 1 ) : ?>
									<svg viewBox="0 0 120 40" aria-hidden="true" class="process-arrow">
										<path d="M4 26 C 30 10, 62 8, 104 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"></path>
										<path d="M94 11 L 106 20 L 93 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
									</svg>
								<?php endif; ?>
							</div>
							<h3 class="process-heading"><?= esc_html( $heading ) ?></h3>
							<p class="process-copy"><?= esc_html( $step_copy ) ?></p>
							<p class="process-note"><?= esc_html( $note ) ?></p>
						</li>
					<?php endforeach; ?>
				</ol>
			</div>
		</section>

		<section id="studio" class="studio">
			<div class="studio-band">
				<div class="studio-layout" data-reveal>
					<div class="band-intro">
						<div class="section-label">
							<span class="label-en"><?= esc_html( $copy['studio']['label-en'] ) ?></span>
							<span class="label-ja"><?= esc_html( $copy['studio']['label-ja'] ) ?></span>
						</div>
						<h2 class="studio-title"><?= esc_html( $copy['studio']['studio-title'] ) ?><br><?= esc_html( $copy['studio']['studio-title-2'] ) ?></h2>
						<figure class="studio-photo">
							<img src="<?= esc_url( $image_uri . 'studio-desk.jpg' ) ?>" alt="<?= esc_attr( $copy['studio']['studio-image-alt'] ) ?>" loading="lazy" class="studio-image">
							<span class="studio-tape"></span>
						</figure>
						<div class="studio-visit">
							<svg viewBox="0 0 48 48" aria-hidden="true" class="studio-mark">
								<path d="M10 30 C 10 19, 17 11, 25 11 C 33 11, 39 19, 38.5 30" fill="var(--color-ochre)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"></path>
								<path d="M4 31 C 15 29.5, 30 32, 44 30.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path>
								<path d="M12 38 C 20 37, 28 38.6, 36 37.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.55"></path>
							</svg>
							<p class="studio-visit-copy"><?= esc_html( $copy['studio']['studio-visit-copy'] ) ?></p>
						</div>
					</div>
					<div class="studio-info">
						<dl>
						<?php foreach ( $copy['studio']['rows'] as list( $term, $detail ) ) : ?>
							<div class="studio-row">
								<dt class="studio-term"><?= esc_html( $term ) ?></dt>
								<dd class="studio-detail"><?= esc_html( $detail ) ?></dd>
							</div>
						<?php endforeach; ?>
						</dl>
						<a href="<?= esc_url( $map_link ) ?>" target="_blank" rel="noreferrer" class="studio-map"><?= esc_html( $copy['studio']['studio-map'] ) ?><span aria-hidden="true" class="link-arrow">↗</span></a>
					</div>
				</div>
			</div>
		</section>

		<section id="contact" class="contact">
			<div class="contact-card" data-reveal>
				<div aria-hidden="true" class="contact-blob"></div>
				<div class="contact-layout">
					<div>
						<p class="contact-label"><?= esc_html( $copy['contact']['contact-label'] ) ?></p>
						<h2 class="contact-title"><?= esc_html( $copy['contact']['contact-title'] ) ?><br><span class="contact-marked"><?= esc_html( $copy['contact']['contact-marked'] ) ?><svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" class="contact-underline">
									<path d="M3 15 C 40 9, 85 18, 130 12 S 220 7, 262 13 C 276 15, 288 11, 297 9" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" pathLength="1"></path>
									<path d="M18 20 C 70 16, 150 21, 230 17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.6" pathLength="1"></path>
								</svg></span></h2>
						<p class="contact-copy"><?= esc_html( $copy['contact']['contact-copy'] ) ?></p>
					</div>
					<div class="contact-actions">
						<a href="<?= esc_url( $email_link ) ?>" class="contact-email"><?= esc_html( $copy['contact']['contact-email'] ) ?><span aria-hidden="true">→</span></a>
						<p class="contact-response"><?= esc_html( $copy['contact']['contact-response'] ) ?></p>
					</div>
				</div>
			</div>
		</section>
	</main>
	<footer class="footer">
		<div class="footer-wrap">
			<div class="footer-layout">
				<div>
					<a href="<?= esc_url( '#top' ) ?>" class="footer-logo"><svg viewBox="0 0 48 48" aria-hidden="true" class="footer-mark">
							<path d="M10 30 C 10 19, 17 11, 25 11 C 33 11, 39 19, 38.5 30" fill="var(--color-ochre)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"></path>
							<path d="M4 31 C 15 29.5, 30 32, 44 30.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path>
							<path d="M12 38 C 20 37, 28 38.6, 36 37.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.55"></path>
						</svg><span class="footer-name"><?= esc_html( $copy['footer']['footer-name'] ) ?></span></a>
					<address class="footer-address"><?= esc_html( $copy['footer']['footer-address'] ) ?></address>
				</div>
				<nav aria-label="<?= esc_attr( $copy['footer']['nav-aria-label'] ) ?>">
					<ul class="footer-menu" data-asu-menu>
						<?php foreach ( $copy['menu'] as $section_id => $label ) : ?>
							<li class="footer-menu-item">
								<a href="<?= esc_url( '#' . $section_id ) ?>" class="footer-menu-link"><?= esc_html( $label ) ?></a>
								<?php $menu_circle(); ?>
							</li>
						<?php endforeach; ?>
					</ul>
				</nav>
			</div>
		</div>
		<div class="footer-end">
			<div class="footer-end-layout">
				<p><?= esc_html( $copy['footer']['p'] ) ?></p>
				<?php if ( get_theme_mod( 'asu_show_notice', true ) ) : ?>
					<p><?= esc_html( $copy['footer_notice'] ) ?></p>
				<?php endif; ?>
			</div>
		</div>
	</footer>
</div>
<?php wp_footer(); ?>
</body>
</html>
