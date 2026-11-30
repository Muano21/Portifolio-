// ===== Starfield with mouse parallax and shooting stars =====
const cv = document.getElementById('space');
const ctx = cv.getContext('2d');
let W, H, stars = [], shots = [], mx = 0, my = 0;

function resize() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;
  stars = Array.from({ length: Math.min(260, W / 5) }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    z: Math.random() * 2 + 0.3,
    t: Math.random() * 6
  }));
}
addEventListener('resize', resize);
resize();
addEventListener('mousemove', e => {
  mx = e.clientX / W - 0.5;
  my = e.clientY / H - 0.5;
});

function draw() {
  ctx.clearRect(0, 0, W, H);

  for (const s of stars) {
    s.t += 0.03;
    s.y += 0.05 * s.z;
    if (s.y > H) s.y = 0;
    const x = s.x - mx * 30 * s.z;
    const y = s.y - my * 30 * s.z;
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(s.t);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, s.z * 0.8, 0, 7);
    ctx.fill();
  }

  if (Math.random() < 0.008) shots.push({ x: Math.random() * W, y: Math.random() * H * 0.4, l: 0 });
  shots = shots.filter(s => s.l < 60);
  for (const s of shots) {
    s.l++;
    s.x += 12;
    s.y += 6;
    const g = ctx.createLinearGradient(s.x, s.y, s.x - 80, s.y - 40);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, 'transparent');
    ctx.globalAlpha = 1 - s.l / 60;
    ctx.strokeStyle = g;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - 80, s.y - 40);
    ctx.stroke();
  }

  requestAnimationFrame(draw);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();

// ===== Name typing: one letter at a time, stops when finished =====
// ===== Typing sequence: name, then intro, then the line under the photo =====
function typeInto(el, speed, done) {
  const full = el.dataset.text;
  el.setAttribute('aria-label', full);
  el.innerHTML = '<span class="shown"></span><span class="rest"></span>';
  const shown = el.firstChild, rest = el.lastChild;
  let i = 0;
  (function step() {
    shown.textContent = full.slice(0, i);
    rest.textContent = full.slice(i);
    if (i++ < full.length) setTimeout(step, speed);
    else if (done) done();
  })();
}

const nameEl = document.getElementById('name');
const fullName = 'Hi, I’m Blessing\nMubvafhi';
let n = 0;

function typeName() {
  nameEl.textContent = fullName.slice(0, ++n);
  if (n < fullName.length) {
    setTimeout(typeName, 130);
  } else {
    document.querySelector('.hero .caret').classList.add('done');
    typeInto(document.getElementById('intro'), 28, () => {
      typeInto(document.getElementById('explore'), 45);
    });
  }
}
setTimeout(typeName, 500);

// ===== 3D tilt on skill cards =====
document.querySelectorAll('.skill').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(500px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => (card.style.transform = ''));
});
// ===== 3D tilt on profile photo =====
const me = document.querySelector('.me');
const photoArea = document.querySelector('.hero-photo');

photoArea.addEventListener('pointermove', e => {
  const r = me.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  me.classList.remove('leaving');
  me.style.setProperty('--ry', (x * 28) + 'deg');
  me.style.setProperty('--rx', (-y * 28) + 'deg');
  me.style.setProperty('--gx', ((x + 0.5) * 100) + '%');
  me.style.setProperty('--gy', ((y + 0.5) * 100) + '%');
});

photoArea.addEventListener('pointerleave', () => {
  me.classList.add('leaving');
  me.style.setProperty('--rx', '0deg');
  me.style.setProperty('--ry', '0deg');
  me.style.setProperty('--gx', '50%');
  me.style.setProperty('--gy', '30%');
});
// ===== Highlight the active nav link while scrolling =====
const navLinks = [...document.querySelectorAll('nav a')];
document.querySelectorAll