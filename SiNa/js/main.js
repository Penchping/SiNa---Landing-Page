((global) => {
  const { validation, ui } = global.SiNa;

  const FIELD_VALIDATORS = {
    fullName: validation.validateName,
    email: validation.validateEmail,
    phone: validation.validatePhone,
    insuranceType: validation.validateInsuranceType,
  };

  function initLeadForm() {
    const form = document.getElementById('lead-form');
    if (!form) return null;

    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const insuranceSelect = document.getElementById('insuranceType');
    const backButton = document.getElementById('back-to-landing');

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = validation.formatBrazilianPhone(phoneInput.value);
      });
    }

    if (insuranceSelect) {
      insuranceSelect.addEventListener('change', () => {
        insuranceSelect.classList.toggle('is-placeholder', !insuranceSelect.value);
      });
    }

    [fullNameInput, emailInput, phoneInput, insuranceSelect].forEach((control) => {
      if (!control) return;
      const fieldName = control.name;
      const validator = FIELD_VALIDATORS[fieldName];
      if (!validator) return;

      control.addEventListener('blur', () => {
        if (control.value.trim() !== '') {
          ui.setFieldValidationState(fieldName, validator(control.value), true);
        }
      });

      const liveEvent = control.tagName === 'SELECT' ? 'change' : 'input';
      control.addEventListener(liveEvent, () => {
        const wrapper = document.querySelector(`[data-field="${fieldName}"]`);
        if (wrapper && (wrapper.classList.contains('is-invalid') || wrapper.classList.contains('is-valid'))) {
          ui.setFieldValidationState(fieldName, validator(control.value), true);
          ui.hideFormErrorSummary();
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const payload = {
        fullName: fullNameInput ? fullNameInput.value : '',
        email: emailInput ? emailInput.value : '',
        phone: phoneInput ? phoneInput.value : '',
        insuranceType: insuranceSelect ? insuranceSelect.value : '',
      };

      const result = validation.validateLeadPayload(payload);

      Object.entries(result.errors).forEach(([fieldName, message]) => {
        ui.setFieldValidationState(fieldName, message, true);
      });

      if (!result.isValid) {
        ui.showFormErrorSummary('Por favor, corrija os campos destacados antes de enviar sua simulação.');
        const firstInvalidEl = document.getElementById(result.firstInvalidField);
        if (firstInvalidEl) {
          firstInvalidEl.focus();
        }
        return;
      }

      ui.hideFormErrorSummary();
      ui.showConfirmationView(payload);
    });

    if (backButton) {
      backButton.addEventListener('click', () => {
        ui.hideConfirmationView(form);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    return form;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = initLeadForm();
    ui.initMobileMenu();
    ui.initNavigationAndScroll(form);
    ui.initInstitutionalModal();
  });
})(window);
