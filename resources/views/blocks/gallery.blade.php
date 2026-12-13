<!-- gallery --->

<section
	data-gsap-anim="section"
	@if(!empty($section_id)) id="{{ $section_id }}" @endif
	@class([ 'b-gallery relative -smt overflow-hidden' ,
	$sectionClass=> filled($sectionClass),
	$section_class => filled($section_class),
	$background => filled($background) && $background !== 'none',
	])>

	<div class="__wrapper c-main">
		<div class="__top flex items-end justify-between gap-6">
			@if (!empty($g_gallery['header']))
			<h2 data-gsap-element="header" class="text-h1 lg:w-1/2">{{ $g_gallery['header'] }}</h2>
			@endif

			@if (!empty($g_gallery['gallery']))
			<div class="__arrows flex shrink-0 gap-4">
				<button type="button" class="__prev size-14 rounded-full bg-white text-page cursor-pointer" aria-label="Poprzednie zdjęcie">
					<svg class="rotate-180" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
						<path d="M27.2568 20.4695C27.3991 20.3207 27.568 20.2026 27.7539 20.122C27.9398 20.0415 28.139 20 28.3403 20C28.5415 20 28.7408 20.0415 28.9267 20.122C29.1126 20.2026 29.2815 20.3207 29.4238 20.4695L35.5519 26.8795C35.8389 27.1799 36 27.5872 36 28.0119C36 28.4365 35.8389 28.8438 35.5519 29.1443L29.4238 35.5542C29.1346 35.8442 28.7483 36.0042 28.3477 35.9999C27.947 35.9956 27.564 35.8273 27.2806 35.5311C26.9972 35.2349 26.836 34.8343 26.8315 34.4153C26.8271 33.9963 26.9797 33.5921 27.2568 33.2894L30.7703 29.6144H21.532C21.1257 29.6144 20.736 29.4455 20.4487 29.145C20.1614 28.8445 20 28.4369 20 28.0119C20 27.5869 20.1614 27.1793 20.4487 26.8788C20.736 26.5782 21.1257 26.4094 21.532 26.4094H30.7703L27.2568 22.7344C26.9699 22.4339 26.8087 22.0266 26.8087 21.602C26.8087 21.1773 26.9699 20.77 27.2568 20.4695Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
				<button type="button" class="__next size-14 rounded-full bg-white text-page cursor-pointer" aria-label="Następne zdjęcie">
					<svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
						<path d="M27.2568 20.4695C27.3991 20.3207 27.568 20.2026 27.7539 20.122C27.9398 20.0415 28.139 20 28.3403 20C28.5415 20 28.7408 20.0415 28.9267 20.122C29.1126 20.2026 29.2815 20.3207 29.4238 20.4695L35.5519 26.8795C35.8389 27.1799 36 27.5872 36 28.0119C36 28.4365 35.8389 28.8438 35.5519 29.1443L29.4238 35.5542C29.1346 35.8442 28.7483 36.0042 28.3477 35.9999C27.947 35.9956 27.564 35.8273 27.2806 35.5311C26.9972 35.2349 26.836 34.8343 26.8315 34.4153C26.8271 33.9963 26.9797 33.5921 27.2568 33.2894L30.7703 29.6144H21.532C21.1257 29.6144 20.736 29.4455 20.4487 29.145C20.1614 28.8445 20 28.4369 20 28.0119C20 27.5869 20.1614 27.1793 20.4487 26.8788C20.736 26.5782 21.1257 26.4094 21.532 26.4094H30.7703L27.2568 22.7344C26.9699 22.4339 26.8087 22.0266 26.8087 21.602C26.8087 21.1773 26.9699 20.77 27.2568 20.4695Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
			</div>
			@endif
		</div>

		@if (!empty($g_gallery['gallery']))
		<div data-gsap-element="images" class="swiper !overflow-visible mt-8">
			<div class="swiper-wrapper lightbox-gallery">
				@foreach ($g_gallery['gallery'] as $image)
				<a class="swiper-slide" href="{{ $image['url'] }}">
					<img class="aspect-5/4 w-full object-cover" src="{{ $image['sizes']['large'] ?? $image['url'] }}" alt="{{ $image['alt'] ?? '' }}" loading="lazy">
				</a>
				@endforeach
			</div>
		</div>
		@endif
	</div>

</section>
