<!--- banner -->

<section
	data-gsap-anim="section"
	@if(!empty($section_id)) id="{{ $section_id }}" @endif
	@class([ 'b-banner relative -smt overflow-hidden' ,
	$sectionClass=> filled($sectionClass),
	$section_class => filled($section_class),
	$background => filled($background) && $background !== 'none',
	])>

	<div class="__wrapper c-main relative">
		<div class="__content relative z-10 lg:absolute lg:w-1/2">
			@if (!empty($g_banner['header']))
			<h2 data-gsap-element="header" class="text-h1">{{ $g_banner['header'] }}</h2>
			@endif

			@if (!empty($g_banner['text']))
			<div data-gsap-element="txt" class="__txt m-header">
				{!! $g_banner['text'] !!}
			</div>
			@endif

			@if (!empty($g_banner['button1']) || !empty($g_banner['button2']))
			<div class="inline-buttons m-btn">
				@if (!empty($g_banner['button1']))
				<x-button
					:href="$g_banner['button1']['url']"
					variant="primary"
					data-gsap-element="btn">
					{{ $g_banner['button1']['title'] }}
				</x-button>
				@endif

				@if (!empty($g_banner['button2']))
				<x-button
					:href="$g_banner['button2']['url']"
					variant="white"
					data-gsap-element="btn">
					{{ $g_banner['button2']['title'] }}
				</x-button>
				@endif
			</div>
			@endif
		</div>

		@if (!empty($g_banner['image']))
		<x-picture
			:image="$g_banner['image']"
			figureClass="__img max-lg:mt-8 lg:-mx-12"
			class="w-full"
			loading="lazy"
			data-gsap-element="img" />
		@endif
	</div>

</section>
