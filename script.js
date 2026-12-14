/* Change your details here */
const CONTENT = {
  name: 'Nazrul Islam Ripon',
  title: 'Vibe Coder',
  tagline: 'AI website developer. I turn ideas into working websites with AI.',
  about: 'I am a vibe coder and AI website developer. I build websites with Claude, Gemini and ChatGPT, keep the code on GitHub and ship it on Vercel.',
  tools: ['Claude', 'Gemini', 'ChatGPT', 'Vercel', 'GitHub'],
  projects: [{ name: 'PDF-Ghor', url: 'https://pdfghor.xyz/' }],
  email: 'nazrullislamriipon@gmail.com',
  whatsapp: '+8801309771853',
  socials: [] // e.g. { name: 'GitHub', url: 'https://github.com/yourname' }
};
/* Design based on jaman-mahi-portfolio.vercel.app by Jaman Mahi */
const C = CONTENT, $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-c]').forEach(e => e.textContent = C[e.dataset.c]);
$('#tools').innerHTML = C.tools.map(t => `<li>${t}</li>`).join('');
$('#projects').innerHTML = C.projects.map(p => `<a class="project" href="${p.url}" target="_blank" rel="noopener"><b>${p.name}</b><span>${new URL(p.url).hostname}</span><i>Visit site</i></a>`).join('');
$('#mail').href = 'mailto:' + C.email; $('#mail').textContent = C.email;
$('#wa').href = 'https://wa.me/' + C.whatsapp.replace(/\D/g, ''); $('#wa').textContent = 'WhatsApp ' + C.whatsapp;
$('#socials').innerHTML = C.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join('');
$('#copy').onclick = e => navigator.clipboard.writeText(C.email).then(() => e.target.textContent = 'Copied', () => e.target.textContent = 'Select the email to copy');
setTimeout(() => $('#loader').remove(), 700);

/* Hanging ID card: Verlet rope */
(() => {
  const stage = $('#stage'), card = $('#card'), path = $('#strap'), N = 12;
  $('#straptext').textContent = `${C.title} • ${C.name} • `.toUpperCase().repeat(6);
  let p, L, ax, drag = null, raf = 0, rest = 0;
  function init() {
    ax = stage.clientWidth / 2; L = innerWidth < 800 ? 110 : 190;
    const off = still ? 0 : -(L + 420);
    p = Array.from({ length: N + 1 }, (_, i) => { const y = L * i / N + off, x = ax + (still ? 0 : i * 4); return { x, y, ox: x, oy: y }; });
    render(); go();
  }
  function step() {
    for (let i = 1; i <= N; i++) {
      const q = p[i]; if (drag && i === N) continue;
      let vx = (q.x - q.ox) * .982, vy = (q.y - q.oy) * .982, v = Math.hypot(vx, vy);
      if (v > 16) { vx *= 16 / v; vy *= 16 / v; }
      q.ox = q.x; q.oy = q.y; q.x += vx; q.y += vy + .55;
    }
    for (let k = 0; k < 30; k++) for (let i = 0; i < N; i++) {
      const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d <= L / N) continue;
      const fa = i === 0 ? 0 : 1, fb = drag && i === N - 1 ? 0 : 1, f = (d - L / N) / d / (fa + fb || 1);
      a.x += dx * f * fa; a.y += dy * f * fa; b.x -= dx * f * fb; b.y -= dy * f * fb;
    }
    p[0].x = ax; p[0].y = 0;
  }
  function render() {
    const e = p[N], a = p[N - 3];
    path.setAttribute('d', 'M' + p.map(q => q.x.toFixed(1) + ' ' + q.y.toFixed(1)).join(' L'));
    card.style.transform = `translate(${e.x - 125}px,${e.y - 8}px) rotate(${-Math.atan2(e.x - a.x, Math.max(e.y - a.y, 1))}rad) scale(var(--s))`;
  }
  function loop() {
    step(); render();
    const moving = p.reduce((m, q) => Math.max(m, Math.abs(q.x - q.ox) + Math.abs(q.y - q.oy)), 0);
    rest = moving < .05 ? rest + 1 : 0;
    raf = drag || rest < 30 ? requestAnimationFrame(loop) : 0;
  }
  function go() { rest = 0; if (!raf && !still) raf = requestAnimationFrame(loop); }
  const move = ev => { const b = stage.getBoundingClientRect(), e = p[N]; e.x = ev.clientX - b.left - drag.x; e.y = ev.clientY - b.top - drag.y; };
  card.addEventListener('pointerdown', ev => { if (still) return; const b = stage.getBoundingClientRect(); drag = { x: ev.clientX - b.left - p[N].x, y: ev.clientY - b.top - p[N].y }; card.setPointerCapture(ev.pointerId); go(); });
  card.addEventListener('pointermove', ev => drag && move(ev));
  const up = () => { if (!drag) return; drag = null; const e = p[N]; e.ox = e.x - (e.x - e.ox) * .5; e.oy = e.y - (e.y - e.oy) * .5; go(); };
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
  let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; init(); } });
  setTimeout(init, 700);
})();

/* Goo button and cursor ring: mouse devices only */
if (!still && matchMedia('(pointer: fine)').matches) {
  const blob = $('#blob'), goo = $('#goo'), dots = [...document.querySelectorAll('.cur')];
  const at = dots.map(() => [-99, -99]); let mx = -99, my = -99, bx = 0, by = 0, raf = 0;
  const tick = () => {
    let moving = 0;
    dots.forEach((d, i) => { const k = [1, .2, .12][i], q = at[i]; q[0] += (mx - q[0]) * k; q[1] += (my - q[1]) * k; d.style.transform = `translate3d(${q[0]}px,${q[1]}px,0)`; moving += Math.abs(mx - q[0]) + Math.abs(my - q[1]); });
    const b = goo.getBoundingClientRect(); let dx = mx - (b.left + b.width / 2), dy = my - (b.top + b.height / 2);
    if (Math.hypot(dx, dy) > 180) dx = dy = 0;
    bx += (dx - bx) * .15; by += (dy - by) * .15; blob.style.transform = `translate(${bx}px,${by}px)`;
    moving += Math.abs(dx - bx) + Math.abs(dy - by);
    raf = moving > .3 ? requestAnimationFrame(tick) : 0;
  };
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    const t = e.target, hot = t.closest('a,button,#card'), hide = t.closest('.mr-frame');
    dots.forEach(d => { d.classList.toggle('hot', !!hot); d.style.opacity = hide ? 0 : 1; });
    if (!raf) raf = requestAnimationFrame(tick);
  });
}
