// engine.worker.js — Web Worker que genera Normal Maps 3D reales (Sobel RGB)
// para 6 sustratos gráficos de imprenta offset con transferencia zero-copy.

function hash2D(x, y, seed = 0) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function buildHeightField(kind, width, height) {
  const count = width * height;
  const h = new Float32Array(count);

  if (kind === 'ilustracion_brillo') {
    // Papel ilustración brillante: estucado ultra liso con mínima ondulación óptica
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const coatWaveA = Math.sin(x * 0.022 + y * 0.011) * 0.032;
        const coatWaveB = Math.cos(y * 0.026 - x * 0.008) * 0.026;
        const microSheen = (hash2D(x, y, 2) - 0.5) * 0.02;
        h[y * width + x] = 0.5 + coatWaveA + coatWaveB + microSheen;
      }
    }
    return { field: h, strength: 0.72 };
  }

  if (kind === 'ilustracion_mate') {
    // Papel ilustración mate: acabado satinado aterciopelado con micro-roseta suave
    const pitch = 9.0;
    const c1 = Math.cos(0.2618), s1 = Math.sin(0.2618); // 15°
    const c2 = Math.cos(0.7854), s2 = Math.sin(0.7854); // 45°
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const u1 = ((x * c1 - y * s1) % pitch + pitch) % pitch - pitch * 0.5;
        const v1 = ((x * s1 + y * c1) % pitch + pitch) % pitch - pitch * 0.5;
        const d1 = u1 * u1 + v1 * v1;
        const dot1 = d1 < 3.5 ? Math.pow(1 - d1 / 3.5, 1.5) * 0.24 : 0;

        const u2 = ((x * c2 - y * s2) % (pitch * 1.05) + pitch * 1.05) % (pitch * 1.05) - pitch * 0.525;
        const v2 = ((x * s2 + y * c2) % (pitch * 1.05) + pitch * 1.05) % (pitch * 1.05) - pitch * 0.525;
        const d2 = u2 * u2 + v2 * v2;
        const dot2 = d2 < 3.0 ? Math.pow(1 - d2 / 3.0, 1.5) * 0.18 : 0;

        const velvet = (hash2D(x, y, 5) - 0.5) * 0.08;
        h[y * width + x] = 0.5 + dot1 + dot2 + velvet;
      }
    }
    return { field: h, strength: 1.48 };
  }

  if (kind === 'kraft') {
    // Papel madera / Kraft: fibras direccionales de celulosa + poros naturales reciclados
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const f1 = Math.sin(x * 0.08 + Math.sin(y * 0.065) * 2.4) * 0.21;
        const f2 = Math.cos(y * 0.15 + Math.sin(x * 0.04) * 3.0) * 0.14;
        const streak = Math.sin((x * 0.032 + y * 0.34) + hash2D(Math.floor(x / 6), y, 3) * 1.6) * 0.19;
        const speckle = hash2D(x, y, 9);
        const pit = speckle > 0.982 ? -0.58 : (speckle < 0.022 ? 0.40 : 0);
        const pulp = (hash2D(x, y, 4) - 0.5) * 0.26;
        h[y * width + x] = 0.5 + f1 + f2 + streak + pulp + pit;
      }
    }
    return { field: h, strength: 3.05 };
  }

  if (kind === 'texturado') {
    // Papel texturado tipo lino / algodón verjurado con relieve cruzado bien táctil
    for (let y = 0; y < height; y++) {
      const laid = Math.sin(y * 0.62) * 0.16;
      for (let x = 0; x < width; x++) {
        const warp = Math.sin(x * 0.56 + Math.floor(y / 6) * 1.4) * 0.22;
        const weft = Math.cos(y * 0.56 + Math.floor(x / 6) * 1.4) * 0.22;
        const cell = (Math.floor(x / 5) + Math.floor(y / 5)) & 1 ? 0.09 : -0.09;
        const cotton = (hash2D(x, y, 17) - 0.5) * 0.16;
        h[y * width + x] = 0.5 + warp + weft + laid + cell + cotton;
      }
    }
    return { field: h, strength: 3.15 };
  }

  if (kind === 'hotstamping') {
    // Cartulina negra mate micro-grabada de alta densidad
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const fine = (hash2D(x, y, 7) - 0.5) * 0.16;
        const weaveA = Math.sin((x + y) * 0.62) * 0.085;
        const weaveB = Math.sin((x - y) * 0.62) * 0.085;
        h[y * width + x] = 0.5 + weaveA + weaveB + fine;
      }
    }
    return { field: h, strength: 2.10 };
  }

  // 'obra' — Papel obra sin estucar (diente editorial natural)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const fine = (hash2D(x, y, 11) - 0.5) * 0.30;
      const coarse = (hash2D(x >> 1, y >> 1, 13) - 0.5) * 0.24;
      const felt = Math.sin(x * 0.22) * Math.sin(y * 0.22) * 0.12;
      const weave = Math.cos(x * 0.35 - y * 0.18) * 0.07;
      h[y * width + x] = 0.5 + fine + coarse + felt + weave;
    }
  }
  return { field: h, strength: 2.25 };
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
  const { type, kind = 'ilustracion_brillo', width = 512, height = 320 } = e.data || {};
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
