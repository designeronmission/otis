/* Otis – "How your advance works": live limit-path demo. Edit data-steps on #advLive to change the ladder. */
(function () {
  var root = document.getElementById('advLive'); if (!root) return;
  var S = root.dataset.steps.split(',').map(Number), n = S.length, i = 0, ph = 0, timer = null;
  var $ = function (id) { return document.getElementById(id); }, f = function (v) { return '$' + v.toFixed(2); };
  var path = $('advPath'), bars = $('advBars');
  S.forEach(function (v) {
    path.insertAdjacentHTML('beforeend', '<div class="adv-nd"><span></span>$' + v + '</div>');
    bars.insertAdjacentHTML('beforeend', '<i style="height:' + Math.round(v / S[n - 1] * 100) + '%"></i>');
  });
  function render() {
    var cur = S[i], nx = S[i + 1], av = ph === 1 ? 0 : cur, up = ph === 2 && nx ? i + 1 : i;
    $('advLimit').textContent = '$' + cur;
    $('advAvail').textContent = 'Available now: ' + f(av);
    $('advTaken').textContent = f(ph ? cur : 0);
    $('advOut').textContent = f(ph === 1 ? cur : 0); $('advOut').className = ph === 1 ? 'warn' : '';
    $('advAv').textContent = f(av);
    var p = $('advPill'); p.className = 'adv-pill' + (ph === 2 ? ' ok' : '');
    p.textContent = ph === 0 ? 'Ready to use' : ph === 1 ? 'Advance pending' : 'Repaid in full';
    $('advMsg').textContent = ph === 0 ? (nx ? 'Get $' + cur + ', then repay in full to unlock $' + nx + '.' : 'Top limit reached. Limits keep growing with repayments.')
      : ph === 1 ? 'Repay your current advance in full to unlock ' + (nx ? '$' + nx : 'more') + '.'
      : (nx ? '$' + nx + ' unlocked!' : 'You reached your full limit!');
    $('advBtn').textContent = ph === 0 ? 'Get $' + cur : ph === 1 ? 'Repay $' + cur : (nx ? 'Unlock $' + nx : 'Start again');
    [].forEach.call(path.children, function (el, k) {
      el.className = 'adv-nd' + (k < up ? ' done' : k === up ? ' now' : k === up + 1 ? ' next' : '');
      el.firstChild.innerHTML = k < up ? '<i class="bi bi-check-lg"></i>' : k === up ? '<i class="bi bi-' + (ph === 1 ? 'clock' : 'lightning-charge-fill') + '"></i>' : '<i class="bi bi-lock"></i>';
    });
    [].forEach.call(bars.children, function (el, k) { el.className = k <= up ? 'on' : ''; });
    var r = $('advRing'); r.classList.add('pop'); setTimeout(function () { r.classList.remove('pop'); }, 350);
  }
  function next() { if (ph < 2) ph++; else if (i < n - 1) { i++; ph = 0; } else { i = 0; ph = 0; } render(); }
  $('advBtn').addEventListener('click', function () { clearInterval(timer); next(); });
  render();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { clearInterval(timer); if (e[0].isIntersecting) timer = setInterval(next, 2400); }).observe(root);
  }
})();
