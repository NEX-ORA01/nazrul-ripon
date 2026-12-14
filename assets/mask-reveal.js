document.querySelectorAll('.mr-frame').forEach(function (frame) {
  var top = frame.querySelector('.mr-top'), ring = frame.querySelector('.mr-ring');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var x = 0, y = 0, r = 0, tx = 0, ty = 0, size = 0, raf = 0; // size: 0.2 = hover, 0.32 = press

  function draw() {
    var goal = frame.clientWidth * size, k = still ? 1 : 0.18;
    x += (tx - x) * k; y += (ty - y) * k; r += (goal - r) * k;
    var on = r > 0.5 ? 'visible' : 'hidden';
    top.style.visibility = ring.style.visibility = on;
    top.style.setProperty('--mx', x + 'px');
    top.style.setProperty('--my', y + 'px');
    top.style.setProperty('--r', r + 'px');
    ring.style.width = ring.style.height = r * 2 + 'px';
    ring.style.transform = 'translate3d(' + (x - r) + 'px,' + (y - r) + 'px,0)';
    var moving = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(goal - r) > 0.3;
    raf = moving ? requestAnimationFrame(draw) : 0;
  }
  function go() { if (!raf) raf = requestAnimationFrame(draw); }
  function aim(e) {
    var b = frame.getBoundingClientRect();
    tx = e.clientX - b.left; ty = e.clientY - b.top;
    if (r < 0.5) { x = tx; y = ty; }
  }
  function off() { size = 0; go(); }

  frame.addEventListener('pointerenter', function (e) { aim(e); size = 0.2; go(); });
  frame.addEventListener('pointermove', function (e) { aim(e); if (!size) size = 0.2; go(); });
  frame.addEventListener('pointerdown', function (e) { aim(e); size = 0.32; go(); });
  frame.addEventListener('pointerup', function (e) { size = e.pointerType === 'mouse' ? 0.2 : 0; go(); });
  frame.addEventListener('pointerleave', off);
  frame.addEventListener('pointercancel', off);
  frame.addEventListener('focus', function () {
    if (!frame.matches(':focus-visible')) return;
    tx = x = frame.clientWidth / 2; ty = y = frame.clientHeight * 0.3; size = 0.32; go();
  });
  frame.addEventListener('blur', off);
});
