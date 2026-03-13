<?php
/*
Plugin Name: PDF Flipbook Pro
Description: Display PDF as a realistic flipbook using PDF.js and PageFlip
Version: 1.0
Author: Your Name
*/



if (!defined('ABSPATH')) exit;

/* Enqueue Scripts */

function pdf_flipbook_assets() {

    wp_enqueue_style(
        'pdf-flipbook-style',
        plugin_dir_url(__FILE__) . 'assets/css/style.css'
    );

    wp_enqueue_script(
        'pdfjs',
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
        [],
        null,
        true
    );

    wp_enqueue_script(
        'pageflip',
        'https://cdn.jsdelivr.net/npm/page-flip/dist/js/page-flip.browser.min.js',
        [],
        null,
        true
    );

    wp_enqueue_script(
        'pdf-flipbook-app',
        plugin_dir_url(__FILE__) . 'assets/js/app.js',
        ['pdfjs','pageflip'],
        null,
        true
    );

}
add_action('wp_enqueue_scripts', 'pdf_flipbook_assets');


/* Shortcode */

function pdf_flipbook_shortcode($atts) {

    $atts = shortcode_atts([
        'pdf' => plugin_dir_url(__FILE__) . 'pdf/sample.pdf'
    ], $atts);

    ob_start();
?>

<div class="pdf-flipbook-app">

    <div class="book-wrapper">
        <div id="book"></div>
    </div>

    <div class="controls">

        <button id="prev">◀ Last Page</button>

        <span id="page-info">
            Page <span id="page-num">1</span>
        </span>

        <button id="next">Next Page ▶</button>

    </div>

</div>

<script>
window.PDF_FLIPBOOK_FILE = "<?php echo esc_url($atts['pdf']); ?>";
</script>

<?php
    return ob_get_clean();
}

add_shortcode('pdf_flipbook','pdf_flipbook_shortcode');