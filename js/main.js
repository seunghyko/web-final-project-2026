// =========================================
// 메인 페이지 스크립트 (index.html)
// 1. Swiper : 이용 후기 슬라이더
// 2. AOS : 스크롤하면 섹션이 아래에서 올라오며 등장
// =========================================

// ---------- 1. Swiper ----------
// .review-swiper 영역을 슬라이더로 만듦 (옵션은 Swiper 공식 문서 기준)
const reviewSwiper = new Swiper('.review-swiper', {
  loop: true,            // 마지막 카드 다음에 처음 카드로 이어짐
  spaceBetween: 20,      // 카드 사이 간격(px)
  slidesPerView: 1,      // 기본(모바일) : 한 화면에 1장

  // 4초마다 자동으로 넘김, 마우스를 올리면 멈춤
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },

  // 아래 점(페이지 표시)을 누르면 해당 카드로 이동
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // 화면 너비별 카드 수 : CSS 미디어쿼리와 같은 기준(768px, 1024px)
  breakpoints: {
    768: {
      slidesPerView: 2,  // 태블릿 : 2장
    },
    1024: {
      slidesPerView: 3,  // PC : 3장
    },
  },
});

// ---------- 2. AOS ----------
// HTML에서 data-aos="fade-up"을 붙인 요소가 화면에 들어올 때 나타남
AOS.init({
  duration: 800, // 애니메이션 시간 0.8초
  once: true,    // 한 번 나타난 뒤에는 다시 숨기지 않음
});
