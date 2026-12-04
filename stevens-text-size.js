/* Readable small text for stevensauto.com, same font. Remove the script to go back to the original sizes.
   The site's font has short letters (40% of the text size; 51% on bentonnissanofcolumbia.com),
   so these sizes make small text look about as big as it does there. */
(function () {
  if (document.getElementById('sa-text-size')) return;
  var s = document.createElement('style');
  s.id = 'sa-text-size';
  s.textContent = [
    /* 12 to 15px, 14 to 17px, 16 to 19px, 18 to 21px */
    ':root{--font-size-xs:.9375rem!important;--font-size-sm:1.0625rem!important;--font-size-default:1.1875rem!important;--font-size-md:1.3125rem!important}',
    /* Darker gray, and no squeezed letter spacing. Only while the site uses its normal colors. */
    '[style*="--text-secondary:#4d5a6e"],[style*="--text-secondary: #4d5a6e"]{--text-secondary:#333e4f!important;--letter-spacing-sm:0em!important}',
    '[class*="DealOptionCard"][class*="__action"] *{opacity:1!important}',
    /* Top menu: 16px on laptops so every item fits, 18px on wide screens */
    '[class*="GlassNavBar"][class*="__menuList"]{--nav-link-font-size:1rem;--letter-spacing-sm:-.02em!important}',
    '@media(min-width:1600px){[class*="GlassNavBar"][class*="__menuList"]{--nav-link-font-size:1.125rem}}',
    /* Keep "Confirm Availability" and "Get Pre-Qualified" on one line, and the phone, directions and CARFAX row together */
    '[class*="AvailabilityToggle"] [class*="__tabOption"]{--font-size-default:1.0625rem!important;padding-left:4px!important;padding-right:4px!important}',
    '@media(min-width:900px) and (max-width:1199px){[class*="LeadMagnetCard"][class*="__leadMagnet"]{--font-size-sm:1rem!important}[class*="LeadMagnetCard"][class*="__leadMagnet"] .ccc-btn{padding-left:4px!important;padding-right:4px!important;gap:6px!important}}',
    /* Form boxes: keep the small label clear of the value below it */
    '[class*="Input-module"][class*="__floatingLabel"][class*="__filled"]{top:4px!important;font-size:.875rem!important}[class*="Input-module"][class*="__input--floatingLabel"]{font-size:1.125rem!important}',
    /* Phones: "Value your trade" button */
    '@media(max-width:480px){[class*="ToolCTAButton"][class*="__action"]{--font-size-sm:.875rem!important;--font-size-default:1.0625rem!important;--letter-spacing-sm:-.02em!important}}',
    /* Body Fit Finder and Transit Body Codes set their own sizes: draw their letters 15% bigger, drawings excluded */
    '.bf-app,.tc-app,.bf-ref,.tc-learn{font-size-adjust:.46}.bf-app svg,.tc-app svg,.bf-ref svg,.tc-learn svg,.tc-cand__code{font-size-adjust:none}',
    /* On phones their reference text ran off the side of the screen */
    '@media(max-width:900px){.bf-ref__grid>*,.tc-learn__grid>*{min-width:0}}',
    /* Fleet pages: thumbnail links and breadcrumbs */
    '.sa-wt-tile em,.scf-crumb{font-size:17px!important}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(s);
})();
