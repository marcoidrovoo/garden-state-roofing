const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.querySelector('.back-to-top');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
}

const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        navLinks?.classList.remove('active');
      }
    }
  });
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  if (!question) return;
  question.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');
const modalTriggers = document.querySelectorAll('[data-modal-open]');

const openModal = () => {
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
};

modalTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openModal();
  });
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

const forms = document.querySelectorAll('form[data-validate]');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;

    const requiredFields = form.querySelectorAll('[data-required]');
    requiredFields.forEach((field) => {
      const wrapper = field.closest('.field');
      const error = wrapper?.querySelector('.form-error');
      if (!field.value.trim()) {
        isValid = false;
        field.setAttribute('aria-invalid', 'true');
        if (error) error.style.display = 'block';
      } else {
        field.setAttribute('aria-invalid', 'false');
        if (error) error.style.display = 'none';
      }
    });

    const emailField = form.querySelector('[data-email]');
    if (emailField) {
      const wrapper = emailField.closest('.field');
      const error = wrapper?.querySelector('.form-error');
      if (!emailPattern.test(emailField.value)) {
        isValid = false;
        emailField.setAttribute('aria-invalid', 'true');
        if (error) error.style.display = 'block';
      }
    }

    if (isValid) {
      form.reset();
      const success = form.querySelector('.form-success');
      if (success) {
        success.style.display = 'block';
      }
    }
  });
});

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
