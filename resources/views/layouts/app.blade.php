<!doctype html>
<html @php(language_attributes())>

<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-80TJEYSWG8"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-80TJEYSWG8');
</script>

	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	@php(do_action('get_header'))
	@php(wp_head())

	{{-- Fonts --}}
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet">

	{{-- Styles --}}
	@vite(['resources/css/app.css', 'resources/js/app.js'])
	<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
		integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
	<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
		integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
</head>

<body @php(body_class())>
	<!-- Google Tag Manager (noscript) -->
	<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M5TV295L"
			height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
	<!-- End Google Tag Manager (noscript) -->
	@php(wp_body_open())

	<div id="app">


		@include('sections.header')

		@if (function_exists('is_woocommerce') && (is_shop() || is_product_category() || is_product_tag()))

		@yield('content')

		@elseif (function_exists('is_woocommerce') && (is_product() || is_cart() || is_checkout() || is_account_page()))

		<main id="main" class="c-main -menu-mt">
			<a href="/" class="block mb-6 w-max">← Wróć do strony głównej</a>
			@yield('content')
		</main>

		@else

		<main id="main" class="main -menu-mt">
			@if (is_page([3, 12]))
			<div class="c-main"><a href="/" class="block mb-6 w-max">← Wróć do strony głównej</a></div>
			@endif
			@yield('content')
		</main>

		@endif

		@include('sections.footer')
	</div>

	{{-- Załączenie wysuwanego koszyka (Drawer) --}}
	@if (function_exists('WC'))
	@include('partials.cart-drawer')
	@endif

	{{-- Błyskawice w tle --}}
	<div class="storm-flash" aria-hidden="true"></div>
	<canvas class="storm-bolt" aria-hidden="true"></canvas>

	{{-- Strona główna: wejście z czerni --}}
	@if (is_front_page())
	<div class="storm-intro" aria-hidden="true"></div>
	@endif

  @if (!empty($site_overlay_video['url']))
    <video
      class="storm-rain fixed inset-0 z-[9999] w-full h-full object-cover pointer-events-none mix-blend-color-dodge motion-reduce:hidden"
      autoplay
      muted
      loop
      playsinline
      preload="none"
      aria-hidden="true"
      tabindex="-1">
      <source src="{{ $site_overlay_video['url'] }}" type="{{ $site_overlay_video['mime_type'] ?? 'video/mp4' }}">
    </video>
  @endif

	@php(do_action('get_footer'))
	@php(wp_footer())

</body>

</html>
