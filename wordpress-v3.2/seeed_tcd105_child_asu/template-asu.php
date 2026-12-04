<?php
/**
 * Template Name: アス トップページ
 * Template Post Type: page
 *
 * v3.2：写真を大きく使った、白・墨・コーラルのデザインです（カラーパレットD・オリジナル写真）。
 */
defined( 'ABSPATH' ) || exit;

// ページの文章はここで変更できます。
$copy = array(
	// メニュー（英語の見出し／日本語）
	'menu' => array(
		'about'   => array( 'About', 'わたしたち' ),
		'point'   => array( 'Point', '強み' ),
		'service' => array( 'Service', 'できること' ),
		'price'   => array( 'Price', '料金' ),
		'pickup'  => array( 'Pickup', 'おすすめ' ),
		'flow'    => array( 'Flow', '進め方' ),
		'company' => array( 'Company', '会社概要' ),
	),
	'header' => array(
		'name'     => 'アス',
		'caption'  => 'design office',
		'contact'  => 'Contact',
		'menu'     => 'メニュー',
		'close'    => 'とじる',
		'nav-aria' => 'メインナビゲーション',
	),
	'hero' => array(
		'eyebrow' => 'ASU DESIGN OFFICE ／ SAKAI, OSAKA',
		'title'   => 'あしたの景色を、',
		'title-2' => '手でつくる。',
		'sub'     => '堺のちいさなデザイン事務所　合同会社アス',
		'left-alt'  => '和紙に筆ペンで日の出のマークを描く手もと',
		'right-alt' => '夜明けの堺の町並みを走る路面電車',
		'scroll'  => 'Scroll',
	),
	'about' => array(
		'title' => 'About us',
		'lead'  => '伝えたいことを、ちゃんと「かたち」にする。',
		'p'     => 'パンフレットやウェブサイト、ロゴ、チラシ、看板、動画まで、デザインのことはまとめてお手伝いします。 「まだ何をつくるか決まっていない」というご相談も大歓迎です。',
		'p-2'   => 'まずはお店や会社に伺って、話を聞いて、手で触ってみる。 そこから、そのお店らしい「かたち」を探していきます。',
		'image-alt' => '堺の町家の並びと路面電車、うしろにのぼる朝日を描いたイラスト',
		'quote'  => '「大きな会社じゃないからこそ、ひとつひとつの仕事に、ちゃんと時間をかけられる。」',
		'credit' => '代表　藤島 大地',
	),
	'point' => array(
		'title' => 'Point',
		'lead'  => 'アスが選ばれる3つの理由をご紹介します。',
		'badge' => 'POINT',
		// 番号／見出し1行目／見出し2行目／本文／画像／画像の説明
		'items' => array(
			array( '1', 'その会社だけの、', 'オリジナルデザイン', 'お店や会社ごとの個性や強みをていねいに汲み取り、「何を、どう伝えるか」から考えます。 テンプレートに当てはめるだけでは、その会社ならではの魅力は伝わりません。 デザイナーが直接お話をうかがい、伝えるべきことを整理してから、ぴったりの表現を探します。', 'point1.jpg', '刃物工房で職人さんの話を聞きながら、スケッチブックにメモをとる手もと' ),
			array( '2', 'ご予算にあわせて、', '質の高いものを', 'ご予算やご希望をうかがって、仕上がりと費用のバランスがいちばん良いつくり方をご提案します。 たとえばウェブサイトなら、ノーコードツールで費用をおさえながら、見た目の仕上がりとスピードを両立。 ほかの制作物も、プランや仕様を柔軟に組み立てます。', 'point2.jpg', 'ルーペで印刷の色を確かめる手もと' ),
			array( '3', 'つくって終わりにしない、', '使い方までサポート', 'ウェブサイトやパンフレットは、できあがってからが本当のスタート。 その先の使い方まで考えて、長くおつきあいします。 SNS広告で届けたい人にきちんと届けて、売上につながることも。 納品後の運用や、ちょっとした相談も気軽にどうぞ。', 'point3.jpg', '新しいショップカードやカップ、看板がそろったコーヒースタンドのカウンター' ),
		),
	),
	'service' => array(
		'title' => 'Service',
		'lead'  => '企画から制作まで、まるごとお任せください。',
		'more'  => 'くわしく見る',
		'close' => 'とじる',
		'contact' => 'この内容で相談する',
		// アイコン／名前／ひとこと／タグ／くわしい説明
		'items' => array(
			array( 'logo', 'ロゴマーク', '会社やお店の「顔」になるマーク。想いや背景をじっくり聞いて、長く愛されるかたちに。', array( 'ロゴ', 'シンボルマーク', 'ブランドガイド' ), 'ロゴマークは、会社の理念や想いを一瞬で伝える、いちばん大切な「顔」です。 見た目を整えるだけでなく、事業の背景やお客さま像、これからの展望までじっくりうかがって、その会社らしさをぎゅっと詰めこみます。 名刺やウェブサイト、ノベルティなど、どこに使ってもぶれないように、使い方のルールまでまとめてお渡しします。 新しいブランドの立ち上げはもちろん、今あるロゴの見直しやリブランディングもご相談ください。' ),
			array( 'card', '名刺', 'いちばん手渡しされる、小さな広告。書体や色、紙の手ざわりまで考えます。', array( '名刺', 'ショップカード', 'スタンプカード' ), '名刺やショップカードは、はじめて会った人の手もとに残る、小さな自己紹介です。 会社やお店の雰囲気が伝わる書体や色、紙の手ざわりまで考えて、思わず取っておきたくなる一枚をつくります。 ロゴといっしょにつくると、ほかの制作物とも統一感を出せます。' ),
			array( 'leaflet', 'リーフレット', '商品やサービスの魅力を、一枚にぎゅっと。自然に読み進められる紙面に。', array( 'チラシ', '商品案内', 'イベント告知' ), 'リーフレットは、商品やサービスの魅力をコンパクトにまとめて、必要な情報をわかりやすく届けるための道具です。 「誰に、何を伝えて、どう動いてほしいのか」を整理してから、写真や文章、図をうまく組み合わせて、自然に読み進められる紙面を考えます。 情報が多いときも、優先順位をはっきりさせて、伝えたいことが埋もれないように。 目的に合わせて、折り方やサイズからご提案します。' ),
			array( 'brochure', 'パンフレット', '会社案内や商品カタログを、ページをめくる流れまで考えて。', array( '会社案内', '採用案内', 'カタログ' ), 'パンフレットは、会社やサービスの魅力を順序立てて伝えて、理解や信頼につなげるための大切な道具です。 会社案内や事業紹介、採用案内、商品カタログなど、目的に合わせて情報を整理し、ページをめくる流れまで考えて組み立てます。 「最初に何を伝えて、最後に何を残すか」というストーリーを大切に。 数ページの小冊子から、情報量の多い冊子まで、長く使える一冊をつくります。' ),
			array( 'sign', '看板', 'お店の顔になる看板から、案内サインまで。まちの景色になじむものを。', array( '店舗看板', '壁面サイン', '案内板' ), '看板は、まちの中で人の目にふれて、一瞬で情報を伝える大切な広告です。 置く場所や見る人との距離、まわりの景色まで考えて、短い時間でも読み取れる文字の大きさや色、レイアウトを設計します。 ただ目立たせるだけでなく、お店のイメージをこわさず、記憶に残るデザインに。 店舗看板、壁面サイン、案内板、スタンド看板、屋外広告など、場所や用途に合わせてご提案します。' ),
			array( 'exhibition', '展示会ツール', 'パネルやバナー、配布物までそろえて、「立ち止まりたくなる」ブースに。', array( 'パネル', 'バナー', 'タペストリー', '配布資料' ), '展示会やイベントでは、限られた時間の中で来場者の興味を引き、商品やサービスの魅力をわかりやすく伝えることが大切です。 ブース全体の印象を考えながら、パネル、ポスター、タペストリー、バナー、配布資料に統一感をもたせて、離れた場所からでも伝わるデザインに。 「立ち止まる」「興味をもつ」「話を聞く」へつながる見せ方を考えます。 ツール単体から、ブース全体のビジュアルまで対応します。' ),
			array( 'novelty', 'ノベルティ', 'ふだん使いの中で、会社を思い出してもらえるように。', array( 'バッグ', '文具', 'ステッカー', 'ウェア' ), 'ノベルティは、会社やブランドを身近に感じてもらい、長く覚えていてもらうためのコミュニケーションの道具です。 ロゴを入れるだけでなく、渡す相手や使う場面、もののかたちまで考えて、思わず使いたくなるデザインに。 ふだんの暮らしの中で、自然にブランドとの接点が生まれることを大切にしています。 バッグや文具、ステッカー、ウェア、雑貨など、印刷方法やサイズに合わせてつくります。' ),
			array( 'web', 'ホームページ', '更新しやすく、ちゃんと伝わるサイトを。写真や文章づくりもいっしょに。', array( 'コーポレートサイト', 'お店のサイト', 'LP' ), 'ホームページは、会社やサービスを知りたい人が、最初に訪れる大切な「窓口」です。 見た目のきれいさだけでなく、誰に何を伝えるサイトなのかを整理して、ほしい情報に迷わずたどりつける構成とデザインを考えます。 パソコンでもスマートフォンでも見やすく、ブランドらしさと使いやすさを両立。 更新しやすく、長く使えるサイトをつくります。' ),
			array( 'photo', '写真撮影', 'その会社ならではの空気感が伝わる写真を。使う場所を決めてから撮ります。', array( '人物', '店舗', '商品', 'オフィス' ), '写真は、商品やお店、会社の雰囲気を、言葉以上にまっすぐ伝えてくれます。 ウェブサイトやパンフレット、SNSなど、どこで使うのかを先に確認して、必要な構図やイメージを整理してから撮影します。 きれいな写真を撮るだけでなく、その会社ならではの魅力や空気感が自然に伝わるように。 デザインとそろえた撮影にも対応します。' ),
			array( 'movie', '動画', '映像と音とことばで、想いを短い時間でしっかりと。企画から編集まで。', array( '会社紹介', '採用', 'SNS', 'イベント' ), '動画は、映像と音とことばを組み合わせて、商品やサービスの魅力、会社の想いを短い時間で印象的に伝えられるメディアです。 まず「誰に、何を伝えて、どう動いてほしいのか」を整理して、企画・構成から撮影、編集まで一貫して制作します。 派手な演出だけをめざすのではなく、ブランドの雰囲気に合った、見やすくわかりやすい映像に。 会社紹介、商品紹介、採用、SNS、イベント、ウェブサイト用など、幅広く対応します。' ),
		),
	),
	'price' => array(
		'title' => 'Price',
		'lead'  => '下のお値段は参考価格です。',
		'lead-2' => '内容や仕様によって変わるので、お話をうかがってから、正式なお見積もりをお出しします。',
		'from'  => '~',
		'yen'   => '円',
		// 名前／金額／ひとこと／ふくまれるもの
		'items' => array(
			array( '名刺', '3,000', '構成から考える、オリジナルデザイン（1案）', array( '印刷・送料こみ', '一般的な名刺サイズ・100枚', 'マットコート紙 220kg' ) ),
			array( 'パンフレット', '10,000', '構成から考える、オリジナルデザイン（1案）', array( '印刷・送料こみ', 'A3二つ折り・300部', 'マットコート紙 135kg' ) ),
			array( 'ホームページ', '50,000', '縦に長い1ページのサイト（ノーコードツールでつくる場合）', array( 'オリジナルデザイン（1案）', 'SSL対応・スマートフォン対応', 'お問い合わせフォームつき' ) ),
		),
		'note' => '※ ここにない制作物も、お気軽にご相談ください。',
	),
	'pickup' => array(
		'title' => 'Pickup',
		'lead'  => 'おすすめのサービスをご紹介します。',
		// 見出し／画像／画像の説明／ラベル／本文／注記
		'items' => array(
			array( '2点以上で10%OFF', 'pickup-set.jpg', '名刺やリーフレット、冊子、シールをデザインをそろえて箱に詰めたセット', 'セット割', '2つ以上の制作物を同時にご注文いただくと、デザイン費が10％オフになります。 ホームページ＋パンフレットのように、まとめてつくると、費用をおさえながら見た目やことばもそろえられます。', '' ),
			array( '採用活動まるごとサポート', 'pickup-recruit.jpg', 'バナーと採用パンフレットをそろえた説明会のブース', '採用まるごとプラン', '「人が集まらない」という悩みに。 パンフレットやホームページ、SNS、説明会の会場装飾まで、採用で使うものをまとめてつくります。 すべてのツールでデザインとことばがそろうので、会社の魅力がまっすぐ伝わります。', '※ セット割の対象です' ),
		),
	),
	'flow' => array(
		'title' => 'Flow',
		'lead'  => 'ご相談から、できあがるまでの流れです。',
		// 番号／見出し／本文
		'steps' => array(
			array( '01', 'お問い合わせ', 'メールかお電話で、気軽に声をかけてください。 全国どこからのご相談でも大丈夫です。相談は無料です。' ),
			array( '02', '無料お見積もり', 'ご要望やご予算をうかがって、ぴったりのプランをご提案します。 お見積もりは、1〜3営業日でお送りします。' ),
			array( '03', 'ご契約', 'お見積もりの内容に納得いただけたら、ご契約です。 はじめてのお取引のときだけ、前金でのお支払いをお願いしています。' ),
			array( '04', '打ち合わせ', 'いまの状況や困りごと、目的を、デザイナーが直接ていねいにうかがいます。 近くの方なら、お店や会社まで伺います。' ),
			array( '05', 'デザイン・制作', 'うかがった内容をもとに、方向性や構成、スケジュールを組み立てます。 確認していただいてから、デザインから仕上げまで一貫して進めます。' ),
			array( '06', '納品・公開', 'できあがったものを最後に確認していただき、問題がなければ納品・公開です。 届け先やタイミングにも合わせます。' ),
		),
	),
	'company' => array(
		'title' => 'Company',
		'lead'  => '会社概要',
		'image-alt' => '窓から町の屋根が見える、事務所の打ち合わせ席',
		// 項目名／内容
		'rows' => array(
			array( '会社名', '合同会社アス' ),
			array( '代表者名', '藤島 大地' ),
			array( '所在地', "〒590-0950\n大阪府堺市堺区甲斐町西三丁4番4-401A号" ),
			array( '営業時間', '10:00〜18:00' ),
			array( '定休日', '土曜日・日曜日・祝日' ),
			array( '事業内容', "デザイン制作・ホームページ制作・広告まわりのお手伝い全般\n（ロゴ、印刷物、看板、展示会ツール、ノベルティ、写真・動画撮影など）" ),
			array( '対応エリア', '堺市・大阪府内を中心に、全国どこでも（オンライン打ち合わせ可）' ),
		),
		'map' => '地図をひらく',
	),
	'contact' => array(
		'title' => 'Contact',
		'lead'  => 'お問い合わせ',
		'copy'  => '「まだ何も決まっていない」段階のご相談も、よろこんで。 内容をうかがって、できること・かかる期間・おおよその費用をお伝えします。',
		'button' => 'メールで相談する',
		'response' => 'ふつう2営業日以内にお返事します。',
		'tagline' => 'あなたの「伝えたい」を、まるごとデザインします。',
	),
	'footer' => array(
		'name'     => '合同会社アス',
		'address'  => '〒590-0950 大阪府堺市堺区甲斐町西三丁4番4-401A号',
		'nav-aria' => 'フッターナビゲーション',
		'copy'     => '© 2026 ASU LLC.',
		'top'      => 'ページの先頭へ',
	),
	'footer_notice' => '※ 本ページはデザイン候補です。文章・写真・料金・連絡先は仮のものです。写真はイメージです。',
);

$image_uri  = get_stylesheet_directory_uri() . '/asu/img/';
$email      = sanitize_email( get_theme_mod( 'asu_email', 'info@example.jp' ) );
$email_link = $email ? 'mailto:' . $email . '?subject=' . rawurlencode( 'ご相談（合同会社アス）' ) : '';
$map_link   = get_theme_mod( 'asu_map', seeed_child_asu_default_map() );

// ロゴのマーク（日の出）。色は CSS の currentColor で変わります。
$logo_mark = static function ( $class ) {
	?>
	<svg viewBox="0 0 48 48" aria-hidden="true" class="<?= esc_attr( $class ) ?>">
		<path d="M10 30 C 10 19, 17 11, 25 11 C 33 11, 39 19, 38.5 30" fill="currentColor" opacity=".9"></path>
		<path d="M4 31 C 15 29.5, 30 32, 44 30.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path>
		<path d="M12 38 C 20 37, 28 38.6, 36 37.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"></path>
	</svg>
	<?php
};

// サービスの線のアイコン（金色の細い線）。
$service_icon = static function ( $name ) {
	$paths = array(
		'logo'       => '<circle cx="12" cy="13" r="6"/><path d="M19 25l6-11 6 11z"/><rect x="6" y="22" width="9" height="9" rx="1"/><path d="M22 6c3 0 5 2 5 5"/>',
		'card'       => '<rect x="4" y="9" width="28" height="18" rx="2"/><circle cx="12" cy="17" r="3"/><path d="M8 23c1-2.5 2.5-3.5 4-3.5s3 1 4 3.5M20 15h8M20 19h8M20 23h5"/>',
		'leaflet'    => '<path d="M5 8l9 3 8-3 9 3v18l-9-3-8 3-9-3z"/><path d="M14 11v18M22 8v18"/>',
		'brochure'   => '<path d="M18 9c-4-3-9-3-13-2v20c4-1 9-1 13 2 4-3 9-3 13-2V7c-4-1-9-1-13 2z"/><path d="M18 9v20M8 12h6M8 16h6M22 12h6M22 16h6"/>',
		'sign'       => '<path d="M18 4v4"/><rect x="6" y="8" width="24" height="14" rx="1.5"/><path d="M11 13h14M11 17h9M12 22v10M24 22v10"/>',
		'exhibition' => '<path d="M8 32V5"/><path d="M8 6h16l-3 5 3 5H8"/><path d="M26 32h-18"/>',
		'novelty'    => '<rect x="6" y="14" width="24" height="18" rx="1.5"/><path d="M4 9h28v5H4zM18 9v23M18 9c-2-5-8-6-8-2s6 2 8 2c2 0 8 2 8-2s-6-3-8 2"/>',
		'web'        => '<rect x="4" y="7" width="28" height="19" rx="2"/><path d="M4 12h28M13 31h10M18 26v5M8 16h9v6H8zM20 16h8M20 20h6"/>',
		'photo'      => '<path d="M4 12h6l2-4h10l2 4h8v17H4z"/><circle cx="18" cy="20" r="5.5"/><path d="M28 6v4M26 8h4"/>',
		'movie'      => '<rect x="4" y="7" width="28" height="22" rx="2"/><path d="M15 13v10l8-5z"/>',
	);
	echo '<svg viewBox="0 0 36 36" aria-hidden="true" class="service-icon" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' . $paths[ $name ] . '</svg>'; // phpcs:ignore WordPress.Security.EscapeOutput -- 固定のSVGです。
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

	<header class="header" data-asu-header>
		<div class="header-bar">
			<a href="<?= esc_url( '#top' ) ?>" class="header-logo">
				<?php $logo_mark( 'header-mark' ); ?>
				<span class="header-name"><?= esc_html( $copy['header']['name'] ) ?></span>
				<span class="header-caption"><?= esc_html( $copy['header']['caption'] ) ?></span>
			</a>
			<nav class="header-nav" id="asu-nav" aria-label="<?= esc_attr( $copy['header']['nav-aria'] ) ?>" data-asu-nav>
				<ul class="header-menu">
					<?php foreach ( $copy['menu'] as $id => list( $en, $ja ) ) : ?>
						<li><a href="<?= esc_url( '#' . $id ) ?>" class="header-link"><span class="header-link-en"><?= esc_html( $en ) ?></span><span class="header-link-ja"><?= esc_html( $ja ) ?></span></a></li>
					<?php endforeach; ?>
				</ul>
				<a href="<?= esc_url( '#contact' ) ?>" class="header-contact"><?= esc_html( $copy['header']['contact'] ) ?></a>
			</nav>
			<button type="button" class="header-toggle" aria-controls="asu-nav" aria-expanded="false" data-asu-toggle>
				<span class="header-toggle-lines" aria-hidden="true"><span></span><span></span><span></span></span>
				<span class="header-toggle-label" data-open="<?= esc_attr( $copy['header']['menu'] ) ?>" data-close="<?= esc_attr( $copy['header']['close'] ) ?>"><?= esc_html( $copy['header']['menu'] ) ?></span>
			</button>
		</div>
	</header>

	<main>
		<section id="top" class="hero">
			<div class="hero-images" aria-hidden="true">
				<div class="hero-image hero-image--left"><img src="<?= esc_url( $image_uri . 'hero-left.jpg' ) ?>" alt=""></div>
				<div class="hero-image hero-image--right"><img src="<?= esc_url( $image_uri . 'hero-right.jpg' ) ?>" alt=""></div>
				<div class="hero-shade"></div>
			</div>
			<div class="hero-copy">
				<p class="hero-eyebrow"><?= esc_html( $copy['hero']['eyebrow'] ) ?></p>
				<h1 class="hero-title"><span><?= esc_html( $copy['hero']['title'] ) ?></span><span><?= esc_html( $copy['hero']['title-2'] ) ?></span></h1>
				<p class="hero-sub"><?= esc_html( $copy['hero']['sub'] ) ?></p>
			</div>
			<a href="<?= esc_url( '#about' ) ?>" class="hero-scroll"><span><?= esc_html( $copy['hero']['scroll'] ) ?></span></a>
		</section>

		<section id="about" class="section about">
			<div class="container container--narrow">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['about']['title'] ) ?></h2>
				<p class="about-lead" data-reveal><?= esc_html( $copy['about']['lead'] ) ?></p>
				<div class="about-copy" data-reveal>
					<p><?= esc_html( $copy['about']['p'] ) ?></p>
					<p><?= esc_html( $copy['about']['p-2'] ) ?></p>
				</div>
				<figure class="about-figure" data-reveal>
					<img src="<?= esc_url( $image_uri . 'about.jpg' ) ?>" alt="<?= esc_attr( $copy['about']['image-alt'] ) ?>" loading="lazy" width="900" height="675">
				</figure>
				<blockquote class="about-quote" data-reveal>
					<p><?= esc_html( $copy['about']['quote'] ) ?></p>
					<cite><?= esc_html( $copy['about']['credit'] ) ?></cite>
				</blockquote>
			</div>
		</section>

		<section id="point" class="section point">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['point']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['point']['lead'] ) ?></p>
			</div>
			<div class="point-list">
				<?php foreach ( $copy['point']['items'] as $index => list( $number, $heading, $heading_2, $text, $image, $alt ) ) : ?>
					<?php $is_wide = ( 1 === $index ); ?>
					<article class="point-item<?= $is_wide ? ' point-item--wide' : '' ?>">
						<?php if ( $is_wide ) : ?>
							<img class="point-bg" src="<?= esc_url( $image_uri . $image ) ?>" alt="<?= esc_attr( $alt ) ?>" loading="lazy">
						<?php endif; ?>
						<div class="container point-inner">
							<div class="point-text" data-reveal>
								<p class="point-badge"><span><?= esc_html( $copy['point']['badge'] ) ?></span><b><?= esc_html( $number ) ?></b></p>
								<h3 class="point-heading"><?= esc_html( $heading ) ?><br><?= esc_html( $heading_2 ) ?></h3>
								<p class="point-copy"><?= esc_html( $text ) ?></p>
							</div>
							<?php if ( ! $is_wide ) : ?>
								<figure class="point-photo" data-reveal>
									<img src="<?= esc_url( $image_uri . $image ) ?>" alt="<?= esc_attr( $alt ) ?>" loading="lazy" width="800" height="800">
								</figure>
							<?php endif; ?>
						</div>
					</article>
				<?php endforeach; ?>
			</div>
		</section>

		<section id="service" class="section service">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['service']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['service']['lead'] ) ?></p>
				<ul class="service-grid" data-reveal>
					<?php foreach ( $copy['service']['items'] as $index => list( $icon, $name ) ) : ?>
						<li>
							<button type="button" class="service-cell" data-asu-open="asu-service-<?= esc_attr( $index ) ?>">
								<?php $service_icon( $icon ); ?>
								<span class="service-name"><?= esc_html( $name ) ?></span>
								<span class="service-more"><?= esc_html( $copy['service']['more'] ) ?></span>
							</button>
						</li>
					<?php endforeach; ?>
				</ul>
			</div>
			<?php foreach ( $copy['service']['items'] as $index => list( $icon, $name, $summary, $tags, $detail ) ) : ?>
				<dialog class="service-dialog" id="asu-service-<?= esc_attr( $index ) ?>" aria-labelledby="asu-service-title-<?= esc_attr( $index ) ?>">
					<div class="service-dialog-inner">
						<div class="service-dialog-head">
							<?php $service_icon( $icon ); ?>
							<h3 id="asu-service-title-<?= esc_attr( $index ) ?>" class="service-dialog-title"><?= esc_html( $name ) ?></h3>
						</div>
						<p class="service-dialog-summary"><?= esc_html( $summary ) ?></p>
						<p class="service-dialog-copy"><?= esc_html( $detail ) ?></p>
						<ul class="service-tags">
							<?php foreach ( $tags as $tag ) : ?>
								<li><?= esc_html( $tag ) ?></li>
							<?php endforeach; ?>
						</ul>
						<div class="service-dialog-actions">
							<a href="<?= esc_url( '#contact' ) ?>" class="button button--accent" data-asu-close><?= esc_html( $copy['service']['contact'] ) ?></a>
							<button type="button" class="button button--line" data-asu-close><?= esc_html( $copy['service']['close'] ) ?></button>
						</div>
					</div>
				</dialog>
			<?php endforeach; ?>
		</section>

		<section id="price" class="section price">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['price']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['price']['lead'] ) ?><br><?= esc_html( $copy['price']['lead-2'] ) ?></p>
				<ul class="price-table" data-reveal>
					<?php foreach ( $copy['price']['items'] as list( $name, $amount, $summary, $includes ) ) : ?>
						<li class="price-cell">
							<h3 class="price-name"><?= esc_html( $name ) ?></h3>
							<p class="price-amount"><span class="price-number"><?= esc_html( $amount ) ?><?= esc_html( $copy['price']['from'] ) ?></span><span class="price-yen"><?= esc_html( $copy['price']['yen'] ) ?></span></p>
							<p class="price-summary"><?= esc_html( $summary ) ?></p>
							<ul class="price-includes">
								<?php foreach ( $includes as $include ) : ?>
									<li><?= esc_html( $include ) ?></li>
								<?php endforeach; ?>
							</ul>
						</li>
					<?php endforeach; ?>
				</ul>
				<p class="price-note"><?= esc_html( $copy['price']['note'] ) ?></p>
			</div>
		</section>

		<section id="pickup" class="section pickup">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['pickup']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['pickup']['lead'] ) ?></p>
				<div class="pickup-grid" data-reveal>
					<?php foreach ( $copy['pickup']['items'] as list( $heading, $image, $alt, $label, $text, $note ) ) : ?>
						<article class="pickup-card">
							<h3 class="pickup-heading"><?= esc_html( $heading ) ?></h3>
							<img class="pickup-image" src="<?= esc_url( $image_uri . $image ) ?>" alt="<?= esc_attr( $alt ) ?>" loading="lazy" width="960" height="600">
							<div class="pickup-body">
								<p class="pickup-label"><?= esc_html( $label ) ?></p>
								<p class="pickup-copy"><?= esc_html( $text ) ?></p>
								<?php if ( $note ) : ?>
									<p class="pickup-note"><?= esc_html( $note ) ?></p>
								<?php endif; ?>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<section id="flow" class="section flow">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['flow']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['flow']['lead'] ) ?></p>
				<ol class="flow-list">
					<?php foreach ( $copy['flow']['steps'] as list( $number, $heading, $text ) ) : ?>
						<li class="flow-step" data-reveal>
							<p class="flow-number"><span>STEP</span><b><?= esc_html( $number ) ?></b></p>
							<div class="flow-body">
								<h3 class="flow-heading"><?= esc_html( $heading ) ?></h3>
								<p class="flow-copy"><?= esc_html( $text ) ?></p>
							</div>
						</li>
					<?php endforeach; ?>
				</ol>
			</div>
		</section>

		<section id="company" class="section company">
			<div class="container">
				<h2 class="section-title" data-reveal><?= esc_html( $copy['company']['title'] ) ?></h2>
				<p class="section-lead" data-reveal><?= esc_html( $copy['company']['lead'] ) ?></p>
				<div class="company-layout" data-reveal>
					<figure class="company-photo">
						<img src="<?= esc_url( $image_uri . 'company.jpg' ) ?>" alt="<?= esc_attr( $copy['company']['image-alt'] ) ?>" loading="lazy">
					</figure>
					<div>
						<dl class="company-table">
							<?php foreach ( $copy['company']['rows'] as list( $term, $detail ) ) : ?>
								<div class="company-row">
									<dt><?= esc_html( $term ) ?></dt>
									<dd><?= esc_html( $detail ) ?></dd>
								</div>
							<?php endforeach; ?>
						</dl>
						<a href="<?= esc_url( $map_link ) ?>" target="_blank" rel="noreferrer" class="button button--line company-map"><?= esc_html( $copy['company']['map'] ) ?> <span aria-hidden="true">↗</span></a>
					</div>
				</div>
			</div>
		</section>

		<section id="contact" class="contact">
			<div class="contact-bg" aria-hidden="true"><img src="<?= esc_url( $image_uri . 'contact-bg.jpg' ) ?>" alt="" loading="lazy"></div>
			<div class="container">
				<div class="contact-box" data-reveal>
					<span class="contact-icon" aria-hidden="true">
						<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="26" height="18" rx="2"/><path d="M6 11l12 9 12-9"/></svg>
					</span>
					<div class="contact-text">
						<h2 class="contact-title"><?= esc_html( $copy['contact']['title'] ) ?><span><?= esc_html( $copy['contact']['lead'] ) ?></span></h2>
						<p class="contact-copy"><?= esc_html( $copy['contact']['copy'] ) ?></p>
					</div>
					<div class="contact-actions">
						<a href="<?= esc_url( $email_link ) ?>" class="button button--accent button--large"><?= esc_html( $copy['contact']['button'] ) ?> <span aria-hidden="true">→</span></a>
						<p class="contact-response"><?= esc_html( $copy['contact']['response'] ) ?></p>
					</div>
				</div>
			</div>
		</section>
		<p class="tagline"><?= esc_html( $copy['contact']['tagline'] ) ?></p>
	</main>

	<footer class="footer">
		<div class="footer-brand">
			<a href="<?= esc_url( '#top' ) ?>" class="footer-logo"><?php $logo_mark( 'footer-mark' ); ?><span><?= esc_html( $copy['footer']['name'] ) ?></span></a>
			<address class="footer-address"><?= esc_html( $copy['footer']['address'] ) ?></address>
		</div>
		<nav class="footer-nav" aria-label="<?= esc_attr( $copy['footer']['nav-aria'] ) ?>">
			<ul>
				<?php foreach ( $copy['menu'] as $id => list( $en, $ja ) ) : ?>
					<li><a href="<?= esc_url( '#' . $id ) ?>"><?= esc_html( $ja ) ?></a></li>
				<?php endforeach; ?>
				<li><a href="<?= esc_url( '#contact' ) ?>"><?= esc_html( $copy['contact']['lead'] ) ?></a></li>
			</ul>
		</nav>
		<div class="footer-end">
			<p><?= esc_html( $copy['footer']['copy'] ) ?></p>
			<?php if ( get_theme_mod( 'asu_show_notice', true ) ) : ?>
				<p><?= esc_html( $copy['footer_notice'] ) ?></p>
			<?php endif; ?>
		</div>
	</footer>

	<a href="<?= esc_url( '#top' ) ?>" class="page-top" aria-label="<?= esc_attr( $copy['footer']['top'] ) ?>" data-asu-pagetop>
		<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l6-6 6 6"/></svg>
	</a>
</div>
<?php wp_footer(); ?>
</body>
</html>
