/* SnS Agro v2 — catalogue, store, satchel, WhatsApp enquiry */
window.SNS = (function () {
  var WA_NUMBER = '923000616689';

  var CATS = [
    { key: 'Hot Pepper', tkey: 'cat_hot', desc: 'cat_hot_desc', img: '/images/hot-pepper-black-hot.jpg' },
    { key: 'Bottle Gourd', tkey: 'cat_bottle', desc: 'cat_bottle_desc', img: '/images/bottle-gourd-shaharyar.jpg' },
    { key: 'Jalapeño', tkey: 'cat_jal', desc: 'cat_jal_desc', img: '/images/jalapeno-sns-1189.jpg' },
    { key: 'Bitter Gourd', tkey: 'cat_bitter', desc: 'cat_bitter_desc', img: '/images/bitter-gourd-sns-2112.jpg' },
    { key: 'Sweet Pepper', tkey: 'cat_sweet', desc: 'cat_sweet_desc', img: '/images/sweet-pepper-sns-989.jpg' },
    { key: 'Watermelon', tkey: 'cat_watermelon', desc: 'cat_watermelon_desc', img: '/images/watermelon-big-hero.jpg' },
    { key: 'Tomato', tkey: 'cat_tomato', desc: 'cat_tomato_desc', img: '/images/tomato-tufan.jpg' },
    { key: 'Onion', tkey: 'cat_onion', desc: 'cat_onion_desc', img: '/images/onion-sns-6689.jpg' },
    { key: 'Melon', tkey: 'cat_melon', desc: 'cat_melon_desc', img: '/images/melon-golden-pearl.jpg' },
    { key: 'Cucumber', tkey: 'cat_cucumber', desc: 'cat_cucumber_desc', img: '/images/cucumber-maqsood.jpg' },
    { key: 'Okra', tkey: 'cat_okra', desc: 'cat_okra_desc', img: '/images/okra-beauty-queen.jpg' },
    { key: 'Pumpkin', tkey: 'cat_pumpkin', desc: 'cat_pumpkin_desc', img: '/images/pumpkin-wrestler.jpg' },
    { key: 'Ridge Gourd', tkey: 'cat_ridge', desc: 'cat_ridge_desc', img: '/images/ridge-gourd-nazoo.jpg' },
    { key: 'Sponge Gourd', tkey: 'cat_sponge', desc: 'cat_sponge_desc', img: '/images/sponge-gourd-e1112.jpg' },
    { key: 'Squash', tkey: 'cat_squash', desc: 'cat_squash_desc', img: '/images/squash-sprinter.jpg' },
    { key: 'Corn', tkey: 'cat_corn', desc: 'cat_corn_desc', img: '/images/corn-am-786.jpg' },
    { key: 'Cauliflower', tkey: 'cat_cauliflower', desc: 'cat_cauliflower_desc', img: '/images/cauliflower-super-white.jpg' },
    { key: 'Cabbage', tkey: 'cat_cabbage', desc: 'cat_cabbage_desc', img: '/images/cabbage-1214.jpg' },
    { key: 'Eggplant', tkey: 'cat_eggplant', desc: 'cat_eggplant_desc', img: '/images/eggplant-sns-786.jpg' }
  ];

  function v(id, cat, variety, pack, img) {
    return { id: id, cat: cat, variety: variety, pack: pack || null, img: img,
      name: 'Hybrid ' + cat + ' — ' + variety };
  }
  var PRODUCTS = [
    v('hot-pepper-sadaa-bahaar', 'Hot Pepper', 'Sadaa Bahaar-F1', null, '/images/hot-pepper-sadaa-bahaar.jpg'),
    v('hot-pepper-hot-100', 'Hot Pepper', 'Hot 100-F1', null, '/images/hot-pepper-hot-100.jpg'),
    v('hot-pepper-desi-rani', 'Hot Pepper', 'Desi Rani-F1', null, '/images/hot-pepper-desi-rani.jpg'),
    v('hot-pepper-black-hot', 'Hot Pepper', 'Black Hot-F1', '10g', '/images/hot-pepper-black-hot.jpg'),
    v('bottle-gourd-f1002', 'Bottle Gourd', 'F-1002', null, '/images/bottle-gourd-f1002.jpg'),
    v('bottle-gourd-shaharyar', 'Bottle Gourd', 'Shaharyar-F1', '50g', '/images/bottle-gourd-shaharyar.jpg'),
    v('bottle-gourd-s9711', 'Bottle Gourd', 'S9711-F1', '50g', '/images/bottle-gourd-s9711.jpg'),
    v('bottle-gourd-ajooba', 'Bottle Gourd', 'Ajooba-F1', '50g', '/images/bottle-gourd-ajooba.jpg'),
    v('jalapeno-sns-1189', 'Jalapeño', 'SnS 1189-F1', null, '/images/jalapeno-sns-1189.jpg'),
    v('bitter-gourd-sns-2112', 'Bitter Gourd', 'SnS 2112', null, '/images/bitter-gourd-sns-2112.jpg'),
    v('sweet-pepper-sns-989', 'Sweet Pepper', 'SnS 989-F1', '1000 seeds', '/images/sweet-pepper-sns-989.jpg'),
    v('watermelon-big-hero', 'Watermelon', 'Big Hero-F1', '100g', '/images/watermelon-big-hero.jpg'),
    v('sweet-pepper-dil-raj', 'Sweet Pepper', 'Dil Raj-F1', '1000 seeds', '/images/sweet-pepper-dil-raj.jpg'),
    v('sweet-pepper-komal', 'Sweet Pepper', 'Komal-F1', '10g', '/images/sweet-pepper-komal.jpg'),
    v('watermelon-president', 'Watermelon', 'President-F1', '100g', '/images/watermelon-president.jpg'),
    v('watermelon-anmol-beauty', 'Watermelon', 'Anmol Beauty-F1', '100g', '/images/watermelon-anmol-beauty.jpg'),
    v('watermelon-super-beauty', 'Watermelon', 'Super Beauty-F1', '100g', '/images/watermelon-super-beauty.jpg'),
    v('watermelon-tom-cruise', 'Watermelon', 'Tom Cruise-F1', '100g', '/images/watermelon-tom-cruise.jpg'),
    v('tomato-sns-8089', 'Tomato', 'SnS 8089', '2500 seeds', '/images/tomato-sns-8089.jpg'),
    v('tomato-sns-7089', 'Tomato', 'SnS 7089', '2500 seeds', '/images/tomato-sns-7089.jpg'),
    v('tomato-sns-6089', 'Tomato', 'SnS 6089', '2500 seeds', '/images/tomato-sns-6089.jpg'),
    v('tomato-fighter', 'Tomato', 'Fighter-F1', '2500 seeds', '/images/tomato-fighter.jpg'),
    v('tomato-tufan', 'Tomato', 'Tufan-F1', '2500 seeds', '/images/tomato-tufan.jpg'),
    v('onion-early-king', 'Onion', 'Early King (Selection)', '1kg', '/images/onion-early-king.jpg'),
    v('onion-super-early', 'Onion', 'Super Early (Selection)', '1kg', '/images/onion-super-early.jpg'),
    v('onion-golden-sun', 'Onion', 'Golden Sun (Selection)', '1kg', '/images/onion-golden-sun.jpg'),
    v('onion-sns-6689', 'Onion', 'SnS 6689-F1', '1kg', '/images/onion-sns-6689.jpg'),
    v('melon-golden-pearl', 'Melon', 'Golden Pearl-F1', '1000 seeds', '/images/melon-golden-pearl.jpg'),
    v('melon-white-gold', 'Melon', 'White Gold-F1', '100g', '/images/melon-white-gold.jpg'),
    v('melon-golden-chance', 'Melon', 'Golden Chance-F1', '1000 seeds', '/images/melon-golden-chance.jpg'),
    v('melon-richer', 'Melon', 'Richer-F1', '1000 seeds', '/images/melon-richer.jpg'),
    v('melon-topper', 'Melon', 'Topper-F1', '1000 seeds', '/images/melon-topper.jpg'),
    v('cucumber-maqsood', 'Cucumber', 'Maqsood-F1', '1000 seeds', '/images/cucumber-maqsood.jpg'),
    v('cucumber-a1', 'Cucumber', 'A1-F1', '1000 seeds', '/images/cucumber-a1.jpg'),
    v('cucumber-sns-500', 'Cucumber', 'SnS 500-F1', '1000 seeds', '/images/cucumber-sns-500.jpg'),
    v('okra-beauty-queen', 'Okra', 'Beauty Queen-F1', '100g', '/images/okra-beauty-queen.jpg'),
    v('okra-khanam', 'Okra', 'Khanam', '1kg', '/images/okra-khanam.jpg'),
    v('okra-nasheeli', 'Okra', 'Nasheeli', '1kg', '/images/okra-nasheeli.jpg'),
    v('pumpkin-wrestler', 'Pumpkin', 'Wrestler-F1', '50g', '/images/pumpkin-wrestler.jpg'),
    v('ridge-gourd-nazoo', 'Ridge Gourd', 'Nazoo-F1', '50g', '/images/ridge-gourd-nazoo.jpg'),
    v('sponge-gourd-e1112', 'Sponge Gourd', 'E1112-F1', '50g', '/images/sponge-gourd-e1112.jpg'),
    v('sponge-gourd-s1109', 'Sponge Gourd', 'S1109-F1', '50g', '/images/sponge-gourd-s1109.jpg'),
    v('squash-sprinter', 'Squash', 'Sprinter-F1', '100g', '/images/squash-sprinter.jpg'),
    v('squash-himalya', 'Squash', 'Himalya-F1', '500 seeds', '/images/squash-himalya.jpg'),
    v('squash-triple-ball', 'Squash', 'Triple Ball-F1', '100g', '/images/squash-triple-ball.jpg'),
    v('squash-sundar-ball', 'Squash', 'Sundar Ball-F1', '100g', '/images/squash-sundar-ball.jpg'),
    v('corn-am-786', 'Corn', 'AM 786-F1', '35000 seeds', '/images/corn-am-786.jpg'),
    v('cauliflower-super-white', 'Cauliflower', 'Super White-F1', '10g', '/images/cauliflower-super-white.jpg'),
    v('cauliflower-kundan', 'Cauliflower', 'Kundan-F1', '10g', '/images/cauliflower-kundan.jpg'),
    v('cabbage-1214', 'Cabbage', '1214-F1', '10g', '/images/cabbage-1214.jpg'),
    v('eggplant-sns-786', 'Eggplant', 'SnS 786-F1', '10g', '/images/eggplant-sns-786.jpg'),
    v('eggplant-sns-5055', 'Eggplant', 'SnS 5055-F1', '10g', '/images/eggplant-sns-5055.jpg')
  ];

  var BEST = { 'Hot Pepper': 'best_hot', 'Bottle Gourd': 'best_bottle', 'Jalapeño': 'best_jal', 'Bitter Gourd': 'best_bitter', 'Sweet Pepper': 'best_sweet', 'Watermelon': 'best_watermelon', 'Tomato': 'best_tomato', 'Onion': 'best_onion', 'Melon': 'best_melon', 'Cucumber': 'best_cucumber', 'Okra': 'best_okra', 'Pumpkin': 'best_pumpkin', 'Ridge Gourd': 'best_ridge', 'Sponge Gourd': 'best_sponge', 'Squash': 'best_squash', 'Corn': 'best_corn', 'Cauliflower': 'best_cauliflower', 'Cabbage': 'best_cabbage', 'Eggplant': 'best_eggplant' };

  function catTkey(cat) { var c = CATS.filter(function (x) { return x.key === cat; })[0]; return c ? c.tkey : cat; }
  function catName(cat) { return window.t(catTkey(cat)); }
  function lineFor(p) {
    var pack = p.pack ? window.t('line_pack').replace('{pack}', p.pack) : '';
    return window.t('line_tpl').replace('{crop}', catName(p.cat)).replace('{variety}', p.variety).replace('{pack}', pack);
  }

  /* search: synonyms + diacritic-insensitive (mirch/jalapeno fixed) */
  var TERMS = {
    'Hot Pepper': ['hot pepper', 'hot peppers', 'mirch', 'mirchi', 'chilli', 'chillies', 'chili', 'مرچ', 'ہری مرچ'],
    'Bottle Gourd': ['bottle gourd', 'lauki', 'loki', 'لوکی'],
    'Jalapeño': ['jalapeno', 'jalapeño', 'جالاپینو'],
    'Bitter Gourd': ['bitter gourd', 'karela', 'کریلا'],
    'Sweet Pepper': ['sweet pepper', 'shimla', 'capsicum', 'شملہ مرچ', 'شملہ'],
    'Watermelon': ['watermelon', 'tarbooz', 'تروبز', 'تربوز'],
    'Tomato': ['tomato', 'tamatar', 'ٹماٹر'],
    'Onion': ['onion', 'piyaz', 'pyaz', 'پیاز'],
    'Melon': ['melon', 'muskmelon', 'kharboza', 'kharbooza', 'خربوزہ'],
    'Cucumber': ['cucumber', 'kheera', 'khira', 'کھیرا'],
    'Okra': ['okra', 'bhindi', 'بھنڈی'],
    'Pumpkin': ['pumpkin', 'kaddu', 'کدو'],
    'Ridge Gourd': ['ridge gourd', 'tori', 'توری'],
    'Sponge Gourd': ['sponge gourd', 'ghiya tori', 'گھیا توری'],
    'Squash': ['squash', 'اسکواش'],
    'Corn': ['corn', 'maize', 'makai', 'مکئی'],
    'Cauliflower': ['cauliflower', 'phool gobhi', 'gobhi', 'پھول گوبھی'],
    'Cabbage': ['cabbage', 'band gobhi', 'بند گوبھی'],
    'Eggplant': ['eggplant', 'brinjal', 'baingan', 'بینگن']
  };
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  }
  function searchProducts(q) {
    var nq = norm(q);
    if (!nq) return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) {
      var hay = norm(p.name + ' ' + p.variety + ' ' + p.cat + ' sns hybrid seed');
      if (hay.indexOf(nq) !== -1) return true;
      var terms = TERMS[p.cat] || [];
      for (var i = 0; i < terms.length; i++) {
        var nt = norm(terms[i]);
        if (nt === nq || nt.indexOf(nq) !== -1 || nq.indexOf(nt) !== -1) return true;
      }
      return false;
    });
  }

  /* ---------- WhatsApp ---------- */
  function waLink(items) {
    var lines = items.map(function (it) { return '• ' + it.name + ' × ' + it.qty; });
    var msg = window.t('wa_hello') + '\n' + lines.join('\n') + '\n\n' + window.t('wa_confirm');
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }
  function waLinkProduct(p) {
    var pack = p.pack ? window.t('wa_pack').replace('{pack}', p.pack) : '';
    var msg = window.t('wa_ask').replace('{name}', p.name).replace('{pack}', pack);
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }
  function waGeneral() {
    var msg = window.LANG === 'ur'
      ? 'السلام علیکم ایس این ایس ایگرو، میں بیج کے بارے میں معلومات چاہتا ہوں۔'
      : 'Hello SnS Agro, I want to enquire about your seeds.';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  /* ---------- satchel ---------- */
  var KEY = 'snsagro-satchel';
  function loadSatchel() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function saveSatchel(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} renderSatchel(); }
  function satchelCount() { return loadSatchel().reduce(function (a, i) { return a + i.qty; }, 0); }
  function addToSatchel(id, qty) {
    qty = qty || 1;
    var s = loadSatchel();
    var found = s.filter(function (i) { return i.id === id; })[0];
    if (found) found.qty += qty; else s.push({ id: id, qty: qty });
    saveSatchel(s);
  }
  function setQty(id, qty) {
    var s = loadSatchel();
    if (qty <= 0) s = s.filter(function (i) { return i.id !== id; });
    else s.forEach(function (i) { if (i.id === id) i.qty = qty; });
    saveSatchel(s);
  }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  function renderSatchel() {
    document.querySelectorAll('.enquiry-count').forEach(function (el) {
      var c = satchelCount();
      el.textContent = c; el.style.display = c ? 'flex' : 'none';
    });
    var body = document.getElementById('satchel-body');
    if (!body) return;
    var s = loadSatchel();
    if (!s.length) {
      body.innerHTML = '<div class="empty-state"><p>' + window.t('satchel_empty') + '</p>' +
        '<a class="btn-gradient" style="margin-top:1rem" href="/products/">' + window.t('satchel_empty_btn') + '</a></div>';
    } else {
      body.innerHTML = s.map(function (it) {
        var p = byId(it.id); if (!p) return '';
        return '<div class="satchel-item"><img src="' + p.img + '" alt="">' +
          '<div style="flex:1;min-width:0"><strong style="display:block;font-size:.92rem">' + p.name + '</strong>' +
          '<span style="font-size:.78rem;color:var(--muted)">' + (p.pack ? window.t('pack_label') + ': ' + p.pack : window.t('pack_on_call')) + '</span>' +
          '<div class="qty-ctl" style="margin-top:.4rem"><button data-dec="' + p.id + '" aria-label="-">−</button><strong>' + it.qty + '</strong><button data-inc="' + p.id + '" aria-label="+">+</button>' +
          '<button data-rem="' + p.id + '" style="border:none;background:none;color:#dc2626;font-size:.78rem;font-weight:700">' + window.t('satchel_remove') + '</button></div></div></div>';
      }).join('');
    }
    var send = document.getElementById('satchel-send');
    if (send) {
      var items = s.map(function (i) { var p = byId(i.id); return p ? { name: p.name, qty: i.qty } : null; }).filter(Boolean);
      send.href = waLink(items);
      send.style.opacity = items.length ? '1' : '.5';
      send.style.pointerEvents = items.length ? 'auto' : 'none';
    }
  }

  function openSatchel() {
    document.getElementById('satchel').classList.add('open');
    document.getElementById('drawer-overlay').classList.add('open');
    renderSatchel();
  }
  function closeSatchel() {
    document.getElementById('satchel').classList.remove('open');
    document.getElementById('drawer-overlay').classList.remove('open');
  }

  /* ---------- product cards / modal ---------- */
  function cardHTML(p) {
    return '<article class="prod-card card-lift">' +
      '<div class="ph" data-open="' + p.id + '">' + (p.pack ? '<span class="pack-tag">' + p.pack + '</span>' : '') +
      '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></div>' +
      '<div class="bd"><span class="chip" style="align-self:flex-start">' + catName(p.cat) + '</span>' +
      '<h3 class="prod-name">' + p.name + '</h3>' +
      '<p class="prod-meta">' + window.t(BEST[p.cat]) + '</p>' +
      '<p class="price-note">' + window.t('call_price') + '</p>' +
      '<div class="prod-actions"><button class="btn-gradient" data-add="' + p.id + '">' + window.t('add_enquiry') + '</button>' +
      '<a class="wa-icon-btn" href="' + waLinkProduct(p) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1a7.9 7.9 0 0 1-3.9-3.4c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.8 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4ZM12 22a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A10 10 0 1 1 12 22Zm0-21.8A11.8 11.8 0 0 0 2 18.1L.6 23 5.7 21.7A11.8 11.8 0 1 0 12 .2Z"/></svg></a></div></div></article>';
  }

  var modalQty = 1, modalId = null;
  function openModal(id) {
    var p = byId(id); if (!p) return;
    modalId = id; modalQty = 1;
    var m = document.getElementById('product-modal');
    if (!m) { location.href = '/products/?q=' + encodeURIComponent(p.variety); return; }
    m.querySelector('.mph img').src = p.img;
    m.querySelector('.mph img').alt = p.name;
    m.querySelector('[data-m-name]').textContent = p.name;
    m.querySelector('[data-m-cat]').textContent = catName(p.cat);
    m.querySelector('[data-m-line]').textContent = lineFor(p);
    m.querySelector('[data-m-best]').textContent = window.t(BEST[p.cat]);
    m.querySelector('[data-m-pack]').textContent = p.pack ? window.t('pack_label') + ': ' + p.pack : window.t('pack_on_call');
    m.querySelector('[data-m-qty]').textContent = modalQty;
    m.querySelector('[data-m-wa]').href = waLinkProduct(p);
    m.classList.add('open');
  }
  function closeModal() { var m = document.getElementById('product-modal'); if (m) m.classList.remove('open'); }

  /* ---------- store page ---------- */
  var state = { cat: 'All', q: '' };
  function renderStore() {
    var grid = document.getElementById('product-grid');
    if (!grid) return;
    var list = searchProducts(state.q);
    if (state.cat !== 'All') list = list.filter(function (p) { return p.cat === state.cat; });
    grid.innerHTML = list.length ? list.map(cardHTML).join('')
      : '<div class="empty-state" style="grid-column:1/-1"><p><strong>' + window.t('no_results') + '</strong></p><p>' + window.t('no_results_hint') + '</p></div>';
    var note = document.getElementById('results-note');
    if (note) note.textContent = list.length + ' ' + window.t('shown_note');
    document.querySelectorAll('.cat-dd-opt').forEach(function (c) {
      var on = c.getAttribute('data-cat') === state.cat;
      c.classList.toggle('active', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    updateCatButton();
  }
  function catCount(key) {
    return key === 'All' ? PRODUCTS.length
      : PRODUCTS.filter(function (p) { return p.cat === key; }).length;
  }
  function catIcon(key) {
    if (key === 'All') return '/images/sns-logo-mark.png';
    var slug = key.toLowerCase().replace('ñ', 'n').replace(/[^a-z0-9]+/g, '-');
    return '/images/icons/' + slug + '.jpg';
  }
  function catLabel(key) { return key === 'All' ? window.t('filter_all') : catName(key); }
  function updateCatButton() {
    var btn = document.getElementById('cat-dd-btn');
    if (!btn) return;
    var img = btn.querySelector('.cat-dd-icon');
    img.src = catIcon(state.cat);
    img.classList.toggle('cat-dd-icon--all', state.cat === 'All');
    btn.querySelector('.cat-dd-label').textContent = catLabel(state.cat);
    btn.querySelector('.cat-dd-count').textContent = catCount(state.cat);
  }
  function closeCatDropdown() {
    var box = document.getElementById('cat-dropdown');
    if (!box) return;
    box.classList.remove('open');
    var btn = document.getElementById('cat-dd-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function renderChips() {
    var box = document.getElementById('cat-dropdown');
    if (!box) return;
    function opt(key) {
      return '<button type="button" class="cat-dd-opt" role="option" aria-selected="false" data-cat="' + key + '">' +
        '<img class="cat-dd-icon' + (key === 'All' ? ' cat-dd-icon--all' : '') + '" src="' + catIcon(key) + '" alt="" loading="lazy">' +
        '<span class="cat-dd-label">' + catLabel(key) + '</span>' +
        '<span class="cat-dd-count">' + catCount(key) + '</span>' +
        '<span class="cat-dd-check" aria-hidden="true">\u2713</span></button>';
    }
    box.innerHTML =
      '<button type="button" class="cat-dd-btn" id="cat-dd-btn" aria-haspopup="listbox" aria-expanded="false">' +
      '<img class="cat-dd-icon cat-dd-icon--all" src="' + catIcon(state.cat) + '" alt="">' +
      '<span class="cat-dd-label"></span><span class="cat-dd-count"></span>' +
      '<svg class="cat-dd-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
      '<div class="cat-dd-panel" role="listbox">' + opt('All') +
      CATS.map(function (c) { return opt(c.key); }).join('') + '</div>';
    var btn = document.getElementById('cat-dd-btn');
    btn.addEventListener('click', function () {
      var open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    box.querySelectorAll('.cat-dd-opt').forEach(function (c) {
      c.addEventListener('click', function () {
        state.cat = c.getAttribute('data-cat');
        closeCatDropdown();
        renderStore();
      });
    });
    updateCatButton();
  }

  /* ---------- home renders ---------- */
  function renderHome() {
    var cats = document.getElementById('cat-cards');
    if (cats) {
      cats.innerHTML = CATS.map(function (c, i) {
        var list = PRODUCTS.filter(function (p) { return p.cat === c.key; });
        var n = list.length;
        return '<article class="cat-card card-lift"><div class="ph"><img src="' + c.img + '" alt="' + window.t(c.tkey) + '" loading="lazy"></div>' +
          '<div class="bd"><span class="ghost-num">0' + (i + 1) + '</span>' +
          '<h3 class="card-title">' + window.t(c.tkey) + '</h3><p class="desc" style="margin-top:.35rem;flex:1;line-height:1.55;color:var(--muted)">' + window.t(c.desc) + '</p>' +
          '<div class="chips">' + list.map(function (p) { return '<span class="chip">' + p.variety + '</span>'; }).join('') + '</div>' +
          '<a class="learn-link" href="/products/?cat=' + encodeURIComponent(c.key) + '">' + window.t('cat_view') + ' <span class="arr">→</span></a>' +
          '<span style="font-size:.8rem;color:var(--muted)">' + n + ' ' + window.t(n === 1 ? 'cat_variety' : 'cat_varieties') + '</span></div></article>';
      }).join('');
    }
    var feat = document.getElementById('featured-grid');
    if (feat) {
      var picks = ['hot-pepper-black-hot', 'bottle-gourd-shaharyar', 'jalapeno-sns-1189', 'bitter-gourd-sns-2112'];
      feat.innerHTML = picks.map(function (id) { return cardHTML(byId(id)); }).join('');
    }
    var gal = document.getElementById('gallery-grid');
    if (gal) {
      gal.innerHTML = PRODUCTS.map(function (p) {
        return '<figure><img src="' + p.img + '" alt="' + p.name + '" loading="lazy"><figcaption>' + p.variety + ' · ' + catName(p.cat) + '</figcaption></figure>';
      }).join('');
    }
  }

  /* ---------- wiring ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var params = new URLSearchParams(location.search);
    if (params.get('cat')) state.cat = params.get('cat');
    if (params.get('q')) state.q = params.get('q');
    var search = document.getElementById('seed-search');
    if (search) {
      search.value = state.q;
      search.addEventListener('input', function () { state.q = search.value; renderStore(); });
    }
    renderChips(); renderStore(); renderHome(); renderSatchel();

    document.body.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) {
        addToSatchel(add.getAttribute('data-add'));
        var old = add.textContent; add.textContent = window.t('added');
        setTimeout(function () { add.textContent = window.t('add_enquiry'); }, 1200);
        return;
      }
      var open = e.target.closest('[data-open]');
      if (open) { openModal(open.getAttribute('data-open')); return; }
      if (e.target.closest('[data-open-satchel]')) { openSatchel(); return; }
      if (e.target.closest('[data-close-satchel]')) { closeSatchel(); return; }
      if (e.target.closest('[data-close-modal]')) { closeModal(); return; }
      var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rem = e.target.closest('[data-rem]');
      if (inc) { var s1 = loadSatchel().filter(function (i) { return i.id === inc.getAttribute('data-inc'); })[0]; setQty(inc.getAttribute('data-inc'), (s1 ? s1.qty : 0) + 1); }
      if (dec) { var s2 = loadSatchel().filter(function (i) { return i.id === dec.getAttribute('data-dec'); })[0]; setQty(dec.getAttribute('data-dec'), (s2 ? s2.qty : 1) - 1); }
      if (rem) setQty(rem.getAttribute('data-rem'), 0);
      if (e.target.id === 'drawer-overlay') closeSatchel();
      if (e.target.id === 'product-modal') closeModal();
      var mq = e.target.closest('[data-mq]');
      if (mq) {
        modalQty = Math.max(1, modalQty + parseInt(mq.getAttribute('data-mq'), 10));
        document.querySelector('[data-m-qty]').textContent = modalQty;
      }
      if (e.target.closest('[data-m-add]')) { addToSatchel(modalId, modalQty); closeModal(); openSatchel(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSatchel(); closeModal(); closeCatDropdown(); } });
    document.addEventListener('click', function (e) { if (!e.target.closest('#cat-dropdown')) closeCatDropdown(); });
    document.addEventListener('langchange', function () {
      renderChips(); renderStore(); renderHome(); renderSatchel();
      document.querySelectorAll('[data-wa-general]').forEach(function (a) { a.href = waGeneral(); });
    });
    document.querySelectorAll('[data-wa-general]').forEach(function (a) { a.href = waGeneral(); });
  });

  return { PRODUCTS: PRODUCTS, CATS: CATS, byId: byId, searchProducts: searchProducts,
    addToSatchel: addToSatchel, openSatchel: openSatchel, openModal: openModal,
    waLinkProduct: waLinkProduct, waGeneral: waGeneral, catName: catName };
})();
