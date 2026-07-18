document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. HIỆU ỨNG HEADER & NAVIGATION
     ========================================================================== */
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     2. ĐIỀU HƯỚNG DI ĐỘNG (HAMBURGER MENU)
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Tự động đóng menu khi nhấp vào link điều hướng
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('active');
    });
  });

  /* ==========================================================================
     3. HIỆU ỨNG CUỘN HIỆN (SCROLL REVEAL) & ACTIVE TAB THEO SCROLL
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const sections = document.querySelectorAll('section');

  // Kiểm tra cấu hình giảm chuyển động từ hệ thống người dùng
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    // Reveal On Scroll Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Chỉ chạy 1 lần
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Navigation Link Observer
    const activeSectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${activeId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      threshold: 0.4, // Chờ phần lớn section hiển thị
      rootMargin: '-80px 0px -40% 0px'
    });

    sections.forEach(sec => activeSectionObserver.observe(sec));
  } else {
    // Nếu trình duyệt cũ hoặc người dùng bật giảm chuyển động, hiển thị ngay lập tức
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  /* ==========================================================================
     4. ĐIỀU KHIỂN TABS CHI TIẾT SẢN PHẨM (SPEC TABS)
     ========================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Tắt active của tất cả các button và content panels
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Kích hoạt tab được chọn
      btn.classList.add('active');
      document.getElementById(`tab-${targetTab}`).classList.add('active');
    });
  });

  /* ==========================================================================
     5. BỘ CHỌN SỐ LƯỢNG TRẢI NGHIỆM (QUANTITY SELECTOR)
     ========================================================================== */
  const qtyInput = document.getElementById('product-qty');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const btnPreOrder = document.getElementById('btn-pre-order');
  const formQtySelect = document.getElementById('form-qty');

  qtyMinus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value, 10);
    if (val > 1) {
      qtyInput.value = val - 1;
    }
  });

  qtyPlus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value, 10);
    if (val < 120) {
      qtyInput.value = val + 1;
    }
  });

  // UX thông minh: Liên kết nút đặt nhanh trong phần mô tả với form đăng ký phía dưới
  btnPreOrder.addEventListener('click', () => {
    const qty = parseInt(qtyInput.value, 10);
    
    // Ánh xạ số lượng vào dropdown chọn của form liên hệ
    if (qty <= 6) {
      formQtySelect.value = 'Dùng thử lốc 6 lon';
    } else if (qty <= 24) {
      formQtySelect.value = 'Đặt mua 1 thùng (24 lon)';
    } else {
      formQtySelect.value = 'Đặt mua sỉ (trên 5 thùng)';
    }

    // Cuộn mượt tới form liên hệ
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });

    // Focus vào ô tên sau khi cuộn xong
    setTimeout(() => {
      document.getElementById('form-name').focus();
    }, 800);
  });

  /* ==========================================================================
     6. XỬ LÝ GỬI FORM ĐĂNG KÝ & LIÊN HỆ
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const btnSubmit = document.getElementById('btn-submit');
  const successModal = document.getElementById('success-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalMessage = document.getElementById('modal-message');

  // Xóa cảnh báo lỗi khi người dùng gõ phím
  const formInputs = contactForm.querySelectorAll('input, textarea');
  formInputs.forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('invalid');
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Lấy thông tin đầu vào
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const phoneInput = document.getElementById('form-phone');
    const qtySelect = document.getElementById('form-qty');
    const msgInput = document.getElementById('form-msg');

    let isValid = true;

    // 1. Kiểm tra Họ và Tên
    if (!nameInput.value.trim()) {
      nameInput.closest('.form-group').classList.add('invalid');
      isValid = false;
    }

    // 2. Kiểm tra Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      emailInput.closest('.form-group').classList.add('invalid');
      isValid = false;
    }

    // 3. Kiểm tra Số điện thoại (Chấp nhận định dạng di động Việt Nam)
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim().replace(/\s/g, ''))) {
      phoneInput.closest('.form-group').classList.add('invalid');
      isValid = false;
    }

    // Nếu dữ liệu không hợp lệ, dừng xử lý và tập trung vào ô lỗi đầu tiên
    if (!isValid) {
      const firstInvalid = contactForm.querySelector('.form-group.invalid input');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Kích hoạt trạng thái loading cho nút bấm gửi
    btnSubmit.classList.add('loading');
    btnSubmit.setAttribute('disabled', 'true');

    // Gom dữ liệu gửi đi
    const formData = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      quantity: qtySelect.value,
      message: msgInput.value.trim()
    };

    // Gửi POST request lên Express server
    fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      // Dừng loading spinner
      btnSubmit.classList.remove('loading');
      btnSubmit.removeAttribute('disabled');

      if (data.success) {
        // Hiển thị modal thông báo thành công
        modalMessage.textContent = data.message;
        successModal.classList.add('active');
        successModal.setAttribute('aria-hidden', 'false');

        // Reset form
        contactForm.reset();
        
        // Reset floating label states (đưa label về vị trí mặc định)
        const labels = contactForm.querySelectorAll('.form-group label');
        labels.forEach(label => {
          if (!label.classList.contains('select-label')) {
            label.style.transform = '';
          }
        });
      } else {
        alert(data.message || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    })
    .catch(error => {
      console.error('Lỗi khi gửi form:', error);
      btnSubmit.classList.remove('loading');
      btnSubmit.removeAttribute('disabled');
      alert('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại đường truyền mạng.');
    });
  });

  // Đóng modal thông báo thành công
  btnCloseModal.addEventListener('click', () => {
    successModal.classList.remove('active');
    successModal.setAttribute('aria-hidden', 'true');
  });

  // Đóng modal khi nhấp chuột ra ngoài phần nội dung modal
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
      successModal.setAttribute('aria-hidden', 'true');
    }
  });

});
