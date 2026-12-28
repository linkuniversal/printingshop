// card-textures.js — Datos reales humanos, teoría cromática HSL,
// sustratos PBR de imprenta offset y mapas Canvas HD (Color + Barniz UV + QR).
import * as THREE from 'three';

export const RAW_BASE = 'https://raw.githubusercontent.com/linkuniversal/printingshop/main/';
export const WHATSAPP_NUMBER = '5491143997641';
export const WEB_URL = 'https://www.printingshopsoluciones.com/';

export function waUrl(message) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   1. GALERÍA REAL DEL REPOSITORIO (7 FOTOS + FALLBACK RAW GITHUB)
   ========================================================================== */
export const GALLERY_PHOTOS = [
  { file: 'fachadaexteriordellocal.webp', caption: 'Frente del taller · Barracas' },
  { file: 'placadelacalleLANINal100.webp', caption: 'Pasaje Lanín 100 · Patrimonio Cultural' },
  { file: 'revistasdeturismoimpresas.webp', caption: 'Revistas y catálogos impresos en offset' },
  { file: 'revistasimpresasturismoii.webp', caption: 'Impresión full color · Tiradas editoriales' },
  { file: 'afichesencalle.webp', caption: 'Afiches publicitarios 70 × 100 cm' },
  { file: 'cajas.webp', caption: 'Packaging personalizado en cartulina' },
  { file: 'cajadepandulceimpresa.webp', caption: 'Cajas y estuches impresos en offset' },
];

/* ==========================================================================
   2. CONTENIDOS DE MODALES (100% TEXTOS HUMANOS REALES DEL CLIENTE)
   ========================================================================== */
export const INFO_MODALS = {
  nosotros: {
    title: 'Nosotros · Casi 50 años de trayectoria',
    kicker: 'Pasaje Lanín 100 · Barracas, CABA',
    paragraphs: [
      'Somos una imprenta offset con casi 50 años de trayectoria, especializada en tiradas medianas y grandes para empresas e instituciones.',
      'Contamos con equipos Heidelberg, Adast y Komori de mediano y gran formato (66×48 cm y 71×102 cm) que garantizan alta definición y uniformidad en cada impresión.',
      'Nuestra imprenta está ubicada desde hace más de 40 años en el Pasaje Lanín, un punto cultural de Barracas conocido por su identidad y su historia.',
      'Permanecer tantos años en el mismo lugar habla de nuestra estabilidad, nuestra seriedad y de la confianza que nuestros clientes depositan en nosotros desde hace décadas.',
    ],
    blocks: [
      {
        accent: 'c',
        title: 'Equipos y formatos',
        items: [
          'Heidelberg · Adast · Komori',
          'Mediano y gran formato: 66×48 cm y 71×102 cm',
          'Asesoramiento técnico y cumplimiento en los plazos',
        ],
      },
    ],
    webUrl: 'https://www.printingshopsoluciones.com/imprenta-offset-nosotros',
    webLabel: 'Ver Nosotros en la web ↗',
    waMsg: 'Hola, quisiera recibir un presupuesto para la impresión de mi trabajo. Muchas gracias.',
  },

  revistas: {
    title: 'Revistas, Catálogos y Libros',
    kicker: 'Producción offset profesional para empresas y editoriales',
    paragraphs: [
      'Realizamos impresión offset de revistas, catálogos y libros para empresas, editoriales e instituciones. Trabajamos en tiradas medianas y grandes, con calidad editorial y control en todos los procesos.',
      'No tenemos precios estandarizados. Cada revista, libro o catálogo se cotiza de forma personalizada según formato, tirada y terminaciones.',
    ],
    blocks: [
      {
        accent: 'c',
        title: 'Imprimimos',
        items: [
          'Revistas corporativas y editoriales',
          'Catálogos comerciales y brochures empresariales',
          'Libros, manuales y publicaciones institucionales',
        ],
      },
      {
        accent: 'm',
        title: 'Especificaciones técnicas',
        items: [
          'Impresión en 1, 2, 3 o 4 colores',
          'Papeles: Ilustración (gramajes delgados, medios y altos) y Obra',
          'Terminaciones: Hot stamping, laca sectorizada, laca total, laminado mate o brillante',
          'Encuadernación: acaballada (dos broches metálicos) o binder (lomo cuadrado pegado)',
          'Tiradas desde 100 ejemplares en adelante',
        ],
      },
    ],
    webUrl: 'https://www.printingshopsoluciones.com/revistas-cat%C3%A1logos-libros',
    webLabel: 'Ver Revistas, Catálogos y Libros ↗',
    waMsg: 'Hola, quisiera recibir un presupuesto para impresión de revistas, catálogos o libros. Muchas gracias.',
  },

  folleteria: {
    title: 'Impresión de Folletería Profesional',
    kicker: 'Tiradas medias y grandes',
    paragraphs: [
      'Producción offset de folletos, afiches e impresos comerciales para empresas y marcas.',
      'Trabajamos con empresas, comercios y marcas que necesitan piezas gráficas para promoción, comunicación y ventas.',
    ],
    blocks: [
      {
        accent: 'm',
        title: '¿Qué imprimimos?',
        items: [
          'Folletos, Dípticos, Trípticos',
          'Afiches Publicitarios (70 × 100 cm)',
          'Individuales y Manteles Gastronómicos',
        ],
      },
    ],
    webUrl: 'https://www.printingshopsoluciones.com/folleter%C3%ADa',
    webLabel: 'Ver Folletería en la web ↗',
    waMsg: 'Hola, quisiera recibir un presupuesto para impresión de folletería / afiches. Muchas gracias.',
  },

  packaging: {
    title: 'Packaging Personalizado',
    kicker: 'Impresión de cajas en cartulina para empresas',
    paragraphs: [
      'Fabricamos Packaging en cartulina con impresión offset, orientado a empresas que necesitan producción en volumen y calidad profesional.',
      'Trabajamos principalmente con modelos estandarizados de cajas, lo que permite optimizar costos y tiempos de producción. Sobre estos modelos adaptamos el logo, colores y datos de tu marca.',
      'Importante: No trabajamos con stock ni ventas por unidad. Cada pedido se produce específicamente para cada cliente.',
    ],
    blocks: [
      {
        accent: 'y',
        title: '¿Qué tipo de packaging hacemos?',
        items: [
          'Cajas para Pastelería y Hamburguesas',
          'Cajas para Empanadas, Pizza y Pastas',
          'Bolsas de Cartulina',
          'Packaging a medida (con diseño desplegado en PDF y desarrollo de troquel)',
        ],
      },
      {
        accent: 'c',
        title: 'Producción y aplicaciones',
        items: [
          'Impresión offset full color (CMYK) · Cartulina importada',
          'Producción desde 2000 unidades · Adaptación de logo incluida',
          'Aplicable a: congelados, alimentos industriales, cosmética, farmacéutica, laboratorios e indumentaria',
        ],
      },
    ],
    webUrl: 'https://www.printingshopsoluciones.com/packaging-personalizado',
    webLabel: 'Ver Packaging en la web ↗',
    waMsg: 'Hola, quisiera recibir un presupuesto para packaging personalizado / cajas en cartulina. Muchas gracias.',
  },
};

/* ==========================================================================
   3. GUÍA PARA SOLICITAR TU PRESUPUESTO (CHECKLISTS REALES)
   ========================================================================== */
export const QUOTE_GUIDES = {
  revistas: {
    label: 'Impresión de Revistas',
    items: [
      'Cantidad de ejemplares a imprimir',
      'Medida de la revista cerrada',
      'Cantidad de páginas (cada página es una carilla)',
      'Cantidad de colores a imprimir (tapas y páginas interiores)',
      'Tipo y gramaje de papel (tapas y páginas interiores)',
      'Tipo de encuadernación: Acaballada (dos broches metálicos) o Binder (lomo cuadrado, pegada)',
    ],
  },
  libros: {
    label: 'Impresión de Libros / Catálogos',
    items: [
      'Cantidad de ejemplares a imprimir',
      'Medida del libro/catálogo cerrado',
      'Cantidad de páginas interiores (cada página es una carilla)',
      'Cantidad de colores a imprimir (tapas y páginas interiores)',
      'Tipo y gramaje de papel (tapas y páginas interiores)',
      'Tapas: con o sin solapas',
      'Tipo de encuadernación: Acaballada o Binder (lomo cuadrado, pegada)',
    ],
  },
  folletos: {
    label: 'Folletos / Dípticos / Trípticos / Afiches',
    items: [
      'Cantidad de folletos a imprimir',
      'Medida',
      'Tipo y gramaje de papel',
      'Cantidad de colores a imprimir',
      'Frente o frente y dorso',
    ],
  },
  packaging: {
    label: 'Bolsas de Papel / Packaging / Cajas / Estuches',
    items: [
      'Cantidad de bolsas o cajas a imprimir',
      'Medida: ancho × alto × fuelle',
      'Impresión: 1 ó 2 caras',
      'Cantidad de colores a imprimir',
      'Tipo y gramaje de papel (por ej. cartulina, Kraft)',
      'Manijas: cinta, cordón o riñón',
    ],
  },
};

/* ==========================================================================
   4. UTILIDADES CROMÁTICAS HSL (HEREDADAS DEL MOTOR GIFT CARDS)
   ========================================================================== */
export function hexToHsl(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      default: h = ((r - g) / d + 4) / 6;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function hslToHex(h, s, l) {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function makeThemedColor(baseHex, deltaL, deltaS = 0) {
  const [h, s, l] = hexToHsl(baseHex);
  const newL = Math.max(0, Math.min(100, l + deltaL));
  const newS = s === 0 ? 0 : Math.max(0, Math.min(100, s + deltaS));
  return hslToHex(h, newS, newL);
}

function createFoilGradient(ctx, x1, y1, x2, y2) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0.00, '#9E7432');
  g.addColorStop(0.24, '#EDD6A4');
  g.addColorStop(0.50, '#C89B49');
  g.addColorStop(0.76, '#F4E3B8');
  g.addColorStop(1.00, '#916728');
  return g;
}

/* ==========================================================================
   5. DEFINICIÓN DE 4 SUSTRATOS REALES DE IMPRENTA OFFSET
   ========================================================================== */
export const FINISHES = [
  {
    id: 'ilustracion',
    label: 'Ilustración UV',
    specChip: 'CMYK + Laca UV',
    readout: 'Laca sectorizada · Laminado mate o brillante',
    base: '#FAF8F4',
    baseGrad: '#ECE8DF',
    ink: '#0D1014',
    subInk: '#4A5360',
    accent: '#009FE3',
    accent2: '#E6007E',
    accent3: '#FFCC00',
    rimEdge: '#D6D1C5',
    backBase: '#FFFFFF',
    backHeader: '#0D1014',
    useFoil: false,
    isKraft: false,
    metalness: 0.06,
    roughness: 0.62,
    clearcoat: 0.52,
    clearcoatRoughness: 0.22,
    normalScale: 0.14,
  },
  {
    id: 'hotstamping',
    label: 'Hot Stamping',
    specChip: 'Foil Metálico',
    readout: 'Cartulina negra + Hot stamping + Laca mate',
    base: '#171B24',
    baseGrad: '#0C0F14',
    ink: '#F8F4EC',
    subInk: 'rgba(248, 244, 236, 0.78)',
    accent: '#D9B66B',
    accent2: '#C89B49',
    accent3: '#F4E3B8',
    rimEdge: '#C79F56',
    backBase: '#141821',
    backHeader: '#0B0D12',
    useFoil: true,
    isKraft: false,
    metalness: 0.24,
    roughness: 0.58,
    clearcoat: 0.34,
    clearcoatRoughness: 0.28,
    normalScale: 0.26,
  },
  {
    id: 'kraft',
    label: 'Cartulina Kraft',
    specChip: 'Kraft + 1/4 Colores',
    readout: 'Fibras naturales · Packaging y bolsas de papel',
    base: '#C8A47A',
    baseGrad: '#AE865B',
    ink: '#1C140C',
    subInk: '#4B3622',
    accent: '#1C140C',
    accent2: '#9F2B28',
    accent3: '#145E5A',
    rimEdge: '#9A744C',
    backBase: '#D1B089',
    backHeader: '#2B1F14',
    useFoil: false,
    isKraft: true,
    metalness: 0.02,
    roughness: 0.88,
    clearcoat: 0.05,
    clearcoatRoughness: 0.72,
    normalScale: 0.32,
  },
  {
    id: 'obra',
    label: 'Obra Mate',
    specChip: 'Obra Sin Estucar',
    readout: 'Libros, manuales y catálogos editoriales',
    base: '#F7F4EC',
    baseGrad: '#E8E3D5',
    ink: '#1B222C',
    subInk: '#55606F',
    accent: '#E6007E',
    accent2: '#009FE3',
    accent3: '#0D1014',
    rimEdge: '#CFC8B7',
    backBase: '#FAF8F2',
    backHeader: '#1B222C',
    useFoil: false,
    isKraft: false,
    metalness: 0.01,
    roughness: 0.90,
    clearcoat: 0.03,
    clearcoatRoughness: 0.78,
    normalScale: 0.24,
  },
];

/* ==========================================================================
   6. DIBUJO TÉCNICO DE IMPRENTA SOBRE CANVAS PBR (FRENTE, UV, DORSO + QR)
   ========================================================================== */
function drawCropMarks(ctx, w, h, m, len, color, alpha = 0.55) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  // Arriba Izq
  ctx.moveTo(m - len, m); ctx.lineTo(m - 10, m);
  ctx.moveTo(m, m - len); ctx.lineTo(m, m - 10);
  // Arriba Der
  ctx.moveTo(w - m + 10, m); ctx.lineTo(w - m + len, m);
  ctx.moveTo(w - m, m - len); ctx.lineTo(w - m, m - 10);
  // Abajo Izq
  ctx.moveTo(m - len, h - m); ctx.lineTo(m - 10, h - m);
  ctx.moveTo(m, h - m + 10); ctx.lineTo(m, h - m + len);
  // Abajo Der
  ctx.moveTo(w - m + 10, h - m); ctx.lineTo(w - m + len, h - m);
  ctx.moveTo(w - m, h - m + 10); ctx.lineTo(w - m, h - m + len);
  ctx.stroke();
  ctx.restore();
}

function drawRegistrationTarget(ctx, cx, cy, r, color, alpha = 0.85) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.moveTo(cx - r * 1.45, cy); ctx.lineTo(cx + r * 1.45, cy);
  ctx.moveTo(cx, cy - r * 1.45); ctx.lineTo(cx, cy + r * 1.45);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawColorWheelEmblem(ctx, cx, cy, r, finish) {
  ctx.save();
  const slices = finish.useFoil
    ? ['#9E7432', '#C89B49', '#EDD6A4', '#B5893D', '#F4E3B8', '#8F6426', '#DEC083', '#A67C37']
    : finish.isKraft
      ? ['#1C140C', '#7A2E25', '#1E5B57', '#B87A2A', '#3A281A', '#9F2B28', '#2A6A64', '#4B3622']
      : ['#009FE3', '#00B5AD', '#7BC043', '#FFCC00', '#F37021', '#E6007E', '#8E2B8B', '#2E3192'];

  const step = (Math.PI * 2) / slices.length;
  for (let i = 0; i < slices.length; i++) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, i * step, (i + 1) * step);
    ctx.closePath();
    ctx.fillStyle = slices[i];
    ctx.globalAlpha = finish.isKraft ? 0.88 : 0.96;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.44, 0, Math.PI * 2);
  ctx.fillStyle = finish.useFoil ? '#0D1014' : (finish.isKraft ? '#D1B089' : '#0D1014');
  ctx.fill();

  ctx.strokeStyle = finish.useFoil ? '#EDD6A4' : 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = finish.isKraft ? '#1C140C' : '#FFFFFF';
  ctx.font = '800 32px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PS', cx, cy + 11);
  ctx.restore();
}

function drawCmykControlBar(ctx, x, y, width, height, finish) {
  const swatches = finish.useFoil
    ? ['#9E7432', '#C89B49', '#EDD6A4', '#F4E3B8', '#303642', '#171B24']
    : finish.isKraft
      ? ['#1C140C', '#4B3622', '#7A2E25', '#1E5B57', '#B87A2A', '#E6CFA8']
      : ['#009FE3', '#66C5EF', '#E6007E', '#F279B8', '#FFCC00', '#0D1014'];
  const sw = width / swatches.length;
  swatches.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(x + i * sw, y, sw - 4, height);
  });
}

function drawKraftSpeckles(ctx, W, H) {
  ctx.save();
  for (let i = 0; i < 420; i++) {
    const px = ((Math.sin(i * 19.3) * 43758.5) % 1 + 1) % 1 * W;
    const py = ((Math.cos(i * 47.9) * 29481.2) % 1 + 1) % 1 * H;
    const r = 1.2 + (i % 4) * 0.85;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(65, 42, 20, 0.24)' : 'rgba(255, 240, 214, 0.16)';
    ctx.beginPath();
    ctx.ellipse(px, py, r * 2.1, r * 0.7, (i * 0.6) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function createSwatchMaps(finish, isMobilePerf = false) {
  const W = 1600, H = 1008;
  const scale = isMobilePerf ? 0.78 : 1;

  // === 1. FRENTE DE LA MUESTRA ===
  const fc = document.createElement('canvas');
  fc.width = Math.round(W * scale);
  fc.height = Math.round(H * scale);
  const fctx = fc.getContext('2d');
  fctx.scale(scale, scale);

  const bgGrad = fctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, makeThemedColor(finish.base, finish.useFoil ? 4 : 2));
  bgGrad.addColorStop(0.55, finish.base);
  bgGrad.addColorStop(1, finish.baseGrad);
  fctx.fillStyle = bgGrad;
  fctx.fillRect(0, 0, W, H);

  if (finish.isKraft) drawKraftSpeckles(fctx, W, H);

  const foilPaint = finish.useFoil ? createFoilGradient(fctx, 0, 0, W, H) : finish.accent;
  const textPaint = finish.useFoil ? createFoilGradient(fctx, 110, 140, 920, 520) : finish.ink;

  // Arcos de prueba sutiles en el fondo (estética de pliego)
  fctx.save();
  fctx.strokeStyle = finish.useFoil ? foilPaint : finish.ink;
  fctx.globalAlpha = finish.useFoil ? 0.11 : 0.045;
  fctx.lineWidth = 2;
  for (let r = 130; r < 1100; r += 44) {
    fctx.beginPath();
    fctx.arc(W * 0.80, H * 0.48, r, 0, Math.PI * 2);
    fctx.stroke();
  }
  fctx.restore();

  // Marco y marcas de corte
  drawCropMarks(fctx, W, H, 68, 38, finish.useFoil ? foilPaint : finish.ink, finish.useFoil ? 0.72 : 0.42);
  drawRegistrationTarget(fctx, W - 122, 122, 22, finish.useFoil ? foilPaint : finish.ink, 0.65);

  fctx.save();
  fctx.strokeStyle = finish.useFoil ? foilPaint : finish.ink;
  fctx.globalAlpha = finish.useFoil ? 0.55 : 0.18;
  fctx.lineWidth = 2.4;
  fctx.beginPath();
  fctx.roundRect(78, 78, W - 156, H - 156, 36);
  fctx.stroke();
  fctx.restore();

  // Emblema cromático CMYK / Foil
  drawColorWheelEmblem(fctx, W - 268, 452, 142, finish);

  // Barra técnica CMYK inferior
  drawCmykControlBar(fctx, 118, H - 150, 520, 26, finish);

  // Tipografía principal real del cliente
  fctx.fillStyle = finish.subInk;
  fctx.font = '700 26px "JetBrains Mono", monospace';
  fctx.fillText(`MUESTRA OFFSET · ${finish.specChip.toUpperCase()}`, 118, 186);

  fctx.fillStyle = textPaint;
  fctx.font = '700 104px "Space Grotesk", sans-serif';
  fctx.fillText('Printing', 114, 344);
  fctx.fillText('Shop', 114, 444);

  fctx.fillStyle = finish.subInk;
  fctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
  fctx.fillText('Soluciones Gráficas', 120, 508);

  fctx.fillStyle = finish.useFoil ? foilPaint : finish.accent;
  fctx.fillRect(120, 550, 220, 6);

  fctx.fillStyle = finish.ink;
  fctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
  fctx.fillText('Revistas · Catálogos · Folletos · Packaging', 120, 624);

  fctx.fillStyle = finish.subInk;
  fctx.font = '700 27px "JetBrains Mono", monospace';
  fctx.fillText('HEIDELBERG · ADAST · KOMORI', 120, 710);
  fctx.fillText('PASAJE LANÍN 100 · BARRACAS, CABA', 120, 756);

  fctx.fillStyle = finish.subInk;
  fctx.font = '700 24px "JetBrains Mono", monospace';
  fctx.textAlign = 'right';
  fctx.fillText('66×48 CM  ·  71×102 CM', W - 118, H - 128);
  fctx.textAlign = 'left';

  // === 2. MAPA DE RUGOSIDAD / BARNIZ UV SELECTIVO ===
  // Valores OSCUROS = superficie brillante (laca sectorizada / hot stamping foil)
  // Valores CLAROS  = papel mate
  const rc = document.createElement('canvas');
  rc.width = isMobilePerf ? 480 : 800;
  rc.height = isMobilePerf ? 302 : 504;
  const rctx = rc.getContext('2d');
  rctx.fillStyle = finish.id === 'ilustracion' ? '#B2B2B2' : (finish.useFoil ? '#D8D8D8' : '#E8E8E8');
  rctx.fillRect(0, 0, rc.width, rc.height);

  if (finish.id === 'ilustracion' || finish.useFoil) {
    rctx.save();
    rctx.scale(rc.width / W, rc.height / H);
    const glossVal = finish.useFoil ? '#242424' : '#2C2C2C';
    rctx.fillStyle = glossVal;
    rctx.font = '700 104px "Space Grotesk", sans-serif';
    rctx.fillText('Printing', 114, 344);
    rctx.fillText('Shop', 114, 444);

    // Laca brillante en la rueda cromática + barra CMYK + línea
    rctx.beginPath();
    rctx.arc(W - 268, 452, 142, 0, Math.PI * 2);
    rctx.fill();
    rctx.fillRect(118, H - 150, 520, 26);
    rctx.fillRect(120, 550, 220, 6);

    rctx.strokeStyle = glossVal;
    rctx.lineWidth = 4;
    rctx.beginPath();
    rctx.roundRect(78, 78, W - 156, H - 156, 36);
    rctx.stroke();
    rctx.restore();
  }

  // === 3. DORSO DE LA MUESTRA + QR REAL ===
  const bc = document.createElement('canvas');
  bc.width = Math.round(W * scale);
  bc.height = Math.round(H * scale);
  const bctx = bc.getContext('2d');
  bctx.scale(scale, scale);

  bctx.fillStyle = finish.backBase;
  bctx.fillRect(0, 0, W, H);
  if (finish.isKraft) drawKraftSpeckles(bctx, W, H);

  bctx.fillStyle = finish.backHeader;
  bctx.fillRect(0, 0, W, 178);

  // Franja fina CMYK bajo el cabezal del dorso
  const barColors = finish.useFoil
    ? ['#9E7432', '#C89B49', '#EDD6A4', '#9E7432']
    : ['#009FE3', '#E6007E', '#FFCC00', '#0D1014'];
  barColors.forEach((col, i) => {
    bctx.fillStyle = col;
    bctx.fillRect((W / 4) * i, 178, W / 4, 12);
  });

  bctx.fillStyle = '#FFFFFF';
  bctx.font = '700 44px "Space Grotesk", sans-serif';
  bctx.fillText('PRINTING SHOP', 98, 92);
  bctx.font = '600 24px "JetBrains Mono", monospace';
  bctx.fillStyle = 'rgba(255,255,255,0.78)';
  bctx.fillText('IMPRENTA OFFSET BUENOS AIRES · @IMPRESIONOFFSET', 98, 138);

  const bInk = finish.useFoil ? '#F8F4EC' : '#11151B';
  const bSub = finish.useFoil ? 'rgba(248,244,236,0.76)' : '#4E5866';

  bctx.fillStyle = finish.useFoil ? createFoilGradient(bctx, 98, 250, 900, 340) : bInk;
  bctx.font = '700 38px "Space Grotesk", sans-serif';
  bctx.fillText('Casi 50 años de trayectoria', 98, 294);

  bctx.fillStyle = bSub;
  bctx.font = '500 29px "Plus Jakarta Sans", sans-serif';
  bctx.fillText('Tiradas medianas y grandes para empresas', 98, 354);
  bctx.fillText('e instituciones. Asesoramiento técnico.', 98, 398);

  const specs = [
    ['TEL / WHATSAPP', '+54 9 11 4399-7641'],
    ['EMAIL', 'artesgraficasargentina@gmail.com'],
    ['DIRECCIÓN', 'Pje. Lanin 100 · Barracas, CABA'],
    ['SUSTRATO', `${finish.label} (${finish.specChip})`],
  ];
  let sy = 502;
  specs.forEach(([k, v]) => {
    bctx.fillStyle = finish.useFoil ? '#D9B66B' : '#009FE3';
    bctx.font = '700 22px "JetBrains Mono", monospace';
    bctx.fillText(k, 98, sy);
    bctx.fillStyle = bInk;
    bctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
    bctx.fillText(v, 98, sy + 38);
    sy += 96;
  });

  // Código QR escaneable real hacia printingshopsoluciones.com
  const qrSize = 330;
  const qrX = W - qrSize - 118;
  const qrY = 310;
  bctx.fillStyle = '#FFFFFF';
  bctx.shadowColor = 'rgba(0,0,0,0.12)';
  bctx.shadowBlur = 18;
  bctx.beginPath();
  bctx.roundRect(qrX - 30, qrY - 30, qrSize + 60, qrSize + 132, 26);
  bctx.fill();
  bctx.shadowBlur = 0;

  if (typeof window.qrcode === 'function') {
    const qr = window.qrcode(0, 'M');
    qr.addData(WEB_URL);
    qr.make();
    const count = qr.getModuleCount();
    const cell = qrSize / count;
    bctx.fillStyle = '#0D1014';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          bctx.fillRect(qrX + c * cell, qrY + r * cell, cell + 0.35, cell + 0.35);
        }
      }
    }
  }

  bctx.fillStyle = '#0D1014';
  bctx.font = '800 22px "JetBrains Mono", monospace';
  bctx.textAlign = 'center';
  bctx.fillText('VER WEB OFICIAL', qrX + qrSize / 2, qrY + qrSize + 44);
  bctx.font = '600 18px "JetBrains Mono", monospace';
  bctx.fillStyle = '#5B6470';
  bctx.fillText('printingshopsoluciones.com', qrX + qrSize / 2, qrY + qrSize + 76);
  bctx.textAlign = 'left';

  const aniso = isMobilePerf ? 4 : 8;
  const frontTex = new THREE.CanvasTexture(fc);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  frontTex.anisotropy = aniso;

  const backTex = new THREE.CanvasTexture(bc);
  backTex.colorSpace = THREE.SRGBColorSpace;
  backTex.anisotropy = aniso;

  const roughTex = new THREE.CanvasTexture(rc);
  roughTex.colorSpace = THREE.NoColorSpace;
  roughTex.anisotropy = isMobilePerf ? 2 : 4;

  return { frontTex, backTex, roughTex };
}