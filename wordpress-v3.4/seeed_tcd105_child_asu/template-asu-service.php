<?php
/**
 * サービスのページです。
 * - /service/        … サービスの一覧
 * - /service/logo/   … ひとつずつのくわしいページ（logo の部分は inc/asu-content.php のキー）
 * WordPress で固定ページを作らなくても、このテーマだけで表示されます。
 */
defined( 'ABSPATH' ) || exit;

$asu_is_top = false;
require __DIR__ . '/parts/setup.php';

$services = $copy['service']['items'];
$slugs    = array_keys( $services );
$slug     = seeed_child_asu_current_service();
$is_index = ! isset( $services[ $slug ] );
$item     = $is_index ? null : $services[ $slug ];

// 前と次のサービス（最後の次は最初に戻ります）。
if ( ! $is_index ) {
	$position  = array_search( $slug, $slugs, true );
	$prev_slug = $slugs[ ( $position - 1 + count( $slugs ) ) % count( $slugs ) ];
	$next_slug = $slugs[ ( $position + 1 ) % count( $slugs ) ];
}

// くわしい説明を、2文ずつの段落に分けます。
$paragraphs = array();
if ( ! $is_index ) {
	$sentences = array_values( array_filter( array_map( 'trim', preg_split( '/(?<=。)\s*/u', $item['detail'] ) ) ) );
	foreach ( array_chunk( $sentences, 2 ) as $chunk ) {
		$paragraphs[] = implode( '', $chunk );
	}
}

require __DIR__ . '/parts/header.php';
?>

	<main>
		<section id="top" class="page-hero">
			<div class="page-hero-bg" aria-hidden="true"><img src="<?= esc_url( $image_uri . ( $is_index ? 'hero-left.jpg' : $item['image'] ) ) ?>" alt=""></div>
			<div class="container page-hero-inner">
				<p class="page-hero-en"><?= esc_html( $is_index ? $copy['service']['title'] : $item['en'] ) ?></p>
				<h1 class="page-hero-title"><?= esc_html( $is_index ? $copy['service']['list-title'] : $item['name'] ) ?></h1>
			</div>
		</section>

		<nav class="breadcrumb" aria-label="パンくずリスト">
			<ol class="container">
				<li><a href="<?= esc_url( home_url( '/' ) ) ?>"><?= esc_html( $copy['service']['breadcrumb-home'] ) ?></a></li>
				<?php if ( $is_index ) : ?>
					<li aria-current="page"><?= esc_html( $copy['service']['title'] ) ?></li>
				<?php else : ?>
					<li><a href="<?= esc_url( seeed_child_asu_service_url() ) ?>"><?= esc_html( $copy['service']['title'] ) ?></a></li>
					<li aria-current="page"><?= esc_html( $item['name'] ) ?></li>
				<?php endif; ?>
			</ol>
		</nav>

		<?php if ( $is_index ) : ?>

			<section class="section service-index">
				<div class="container">
					<p class="section-lead service-index-lead" data-reveal><?= esc_html( $copy['service']['list-lead'] ) ?></p>
					<ul class="service-cards">
						<?php foreach ( $services as $card_slug => $card ) : ?>
							<li data-reveal>
								<a href="<?= esc_url( seeed_child_asu_service_url( $card_slug ) ) ?>" class="service-card">
									<span class="service-photo"><img src="<?= esc_url( $image_uri . $card['image'] ) ?>" alt="" loading="lazy" width="640" height="640"></span>
									<span class="service-card-body">
										<span class="service-card-en"><?= esc_html( $card['en'] ) ?></span>
										<span class="service-card-name"><?= esc_html( $card['name'] ) ?></span>
										<span class="service-card-summary"><?= esc_html( $card['summary'] ) ?></span>
										<span class="service-card-more"><?= esc_html( $copy['service']['more'] ) ?> <span aria-hidden="true">→</span></span>
									</span>
								</a>
							</li>
						<?php endforeach; ?>
					</ul>
				</div>
			</section>

		<?php else : ?>

			<section class="section service-detail">
				<div class="container service-detail-layout">
					<figure class="service-detail-photo" data-reveal>
						<img src="<?= esc_url( $image_uri . $item['image'] ) ?>" alt="" width="640" height="640">
					</figure>
					<div class="service-detail-text" data-reveal>
						<p class="service-detail-summary"><?= esc_html( $item['summary'] ) ?></p>
						<?php foreach ( $paragraphs as $paragraph ) : ?>
							<p class="service-detail-copy"><?= esc_html( $paragraph ) ?></p>
						<?php endforeach; ?>
						<ul class="service-tags">
							<?php foreach ( $item['tags'] as $tag ) : ?>
								<li><?= esc_html( $tag ) ?></li>
							<?php endforeach; ?>
						</ul>
					</div>
				</div>

				<div class="container service-detail-boxes">
					<div class="service-box" data-reveal>
						<h2 class="service-box-title"><?= esc_html( $copy['service']['points-title'] ) ?></h2>
						<ul class="service-points">
							<?php foreach ( $item['points'] as $point ) : ?>
								<li><?= esc_html( $point ) ?></li>
							<?php endforeach; ?>
						</ul>
					</div>
					<?php if ( isset( $item['price'] ) && isset( $copy['price']['items'][ $item['price'] ] ) ) : ?>
						<?php list( $price_name, $price_amount, $price_summary ) = $copy['price']['items'][ $item['price'] ]; ?>
						<div class="service-box service-box--price" data-reveal>
							<h2 class="service-box-title"><?= esc_html( $copy['service']['price-title'] ) ?></h2>
							<p class="price-amount"><span class="price-number"><?= esc_html( $price_amount . $copy['price']['from'] ) ?></span><span class="price-yen"><?= esc_html( $copy['price']['yen'] ) ?></span></p>
							<p class="service-box-note"><?= esc_html( $price_name . '／' . $price_summary ) ?></p>
							<a href="<?= esc_url( seeed_child_asu_home_url( 'price' ) ) ?>" class="service-box-link"><?= esc_html( $copy['service']['price-link'] ) ?> <span aria-hidden="true">→</span></a>
						</div>
					<?php endif; ?>
				</div>

				<div class="container service-detail-actions" data-reveal>
					<a href="<?= esc_url( $email_link ) ?>" class="button button--accent button--large"><?= esc_html( $copy['service']['contact'] ) ?> <span aria-hidden="true">→</span></a>
				</div>

				<nav class="container service-pager" aria-label="<?= esc_attr( $copy['service']['others'] ) ?>">
					<a href="<?= esc_url( seeed_child_asu_service_url( $prev_slug ) ) ?>" class="service-pager-link service-pager-link--prev"><span class="service-pager-label">← <?= esc_html( $copy['service']['prev'] ) ?></span><span class="service-pager-name"><?= esc_html( $services[ $prev_slug ]['name'] ) ?></span></a>
					<a href="<?= esc_url( seeed_child_asu_service_url() ) ?>" class="service-pager-index"><?= esc_html( $copy['service']['back'] ) ?></a>
					<a href="<?= esc_url( seeed_child_asu_service_url( $next_slug ) ) ?>" class="service-pager-link service-pager-link--next"><span class="service-pager-label"><?= esc_html( $copy['service']['next'] ) ?> →</span><span class="service-pager-name"><?= esc_html( $services[ $next_slug ]['name'] ) ?></span></a>
				</nav>
			</section>

			<section class="section service-others">
				<div class="container">
					<h2 class="section-title" data-reveal><?= esc_html( $copy['service']['title'] ) ?></h2>
					<p class="section-lead" data-reveal><?= esc_html( $copy['service']['others'] ) ?></p>
					<ul class="service-grid" data-reveal>
						<?php foreach ( $services as $other_slug => $other ) : ?>
							<li>
								<a href="<?= esc_url( seeed_child_asu_service_url( $other_slug ) ) ?>" class="service-cell"<?= $other_slug === $slug ? ' aria-current="page"' : '' ?>>
									<span class="service-photo"><img src="<?= esc_url( $image_uri . $other['image'] ) ?>" alt="" loading="lazy" width="640" height="640"></span>
									<span class="service-name"><?= esc_html( $other['name'] ) ?></span>
								</a>
							</li>
						<?php endforeach; ?>
					</ul>
				</div>
			</section>

		<?php endif; ?>

<?php require __DIR__ . '/parts/footer.php';
