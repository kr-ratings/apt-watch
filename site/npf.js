/* namepf 공통 — 카드 아래 긴 설명(.foot · .explain)은 두 줄만 보이고 '더보기'로 펼침.
   내용은 그대로 두고 보이는 줄 수만 줄임. 데이터를 다시 그려도 자동으로 다시 붙음. */
(function () {
  var SEL = '.foot,.explain,.units-foot,.rt-foot,.hfoot';
  function check(el) {
    var b = el.nextElementSibling;
    if (!b || !b.classList.contains('npf-more')) return;
    if (el.classList.contains('npf-open')) { b.hidden = false; return; }
    b.hidden = el.scrollHeight <= el.clientHeight + 2;
  }
  function wire(el) {
    if (el.closest('footer,table,.tip')) return;
    if (!el.dataset.npfc) {
      el.dataset.npfc = '1';
      el.classList.add('npf-clamp');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'npf-more'; b.textContent = '더보기';
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () {
        var o = el.classList.toggle('npf-open');
        b.textContent = o ? '접기' : '더보기';
        b.setAttribute('aria-expanded', String(o));
      });
      el.insertAdjacentElement('afterend', b);
    }
    check(el);
  }
  function scan() { document.querySelectorAll(SEL).forEach(wire); }
  var t;
  function start() {
    scan();
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 200); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    addEventListener('resize', function () { clearTimeout(t); t = setTimeout(scan, 200); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
