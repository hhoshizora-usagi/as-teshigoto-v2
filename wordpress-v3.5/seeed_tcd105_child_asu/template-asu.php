<?php
/**
 * Template Name: アス トップページ
 * Template Post Type: page
 *
 * v3.5：写真を大きく使った、白・墨・コーラルのデザインです（カラーパレットD・オリジナル写真）。
 * 文章と写真は inc/asu-content.php にまとめてあります。
 */
defined( 'ABSPATH' ) || exit;

$asu_is_top = true;
require __DIR__ . '/parts/setup.php';
require __DIR__ . '/parts/header.php';
?>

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
					<?php foreach ( $copy['service']['items'] as $slug => $item ) : ?>
						<li>
							<a href="<?= esc_url( seeed_child_asu_service_url( $slug ) ) ?>" class="service-cell">
								<span class="service-photo"><img src="<?= esc_url( $image_uri . $item['image'] ) ?>" alt="" loading="lazy" width="640" height="640"></span>
								<span class="service-name"><?= esc_html( $item['name'] ) ?></span>
								<span class="service-more"><?= esc_html( $copy['service']['more'] ) ?> <span aria-hidden="true">→</span></span>
							</a>
						</li>
					<?php endforeach; ?>
				</ul>
				<p class="service-all" data-reveal><a href="<?= esc_url( seeed_child_asu_service_url() ) ?>" class="button button--line"><?= esc_html( $copy['service']['all'] ) ?> <span aria-hidden="true">→</span></a></p>
			</div>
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

<?php require __DIR__ . '/parts/footer.php';
