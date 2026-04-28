import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import './Hero.css';

/* ── helpers ── */
function hashN(n) {
  let h = n * 2654435761 >>> 0;
  h ^= h >> 16; h = Math.imul(h, 0x45d9f3b) >>> 0; h ^= h >> 16;
  return (h >>> 0) / 4294967296;
}

function makeStone(w, h, type, seed) {
  const offC = document.createElement('canvas');
  offC.width = w; offC.height = h;
  const oc = offC.getContext('2d');
  const grd = oc.createLinearGradient(0, 0, w * 1.1, h * 1.1);

  const palettes = {
    marble:   [['#D5CFC7','#ECE6DE','#BFBAB2','#DEDAD2','#CCC6BE','#E8E2DA']],
    granite:  [['#282218','#342E26','#2A2420','#2C2620','#201C18','#1E1A14'],
               ['#8A6A44','#B8926A','#786040','#C49870','#9E7850','#685030']],
    slate:    [['#484340','#686460','#3C3835','#565452','#4A4844','#303028']],
  };

  const key    = ['marble','granite','granite','slate'][Math.floor(hashN(seed * 3) * 4)];
  const pal    = palettes[key][Math.floor(hashN(seed * 7) * palettes[key].length)];
  const stops  = [0, 0.18, 0.35, 0.53, 0.70, 0.88, 1.0];
  const order  = pal.map((c, i) => ({ c, v: hashN(seed * 11 + i) })).sort((a, b) => a.v - b.v);
  stops.forEach((s, i) => grd.addColorStop(s, order[i % order.length].c));

  oc.fillStyle = grd;
  oc.fillRect(0, 0, w, h);

  for (let i = 0; i < 6; i++) {
    const vx = hashN(seed * 31 + i) * w;
    const vy = hashN(seed * 37 + i) * h;
    const vr = oc.createRadialGradient(vx, vy, 0, vx, vy, w * (0.18 + hashN(seed * 41 + i) * 0.28));
    vr.addColorStop(0, `rgba(201,169,110,${(0.05 + hashN(seed * 43 + i) * 0.12).toFixed(3)})`);
    vr.addColorStop(1, 'transparent');
    oc.fillStyle = vr;
    oc.fillRect(0, 0, w, h);
  }

  for (let v = 0; v < 4; v++) {
    const vx1 = hashN(seed * 53 + v) * w;
    const vy1 = hashN(seed * 59 + v) * h;
    const vx2 = hashN(seed * 67 + v) * w;
    const vy2 = hashN(seed * 71 + v) * h;
    const vg  = oc.createLinearGradient(vx1, vy1, vx2, vy2);
    const alpha = 0.08 + hashN(seed * 73 + v) * 0.14;
    vg.addColorStop(0, 'transparent');
    vg.addColorStop(0.35 + hashN(seed * 79 + v) * 0.25, `rgba(180,165,150,${alpha.toFixed(3)})`);
    vg.addColorStop(1, 'transparent');
    oc.strokeStyle = vg;
    oc.lineWidth   = 0.5 + hashN(seed * 83 + v) * 2.5;
    oc.beginPath();
    oc.moveTo(vx1, vy1);
    const cpx = hashN(seed * 89 + v) * w;
    const cpy = hashN(seed * 97 + v) * h;
    oc.quadraticCurveTo(cpx, cpy, vx2, vy2);
    oc.stroke();
  }
  return offC;
}

const ZONES = [
  [0.00, 0.18, 0.00, 1.00, 0],
  [0.82, 1.00, 0.00, 1.00, 0],
  [0.15, 0.50, 0.00, 0.40, 1],
  [0.50, 0.85, 0.00, 0.40, 1],
  [0.15, 0.50, 0.60, 1.00, 1],
  [0.50, 0.85, 0.60, 1.00, 1],
];

const TILE_PARAMS = [
  {sz:200,yf:.15,zone:0},{sz:160,yf:.45,zone:0},{sz:220,yf:.72,zone:0},
  {sz:180,yf:.25,zone:0},{sz:190,yf:.60,zone:0},{sz:150,yf:.88,zone:0},
  {sz:200,yf:.15,zone:1},{sz:160,yf:.45,zone:1},{sz:220,yf:.72,zone:1},
  {sz:180,yf:.25,zone:1},{sz:190,yf:.60,zone:1},{sz:150,yf:.88,zone:1},
  {sz:140,yf:.18,zone:2},{sz:155,yf:.58,zone:2},{sz:130,yf:.82,zone:2},
  {sz:140,yf:.18,zone:3},{sz:155,yf:.58,zone:3},{sz:130,yf:.82,zone:3},
  {sz:140,yf:.18,zone:4},{sz:155,yf:.58,zone:4},{sz:130,yf:.82,zone:4},
  {sz:140,yf:.18,zone:5},{sz:155,yf:.58,zone:5},{sz:130,yf:.82,zone:5},
];

export default function Hero() {
  const { navigate, gotoSection } = useApp();
  const bgRef     = useRef(null);
  const marbleRef = useRef(null);
  const countRef  = useRef(null);
  const mousePos  = useRef({ x: 0.5, y: 0.5 });

  /* ── bg canvas ── */
  useEffect(() => {
    const canvas = bgRef.current;
    const ctx    = canvas.getContext('2d');
    let W, H, particles = [], raf;

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const addParticle = () => {
      particles.push({
        x: Math.random() * W, y: H,
        vy: -(0.3 + Math.random() * 0.5),
        size: 0.5 + Math.random() * 1.5,
        alpha: 0,
        maxAlpha: 0.1 + Math.random() * 0.15,
        life: 0, maxLife: 200 + Math.random() * 300,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const grd = ctx.createLinearGradient(0, 0, 0, H);
      grd.addColorStop(0, '#0A0705');
      grd.addColorStop(0.5, '#0E0B09');
      grd.addColorStop(1, '#140F0B');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      if (Math.random() < 0.04) addParticle();

      particles = particles.filter(p => p.life < p.maxLife);
      particles.forEach(p => {
        p.life++; p.y += p.vy;
        p.alpha = p.life < 30 ? (p.life / 30) * p.maxAlpha : p.life > p.maxLife - 40 ? ((p.maxLife - p.life) / 40) * p.maxAlpha : p.maxAlpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,169,110,${p.alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  /* ── marble canvas ── */
  useEffect(() => {
    const canvas = bgRef.current?.parentElement?.querySelector('#marbleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, tiles = [], t = 0, raf2;
    let mx = 0.5, my = 0.5;

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const initTiles = () => {
      tiles = [];
      TILE_PARAMS.forEach((p, i) => {
        const z    = ZONES[p.zone];
        const seed = i * 17 + 3;
        const w = p.sz * (0.85 + hashN(seed) * 0.35);
        const h = p.sz;
        const tile = makeStone(w, h, 'mixed', seed);
        const x    = (z[0] + (z[1] - z[0]) * (0.2 + (i % 3) * 0.28)) * W;
        const y    = (z[2] + (z[3] - z[2]) * p.yf) * H;
        tiles.push({
          tile, x, y, w, h,
          speed:    0.14 + (i % 5) * 0.05,
          phase:    i * 0.94,
          rotBase:  Math.sin(seed * 2.1) * 16,
          rotAmp:   0.9 + (i % 3) * 0.55,
          driftAmp: 10 + (i % 4) * 5,
          opacity:  0.28 + (i % 2) * 0.08,
          zone: p.zone,
        });
      });
    };

    const drawMarbles = (time) => {
      t = time * 0.0008;
      ctx.clearRect(0, 0, W, H);
      const pxOff = (mx - 0.5) * 20;
      const pyOff = (my - 0.5) * 11;

      tiles.forEach((tile, i) => {
        const floatY = Math.sin(t * tile.speed + tile.phase) * tile.driftAmp;
        const floatX = Math.cos(t * tile.speed * 0.62 + tile.phase * 1.3) * (tile.driftAmp * 0.38);
        const rot    = tile.rotBase + Math.sin(t * tile.speed * 0.8 + tile.phase) * tile.rotAmp;
        const fadeIn = Math.min(1, (time - i * 220) / 1300);
        if (fadeIn <= 0) return;
        const depth  = tile.zone <= 1 ? 0.45 : 0.22;
        const drawX  = tile.x + floatX + pxOff * depth;
        const drawY  = tile.y + floatY + pyOff * depth;
        ctx.save();
        ctx.globalAlpha    = tile.opacity * fadeIn;
        ctx.shadowColor    = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur     = 28;
        ctx.shadowOffsetX  = 5;
        ctx.shadowOffsetY  = 10;
        ctx.translate(drawX, drawY);
        ctx.rotate(rot * Math.PI / 180);
        ctx.drawImage(tile.tile, -tile.w / 2, -tile.h / 2, tile.w, tile.h);
        ctx.restore();
      });
      raf2 = requestAnimationFrame(drawMarbles);
    };

    const onMove = (e) => { mx = e.clientX / W; my = e.clientY / H; };
    document.addEventListener('mousemove', onMove);
    window.addEventListener('resize', () => { resize(); initTiles(); });
    resize(); initTiles();
    raf2 = requestAnimationFrame(drawMarbles);
    return () => { cancelAnimationFrame(raf2); document.removeEventListener('mousemove', onMove); };
  }, []);

  /* ── count-up ── */
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = countRef.current;
      if (!el) return;
      let n = 0;
      const interval = setInterval(() => {
        n = Math.min(n + 9, 500);
        el.textContent = n + (n >= 500 ? '+' : '');
        if (n >= 500) clearInterval(interval);
      }, 20);
    }, 2700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero">
      <canvas id="hCanvas"      ref={bgRef} />
      <canvas id="marbleCanvas" ref={marbleRef} />

      <div className="hero-center">
        <p className="h-eyebrow-txt">Premium Natural Stone · Est. 2005</p>
        <h1 className="h-title">
          <span className="l1">Verona</span>
          <span className="l2">Granites</span>
        </h1>
        <p className="h-tagline">Marble · Granite · Tiles · Slate</p>
        <div className="h-actions">
          <button className="btn-g" onClick={() => navigate('collections')}>Explore Collections →</button>
          <button className="btn-o" onClick={() => gotoSection('contact-s')}>Get a Quote</button>
        </div>
      </div>

      <div className="h-stats">
        <div className="h-si"><div className="h-sn" ref={countRef}>0+</div><div className="h-sl">Stone Varieties</div></div>
        <div className="h-si"><div className="h-sn">4.9 ★</div><div className="h-sl">Google Rating</div></div>
        <div className="h-si"><div className="h-sn">Free</div><div className="h-sl">Delivery Available</div></div>
        <div className="h-si"><div className="h-sn">9–8 PM</div><div className="h-sl">Open Daily</div></div>
      </div>
    </section>
  );
}
