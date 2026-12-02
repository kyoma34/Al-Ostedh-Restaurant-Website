/* ==========================================================================
   Al-Ostedh — language switching (FR / EN / AR + RTL), menu tabs,
   mobile navigation, live open/closed badge, scroll reveal.
   ========================================================================== */
(function () {
  'use strict';

  var I18N = window.OSTEDH_I18N;
  var MENU = window.OSTEDH_MENU;
  var HOURS = window.OSTEDH_HOURS;
  var LANGS = ['fr', 'en', 'ar'];
  var STORAGE_KEY = 'ostedh-lang';

  var state = { lang: 'fr', cat: MENU[0].id };

  /* ---------- storage (never required for the page to work) ---------- */
  function readLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }
  function detectLang() {
    var saved = readLang();
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : 'fr';
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.fr;
    return dict[key] != null ? dict[key] : (I18N.fr[key] || '');
  }

  /* ---------- apply language ---------- */
  function applyLang(lang) {
    state.lang = lang;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    // Only our own dictionary strings are used here (they contain a <span class="script">).
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    syncNavToggleLabel();
    renderMenu();
    updateStatus();
  }

  /* ---------- menu ---------- */
  var tabsEl = document.getElementById('menu-tabs');
  var panelsEl = document.getElementById('menu-panels');

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function drawing(id) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'draw');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }
  // Tunisian style: 9,500 DT (FR/AR) · 9.500 DT (EN)
  function amount(p) {
    var s = p.toFixed(3);
    return state.lang === 'en' ? s : s.replace('.', ',');
  }
  function price(p) {
    return amount(p) + ' ' + t('currency');
  }

  function renderMenu() {
    if (!tabsEl || !panelsEl) return;
    var lang = state.lang;
    tabsEl.textContent = '';
    panelsEl.textContent = '';

    MENU.forEach(function (cat) {
      var selected = cat.id === state.cat;
      var tab = el('button', {
        type: 'button', role: 'tab', 'class': 'menu-tab',
        id: 'tab-' + cat.id, 'aria-controls': 'panel-' + cat.id,
        'aria-selected': String(selected), tabindex: selected ? '0' : '-1',
        'data-cat': cat.id
      }, [
        el('span', { text: cat.name[lang] }),
        lang !== 'ar' && cat.name.ar !== cat.name[lang] ? el('span', { 'class': 'tab-ar', lang: 'ar', 'aria-hidden': 'true', text: cat.name.ar }) : null
      ]);
      tabsEl.appendChild(tab);

      var items = el('ul', { 'class': 'menu-items' }, cat.items.map(function (it) {
        var name = el('span', { 'class': 'item-name', text: it.n[lang] });
        if (it.badge) {
          name.appendChild(el('span', {
            'class': 'badge' + (it.badge === 'new' ? ' badge-new' : ''),
            text: t(it.badge === 'new' ? 'menu.new' : 'menu.signature')
          }));
        }
        var row = [name];
        if (typeof it.p === 'number') {
          row.push(el('span', { 'class': 'item-leader', 'aria-hidden': 'true' }));
          row.push(el('span', { 'class': 'item-price', dir: 'ltr', text: price(it.p) }));
        }
        var sizes = null;
        if (it.sizes) {
          sizes = el('ul', { 'class': 'item-sizes' }, ['size.m', 'size.b', 'size.x'].map(function (key, i) {
            return it.sizes[i] == null ? null : el('li', null, [
              el('span', { 'class': 'size-label', text: t(key) }),
              el('span', { 'class': 'item-price', dir: 'ltr', text: price(it.sizes[i]) })
            ]);
          }));
        }
        return el('li', { 'class': 'menu-item' }, [
          el('div', { 'class': 'item-row' }, row),
          it.d ? el('p', { 'class': 'item-desc', text: it.d[lang] }) : null,
          sizes
        ]);
      }));

      var visual = cat.photo
        ? el('img', { 'class': 'feature-photo', src: cat.photo, alt: '', width: '720', height: '792', loading: 'lazy' })
        : drawing(cat.draw);
      var feature = el('div', { 'class': 'menu-feature' + (cat.photo ? ' has-photo' : '') }, [
        visual,
        el('h3', { text: cat.name[lang] }),
        lang !== 'ar' ? el('p', { 'class': 'feature-ar', lang: 'ar', text: cat.name.ar }) : null,
        el('p', { text: cat.tag[lang] })
      ]);

      var panel = el('div', {
        role: 'tabpanel', 'class': 'menu-panel', id: 'panel-' + cat.id,
        'aria-labelledby': 'tab-' + cat.id, tabindex: '0'
      }, [feature, items]);
      if (!selected) panel.hidden = true;
      panelsEl.appendChild(panel);
    });
  }

  function selectCat(id, focus) {
    if (id === state.cat && !focus) return;
    state.cat = id;
    tabsEl.querySelectorAll('[role="tab"]').forEach(function (tab) {
      var on = tab.getAttribute('data-cat') === id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    panelsEl.querySelectorAll('[role="tabpanel"]').forEach(function (p) {
      var on = p.id === 'panel-' + id;
      p.hidden = !on;
      p.classList.remove('is-entering');
      if (on) { void p.offsetWidth; p.classList.add('is-entering'); }
    });
  }

  if (tabsEl) {
    tabsEl.addEventListener('click', function (e) {
      var tab = e.target.closest('[role="tab"]');
      if (tab) selectCat(tab.getAttribute('data-cat'));
    });
    tabsEl.addEventListener('keydown', function (e) {
      var keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (keys.indexOf(e.key) < 0) return;
      e.preventDefault();
      var ids = MENU.map(function (c) { return c.id; });
      var i = ids.indexOf(state.cat);
      var rtl = document.documentElement.dir === 'rtl';
      var next = e.key === 'Home' ? 0 : e.key === 'End' ? ids.length - 1
        : (e.key === 'ArrowRight') !== rtl ? (i + 1) % ids.length : (i - 1 + ids.length) % ids.length;
      selectCat(ids[next], true);
    });
  }

  // Category tiles jump straight to their tab
  document.querySelectorAll('[data-cat-link]').forEach(function (link) {
    link.addEventListener('click', function () { selectCat(link.getAttribute('data-cat-link')); });
  });

  /* ---------- language buttons ---------- */
  document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang === state.lang) return;
      saveLang(lang);
      applyLang(lang);
    });
  });

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  function syncNavToggleLabel() {
    if (!toggle) return;
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-label', t(open ? 'nav.toggleClose' : 'nav.toggle'));
  }
  function setNav(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    syncNavToggleLabel();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', function (m) { if (m.matches) setNav(false); });
  }

  /* ---------- open / closed badge (Tunis time) ---------- */
  function toMinutes(hhmm) { var p = hhmm.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function tunisMinutes() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Tunis', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var h = 0, m = 0;
      parts.forEach(function (p) { if (p.type === 'hour') h = +p.value % 24; if (p.type === 'minute') m = +p.value; });
      return h * 60 + m;
    } catch (e) {
      var d = new Date(); return (d.getUTCHours() + 1) % 24 * 60 + d.getUTCMinutes(); // Tunis = UTC+1
    }
  }
  function updateStatus() {
    var now = tunisMinutes(), open = toMinutes(HOURS.open), close = toMinutes(HOURS.close);
    var isOpen = close < open ? (now >= open || now < close) : (now >= open && now < close);
    document.querySelectorAll('[data-status]').forEach(function (chip) {
      chip.classList.toggle('is-closed', !isOpen);
      var txt = chip.querySelector('[data-status-text]');
      if (txt) txt.textContent = isOpen ? t('status.open') : t('status.closed').replace('{open}', HOURS.open);
    });
  }
  setInterval(updateStatus, 60 * 1000);

  /* ---------- Glovo links ---------- */
  document.querySelectorAll('[data-glovo]').forEach(function (a) { a.href = window.OSTEDH_GLOVO_URL; });
  var PRESTO = window.OSTEDH_PRESTO || {};
  document.querySelectorAll('[data-presto]').forEach(function (a) { if (PRESTO.web) a.href = PRESTO.web; });
  document.querySelectorAll('[data-presto-android]').forEach(function (a) { if (PRESTO.android) a.href = PRESTO.android; });
  document.querySelectorAll('[data-presto-ios]').forEach(function (a) { if (PRESTO.ios) a.href = PRESTO.ios; });

  /* ---------- active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['menu', 'story', 'gallery', 'visit'].forEach(function (id) {
      var s = document.getElementById(id); if (s) sectionObs.observe(s);
    });

    /* ---------- reveal on scroll ---------- */
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObs.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (n) { revealObs.observe(n); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('is-visible'); });
  }

  /* ---------- go ---------- */
  applyLang(detectLang());
})();
