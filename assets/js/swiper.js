
export function initSwiper() {
  const swiper = new Swiper('.swiper', {
    // Optional parameters
    // direction: 'vertical'
    loop: true,
    parallax: true,
    slidesPerView: 1,
    // effect: 'fade',
    speed: 1500,
    autoplay: {
      delay: 3000,
    },

    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      typeof: 'bullets',
      clickable: true,
    },
  });
}