/* ==========================================================
   ANIMASI UNIVERSAL A2 STORE (pasangan animasi.css)
   - Elemen muncul halus saat di-scroll
   - Kartu produk yang dibuat ulang (filter/cari) ikut dianimasikan
   - Perpindahan antar halaman dengan fade
   ========================================================== */
(function () {
  'use strict';

  var kurangiGerak = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (kurangiGerak || !('IntersectionObserver' in window)) return;

  /* [selector, efek, mode jeda]
     seq = berurutan (judul, paragraf, tombol); row = per baris (kartu) */
  var GRUP = [
    ['.hero .txt > *',  '',          'seq'],
    ['.hero .photo',    'rv-zoom',   'seq'],
    ['.page-hero > *',  '',          'seq'],
    ['.toolbar',        '',          'seq'],
    ['.count',          '',          'seq'],
    ['.sec .head',      '',          'seq'],
    ['.cat',            '',          'row'],
    ['.prods .card',    '',          'row'],
    ['.grid .card',     '',          'row'],
    ['.promo .txt > *', '',          'seq'],
    ['.promo .photo',   'rv-zoom',   'seq'],
    ['.feat > div',     '',          'row'],
    ['.story-photo',    'rv-kiri',   'seq'],
    ['.story-txt > *',  'rv-kanan',  'seq'],
    ['.val',            '',          'row'],
    ['.step',           '',          'row'],
    ['.info h2',        'rv-kiri',   'seq'],
    ['.ci',             'rv-kiri',   'seq'],
    ['.note',           'rv-kiri',   'seq'],
    ['.form',           'rv-kanan',  'seq'],
    ['.faq details',    '',          'seq'],
    ['.fgrid > div',    '',          'row'],
    ['.copy',           '',          'seq']
  ];

  var observer = new IntersectionObserver(function (entri) {
    entri.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      observer.unobserve(el);
      el.classList.add('in');
      // Setelah selesai, lepas class supaya hover & gaya asli elemen tidak terganggu
      var jeda = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
      setTimeout(function () {
        el.classList.remove('rv', 'in', 'rv-zoom', 'rv-kiri', 'rv-kanan');
        el.style.removeProperty('--d');
      }, 900 + jeda);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  function siapkan() {
    GRUP.forEach(function (g) {
      document.querySelectorAll(g[0]).forEach(function (el) {
        if (el.dataset.rv) return;
        el.dataset.rv = '1';

        var saudara = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.matches(g[0]);
        });
        var i = saudara.indexOf(el);
        var jeda = g[2] === 'seq' ? Math.min(i, 6) * 110 : (i % 4) * 90;

        el.classList.add('rv');
        if (g[1]) el.classList.add(g[1]);
        el.style.setProperty('--d', jeda + 'ms');
        observer.observe(el);
      });
    });
  }

  siapkan();

  // Konten yang dibuat lewat JavaScript (daftar produk, hasil filter, dll)
  var menunggu = false;
  new MutationObserver(function () {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(function () { menunggu = false; siapkan(); });
  }).observe(document.body, { childList: true, subtree: true });

  // Transisi halus saat pindah halaman
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || a.target === '_blank' || a.hasAttribute('download')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
    e.preventDefault();
    document.body.classList.add('keluar');
    setTimeout(function () { window.location.href = a.href; }, 220);
  });

  // Tombol "kembali" di browser: pastikan halaman terlihat lagi
  window.addEventListener('pageshow', function () {
    document.body.classList.remove('keluar');
  });
})();