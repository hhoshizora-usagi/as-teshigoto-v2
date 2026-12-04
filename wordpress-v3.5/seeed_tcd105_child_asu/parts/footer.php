<?php
/**
 * お問い合わせ・フッター・ページの終わりです。
 */
defined( 'ABSPATH' ) || exit;
?>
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
			<a href="<?= esc_url( $asu_is_top ? '#top' : home_url( '/' ) ) ?>" class="footer-logo"><?php $logo_mark( 'footer-mark' ); ?><span><?= esc_html( $copy['footer']['name'] ) ?></span></a>
			<address class="footer-address"><?= esc_html( $copy['footer']['address'] ) ?></address>
		</div>
		<nav class="footer-nav" aria-label="<?= esc_attr( $copy['footer']['nav-aria'] ) ?>">
			<ul>
				<?php foreach ( $copy['menu'] as $id => list( $en, $ja ) ) : ?>
					<li><a href="<?= esc_url( 'service' === $id ? seeed_child_asu_service_url() : $asu_link( $id ) ) ?>"><?= esc_html( $ja ) ?></a></li>
				<?php endforeach; ?>
				<li><a href="<?= esc_url( $asu_link( 'contact' ) ) ?>"><?= esc_html( $copy['contact']['lead'] ) ?></a></li>
			</ul>
		</nav>
		<div class="footer-end">
			<p><?= esc_html( $copy['footer']['copy'] ) ?></p>
			<?php if ( get_theme_mod( 'asu_show_notice', true ) ) : ?>
				<p><?= esc_html( $copy['footer_notice'] ) ?></p>
			<?php endif; ?>
		</div>
	</footer>

	<a href="#top" class="page-top" aria-label="<?= esc_attr( $copy['footer']['top'] ) ?>" data-asu-pagetop>
		<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l6-6 6 6"/></svg>
	</a>
</div>
<?php wp_footer(); ?>
</body>
</html>
