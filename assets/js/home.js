/**
 * home.js
 * トップページ専用モジュールの初期化と連携
 */

import { initSwiper } from './swiper.js';
import { WorksScrollbar } from './works-scrollbar.js';

initSwiper();

const gallery = document.querySelector('.p-home-works-gallery');
if (gallery) new WorksScrollbar(gallery).init();