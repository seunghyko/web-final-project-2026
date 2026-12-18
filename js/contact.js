// =========================================
// 문의하기 페이지 스크립트 (contact.html)
// 1. 요소 가져오기
// 2. 에러 표시·지우기 함수
// 3. 폼 검증 (제출 버튼 클릭 시)
// 4. 모달 열기·닫기
// 5. Flatpickr : 상담 희망일 달력
// =========================================

// ---------- 1. 요소 가져오기 ----------
const contactForm = document.querySelector('#contactForm');

const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const dateInput = document.querySelector('#date');
const fieldSelect = document.querySelector('#field');
const messageInput = document.querySelector('#message');
const agreeInput = document.querySelector('#agree');

const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');
const phoneError = document.querySelector('#phoneError');
const dateError = document.querySelector('#dateError');
const fieldError = document.querySelector('#fieldError');
const messageError = document.querySelector('#messageError');
const agreeError = document.querySelector('#agreeError');

const successModal = document.querySelector('#successModal');
const successSummary = document.querySelector('#successSummary');
const successClose = document.querySelector('#successClose');
const privacyModal = document.querySelector('#privacyModal');
const privacyClose = document.querySelector('#privacyClose');
const agreeMore = document.querySelector('.agree-more');

// 형식 검사용 정규식
// 이메일 : 공백·@가 아닌 글자 + @ + 글자 + . + 글자  (예: chagok@example.com)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 연락처 : 010-숫자4개-숫자4개  (예: 010-1234-5678)
const phonePattern = /^010-\d{4}-\d{4}$/;

// ---------- 2. 에러 표시·지우기 함수 ----------
// 입력칸에 error 클래스(빨간 테두리)를 붙이고, 칸 아래 문단에 메시지를 넣음
function showError(input, errorMsg, message) {
  input.classList.add('error');
  errorMsg.textContent = message;
}

// 통과한 칸은 error 클래스와 메시지를 지움
function clearError(input, errorMsg) {
  input.classList.remove('error');
  errorMsg.textContent = '';
}

// ---------- 3. 폼 검증 ----------
function validateForm(event) {
  // 실제로 서버에 전송하지 않고 이 화면에서 끝내기 위해 기본 동작(제출)을 막음
  event.preventDefault();

  // 하나라도 실패하면 false로 바뀜
  let isValid = true;

  // trim() : 앞뒤 공백을 지운 값으로 검사 (스페이스만 입력한 경우 막기)
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const phoneValue = phoneInput.value.trim();
  const dateValue = dateInput.value.trim();

  // 이름 : 필수, 2자 이상
  if (nameValue === '') {
    showError(nameInput, nameError, '이름을 입력해 주세요.');
    isValid = false;
  } else if (nameValue.length < 2) {
    showError(nameInput, nameError, '이름은 2자 이상 입력해 주세요.');
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // 이메일 : 필수, 이메일 형식
  if (emailValue === '') {
    showError(emailInput, emailError, '이메일을 입력해 주세요.');
    isValid = false;
  } else if (emailPattern.test(emailValue) === false) {
    showError(emailInput, emailError, '이메일 형식이 올바르지 않아요. (예: chagok@example.com)');
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // 연락처 : 필수, 010-0000-0000 형식
  if (phoneValue === '') {
    showError(phoneInput, phoneError, '연락처를 입력해 주세요.');
    isValid = false;
  } else if (phonePattern.test(phoneValue) === false) {
    showError(phoneInput, phoneError, '연락처는 010-0000-0000 형식으로 입력해 주세요.');
    isValid = false;
  } else {
    clearError(phoneInput, phoneError);
  }

  // 상담 희망일 : 필수
  if (dateValue === '') {
    showError(dateInput, dateError, '상담 희망일을 선택해 주세요.');
    isValid = false;
  } else {
    clearError(dateInput, dateError);
  }

  // 상담 분야 : 필수 (첫 번째 안내 옵션의 value가 '')
  if (fieldSelect.value === '') {
    showError(fieldSelect, fieldError, '상담 분야를 선택해 주세요.');
    isValid = false;
  } else {
    clearError(fieldSelect, fieldError);
  }

  // 문의 내용 : 선택 입력, 500자 이내
  if (messageInput.value.length > 500) {
    showError(messageInput, messageError, '문의 내용은 500자 이내로 입력해 주세요.');
    isValid = false;
  } else {
    clearError(messageInput, messageError);
  }

  // 개인정보 동의 : 체크 필수
  if (agreeInput.checked === false) {
    showError(agreeInput, agreeError, '개인정보 수집·이용에 동의해 주세요.');
    isValid = false;
  } else {
    clearError(agreeInput, agreeError);
  }

  // 모두 통과하면 예약 완료 모달을 열고 폼을 비움
  if (isValid) {
    successSummary.textContent = nameValue + '님, ' + dateValue + ' 상담 예약을 접수했어요.';
    openModal(successModal);
    contactForm.reset();
  }
}

contactForm.addEventListener('submit', validateForm);

// ---------- 4. 모달 열기·닫기 ----------
// 모달에 open 클래스를 붙이면 CSS의 .modal.open { display: flex; }로 보임
function openModal(modal) {
  modal.classList.add('open');
  document.body.classList.add('modal-open'); // 뒤 페이지 스크롤 막기
  modal.querySelector('.modal-close').focus(); // 키보드 사용자를 위해 확인 버튼으로 포커스 이동
}

function closeModal(modal) {
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

// 확인 버튼으로 닫기
successClose.addEventListener('click', function () {
  closeModal(successModal);
});

privacyClose.addEventListener('click', function () {
  closeModal(privacyModal);
});

// 전문 보기 버튼으로 개인정보 모달 열기
agreeMore.addEventListener('click', function () {
  openModal(privacyModal);
});

// 바깥 어두운 배경을 클릭하면 닫기 (안쪽 상자 클릭은 무시)
successModal.addEventListener('click', function (event) {
  if (event.target === successModal) {
    closeModal(successModal);
  }
});

privacyModal.addEventListener('click', function (event) {
  if (event.target === privacyModal) {
    closeModal(privacyModal);
  }
});

// ESC 키로 닫기
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal(successModal);
    closeModal(privacyModal);
  }
});

// ---------- 5. Flatpickr ----------
// 상담 희망일 칸을 달력으로 바꿈 (옵션은 Flatpickr 공식 문서 기준)
flatpickr('#date', {
  locale: 'ko',               // 한국어 달력 (ko.js)
  dateFormat: 'Y-m-d',        // 2026-12-21 형식
  minDate: 'today',           // 오늘 이전 날짜는 고를 수 없음
  disableMobile: true,        // 모바일에서도 이 달력을 써서 주말 막기가 적용되게
  disable: [
    // 상담은 평일만 가능 : 일요일(0)과 토요일(6)이면 true → 선택 불가
    function (date) {
      return date.getDay() === 0 || date.getDay() === 6;
    },
  ],
});
