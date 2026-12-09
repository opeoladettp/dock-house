(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state ---------- */

  const header = $('.site-header');
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  /* ---------- Mobile menu ---------- */

  const menu = $('#menu');
  const menuButton = $('.menu-btn');
  const menuClose = $('.menu-close');
  const menuLinks = $$('[data-menu-link]');
  let closeFromLink = false;

  const openMenu = () => {
    if (!menu) return;
    if (typeof menu.showModal === 'function') {
      if (!menu.open) menu.showModal();
    } else {
      menu.setAttribute('open', '');
    }
    document.body.classList.add('menu-open');
    menuButton?.setAttribute('aria-expanded', 'true');
    menuClose?.focus();
  };

  const closeMenu = ({ viaLink = false } = {}) => {
    if (!menu) return;
    closeFromLink = viaLink;
    if (typeof menu.close === 'function' && menu.open) {
      menu.close();
    } else {
      menu.removeAttribute('open');
      finalizeMenuClose();
    }
  };

  const finalizeMenuClose = () => {
    document.body.classList.remove('menu-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (!closeFromLink) menuButton?.focus();
    closeFromLink = false;
  };

  menuButton?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', () => closeMenu());

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => closeMenu({ viaLink: true }));
  });

  menu?.addEventListener('close', finalizeMenuClose);
  menu?.addEventListener('cancel', () => {
    closeFromLink = false;
  });
  menu?.addEventListener('click', (event) => {
    if (event.target === menu) closeMenu();
  });

  /* ---------- Reveal on scroll ---------- */

  const revealItems = $$('[data-reveal]');

  if ('IntersectionObserver' in window && !prefersReduced) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Active navigation ---------- */

  const navLinks = $$('.desktop-nav a');
  const sections = $$('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Collection cards → enquiry form ---------- */

  const interestSelect = $('#interest');

  $$('[data-collection]').forEach((card) => {
    card.addEventListener('click', () => {
      const collection = card.getAttribute('data-collection');
      if (!collection || !interestSelect) return;
      const option = Array.from(interestSelect.options).find((item) => item.value === collection);
      if (option) {
        interestSelect.value = collection;
        const wrap = interestSelect.closest('.select-wrap');
        wrap?.classList.add('is-highlighted');
        window.setTimeout(() => wrap?.classList.remove('is-highlighted'), 2200);
      }
    });
  });

  /* ---------- Contact form ---------- */

  const form = $('#contact-form');
  const successPanel = $('#form-success');
  const resetButton = $('#form-reset');
  const submitButton = $('#submit-btn');
  const statusMessage = $('#form-status');
  const fallbackMessage = $('#form-fallback');
  const submitLabel = submitButton ? $('.btn-label', submitButton) : null;

  if (form && successPanel && submitButton) {
    const fields = {
      name: {
        input: $('#name'),
        error: $('#name-error'),
        validate: (value) => value.trim().length >= 2,
      },
      email: {
        input: $('#email'),
        error: $('#email-error'),
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
      },
      message: {
        input: $('#message'),
        error: $('#message-error'),
        validate: (value) => value.trim().length >= 10,
      },
      consent: {
        input: $('#consent'),
        error: $('#consent-error'),
        validate: (_, input) => input.checked,
      },
    };

    const clearFieldError = (field) => {
      if (!field?.input) return;
      field.input.removeAttribute('aria-invalid');
      field.input.closest('.field')?.classList.remove('is-invalid');
      if (field.error) field.error.hidden = true;
    };

    const showFieldError = (field) => {
      if (!field?.input) return;
      field.input.setAttribute('aria-invalid', 'true');
      field.input.closest('.field')?.classList.add('is-invalid');
      if (field.error) field.error.hidden = false;
    };

    const clearAllErrors = () => {
      Object.values(fields).forEach(clearFieldError);
      if (statusMessage) {
        statusMessage.textContent = '';
        statusMessage.classList.remove('is-error');
      }
      if (fallbackMessage) {
        fallbackMessage.hidden = true;
        fallbackMessage.textContent = '';
      }
    };

    Object.values(fields).forEach((field) => {
      field.input?.addEventListener('input', () => {
        if (field.input.getAttribute('aria-invalid') === 'true') clearFieldError(field);
        if (statusMessage?.classList.contains('is-error')) {
          statusMessage.textContent = '';
          statusMessage.classList.remove('is-error');
        }
      });
      field.input?.addEventListener('change', () => {
        if (field.input.getAttribute('aria-invalid') === 'true') clearFieldError(field);
      });
    });

    const validateForm = () => {
      let firstInvalid = null;

      Object.values(fields).forEach((field) => {
        if (!field.input) return;
        const isValid = field.validate(field.input.value, field.input);
        if (isValid) {
          clearFieldError(field);
        } else {
          showFieldError(field);
          if (!firstInvalid) firstInvalid = field.input;
        }
      });

      return firstInvalid;
    };

    const setLoading = (loading) => {
      submitButton.disabled = loading;
      submitButton.classList.toggle('is-loading', loading);
      if (submitLabel) submitLabel.textContent = loading ? 'Sending…' : 'Send enquiry';
    };

    const buildMailto = (data) => {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone ? `Phone: ${data.phone}` : '',
        `Interested in: ${data.interest || 'A private commission'}`,
        '',
        data.message,
      ]
        .filter(Boolean)
        .join('\n');

      return `mailto:contact@dockhouseatelier.co.uk?subject=${encodeURIComponent(
        `Website enquiry — ${data.name}`
      )}&body=${encodeURIComponent(body)}`;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const honeypot = form.elements.namedItem('_honey');
      if (honeypot && honeypot.value) {
        form.hidden = true;
        successPanel.hidden = false;
        return;
      }

      clearAllErrors();
      const firstInvalid = validateForm();

      if (firstInvalid) {
        if (statusMessage) {
          statusMessage.textContent = 'Please check the highlighted fields.';
          statusMessage.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => {
        if (key === '_honey') return;
        const cleanValue = typeof value === 'string' ? value.trim() : value;
        if (cleanValue !== '') data[key] = cleanValue;
      });

      const endpoint = form.dataset.ajaxEndpoint;
      setLoading(true);

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);

      try {
        if (!endpoint) throw new Error('No form endpoint configured');

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(data),
          signal: controller.signal,
        });

        const payload = await response.json().catch(() => null);
        const success =
          response.ok && (!payload || payload.success === true || payload.success === 'true');

        if (!success) throw new Error('The form service did not accept the message');

        form.reset();
        form.hidden = true;
        successPanel.hidden = false;
        successPanel.setAttribute('tabindex', '-1');
        successPanel.focus({ preventScroll: true });
        successPanel.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'center',
        });
      } catch (error) {
        if (statusMessage) {
          statusMessage.textContent =
            'We couldn’t send your enquiry just now. Please try again, or use the email option below.';
          statusMessage.classList.add('is-error');
        }

        if (fallbackMessage) {
          fallbackMessage.hidden = false;
          fallbackMessage.textContent = 'Send this enquiry directly: ';
          const link = document.createElement('a');
          link.href = buildMailto(data);
          link.textContent = 'email the house';
          fallbackMessage.append(link, document.createTextNode('.'));
        }
      } finally {
        window.clearTimeout(timeout);
        setLoading(false);
      }
    });

    resetButton?.addEventListener('click', () => {
      successPanel.hidden = true;
      form.hidden = false;
      form.reset();
      clearAllErrors();
      $('#name')?.focus();
    });
  }

  /* ---------- Footer year ---------- */

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
