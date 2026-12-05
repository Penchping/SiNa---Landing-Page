((global) => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NAME_CHARS_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'.-]+$/;

  /**
   * Strips non-digit characters and formats Brazilian landline/WhatsApp numbers.
   * @param {string} rawValue
   * @returns {string}
   */
  function formatBrazilianPhone(rawValue) {
    const digits = String(rawValue || '').replace(/\D/g, '').slice(0, 11);

    if (digits.length === 0) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  /**
   * Validates the lead's full name.
   * @param {string} value
   * @returns {string} Error message or empty string when valid.
   */
  function validateName(value) {
    const trimmed = String(value || '').trim().replace(/\s+/g, ' ');
    if (!trimmed) {
      return 'Informe seu nome completo.';
    }
    if (!NAME_CHARS_REGEX.test(trimmed)) {
      return 'Use apenas letras no campo de nome.';
    }
    const parts = trimmed.split(' ').filter((part) => part.length >= 2);
    if (parts.length < 2 || trimmed.length < 5) {
      return 'Digite seu nome e sobrenome.';
    }
    return '';
  }

  /**
   * Validates e-mail format.
   * @param {string} value
   * @returns {string}
   */
  function validateEmail(value) {
    const trimmed = String(value || '').trim();
    if (!trimmed) {
      return 'Informe seu e-mail.';
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      return 'Informe um e-mail válido (ex: nome@dominio.com).';
    }
    return '';
  }

  /**
   * Validates Brazilian phone/WhatsApp number (10 or 11 digits).
   * @param {string} value
   * @returns {string}
   */
  function validatePhone(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (!digits) {
      return 'Informe seu telefone ou WhatsApp.';
    }
    if (digits.length < 10 || digits.length > 11) {
      return 'Digite um número com DDD válido (10 ou 11 dígitos).';
    }
    if (digits.startsWith('0') || /^(\d)\1+$/.test(digits)) {
      return 'Informe um número de telefone válido.';
    }
    return '';
  }

  /**
   * Validates selected insurance type.
   * @param {string} value
   * @returns {string}
   */
  function validateInsuranceType(value) {
    if (!String(value || '').trim()) {
      return 'Selecione o tipo de seguro desejado.';
    }
    return '';
  }

  /**
   * Runs all validators on the lead capture form payload.
   * @param {{ fullName: string, email: string, phone: string, insuranceType: string }} data
   */
  function validateLeadPayload(data) {
    const errors = {
      fullName: validateName(data.fullName),
      email: validateEmail(data.email),
      phone: validatePhone(data.phone),
      insuranceType: validateInsuranceType(data.insuranceType),
    };

    const invalidFields = Object.keys(errors).filter((key) => Boolean(errors[key]));

    return {
      isValid: invalidFields.length === 0,
      errors,
      firstInvalidField: invalidFields[0] || null,
    };
  }

  global.SiNa = global.SiNa || {};
  global.SiNa.validation = {
    formatBrazilianPhone,
    validateName,
    validateEmail,
    validatePhone,
    validateInsuranceType,
    validateLeadPayload,
  };
})(window);
