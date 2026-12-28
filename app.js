// app.js — Motor Principal Printing Shop Soluciones Gráficas:
// • Física de resortes en WebAssembly (SpringBank)
// • Muestrario 3D PBR de 6 texturas de papel (Three.js + RoomEnvironment + Web Worker)
// • Fondo Canvas CMYK + Animación de Registro Fotomecánico inmune al scroll
// • Modales, Guía de Presupuesto con WhatsApp precargado, Galería + Lightbox y Horarios UTC-3

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  RAW_BASE,
  GALLERY_PHOTOS,
  INFO_MODALS,
  QUOTE_GUIDES,
  FINISHES,
  waUrl,
  createSwatchMaps,
} from './card-textures.js';

const isMobilePerf =
  window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

/* ==========================================================================
   1. HÁPTICA Y MICRO AUDIO TÁCTIL (0 KB · WEB AUDIO API)
   ========================================================================== */
let soundEnabled = false;
let audioCtx = null;

function triggerHaptic(ms = 8) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(ms); } catch {}
  }
}

function playTactileTone(freq = 540, duration = 0.048, vol = 0.025) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.65, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {}
}

document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('a, button, .photo-tile, .reg-strip-badge, .logo-coin-free')) {
    triggerHaptic(7);
  }
}, { passive: true });

/* ==========================================================================
   2. MODO DUAL (PAPEL ILUSTRACIÓN CLARO ↔ PRENSA OFFSET OSCURO)
   ========================================================================== */
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleLabel = document.getElementById('themeToggleLabel');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const soundToggleLabel = document.getElementById('soundToggleLabel');
const metaThemeColor = document.getElementById('metaThemeColor');

function applyTheme(mode) {
  const safe = mode === 'press' ? 'press' : 'paper';
  document.documentElement.setAttribute('data-theme', safe);
  document.body.setAttribute('data-theme', safe);
  if (themeToggleLabel) {
    themeToggleLabel.textContent = safe === 'press' ? 'Modo Papel' : 'Modo Prensa';
  }
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', safe === 'press' ? '#0B0D12' : '#F5F3EE');
  }
  try { localStorage.setItem('ps_theme', safe); } catch {}
}

themeToggleBtn?.addEventListener('click', () => {
  const next = document.body.getAttribute('data-theme') === 'press' ? 'paper' : 'press';
  applyTheme(next);
  playTactileTone(next === 'press' ? 420 : 620, 0.05);
});

soundToggleBtn?.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggleBtn.classList.toggle('is-active', soundEnabled);
  if (soundToggleLabel) {
    soundToggleLabel.textContent = soundEnabled ? '🔊 Sonido' : '🔈 Sonido';
  }
  if (soundEnabled) playTactileTone(660, 0.06, 0.03);
});

/* ==========================================================================
   3. FONDO CANVAS CMYK: CRUCES DE REGISTRO + PUNTOS SEMITONO
   ========================================================================== */
const AmbientPressCanvas = (() => {
  const canvas = document.getElementById('pressCanvas');
  if (!canvas) return { setPaused() {} };
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1, paused = false, lastTs = 0, clock = 0;
  let px = 0, py = 0, tpx = 0, tpy = 0;

  const marks = Array.from({ length: 14 }, (_, i) => ({
    x: ((i * 73 + 17) % 100) / 100,
    y: ((i * 41 + 29) % 100) / 100,
    r: 5 + (i % 3) * 2.5,
    speed: 0.008 + (i % 4) * 0.003,
    colIdx: i % 4,
    phase: i * 1.1,
  }));

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(dt) {
    clock += dt;
    px += (tpx - px) * Math.min(1, dt * 3.5);
    py += (tpy - py) * Math.min(1, dt * 3.5);

    ctx.clearRect(0, 0, W, H);
    const isDark = document.body.getAttribute('data-theme') === 'press';

    const step = 30;
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.045)' : 'rgba(13,16,20,0.05)';
    for (let y = 16; y < H; y += step) {
      for (let x = 16; x < W; x += step) {
        const dx = (x / W - 0.5) * 2;
        const dy = (y / H - 0.5) * 2;
        const edge = Math.min(1, Math.hypot(dx, dy) * 0.85);
        if (edge < 0.42) continue;
        const rad = (edge - 0.35) * 1.85;
        ctx.beginPath();
        ctx.arc(x - px * 6, y - py * 4, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const colors = isDark
      ? ['rgba(0,174,239,0.22)', 'rgba(236,0,140,0.20)', 'rgba(255,208,0,0.18)', 'rgba(255,255,255,0.16)']
      : ['rgba(0,159,227,0.18)', 'rgba(230,0,126,0.16)', 'rgba(217,164,0,0.18)', 'rgba(13,16,20,0.14)'];

    ctx.lineWidth = 1.2;
    for (let i = 0; i < marks.length; i++) {
      const m = marks[i];
      const mx = m.x * W + Math.sin(clock * 0.4 + m.phase) * 14 + px * 16;
      const my = ((m.y - clock * m.speed) % 1 + 1) % 1 * H + py * 12;
      ctx.strokeStyle = colors[m.colIdx];
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.moveTo(mx - m.r * 1.5, my); ctx.lineTo(mx + m.r * 1.5, my);
      ctx.moveTo(mx, my - m.r * 1.5); ctx.lineTo(mx, my + m.r * 1.5);
      ctx.stroke();
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (paused) { lastTs = now; return; }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    draw(dt);
  }

  resize();
  draw(0.016);
  lastTs = performance.now();
  requestAnimationFrame(loop);
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      tpx = (e.clientX / window.innerWidth - 0.5) * 2;
      tpy = (e.clientY / window.innerHeight - 0.5) * 2;
    }
  }, { passive: true });
  window.addEventListener('scroll', () => {
    tpy = Math.max(-1.4, Math.min(1.4, (window.scrollY || 0) * 0.0015));
  }, { passive: true });

  return { setPaused: (v) => { paused = v; } };
})();

/* ==========================================================================
   4. ANIMACIÓN DE REGISTRO CMYK (MATEMÁTICA INMUNE AL SCROLL VERTICAL)
   ========================================================================== */
function initRegReveal() {
  const container = document.getElementById('regContainer');
  const crosshair = document.getElementById('regCrosshair');
  const elStart = document.getElementById('regTextStart');
  const elMid = document.getElementById('regTextMid');
  const elEnd = document.getElementById('regTextEnd');
  if (!container || !crosshair || !elStart || !elMid || !elEnd) return;

  function wrapChars(el) {
    const text = el.textContent;
    el.innerHTML = '';
    const out = [];
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const sp = document.createElement('span');
      if (ch === ' ') {
        sp.className = 'char char-space';
        sp.innerHTML = '&nbsp;';
      } else {
        sp.className = 'char';
        sp.textContent = ch;
      }
      el.appendChild(sp);
      out.push(sp);
    }
    return out;
  }

  const allChars = [...wrapChars(elStart), ...wrapChars(elMid), ...wrapChars(elEnd)];
  let metrics = [];
  let finished = false;
  let rafId = null;

  function measure() {
    const cRect = container.getBoundingClientRect();
    metrics = allChars.map((el) => {
      const r = el.getBoundingClientRect();
      return { el, cx: (r.left - cRect.left) + r.width / 2, done: false };
    });
  }

  const halfLens = 9;
  function placeCrosshair(localX, rot = 0, scale = 1) {
    crosshair.style.transform = `translate3d(${(localX - halfLens).toFixed(2)}px, -50%, 0) scale(${scale}) rotate(${rot}deg)`;
  }

  function runScan() {
    if (rafId) cancelAnimationFrame(rafId);
    finished = false;
    elMid.classList.remove('locked');
    allChars.forEach((c) => c.classList.remove('registered'));
    measure();
    if (metrics.length === 0) return;

    const startX = metrics[0].cx - 16;
    const endX = metrics[metrics.length - 1].cx + 18;
    const cRect = container.getBoundingClientRect();
    const midRect = elMid.getBoundingClientRect();
    const midCenterX = (midRect.left - cRect.left) + midRect.width / 2;
    const dur = 2100;

    crosshair.style.opacity = '1';
    let t0 = null;

    function step(now) {
      if (!t0) t0 = now;
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 2.2);
      const x = startX + (endX - startX) * ease;
      placeCrosshair(x, p * 180, p > 0.85 ? 1.08 : 1);

      if (x >= midCenterX) elMid.classList.add('locked');
      for (let i = 0; i < metrics.length; i++) {
        if (!metrics[i].done && x >= metrics[i].cx) {
          metrics[i].done = true;
          metrics[i].el.classList.add('registered');
        }
      }

      if (p < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        finished = true;
        metrics.forEach((m) => { m.done = true; m.el.classList.add('registered'); });
        elMid.classList.add('locked');
        dockRight();
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function dockRight() {
    if (!metrics.length) return;
    const cRect = container.getBoundingClientRect();
    const lastRect = metrics[metrics.length - 1].el.getBoundingClientRect();
    placeCrosshair((lastRect.right - cRect.left) + 11, 0, 0.96);
  }

  let started = false;
  function safeStart() {
    if (started) return;
    started = true;
    runScan();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(safeStart).catch(safeStart);
  }
  setTimeout(safeStart, 300);

  window.addEventListener('resize', () => {
    if (finished) { measure(); dockRight(); }
  }, { passive: true });

  container.addEventListener('click', () => {
    playTactileTone(620, 0.05);
    runScan();
  });
}

/* ==========================================================================
   5. BANCO DE RESORTES EN WEBASSEMBLY (HEREDADO DEL MOTOR GIFT CARDS 3D)
   ========================================================================== */
const WASM_SPRING_BYTES = new Uint8Array([
  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
  0x01, 0x09, 0x01, 0x60, 0x05, 0x7f, 0x7d, 0x7d, 0x7d, 0x7d, 0x00,
  0x03, 0x02, 0x01, 0x00,
  0x05, 0x03, 0x01, 0x00, 0x01,
  0x07, 0x0e, 0x02, 0x03, 0x6d, 0x65, 0x6d, 0x02, 0x00, 0x04, 0x73, 0x74, 0x65, 0x70, 0x00, 0x00,
  0x0a, 0x40, 0x01, 0x3e, 0x01, 0x02, 0x7d,
  0x20, 0x00, 0x2a, 0x02, 0x00, 0x21, 0x05,
  0x20, 0x00, 0x2a, 0x02, 0x04, 0x21, 0x06,
  0x20, 0x01, 0x20, 0x05, 0x93, 0x20, 0x02, 0x94, 0x20, 0x06, 0x20, 0x03, 0x94, 0x93,
  0x20, 0x04, 0x94, 0x20, 0x06, 0x92, 0x22, 0x06,
  0x20, 0x04, 0x94, 0x20, 0x05, 0x92, 0x21, 0x05,
  0x20, 0x00, 0x20, 0x05, 0x38, 0x02, 0x00,
  0x20, 0x00, 0x20, 0x06, 0x38, 0x02, 0x04,
  0x0b
]);

class SpringBank {
  constructor(count) {
    this.count = count;
    this.targets = new Float32Array(count);
    this.k = new Float32Array(count).fill(160);
    this.c = new Float32Array(count).fill(20);
    this.fb = new Float32Array(count * 2);
    this.wasm = null;
    this.f32 = null;
    WebAssembly.instantiate(WASM_SPRING_BYTES).then(({ instance }) => {
      this.wasm = instance.exports;
      this.f32 = new Float32Array(this.wasm.mem.buffer);
      this.f32.set(this.fb.subarray(0, count * 2), 0);
    }).catch(() => {});
  }
  setImmediate(idx, val) {
    this.targets[idx] = val;
    this.fb[idx * 2] = val;
    this.fb[idx * 2 + 1] = 0;
    if (this.f32) { this.f32[idx * 2] = val; this.f32[idx * 2 + 1] = 0; }
  }
  configure(idx, target, k = 165, c = 21) {
    this.targets[idx] = target;
    this.k[idx] = k;
    this.c[idx] = c;
  }
  stepAll(dt) {
    const sub = dt > 0.018 ? 2 : 1;
    const h = dt / sub;
    for (let s = 0; s < sub; s++) {
      if (this.wasm && this.f32) {
        for (let i = 0; i < this.count; i++) {
          this.wasm.step(i * 8, this.targets[i], this.k[i], this.c[i], h);
        }
      } else {
        for (let i = 0; i < this.count; i++) {
          const p = i * 2;
          const acc = (this.targets[i] - this.fb[p]) * this.k[i] - this.fb[p + 1] * this.c[i];
          this.fb[p + 1] += acc * h;
          this.fb[p] += this.fb[p + 1] * h;
        }
      }
    }
  }
  get(idx) {
    return this.f32 ? this.f32[idx * 2] : this.fb[idx * 2];
  }
}

/* ==========================================================================
   6. MUESTRARIO 3D PBR EN VIVO (6 TEXTURAS DE PAPEL + RELIEVE REAL)
   ========================================================================== */
const Swatch3D = (() => {
  const wrap = document.getElementById('swatchStageWrap');
  const canvas = document.getElementById('swatchCanvas');
  const loader = document.getElementById('swatchLoader');
  const specChip = document.getElementById('swatchSpecChip');
  const readout = document.getElementById('swatchReadout');
  const finishBar = document.getElementById('swatchFinishBar');
  const btnFlip = document.getElementById('btnFlipSwatch');
  const btnReset = document.getElementById('btnResetSwatch');

  if (!wrap || !canvas) return { setPaused() {} };

  let paused = false;
  let activeFinish = FINISHES[0];
  let isFlipped = false;
  const normalCache = new Map();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobilePerf ? 1.75 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.06).texture;
  scene.environmentIntensity = 0.48;

  const camera = new THREE.PerspectiveCamera(34, 1.6, 0.1, 100);
  camera.position.set(0, 0, 5.2);

  // Luz principal más rasante para realzar brillo, mate, fibras kraft y trama de lino
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.24);
  keyLight.position.set(-2.4, 2.0, 5.6);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdff2ff, 0.68);
  fillLight.position.set(3.6, -1.6, 4.4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe7f3, 0.40);
  rimLight.position.set(0.5, 2.8, -3.5);
  scene.add(rimLight);

  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcad2dc, 0.46);
  scene.add(hemiLight);

  const CARD_W = 3.40;
  const CARD_H = 2.14;
  const CARD_R = 0.15;
  const DEPTH = 0.036;
  const BEVEL = 0.012;

  const shape = new THREE.Shape();
  const x = -CARD_W / 2, y = -CARD_H / 2;
  shape.moveTo(x + CARD_R, y);
  shape.lineTo(x + CARD_W - CARD_R, y);
  shape.quadraticCurveTo(x + CARD_W, y, x + CARD_W, y + CARD_R);
  shape.lineTo(x + CARD_W, y + CARD_H - CARD_R);
  shape.quadraticCurveTo(x + CARD_W, y + CARD_H, x + CARD_W - CARD_R, y + CARD_H);
  shape.lineTo(x + CARD_R, y + CARD_H);
  shape.quadraticCurveTo(x, y + CARD_H, x, y + CARD_H - CARD_R);
  shape.lineTo(x, y + CARD_R);
  shape.quadraticCurveTo(x, y, x + CARD_R, y);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelSegments: isMobilePerf ? 4 : 6,
    curveSegments: isMobilePerf ? 12 : 18,
  });
  bodyGeo.translate(0, 0, -DEPTH / 2);

  const faceGeo = new THREE.ShapeGeometry(shape, isMobilePerf ? 12 : 18);
  const posAttr = faceGeo.attributes.position;
  const uvAttr = faceGeo.attributes.uv;
  for (let i = 0; i < posAttr.count; i++) {
    uvAttr.setXY(i, (posAttr.getX(i) + CARD_W / 2) / CARD_W, (posAttr.getY(i) + CARD_H / 2) / CARD_H);
  }

  let activeMaps = createSwatchMaps(activeFinish, isMobilePerf);

  const rimMat = new THREE.MeshPhysicalMaterial({
    color: activeFinish.rimEdge,
    metalness: activeFinish.useFoil ? 0.55 : 0.08,
    roughness: activeFinish.id === 'ilustracion_brillo' ? 0.25 : 0.65,
    clearcoat: activeFinish.id === 'ilustracion_brillo' ? 0.55 : 0.08,
  });

  const frontMat = new THREE.MeshPhysicalMaterial({
    map: activeMaps.frontTex,
    roughnessMap: activeMaps.roughTex,
    metalness: activeFinish.metalness,
    roughness: activeFinish.roughness,
    clearcoat: activeFinish.clearcoat,
    clearcoatRoughness: activeFinish.clearcoatRoughness,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const backMat = new THREE.MeshPhysicalMaterial({
    map: activeMaps.backTex,
    metalness: activeFinish.useFoil ? 0.06 : activeFinish.metalness * 0.5,
    roughness: Math.min(0.94, activeFinish.roughness + 0.06),
    clearcoat: activeFinish.clearcoat,
    clearcoatRoughness: activeFinish.clearcoatRoughness,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const cardGroup = new THREE.Group();
  const zFace = DEPTH / 2 + BEVEL + 0.0008;

  cardGroup.add(new THREE.Mesh(bodyGeo, rimMat));
  const frontMesh = new THREE.Mesh(faceGeo, frontMat);
  frontMesh.position.z = zFace;
  cardGroup.add(frontMesh);

  const backMesh = new THREE.Mesh(faceGeo, backMat);
  backMesh.position.z = -zFace;
  backMesh.rotation.y = Math.PI;
  cardGroup.add(backMesh);

  scene.add(cardGroup);

  let worker = null;
  function requestNormalMap(kind) {
    if (normalCache.has(kind)) {
      applyNormalTexture(normalCache.get(kind));
      return;
    }
    if (!worker) {
      try {
        worker = new Worker('./engine.worker.js', { type: 'module' });
        worker.onmessage = (e) => {
          if (e.data?.type === 'PAPER_NORMAL_READY') {
            const { kind: k, width, height, normalBuffer } = e.data;
            const tex = new THREE.DataTexture(new Uint8Array(normalBuffer), width, height, THREE.RGBAFormat);
            tex.colorSpace = THREE.NoColorSpace;
            tex.anisotropy = isMobilePerf ? 2 : 4;
            tex.needsUpdate = true;
            normalCache.set(k, tex);
            if (activeFinish.id === k) applyNormalTexture(tex);
          }
        };
      } catch {
        return;
      }
    }
    worker.postMessage({
      type: 'BUILD_PAPER_NORMAL',
      kind,
      width: isMobilePerf ? 384 : 640,
      height: isMobilePerf ? 240 : 400,
    });
  }

  function applyNormalTexture(tex) {
    frontMat.normalMap = tex;
    frontMat.normalScale.set(activeFinish.normalScale, activeFinish.normalScale);
    frontMat.needsUpdate = true;
    backMat.normalMap = tex;
    backMat.normalScale.set(activeFinish.normalScale * 0.85, activeFinish.normalScale * 0.85);
    backMat.needsUpdate = true;
  }

  const springs = new SpringBank(5);
  springs.setImmediate(2, 0.90);
  springs.configure(2, 1.0, 180, 20);

  let isDragging = false;
  let lastX = 0, lastY = 0, moved = 0;
  let baseRotX = 0, baseRotY = 0;
  let hoverX = 0, hoverY = 0;

  function resize() {
    const r = wrap.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    camera.aspect = r.width / r.height;
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const distV = (CARD_H * 1.24 / 2) / Math.tan(vFov / 2);
    const distH = (CARD_W * 1.18 / 2) / (Math.tan(vFov / 2) * camera.aspect);
    camera.position.z = Math.max(distV, distH);
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height, false);
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(wrap);
  }
  window.addEventListener('resize', resize);
  resize();

  function setFinish(finishId, silent = false) {
    const next = FINISHES.find((f) => f.id === finishId);
    if (!next) return;
    activeFinish = next;

    finishBar?.querySelectorAll('.finish-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.finish === finishId);
    });
    if (specChip) specChip.textContent = next.specChip;
    if (readout) readout.textContent = next.readout;

    const old = activeMaps;
    activeMaps = createSwatchMaps(next, isMobilePerf);

    frontMat.map = activeMaps.frontTex;
    frontMat.roughnessMap = activeMaps.roughTex;
    frontMat.metalness = next.metalness;
    frontMat.roughness = next.roughness;
    frontMat.clearcoat = next.clearcoat;
    frontMat.clearcoatRoughness = next.clearcoatRoughness;
    frontMat.needsUpdate = true;

    backMat.map = activeMaps.backTex;
    backMat.metalness = next.useFoil ? 0.06 : next.metalness * 0.5;
    backMat.roughness = Math.min(0.94, next.roughness + 0.06);
    backMat.clearcoat = next.clearcoat;
    backMat.clearcoatRoughness = next.clearcoatRoughness;
    backMat.needsUpdate = true;

    rimMat.color.set(next.rimEdge);
    rimMat.metalness = next.useFoil ? 0.55 : 0.08;
    rimMat.roughness = next.id === 'ilustracion_brillo' ? 0.25 : 0.65;
    rimMat.clearcoat = next.id === 'ilustracion_brillo' ? 0.55 : 0.08;
    rimMat.needsUpdate = true;

    requestNormalMap(next.id);

    if (old) {
      old.frontTex.dispose();
      old.backTex.dispose();
      old.roughTex.dispose();
    }

    if (!silent) {
      springs.setImmediate(2, 0.94);
      springs.configure(2, 1.0, 240, 20);
      playTactileTone(590, 0.05);
    }
  }

  finishBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.finish-btn');
    if (btn && btn.dataset.finish) setFinish(btn.dataset.finish);
  });

  function flipCard() {
    isFlipped = !isFlipped;
    baseRotY = isFlipped ? Math.PI : 0;
    baseRotX = 0;
    springs.configure(0, baseRotX, 175, 21);
    springs.configure(1, baseRotY, 175, 21);
    playTactileTone(isFlipped ? 680 : 480, 0.055);
  }

  btnFlip?.addEventListener('click', flipCard);
  btnReset?.addEventListener('click', () => {
    isFlipped = false;
    baseRotX = 0;
    baseRotY = 0;
    springs.configure(0, 0, 180, 22);
    springs.configure(1, 0, 180, 22);
    playTactileTone(520, 0.045);
  });

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    moved = 0;
    canvas.setPointerCapture?.(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.hypot(dx, dy);
      baseRotY += dx * 0.0085;
      baseRotX = Math.max(-0.65, Math.min(0.65, baseRotX + dy * 0.0065));
      springs.configure(0, baseRotX, 240, 24);
      springs.configure(1, baseRotY, 240, 24);
    } else if (e.pointerType === 'mouse') {
      const r = wrap.getBoundingClientRect();
      if (e.clientY >= r.top - 80 && e.clientY <= r.bottom + 80) {
        hoverX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        hoverY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      }
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    if (moved < 8) {
      flipCard();
    } else {
      const normY = ((baseRotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      isFlipped = normY > Math.PI * 0.5 && normY < Math.PI * 1.5;
      baseRotX = 0;
      baseRotY = isFlipped ? Math.PI : 0;
      springs.configure(0, 0, 145, 19);
      springs.configure(1, baseRotY, 145, 19);
    }
  });

  requestNormalMap(activeFinish.id);
  setTimeout(() => loader?.classList.add('is-ready'), 260);

  const clock = new THREE.Clock();
  function renderLoop() {
    requestAnimationFrame(renderLoop);
    if (paused) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.033);
    const t = clock.elapsedTime;

    if (!isDragging) {
      springs.configure(0, baseRotX + hoverY * 0.16 + Math.sin(t * 0.9) * 0.035, 120, 18);
      springs.configure(1, baseRotY + hoverX * 0.22 + Math.sin(t * 0.65) * 0.10, 120, 18);
    }
    // Barrido de luz suave para revelar el contraste brillo/mate/relieve
    springs.configure(3, -2.4 + hoverX * 2.8 + Math.sin(t * 0.85) * 1.15, 90, 16);
    springs.configure(4, 2.0 - hoverY * 1.6, 90, 16);
    springs.stepAll(dt);

    cardGroup.rotation.x = springs.get(0);
    cardGroup.rotation.y = springs.get(1);
    const sc = springs.get(2);
    cardGroup.scale.set(sc, sc, sc);
    cardGroup.position.y = Math.sin(t * 1.25) * 0.035;

    keyLight.position.set(springs.get(3), springs.get(4), 5.6);
    renderer.render(scene, camera);
  }
  renderLoop();

  return {
    setPaused: (v) => { paused = v; },
    rebuild() { resize(); },
  };
})();

/* ==========================================================================
   7. MODALES DE INFORMACIÓN Y GUÍA INTERACTIVA DE PRESUPUESTO
   ========================================================================== */
const infoModal = document.getElementById('infoModal');
const infoModalTitle = document.getElementById('infoModalTitle');
const infoModalBody = document.getElementById('infoModalBody');
const quoteModal = document.getElementById('quoteModal');
const quoteChecklist = document.getElementById('quoteChecklist');
const quoteWhatsAppBtn = document.getElementById('quoteWhatsAppBtn');

function openModal(el) {
  el?.classList.add('active');
  el?.setAttribute('aria-hidden', 'false');
  Swatch3D.setPaused(true);
  AmbientPressCanvas.setPaused(true);
}

function closeModal(el) {
  el?.classList.remove('active');
  el?.setAttribute('aria-hidden', 'true');
  const anyOpen = document.querySelector('.modal-backdrop.active');
  if (!anyOpen) {
    Swatch3D.setPaused(document.hidden);
    AmbientPressCanvas.setPaused(document.hidden);
  }
}

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = INFO_MODALS[btn.dataset.modal];
    if (!data) return;
    playTactileTone(580, 0.05);

    infoModalTitle.textContent = data.title;
    infoModalBody.innerHTML = `
      <span class="modal-kicker">${data.kicker}</span>
      ${data.paragraphs.map((p) => `<p class="modal-p">${p}</p>`).join('')}
      ${data.blocks.map((b) => `
        <div class="modal-block ${b.accent === 'm' ? 'accent-m' : b.accent === 'y' ? 'accent-y' : ''}">
          <h4>${b.title}</h4>
          <ul>${b.items.map((it) => `<li>${it}</li>`).join('')}</ul>
        </div>
      `).join('')}
      <a href="${waUrl(data.waMsg)}" target="_blank" rel="noopener noreferrer" class="modal-primary-btn">Solicitar cotización por WhatsApp ↗</a>
      <a href="${data.webUrl}" target="_blank" rel="noopener noreferrer" class="modal-secondary-link">${data.webLabel}</a>
    `;
    openModal(infoModal);
  });
});

function selectQuoteTab(key) {
  const guide = QUOTE_GUIDES[key] || QUOTE_GUIDES.revistas;
  document.querySelectorAll('.quote-tab-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.quote === key);
  });
  if (quoteChecklist) {
    quoteChecklist.innerHTML = `<ul>${guide.items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
  }
  if (quoteWhatsAppBtn) {
    const msg = `Hola, quisiera recibir un presupuesto para ${guide.label}:\n` +
      guide.items.map((it) => `• ${it}: `).join('\n') +
      `\nMuchas gracias.`;
    quoteWhatsAppBtn.href = waUrl(msg);
  }
}

document.getElementById('openQuoteGuideBtn')?.addEventListener('click', () => {
  playTactileTone(610, 0.05);
  selectQuoteTab('revistas');
  openModal(quoteModal);
});

document.getElementById('quoteTabs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.quote-tab-btn');
  if (btn && btn.dataset.quote) {
    playTactileTone(540, 0.04);
    selectQuoteTab(btn.dataset.quote);
  }
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.close)));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

/* ==========================================================================
   8. GALERÍA REAL (7 FOTOS DEL REPO) + LIGHTBOX TÁCTIL
   ========================================================================== */
const galleryStrip = document.getElementById('galleryStrip');
const lbModal = document.getElementById('galleryLightbox');
const lbImg = document.getElementById('lbMainImg');
const lbCounter = document.getElementById('lbCounter');
const lbCaption = document.getElementById('lbCaption');
let currentPhotoIdx = 0;

if (galleryStrip) {
  galleryStrip.innerHTML = GALLERY_PHOTOS.map((p, idx) => `
    <div class="photo-tile" role="button" tabindex="0" data-photo-idx="${idx}" aria-label="${p.caption}">
      <img src="./${p.file}" alt="${p.caption}" loading="lazy" decoding="async"
           onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${RAW_BASE}${p.file}';}">
      <span>${p.caption}</span>
    </div>
  `).join('');

  galleryStrip.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-photo-idx]');
    if (tile) openLightbox(Number(tile.dataset.photoIdx));
  });
}

document.getElementById('galPrevBtn')?.addEventListener('click', () => {
  galleryStrip?.scrollBy({ left: -210, behavior: 'smooth' });
});
document.getElementById('galNextBtn')?.addEventListener('click', () => {
  galleryStrip?.scrollBy({ left: 210, behavior: 'smooth' });
});

function updateLightbox() {
  const item = GALLERY_PHOTOS[currentPhotoIdx];
  if (!item || !lbImg) return;
  lbImg.dataset.fb = '';
  lbImg.onerror = function () {
    if (!this.dataset.fb) {
      this.dataset.fb = '1';
      this.src = RAW_BASE + item.file;
    }
  };
  lbImg.src = './' + item.file;
  lbCounter.textContent = `${currentPhotoIdx + 1} / ${GALLERY_PHOTOS.length}`;
  lbCaption.textContent = item.caption;
}

function openLightbox(idx) {
  currentPhotoIdx = idx;
  updateLightbox();
  playTactileTone(560, 0.04);
  openModal(lbModal);
}

function navLightbox(dir) {
  currentPhotoIdx = (currentPhotoIdx + dir + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  updateLightbox();
}

document.getElementById('lbPrevBtn')?.addEventListener('click', () => navLightbox(-1));
document.getElementById('lbNextBtn')?.addEventListener('click', () => navLightbox(1));

let touchX = 0;
document.getElementById('lbTouchArea')?.addEventListener('touchstart', (e) => {
  touchX = e.changedTouches[0].clientX;
}, { passive: true });
document.getElementById('lbTouchArea')?.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchX;
  if (Math.abs(diff) > 38) navLightbox(diff < 0 ? 1 : -1);
});

window.addEventListener('keydown', (e) => {
  if (lbModal?.classList.contains('active')) {
    if (e.key === 'ArrowLeft') navLightbox(-1);
    else if (e.key === 'ArrowRight') navLightbox(1);
    else if (e.key === 'Escape') closeModal(lbModal);
  } else if (e.key === 'Escape') {
    closeModal(infoModal);
    closeModal(quoteModal);
  }
});

/* ==========================================================================
   9. HORARIOS EN VIVO (ARGENTINA UTC-3) + SMART SCROLL WHATSAPP FLOTANTE
   ========================================================================== */
function updateLiveHours() {
  const arg = new Date(Date.now() - 3 * 3600000);
  const day = arg.getUTCDay();
  const timeVal = arg.getUTCHours() + arg.getUTCMinutes() / 60;
  const pill = document.getElementById('liveStatusPill');
  const row = document.getElementById('slotMonFri');
  if (!pill) return;

  const isWeekday = day >= 1 && day <= 5;
  const isOpen = isWeekday && timeVal >= 8.0 && timeVal < 18.0;
  row?.classList.toggle('is-active', isWeekday);

  if (isOpen) {
    pill.textContent = '● Abierto Ahora';
    pill.style.color = '#15803D';
    pill.style.borderColor = '#22C55E';
    pill.style.background = 'rgba(34, 197, 94, 0.14)';
  } else {
    let next = 'Lun 08:00 h';
    if (isWeekday && timeVal < 8.0) next = '08:00 h';
    else if (day >= 1 && day <= 4 && timeVal >= 18.0) next = 'Mañana 08:00 h';
    pill.textContent = `Cerrado · Abre ${next}`;
    pill.style.color = 'var(--ink-muted)';
    pill.style.borderColor = 'var(--border-strong)';
    pill.style.background = 'var(--surface-solid)';
  }
}

function initSmartFloatingWhatsApp() {
  const heroBtn = document.getElementById('heroWhatsAppBtn');
  const floating = document.getElementById('floatingConcierge');
  if (!heroBtn || !floating || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        floating.classList.remove('is-visible');
      } else {
        floating.classList.toggle('is-visible', heroBtn.getBoundingClientRect().top < 0);
      }
    });
  }, { threshold: 0 });
  observer.observe(heroBtn);
}

/* ==========================================================================
   10. INICIALIZACIÓN & GESTIÓN DE VISIBILIDAD
   ========================================================================== */
document.addEventListener('visibilitychange', () => {
  const hidden = document.hidden;
  const anyModal = Boolean(document.querySelector('.modal-backdrop.active'));
  Swatch3D.setPaused(hidden || anyModal);
  AmbientPressCanvas.setPaused(hidden || anyModal);
  if (!hidden) updateLiveHours();
});

window.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('ps_theme');
    applyTheme(saved === 'press' ? 'press' : 'paper');
  } catch {
    applyTheme('paper');
  }
  updateLiveHours();
  setInterval(updateLiveHours, 60000);
  initRegReveal();
  initSmartFloatingWhatsApp();
  requestAnimationFrame(() => document.body.classList.remove('preload'));
});
