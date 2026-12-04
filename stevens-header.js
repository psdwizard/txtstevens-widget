/* stevensauto.com: show the Ford and Lincoln logo in the header instead of the "Schedule Service" badge,
   and under the Stevens logo on phones.
   Remove the script to get the badge back. */
(function () {
  if (window.__saHeader) return;
  window.__saHeader = true;
  var LOGO = 'https://cdn.jsdelivr.net/gh/psdwizard/txtstevens-widget@b713840/img/ford-lincoln.png';
  /* Phones have no badge: show the logo under the Stevens logo. 23px tall keeps the header the same height */
  var css = document.createElement('style');
  css.textContent =
    '[class*="LogoLockup"][class*="__mobile"]>a{display:flex!important;flex-direction:column;align-items:center;gap:3px}' +
    '[class*="LogoLockup"][class*="__mobile"]>a img,[class*="LogoLockup"][class*="__mobile"]>a picture{display:block}' +
    '[class*="LogoLockup"][class*="__mobile"]>a::after{content:"";width:120px;height:23px;background:url(' + LOGO + ') center/contain no-repeat}';
  (document.head || document.documentElement).appendChild(css);
  function swap() {
    var badges = document.querySelectorAll('a[class*="CustomNavBadge"]');
    for (var i = 0; i < badges.length; i++) {
      var a = badges[i], img = a.querySelector('img');
      if (!img) continue;
      var sources = a.querySelectorAll('source');
      for (var j = 0; j < sources.length; j++) if (sources[j].getAttribute('srcset') !== LOGO) {
        sources[j].setAttribute('srcset', LOGO);
        sources[j].setAttribute('type', 'image/png');
      }
      if (img.getAttribute('src') !== LOGO) img.setAttribute('src', LOGO);
      if (img.alt !== 'Ford and Lincoln') img.alt = 'Ford and Lincoln';
      /* 165px is the widest that keeps the full menu on a 1440px screen */
      if (img.style.width !== '165px') { img.style.width = '165px'; img.style.objectFit = 'contain'; }
      if (a.getAttribute('href') !== '/inventory') a.setAttribute('href', '/inventory');
      if (!a.getAttribute('data-sa-logo')) {
        a.setAttribute('data-sa-logo', '1');
        /* The site's own click handler would still go to the service page */
        a.addEventListener('click', function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          location.href = '/inventory';
        }, true);
        img.addEventListener('load', function () { window.dispatchEvent(new Event('resize')); });
      }
    }
  }
  var queued = false;
  function queue() { if (queued) return; queued = true; setTimeout(function () { queued = false; swap(); }, 100); }
  swap();
  new MutationObserver(queue).observe(document.body || document.documentElement, { childList: true, subtree: true });
})();
