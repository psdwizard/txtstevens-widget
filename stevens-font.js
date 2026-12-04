/* Font and text size for stevensauto.com. Remove the script to go back to the site's own font. */
(function () {
  if (document.getElementById('sa-font')) return;
  var s = document.createElement('style');
  s.id = 'sa-font';
  s.textContent = '[style*="--header-font: brandon-grotesque"]{font-family:nissanbrand,Arial,sans-serif!important;--typography-font-family:nissanbrand!important;--mdc-typography-font-family:nissanbrand!important;--header-font:nissanbrand!important}.scf,.sa-quote,.sup,#sa-txt,#sa-txt *{font-family:var(--typography-font-family,nissanbrand),Arial,sans-serif!important}:root{--font-size-xs:.875rem!important;--font-size-sm:1rem!important;--font-size-default:1.0625rem!important}[class*="SideScroller"][class*="__viewport"][class*="CardBadges"]{overflow-x:auto!important;scrollbar-width:none!important}[class*="ToolCTAButton"][class*="__action"]{--font-size-sm:.875rem!important;gap:12px}';
  (document.head || document.documentElement).appendChild(s);
})();
