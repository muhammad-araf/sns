/* SnS Agro v2 — rule-based chatbot, English + Urdu */
(function () {
  var panel, msgs, input, sendBtn, greeted = false;

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function addMsg(html, who) {
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function productLine(p) {
    return '<br>• <strong>' + esc(p.name) + '</strong>' +
      (p.pack ? ' (' + p.pack + ')' : '') +
      ' — <a href="/products/?q=' + encodeURIComponent(p.variety) + '">' +
      (window.LANG === 'ur' ? 'اسٹور میں دیکھیں' : 'View in store') + '</a> · <a href="' +
      window.SNS.waLinkProduct(p) + '" target="_blank" rel="noopener">WhatsApp</a>';
  }
  function listProducts(list, intro) {
    return intro + list.map(productLine).join('');
  }

  function answer(raw) {
    var q = (raw || '').toLowerCase();
    var ur = window.LANG === 'ur';
    var has = function () {
      for (var i = 0; i < arguments.length; i++) if (q.indexOf(arguments[i]) !== -1) return true;
      return false;
    };

    if (has('shimla', 'capsicum', 'شملہ', 'شملہ مرچ')) {
      return ur ? 'معذرت، شملہ مرچ (میٹھی مرچ) ہماری موجودہ فہرست میں شامل نہیں ہے۔ ہمارے پاس مرچ، لوکی، جالاپینو اور کریلا دستیاب ہیں۔'
        : 'Sorry, shimla mirch (sweet pepper / capsicum) is not in our current catalogue. We have Hot Pepper, Bottle Gourd, Jalapeño and Bitter Gourd.';
    }
    var found = window.SNS.searchProducts(raw);
    var named = window.SNS.PRODUCTS.filter(function (p) {
      return q.indexOf(p.variety.toLowerCase()) !== -1 || q.indexOf(p.id.replace(/-/g, ' ')) !== -1;
    });
    if (named.length) {
      return listProducts(named, ur ? 'جی ہاں، یہ قسم دستیاب ہے:' : 'Yes, this variety is available:');
    }
    if (has('price', 'cost', 'rate', 'قیمت', 'ریٹ', 'کتنے', 'دام')) {
      return ur ? 'قیمتیں کال یا واٹس ایپ پر بتائی جاتی ہیں تاکہ تازہ ترین ریٹ ملے۔ واٹس ایپ کریں: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a> یا کال کریں: +92 55 4256189۔'
        : 'Prices are confirmed on call or WhatsApp so you always get the latest rate. WhatsApp us: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a> or call +92 55 4256189.';
    }
    if (has('pack', 'size', 'gram', 'پیک', 'سائز', 'گرام')) {
      return ur ? 'پیک سائز جو ہماری فہرست میں درج ہیں: بلیک ہاٹ ایف ون — 10 گرام؛ شہریار ایف ون، S9711 ایف ون، اجوبہ ایف ون — 50 گرام۔ باقی اقسام کا پیک سائز کال پر تصدیق ہوگا۔'
        : 'Published pack sizes: Black Hot-F1 — 10g; Shaharyar-F1, S9711-F1, Ajooba-F1 — 50g. For other varieties, the pack size is confirmed on the call.';
    }
    if (has('order', 'buy', 'purchase', 'آرڈر', 'خرید', 'منگوا')) {
      return ur ? 'آرڈر کا طریقہ آسان ہے: (1) مصنوعات کے صفحے پر بیج منتخب کر کے "انکوائری میں شامل کریں" دبائیں، (2) انکوائری فہرست کھولیں، (3) "واٹس ایپ پر بھیجیں" دبائیں۔ ہم قیمت اور دستیابی کی تصدیق کریں گے۔'
        : 'Ordering is simple: (1) on the Products page, tap "Add to Enquiry" on the seeds you want, (2) open your Enquiry list, (3) tap "Send on WhatsApp". We will confirm price and availability.';
    }
    if (has('contact', 'phone', 'call', 'number', 'address', 'رابطہ', 'فون', 'نمبر', 'پتہ', 'ای میل')) {
      return ur ? 'رابطہ: واٹس ایپ <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a> · دفتر: +92 55 4256189 · موبائل: +92 313 6523428 · ای میل: support@sns-agro.com · پتہ: شیخوپورہ روڈ، منی اسٹیڈیم کے قریب، گوجرانوالہ۔'
        : 'Contact us: WhatsApp <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a> · Office: +92 55 4256189 · Mobile: +92 313 6523428 · Email: support@sns-agro.com · Sheikhupura Road Near Mini Stadium, Gujranwala.';
    }
    if (has('owner', 'ceo', 'founder', 'director', 'مالک', 'بانی', 'ڈائریکٹر', 'قیادت')) {
      return ur ? 'ایس این ایس ایگرو کی قیادت: مسٹر ایم صابر رحمانی — بانی و سی ای او؛ مسٹر ایم عبداللہ صابر — منیجنگ ڈائریکٹر۔ تفصیل <a href="/about/">ہمارے بارے میں</a> صفحے پر ہے۔'
        : 'SnS Agro is led by Mr. M. Sabir Rehmani — Founder & CEO, and Mr. M. Abdullah Sabir — Managing Director (MD). See the <a href="/about/">About page</a>.';
    }
    if (has('deliver', 'delivery', 'ship', 'ڈیلیوری', 'ترسیل', 'بھیج')) {
      return ur ? 'ڈیلیوری کی تفصیل آرڈر کے وقت کال یا واٹس ایپ پر طے ہوتی ہے۔ واٹس ایپ کریں: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>۔'
        : 'Delivery details are arranged at order time on call or WhatsApp. Message us: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>.';
    }
    if (has('yield', 'germination', 'result', 'پیداوار', 'اگانا', 'نتیجہ')) {
      return ur ? 'پیداوار موسم، زمین اور دیکھ بھال پر منحصر ہوتی ہے، اس لیے ہم کوئی عددی دعویٰ نہیں کرتے۔ ہمارے بیج احتیاط سے منتخب اور آزمائے جاتے ہیں۔ مزید رہنمائی کے لیے کال کریں: +92 55 4256189۔'
        : 'Yield depends on season, soil and care, so we do not make numeric claims. Our seeds are carefully selected and tested. For guidance, call +92 55 4256189.';
    }
    if (found.length && found.length < window.SNS.PRODUCTS.length && has('mirch', 'lauki', 'karela', 'jalapeno', 'pepper', 'gourd', 'مرچ', 'لوکی', 'کریلا', 'جالاپینو')) {
      return listProducts(found, ur ? 'یہ اقسام دستیاب ہیں:' : 'These varieties are available:');
    }
    if (has('product', 'seed', 'variet', 'catalog', 'بیج', 'اقسام', 'مصنوعات', 'فہرست')) {
      return listProducts(window.SNS.PRODUCTS, ur ? 'ہماری 10 ہائبرڈ اقسام (4 فصلیں):' : 'Our 10 hybrid varieties across 4 crops:');
    }
    if (has('hello', 'hi', 'salam', 'assalam', 'السلام', 'سلام', 'ہیلو')) {
      return ur ? 'وعلیکم السلام! میں ایس این ایس ایگرو کا اسسٹنٹ ہوں۔ بیج، قیمت یا رابطے کے بارے میں پوچھیں۔'
        : 'Hello! I am the SnS Agro assistant. Ask me about our seeds, prices, or contact details.';
    }
    if (has('thank', 'شکریہ')) {
      return ur ? 'آپ کا شکریہ! مزید کچھ چاہیے تو واٹس ایپ کریں: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>۔'
        : 'You are welcome! For anything else, WhatsApp us: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>.';
    }
    return ur ? 'معذرت، یہ سمجھ نہیں آیا۔ آپ بیج کے نام (مثلاً لوکی، کریلا، مرچ)، قیمت، یا رابطے کے بارے میں پوچھ سکتے ہیں — یا براہ راست واٹس ایپ کریں: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>۔'
      : 'Sorry, I did not understand that. You can ask about seeds (e.g. lauki, karela, mirch), prices, or contact details — or WhatsApp us directly: <a href="' + window.SNS.waGeneral() + '" target="_blank" rel="noopener">+92 300 0616689</a>.';
  }

  function send() {
    var text = input.value.trim();
    if (!text) return;
    addMsg(esc(text), 'user');
    input.value = ''; sendBtn.disabled = true;
    setTimeout(function () { addMsg(answer(text), 'bot'); }, 250);
  }

  document.addEventListener('DOMContentLoaded', function () {
    panel = document.getElementById('chat-panel');
    msgs = document.getElementById('chat-msgs');
    input = document.getElementById('chat-input');
    sendBtn = document.getElementById('chat-send');
    if (!panel) return;
    function toggle(open) {
      panel.classList.toggle('open', open);
      if (open && !greeted) {
        greeted = true;
        addMsg(window.LANG === 'ur'
          ? 'السلام علیکم! ایس این ایس ایگرو میں خوش آمدید۔ بیج، قیمت یا آرڈر کے بارے میں پوچھیں۔'
          : 'Hello! Welcome to SnS Agro. Ask me about seeds, prices, or how to order.', 'bot');
      }
      if (open) input.focus();
    }
    document.querySelectorAll('[data-chat-open]').forEach(function (b) {
      b.addEventListener('click', function () { toggle(!panel.classList.contains('open')); });
    });
    var close = document.getElementById('chat-close');
    if (close) close.addEventListener('click', function () { toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    input.addEventListener('input', function () { sendBtn.disabled = !input.value.trim(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
    sendBtn.addEventListener('click', send);
    document.querySelectorAll('.chat-chips button').forEach(function (b) {
      b.addEventListener('click', function () {
        addMsg(esc(b.textContent), 'user');
        setTimeout(function () { addMsg(answer(b.getAttribute('data-q')), 'bot'); }, 250);
      });
    });
  });
})();
