// engine.worker.js — Web Worker que genera Normal Maps 3D reales (Sobel RGB)
// para 4 sustratos gráficos de imprenta offset con transferencia zero-copy.

function hash2D(x, y, seed = 0) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function buildHeightField(kind, width, height) {
  const count = width * height;
  const h = new Float32Array(count);

  if (kind === 'ilustracion') {
    // Papel ilustración estucado satinado + micro trama semitono offset (roseta 15°/45°)
    const pitch = 9.0;
    const c1 = Math.cos(0.2618), s1 = Math.sin(0.2618); // 15°
    const c2 = Math.cos(0.7854), s2 = Math.sin(0.7854); // 45°
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const u1 = ((x * c1 - y * s1) % pitch + pitch) % pitch - pitch * 0.5;
        const v1 = ((x * s1 + y * c1) % pitch + pitch) % pitch - pitch * 0.5;
        const d1 = u1 * u1 + v1 * v1;
        const dotC = d1 < 3.4 ? Math.pow(1 - d1 / 3.4, 1.6) * 0.28 : 0;

        const u2 = ((x * c2 - y * s2) % (pitch * 1.04) + pitch * 1.04) % (pitch * 1.04) - pitch * 0.52;
        const v2 = ((x * s2 + y * c2) % (pitch * 1.04) + pitch * 1.04) % (pitch * 1.04) - pitch * 0.52;
        const d2 = u2 * u2 + v2 * v2;
        const dotM = d2 < 2.9 ? Math.pow(1 - d2 / 2.9, 1.5) * 0.22 : 0;

        const sheen = (hash2D(x, y, 1) - 0.5) * 0.045;
        const coatWave = Math.sin(x * 0.045) * Math.cos(y * 0.045) * 0.04;
        h[y * width + x] = 0.5 + dotC + dotM + sheen + coatWave;
      }
    }
    return { field: h, strength: 1.55 };
  }

  if (kind === 'hotstamping') {
    // Cartulina negra mate micro-grabada + cepillado metálico fino para foil
    for (let y = 0; y < height; y++) {
      const band = Math.sin(y * 0.42) * 0.035;
      for (let x = 0; x < width; x++) {
        const grain = (hash2D(x, y, 7) - 0.5) * 0.14;
        const linenA = Math.sin((x + y) * 0.58) * 0.065;
        const linenB = Math.sin((x - y) * 0.58) * 0.065;
        // Relieve de cuño seco en el perímetro interior
        const padX = Math.min(x, width - 1 - x);
        const padY = Math.min(y, height - 1 - y);
        const minEdge = Math.min(padX, padY);
        const borderPress =
          minEdge >= 22 && minEdge <= 26 ? -0.58 :
          minEdge >= 30 && minEdge <= 32 ? -0.35 : 0;

        h[y * width + x] = 0.5 + linenA + linenB + band + grain + borderPress;
      }
    }
    return { field: h, strength: 2.35 };
  }

  if (kind === 'kraft') {
    // Cartulina Kraft reciclada: fibras direccionales de celulosa + poros naturales
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const f1 = Math.sin(x * 0.09 + Math.sin(y * 0.07) * 2.2) * 0.18;
        const f2 = Math.cos(y * 0.16 + Math.sin(x * 0.04) * 3.1) * 0.12;
        const fiberStreak = Math.sin((x * 0.035 + y * 0.32) + hash2D(Math.floor(x / 6), y, 3) * 1.4) * 0.16;
        const speckle = hash2D(x, y, 9);
        const pit = speckle > 0.985 ? -0.52 : (speckle < 0.018 ? 0.36 : 0);
        const pulp = (hash2D(x, y, 4) - 0.5) * 0.24;

        h[y * width + x] = 0.5 + f1 + f2 + fiberStreak + pulp + pit;
      }
    }
    return { field: h, strength: 2.85 };
  }

  // 'obra' — Papel obra / algodón sin estucar (diente fino y cálido)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const fine = (hash2D(x, y, 11) - 0.5) * 0.28;
      const coarse = (hash2D(x >> 1, y >> 1, 13) - 0.5) * 0.22;
      const felt = Math.sin(x * 0.21) * Math.sin(y * 0.21) * 0.11;
      const weave = Math.cos((x * 0.34 - y * 0.18)) * 0.06;
      h[y * width + x] = 0.5 + fine + coarse + felt + weave;
    }
  }
  return { field: h, strength: 2.15 };
}

function buildSobelNormalMap(kind, width, height) {
  const { field, strength } = buildHeightField(kind, width, height);
  const normalData = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    const ym = y > 0 ? y - 1 : 0;
    const yp = y < height - 1 ? y + 1 : height - 1;
    for (let x = 0; x < width; x++) {
      const xm = x > 0 ? x - 1 : 0;
      const xp = x < width - 1 ? x + 1 : width - 1;

      const hL = field[y * width + xm];
      const hR = field[y * width + xp];
      const hU = field[ym * width + x];
      const hD = field[yp * width + x];

      const dx = (hL - hR) * strength;
      const dy = (hU - hD) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const p = (y * width + x) * 4;
      normalData[p] = ((dx * invLen) * 0.5 + 0.5) * 255;
      normalData[p + 1] = ((dy * invLen) * 0.5 + 0.5) * 255;
      normalData[p + 2] = ((dz * invLen) * 0.5 + 0.5) * 255;
      normalData[p + 3] = 255;
    }
  }
  return normalData;
}

self.onmessage = (e) => {
  const { type, kind = 'ilustracion', width = 512, height = 320 } = e.data || {};
  if (type === 'BUILD_PAPER_NORMAL') {
    const normalData = buildSobelNormalMap(kind, width, height);
    self.postMessage(
      {
        type: 'PAPER_NORMAL_READY',
        kind,
        width,
        height,
        normalBuffer: normalData.buffer,
      },
      [normalData.buffer]
    );
  }
};