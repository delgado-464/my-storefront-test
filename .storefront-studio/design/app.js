/* newsletter/oversized-signup */
(function () {
  if (window.__sfOversizedSignupInit) return;
  window.__sfOversizedSignupInit = true;

  function init(root) {
    if (root.dataset.sfInit) return;
    root.dataset.sfInit = '1';
    var form = root.querySelector('.sf-os__form');
    var input = form && form.querySelector('input[type="email"]');
    var btn = form && form.querySelector('button');
    if (!form || !input || !btn) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value)) { input.focus(); return; }
      var span = btn.querySelector('span');
      var original = span ? span.textContent : '';
      if (span) span.textContent = 'Subscribed ✓';
      btn.disabled = true;
      input.disabled = true;
      setTimeout(function () {
        if (span) span.textContent = original;
        btn.disabled = false;
        input.disabled = false;
        input.value = '';
      }, 2400);
    });
  }

  function boot() { document.querySelectorAll('.sf-os').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* product/product-gallery */
(function () {
  if (window.__sfProductGalleryInit) return;
  window.__sfProductGalleryInit = true;

  function init(root) {
    if (root.dataset.sfInit) return;
    root.dataset.sfInit = '1';
    var thumbs = Array.prototype.filter.call(
      root.querySelectorAll('.sf-pg__thumb'),
      function (b) { return !b.classList.contains('sf-pg__thumb--ghost'); }
    );
    var hero = root.querySelector('.sf-pg__hero');
    var captionNo = root.querySelector('.sf-pg__caption-no');
    var prev = root.querySelector('.sf-pg__chev--prev');
    var next = root.querySelector('.sf-pg__chev--next');

    function select(idx, focus) {
      if (idx < 0 || idx >= thumbs.length) return;
      var thumb = thumbs[idx];
      thumbs.forEach(function (t) { t.classList.toggle('sf-pg__thumb--on', t === thumb); });
      var img = thumb.querySelector('img');
      if (hero && img) {
        // Swap to the matching high-res image. Thumbs are 240px; hero is ~1400px.
        var src = img.getAttribute('src') || '';
        hero.src = src.replace(/w=\d+/, 'w=1400');
        hero.alt = img.alt || hero.alt;
      }
      if (captionNo) captionNo.textContent = 'View ' + (idx + 1) + ' / ' + thumbs.length;
      if (focus) thumb.focus();
      root.__sfPgIdx = idx;
    }

    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () { select(i, false); });
    });

    if (prev) prev.addEventListener('click', function () {
      var i = (root.__sfPgIdx == null ? 0 : root.__sfPgIdx);
      select((i - 1 + thumbs.length) % thumbs.length, false);
    });
    if (next) next.addEventListener('click', function () {
      var i = (root.__sfPgIdx == null ? 0 : root.__sfPgIdx);
      select((i + 1) % thumbs.length, false);
    });

    root.__sfPgIdx = thumbs.findIndex(function (t) { return t.classList.contains('sf-pg__thumb--on'); });
    if (root.__sfPgIdx < 0) root.__sfPgIdx = 0;
  }

  function boot() { document.querySelectorAll('.sf-pg').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();