/* SnS Agro v2 — theme, header, scroll effects, forms */
(function () {
  function setTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('snsagro-theme', dark ? 'dark' : 'light'); } catch (e) {}
    var label = document.getElementById('theme-label-mobile');
    if (label) label.textContent = window.t(dark ? 'theme_white' : 'theme_black');
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to white theme' : 'Switch to black theme');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* theme */
    var dark = false;
    try { dark = localStorage.getItem('snsagro-theme') === 'dark'; } catch (e) {}
    setTheme(dark);
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.addEventListener('click', function () { setTheme(!document.documentElement.classList.contains('dark')); });
    });

    /* mobile menu */
    var menuBtn = document.getElementById('menu-button');
    var mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', function () {
        var open = mobileMenu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
      });
    }
    var mProd = document.getElementById('mobile-products-button');
    var mProdPanel = document.getElementById('mobile-products-panel');
    if (mProd && mProdPanel) mProd.addEventListener('click', function () { mProdPanel.classList.toggle('open'); mProdPanel.style.display = mProdPanel.classList.contains('open') ? 'grid' : 'none'; });

    /* desktop dropdown: opens instantly on hover, short grace on leave */
    var pBtn = document.getElementById('products-button');
    var pPanel = document.getElementById('products-panel');
    if (pBtn && pPanel) {
      var pWrap = pBtn.closest('.nav-drop') || pBtn.parentElement;
      var closeTimer = null;
      function openPanel() {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        pPanel.classList.add('open');
        pBtn.setAttribute('aria-expanded', 'true');
      }
      function closePanel() {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        pPanel.classList.remove('open');
        pBtn.setAttribute('aria-expanded', 'false');
      }
      function scheduleClose() {
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(closePanel, 150);
      }
      pBtn.setAttribute('aria-expanded', 'false');
      pWrap.addEventListener('mouseenter', openPanel);
      pWrap.addEventListener('mouseleave', scheduleClose);
      pWrap.addEventListener('focusin', openPanel);
      pWrap.addEventListener('focusout', function (e) {
        if (!pWrap.contains(e.relatedTarget)) closePanel();
      });
      pBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (pPanel.classList.contains('open')) closePanel(); else openPanel();
      });
      document.addEventListener('click', function (e) {
        if (!pWrap.contains(e.target)) closePanel();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePanel();
      });
    }

    /* scroll progress + to-top */
    var bar = document.getElementById('scroll-progress');
    var toTop = document.getElementById('scroll-to-top');
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
      if (toTop) toTop.classList.toggle('show', h.scrollTop > 600);
    }
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* reveal on scroll */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    /* counters */
    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-target'));
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1400, 1);
        el.textContent = (target * p).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { animateCounter(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.4 });
    document.querySelectorAll('.counter').forEach(function (el) { cio.observe(el); });

    /* newsletter → WhatsApp */
    var nl = document.getElementById('newsletter-form');
    if (nl) nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('newsletter-email').value;
      var msg = window.LANG === 'ur'
        ? 'السلام علیکم، میں بیج کی خبریں حاصل کرنا چاہتا ہوں۔ میرا ای میل: ' + email
        : 'Hello SnS Agro, please add me to your seed updates. My email: ' + email;
      window.open('https://wa.me/923000616689?text=' + encodeURIComponent(msg), '_blank');
    });

    /* contact form → WhatsApp */
    var cf = document.getElementById('enquiry-form');
    if (cf) {
      var sel = document.getElementById('form-seed');
      if (sel && window.SNS) {
        window.SNS.PRODUCTS.forEach(function (p) {
          var o = document.createElement('option'); o.value = p.name; o.textContent = p.name; sel.appendChild(o);
        });
      }
      cf.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('form-name').value.trim();
        var seed = sel && sel.value ? window.t('form_wa_seed').replace('{seed}', sel.value) : '';
        var msgText = document.getElementById('form-msg').value.trim();
        var msg = window.t('form_wa').replace('{name}', name || '—').replace('{seed}', seed).replace('{msg}', msgText ? msgText + ' ' : '');
        window.open('https://wa.me/923000616689?text=' + encodeURIComponent(msg), '_blank');
      });
    }
  });
})();
