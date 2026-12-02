document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const headerMenu = document.getElementById('headerMenu');
  const articles = document.querySelectorAll('section article');
  const modal = document.getElementById('menuModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const closeModal = document.getElementById('closeModal');
  const viewportBadge = document.getElementById('viewportBadge');

  // 1. 모바일 햄버거 메뉴 토글
  if (mobileMenuBtn && headerMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      headerMenu.classList.toggle('open');
    });
  }

  // 2. 타일 클릭 시 상세 정보 모달 열기
  articles.forEach((article) => {
    article.addEventListener('click', () => {
      const title = article.getAttribute('data-title');
      const desc = article.getAttribute('data-desc');
      if (title && desc) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.classList.add('active');
      }
    });
  });

  // 3. 모달 닫기
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // 4. 현재 반응형 분기점(Breakpoint) 실시간 표시
  function updateViewportInfo() {
    const width = window.innerWidth;
    let mode = 'Desktop (4열)';

    if (width <= 767) {
      mode = 'Mobile (1열)';
    } else if (width <= 1023) {
      mode = 'Tablet (2열)';
    } else if (width <= 1279) {
      mode = 'Laptop (3열)';
    }

    if (viewportBadge) {
      viewportBadge.textContent = `${width}px · ${mode}`;
    }
  }

  updateViewportInfo();
  window.addEventListener('resize', updateViewportInfo);
});
