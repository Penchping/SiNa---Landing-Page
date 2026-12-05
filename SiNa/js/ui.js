((global) => {
  const MODAL_CONTENT = {
    privacy: {
      title: 'Política de Privacidade (LGPD)',
      paragraphs: [
        'A SiNa trata seus dados pessoais com transparência e segurança, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
        'As informações coletadas no formulário de simulação (nome completo, e-mail, telefone/WhatsApp e tipo de seguro) são utilizadas exclusivamente para elaborar sua proposta personalizada e realizar o contato consultivo solicitado.',
        'Não comercializamos nem compartilhamos seus dados com terceiros não autorizados. Em ambiente publicado, toda transmissão ocorre via protocolo seguro HTTPS com criptografia ponta a ponta.',
      ],
    },
    terms: {
      title: 'Termos de Uso',
      paragraphs: [
        'Ao utilizar a plataforma SiNa para solicitar uma simulação de seguro, você declara que as informações fornecidas são verdadeiras e autoriza o contato de nossos consultores pelos canais informados.',
        'As simulações exibidas e enviadas têm caráter informativo e dependem de análise de perfil e aceite das condições gerais da apólice escolhida.',
        'Você pode solicitar a atualização ou exclusão dos seus dados a qualquer momento por meio da nossa Central de Ajuda.',
      ],
    },
    about: {
      title: 'Sobre Nós',
      paragraphs: [
        'A SiNa nasceu com o propósito de tornar a proteção familiar e financeira mais acessível, humana e transparente.',
        'Unimos tecnologia ágil com atendimento consultivo próximo para ajudar você a escolher planos sob medida com confiança, segurança e tranquilidade.',
      ],
    },
    help: {
      title: 'Central de Ajuda',
      paragraphs: [
        'Precisa de orientação para escolher seu seguro ou acompanhar uma solicitação? Nossa equipe atende de segunda a sexta, das 8h às 20h.',
        'Canais de atendimento: contato@sina.com.br • WhatsApp Consultivo (11) 4000-0000.',
      ],
    },
  };

  function setFieldValidationState(fieldName, errorMessage, markValid = false) {
    const wrapper = document.querySelector(`[data-field="${fieldName}"]`);
    const input = document.getElementById(fieldName);
    const errorEl = document.getElementById(`${fieldName}-error`);
    if (!wrapper || !input || !errorEl) return;

    if (errorMessage) {
      wrapper.classList.add('is-invalid');
      wrapper.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = errorMessage;
    } else {
      wrapper.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      if (markValid && input.value.trim() !== '') {
        wrapper.classList.add('is-valid');
      } else {
        wrapper.classList.remove('is-valid');
      }
    }
  }

  function showFormErrorSummary(message) {
    const summary = document.getElementById('form-error-summary');
    if (!summary) return;
    summary.textContent = message;
    summary.classList.remove('is-hidden');
  }

  function hideFormErrorSummary() {
    const summary = document.getElementById('form-error-summary');
    if (!summary) return;
    summary.textContent = '';
    summary.classList.add('is-hidden');
  }

  function clearAllFieldStates(form) {
    if (!form) return;
    form.querySelectorAll('[data-field]').forEach((wrapper) => {
      wrapper.classList.remove('is-invalid', 'is-valid');
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => {
      el.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    hideFormErrorSummary();
  }

  function showConfirmationView(lead) {
    const landingSections = document.getElementById('landing-sections');
    const confirmationView = document.getElementById('confirmation-view');
    const mobileContactBar = document.getElementById('mobile-contact-bar');
    const confirmedNameEl = document.getElementById('confirmed-name');
    const confirmedDetailsEl = document.getElementById('confirmed-details');

    if (!landingSections || !confirmationView || !confirmedNameEl || !confirmedDetailsEl) {
      return;
    }

    confirmedNameEl.textContent = lead.fullName.trim();
    confirmedDetailsEl.textContent = `${lead.insuranceType} • Contato: ${lead.phone}`;

    landingSections.classList.add('is-hidden');
    if (mobileContactBar) {
      mobileContactBar.classList.add('is-hidden');
    }
    confirmationView.classList.remove('is-hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function hideConfirmationView(form) {
    const landingSections = document.getElementById('landing-sections');
    const confirmationView = document.getElementById('confirmation-view');
    const mobileContactBar = document.getElementById('mobile-contact-bar');

    if (!landingSections || !confirmationView) return;

    confirmationView.classList.add('is-hidden');
    landingSections.classList.remove('is-hidden');
    if (mobileContactBar) {
      mobileContactBar.classList.remove('is-hidden');
    }

    if (form) {
      form.reset();
      const select = form.querySelector('#insuranceType');
      if (select) {
        select.classList.add('is-placeholder');
      }
      clearAllFieldStates(form);
    }
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!toggleBtn || !mobileMenu) return;

    const setMenuOpen = (isOpen) => {
      mobileMenu.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initNavigationAndScroll(form) {
    const setActiveNav = (targetId) => {
      document.querySelectorAll('.nav-link[data-nav-target]').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navTarget === targetId);
      });
    };

    document.querySelectorAll('[data-nav-target], [data-scroll-focus]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        const targetId = trigger.dataset.navTarget || 'planos';
        const focusId = trigger.dataset.scrollFocus;
        const confirmationView = document.getElementById('confirmation-view');

        if (confirmationView && !confirmationView.classList.contains('is-hidden')) {
          event.preventDefault();
          hideConfirmationView(form);
          requestAnimationFrame(() => {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            if (focusId) {
              const input = document.getElementById(focusId);
              if (input) input.focus({ preventScroll: true });
            }
          });
        } else if (focusId) {
          event.preventDefault();
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          setTimeout(() => {
            const input = document.getElementById(focusId);
            if (input) input.focus({ preventScroll: true });
          }, 350);
        }

        if (trigger.dataset.navTarget) {
          setActiveNav(targetId);
        }
      });
    });
  }

  function initInstitutionalModal() {
    const backdrop = document.getElementById('info-modal-backdrop');
    const titleEl = document.getElementById('info-modal-title');
    const bodyEl = document.getElementById('info-modal-body');
    const closeBtn = document.getElementById('info-modal-close');
    if (!backdrop || !titleEl || !bodyEl || !closeBtn) return;

    let lastTrigger = null;

    const closeModal = () => {
      backdrop.classList.add('is-hidden');
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const content = MODAL_CONTENT[btn.dataset.modal];
        if (!content) return;

        lastTrigger = btn;
        titleEl.textContent = content.title;
        bodyEl.innerHTML = '';
        content.paragraphs.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          bodyEl.appendChild(p);
        });

        backdrop.classList.remove('is-hidden');
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !backdrop.classList.contains('is-hidden')) {
        closeModal();
      }
    });
  }

  global.SiNa = global.SiNa || {};
  global.SiNa.ui = {
    setFieldValidationState,
    showFormErrorSummary,
    hideFormErrorSummary,
    clearAllFieldStates,
    showConfirmationView,
    hideConfirmationView,
    initMobileMenu,
    initNavigationAndScroll,
    initInstitutionalModal,
  };
})(window);
