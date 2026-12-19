(function () {
  'use strict';

  // 页脚年份
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 一键复制 SHA-256（校验值不直接展示）
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  var copyButtons = document.querySelectorAll('[data-copy]');
  Array.prototype.forEach.call(copyButtons, function (btn) {
    var label = btn.querySelector('span');
    var original = label ? label.textContent : '';
    var timer = null;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';

      function done(ok) {
        if (!label) return;
        label.textContent = ok ? '已复制' : '复制失败';
        btn.classList.toggle('copied', ok);
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          label.textContent = original;
          btn.classList.remove('copied');
        }, 1800);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(fallbackCopy(text));
          }
        );
      } else {
        done(fallbackCopy(text));
      }
    });
  });
})();
