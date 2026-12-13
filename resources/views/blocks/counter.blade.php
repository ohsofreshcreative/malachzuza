<!--- counter -->

<section
	data-gsap-anim="section"
	@if(!empty($section_id)) id="{{ $section_id }}" @endif
	@class([ 'b-counter relative -smt !py-12' ,
	$sectionClass=> filled($sectionClass),
	$section_class => filled($section_class),
	$background => filled($background) && $background !== 'none',
	])>

	<div class="__wrapper c-main">
		<h2 data-gsap-element="header" class="__header text-h6 text-center">Premiera za</h2>
		@if (!empty($end_date))
		<div
			class="__grid flex justify-center gap-3 md:gap-6 mt-4"
			data-counter-date="{{ $end_date }}"
			role="timer"
			aria-label="Czas pozostały do wskazanego terminu">
			<div data-gsap-element="card" class="__card flex-1 md:flex-none md:w-52 border border-secondary p-4 text-center radius-lg">
				<p data-counter-days class="__number text-h1">{{ $counter_values['days'] }}</p>
				<p class="__label text-h6">dni</p>
			</div>
			<div data-gsap-element="card" class="__card flex-1 md:flex-none md:w-52 border border-secondary p-4 text-center radius-lg">
				<p data-counter-hours class="__number text-h1">{{ str_pad((string) $counter_values['hours'], 2, '0', STR_PAD_LEFT) }}</p>
				<p class="__label text-h6">godziny</p>
			</div>
			<div data-gsap-element="card" class="__card flex-1 md:flex-none md:w-52 border border-secondary p-4 text-center radius-lg">
				<p data-counter-minutes class="__number text-h1">{{ str_pad((string) $counter_values['minutes'], 2, '0', STR_PAD_LEFT) }}</p>
				<p class="__label text-h6">minut</p>
			</div>
		</div>
		@endif
	</div>
</section>