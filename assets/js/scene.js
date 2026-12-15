// Draws the animated meadow behind the page. Movement is all in assets/css/scene.css.
(function () {
  const bird = (x, y, s, body, wing) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path fill="${body}" d="M0 14 L16 11 Q28 2 44 6 Q54 5 58 12 Q50 24 34 23 Q20 23 14 17 L0 22z"/>
      <path fill="#ff9d1c" d="M57 9 L67 13 L57 15z"/>
      <circle cx="51" cy="10.5" r="1.9" fill="#1d2440"/>
      <path class="wing" style="animation-delay:-${(x % 7) / 10}s" fill="${wing}" d="M24 14 Q16 -8 4 -18 Q32 -14 43 13z"/>
    </g>`;

  const flock = (cls, style, birds) =>
    `<div class="scene-flock ${cls}" style="${style}"><svg viewBox="0 0 240 110">${birds}</svg></div>`;

  const cloud = (style) => `
    <div class="scene-cloud" style="${style}"><svg viewBox="0 0 220 90">
      <g fill="#fff"><ellipse cx="110" cy="66" rx="104" ry="22"/><circle cx="72" cy="48" r="30"/><circle cx="118" cy="36" r="35"/><circle cx="160" cy="52" r="25"/></g>
    </svg></div>`;

  const tree = (style, a, b, c) => `
    <div class="scene-tree" style="${style}"><svg viewBox="0 0 140 210">
      <path fill="#8a5233" d="M62 210 Q67 150 64 110 L76 110 Q74 150 80 210z"/>
      <path stroke="#8a5233" stroke-width="5" fill="none" d="M70 150 Q88 132 96 112 M69 142 Q52 128 46 112"/>
      <g fill="${a}"><circle cx="40" cy="96" r="34"/><circle cx="100" cy="96" r="35"/><circle cx="70" cy="60" r="42"/></g>
      <g fill="${b}"><circle cx="54" cy="54" r="27"/><circle cx="96" cy="78" r="24"/><circle cx="36" cy="88" r="20"/></g>
      <g fill="${c}"><circle cx="46" cy="44" r="11"/><circle cx="86" cy="64" r="9"/><circle cx="28" cy="80" r="8"/><circle cx="104" cy="104" r="8"/><circle cx="68" cy="92" r="7"/></g>
    </svg></div>`;

  const butterfly = (style, a, b) => `
    <div class="scene-butterfly" style="${style}"><svg viewBox="0 0 40 34">
      <g class="flit l"><path fill="${a}" d="M19 17 Q6 -4 1 6 Q0 17 19 18z"/><path fill="${b}" d="M19 18 Q3 18 6 28 Q13 35 19 20z"/></g>
      <g class="flit r"><path fill="${a}" d="M21 17 Q34 -4 39 6 Q40 17 21 18z"/><path fill="${b}" d="M21 18 Q37 18 34 28 Q27 35 21 20z"/></g>
      <path stroke="#3a2440" stroke-width="2.4" stroke-linecap="round" d="M20 10 V27"/>
      <path stroke="#3a2440" fill="none" d="M20 10 Q18 4 15 3 M20 10 Q22 4 25 3"/>
    </svg></div>`;

  const hills = `
    <div class="scene-hills"><svg viewBox="0 0 1600 480" preserveAspectRatio="none">
      <path fill="#9d8fe0" d="M0 150 C120 60 220 40 340 130 S600 190 760 110 1080 60 1220 130 1460 40 1600 110 V480H0z"/>
      <path fill="#5fc3b4" d="M0 220 C200 120 380 130 600 215 S1050 270 1250 170 1500 130 1600 185 V480H0z"/>
      <path fill="#5ecb7c" d="M0 300 C180 215 330 235 560 305 S1000 340 1200 260 1480 225 1600 280 V480H0z"/>
      <path fill="#86dc6c" d="M0 375 C260 300 480 350 800 365 S1350 320 1600 360 V480H0z"/>
    </svg></div>`;

  const deer = `
    <div class="scene-deer"><svg viewBox="0 0 170 150">
      <g stroke="#a85f2d" stroke-width="7" stroke-linecap="round"><path d="M52 90 L47 144"/><path d="M104 90 L108 144"/></g>
      <path class="deer-tail" fill="#fff3df" d="M38 62 Q24 62 25 78 Q36 78 42 70z"/>
      <path fill="#cf7f40" d="M36 72 Q38 54 62 56 Q88 60 106 52 Q124 56 118 80 Q114 98 92 97 Q72 94 56 99 Q36 98 36 72z"/>
      <path fill="#f6d3a8" d="M56 98 Q74 93 92 97 Q104 97 111 90 Q88 88 70 90 Q56 92 56 98z"/>
      <g stroke="#cf7f40" stroke-width="8" stroke-linecap="round"><path d="M44 84 L38 110 L41 144"/><path d="M112 82 L114 112 L117 144"/></g>
      <g fill="#ffe9c9"><circle cx="58" cy="67" r="3"/><circle cx="70" cy="72" r="3"/><circle cx="82" cy="68" r="3"/><circle cx="64" cy="79" r="2.5"/><circle cx="93" cy="74" r="2.5"/></g>
      <g class="deer-head">
        <path fill="#cf7f40" d="M98 64 Q112 46 118 24 L133 32 Q130 56 119 78z"/>
        <g stroke="#7c4a2a" stroke-width="3.4" stroke-linecap="round" fill="none"><path d="M124 18 Q116 2 122 -14 M119 4 Q110 0 108 -9"/><path d="M130 18 Q134 4 146 -8 M135 5 Q136 -6 133 -13"/></g>
        <path fill="#b96c33" d="M120 20 Q106 12 101 18 Q108 28 121 27z"/>
        <path fill="#cf7f40" d="M117 22 Q126 12 138 20 L156 33 Q159 41 150 42 Q134 43 122 37z"/>
        <path fill="#3b2418" d="M151 31 Q160 33 157 39 Q151 38 151 31z"/>
        <circle cx="136" cy="26" r="2.6" fill="#2b1a12"/>
      </g>
    </svg></div>`;

  const rabbit = `
    <svg viewBox="0 0 70 56">
      <circle cx="8" cy="36" r="7" fill="#fff"/>
      <path fill="#e9dccf" d="M42 18 Q33 -4 39 -8 Q47 -4 48 16z"/>
      <path fill="#fffaf3" d="M8 40 Q8 20 30 20 Q42 20 46 28 Q50 46 40 49 L16 50 Q8 49 8 40z"/>
      <path fill="#fffaf3" d="M48 17 Q44 -8 50 -11 Q58 -4 55 18z"/><path fill="#ffb3c4" d="M50 12 Q48 -3 51 -6 Q55 0 53 13z"/>
      <circle cx="52" cy="25" r="12" fill="#fffaf3"/>
      <circle cx="56" cy="22" r="2" fill="#3a2430"/><circle cx="64" cy="26" r="2" fill="#ff8ba6"/>
      <path fill="#efe3d6" d="M14 50 Q12 36 24 36 Q34 38 32 50z"/>
      <ellipse cx="24" cy="51" rx="11" ry="4" fill="#fffaf3"/><ellipse cx="44" cy="50" rx="7" ry="3.6" fill="#fffaf3"/>
    </svg>`;

  const dots = (n, cls, place) =>
    Array.from({ length: n }, (_, i) => `<i class="${cls}" style="${place(i)}"></i>`).join('');
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
  const stars = `<div class="scene-stars">${dots(90, 'star', (i) => {
    const size = 1.5 + rnd(i, 3) * 2;
    return `left:${rnd(i, 1) * 100}%;top:${rnd(i, 2) * 48}%;width:${size}px;height:${size}px;animation-delay:-${rnd(i, 4) * 4}s`;
  })}</div>`;
  const fireflies = `<div class="scene-fireflies">${dots(22, 'firefly', (i) =>
    `left:${rnd(i, 5) * 100}%;bottom:${40 + rnd(i, 6) * 190}px;animation-delay:-${rnd(i, 7) * 9}s`
  )}</div>`;

  const scene = document.createElement('div');
  scene.className = 'scene';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = [
    '<div class="scene-sun"></div>',
    cloud('top:16vh;animation-delay:-8s'),
    cloud('top:4vh;width:160px;opacity:.85;animation-duration:75s;animation-delay:-62s'),
    cloud('top:36vh;width:180px;opacity:.9;animation-duration:65s;animation-delay:-55s'),
    cloud('top:27vh;width:130px;opacity:.8;animation-duration:85s;animation-delay:-38s'),
    cloud('top:9vh;width:200px;animation-duration:60s;animation-delay:-28s'),
    flock('', 'top:26vh;animation-delay:-5s', bird(150, 40, 0.9, '#ff6b6b', '#d93f5c') + bird(80, 18, 0.7, '#ffc531', '#f08a1d') + bird(60, 72, 0.75, '#2f7df0', '#1b4fc0')),
    flock('back', 'top:44vh;width:190px;animation-duration:38s;animation-delay:-5s', bird(140, 30, 0.8, '#8e5bd6', '#6a35b5') + bird(70, 55, 0.7, '#ff8fc0', '#e0559a')),
    hills,
    tree('bottom:105px;left:calc(var(--gutter) - 125px);width:120px', '#f58ab8', '#ffacd0', '#ffd9ea'),
    tree('bottom:100px;right:calc(var(--gutter) / 2 - 20px);width:150px;animation-delay:-3s', '#1fa35c', '#39bf6c', '#ffd24a'),
    tree('bottom:92px;right:-12px;width:95px;animation-delay:-5s', '#f0793a', '#ff9d4d', '#ffd27a'),
    deer,
    '<div class="scene-grass back"></div>',
    `<div class="scene-rabbit" style="animation-delay:-29s">${rabbit}</div>`,
    '<div class="scene-grass front"></div>',
    butterfly('bottom:230px;left:30px', '#ff7a3d', '#ffc531'),
    butterfly('bottom:170px;right:170px;animation-delay:-5s;animation-duration:17s', '#4f6bff', '#8fd0ff'),
    butterfly('bottom:290px;right:150px;width:26px;animation-delay:-9s', '#ff5fa2', '#ffb7d8'),
    '<div class="scene-dusk"></div>',
    stars,
    '<div class="scene-moon"></div>',
    fireflies,
  ].join('');
  document.body.prepend(scene);

  followClock();
  setInterval(followClock, 60000);

  // Lights the scene for the visitor's local time. Add ?hour=21 to the address to preview one.
  function followClock() {
    const now = new Date();
    const asked = parseFloat(new URLSearchParams(location.search).get('hour'));
    const hour = asked >= 0 && asked <= 24 ? asked : now.getHours() + now.getMinutes() / 60;

    // [hour, sky top, sky middle, horizon, darkness 0-1]; values in between are blended.
    const SKY = [
      [0, '#0a1034', '#18255c', '#37407f', 1],
      [4.5, '#0a1034', '#18255c', '#37407f', 1],
      [6, '#4a5aa6', '#ee97a8', '#ffc78c', 0.35],
      [7.5, '#62b8ee', '#c3e6f4', '#ffe2b0', 0],
      [12, '#229ff0', '#83d8fc', '#e2f7ff', 0],
      [15, '#49b8f0', '#a9e2f7', '#ffe9c9', 0],
      [17.5, '#5d93da', '#ffd08f', '#ffa561', 0.08],
      [19.5, '#3d3b88', '#d9668e', '#ff8d4f', 0.4],
      [21, '#0f1742', '#222f6b', '#464a8a', 0.95],
      [24, '#0a1034', '#18255c', '#37407f', 1],
    ];
    const i = Math.max(1, SKY.findIndex((k) => k[0] >= hour));
    const a = SKY[i - 1];
    const b = SKY[i];
    const p = (hour - a[0]) / (b[0] - a[0]);
    const rgb = (hex) => [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16));
    const blend = (n) => `rgb(${rgb(a[n]).map((v, c) => Math.round(v + (rgb(b[n])[c] - v) * p))})`;
    const dark = a[4] + (b[4] - a[4]) * p;

    // Height above the horizon, 0 to 1: the sun is up 6:00-20:00, the moon 20:00-6:00.
    const sun = Math.sin((Math.PI * (hour - 6)) / 14);
    const moon = Math.sin((Math.PI * ((hour + 4) % 24)) / 10);

    const root = document.documentElement;
    const set = (name, value) => root.style.setProperty(name, value);
    set('--sky-top', blend(1));
    set('--sky-mid', blend(2));
    set('--sky-low', blend(3));
    set('--dark', dark.toFixed(3));
    set('--sun', sun.toFixed(3));
    set('--sun-glow', Math.max(0, sun).toFixed(3));
    set('--moon', Math.max(0, moon).toFixed(3));
    root.classList.toggle('night', dark > 0.6);
  }

  const frame = document.querySelector('.photo-frame');
  if (frame) {
    ladderRabbit(frame);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) zigzagBird();
  }

  // Home page: now and then one bird zig-zags across in front of the page.
  function zigzagBird() {
    const FLIGHT = 11000;
    const COLORS = [['#ff6b6b', '#d93f5c'], ['#2f7df0', '#1b4fc0'], ['#ffc531', '#f08a1d'], ['#8e5bd6', '#6a35b5']];
    const layer = document.createElement('div');
    layer.className = 'climb-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
    let flights = 0;

    setTimeout(fly, 5000);

    function fly() {
      const [body, wing] = COLORS[flights % COLORS.length];
      const dir = flights % 2 ? -1 : 1;
      flights += 1;
      layer.innerHTML = `<div class="front-bird"><svg viewBox="0 -20 68 46">${bird(0, 0, 1, body, wing)}</svg></div>`;
      const el = layer.firstElementChild;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const base = H * (0.35 + Math.random() * 0.25);
      const zigs = 3 + Math.random() * 1.5;
      const sharp = H * 0.13;
      const at = (p) => ({
        x: dir > 0 ? -90 + (W + 180) * p : W + 90 - (W + 180) * p,
        // a softened triangle wave for the zig-zag, plus a slow wander
        y: base + sharp * Math.asin(0.96 * Math.sin(2 * Math.PI * zigs * p)) + H * 0.07 * Math.sin(5 * p + flights),
      });

      const began = performance.now();
      requestAnimationFrame(function step(now) {
        const p = Math.max(0, now - began) / FLIGHT;
        if (p >= 1) {
          layer.textContent = '';
          setTimeout(fly, 14000 + Math.random() * 12000);
          return;
        }
        const a = at(p);
        const b = at(p + 0.012);
        const tilt = (Math.atan2(b.y - a.y, Math.abs(b.x - a.x)) * 180) / Math.PI;
        el.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, -50%) scaleX(${dir}) rotate(${tilt * 0.7}deg)`;
        requestAnimationFrame(step);
      });
    }
  }

  // Home page: a ladder stands in the meadow with its top level with the head in the photo.
  // A rabbit climbs it, leaps across onto the head, sits a while, then leaps back.
  // Everything is measured each frame, so it stays lined up while the page scrolls.
  function ladderRabbit(frame) {
    const HOPS = 12; // hops to climb the ladder
    const GROUND = 84; // ladder foot, pixels above the bottom of the window
    const LEAP = 80; // height of the big leap

    const ladder = document.createElement('div');
    ladder.className = 'scene-ladder';
    scene.insertBefore(ladder, scene.querySelector('.scene-grass'));

    const headSpot = () => {
      const r = frame.getBoundingClientRect();
      return { x: r.left + r.width * 0.515, y: r.top + r.height * 0.285 };
    };
    const fitLadder = () => { ladder.style.top = headSpot().y + 'px'; };
    fitLadder();
    window.addEventListener('scroll', fitLadder, { passive: true });
    window.addEventListener('resize', fitLadder);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layer = document.createElement('div');
    layer.className = 'climb-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `<div class="climber">${rabbit}</div>`;
    document.body.append(layer);
    const climber = layer.firstElementChild;

    const arc = (p) => 4 * p * (1 - p);
    const mix = (a, b, p) => a + (b - a) * p;
    // Moves in distinct hops: travel during the first 70% of each hop, then land.
    const hopping = (p, n) => {
      const k = Math.min(Math.floor(p * n), n - 1);
      const f = Math.min((p * n - k) / 0.7, 1);
      return { travel: (k + f) / n, lift: arc(f) };
    };

    // Each phase: [milliseconds, (progress, foot, top, head) => pose]
    const phases = [
      [1800, (p, foot) => ({ ...foot, face: -1 })],
      [5400, (p, foot, top) => {
        const h = hopping(p, HOPS);
        return { x: top.x, y: mix(foot.y, top.y, h.travel) - 8 * h.lift, face: -1, tilt: 12 };
      }],
      [900, (p, foot, top) => ({ ...top, face: -1, squash: p > 0.4 ? 0.22 * arc((p - 0.4) / 0.6) : 0 })],
      [1000, (p, foot, top, head) => ({
        x: mix(top.x, head.x, p), y: mix(top.y, head.y, p) - LEAP * arc(p), face: -1, tilt: mix(-22, 18, p),
      })],
      [1500, (p, foot, top, head) => {
        const h = hopping(p, 3);
        return { x: head.x, y: head.y - 20 * h.lift, face: p > 1 / 3 && p < 2 / 3 ? 1 : -1 };
      }],
      [4000, (p, foot, top, head) => ({ ...head, face: p < 0.6 ? -1 : 1, squash: p > 0.88 ? 0.22 * arc((p - 0.88) / 0.12) : 0 })],
      [1000, (p, foot, top, head) => ({
        x: mix(head.x, top.x, p), y: mix(head.y, top.y, p) - LEAP * arc(p), face: 1, tilt: mix(-22, 18, p),
      })],
      [500, (p, foot, top) => ({ ...top, face: 1 })],
      [3800, (p, foot, top) => {
        const h = hopping(p, HOPS);
        return { x: top.x, y: mix(top.y, foot.y, h.travel) - 8 * h.lift, face: 1 };
      }],
    ];
    const cycle = phases.reduce((sum, [ms]) => sum + ms, 0);
    const began = performance.now();

    (function draw(now) {
      let t = Math.max(0, now - began) % cycle;
      let k = 0;
      while (t >= phases[k][0]) t -= phases[k++][0];

      const head = headSpot();
      const l = ladder.getBoundingClientRect();
      // On narrow windows there is no ladder, so the rabbit leaps in from the screen edge.
      const x = l.width ? l.left + l.width / 2 : window.innerWidth + 40;
      const pose = phases[k][1](t / phases[k][0], { x, y: window.innerHeight - GROUND }, { x, y: head.y }, head);

      const squash = pose.squash || 0;
      climber.style.transform =
        `translate(${pose.x}px, ${pose.y}px) translate(-50%, -96%) ` +
        `scale(${pose.face * (1 + squash)}, ${1 - squash}) rotate(${pose.tilt || 0}deg)`;
      requestAnimationFrame(draw);
    })(began);
  }
})();
