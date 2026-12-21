import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
Swiper.use([Navigation, Pagination]);


const swiper = new Swiper('.experience__swiper', {
  slidesPerView: 2,
  spaceBetween: 10,

  navigation: {
    prevEl: '.experience__prev',
    nextEl: '.experience__next'
  },
  breakpoints: {
    760: {
      spaceBetween: 20,
      slidesPerView: 4,
    }
  }


});


const ReviewsSwiper = new Swiper('.reviews__swiper', {
  slidesPerView: 1,
  spaceBetween: 20,

  navigation: {
    prevEl: '.reviews__prev',
    nextEl: '.reviews__next'
  },

  breakpoints: {
    760: {
      slidesPerView: 2,
    }
  }


});

const AccountingSwiper = new Swiper('.accounting__swiper', {
  slidesPerView: 1,
  spaceBetween: 0,

  navigation: {
    prevEl: '.accounting__prev',
    nextEl: '.accounting__next'
  },

  breakpoints: {
    760: {
      slidesPerView: 5,
    }
  }


});

const CertificatesSwiper = new Swiper('.certificates__swiper', {
  slidesPerView: 1,
  spaceBetween: 20,

  navigation: {
    prevEl: '.certificates__prev',
    nextEl: '.certificates__next'
  },

  breakpoints: {
    760: {
      slidesPerView: 4,
    }
  }


});




const NewsSwiper = new Swiper('.news__swiper', {
  slidesPerView: 'auto',
  spaceBetween: 20,



});
