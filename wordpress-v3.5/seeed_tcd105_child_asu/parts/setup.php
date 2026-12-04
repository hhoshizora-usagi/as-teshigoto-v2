<?php
/**
 * トップページとサービスのページで共通に使う準備です。
 * 読み込む前に $asu_is_top（トップページなら true）を決めておきます。
 */
defined( 'ABSPATH' ) || exit;

$copy       = seeed_child_asu_content();
$asu_is_top = ! empty( $asu_is_top );
$image_uri  = get_stylesheet_directory_uri() . '/asu/img/';
$email      = sanitize_email( get_theme_mod( 'asu_email', 'info@example.jp' ) );
$email_link = $email ? 'mailto:' . $email . '?subject=' . rawurlencode( 'ご相談（合同会社アス）' ) : '';
$map_link   = get_theme_mod( 'asu_map', seeed_child_asu_default_map() );

// トップページのセクションへのリンク。トップでは「#about」、ほかのページでは「トップ＋#about」にします。
$asu_link = static function ( $section ) use ( $asu_is_top ) {
	return $asu_is_top ? '#' . $section : seeed_child_asu_home_url( $section );
};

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
