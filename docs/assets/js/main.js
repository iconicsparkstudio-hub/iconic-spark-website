(function () {
  var doc = document, root = doc.documentElement;
  root.classList.add('js');

  // Sticky header
  var header = doc.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile nav
  var toggle = doc.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = root.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    doc.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { root.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // YouTube thumbnails: maxres is missing for some uploads (YouTube then serves a 120px stub)
  doc.querySelectorAll('img[data-yt]').forEach(function (img) {
    function check() {
      if (img.naturalWidth && img.naturalWidth <= 120 && !img.dataset.fb) {
        img.dataset.fb = '1';
        img.src = 'https://i.ytimg.com/vi/' + img.dataset.yt + '/hqdefault.jpg';
      }
    }
    if (img.complete) check(); else img.addEventListener('load', check);
  });
  // Any other remote image that fails: drop it so the styled placeholder shows
  doc.querySelectorAll('.thumb img').forEach(function (img) {
    img.addEventListener('error', function () { img.remove(); });
  });

  // Reveal on scroll
  var items = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('is-in'); }); }

  // Video modal
  var modal = doc.getElementById('video-modal');
  if (modal) {
    var frame = modal.querySelector('.modal-frame'), title = modal.querySelector('.modal-title'), lastFocus = null;
    function close() {
      modal.classList.remove('is-open'); frame.innerHTML = '';
      if (lastFocus) lastFocus.focus();
    }
    doc.addEventListener('click', function (e) {
      var t = e.target.closest('[data-video]');
      if (t) {
        e.preventDefault(); lastFocus = t;
        title.textContent = t.getAttribute('data-title') || '';
        frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(t.getAttribute('data-video')) +
          '?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        modal.classList.add('is-open'); modal.querySelector('.modal-close').focus();
      } else if (e.target === modal || e.target.closest('.modal-close')) { close(); }
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
  }

  // Filters
  doc.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var target = doc.querySelector(group.getAttribute('data-filter-group'));
    if (!target) return;
    group.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip'); if (!chip) return;
      group.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('is-on', c === chip); c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      var f = chip.getAttribute('data-filter');
      target.querySelectorAll('[data-cat]').forEach(function (el) {
        el.hidden = !(f === 'all' || el.getAttribute('data-cat').split(' ').indexOf(f) > -1);
      });
    });
  });

  // Contact form -> opens the visitor's mail app with the brief filled in
  var form = doc.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return (form.elements[n].value || '').trim(); };
      var body = 'Name: ' + v('name') + '\nEmail: ' + v('email') + '\nCompany: ' + v('company') +
        '\nProject type: ' + v('type') + '\nBudget: ' + v('budget') + '\n\n' + v('message');
      window.location.href = 'mailto:' + form.getAttribute('data-to') +
        '?subject=' + encodeURIComponent('Project enquiry — ' + (v('company') || v('name'))) +
        '&body=' + encodeURIComponent(body);
      var note = doc.getElementById('form-status');
      if (note) note.textContent = 'Your email app should now be open with the message ready to send. If nothing happened, email us directly at ' + form.getAttribute('data-to') + '.';
    });
  }

  // contact#topic=... (or the older ?topic=...) pre-fills the message
  if (form) {
    try {
      var topic = new URLSearchParams(window.location.search).get('topic');
      var hm = window.location.hash.match(/^#topic=(.*)$/);
      if (hm) topic = decodeURIComponent(hm[1]);
      if (topic) form.elements['message'].value = 'I am interested in: ' + topic.slice(0, 120) + '\n\n';
    } catch (e) {}
  }

  // Continuous scrolling: keep scrolling past the end of a page to open the next one,
  // or scroll up past the top to go back to the end of the previous one.
  var nextEl = doc.querySelector('[data-next]'), prevEl = doc.querySelector('[data-prev]');
  if (nextEl || prevEl) {
    var need = 300, going = false, startY = null, ready = false;
    var acc = { down: 0, up: 0 }, timers = {};
    var els = { down: nextEl, up: prevEl };
    var cameUp = root.classList.contains('is-entering-up');
    var toBottom = function () { window.scrollTo(0, doc.documentElement.scrollHeight); };
    if (cameUp) {
      // arriving from the page after this one: land at the end, where the visitor left off
      try { history.scrollRestoration = 'manual'; } catch (e) {}
      root.style.scrollBehavior = 'auto';
      toBottom(); window.addEventListener('load', function () { toBottom(); root.style.scrollBehavior = ''; });
    }
    setTimeout(function () { ready = true; }, 900); // ignore leftover scroll momentum from the previous page
    var atBottom = function () { return window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 4; };
    var atTop = function () { return window.scrollY <= 0; };
    var blocked = function () { return going || !ready || root.classList.contains('nav-open') || (modal && modal.classList.contains('is-open')); };
    var go = function (dir) {
      if (going || !els[dir]) return; going = true;
      try { sessionStorage.setItem('isx-next', dir === 'up' ? 'up' : '1'); } catch (e) {}
      els[dir].style.setProperty('--p', 1);
      root.classList.add(dir === 'up' ? 'is-leaving-up' : 'is-leaving');
      setTimeout(function () { window.location.href = els[dir].href; }, 560);
    };
    var set = function (dir, v) {
      var el = els[dir]; if (!el) return;
      acc[dir] = Math.max(0, Math.min(need, v));
      el.style.setProperty('--p', acc[dir] / need);
      el.classList.toggle('is-arming', acc[dir] > 0);
      if (acc[dir] >= need) go(dir);
    };
    var decay = function (dir) { clearTimeout(timers[dir]); timers[dir] = setTimeout(function () { if (!going) set(dir, 0); }, 1500); };
    var push = function (dir, amount) { set(dir, acc[dir] + amount); decay(dir); };
    window.addEventListener('wheel', function (e) {
      if (blocked()) return;
      if (e.deltaY > 0) { set('up', 0); if (atBottom()) push('down', Math.min(e.deltaY, 110)); }
      else if (e.deltaY < 0) { set('down', 0); if (atTop()) push('up', Math.min(-e.deltaY, 110)); }
    }, { passive: true });
    window.addEventListener('keydown', function (e) {
      if (blocked() || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
      if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && atBottom()) push('down', 110);
      if ((e.key === 'ArrowUp' || e.key === 'PageUp') && atTop()) push('up', 110);
    });
    window.addEventListener('touchstart', function (e) { startY = (atBottom() || atTop()) ? e.touches[0].clientY : null; }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (blocked() || startY === null) return;
      var dy = startY - e.touches[0].clientY;
      if (dy > 0 && atBottom()) set('down', dy * 2.4);
      else if (dy < 0 && atTop()) set('up', -dy * 2.4);
    }, { passive: true });
    window.addEventListener('touchend', function () { startY = null; if (!going) { set('down', 0); set('up', 0); } });
    [['down', nextEl], ['up', prevEl]].forEach(function (pair) {
      if (pair[1]) pair[1].addEventListener('click', function (e) { e.preventDefault(); go(pair[0]); });
    });
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) { going = false; root.classList.remove('is-leaving', 'is-leaving-up'); set('down', 0); set('up', 0); }
    });
  }

  // Analytics events (only sent when Google Analytics / Clarity are switched on in build.mjs)
  var track = function (name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {}
    try { if (window.clarity) window.clarity('event', name); } catch (e) {}
  };
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('a, button'); if (!a) return;
    var href = a.getAttribute('href') || '', where = a.closest('.fab') ? 'floating' : a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'page';
    if (href.indexOf('tel:') === 0) track('contact_call', { location: where });
    else if (href.indexOf('mailto:') === 0) track('contact_email', { location: where });
    else if (href.indexOf('wa.me') > -1) track('contact_whatsapp', { location: where });
    else if (href.indexOf('contact.html') === 0) track('cta_click', { location: where, label: (a.textContent || '').trim().slice(0, 40) });
    else if (href.indexOf('outsourcing.html') === 0 && a.classList.contains('btn')) track('cta_outsourcing', { location: where });
    else if (a.hasAttribute('data-video')) track('video_play', { video: a.getAttribute('data-title') || a.getAttribute('data-video') });
    else if (a.target === '_blank' && /^https?:/.test(href)) track('outbound_click', { url: href.slice(0, 100) });
  }, true);
  if (form) form.addEventListener('submit', function () { track('lead_form_submit', { type: form.elements['type'].value }); });

  var y = doc.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
