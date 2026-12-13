import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

document.querySelectorAll('.b-gallery').forEach((section) => {
  const slider = section.querySelector('.swiper');
  if (!slider) return;

  new Swiper(slider, {
    modules: [Navigation],
    grabCursor: true,
    slidesPerView: 1.2,
    spaceBetween: 16,
    navigation: {
      nextEl: section.querySelector('.__next'),
      prevEl: section.querySelector('.__prev'),
    },
    breakpoints: {
      768: { slidesPerView: 2.2, spaceBetween: 24 },
      1024: { slidesPerView: 2.8, spaceBetween: 44 },
    },
  });
});
