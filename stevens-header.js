/* stevensauto.com: show the Ford and Lincoln logo in the header instead of the "Schedule Service" badge.
   Remove the script to get the badge back. */
(function () {
  if (window.__saHeader) return;
  window.__saHeader = true;
  var LOGO = 'https://cdn.jsdelivr.net/gh/psdwizard/txtstevens-widget@9668714/img/ford-lincoln-header.png';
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
