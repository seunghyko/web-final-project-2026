// =========================================
// 공통 스크립트 (index.html, contact.html)
// 1. 햄버거 메뉴 (모바일)
// =========================================

// ---------- 1. 햄버거 메뉴 ----------
const menuToggle = document.querySelector('.menu-toggle');
const menuIcon = document.querySelector('.menu-toggle i');
const gnb = document.querySelector('.gnb');

// 메뉴 열기·닫기 : .gnb에 open 클래스를 붙였다 뗐다 함
function toggleMenu() {
  gnb.classList.toggle('open');

  // 아이콘도 ☰(fa-bars) ↔ ✕(fa-xmark)로 바꿈
  menuIcon.classList.toggle('fa-bars');
  menuIcon.classList.toggle('fa-xmark');

  if (gnb.classList.contains('open')) {
    menuToggle.setAttribute('aria-label', '메뉴 닫기');
  } else {
    menuToggle.setAttribute('aria-label', '메뉴 열기');
  }
}

// 메뉴 닫기 : 메뉴 안의 링크를 누르면 메뉴를 접음
function closeMenu() {
  gnb.classList.remove('open');
  menuIcon.classList.add('fa-bars');
  menuIcon.classList.remove('fa-xmark');
  menuToggle.setAttribute('aria-label', '메뉴 열기');
}

menuToggle.addEventListener('click', toggleMenu);
gnb.addEventListener('click', closeMenu);
