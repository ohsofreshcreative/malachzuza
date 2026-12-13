<!--- video -->

<section
	data-gsap-anim="section"
	@if(!empty($section_id)) id="{{ $section_id }}" @endif
	@class([ 'b-video relative -smt' ,
	$sectionClass=> filled($sectionClass),
	$section_class => filled($section_class),
	$background => filled($background) && $background !== 'none',
	])>

	<div class="__wrapper c-main">
		@if (!empty($g_video['header']) || !empty($g_video['button']))
		<div class="__top flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-6 m-img">
			@if (!empty($g_video['header']))
			<h2 data-gsap-element="header" class="text-h1 lg:w-1/2">{{ $g_video['header'] }}</h2>
			@endif

			@if (!empty($g_video['button']))
			<x-button
				:href="$g_video['button']['url']"
				variant="primary"
				class="max-lg:m-btn"
				data-gsap-element="btn">
				{{ $g_video['button']['title'] }}
			</x-button>
			@endif
		</div>
		@endif

		@if ($source_type === 'youtube' && !empty($youtube_embed_url))
		<div class="__video">
			<iframe
				class="aspect-video w-full"
				src="{{ $youtube_embed_url }}"
				title="{{ !empty($g_video['header']) ? $g_video['header'] : 'Film YouTube' }}"
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerpolicy="strict-origin-when-cross-origin"
				allowfullscreen></iframe>
		</div>
		@elseif ($source_type === 'file' && !empty($g_video['video']))
		<div class="__video">
			<video
				class="w-full"
				controls
				preload="metadata"
				playsinline>
				<source src="{{ $g_video['video'] }}">
				Twoja przeglądarka nie obsługuje odtwarzania wideo.
			</video>
		</div>
		@endif
	</div>

</section>
