// Enhance the existing HTML forms without changing their Formspree endpoints.
(function () {
  'use strict';
  document.querySelectorAll('form[data-async-form]').forEach(function (form) {
    var button = form.querySelector('button[type="submit"]');
    var status = document.getElementById(form.dataset.statusId);
    if (!button || !status || typeof fetch !== 'function') return;
    var pending = false;
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (pending) return;
      pending = true;
      var originalText = button.textContent;
      var data = new FormData(form);
      button.disabled = true;
      button.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      status.textContent = 'Sending your details…';
      try {
        var response = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Submission failed');
        form.reset();
        status.textContent = form.dataset.successMessage;
      } catch (_) {
        status.textContent = 'We couldn’t send your details. Please try again or contact us at admin@kincareconnect.co.uk.';
      } finally {
        pending = false;
        button.disabled = false;
        button.textContent = originalText;
        form.removeAttribute('aria-busy');
      }
    });
  });
})();
