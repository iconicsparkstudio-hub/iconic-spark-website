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

  // contact.html?topic=... pre-fills the message
  if (form) {
    try {
      var topic = new URLSearchParams(window.location.search).get('topic');
      if (topic) form.elements['message'].value = 'I am interested in: ' + topic.slice(0, 120) + '\n\n';
    } catch (e) {}
  }

  var y = doc.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
