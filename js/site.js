/*
  Shared header, footer, line icons and EN/SV switch for every page.

  Include it as the first thing inside <body>:
    <script src="js/site.js" data-root="./" data-page="home"></script>
  data-root:  path from the page to the site root ("./" or "../")
  data-page:  home | guide | privacy | terms  (marks the current nav link)

  The header is written in place, so it shows without a flash.
  The footer is appended when the page has loaded.
*/
(function () {
  var script = document.currentScript;
  var root = script.getAttribute('data-root') || './';
  var page = script.getAttribute('data-page') || '';
  var body = document.body;

  /* ---------- Language ---------- */
  var saved = null;
  try { saved = localStorage.getItem('bs-lang'); } catch (e) {}
  var browserSv = (navigator.language || '').toLowerCase().indexOf('sv') === 0;
  var lang = saved === 'sv' || saved === 'en' ? saved : (browserSv ? 'sv' : 'en');
  body.classList.remove('lang-en', 'lang-sv');
  body.classList.add('lang-' + lang);
  document.documentElement.lang = lang;

  function setLang(next) {
    lang = next;
    body.classList.remove('lang-en', 'lang-sv');
    body.classList.add('lang-' + next);
    document.documentElement.lang = next;
    try { localStorage.setItem('bs-lang', next); } catch (e) {}
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === next));
    }
  }
  window.setLang = setLang;

  /* ---------- Icons (24px grid, line style like SF Symbols) ---------- */
  var icons = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v10.5a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    dumbbell: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
    chart: '<path d="M5 20v-6M12 20V5M19 20v-9"/>',
    person: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.4 18.2a7 7 0 0 1 11.2 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.2"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V10M10 2.5h4M12 2.5V6"/>',
    trend: '<path d="m3.5 17 6-6 4 4 7-7"/><path d="M15 8h5.5v5.5"/>',
    figure: '<circle cx="12" cy="4.5" r="2"/><path d="M5.5 9.5h13M12 9.5v4.5M12 14l-3.5 6.5M12 14l3.5 6.5"/>',
    bars: '<path d="M4 20.5h16"/><rect x="5" y="12" width="4" height="6" rx="1.2"/><rect x="10" y="8" width="4" height="10" rx="1.2"/><rect x="15" y="4.5" width="4" height="13.5" rx="1.2"/>',
    moon: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',
    cloud: '<path d="M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.6A3.3 3.3 0 0 0 7 18.5z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
    upload: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5"/>',
    download: '<path d="M12 3.5V15M7.5 10.5 12 15l4.5-4.5"/><path d="M5 15.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3.5"/>',
    book: '<path d="M4.5 19V5.5a2 2 0 0 1 2-2h13v14h-13a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/>',
    doc: '<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-10z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h4.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    chevron: '<path d="m9.5 6 6 6-6 6"/>',
    back: '<path d="m14.5 6-6 6 6 6"/>',
    sparkle: '<path d="M12 3.5 13.8 9 19.5 11l-5.7 2L12 18.5 10.2 13 4.5 11l5.7-2z"/><path d="M18.5 16.5v4M16.5 18.5h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.9-1.1 1.6v.4M12 16.8h.01"/>',
    list: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />',
    pencil: '<path d="M4.5 19.5h4l10-10-4-4-10 10z"/><path d="m13 7 4 4"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    flame: '<path d="M12 3.5c.8 3.2 5 5.4 5 10a5 5 0 0 1-10 0c0-2 .9-3.4 2-4.5.4 1.4 1.4 2.4 2.5 2.4 0-2.8-.6-5.2.5-7.9z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    note: '<rect x="5" y="4" width="14" height="16.5" rx="2.5"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
    swipe: '<path d="M20 8H8.5M11.5 5 8.5 8l3 3"/><path d="M4 16h11.5M12.5 13l3 3-3 3"/>',
    shield: '<path d="M12 3.5 19 6v6c0 4.2-3 7.4-7 8.5-4-1.1-7-4.3-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">';
  for (var name in icons) {
    sprite += '<symbol id="i-' + name + '" viewBox="0 0 24 24">' + icons[name] + '</symbol>';
  }
  sprite += '</svg>';

  function t(en, sv) {
    return '<span data-lang="en">' + en + '</span><span data-lang="sv">' + sv + '</span>';
  }

  /* ---------- Header ---------- */
  var nav = [
    { id: 'home', href: 'index.html', en: 'Home', sv: 'Hem' },
    { id: 'guide', href: 'pages/instruction.html', en: 'Guide', sv: 'Guide' },
    { id: 'privacy', href: 'pages/privacy.html', en: 'Privacy', sv: 'Integritet' },
    { id: 'terms', href: 'pages/TermsAndCondition.html', en: 'Terms', sv: 'Villkor' },
    { id: 'contact', href: 'index.html#contact', en: 'Contact', sv: 'Kontakt' }
  ];

  var links = '';
  for (var i = 0; i < nav.length; i++) {
    var item = nav[i];
    var current = item.id === page ? ' aria-current="page"' : '';
    links += '<a href="' + root + item.href + '"' + current + '>' + t(item.en, item.sv) + '</a>';
  }

  var header =
    sprite +
    '<a class="skip-link" href="#main">' + t('Skip to content', 'Hoppa till innehållet') + '</a>' +
    '<header class="site-header">' +
      '<div class="container bar">' +
        '<a class="brand" href="' + root + 'index.html">' +
          '<img src="' + root + 'images/AppIcon.png" alt="" width="36" height="36">Bear Strength' +
        '</a>' +
        '<nav class="site-nav" aria-label="Main">' + links + '</nav>' +
        '<div class="segmented" role="group" aria-label="Language / Språk">' +
          '<button type="button" data-set-lang="en" aria-pressed="' + (lang === 'en') + '" lang="en">EN</button>' +
          '<button type="button" data-set-lang="sv" aria-pressed="' + (lang === 'sv') + '" lang="sv">SV</button>' +
        '</div>' +
      '</div>' +
    '</header>';

  script.insertAdjacentHTML('beforebegin', header);

  /* ---------- Footer ---------- */
  var year = new Date().getFullYear();
  var footer =
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="inner">' +
          '<a class="brand" href="' + root + 'index.html">' +
            '<img src="' + root + 'images/AppIcon.png" alt="" width="36" height="36">Bear Strength' +
          '</a>' +
          '<nav class="links" aria-label="Footer">' +
            '<a href="https://apps.apple.com/app/id6759566683">App Store</a>' +
            '<a href="' + root + 'pages/instruction.html">' + t('Guide', 'Guide') + '</a>' +
            '<a href="' + root + 'pages/privacy.html">' + t('Privacy', 'Integritet') + '</a>' +
            '<a href="' + root + 'pages/TermsAndCondition.html">' + t('Terms', 'Villkor') + '</a>' +
            '<a href="mailto:bjorn.sterling@gmail.com">' + t('Contact', 'Kontakt') + '</a>' +
          '</nav>' +
          '<small>© ' + year + ' Björn Sterling</small>' +
        '</div>' +
      '</div>' +
    '</footer>';

  function finish() {
    body.insertAdjacentHTML('beforeend', footer);
    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-set-lang]');
      if (button) setLang(button.getAttribute('data-set-lang'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', finish);
  } else {
    finish();
  }
})();
