// Load optional analytics only after the visitor chooses to allow it.
(function () {
  'use strict';
  var key = 'kincare-cookie-consent';
  var choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  var banner = document.getElementById('cookie-banner');
  var accept = document.getElementById('cookie-accept');
  var decline = document.getElementById('cookie-decline');
  if (!banner || !accept || !decline) return;
  var analyticsLoaded = false;
  var settingsTrigger = null;
  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var script = document.createElement('script');
    script.src = '/_vercel/insights/script.js';
    script.async = true;
    document.head.appendChild(script);
  }
  function updatePadding() {
    if (banner.classList.contains('show')) {
      document.body.style.paddingBottom = (banner.offsetHeight + 24) + 'px';
    }
  }
  function showBanner() {
    banner.classList.add('show');
    updatePadding();
  }
  function hideBanner() {
    banner.classList.remove('show');
    document.body.style.paddingBottom = '';
    if (settingsTrigger) {
      settingsTrigger.focus();
      settingsTrigger = null;
    }
  }
  function saveChoice(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    hideBanner();
    if (value === 'all') loadAnalytics();
    // Reload so an already running analytics script is no longer active.
    else if (analyticsLoaded) window.location.reload();
  }
  accept.addEventListener('click', function () { saveChoice('all'); });
  decline.addEventListener('click', function () { saveChoice('essential'); });
  document.querySelectorAll('[data-cookie-settings]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      settingsTrigger = link;
      showBanner();
      decline.focus();
    });
  });
  window.addEventListener('resize', updatePadding);
  // Honour changes made in another tab as well.
  window.addEventListener('storage', function (event) {
    if (event.key !== key) return;
    if (event.newValue === 'all') {
      hideBanner();
      loadAnalytics();
    } else if (analyticsLoaded) {
      window.location.reload();
    } else if (event.newValue === 'essential') {
      hideBanner();
    } else {
      showBanner();
    }
  });
  if (choice === 'all') loadAnalytics();
  else if (choice !== 'essential') showBanner();
})();
