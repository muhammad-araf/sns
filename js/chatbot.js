/* Tricky Agro — rule-based chatbot, English + Urdu (no product catalogue) */
(function () {
  var panel, msgs, input, sendBtn, greeted = false;
  var WA = 'https://wa.me/923000616689';
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function addMsg(html, who) {
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function answer(raw) {
    var q = (raw || '').toLowerCase();
    var ur = window.LANG === 'ur';
    var has = function () {
      for (var i = 0; i < arguments.length; i++) if (q.indexOf(arguments[i]) !== -1) return true;
      return false;
    };
    var wa = '<a href="' + WA + '" target="_blank" rel="noopener">+92 300 0616689</a>';
    if (has('contact', 'phone', 'call', 'number', 'address', 'رابطہ', 'فون', 'نمبر', 'پتہ', 'ای میل')) {
      return ur ? 'رابطہ: واٹس ایپ ' + wa + ' · دفتر: +92 55 4256189 · ای میل: support@sns-agro.com · پتہ: شیخوپورہ روڈ، منی اسٹیڈیم کے قریب، گوجرانوالہ۔'
        : 'Contact us: WhatsApp ' + wa + ' · Office: +92 55 4256189 · Email: support@sns-agro.com · Sheikhupura Road Near Mini Stadium, Gujranwala.';
    }
    if (has('owner', 'ceo', 'founder', 'director', 'مالک', 'بانی', 'ڈائریکٹر', 'قیادت')) {
      return ur ? 'ایس این ایس ایگرو کی قیادت: مسٹر ایم صابر رحمانی — بانی و سی ای او؛ مسٹر ایم عبداللہ صابر — منیجنگ ڈائریکٹر۔ تفصیل <a href="/about/">ہمارے بارے میں</a> صفحے پر ہے۔'
        : 'Tricky Agro is led by Mr. M. Sabir Rehmani — Founder & CEO, and Mr. M. Abdullah Sabir — Managing Director (MD). See the <a href="/about/">About page</a>.';
    }
    if (has('price', 'cost', 'rate', 'order', 'buy', 'قیمت', 'ریٹ', 'آرڈر', 'خرید')) {
      return ur ? 'قیمت اور دستیابی کال یا واٹس ایپ پر تصدیق ہوتی ہے۔ واٹس ایپ کریں: ' + wa + ' یا کال کریں: +92 55 4256189۔'
        : 'Price and availability are confirmed on call or WhatsApp. WhatsApp us: ' + wa + ' or call +92 55 4256189.';
    }
    if (has('hello', 'hi', 'salam', 'assalam', 'السلام', 'سلام', 'ہیلو')) {
      return ur ? 'وعلیکم السلام! میں ایس این ایس ایگرو کا اسسٹنٹ ہوں۔ رابطے یا کمپنی کے بارے میں پوچھیں۔'
        : 'Hello! I am the Tricky Agro assistant. Ask me about the company or contact details.';
    }
    if (has('thank', 'شکریہ')) {
      return ur ? 'آپ کا شکریہ! مزید کچھ چاہیے تو واٹس ایپ کریں: ' + wa + '۔'
        : 'You are welcome! For anything else, WhatsApp us: ' + wa + '.';
    }
    return ur ? 'معذرت، یہ سمجھ نہیں آیا۔ آپ رابطے یا کمپنی کے بارے میں پوچھ سکتے ہیں — یا براہ راست واٹس ایپ کریں: ' + wa + '۔'
      : 'Sorry, I did not understand that. You can ask about the company or contact details — or WhatsApp us directly: ' + wa + '.';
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
          ? 'السلام علیکم! ایس این ایس ایگرو میں خوش آمدید۔ رابطے یا کمپنی کے بارے میں پوچھیں۔'
          : 'Hello! Welcome to Tricky Agro. Ask me about the company or contact details.', 'bot');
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
