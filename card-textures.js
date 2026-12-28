// card-textures.js — Datos reales humanos, teoría cromática HSL,
// 6 sustratos PBR minimalistas de imprenta offset y mapas Canvas HD.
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
   4. UTILIDADES CROMÁTICAS HSL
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
  g.addColorStop(0.24, '#F1DCAB');
  g.addColorStop(0.50, '#C89B49');
  g.addColorStop(0.76, '#F5E5BD');
  g.addColorStop(1.00, '#8E6526');
  return g;
}

/* ==========================================================================
   5. DEFINICIÓN DE 6 TEXTURAS REALES DE PAPEL / TERMINACIÓN
   ========================================================================== */
export const FINISHES = [
  {
    id: 'ilustracion_brillo',
    label: 'Papel Ilustración Brillante',
    specChip: 'Brillo',
    readout: 'Papel ilustración brillante · Acabado liso y luminoso',
    base: '#FAFBFD',
    baseGrad: '#E5EBF2',
    ink: '#0E1319',
    subInk: '#4A5563',
    accent: '#009FE3',
    rimEdge: '#CFD6DF',
    useFoil: false,
    isKraft: false,
    isTextured: false,
    metalness: 0.08,
    roughness: 0.22,
    clearcoat: 0.86,
    clearcoatRoughness: 0.12,
    normalScale: 0.09,
    roughBaseHex: '#3A3A3A',
  },
  {
    id: 'ilustracion_mate',
    label: 'Papel Ilustración Mate',
    specChip: 'Mate',
    readout: 'Papel ilustración mate · Superficie satinada suave',
    base: '#F5F3EE',
    baseGrad: '#E5E1D7',
    ink: '#161A20',
    subInk: '#555E6B',
    accent: '#E6007E',
    rimEdge: '#CFCBC0',
    useFoil: false,
    isKraft: false,
    isTextured: false,
    metalness: 0.02,
    roughness: 0.72,
    clearcoat: 0.14,
    clearcoatRoughness: 0.52,
    normalScale: 0.18,
    roughBaseHex: '#B8B8B8',
  },
  {
    id: 'kraft',
    label: 'Papel Madera / Kraft',
    specChip: 'Kraft',
    readout: 'Papel madera / Kraft · Fibras naturales de celulosa',
    base: '#C9A47B',
    baseGrad: '#AF875C',
    ink: '#1F160D',
    subInk: '#4B3622',
    accent: '#2B1F14',
    rimEdge: '#9A744C',
    useFoil: false,
    isKraft: true,
    isTextured: false,
    metalness: 0.01,
    roughness: 0.90,
    clearcoat: 0.03,
    clearcoatRoughness: 0.78,
    normalScale: 0.36,
    roughBaseHex: '#EAEAEA',
  },
  {
    id: 'texturado',
    label: 'Papel Texturado',
    specChip: 'Texturado',
    readout: 'Papel texturado · Trama táctil tipo lino y algodón',
    base: '#F4EFE4',
    baseGrad: '#E3DBC9',
    ink: '#1D1A16',
    subInk: '#5C5449',
    accent: '#7D6A52',
    rimEdge: '#CFC6B3',
    useFoil: false,
    isKraft: false,
    isTextured: true,
    metalness: 0.01,
    roughness: 0.88,
    clearcoat: 0.04,
    clearcoatRoughness: 0.72,
    normalScale: 0.44,
    roughBaseHex: '#E0E0E0',
  },
  {
    id: 'hotstamping',
    label: 'Hot Stamping',
    specChip: 'Hot Stamping',
    readout: 'Cartulina negra mate · Foil metálico en el título',
    base: '#161A22',
    baseGrad: '#0C0F14',
    ink: '#F8F4EC',
    subInk: 'rgba(248, 244, 236, 0.76)',
    accent: '#D9B66B',
    rimEdge: '#C79F56',
    useFoil: true,
    isKraft: false,
    isTextured: false,
    metalness: 0.22,
    roughness: 0.60,
    clearcoat: 0.28,
    clearcoatRoughness: 0.30,
    normalScale: 0.24,
    roughBaseHex: '#DEDEDE',
  },
  {
    id: 'obra',
    label: 'Papel Obra Mate',
    specChip: 'Obra',
    readout: 'Papel obra sin estucar · Diente natural editorial',
    base: '#FAF8F2',
    baseGrad: '#EBE6D9',
    ink: '#1B222C',
    subInk: '#596372',
    accent: '#0D1014',
    rimEdge: '#D2CCBC',
    useFoil: false,
    isKraft: false,
    isTextured: false,
    metalness: 0.01,
    roughness: 0.92,
    clearcoat: 0.02,
    clearcoatRoughness: 0.84,
    normalScale: 0.26,
    roughBaseHex: '#F0F0F0',
  },
];

/* ==========================================================================
   6. PINTURA VISUAL SUTIL DEL SUSTRATO + TARJETA MINIMALISTA (SOLO TÍTULO Y PAPEL)
   ========================================================================== */
function drawKraftFibers(ctx, W, H) {
  ctx.save();
  for (let i = 0; i < 480; i++) {
    const px = ((Math.sin(i * 19.3) * 43758.5) % 1 + 1) % 1 * W;
    const py = ((Math.cos(i * 47.9) * 29481.2) % 1 + 1) % 1 * H;
    const r = 1.2 + (i % 4) * 0.9;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(65, 42, 20, 0.24)' : 'rgba(255, 240, 214, 0.16)';
    ctx.beginPath();
    ctx.ellipse(px, py, r * 2.4, r * 0.68, (i * 0.65) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawLinenPattern(ctx, W, H) {
  ctx.save();
  ctx.strokeStyle = 'rgba(115, 98, 76, 0.10)';
  ctx.lineWidth = 1.4;
  for (let x = 0; x < W; x += 14) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
  for (let y = 0; y < H; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGlossSheen(ctx, W, H) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 0.55)');
  g.addColorStop(0.32, 'rgba(255, 255, 255, 0.0)');
  g.addColorStop(0.56, 'rgba(255, 255, 255, 0.28)');
  g.addColorStop(1.0, 'rgba(180, 212, 238, 0.14)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function createSwatchMaps(finish, isMobilePerf = false) {
  const W = 1600, H = 1008;
  const scale = isMobilePerf ? 0.78 : 1;

  // === 1. FRENTE MINIMALISTA (SOLO TÍTULO + NOMBRE DEL PAPEL) ===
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

  if (finish.isKraft) drawKraftFibers(fctx, W, H);
  if (finish.isTextured) drawLinenPattern(fctx, W, H);
  if (finish.id === 'ilustracion_brillo') drawGlossSheen(fctx, W, H);

  const titlePaint = finish.useFoil
    ? createFoilGradient(fctx, W * 0.25, H * 0.34, W * 0.75, H * 0.56)
    : finish.ink;
  const linePaint = finish.useFoil ? createFoilGradient(fctx, W * 0.4, 0, W * 0.6, 0) : finish.accent;

  fctx.textAlign = 'center';

  fctx.fillStyle = finish.subInk;
  fctx.font = '700 24px "JetBrains Mono", monospace';
  fctx.fillText('MUESTRA DE TEXTURA', W / 2, 340);

  fctx.fillStyle = titlePaint;
  fctx.font = '700 104px "Space Grotesk", sans-serif';
  fctx.fillText('Printing Shop', W / 2, 476);

  fctx.fillStyle = linePaint;
  fctx.fillRect(W / 2 - 90, 520, 180, 5);

  fctx.fillStyle = finish.ink;
  fctx.font = '600 42px "Plus Jakarta Sans", sans-serif';
  fctx.fillText(finish.label, W / 2, 598);

  fctx.textAlign = 'left';

  // === 2. MAPA DE RUGOSIDAD REAL (BRILLO, MATE, FOIL SELECTIVO) ===
  const rc = document.createElement('canvas');
  rc.width = isMobilePerf ? 480 : 800;
  rc.height = isMobilePerf ? 302 : 504;
  const rctx = rc.getContext('2d');
  rctx.fillStyle = finish.roughBaseHex || '#D8D8D8';
  rctx.fillRect(0, 0, rc.width, rc.height);

  if (finish.useFoil) {
    // Solo el título y la línea llevan brillo metálico de foil sobre cartulina mate
    rctx.save();
    rctx.scale(rc.width / W, rc.height / H);
    rctx.fillStyle = '#1E1E1E';
    rctx.textAlign = 'center';
    rctx.font = '700 104px "Space Grotesk", sans-serif';
    rctx.fillText('Printing Shop', W / 2, 476);
    rctx.fillRect(W / 2 - 90, 520, 180, 5);
    rctx.restore();
  }

  // === 3. DORSO PURO DE TEXTURA (SOLO MARCA SUTIL) ===
  const bc = document.createElement('canvas');
  bc.width = Math.round(W * scale);
  bc.height = Math.round(H * scale);
  const bctx = bc.getContext('2d');
  bctx.scale(scale, scale);

  const bGrad = bctx.createLinearGradient(W, 0, 0, H);
  bGrad.addColorStop(0, makeThemedColor(finish.base, finish.useFoil ? 2 : 1));
  bGrad.addColorStop(1, finish.baseGrad);
  bctx.fillStyle = bGrad;
  bctx.fillRect(0, 0, W, H);

  if (finish.isKraft) drawKraftFibers(bctx, W, H);
  if (finish.isTextured) drawLinenPattern(bctx, W, H);
  if (finish.id === 'ilustracion_brillo') drawGlossSheen(bctx, W, H);

  bctx.textAlign = 'center';
  bctx.fillStyle = finish.subInk;
  bctx.font = '700 28px "JetBrains Mono", monospace';
  bctx.fillText(finish.label.toUpperCase(), W / 2, H / 2 - 8);
  bctx.globalAlpha = 0.65;
  bctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  bctx.fillText('printingshopsoluciones.com', W / 2, H / 2 + 34);
  bctx.globalAlpha = 1;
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
