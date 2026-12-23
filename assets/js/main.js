/* =========================================================
   المصطفى للأثاث ببورسعيد — main.js
   ========================================================= */
(function () {
  'use strict';

  var S = window.SITE;
  var CATS = window.CATEGORIES;
  var PRODUCTS = window.PRODUCTS;
  var OFFERS = window.OFFERS;
  var WHY = window.WHY;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var nf = new Intl.NumberFormat('en-US');
  var money = function (n) { return nf.format(n) + ' جنيه'; };

  function catName(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name;
    return '';
  }

  /* ---------- analytics queue (جاهز للبيكسل وGA4) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(event, data) {
    try {
      window.dataLayer.push(Object.assign({ event: event, page: 'mostafa-furniture' }, data || {}));
      if (typeof window.fbq === 'function') window.fbq('trackCustom', event, data || {});
    } catch (e) { /* لا تعطّل الصفحة */ }
  }

  /* ---------- UTM ---------- */
  var utm = (function () {
    var q = new URLSearchParams(location.search), o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      if (q.get(k)) o[k] = q.get(k);
    });
    return o;
  })();

  /* ---------- WhatsApp ---------- */
  function wa(text) {
    return 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text || S.waDefault);
  }
  function waProduct(p) {
    return wa('مرحبًا المصطفى للأثاث، أريد الاستفسار عن ' + p.name + ' (' + catName(p.cat) + ').');
  }
  function waCat(c) {
    return wa('مرحبًا المصطفى للأثاث، أريد الاستفسار عن قسم ' + c.name + '.');
  }

  /* ---------- categories ---------- */
  function renderCats() {
    var host = $('#cats');
    if (!host) return;
    host.innerHTML = CATS.map(function (c, i) {
      return '' +
        '<div class="cat" role="group">' +
          '<img src="' + c.img + '" alt="' + c.name + ' — صورة توضيحية" loading="lazy" width="900" height="600">' +
          '<span class="cat__num">' + (i + 1) + '</span>' +
          '<div class="cat__body">' +
            '<h3>' + c.name + '</h3>' +
            '<p>' + c.short + '</p>' +
            '<button class="cat__link" type="button" data-cat-jump="' + c.id + '">' +
              'شوف القطع' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  /* ---------- filters ---------- */
  var activeCat = 'all';
  function renderFilters() {
    var host = $('#filters');
    if (!host) return;
    var items = [{ id: 'all', name: 'الكل' }].concat(CATS.map(function (c) { return { id: c.id, name: c.name }; }));
    host.innerHTML = items.map(function (c) {
      return '<button class="chip' + (c.id === activeCat ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (c.id === activeCat) + '" data-filter="' + c.id + '">' + c.name + '</button>';
    }).join('');
  }

  /* ---------- products ---------- */
  function renderProducts() {
    var host = $('#products-grid');
    if (!host) return;
    var list = PRODUCTS.filter(function (p) { return activeCat === 'all' || p.cat === activeCat; });
    host.innerHTML = list.map(function (p) {
      var off = p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
      return '' +
        '<article class="card" data-id="' + p.id + '">' +
          '<button class="card__media" type="button" data-open="' + p.id + '" aria-label="تفاصيل ' + p.name + '">' +
            '<img src="' + p.img + '" alt="' + p.name + ' — صورة توضيحية" loading="lazy" width="800" height="600">' +
            '<span class="card__tag">صورة توضيحية</span>' +
          '</button>' +
          '<div class="card__body">' +
            '<span class="card__cat">' + catName(p.cat) + '</span>' +
            '<h3 class="card__title">' + p.name + '</h3>' +
            '<p class="card__desc">' + p.desc + '</p>' +
            '<div class="price">' +
              '<span class="price__now">' + money(p.price) + '</span>' +
              (p.old ? '<span class="price__old">' + money(p.old) + '</span>' : '') +
              '<span class="price__sample">سعر تجريبي</span>' +
            '</div>' +
            '<div class="card__foot">' +
              '<a class="btn btn--wa btn--sm" href="' + waProduct(p) + '" target="_blank" rel="noopener" data-track="WhatsAppClick" data-item="' + p.id + '">اسأل على واتساب</a>' +
              '<button class="card__more" type="button" data-open="' + p.id + '" aria-label="تفاصيل أكتر">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  /* ---------- offers ---------- */
  function renderOffers() {
    var host = $('#offers-grid');
    if (!host) return;
    host.innerHTML = OFFERS.map(function (o) {
      var off = Math.round((1 - o.price / o.old) * 100);
      return '' +
        '<article class="offer">' +
          '<div class="offer__media">' +
            '<img src="' + o.img + '" alt="' + o.name + ' — صورة توضيحية" loading="lazy" width="800" height="600">' +
            '<span class="offer__disc">-' + off + '%</span>' +
            '<span class="offer__sample">عرض تجريبي</span>' +
          '</div>' +
          '<div class="offer__body">' +
            '<h3>' + o.name + '</h3>' +
            '<p>' + o.desc + '</p>' +
            '<div class="price">' +
              '<span class="price__now">' + money(o.price) + '</span>' +
              '<span class="price__old">' + money(o.old) + '</span>' +
            '</div>' +
            '<span class="offer__meta">تاريخ الانتهاء: يُحدد من المعرض</span>' +
            '<a class="btn btn--yellow btn--sm" href="' + wa('مرحبًا المصطفى للأثاث، أريد الاستفسار عن ' + o.name + '.') + '" target="_blank" rel="noopener" data-track="WhatsAppClick">اسأل عن العرض</a>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  /* ---------- why ---------- */
  var whyIcons = [
    '<path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
    '<path d="M4 11V8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V11"/><path d="M3 11h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z"/><path d="M7 18v3M17 18v3"/>',
    '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.1A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"/>',
    '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2Z"/>'
  ];
  function renderWhy() {
    var host = $('#why-grid');
    if (!host) return;
    host.innerHTML = WHY.map(function (w, i) {
      return '' +
        '<div class="why__item">' +
          '<div class="why__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + whyIcons[i % whyIcons.length] + '</svg></div>' +
          '<h3>' + w.t + '</h3>' +
          '<p>' + w.d + '</p>' +
        '</div>';
    }).join('');
  }

  /* ---------- modal ---------- */
  var modal = $('#modal');
  var lastFocus = null;
  function openProduct(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal) return;
    lastFocus = document.activeElement;
    $('#modalImg').src = p.img;
    $('#modalImg').alt = p.name + ' — صورة توضيحية';
    $('#modalCat').textContent = catName(p.cat);
    $('#modalTitle').textContent = p.name;
    $('#modalDesc').textContent = p.desc;
    $('#modalSpecs').innerHTML = p.specs.map(function (s) {
      return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>';
    }).join('');
    $('#modalPrice').textContent = money(p.price);
    $('#modalOld').textContent = p.old ? money(p.old) : '';
    $('#modalWa').href = waProduct(p);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#modalClose').focus();
    track('ViewContent', { content_ids: [p.id], content_name: p.name, value: p.price, currency: 'EGP' });
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- form ---------- */
  var form = $('#leadForm');
  var formWrap = $('#formWrap');
  var formDone = $('#formDone');
  var leadText = '';

  function setInvalid(field, bad) {
    var wrap = field.closest('.field');
    if (wrap) wrap.classList.toggle('is-invalid', bad);
  }
  function egyptPhone(v) {
    var d = (v || '').replace(/[\s\-()]/g, '');
    if (/^[٠-٩]+$/.test(d)) d = d.replace(/[٠-٩]/g, function (x) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(x)); });
    if (d.indexOf('+20') === 0) d = '0' + d.slice(3);
    if (d.indexOf('0020') === 0) d = '0' + d.slice(4);
    if (d.indexOf('20') === 0 && d.length === 12) d = '0' + d.slice(2);
    return /^01[0125][0-9]{8}$/.test(d) ? d : null;
  }

  function buildLead() {
    var name = $('#fName').value.trim();
    var phone = egyptPhone($('#fPhone').value);
    var type = $('#fType').value;
    var product = $('#fProduct').value.trim();
    var budget = $('#fBudget').value.trim();
    var area = $('#fArea').value.trim();
    var notes = $('#fNotes').value.trim();
    var when = new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' });

    var lines = ['مرحبًا المصطفى للأثاث، أريد الاستفسار عن الأثاث:'];
    lines.push('• الاسم: ' + name);
    lines.push('• التليفون: ' + phone);
    lines.push('• نوع الأثاث: ' + catName(type));
    if (product) lines.push('• القطعة: ' + product);
    if (budget) lines.push('• الميزانية التقريبية: ' + budget + ' جنيه');
    lines.push('• المحافظة والمنطقة: ' + area);
    if (notes) lines.push('• تفاصيل: ' + notes);
    lines.push('• وقت الإرسال: ' + when);
    if (utm.utm_source) lines.push('• المصدر: ' + utm.utm_source + (utm.utm_campaign ? ' / ' + utm.utm_campaign : ''));
    return lines.join('\n');
  }

  function submitLead(e) {
    e.preventDefault();
    var ok = true;
    var name = $('#fName'), phone = $('#fPhone'), type = $('#fType'), area = $('#fArea');

    if (!name.value.trim() || name.value.trim().length < 2) { setInvalid(name, true); ok = false; } else setInvalid(name, false);
    if (!egyptPhone(phone.value)) { setInvalid(phone, true); ok = false; } else setInvalid(phone, false);
    if (!type.value) { setInvalid(type, true); ok = false; } else setInvalid(type, false);
    if (!area.value.trim()) { setInvalid(area, true); ok = false; } else setInvalid(area, false);

    if (!ok) {
      var bad = document.querySelector('.field.is-invalid input, .field.is-invalid select');
      if (bad) bad.focus();
      track('LeadFormError');
      return;
    }

    leadText = buildLead();
    $('#sendWa').href = wa(leadText);
    formWrap.style.display = 'none';
    formDone.classList.add('is-on');
    track('Lead', { value: 0, currency: 'EGP', content_category: catName(type.value) });
    toast('جهزنا استفسارك — اضغط على زرار واتساب');
    try { localStorage.setItem('mostafa_lead', JSON.stringify({ t: Date.now(), text: leadText })); } catch (err) {}
  }

  function resetLead() {
    formDone.classList.remove('is-on');
    formWrap.style.display = '';
    track('LeadFormStart');
  }

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 4200);
  }

  /* ---------- header + nav ---------- */
  function headScroll() {
    var h = $('#siteHead');
    if (!h) return;
    h.classList.toggle('is-stuck', window.scrollY > 12);
  }
  function bindNav() {
    var burger = $('#burger'), nav = $('#mobileNav'), close = $('#mobileClose');
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      nav.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (burger && nav) {
      burger.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
      if (close) close.addEventListener('click', function () { setOpen(false); });
      nav.addEventListener('click', function (e) {
        if (e.target === nav || e.target.closest('a')) setOpen(false);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false); closeModal(); }
    });
  }

  /* ---------- reveal ---------- */
  function reveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- events ---------- */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var openBtn = e.target.closest('[data-open]');
      if (openBtn) { openProduct(openBtn.getAttribute('data-open')); return; }

      var jump = e.target.closest('[data-cat-jump]');
      if (jump) {
        var id = jump.getAttribute('data-cat-jump');
        activeCat = id;
        renderFilters();
        renderProducts();
        var target = $('#products');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        track('CategoryClick', { category: id });
        return;
      }

      var chip = e.target.closest('[data-filter]');
      if (chip) {
        activeCat = chip.getAttribute('data-filter');
        renderFilters();
        renderProducts();
        track('FilterCategory', { category: activeCat });
        return;
      }

      var trk = e.target.closest('[data-track]');
      if (trk) {
        track(trk.getAttribute('data-track'), {
          item: trk.getAttribute('data-item') || undefined,
          utm_source: utm.utm_source || undefined
        });
      }
    });

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.id === 'modalClose') closeModal();
      });
    }

    if (form) {
      form.addEventListener('submit', submitLead);
      form.addEventListener('focusin', function once() {
        track('LeadFormStart');
        form.removeEventListener('focusin', once);
      });
      $$('#leadForm input, #leadForm select').forEach(function (el) {
        el.addEventListener('input', function () {
          var w = el.closest('.field');
          if (w) w.classList.remove('is-invalid');
        });
      });
    }
    var reset = $('#formReset');
    if (reset) reset.addEventListener('click', resetLead);

    window.addEventListener('scroll', headScroll, { passive: true });
  }

  /* ---------- init ---------- */
  function init() {
    renderCats();
    renderFilters();
    renderProducts();
    renderOffers();
    renderWhy();

    var sel = $('#fType');
    if (sel) {
      CATS.forEach(function (c) {
        var o = document.createElement('option');
        o.value = c.id; o.textContent = c.name;
        sel.appendChild(o);
      });
    }

    bindNav();
    bindEvents();
    reveal();
    headScroll();

    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();

    /* كل أزرار الواتساب العامة */
    $$('[data-wa="default"]').forEach(function (a) { a.href = wa(); });

    track('PageView');
    var total = document.documentElement.scrollHeight;
    window.addEventListener('scroll', function once() {
      if (window.scrollY > 300) {
        track('Engaged');
        window.removeEventListener('scroll', once);
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
