/* Stevens chat loader (chat-1.1.0): picks the chat by browser, not screen size.
   mobile-detect.js decides:
   - mobile browsers (phones and tablets, iPads included) get the TxtStevens "Text Us" widget v1.10.0 at any width;
   - every other browser gets the BDC.AI chat (Dealmatic, dealer 4b0c6291).
   If mobile-detect.js can't load, touch screens get Text Us and everything else gets BDC.AI.
   Replaces the separate "BDC.AI Chat" and "Text Stevens Widget" scripts; turn those off when this is on. */
(function () {
  if (window.__stevensChatLoader) return;
  window.__stevensChatLoader = true;
  var done = false;
  function load(mobile) {
    if (done) return; done = true;
    document.documentElement.classList.add(mobile ? 'mobile-browser' : 'desktop-browser');
    var s = document.createElement('script');
    if (mobile) {
      s.src = 'https://cdn.jsdelivr.net/gh/psdwizard/txtstevens-widget@v1.10.0/txtstevens-widget.js';
    } else {
      if (document.getElementById('bdc-ai-chat')) return;
      s.src = 'https://static.dealmatic.com/static/widget/ai/bdcai-agent.min.js';
      s.type = 'module';
      s.id = 'bdc-ai-chat';
      s.setAttribute('data-dealer-id', '4b0c6291');
      s.setAttribute('data-dealer-name', 'Stevens Ford of Milford');
    }
    s.async = true;
    document.head.appendChild(s);
  }
  function detect() {
    var ua = navigator.userAgent;
    // iPadOS 13+ reports a Mac user agent; a Mac with a touch screen is an iPad.
    var iPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    load(!!new window.MobileDetect(ua).mobile() || iPad);
  }
  function fallback() { load(!!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches)); }
  if (window.MobileDetect) { try { detect(); } catch (e) { fallback(); } return; }
  var md = document.createElement('script');
  md.src = 'https://cdnjs.cloudflare.com/ajax/libs/mobile-detect/1.4.5/mobile-detect.min.js';
  md.integrity = 'sha384-AydkDsrM14VWObEtABxpF0Ac0fMundOJP+zfZ0d5uC1jJ496mOf3agZow70pfwNp';
  md.crossOrigin = 'anonymous';
  md.async = true;
  md.onload = function () { try { detect(); } catch (e) { fallback(); } };
  md.onerror = fallback;
  document.head.appendChild(md);
})();
