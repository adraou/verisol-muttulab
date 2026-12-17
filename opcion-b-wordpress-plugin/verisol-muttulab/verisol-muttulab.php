<?php
/**
 * Plugin Name: VeriSol by MuttuLab
 * Description: Pasaporte Solar QR, Verificador Anti-Clickbait y Panel B2B de Comunicación Responsable (Reg. UE 655/2013). Incluye Custom Post Types, WP REST API y shortcode [verisol_app].
 * Version: 1.0.0
 * Author: Equipo Reto 14 · 24h d'Innovació (MuttuLab)
 * Text Domain: verisol-muttulab
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'VERISOL_VERSION', '1.0.0' );
define( 'VERISOL_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * 1. Registrar Custom Post Types: Productos Solares y Mitos Anti-Clickbait
 */
function verisol_register_cpts() {
    register_post_type( 'verisol_product', array(
        'labels' => array(
            'name'          => 'Productos Solares (VeriSol)',
            'singular_name' => 'Producto Solar',
            'add_new_item'  => 'Añadir producto solar',
        ),
        'public'       => true,
        'show_in_rest' => true,
        'menu_icon'    => 'dashicons-shield-alt',
        'supports'     => array( 'title', 'editor', 'custom-fields' ),
    ) );

    register_post_type( 'verisol_myth', array(
        'labels' => array(
            'name'          => 'Mitos Anti-Clickbait',
            'singular_name' => 'Mito Solar',
            'add_new_item'  => 'Añadir mito solar',
        ),
        'public'       => true,
        'show_in_rest' => true,
        'menu_icon'    => 'dashicons-search',
        'supports'     => array( 'title', 'editor', 'custom-fields' ),
    ) );
}
add_action( 'init', 'verisol_register_cpts' );

/**
 * 2. Endpoints WP REST API (/wp-json/verisol/v1/...)
 */
function verisol_register_rest_routes() {
    register_rest_route( 'verisol/v1', '/products', array(
        array(
            'methods'             => 'GET',
            'callback'            => 'verisol_rest_get_products',
            'permission_callback' => '__return_true',
        ),
        array(
            'methods'             => 'POST',
            'callback'            => 'verisol_rest_save_product',
            'permission_callback' => function () {
                return current_user_can( 'edit_posts' );
            },
        ),
    ) );

    register_rest_route( 'verisol/v1', '/myths', array(
        'methods'             => 'GET',
        'callback'            => 'verisol_rest_get_myths',
        'permission_callback' => '__return_true',
    ) );
}
add_action( 'rest_api_init', 'verisol_register_rest_routes' );

function verisol_rest_get_products() {
    $posts = get_posts( array(
        'post_type'      => 'verisol_product',
        'posts_per_page' => 50,
        'post_status'    => 'publish',
    ) );

    $result = array();
    foreach ( $posts as $post ) {
        $result[] = array(
            'id'       => (string) $post->ID,
            'name'     => $post->post_title,
            'spf'      => get_post_meta( $post->ID, '_verisol_spf', true ) ?: 'SPF 50+',
            'scenario' => get_post_meta( $post->ID, '_verisol_scenario', true ) ?: 'Vida diaria',
            'batch'    => get_post_meta( $post->ID, '_verisol_batch', true ) ?: 'Lote WP-DEMO',
            'claims'   => wp_strip_all_tags( $post->post_content ),
        );
    }

    return rest_ensure_response( $result );
}

function verisol_rest_save_product( WP_REST_Request $request ) {
    $params = $request->get_json_params();
    $name   = sanitize_text_field( $params['name'] ?? 'Producto Solar MuttuLab' );
    $spf    = sanitize_text_field( $params['spf'] ?? 'SPF 50+' );
    $scen   = sanitize_text_field( $params['scenario'] ?? 'Vida diaria' );
    $claims = sanitize_textarea_field( $params['claims'] ?? '' );

    $post_id = wp_insert_post( array(
        'post_type'    => 'verisol_product',
        'post_title'   => $name,
        'post_content' => $claims,
        'post_status'  => 'publish',
    ) );

    if ( is_wp_error( $post_id ) ) {
        return new WP_Error( 'save_error', 'No se pudo guardar el producto.', array( 'status' => 500 ) );
    }

    update_post_meta( $post_id, '_verisol_spf', $spf );
    update_post_meta( $post_id, '_verisol_scenario', $scen );
    update_post_meta( $post_id, '_verisol_batch', 'WP-' . gmdate( 'Ym' ) . '-' . $post_id );

    return rest_ensure_response( array(
        'ok'      => true,
        'id'      => $post_id,
        'message' => 'Producto guardado en WordPress (CPT verisol_product).',
    ) );
}

function verisol_rest_get_myths() {
    $posts = get_posts( array(
        'post_type'      => 'verisol_myth',
        'posts_per_page' => 50,
        'post_status'    => 'publish',
    ) );

    $result = array();
    foreach ( $posts as $post ) {
        $result[] = array(
            'id'        => (string) $post->ID,
            'label'     => $post->post_title,
            'verdict'   => get_post_meta( $post->ID, '_verisol_verdict', true ) ?: wp_strip_all_tags( $post->post_content ),
            'evidence'  => get_post_meta( $post->ID, '_verisol_evidence', true ) ?: '',
            'technique' => get_post_meta( $post->ID, '_verisol_technique', true ) ?: '',
            'incentive' => get_post_meta( $post->ID, '_verisol_incentive', true ) ?: '',
        );
    }

    return rest_ensure_response( $result );
}

/**
 * 3. Shortcode [verisol_app] para incrustar VeriSol en Oxygen, Gutenberg o Elementor
 */
function verisol_shortcode_app() {
    wp_enqueue_style(
        'verisol-fonts',
        'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600&display=swap',
        array(),
        null
    );
    wp_enqueue_style(
        'verisol-style',
        VERISOL_PLUGIN_URL . 'assets/verisol.css',
        array( 'verisol-fonts' ),
        VERISOL_VERSION
    );
    wp_enqueue_script(
        'verisol-script',
        VERISOL_PLUGIN_URL . 'assets/verisol.js',
        array(),
        VERISOL_VERSION,
        true
    );

    wp_localize_script( 'verisol-script', 'VERISOL_WP', array(
        'restUrl' => esc_url_raw( rest_url( 'verisol/v1/' ) ),
        'nonce'   => wp_create_nonce( 'wp_rest' ),
        'canEdit' => current_user_can( 'edit_posts' ),
    ) );

    ob_start();
    include plugin_dir_path( __FILE__ ) . 'templates/app-shell.php';
    return ob_get_clean();
}
add_shortcode( 'verisol_app', 'verisol_shortcode_app' );
