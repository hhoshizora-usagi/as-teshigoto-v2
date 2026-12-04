<?php
/**
 * ページの先頭（<head> とヘッダー）です。
 */
defined( 'ABSPATH' ) || exit;
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php echo esc_attr( get_bloginfo( 'charset' ) ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( $asu_is_top ? 'asu-page' : 'asu-page asu-sub-page' ); ?> style="margin: 0;">
<?php wp_body_open(); ?>
<div class="asu<?= $asu_is_top ? '' : ' asu--sub' ?>" lang="ja">

	<header class="header" data-asu-header>
		<div class="header-bar">
			<a href="<?= esc_url( $asu_is_top ? '#top' : home_url( '/' ) ) ?>" class="header-logo">
				<?php $logo_mark( 'header-mark' ); ?>
				<span class="header-name"><?= esc_html( $copy['header']['name'] ) ?></span>
				<span class="header-caption"><?= esc_html( $copy['header']['caption'] ) ?></span>
			</a>
			<nav class="header-nav" id="asu-nav" aria-label="<?= esc_attr( $copy['header']['nav-aria'] ) ?>" data-asu-nav>
				<ul class="header-menu">
					<?php foreach ( $copy['menu'] as $id => list( $en, $ja ) ) : ?>
						<li><a href="<?= esc_url( $asu_link( $id ) ) ?>" class="header-link"<?= ( ! $asu_is_top && 'service' === $id ) ? ' aria-current="page"' : '' ?>><span class="header-link-en"><?= esc_html( $en ) ?></span><span class="header-link-ja"><?= esc_html( $ja ) ?></span></a></li>
					<?php endforeach; ?>
				</ul>
				<a href="<?= esc_url( $asu_link( 'contact' ) ) ?>" class="header-contact"><?= esc_html( $copy['header']['contact'] ) ?></a>
			</nav>
			<button type="button" class="header-toggle" aria-controls="asu-nav" aria-expanded="false" data-asu-toggle>
				<span class="header-toggle-lines" aria-hidden="true"><span></span><span></span><span></span></span>
				<span class="header-toggle-label" data-open="<?= esc_attr( $copy['header']['menu'] ) ?>" data-close="<?= esc_attr( $copy['header']['close'] ) ?>"><?= esc_html( $copy['header']['menu'] ) ?></span>
			</button>
		</div>
	</header>
