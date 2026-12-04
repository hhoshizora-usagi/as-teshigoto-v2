<?php
defined( 'ABSPATH' ) || exit;

// SEEED が「現在のテーマのCSS」を求めたときは、親のCSSを返します。
function seeed_child_asu_parent_stylesheet( $uri, $stylesheet_dir_uri ) {
	return get_template_directory_uri() . '/style.css';
}
add_filter( 'stylesheet_uri', 'seeed_child_asu_parent_stylesheet', 10, 2 );

// アスのページを表示する条件をここにまとめます。
function seeed_child_asu_is_page() {
	if ( is_front_page() ) {
		return (bool) get_theme_mod( 'asu_front_page', true );
	}
	return is_page() && is_page_template( 'template-asu.php' );
}

function seeed_child_asu_template( $template ) {
	if ( seeed_child_asu_is_page() ) {
		return get_stylesheet_directory() . '/template-asu.php';
	}

	// 以前アスのテンプレートを選んでいた場合も、トップの設定を優先します。
	if ( is_front_page() && basename( $template ) === 'template-asu.php' ) {
		return locate_template( array( 'front-page.php', 'page.php', 'index.php' ) );
	}
	return $template;
}
add_filter( 'template_include', 'seeed_child_asu_template', 99 );

// SEEED の高速化でCSSやJSの出力位置が変わらないよう、アスのページだけ対象外にします。
function seeed_child_asu_keep_asset_order() {
	if ( seeed_child_asu_is_page() ) {
		remove_action( 'wp', 'tcd_acceleration_wp' );
	}
}
add_action( 'wp', 'seeed_child_asu_keep_asset_order', 0 );

function seeed_child_asu_assets() {
	if ( ! seeed_child_asu_is_page() ) {
		return;
	}

	$uri = get_stylesheet_directory_uri() . '/asu';
	$version = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'seeed-child-asu-font', 'https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Shippori+Mincho+B1:wght@600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap', array(), null );
	wp_register_style( 'seeed-child-asu', $uri . '/css/asu.css', array(), $version );
	wp_enqueue_script( 'seeed-child-asu', $uri . '/js/asu.js', array(), $version, true );

	// SEEED の jQuery は通常フッター用です。ヘッド内の処理にも間に合うよう移します。
	wp_enqueue_script( 'jquery' );
	wp_script_add_data( 'jquery', 'group', 0 );
}
add_action( 'wp_enqueue_scripts', 'seeed_child_asu_assets', 10000 );

// 親テーマ内のCSSとJSを外します。子テーマやプラグインは別のフォルダです。
function seeed_child_asu_remove_parent_assets() {
	if ( ! seeed_child_asu_is_page() ) {
		return;
	}
	$parent = wp_parse_url( get_template_directory_uri() );
	$parent_path = trailingslashit( $parent['path'] ?? '' );

	foreach ( array( wp_styles(), wp_scripts() ) as $assets ) {
		foreach ( $assets->registered as $handle => $asset ) {
			if ( in_array( $handle, array( 'jquery', 'jquery-core', 'jquery-migrate' ), true ) || ! is_string( $asset->src ) ) {
				continue;
			}
			$source = wp_parse_url( $asset->src );
			if ( strpos( $source['path'] ?? '', $parent_path ) !== 0 ) {
				continue;
			}

			// 依存先として呼ばれた場合も、親のファイルを出さないようにします。
			$assets->dequeue( $handle );
			$asset->src = false;
			$asset->extra = array();
		}
	}
}
add_action( 'wp_enqueue_scripts', 'seeed_child_asu_remove_parent_assets', PHP_INT_MAX );
add_action( 'wp_print_styles', 'seeed_child_asu_remove_parent_assets', PHP_INT_MAX );
add_action( 'wp_print_scripts', 'seeed_child_asu_remove_parent_assets', PHP_INT_MAX );
add_action( 'wp_print_footer_scripts', 'seeed_child_asu_remove_parent_assets', 9 );

// 子テーマのCSSは、SEEED の current-page-style が出たあとに読み込みます。
function seeed_child_asu_print_styles() {
	wp_register_style(
		'seeed-child-asu-style',
		get_stylesheet_directory_uri() . '/style.css',
		array(),
		wp_get_theme()->get( 'Version' )
	);
	$handles = array( 'seeed-child-asu-style' );
	if ( seeed_child_asu_is_page() ) {
		$handles[] = 'seeed-child-asu';
	}
	wp_print_styles( $handles );
}
add_action( 'wp_head', 'seeed_child_asu_print_styles', 100 );

function seeed_child_asu_default_map() {
	return 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( '大阪府堺市堺区甲斐町西3丁4-4' );
}

function seeed_child_asu_checkbox( $value ) {
	return rest_sanitize_boolean( $value );
}

// 「外観 → カスタマイズ → アスのページ」の入力欄です。
function seeed_child_asu_customize( $customizer ) {
	$customizer->add_section( 'asu_page', array( 'title' => 'アスのページ' ) );
	$settings = array(
		'asu_front_page'   => array( 'トップページをアスのデザインにする', 'checkbox', true, 'seeed_child_asu_checkbox' ),
		'asu_email'        => array( 'ご相談メールの宛先', 'email', 'info@example.jp', 'sanitize_email' ),
		'asu_map'          => array( '「地図をひらく」のリンク先', 'url', seeed_child_asu_default_map(), 'esc_url_raw' ),
		'asu_show_notice'  => array( '「※ 本ページはデザイン候補です」を表示する', 'checkbox', true, 'seeed_child_asu_checkbox' ),
	);
	foreach ( $settings as $key => $setting ) {
		list( $label, $type, $default, $sanitize ) = $setting;
		$customizer->add_setting( $key, array( 'default' => $default, 'sanitize_callback' => $sanitize ) );
		$customizer->add_control( $key, array( 'section' => 'asu_page', 'label' => $label, 'type' => $type ) );
	}
}
add_action( 'customize_register', 'seeed_child_asu_customize' );
