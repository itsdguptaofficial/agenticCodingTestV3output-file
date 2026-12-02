/**
 * Client-side contact form validation.
 * Validates name, email, and message fields before submission.
 */
(function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) {
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = form.querySelector('[name="name"]');
    const emailInput = form.querySelector('[name="email"]');
    const messageInput = form.querySelector('[name="message"]');
    const statusEl = form.querySelector('.form-status');

    let isValid = true;

    const setFieldError = (input, message) => {
      const errorEl = input?.closest('.form-group')?.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = message;
      }
      if (message) {
        isValid = false;
      }
    };

    const nameVal = nameInput?.value.trim() || '';
    const emailVal = emailInput?.value.trim() || '';
    const messageVal = messageInput?.value.trim() || '';

    setFieldError(nameInput, nameVal ? '' : 'Please enter your name.');
    setFieldError(emailInput, emailPattern.test(emailVal) ? '' : 'Please enter a valid email address.');
    setFieldError(messageInput, messageVal.length >= 10 ? '' : 'Please enter at least 10 characters.');

    if (statusEl) {
      statusEl.classList.remove('is-success', 'is-error');
      if (isValid) {
        statusEl.textContent = 'Message validated and ready to send.';
        statusEl.classList.add('is-success');
        form.reset();
      } else {
        statusEl.textContent = 'Please fix the errors above.';
        statusEl.classList.add('is-error');
      }
    }
  });
})();
