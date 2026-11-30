/*
 * Cookie consent for Google Tag Manager / Google Analytics.
 *
 * Tag Manager (and with it Google Analytics) is only loaded after the
 * visitor clicks "Accept". The choice is remembered in localStorage.
 * A "Cookie settings" link in the footer lets visitors change their mind.
 */
(function () {
  var GTM_ID = 'GTM-PCPW8NG';
  var STORAGE_KEY = 'flip-cookie-consent'; // 'granted' or 'denied'

  window.dataLayer = window.dataLayer || [];

  function getChoice() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function setChoice(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* ignore */ }
  }

  var gtmLoaded = false;
  function loadTagManager() {
    if (gtmLoaded) return;
    gtmLoaded = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(script);
  }

  // Remove Google Analytics cookies after consent is withdrawn.
  function removeAnalyticsCookies() {
    var host = window.location.hostname;
    var domains = ['', host, '.' + host];
    var parts = host.split('.');
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) {
        domains.forEach(function (domain) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
            (domain ? '; domain=' + domain : '');
        });
      }
    });
  }

  function addStyles() {
    if (document.getElementById('flip-consent-style')) return;
    var style = document.createElement('style');
    style.id = 'flip-consent-style';
    style.textContent =
      '#flip-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;' +
      'max-width:640px;margin:0 auto;padding:16px 20px;background:#1C1C1C;color:#FAFAFA;' +
      'font-family:sans-serif;font-size:15px;line-height:1.5;border-radius:6px;' +
      'box-shadow:0 4px 16px rgba(0,0,0,.3)}' +
      '#flip-consent p{margin:0 0 12px}' +
      '#flip-consent button{margin:0 8px 0 0;padding:8px 16px;font-size:15px;border:0;' +
      'border-radius:4px;cursor:pointer}' +
      '#flip-consent .flip-accept{background:#FAFAFA;color:#1C1C1C}' +
      '#flip-consent .flip-decline{background:transparent;color:#FAFAFA;border:1px solid #FAFAFA}';
    document.head.appendChild(style);
  }

  function hideBanner() {
    var banner = document.getElementById('flip-consent');
    if (banner) banner.parentNode.removeChild(banner);
  }

  function showBanner() {
    if (document.getElementById('flip-consent')) return;
    addStyles();
    var banner = document.createElement('div');
    banner.id = 'flip-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p>This site would like to use Google Analytics (through Google Tag Manager) ' +
      'to see how visitors use it. This places cookies. Analytics only runs if you allow it.</p>' +
      '<button type="button" class="flip-accept">Accept</button>' +
      '<button type="button" class="flip-decline">Decline</button>';
    banner.querySelector('.flip-accept').addEventListener('click', function () {
      setChoice('granted');
      hideBanner();
      loadTagManager();
    });
    banner.querySelector('.flip-decline').addEventListener('click', function () {
      var wasGranted = gtmLoaded;
      setChoice('denied');
      hideBanner();
      removeAnalyticsCookies();
      // Tag Manager cannot be unloaded from a page; reload to stop it.
      if (wasGranted) window.location.reload();
    });
    document.body.appendChild(banner);
  }

  function addSettingsLink() {
    var link = document.createElement('a');
    link.href = '#';
    link.textContent = 'Cookie settings';
    link.addEventListener('click', function (event) {
      event.preventDefault();
      showBanner();
    });
    var footer = document.querySelector('footer .container') || document.querySelector('footer');
    var holder = document.createElement('p');
    holder.appendChild(link);
    (footer || document.body).appendChild(holder);
  }

  // Load Tag Manager right away if the visitor accepted before.
  if (getChoice() === 'granted') loadTagManager();

  function init() {
    addSettingsLink();
    var choice = getChoice();
    if (choice !== 'granted' && choice !== 'denied') showBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
