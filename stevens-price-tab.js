/* stevensauto.com: open vehicle prices on a chosen tab from the link.
   ?tab=finance or ?tab=lease, e.g. https://stevensauto.com/cars/new-ford?tab=finance
   Vehicles without that tab stay on Price. Links without ?tab= are not affected. */
(function () {
  if (window.__saPriceTab) return;
  window.__saPriceTab = true;
  var want = (new URLSearchParams(location.search).get('tab') || '').toLowerCase();
  if (want !== 'finance' && want !== 'lease') return;
  var path = location.pathname, done = new WeakSet(), tries = new WeakMap();
  function run() {
    /* Only on the page the link opened; filters may drop ?tab= from the address */
    if (location.pathname !== path) return;
    document.querySelectorAll('[role="tablist"][class*="DetailedPricing"]').forEach(function (list) {
      if (done.has(list)) return;
      var tab = [].find.call(list.querySelectorAll('[role="tab"]'), function (t) { return t.textContent.trim().toLowerCase() === want; });
      if (!tab) return;
      if (tab.getAttribute('aria-selected') === 'true') { done.add(list); return; }
      var n = tries.get(list) || 0;
      if (n > 40) return;
      tries.set(list, n + 1);
      tab.click();
    });
  }
  /* Once a visitor picks a tab, leave that vehicle alone */
  document.addEventListener('click', function (e) {
    var list = e.isTrusted && e.target.closest && e.target.closest('[role="tablist"]');
    if (list) done.add(list);
  }, true);
  run();
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
  /* Clicks made before the page is ready do nothing, so try again for a while */
  var left = 40, timer = setInterval(function () { run(); if (!--left) clearInterval(timer); }, 250);
})();
