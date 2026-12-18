import { useState, useEffect, useMemo } from 'preact/hooks';
import QRCode from 'qrcode';
import { apiFetch } from './api.js';
import QrScannerModal from './QrScannerModal.jsx';
import SunChallengeView from './SunChallengeView.jsx';
import { detectSystemLang, UI, localizeMyth, localizeProduct } from './i18n.js';

function normAssetUrl(u) {
  if (!u) return '';
  return u.startsWith('/assets/') ? `.${u}` : u;
}

const I18N = {
  es: {
    brandSub: 'by MuttuLab',
    nav1: 'Productos', nav2: 'Mitos', navGuide: 'Guía solar', navReto: 'Reto 21 días', nav3: 'Mi Empresa', nav4: 'Panel VeriSol',
    govBtn: 'Neutralidad',
    v1Title: 'Pasaporte Solar',
    v1Sub: 'Qué hace, qué no hace y qué opinan los usuarios de cada solar.',
    v2Title: 'Mitos solares',
    v2Sub: 'Respuestas claras frente a bulos de redes y reseñas engañosas.',
    vGuideTitle: 'Guía solar',
    vGuideSub: 'Dosis recomendada según dónde estés y comparador de productos.',
    v3Title: 'Mi Empresa',
    v3Sub: 'Responde a las reseñas de tus productos y genera sus códigos QR.',
    v4Title: 'Panel VeriSol',
    v4Sub: 'Moderación de reseñas, mitos oficiales y gestión de cuentas.'
  },
  ca: {
    brandSub: 'by MuttuLab',
    nav1: 'Productes', nav2: 'Mites', navGuide: 'Guia solar', navReto: 'Repte 21 dies', nav3: 'La meva Empresa', nav4: 'Panell VeriSol',
    govBtn: 'Neutralitat',
    v1Title: 'Passaport Solar',
    v1Sub: 'Què fa, què no fa i què opinen els usuaris de cada solar.',
    v2Title: 'Mites solars',
    v2Sub: 'Respostes clares davant notícies falses i ressenyes enganyoses.',
    vGuideTitle: 'Guia solar',
    vGuideSub: 'Dosi recomanada segons on siguis i comparador de productes.',
    v3Title: 'La meva Empresa',
    v3Sub: 'Respon a les ressenyes dels teus productes i genera codis QR.',
    v4Title: 'Panell VeriSol',
    v4Sub: 'Moderació de ressenyes, mites oficials i gestió de comptes.'
  }
};

const RISK_TRANSLATOR = {
  peligro: 'En laboratorio se analiza un ingrediente aislado a dosis muy altas para conocer su límite teórico. Sacar ese dato de contexto suele generar titulares alarmistas.',
  riesgo: 'En un cosmético regulado en la UE, la seguridad real depende de la dosis en la fórmula, el uso sobre la piel y los límites fijados en CosIng tras la revisión del comité SCCS.'
};

const SCENARIO_GUIDES = [
  {
    id: 'diaria',
    label: 'Vida diaria',
    dose: '2 líneas de dedo completas para rostro, cuello y orejas (referencia 2 mg/cm²).',
    reapply: 'Cada 2 h si estás al aire libre o en terrazas; en interior sin sol directo basta antes de volver a salir.',
    barrier: 'Pereza diaria, sensación pesada o confiar solo en el SPF del maquillaje.',
    tip: 'Elige fluidos ultraligeros SPF 50+ como último paso antes del maquillaje y recuerda cuello y dorso de manos.',
    defaultTimerMin: 120
  },
  {
    id: 'playa',
    label: 'Playa / piscina',
    dose: '2 líneas de dedo en rostro + ~6 cucharillas (30–35 ml) para todo el cuerpo adulto.',
    reapply: 'Cada 2 h y siempre tras salir del agua o secarte con la toalla (la toalla retira gran parte del filtro).',
    barrier: 'Falsa seguridad con «resistente al agua» y olvidar empeines, orejas y nuca.',
    tip: 'Aplica 15–20 min antes de llegar a la arena; combina con sombrilla y gafas en horas centrales (12:00–16:00).',
    defaultTimerMin: 80
  },
  {
    id: 'trabajo',
    label: 'Trabajo en exterior',
    dose: '2 líneas de dedo en rostro, nuca y orejas + ~1 cucharilla por cada antebrazo y manos.',
    reapply: 'Cada 2 h aprovechando pausas de hidratación (o cada 80 min si hay sudoración intensa).',
    barrier: 'Polvo, sudor y baja percepción de riesgo («ya estoy curtido»).',
    tip: 'Prioriza texturas toque seco de rápida absorción, gorra con visera/cubrenuca y ropa técnica UPF.',
    defaultTimerMin: 120
  },
  {
    id: 'deporte',
    label: 'Deportes al aire libre',
    dose: '2 líneas de dedo en rostro evitando el borde lagrimal + cobertura generosa en brazos, hombros y piernas.',
    reapply: 'Cada 60–80 min durante tiradas largas con sudoración abundante.',
    barrier: 'Escozor en los ojos al sudar y dificultad para reaplicar con las manos húmedas.',
    tip: 'Usa geles resistentes al sudor y un stick solar en el contorno de ojos y frente para evitar que resbale.',
    defaultTimerMin: 80
  },
  {
    id: 'nieve',
    label: 'Actividades en la nieve',
    dose: 'Capa generosa (2 líneas de dedo) en rostro, puente de nariz, pómulos, barbilla y bálsamo labial SPF 50+.',
    reapply: 'Cada 90–120 min (el viento y la bufanda o máscara retiran el producto).',
    barrier: 'Sensación de frío que engaña: la altitud sube la radiación UV y la nieve fresca refleja hasta un 80 %.',
    tip: 'Lleva un stick SPF 50+ en el bolsillo del abrigo para reaplicar sin quitarte los guantes y usa gafas homologadas.',
    defaultTimerMin: 90
  }
];

const CLAIM_RULES = [
  { regex: /pantalla\s+total|bloqueo\s+total/i, issue: '«Pantalla total / bloqueo total»', fix: 'Usa «Protección muy alta SPF 50+» (Rec. 2006/647/CE).' },
  { regex: /100\s*%\s*(libre\s+de\s+químicos|sin\s+químicos)?|libre\s+de\s+químicos|sin\s+filtros\s+químicos|sin\s+parabenos/i, issue: '«Sin químicos / sin parabenos»', fix: 'Evita denigrar ingredientes autorizados (Reg. UE 655/2013 · AEMPS).' },
  { regex: /protege\s+todo\s+el\s+día/i, issue: '«Protege todo el día»', fix: 'Indica «Reaplicar con frecuencia, especialmente tras transpirar, bañarse o secarse».' },
  { regex: /waterproof/i, issue: '«Waterproof»', fix: 'Usa «Resistente al agua» o «Muy resistente al agua» según ISO 16217.' },
  { regex: /reef\s*safe|respetuoso\s+con\s+los\s+océanos|eco\s*friendly/i, issue: '«Reef safe / eco-friendly»', fix: 'Sin estándar armonizado en la UE (Dir. 2024/825). Cita ensayos concretos si existen.' },
  { regex: /dermatológicamente\s+aprobado/i, issue: '«Dermatológicamente aprobado»', fix: 'Usa «Testado bajo control dermatológico» si dispones del estudio.' },
  { regex: /hipoalergénico/i, issue: '«Hipoalergénico»', fix: 'Requiere justificación clínica específica (Reg. 655/2013).' },
  { regex: /sustituye\s+al\s+dermatólogo|cura|previene\s+el\s+cáncer/i, issue: 'Alegación médica', fix: 'En la UE los fotoprotectores son cosméticos (Reg. 1223/2009), no medicamentos.' },
  { regex: /clean\s+sin\s+tóxicos|sin\s+tóxicos/i, issue: '«Clean / sin tóxicos»', fix: 'Evita mensajes de miedo sobre filtros autorizados (Reg. 655/2013).' }
];

const USER_REVIEW_CHECKS = [
  'Escozor en ojos al sudar',
  'Hace bolitas al reaplicar o con maquillaje',
  'Deja rastro blanco',
  'Olor intenso',
  'Textura ligera y cómoda',
  'Bulo visto en TikTok / Instagram',
  'Duda sobre filtro UV / seguridad'
];

const B2B_SKIN_PROFILES = [
  'Facial · Todo tipo de piel',
  'Facial · Piel mixta o grasa',
  'Facial · Piel sensible o reactiva',
  'Facial · Piel con tendencia acneica',
  'Corporal · Uso deportivo y exterior',
  'Infantil / pediátrico',
  'Zonas sensibles / labios / montaña'
];

const B2B_UVA_OPTIONS = [
  'Amplio espectro UVA/UVB (UVA en círculo · ISO 24443)',
  'UVA ultra-largo (hasta 400 nm) + UVB (ISO 24444/24443)',
  'Amplio espectro UVA/UVB + Luz visible / HEV',
  'Muy resistente al agua (ISO 16217) + UVA en círculo'
];

const B2B_TEXTURE_OPTIONS = [
  'Fluido ultraligero invisible de rápida absorción',
  'Gel-crema oil-free toque seco',
  'Crema hidratante sin perfume',
  'Gel fresco resistente al agua y sudor',
  'Stick sólido alta montaña / zonas sensibles',
  'Bruma / spray corporal de rápida absorción'
];

const B2B_EU_FILTERS = [
  'Tinosorb S',
  'Uvinul A Plus',
  'Uvinul T 150',
  'Mexoryl 400',
  'TriAsorB',
  'Avobenzona',
  'Dióxido de titanio (mineral)',
  'Óxido de zinc (mineral)'
];

const B2B_ACTIVES_OPTIONS = [
  'Ácido Hialurónico',
  'Vitamina E',
  'Niacinamida',
  'Licochalcona A',
  'Extracto antioxidante',
  'Agua termal calmante',
  'Fórmula sin perfume'
];

const B2B_DOES_OPTIONS = [
  'Protección alta/muy alta frente a radiación UVB y UVA según normativa UE.',
  'Textura ligera pensada para facilitar el uso diario sin residuo blanco.',
  'Formulado y testado bajo control dermatológico para piel sensible.',
  'Resistente al sudor y al agua en actividad física (requiere reaplicación).',
  'Acabado toque seco compatible con piel mixta o con tendencia acneica.'
];

const B2B_DOESNOT_OPTIONS = [
  'No es «pantalla total» ni bloquea el 100 % de la radiación UV.',
  'No protege todo el día: requiere reaplicar cada 2 h y tras baño o sudor.',
  'No sustituye sombra, gorra, ropa ni gafas homologadas.',
  'No garantiza cero escozor ocular en todas las personas si entra en el ojo.'
];

const B2B_REPLY_TEMPLATES = [
  {
    label: 'Aclarar escozor ocular y aplicación',
    text: 'Gracias por compartir tu experiencia. Aunque la fórmula está testada bajo control oftalmológico, el sudor puede arrastrar producto al ojo; recomendamos evitar el borde lagrimal o combinar con un stick mineral en el contorno.'
  },
  {
    label: 'Aclarar bolitas al reaplicar',
    text: 'Gracias por tu comentario. El efecto «bolitas» suele ocurrir al combinar varios sérums con polímeros antes del solar. Dejar absorber 2–3 minutos la rutina previa y aplicar a toques suele reducirlo notablemente.'
  },
  {
    label: 'Desmentir bulo sobre filtros UV UE',
    text: 'Todos los filtros UV de esta fórmula están autorizados en el Anexo VI del Reglamento (CE) 1223/2009 y evaluados por el comité científico europeo SCCS dentro de estrictos márgenes de seguridad.'
  },
  {
    label: 'Recordar reaplicación y cantidad',
    text: 'Ningún fotoprotector ofrece protección continua todo el día. Para alcanzar el SPF indicado en el envase (ensayo ISO 24444) es necesario aplicar la dosis de referencia (~2 líneas de dedo en rostro) y reaplicar cada 2 horas.'
  }
];

function Stars({ value, interactive = false, onChange }) {
  return (
    <span class="stars-row" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) =>
        interactive ? (
          <button
            key={n}
            type="button"
            class={`star-btn ${n <= value ? 'filled' : ''}`}
            onClick={() => onChange(n)}
            aria-label={`${n} estrellas`}
          >★</button>
        ) : (
          <span key={n} class={`star-char ${n <= value ? 'filled' : ''}`}>★</span>
        )
      )}
    </span>
  );
}

function buildQrSvgString(seed) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const size = 21;
  const rects = [];
  const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        hash = Math.imul(hash ^ (r * 31 + c), 2654435761);
        dark = ((hash >>> 28) & 1) === 1;
      }
      if (dark) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#2F4F4F"/>`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${size + 2} ${size + 2}" width="240" height="240"><rect x="-1" y="-1" width="${size + 2}" height="${size + 2}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
}

function QrSvg({ text }) {
  const [svgStr, setSvgStr] = useState('');
  useEffect(() => {
    let alive = true;
    QRCode.toString(text || 'https://adraou.github.io/verisol-muttulab/', {
      type: 'svg',
      margin: 1,
      width: 220,
      color: { dark: '#243C3B', light: '#FFFFFF' }
    }).then((s) => { if (alive) setSvgStr(s); }).catch(() => {});
    return () => { alive = false; };
  }, [text]);
  return <div class="qr-svg-inner" dangerouslySetInnerHTML={{ __html: svgStr }} />;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let lines = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines++;
      if (lines >= maxLines) {
        ctx.fillText(`${line.slice(0, -1)}…`, x, y);
        return y + lineHeight;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) { ctx.fillText(line, x, y); y += lineHeight; }
  return y;
}

async function generateShareCardPng(prod, myth, pageUrl = 'https://verisol.muttulab.com') {
  const W = 1080, H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Clean white editorial canvas (sin barra superior artificial)
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);

  // Header con logo oficial MuttuLab
  try {
    const logoImg = await new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = './assets/logo-gota-icono.svg'; });
    ctx.drawImage(logoImg, 72, 42, 42, 46);
  } catch { /* ignore */ }
  ctx.fillStyle = '#425508'; ctx.font = '800 32px "Work Sans", Arial, sans-serif'; ctx.fillText('MuttuLab', 128, 76);
  ctx.fillStyle = '#6B7068'; ctx.font = '500 22px "Work Sans", Arial, sans-serif'; ctx.fillText('VeriSol', W - 148, 74);
  ctx.fillStyle = '#EAECE6'; ctx.fillRect(72, 114, W - 144, 2);

  // 1. HERO MYTH BLOCK (título del bulo + veredicto + evidencia)
  const mY = 150, mH = 344;
  ctx.fillStyle = '#FAFBF8'; ctx.strokeStyle = '#E3E6DE'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(72, mY, W - 144, mH, 18); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#6B7068'; ctx.font = '700 17px "Work Sans", Arial, sans-serif'; ctx.fillText('BULO EN REDES · QUÉ DICE LA EVIDENCIA', 108, mY + 46);
  ctx.fillStyle = '#1F261A'; ctx.font = '700 34px "Work Sans", Arial, sans-serif';
  let my = wrapCanvasText(ctx, myth?.label || '', 108, mY + 94, W - 216, 42, 2);
  ctx.fillStyle = '#425508'; ctx.font = '700 24px "Work Sans", Arial, sans-serif';
  my = wrapCanvasText(ctx, myth?.verdict || '', 108, my + 12, W - 216, 33, 3);
  ctx.fillStyle = '#5A5E57'; ctx.font = '400 20px "Work Sans", Arial, sans-serif';
  wrapCanvasText(ctx, myth?.evidence || '', 108, my + 10, W - 216, 27, 2);

  // 2. PRODUCT REFERENCE STRIP
  const photoX = 72, photoY = 532, photoW = 216, photoH = 264;
  ctx.fillStyle = '#F6F7F4';
  ctx.beginPath(); ctx.roundRect(photoX, photoY, photoW, photoH, 18); ctx.fill();

  if (prod.imageUrl) {
    try {
      const img = await new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = prod.imageUrl; });
      const sc = Math.min((photoW - 30) / img.width, (photoH - 30) / img.height);
      ctx.drawImage(img, photoX + (photoW - img.width * sc) / 2, photoY + (photoH - img.height * sc) / 2, img.width * sc, img.height * sc);
    } catch { /* ignore */ }
  }

  const tx = 324, maxTw = W - tx - 72;
  ctx.fillStyle = '#EFF3E3'; ctx.beginPath(); ctx.roundRect(tx, 540, 130, 40, 10); ctx.fill();
  ctx.fillStyle = '#425508'; ctx.font = '700 20px "Work Sans", Arial, sans-serif'; ctx.fillText(prod.spf, tx + 22, 567);
  ctx.fillStyle = '#646860'; ctx.font = '500 20px "Work Sans", Arial, sans-serif'; ctx.fillText(prod.scenario || '', tx + 146, 567);

  ctx.fillStyle = '#1F261A'; ctx.font = '700 35px "Work Sans", Arial, sans-serif';
  let cy = wrapCanvasText(ctx, prod.name, tx, 624, maxTw, 42, 2);
  ctx.fillStyle = '#646860'; ctx.font = '400 22px "Work Sans", Arial, sans-serif';
  cy = wrapCanvasText(ctx, prod.texture || '', tx, cy + 10, maxTw, 30, 2);
  ctx.fillStyle = '#425508'; ctx.font = '600 19px "Work Sans", Arial, sans-serif';
  wrapCanvasText(ctx, `Filtros UE: ${(prod.filters || []).map((f) => f.name.split('(')[0].trim()).join(' · ')}`, tx, cy + 12, maxTw, 26, 2);

  // 3. HOMOGENEOUS 2-COLUMN CARDS (Qué sí hace / Qué no hace)
  const colGap = 28, colW = (W - 144 - colGap) / 2, c1x = 72, c2x = 72 + colW + colGap;
  const boxY = 834, boxH = 310;
  for (const [bx, title, titleColor, text] of [
    [c1x, 'QUÉ SÍ HACE', '#425508', prod.does?.[0] || ''],
    [c2x, 'QUÉ NO HACE', '#646860', prod.doesNot?.[0] || '']
  ]) {
    ctx.fillStyle = '#F8F9F6'; ctx.strokeStyle = '#EAECE6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(bx, boxY, colW, boxH, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = titleColor; ctx.font = '700 18px "Work Sans", Arial, sans-serif'; ctx.fillText(title, bx + 28, boxY + 46);
    ctx.fillStyle = '#3D423A'; ctx.font = '400 22px "Work Sans", Arial, sans-serif'; wrapCanvasText(ctx, text, bx + 28, boxY + 86, colW - 56, 33, 6);
  }

  // 4. CLEAN FOOTER WITH PAGE LINK + OFFICIAL MUTTULAB QR (1 QR único sin confusión)
  ctx.fillStyle = '#F4F6EE'; ctx.fillRect(0, H - 178, W, 178);
  ctx.fillStyle = '#E3E6DE'; ctx.fillRect(0, H - 178, W, 2);

  try {
    const mlQr = await new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = './assets/qr-muttulab.jpg'; });
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(W - 186, H - 156, 118, 118, 10); ctx.fill();
    ctx.drawImage(mlQr, W - 182, H - 152, 110, 110);
    ctx.fillStyle = '#425508'; ctx.font = '700 13px "Work Sans", Arial, sans-serif';
    ctx.fillText('MUTTULAB', W - 164, H - 20);
  } catch { /* ignore */ }

  const cleanUrl = String(pageUrl).replace(/^https?:\/\//, '');
  ctx.fillStyle = '#425508'; ctx.font = '700 20px "Work Sans", Arial, sans-serif';
  ctx.fillText('Ficha completa del producto:', 72, H - 122);
  ctx.fillStyle = '#1F261A'; ctx.font = '600 18px "Work Sans", Arial, sans-serif';
  wrapCanvasText(ctx, cleanUrl, 72, H - 90, W - 290, 24, 2);

  ctx.fillStyle = '#E3E6DE'; ctx.fillRect(72, H - 62, W - 290, 1);

  ctx.fillStyle = '#425508'; ctx.font = '700 18px "Work Sans", Arial, sans-serif';
  ctx.fillText('Síguenos en redes:', 72, H - 32);
  ctx.fillStyle = '#5A5E57'; ctx.font = '500 18px "Work Sans", Arial, sans-serif';
  ctx.fillText('IG @muttulab · TikTok @muttulab · FB /muttulab', 252, H - 32);

  return canvas.toDataURL('image/png');
}

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 360 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [view, setView] = useState('pasaporte');
  const [socialOrigin, setSocialOrigin] = useState('');
  const [lang, setLangState] = useState(detectSystemLang);
  const [theme, setTheme] = useState('light');

  function setLang(next) {
    setLangState(next);
    try { localStorage.setItem('verisol_lang', next); } catch { /* ignore */ }
  }

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const [govOpen, setGovOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [qrScanOpen, setQrScanOpen] = useState(false);
  const [shareCardOpen, setShareCardOpen] = useState(false);
  const [shareMythId, setShareMythId] = useState('callo');
  const [shareFeedback, setShareFeedback] = useState('');

  // Auth & RBAC state (null = consumidor sin cuenta)
  const [accounts, setAccounts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [regRole, setRegRole] = useState('pharmacist');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regLicense, setRegLicense] = useState('');

  // Products & Reviews
  const [products, setProducts] = useState([]);
  const [activeProdId, setActiveProdId] = useState('T-01');
  const [ppTab, setPpTab] = useState('resumen');
  const [pharmMode, setPharmMode] = useState(false);
  const [riskMode, setRiskMode] = useState('peligro');
  const [prodReviews, setProdReviews] = useState([]);

  // New review / report form (Consumers without account & Pharmacists)
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revSkinFilter, setRevSkinFilter] = useState('all');
  const [revAlias, setRevAlias] = useState('');
  const [revRating, setRevRating] = useState(4);
  const [revSkin, setRevSkin] = useState('Mixta / grasa');
  const [revCat, setRevCat] = useState('Bulo en redes');
  const [revContext, setRevContext] = useState('Vida diaria urbana');
  const [revChecks, setRevChecks] = useState([]);
  const [revText, setRevText] = useState('');
  const [revFeedback, setRevFeedback] = useState('');

  // Consumer Guide: Scenario + Reapplication Timer + 2-Product Comparator
  const [guideTab, setGuideTab] = useState('dosis');
  const [guideScenId, setGuideScenId] = useState('diaria');
  const [guidePhoto, setGuidePhoto] = useState('I-II');
  const [guideUv, setGuideUv] = useState('alto');
  const [guideTimerMin, setGuideTimerMin] = useState(120);
  const [timerSec, setTimerSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerAlert, setTimerAlert] = useState('');
  const [cmpA, setCmpA] = useState('T-01');
  const [cmpB, setCmpB] = useState('T-02');

  // Myths + Global Anonymized Reports Table
  const [mythSubTab, setMythSubTab] = useState('verificador');
  const [myths, setMyths] = useState([]);
  const [mythCat, setMythCat] = useState('all');
  const [activeMyth, setActiveMyth] = useState(null);
  const [mythQuery, setMythQuery] = useState('');
  const [waMsg, setWaMsg] = useState('');
  const [globalReports, setGlobalReports] = useState([]);
  const [obsFilter, setObsFilter] = useState('all');

  // Company Private Workspace
  const [b2bSubTab, setB2bSubTab] = useState('product');
  const [b2bStatusFilter, setB2bStatusFilter] = useState('all');
  const [companyReports, setCompanyReports] = useState([]);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [replyMsg, setReplyMsg] = useState('');

  // VeriSol Admin / Manager Panel
  const [vsTab, setVsTab] = useState('moderation');
  const [modStatusFilter, setModStatusFilter] = useState('all');
  const [modReports, setModReports] = useState([]);
  const [vsUsers, setVsUsers] = useState([]);
  const [modFeedback, setModFeedback] = useState('');
  const [newMythCat, setNewMythCat] = useState('redes');
  const [newMythLabel, setNewMythLabel] = useState('');
  const [newMythBadge, setNewMythBadge] = useState('Desmentido');
  const [newMythVerdict, setNewMythVerdict] = useState('');
  const [newMythEvidence, setNewMythEvidence] = useState('');
  const [newMythTech, setNewMythTech] = useState('');
  const [newMythInc, setNewMythInc] = useState('');
  const [newMythMsg, setNewMythMsg] = useState('');

  // Admin create user form
  const [showAdminNewUser, setShowAdminNewUser] = useState(false);
  const [admRole, setAdmRole] = useState('manager');
  const [admName, setAdmName] = useState('');
  const [admEmail, setAdmEmail] = useState('');
  const [admPass, setAdmPass] = useState('');
  const [admCompany, setAdmCompany] = useState('');
  const [admLicense, setAdmLicense] = useState('');
  const [admUserMsg, setAdmUserMsg] = useState('');

  // Company Product & QR Form (dropdowns + checklists)
  const [b2bName, setB2bName] = useState('Fluido Diario SPF 50+');
  const [b2bSkinProfile, setB2bSkinProfile] = useState(B2B_SKIN_PROFILES[1]);
  const [b2bScenario, setB2bScenario] = useState('Vida diaria');
  const [b2bSpf, setB2bSpf] = useState('SPF 50+');
  const [b2bUva, setB2bUva] = useState(B2B_UVA_OPTIONS[0]);
  const [b2bTexture, setB2bTexture] = useState(B2B_TEXTURE_OPTIONS[0]);
  const [b2bFiltersSel, setB2bFiltersSel] = useState(['Tinosorb S', 'Uvinul A Plus', 'Uvinul T 150']);
  const [b2bActivesSel, setB2bActivesSel] = useState(['Ácido Hialurónico', 'Vitamina E']);
  const [b2bDoesSel, setB2bDoesSel] = useState([B2B_DOES_OPTIONS[0], B2B_DOES_OPTIONS[1]]);
  const [b2bDoesNotSel, setB2bDoesNotSel] = useState([B2B_DOESNOT_OPTIONS[0], B2B_DOESNOT_OPTIONS[1]]);
  const [b2bBatch, setB2bBatch] = useState('ML-2026-08');
  const [b2bExpiry, setB2bExpiry] = useState('09/2028');
  const [b2bImage, setB2bImage] = useState('');
  const [editingProdId, setEditingProdId] = useState('');
  const [adminEditProd, setAdminEditProd] = useState(null);
  const [adminEditMsg, setAdminEditMsg] = useState('');
  const [b2bClaims, setB2bClaims] = useState('Protección muy alta SPF 50+ de amplio espectro UVA y UVB para uso diario.');
  const [b2bQrProdId, setB2bQrProdId] = useState('');
  const [b2bQrTarget, setB2bQrTarget] = useState('card');
  const [vsQrProdId, setVsQrProdId] = useState('T-01');
  const [vsQrTarget, setVsQrTarget] = useState('card');
  const [vsQrMsg, setVsQrMsg] = useState('');
  const [b2bResTab, setB2bResTab] = useState('script');
  const [b2bStatus, setB2bStatus] = useState('');
  const [qrMsg, setQrMsg] = useState('');
  const [copyMsg, setCopyMsg] = useState('');

  function toggleItem(list, setter, item) {
    setter(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  }

  const apiHeaders = useMemo(() => ({
    'Content-Type': 'application/json',
    'X-User-Id': currentUser ? currentUser.id : 'guest'
  }), [currentUser]);

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  async function refreshAccounts() {
    const accs = await apiFetch('/api/auth/accounts').then((r) => r.json());
    setAccounts(Array.isArray(accs) ? accs : []);
    return accs;
  }

  async function refreshProducts(keepId) {
    const raw = await apiFetch('/api/products').then((r) => r.json());
    const data = raw.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) }));
    setProducts(data);
    if (!keepId && data.length) setActiveProdId(data[0].id);
  }

  async function refreshProductReviews(pid) {
    if (!pid) return;
    const data = await apiFetch(`/api/products/${encodeURIComponent(pid)}/reviews`).then((r) => r.json());
    setProdReviews(Array.isArray(data) ? data : []);
  }

  async function refreshGlobalReports() {
    const data = await apiFetch('/api/reports/global').then((r) => r.json());
    setGlobalReports(Array.isArray(data) ? data : []);
  }

  async function refreshCompanyReports(uid) {
    const targetUid = uid || currentUser?.id;
    if (!targetUid) { setCompanyReports([]); return; }
    const res = await apiFetch('/api/company/reports', { headers: { 'X-User-Id': targetUid } });
    if (res.ok) {
      const data = await res.json();
      setCompanyReports(data.reports || []);
    } else {
      setCompanyReports([]);
    }
  }

  async function refreshModeration(uid, role) {
    const targetUid = uid || currentUser?.id;
    const targetRole = role || currentUser?.role;
    if (!targetUid || !['admin', 'manager'].includes(targetRole)) {
      setModReports([]); setVsUsers([]); return;
    }
    const res = await apiFetch('/api/verisol/reports', { headers: { 'X-User-Id': targetUid } });
    if (res.ok) setModReports(await res.json());
    if (targetRole === 'admin') {
      const uRes = await apiFetch('/api/verisol/users', { headers: { 'X-User-Id': targetUid } });
      if (uRes.ok) setVsUsers(await uRes.json());
    } else {
      setVsUsers([]);
    }
  }

  // Initial load (defaults to anonymous consumer unless a saved professional session exists)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedProd = params.get('product');
    const requestedView = params.get('view');
    const requestedFrom = params.get('from');
    if (requestedFrom) setSocialOrigin(requestedFrom.toLowerCase());
    if (params.get('share') === '1') setShareCardOpen(true);

    refreshAccounts().then((accs) => {
      const savedUid = localStorage.getItem('verisol_uid');
      const found = savedUid ? accs.find((a) => a.id === savedUid) : null;
      if (found) {
        setCurrentUser(found);
        if (found.role === 'pharmacist') setPharmMode(true);
        if (found.role === 'company') {
          refreshCompanyReports(found.id);
          if (requestedView === 'b2b') setView('b2b');
        }
        if (['admin', 'manager'].includes(found.role)) {
          refreshModeration(found.id, found.role);
          if (requestedView === 'verisol') setView('verisol');
        }
      }
    });

    apiFetch('/api/products').then((r) => r.json()).then((raw) => {
      const data = raw.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) }));
      setProducts(data);
      const pid = requestedProd && data.some((p) => p.id === requestedProd) ? requestedProd : data[0]?.id;
      if (pid) { setActiveProdId(pid); refreshProductReviews(pid); }
    });

    apiFetch('/api/myths').then((r) => r.json()).then((data) => {
      setMyths(data);
      if (data.length) setActiveMyth(data[0]);
    });

    refreshGlobalReports();
    if (requestedView === 'verificador') setView('verificador');
    if (requestedView === 'guia') setView('guia');
    if (requestedView === 'reto') setView('reto');
  }, []);

  useEffect(() => {
    refreshProductReviews(activeProdId);
  }, [activeProdId]);

  useEffect(() => {
    if (!timerRunning || timerSec <= 0) return;
    const id = setInterval(() => {
      setTimerSec((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          setTimerAlert('Es momento de reaplicar tu fotoprotector.');
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('VeriSol · Recordatorio solar', { body: 'Es momento de reaplicar tu protector solar.' });
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSec]);

  function startReapplyTimer(minutes) {
    setTimerAlert('');
    setTimerSec(minutes * 60);
    setTimerRunning(true);
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
  }

  function formatTimer(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  async function applySessionUser(acc) {
    setAuthError('');
    setAuthSuccess('');
    setCurrentUser(acc);
    if (acc) {
      localStorage.setItem('verisol_uid', acc.id);
    } else {
      localStorage.removeItem('verisol_uid');
    }
    setAuthOpen(false);
    setPharmMode(acc?.role === 'pharmacist');
    if (acc?.role === 'company') {
      await refreshCompanyReports(acc.id);
      setModReports([]); setVsUsers([]);
      setView('b2b');
    } else if (acc && ['admin', 'manager'].includes(acc.role)) {
      await refreshModeration(acc.id, acc.role);
      setCompanyReports([]);
      setVsTab('moderation');
      setView('verisol');
    } else {
      setCompanyReports([]); setModReports([]); setVsUsers([]);
      if (view === 'b2b' || view === 'verisol') setView('pasaporte');
    }
  }

  async function handleEmailLogin(e) {
    e.preventDefault();
    setAuthError(''); setAuthSuccess('');
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: loginEmail, password: loginPass })
    });
    const data = await res.json();
    if (!res.ok) { setAuthError(data.error || 'No se pudo iniciar sesión.'); return; }
    setLoginEmail(''); setLoginPass('');
    await applySessionUser(data.user);
  }

  async function handleRegisterAccount(e) {
    e.preventDefault();
    setAuthError(''); setAuthSuccess('');
    const res = await apiFetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role: regRole,
        name: regName,
        email: regEmail,
        password: regPass,
        companyName: regRole === 'company' ? regCompany : '',
        licenseNumber: regRole === 'pharmacist' ? regLicense : ''
      })
    });
    const data = await res.json();
    if (!res.ok) { setAuthError(data.error || 'No se pudo crear la cuenta.'); return; }
    await refreshAccounts();
    setRegName(''); setRegEmail(''); setRegPass(''); setRegCompany(''); setRegLicense('');
    await applySessionUser(data.user);
  }

  async function deleteModerationReview(reportId) {
    setModFeedback('');
    const res = await apiFetch(`/api/verisol/reports/${reportId}`, {
      method: 'DELETE',
      headers: apiHeaders
    });
    const data = await res.json();
    if (!res.ok) { setModFeedback(data.error || 'No se pudo eliminar.'); return; }
    setModReports(data.reports || []);
    setModFeedback('Reseña eliminada por moderación de VeriSol.');
    refreshProducts(true);
    refreshProductReviews(activeProdId);
    refreshGlobalReports();
  }

  async function submitOfficialMyth(e) {
    e.preventDefault();
    setNewMythMsg('');
    const res = await apiFetch('/api/verisol/myths', {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({
        category: newMythCat,
        label: newMythLabel,
        badge: newMythBadge,
        verdict: newMythVerdict,
        evidence: newMythEvidence,
        technique: newMythTech,
        incentive: newMythInc
      })
    });
    const data = await res.json();
    if (!res.ok) { setNewMythMsg(data.error || 'Error al guardar.'); return; }
    setMyths(data.myths || []);
    setNewMythLabel(''); setNewMythVerdict(''); setNewMythEvidence(''); setNewMythTech(''); setNewMythInc('');
    setNewMythMsg('Mito oficial publicado.');
  }

  async function handleAdminCreateUser(e) {
    e.preventDefault();
    setAdmUserMsg('');
    const res = await apiFetch('/api/verisol/users', {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({
        role: admRole,
        name: admName,
        email: admEmail,
        password: admPass,
        companyName: admRole === 'company' ? admCompany : '',
        licenseNumber: admRole === 'pharmacist' ? admLicense : ''
      })
    });
    const data = await res.json();
    if (!res.ok) { setAdmUserMsg(data.error || 'No se pudo crear la cuenta.'); return; }
    setVsUsers(data.users || []);
    setAdmName(''); setAdmEmail(''); setAdmPass(''); setAdmCompany(''); setAdmLicense('');
    setShowAdminNewUser(false);
    setAdmUserMsg('Cuenta creada correctamente.');
    refreshAccounts();
  }

  async function handleAdminToggleUser(uid) {
    setAdmUserMsg('');
    const res = await apiFetch(`/api/verisol/users/${encodeURIComponent(uid)}/toggle`, {
      method: 'PATCH',
      headers: apiHeaders
    });
    const data = await res.json();
    if (!res.ok) { setAdmUserMsg(data.error || 'No se pudo cambiar el estado.'); return; }
    setVsUsers(data.users || []);
    setAdmUserMsg(data.active ? 'Cuenta reactivada.' : 'Cuenta desactivada.');
    refreshAccounts();
  }

  async function handleAdminDeleteUser(uid) {
    setAdmUserMsg('');
    const res = await apiFetch(`/api/verisol/users/${encodeURIComponent(uid)}`, {
      method: 'DELETE',
      headers: apiHeaders
    });
    const data = await res.json();
    if (!res.ok) { setAdmUserMsg(data.error || 'No se pudo eliminar la cuenta.'); return; }
    setVsUsers(data.users || []);
    setAdmUserMsg('Cuenta eliminada.');
    refreshAccounts();
  }

  const t = UI[lang] || UI.es;
  const localizedProducts = useMemo(() => products.map((p) => localizeProduct(p, lang)), [products, lang]);
  const localizedMyths = useMemo(() => myths.map((m) => localizeMyth(m, lang)), [myths, lang]);
  const activeProd = localizedProducts.find((p) => p.id === activeProdId) || localizedProducts[0];
  const activeMythLoc = useMemo(() => localizeMyth(activeMyth, lang), [activeMyth, lang]);
  const auditFindings = useMemo(() => CLAIM_RULES.filter((r) => r.regex.test(b2bClaims)), [b2bClaims]);
  const b2bBrand = currentUser?.company_name || 'Solara Derm';
  const isVeriSolStaff = Boolean(currentUser && ['admin', 'manager'].includes(currentUser.role));

  const socialOutput = useMemo(() => {
    const nm = b2bName.trim() || 'Producto Solar';
    if (b2bResTab === 'brief') {
      return `GUÍA PARA CREADORES — ${b2bBrand} · ${nm}\n\nMensajes recomendados:\n• «Protección ${b2bSpf} con UVA en círculo para ${b2bScenario.toLowerCase()}.»\n• «Escanea el QR del envase para consultar filtros, ensayos y qué no hace.»\n\nExpresiones a evitar (Reg. UE 655/2013):\n• «Pantalla total», «100%», «waterproof», «sin químicos» o «reef safe» sin ensayo.\n• Nunca afirmar que previene o cura enfermedades. Señalizar #Publicidad.`;
    }
    return `0–5 s · «¿Sabías que ningún protector dura todo el día? Te mostramos qué hace —y qué no hace— ${nm}.»\n\n5–20 s · «Formulado para ${b2bScenario.toLowerCase()} con ${b2bSpf} y UVA en círculo. En el QR del envase tienes los filtros explicados sin miedo.»\n\n20–30 s · «Dos dedos en rostro, reaplica cada 2 horas y combina con sombra y gafas.»`;
  }, [b2bBrand, b2bName, b2bScenario, b2bSpf, b2bResTab]);

  async function submitProductReview(e) {
    e.preventDefault();
    if (!activeProd) return;
    setRevFeedback('');
    const parts = [];
    if (revChecks.length) parts.push(`[${revContext}] ${revChecks.join(' · ')}.`);
    if (revText.trim()) parts.push(revText.trim());
    const finalComment = parts.join(' ');
    if (finalComment.length < 5) {
      setRevFeedback('Marca al menos una opción o escribe un breve comentario.');
      return;
    }
    const res = await apiFetch(`/api/products/${encodeURIComponent(activeProd.id)}/reviews`, {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({
        rating: revRating,
        skinType: revSkin,
        category: revCat,
        comment: finalComment,
        alias: currentUser ? '' : revAlias
      })
    });
    const data = await res.json();
    if (!res.ok) {
      setRevFeedback(data.error || 'No se pudo publicar la reseña.');
      return;
    }
    setProdReviews(data.reviews || []);
    setRevText('');
    setRevChecks([]);
    setRevAlias('');
    setShowReviewForm(false);
    setRevFeedback('Reseña publicada. Se ha enviado a la empresa correspondiente y anonimizado en la tabla global.');
    refreshProducts(true);
    refreshGlobalReports();
    if (isVeriSolStaff) refreshModeration();
  }

  async function submitCompanyReply(reportId) {
    const text = (replyDrafts[reportId] || '').trim();
    if (text.length < 4) return;
    const res = await apiFetch(`/api/company/reports/${reportId}/reply`, {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({ reply: text })
    });
    const data = await res.json();
    if (!res.ok) {
      setReplyMsg(data.error || 'No se pudo enviar la respuesta.');
      return;
    }
    setCompanyReports(data.reports || []);
    setReplyDrafts((prev) => ({ ...prev, [reportId]: '' }));
    setReplyMsg('Respuesta publicada debajo del comentario del usuario.');
    refreshProductReviews(activeProdId);
    refreshGlobalReports();
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try { setB2bImage(await compressImageToDataUrl(file)); setB2bStatus('Imagen cargada.'); }
    catch { setB2bStatus('No se pudo leer la imagen.'); }
  }

  const companyOwnProducts = useMemo(() => {
    if (!currentUser?.company_name) return products;
    const own = products.filter((p) => String(p.companyName || p.brand).toUpperCase().includes(currentUser.company_name.toUpperCase()));
    return own.length ? own : products;
  }, [products, currentUser]);

  const activeQrProduct = useMemo(() => {
    if (b2bQrProdId === 'custom') return { id: 'custom', name: `${b2bBrand} — ${b2bName}`, spf: b2bSpf, batch: b2bBatch };
    return companyOwnProducts.find((p) => p.id === b2bQrProdId) || companyOwnProducts[0] || { id: 'custom', name: `${b2bBrand} — ${b2bName}`, spf: b2bSpf, batch: b2bBatch };
  }, [b2bQrProdId, companyOwnProducts, b2bBrand, b2bName, b2bSpf, b2bBatch]);

  function buildProductQrUrl(prodId, mode = 'card') {
    const base = window.location.href.split('?')[0].split('#')[0];
    const prod = products.find((p) => p.id === prodId);
    const verParam = prod?.qrVersion ? `&qr=${encodeURIComponent(prod.qrVersion)}` : '';
    return `${base}?product=${encodeURIComponent(prodId)}${mode === 'card' ? '&share=1' : ''}${verParam}`;
  }

  const b2bQrUrl = useMemo(
    () => buildProductQrUrl(activeQrProduct.id, b2bQrTarget),
    [activeQrProduct.id, activeQrProduct.qrVersion, b2bQrTarget, products]
  );

  function escXml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function buildCertifiedQrLabelSvg(prod, mode = 'card') {
    const p = prod || { id: 'custom', companyName: b2bBrand || 'Marca', name: b2bName || 'Producto solar', spf: b2bSpf || 'SPF 50+', batch: b2bBatch || 'Lote demo' };
    const targetUrl = buildProductQrUrl(p.id, mode);
    const rawQrSvg = await QRCode.toString(targetUrl, {
      type: 'svg',
      margin: 1,
      width: 240,
      color: { dark: '#2F4F4F', light: '#FFFFFF' }
    });
    const innerMatch = rawQrSvg.match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/i);
    const qrViewBox = innerMatch ? innerMatch[1] : '0 0 33 33';
    const qrInner = innerMatch ? innerMatch[2] : '';

    const companyLabel = String(p.companyName || (p.brand ? p.brand.split('·')[0].trim() : '') || 'MUTTULAB').toUpperCase().slice(0, 34);
    const rawProdName = String(p.name || 'Fotoprotector');
    const cleanProdName = rawProdName.includes('—') ? rawProdName.split('—').slice(1).join('—').trim() : rawProdName;
    const productLabel = cleanProdName.slice(0, 40);
    const metaLine = `${p.spf || 'SPF 50+'} · ${p.batch || `Ref. ${p.id}`}${p.qrVersion ? ` · ${p.qrVersion}` : ''}`.slice(0, 38);

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 416" width="320" height="416">
  <rect x="4" y="4" width="312" height="408" rx="20" fill="#FFFFFF" stroke="#2F4F4F" stroke-width="2.5"/>
  <path d="M4 24 C4 13 13 4 24 4 L296 4 C307 4 316 13 316 24 L316 58 L4 58 Z" fill="#2F4F4F"/>
  <circle cx="30" cy="31" r="10" fill="none" stroke="#E8EEE9" stroke-width="1.8"/>
  <path d="M25.5 31.2 L28.8 34.4 L35 27.8" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="48" y="28" fill="#FFFFFF" font-family="DM Sans, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.1">CERTIFICADO POR MUTTULAB</text>
  <text x="48" y="44" fill="#DCE6E1" font-family="DM Sans, Arial, sans-serif" font-size="9.2" font-weight="500" letter-spacing="0.6">GARANTÍA DE CALIDAD · VERISOL</text>
  <rect x="44" y="70" width="232" height="232" rx="12" fill="#FFFFFF" stroke="#E6E2D9" stroke-width="1.2"/>
  <svg x="54" y="80" width="212" height="212" viewBox="${qrViewBox}">${qrInner}</svg>
  <text x="160" y="324" text-anchor="middle" fill="#3D6B5E" font-family="DM Sans, Arial, sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.9">${escXml(companyLabel)}</text>
  <text x="160" y="344" text-anchor="middle" fill="#2F4F4F" font-family="DM Sans, Arial, sans-serif" font-size="12" font-weight="700">${escXml(productLabel)}</text>
  <text x="160" y="362" text-anchor="middle" fill="#6B7C7A" font-family="DM Sans, Arial, sans-serif" font-size="10" font-weight="500">${escXml(metaLine)}</text>
  <line x1="28" y1="376" x2="292" y2="376" stroke="#E6E2D9" stroke-width="1"/>
  <text x="160" y="395" text-anchor="middle" fill="#3D6B5E" font-family="DM Sans, Arial, sans-serif" font-size="9.2" font-weight="700" letter-spacing="0.5">ESCANEA PARA VER PASAPORTE SOLAR VERIFICADO</text>
</svg>`;
  }

  function slugifyFile(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async function downloadProductQrSvg(prodId, label, mode = 'card', setMsg = setQrMsg) {
    const prod = products.find((p) => p.id === prodId) || { id: prodId, companyName: b2bBrand || 'empresa', name: b2bName || label, spf: b2bSpf || 'SPF 50+', batch: b2bBatch || `Ref. ${prodId}` };
    const svg = await buildCertifiedQrLabelSvg(prod, mode);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const compSlug = slugifyFile(prod.companyName || (prod.brand ? prod.brand.split('·')[0] : 'empresa'));
    const rawProd = String(prod.name || label || prodId);
    const prodOnly = rawProd.includes('—') ? rawProd.split('—').slice(1).join('—') : rawProd;
    const prodSlug = slugifyFile(prodOnly);
    const fileName = `qr-muttulab-${compSlug}-${prodSlug}.svg`;
    const a = document.createElement('a'); a.href = url; a.download = fileName; a.click();
    URL.revokeObjectURL(url);
    setMsg(`Etiqueta QR descargada: ${fileName}`);
  }

  async function printCertifiedQrSheet(prod, mode = 'card', setMsg = setQrMsg) {
    const svg = await buildCertifiedQrLabelSvg(prod, mode);
    const win = window.open('', '_blank', 'width=900,height=720');
    if (!win) {
      setMsg('Permite las ventanas emergentes para abrir la hoja de impresión.');
      return;
    }
    const labelsHtml = Array.from({ length: 12 }, () => `<div class="sticker">${svg}</div>`).join('');
    win.document.write(`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Etiquetas QR Certificado por MuttuLab · ${escXml(prod.name)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'DM Sans', Arial, sans-serif; color: #2F4F4F; background: #FAF9F6; }
  .toolbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 18px; background: #FFFFFF; border-bottom: 1px solid #E6E2D9; }
  .toolbar h1 { margin: 0; font-size: 15px; }
  .toolbar p { margin: 2px 0 0; font-size: 12px; color: #6B7C7A; }
  .toolbar button { background: #2F4F4F; color: #FFF; border: 0; border-radius: 10px; padding: 9px 16px; font: 700 13px inherit; cursor: pointer; }
  .sheet { width: 190mm; margin: 10mm auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; }
  .sticker { border: 1px dashed #CFCAC0; padding: 2.5mm; border-radius: 4mm; background: #FFFFFF; display: flex; align-items: center; justify-content: center; page-break-inside: avoid; }
  .sticker svg { width: 100%; height: auto; display: block; }
  @media print {
    body { background: #FFFFFF; }
    .toolbar { display: none; }
    .sheet { margin: 0 auto; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <div>
      <h1>Hoja de etiquetas adhesivas · Certificado por MuttuLab</h1>
      <p>${escXml(prod.name)} · 12 etiquetas listas para imprimir en papel adhesivo A4 y pegar en envases.</p>
    </div>
    <button onclick="window.print()">Imprimir hoja A4</button>
  </div>
  <div class="sheet">${labelsHtml}</div>
  <script>window.addEventListener('load', () => setTimeout(() => window.print(), 250));</script>
</body>
</html>`);
    win.document.close();
    setMsg('Hoja A4 con 12 etiquetas certificadas abierta para imprimir.');
  }

  function startEditB2bProduct(prod) {
    setEditingProdId(prod.id);
    const cleanTitle = prod.name.includes('—') ? prod.name.split('—').slice(1).join('—').trim() : prod.name;
    setB2bName(cleanTitle);
    setB2bBrand(prod.companyName || currentUser?.company_name || b2bBrand);
    setB2bScenario(prod.scenario || 'Vida diaria');
    setB2bSpf(prod.spf || 'SPF 50+');
    setB2bBatch(String(prod.batch || 'ML-2026-08').replace(/^Lote\s+/i, '').trim());
    setB2bStatus(`Editando ficha: ${prod.name}`);
    setB2bQrProdId(prod.id);
  }

  function cancelEditB2bProduct() {
    setEditingProdId('');
    setB2bName('Fluido Diario SPF 50+');
    setB2bStatus('');
  }

  async function handleRegenerateQr(prod, setMsg = setQrMsg) {
    const res = await apiFetch(`/api/products/${encodeURIComponent(prod.id)}/regenerate-qr`, {
      method: 'POST',
      headers: apiHeaders
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || 'No se pudo regenerar el QR.');
      return;
    }
    if (data.products) {
      setProducts(data.products.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) })));
    }
    setMsg(`QR regenerado (${data.product?.qrVersion || 'nuevo código'}). Ya puedes imprimir o descargar la nueva etiqueta.`);
  }

  async function handleDeleteProduct(prod, setMsg = setQrMsg) {
    if (!window.confirm(`¿Eliminar definitivamente «${prod.name}»?`)) return;
    const res = await apiFetch(`/api/products/${encodeURIComponent(prod.id)}`, {
      method: 'DELETE',
      headers: apiHeaders
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || 'No se pudo eliminar el producto.');
      return;
    }
    if (data.products) {
      const norm = data.products.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) }));
      setProducts(norm);
      if (activeProdId === prod.id && norm[0]) setActiveProdId(norm[0].id);
      if (editingProdId === prod.id) setEditingProdId('');
      if (adminEditProd?.id === prod.id) setAdminEditProd(null);
    }
    setMsg(`Producto «${prod.name}» eliminado.`);
  }

  async function saveAdminEditProduct(e) {
    e.preventDefault();
    if (!adminEditProd) return;
    const res = await apiFetch('/api/products', {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({
        id: adminEditProd.id,
        name: adminEditProd.name,
        brand: adminEditProd.companyName,
        scenario: adminEditProd.scenario,
        spf: adminEditProd.spf,
        texture: adminEditProd.texture,
        batch: adminEditProd.batch,
        doesText: adminEditProd.doesText,
        doesNotText: adminEditProd.doesNotText
      })
    });
    const data = await res.json();
    if (!res.ok) {
      setAdminEditMsg(data.error || 'No se pudo guardar.');
      return;
    }
    if (data.products) {
      setProducts(data.products.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) })));
    }
    setAdminEditMsg('Ficha actualizada correctamente.');
    setAdminEditProd(null);
  }

  async function saveB2bProduct(e) {
    e.preventDefault();
    const filtersRaw = b2bFiltersSel.length ? b2bFiltersSel.join(', ') : 'Tinosorb S, Uvinul A Plus';
    const activesRaw = b2bActivesSel.length ? b2bActivesSel.join(', ') : 'Vitamina E';
    const doesText = b2bDoesSel.length ? b2bDoesSel.join('\n') : B2B_DOES_OPTIONS[0];
    const doesNotText = b2bDoesNotSel.length ? b2bDoesNotSel.join('\n') : B2B_DOESNOT_OPTIONS[0];
    const res = await apiFetch('/api/products', {
      method: 'POST',
      headers: apiHeaders,
      body: JSON.stringify({
        id: editingProdId || undefined,
        name: b2bName, brand: b2bBrand, skinProfile: b2bSkinProfile, scenario: b2bScenario, spf: b2bSpf,
        uvaCoverage: b2bUva, texture: b2bTexture, filtersRaw, actives: activesRaw,
        doesText, doesNotText, batch: b2bBatch, expiry: b2bExpiry,
        imageUrl: b2bImage, claimsText: b2bClaims, alertsCount: auditFindings.length
      })
    });
    const data = await res.json();
    if (data.products) {
      setProducts(data.products.map((p) => ({ ...p, imageUrl: normAssetUrl(p.imageUrl) })));
      if (data.product?.id) {
        setActiveProdId(data.product.id);
        setB2bQrProdId(data.product.id);
      }
      setEditingProdId('');
      setB2bStatus(editingProdId ? 'Cambios guardados en la ficha.' : 'Producto guardado.');
    }
  }

  function handleVerifySearch() {
    const q = mythQuery.trim().toLowerCase();
    if (!q) return;
    const hit = myths.find((m) => (m.label + m.verdict + m.evidence).toLowerCase().includes(q));
    if (hit) { setActiveMyth(hit); return; }
    setActiveMyth({
      id: 'custom', label: `«${mythQuery.trim()}»`, badge: 'Revisión orientativa',
      verdict: 'Conviene contrastar este titular antes de cambiar tus hábitos de fotoprotección.',
      evidence: 'La información fiable cita ensayos ISO 24444/24443, marco regulatorio europeo (CosIng / SCCS / AEMPS) y limitaciones del producto.',
      technique: 'Afirmación llamativa diseñada para captar atención rápida en redes.',
      incentive: 'Revisa si el autor monetiza clics o vende una alternativa sin ensayos.'
    });
  }

  function openShareModal(mythId) {
    if (mythId) setShareMythId(mythId);
    setShareFeedback('');
    setShareCardOpen(true);
  }

  async function handleDownloadSharePng() {
    if (!activeProd) return;
    const { url, myth } = buildSharePayload();
    const dataUrl = await generateShareCardPng(activeProd, myth, url);
    const a = document.createElement('a'); a.href = dataUrl; a.download = `verisol-${activeProd.id.toLowerCase()}.png`; a.click();
    setShareFeedback('Imagen PNG descargada con el título del bulo, enlace y redes.');
  }

  function buildSharePayload() {
    if (!activeProd) return { text: '', url: window.location.href };
    const myth = localizedMyths.find((m) => m.id === shareMythId) || localizedMyths[0];
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    const url = `${baseUrl}?product=${encodeURIComponent(activeProd.id)}`;
    const text = `${myth?.label || ''}\n${t.verdict}: ${myth?.verdict || ''}\n\n${activeProd.name} (${activeProd.spf}): ${url}\n${t.followUs} Instagram @muttulab · TikTok @muttulab · Facebook /muttulab`;
    return { text, url, myth };
  }

  async function handleNativeShareCard() {
    if (!activeProd) return;
    const { text, url, myth } = buildSharePayload();
    const dataUrl = await generateShareCardPng(activeProd, myth, url);
    try {
      const blob = await fetch(dataUrl).then((r) => r.blob());
      const file = new File([blob], `verisol-${activeProd.id.toLowerCase()}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title: myth?.label || `VeriSol · ${activeProd.name}`, text, files: [file] });
        setShareFeedback('Imagen compartida.');
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: myth?.label || `VeriSol · ${activeProd.name}`, text, url });
        setShareFeedback('Enlace y texto compartidos.');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    // Respaldo limpio en escritorio: copia el texto + descarga el PNG para adjuntarlo en cualquier red
    navigator.clipboard?.writeText(text);
    const a = document.createElement('a'); a.href = dataUrl; a.download = `verisol-${activeProd.id.toLowerCase()}.png`; a.click();
    setShareFeedback('Imagen PNG lista y texto con enlace copiado para pegar en tu red social.');
  }

  function cycleTheme() {
    setTheme((prev) => (prev === 'light' ? 'sun' : prev === 'sun' ? 'dark' : 'light'));
  }

  function handleCopyShareText() {
    if (!activeProd) return;
    const { text } = buildSharePayload();
    navigator.clipboard?.writeText(text);
    setShareFeedback('Texto con titular del bulo, enlace y redes copiado.');
  }

  const roleLabel = !currentUser
    ? 'Sin cuenta'
    : currentUser.role === 'admin'
      ? 'Admin VeriSol'
      : currentUser.role === 'manager'
        ? 'Gestor VeriSol'
        : currentUser.role === 'company'
          ? `Empresa · ${currentUser.company_name}`
          : 'Farmacia';

  return (
    <>
      <header class="app-header">
        <div class="container header-inner">
          <a href="#pasaporte" class="brand" onClick={(e) => { e.preventDefault(); setView('pasaporte'); }}>
            <svg class="brand-mark" viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="#2F4F4F" stroke-width="2" stroke-linecap="round">
              <circle cx="16" cy="16" r="6" />
              <path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" />
            </svg>
            <span class="brand-text">
              <strong>VeriSol</strong>
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav class="desktop-nav" role="tablist">
            <button type="button" class={`nav-btn ${view === 'pasaporte' ? 'active' : ''}`} onClick={() => setView('pasaporte')}>{t.nav1}</button>
            <button type="button" class={`nav-btn ${view === 'verificador' ? 'active' : ''}`} onClick={() => setView('verificador')}>{t.nav2}</button>
            <button type="button" class={`nav-btn ${view === 'reto' ? 'active' : ''}`} onClick={() => setView('reto')}>{t.navReto}</button>
            {currentUser?.role === 'company' && (
              <button type="button" class={`nav-btn ${view === 'b2b' ? 'active' : ''}`} onClick={() => setView('b2b')}>
                {t.nav3}
              </button>
            )}
            {isVeriSolStaff && (
              <button type="button" class={`nav-btn ${view === 'verisol' ? 'active' : ''}`} onClick={() => { refreshModeration(); setView('verisol'); }}>
                {t.nav4}
              </button>
            )}
          </nav>

          <div class="header-utils">
            <button type="button" class="qr-scan-btn" onClick={() => setQrScanOpen(true)} title={t.scanQr} aria-label={t.scanQr}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3" /><rect x="9" y="9" width="6" height="6" />
              </svg>
              <span>{t.scanQr}</span>
            </button>
            <button type="button" class="account-pill" onClick={() => { setAuthError(''); setAuthSuccess(''); setAuthOpen(true); }}>
              <span class={`role-dot role-${currentUser ? currentUser.role : 'consumer'}`} />
              <span>{currentUser ? currentUser.name : t.access}</span>
            </button>
          </div>
        </div>
      </header>

      <main class="container app-main">
        {/* VISTA 1: PRODUCTOS / PASAPORTE SOLAR */}
        {view === 'pasaporte' && activeProd && (
          <section class="app-view active">
            <div class="view-header">
              <h1>{t.v1Title}</h1>
              <p>{t.v1Sub}</p>
            </div>

            <div class="product-selector-bar">
              {products.map((p) => (
                <button key={p.id} type="button" class={`prod-select-card ${p.id === activeProd.id ? 'active' : ''}`} onClick={() => setActiveProdId(p.id)}>
                  <div class="prod-sel-left">
                    {p.imageUrl && <img src={p.imageUrl} alt={p.name} class="prod-sel-thumb" />}
                    <div>
                      <strong>{p.shortTitle || p.name}</strong>
                      <span>{p.avgRating ? `★ ${p.avgRating} (${p.reviewCount})` : p.scenario}</span>
                    </div>
                  </div>
                  <span class="tag tag-petrol">{p.spf}</span>
                </button>
              ))}
            </div>

            <article class="card">
              <div class="passport-top">
                <div class="passport-identity">
                  {activeProd.imageUrl ? (
                    <img src={activeProd.imageUrl} alt={activeProd.name} class="passport-photo" />
                  ) : (
                    <div class="passport-photo passport-photo-placeholder" aria-hidden="true">☀</div>
                  )}
                  <div>
                    <div class="meta-row">
                      <span class="tag tag-petrol">{activeProd.scenario}</span>
                      {activeProd.avgRating && (
                        <span class="tag tag-amber">★ {activeProd.avgRating} · {activeProd.reviewCount} reseña(s)</span>
                      )}
                    </div>
                    <h2>{activeProd.name}</h2>
                    <p class="muted">{activeProd.brand}</p>
                  </div>
                </div>
                <div class="passport-right-cluster">
                  <div class="passport-qr-chip">
                    <span class="cert-tag-pill">✓ {lang === 'ca' ? 'Certificat per MuttuLab' : 'Certificado por MuttuLab'}</span>
                    <div class="passport-qr-mini">
                      <QrSvg text={buildProductQrUrl(activeProd.id, 'passport')} />
                    </div>
                    <button
                      type="button"
                      class="passport-qr-dl"
                      onClick={() => downloadProductQrSvg(activeProd.id, activeProd.id, 'passport', () => {})}
                      title={t.downloadQr}
                    >
                      {t.downloadQr}
                    </button>
                  </div>
                  <div class="spf-medallion">
                    <span>{activeProd.spf}</span>
                    <small>{activeProd.uva}</small>
                  </div>
                </div>
              </div>

              <div class="subtabs">
                {[
                  ['resumen', t.tabSummary],
                  ['resenas', `${t.tabReviews} (${prodReviews.length})`],
                  ['filtros', t.tabFilters],
                  ['comparar', t.tabCompare]
                ].map(([tb, lbl]) => (
                  <button key={tb} type="button" class={`subtab ${ppTab === tb ? 'active' : ''}`} onClick={() => setPpTab(tb)}>{lbl}</button>
                ))}
              </div>

              {ppTab === 'resumen' && (
                <div>
                  <div class="pharmacy-bar" style={{ justifyContent: currentUser && ['pharmacist', 'admin', 'manager'].includes(currentUser.role) ? 'space-between' : 'flex-end' }}>
                    {currentUser && ['pharmacist', 'admin', 'manager'].includes(currentUser.role) && (
                      <label class="toggle-chip">
                        <input type="checkbox" checked={pharmMode} onChange={(e) => setPharmMode(e.target.checked)} />
                        <span>{t.pharmacyView}</span>
                      </label>
                    )}
                    <div class="action-row" style={{ marginTop: 0 }}>
                      {currentUser?.role !== 'company' && (
                        <button type="button" class="btn btn-outline btn-sm" onClick={() => { setPpTab('resenas'); setShowReviewForm(true); }}>
                          {t.rateOrReport}
                        </button>
                      )}
                      <button type="button" class="btn btn-primary btn-sm" onClick={() => openShareModal('callo')}>
                        {t.shareCard}
                      </button>
                    </div>
                  </div>

                  {pharmMode && (
                    <div class="pharmacy-panel">
                      <strong>{t.pharmacyCard}</strong>
                      <ul>{(activeProd.pharmacy || []).map((line, i) => <li key={i}>{line}</li>)}</ul>
                    </div>
                  )}

                  <div class="honesty-grid">
                    <div class="honesty-box honesty-does"><h3>{t.doesTitle}</h3><ul>{activeProd.does.map((d, i) => <li key={i}>{d}</li>)}</ul></div>
                    <div class="honesty-box honesty-doesnot"><h3>{t.doesNotTitle}</h3><ul>{activeProd.doesNot.map((d, i) => <li key={i}>{d}</li>)}</ul></div>
                  </div>

                  <div class="tests-grid">
                    {activeProd.tests.map((x, i) => (
                      <div key={i} class="test-tile"><span>{x.label}</span><strong>{x.value}</strong><small>{x.note}</small></div>
                    ))}
                  </div>

                  {activeProd.sensory && (
                    <div class="sensory-card">
                      <span class="scan-label">{t.sensoryTitle}</span>
                      <div class="sensory-grid">
                        {activeProd.sensory.map((s, i) => (
                          <div key={i} class="sensory-item">
                            <span>{s.label}<small>{s.text}</small></span>
                            <div class="sensory-track"><div class="sensory-fill" style={{ width: `${s.pct}%` }} /></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SUBTAB RESEÑAS Y REPORTES (CONSUMIDORES SIN CUENTA + FARMACÉUTICOS + RESPUESTA EMPRESA) */}
              {ppTab === 'resenas' && (
                <div>
                  <div class="section-toolbar">
                    <div>
                      <h3>{t.reviewsTitle} ({prodReviews.length})</h3>
                      <small class="muted">{t.reviewsImmutable}</small>
                    </div>
                    {currentUser?.role !== 'company' ? (
                      <button type="button" class="btn btn-primary btn-sm" onClick={() => setShowReviewForm((v) => !v)}>
                        {showReviewForm ? t.closeForm : t.addReview}
                      </button>
                    ) : (
                      <span class="tag tag-amber">{t.replyFromB2b}</span>
                    )}
                  </div>

                  {revFeedback && <p class="live-status" style={{ marginBottom: '12px' }}>{revFeedback}</p>}

                  {showReviewForm && currentUser?.role !== 'company' && (
                    <form class="collapsible-form" onSubmit={submitProductReview}>
                      <div class="rf-head">
                        <strong>Nueva valoración o reporte</strong>
                        <span class="tag tag-soft">
                          {currentUser ? `${currentUser.name} (${roleLabel})` : 'Consumidor · sin registro'}
                        </span>
                      </div>
                      {!currentUser && (
                        <div class="control-group">
                          <label class="field-label">Nombre o alias (opcional)</label>
                          <input type="text" value={revAlias} onInput={(e) => setRevAlias(e.target.value)} placeholder="Ej. Ana G. (o déjalo vacío para publicar como anónimo)" />
                        </div>
                      )}
                      <div class="form-row-3">
                        <div class="control-group">
                          <label class="field-label">Valoración</label>
                          <Stars value={revRating} interactive onChange={setRevRating} />
                        </div>
                        <div class="control-group">
                          <label class="field-label">Tipo de piel</label>
                          <select value={revSkin} onChange={(e) => setRevSkin(e.target.value)}>
                            <option>Normal</option>
                            <option>Mixta / grasa</option>
                            <option>Sensible / reactiva</option>
                            <option>Grasa / acneica</option>
                            <option>Seca / atópica</option>
                            <option>Infantil / pediátrica</option>
                          </select>
                        </div>
                        <div class="control-group">
                          <label class="field-label">Categoría</label>
                          <select value={revCat} onChange={(e) => setRevCat(e.target.value)}>
                            <option>Bulo en redes</option>
                            <option>Tolerancia / Ojos</option>
                            <option>Textura / Bolitas</option>
                            <option>Duda de uso</option>
                            <option>Eficacia / Reaplicación</option>
                          </select>
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Contexto de uso</label>
                        <select value={revContext} onChange={(e) => setRevContext(e.target.value)}>
                          <option>Vida diaria urbana</option>
                          <option>Playa / piscina</option>
                          <option>Deporte al aire libre</option>
                          <option>Trabajo en exterior</option>
                          <option>Montaña / nieve</option>
                        </select>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Selecciona lo que has observado (puedes marcar varias)</label>
                        <div class="check-grid-compact">
                          {USER_REVIEW_CHECKS.map((opt) => {
                            const isOn = revChecks.includes(opt);
                            return (
                              <label key={opt} class={`check-pill ${isOn ? 'checked' : ''}`}>
                                <input type="checkbox" checked={isOn} onChange={() => toggleItem(revChecks, setRevChecks, opt)} />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Detalle adicional (opcional si ya marcaste opciones arriba)</label>
                        <textarea rows="2" value={revText} onInput={(e) => setRevText(e.target.value)} placeholder="Añade cualquier detalle útil sobre tu experiencia o el bulo visto..." />
                      </div>
                      <div class="action-row" style={{ marginTop: 0 }}>
                        <button type="submit" class="btn btn-primary btn-sm">Publicar reseña</button>
                        <button type="button" class="btn btn-outline btn-sm" onClick={() => setShowReviewForm(false)}>Cancelar</button>
                      </div>
                    </form>
                  )}

                  <div class="filter-pills" style={{ marginBottom: '12px' }}>
                    {['all', 'Mixta / grasa', 'Sensible', 'Grasa / acneica', 'Normal'].map((sk) => (
                      <button key={sk} type="button" class={`filter-pill ${revSkinFilter === sk ? 'active' : ''}`} onClick={() => setRevSkinFilter(sk)}>
                        {sk === 'all' ? 'Todas las pieles' : `Piel ${sk.toLowerCase()}`}
                      </button>
                    ))}
                  </div>

                  <div class="reviews-thread">
                    {prodReviews.filter((r) => revSkinFilter === 'all' || r.skin_type.toLowerCase().includes(revSkinFilter.toLowerCase())).length === 0 ? (
                      <p class="muted">No hay reseñas para este filtro.</p>
                    ) : (
                      prodReviews
                        .filter((r) => revSkinFilter === 'all' || r.skin_type.toLowerCase().includes(revSkinFilter.toLowerCase()))
                        .map((r) => (
                        <div key={r.id} class="review-card">
                          <div class="rc-top">
                            <div>
                              <strong>{r.author_name}</strong>
                              <div class="muted" style={{ fontSize: '0.8rem', marginTop: '2px' }}>
                                {r.author_role === 'pharmacist' ? 'Farmacia verificada' : 'Consumidor'} · Piel {r.skin_type.toLowerCase()} · {r.category}
                              </div>
                            </div>
                            <Stars value={r.rating} />
                          </div>
                          <p class="rc-body">{r.comment}</p>
                          {r.company_reply && (
                            <div class="company-reply-box">
                              <span class="cr-kicker">Respuesta oficial de {activeProd.companyName || activeProd.brand.split('·')[0].trim()} · {r.replied_at}</span>
                              <p>{r.company_reply}</p>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {ppTab === 'filtros' && (
                <div class="stack-col">
                  <div class="filters-list" style={{ marginBottom: 0 }}>
                    {activeProd.filters.map((f, i) => (
                      <div key={i} class="filter-row"><strong>{f.name}</strong><span class="filter-type">{f.type}</span><p>{f.desc}</p></div>
                    ))}
                  </div>
                  <div class="translator-box">
                    <div class="translator-head">
                      <h3>{t.riskTitle}</h3>
                      <div class="segmented">
                        <button type="button" class={`seg-btn ${riskMode === 'peligro' ? 'active' : ''}`} onClick={() => setRiskMode('peligro')}>{t.riskIso}</button>
                        <button type="button" class={`seg-btn ${riskMode === 'riesgo' ? 'active' : ''}`} onClick={() => setRiskMode('riesgo')}>{t.riskEu}</button>
                      </div>
                    </div>
                    <p>{riskMode === 'peligro' ? t.riskIsoText : t.riskEuText}</p>
                  </div>
                  <div class="usage-grid">
                    {activeProd.usage.map((u, i) => <div key={i} class="usage-tile"><strong>{u.title}</strong><p>{u.text}</p></div>)}
                  </div>
                  <div class="transparency-table-wrap">
                    <table class="kv-table">
                      <tbody>{activeProd.transparency.map(([k, v], i) => <tr key={i}><th>{k}</th><td>{v}</td></tr>)}</tbody>
                    </table>
                  </div>
                </div>
              )}

              {ppTab === 'comparar' && (() => {
                const prodA = products.find((p) => p.id === cmpA) || products[0];
                const prodB = products.find((p) => p.id === cmpB) || products[1] || products[0];
                if (!prodA || !prodB) return null;
                return (
                  <div>
                    <div class="compare-selectors">
                      <div class="control-group" style={{ marginBottom: 0 }}>
                        <label class="field-label">Solar A</label>
                        <select value={prodA.id} onChange={(e) => setCmpA(e.target.value)}>
                          {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>)}
                        </select>
                      </div>
                      <div class="control-group" style={{ marginBottom: 0 }}>
                        <label class="field-label">Solar B</label>
                        <select value={prodB.id} onChange={(e) => setCmpB(e.target.value)}>
                          {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>)}
                        </select>
                      </div>
                    </div>
                    <div class="compare-grid">
                      {[prodA, prodB].map((p, idx) => (
                        <div key={`${p.id}-${idx}`} class="compare-col">
                          <div class="compare-head">
                            {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
                            <div>
                              <strong>{p.shortTitle || p.name}</strong>
                              <small>{p.scenario}</small>
                            </div>
                          </div>
                          <div class="compare-row"><span class="cr-lbl">Protección</span><p><strong>{p.spf}</strong> · {p.uva}</p></div>
                          <div class="compare-row"><span class="cr-lbl">Valoración</span><p>{p.avgRating ? `★ ${p.avgRating} / 5 (${p.reviewCount})` : 'Sin reseñas aún'}</p></div>
                          <div class="compare-row"><span class="cr-lbl">Textura</span><p>{p.texture}</p></div>
                          <div class="compare-row"><span class="cr-lbl">Qué sí hace</span><p>{p.does?.[0]}</p></div>
                          <div class="compare-row"><span class="cr-lbl">Qué no hace</span><p>{p.doesNot?.[0]}</p></div>
                          <button type="button" class="btn btn-outline btn-sm" onClick={() => { setActiveProdId(p.id); setPpTab('resumen'); }}>
                            Ver ficha
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </article>
          </section>
        )}

        {/* VISTA 2: MITOS (2 SUBPESTAÑAS LIMPIAS: VERIFICADOR | OBSERVATORIO) */}
        {view === 'verificador' && activeMythLoc && (
          <section class="app-view active">
            <div class="view-header">
              <h1>{t.v2Title}</h1>
              <p>{t.v2Sub}</p>
            </div>

            <div class="subtabs" style={{ marginBottom: '20px' }}>
              <button type="button" class={`subtab ${mythSubTab === 'verificador' ? 'active' : ''}`} onClick={() => setMythSubTab('verificador')}>
                {t.tabVerifier}
              </button>
              <button type="button" class={`subtab ${mythSubTab === 'observatorio' ? 'active' : ''}`} onClick={() => setMythSubTab('observatorio')}>
                {t.tabObservatory} ({globalReports.length})
              </button>
            </div>

            {mythSubTab === 'verificador' && (
              <div class="myth-split">
                <div class="card">
                  <div class="input-action-row" style={{ marginBottom: '12px' }}>
                    <input type="search" value={mythQuery} onInput={(e) => setMythQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleVerifySearch()} placeholder={t.searchMythPh} />
                    <button type="button" class="btn btn-primary btn-sm" onClick={handleVerifySearch}>{t.searchBtn}</button>
                  </div>
                  <div class="segmented" style={{ marginBottom: '12px', width: '100%' }}>
                    <button type="button" class={`seg-btn ${mythCat === 'all' ? 'active' : ''}`} onClick={() => setMythCat('all')}>{t.all}</button>
                    <button type="button" class={`seg-btn ${mythCat === 'redes' ? 'active' : ''}`} onClick={() => setMythCat('redes')}>{t.redes}</button>
                    <button type="button" class={`seg-btn ${mythCat === 'compras' ? 'active' : ''}`} onClick={() => setMythCat('compras')}>{t.resenas}</button>
                  </div>
                  <div class="myth-list">
                    {localizedMyths.filter((m) => mythCat === 'all' || (m.category || 'redes') === mythCat).map((m) => (
                      <button key={m.id} type="button" class={`myth-list-item ${activeMythLoc.id === m.id ? 'active' : ''}`} onClick={() => { setActiveMyth(m); setWaMsg(''); }}>
                        {mythCat === 'all' && <small>{m.badge}</small>}
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <article class="card">
                  <div class="vo-head">
                    <span class="tag tag-amber">{activeMythLoc.badge}</span>
                    <h2>{activeMythLoc.label}</h2>
                  </div>
                  <div class="four-cards">
                    <div class="scan-card scan-verdict"><span class="scan-label">{t.verdict}</span><p>{activeMythLoc.verdict}</p></div>
                    <div class="scan-card scan-evidence"><span class="scan-label">{t.evidence}</span><p>{activeMythLoc.evidence}</p></div>
                    <div class="scan-card scan-caution"><span class="scan-label">{t.whyMisleads}</span><p>{activeMythLoc.technique}</p></div>
                    <div class="scan-card scan-caution"><span class="scan-label">{t.interestBehind}</span><p>{activeMythLoc.incentive}</p></div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="btn btn-primary btn-sm" onClick={() => openShareModal(activeMythLoc.id)}>{t.shareCard}</button>
                    <button type="button" class="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(`${activeMythLoc.label}\n${t.verdict}: ${activeMythLoc.verdict}`); setWaMsg(t.textCopied); }}>{t.copyText}</button>
                    {waMsg && <span class="live-status" style={{ margin: 0 }}>{waMsg}</span>}
                  </div>
                </article>
              </div>
            )}

            {mythSubTab === 'observatorio' && (
              <article class="card">
                <div class="section-toolbar">
                  <div>
                    <h2>{t.obsTitle}</h2>
                    <small class="muted">{t.obsSub}</small>
                  </div>
                  <div class="filter-pills">
                    {['all', 'Bulo en redes', 'Tolerancia / Ojos', 'Textura / Bolitas', 'Duda de uso'].map((cat) => (
                      <button key={cat} type="button" class={`filter-pill ${obsFilter === cat ? 'active' : ''}`} onClick={() => setObsFilter(cat)}>
                        {cat === 'all' ? `${t.all} (${globalReports.length})` : cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div class="transparency-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>{t.colCat}</th>
                        <th>{t.colProfile}</th>
                        <th>{t.colSkin}</th>
                        <th>{t.colRating}</th>
                        <th>{t.colReport}</th>
                        <th>{t.colStatus}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {globalReports
                        .filter((r) => obsFilter === 'all' || r.category === obsFilter)
                        .map((r) => (
                          <tr key={r.id}>
                            <td class="col-nowrap" data-label={t.colCat}><span class="tag tag-amber">{r.category}</span></td>
                            <td class="col-nowrap" data-label={t.colProfile}>{r.author_role === 'pharmacist' ? t.pharmacyShort : t.consumerRole}</td>
                            <td class="col-nowrap" data-label={t.colSkin}>{r.skin_type}</td>
                            <td class="col-nowrap" data-label={t.colRating}><Stars value={r.rating} /></td>
                            <td class="col-text" data-label={t.colReport}>{r.comment}</td>
                            <td class="col-nowrap" data-label={t.colStatus}><span class={`tag ${r.has_reply ? 'tag-petrol' : 'tag-soft'}`}>{r.has_reply ? t.replied : t.pending}</span></td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </article>
            )}
          </section>
        )}

        {/* VISTA 2B: GUÍA SOLAR Y COMPARADOR (CONSUMIDOR) */}
        {view === 'guia' && (() => {
          const activeScen = SCENARIO_GUIDES.find((s) => s.id === guideScenId) || SCENARIO_GUIDES[0];
          const prodA = products.find((p) => p.id === cmpA) || products[0];
          const prodB = products.find((p) => p.id === cmpB) || products[1] || products[0];
          const uvAdvice = guideUv === 'extremo'
            ? 'Índice UV muy alto / extremo (8–11+): prioriza SPF 50+, sombra entre 12:00 y 16:00 y acorta la reaplicación.'
            : guideUv === 'alto'
              ? 'Índice UV alto (6–7): recomendable SPF 50+ y reaplicación rigurosa.'
              : guideUv === 'moderado'
                ? 'Índice UV moderado (3–5): SPF 30–50+ según fototipo y tiempo de exposición.'
                : 'Índice UV bajo (1–2): protección recomendable en exposiciones largas, altitud o piel muy sensible.';
          const photoAdvice = guidePhoto === 'I-II'
            ? 'Fototipo I–II (piel muy clara / clara): se quema con facilidad; prioriza SPF 50+ y refuerza con sombra y gorra.'
            : guidePhoto === 'III-IV'
              ? 'Fototipo III–IV (intermedia): aunque se broncee, el daño UVA es acumulativo; mantén SPF 30–50+.'
              : 'Fototipo V–VI (morena / oscura): menos quemadura inmediata, pero igual riesgo de manchas y daño UVA; prioriza texturas sin rastro blanco.';
          return (
          <section class="app-view active">
            <div class="view-header">
              <h1>{t.vGuideTitle}</h1>
              <p>{t.vGuideSub}</p>
            </div>

            <div class="subtabs" style={{ marginBottom: '20px' }}>
              <button type="button" class={`subtab ${guideTab === 'dosis' ? 'active' : ''}`} onClick={() => setGuideTab('dosis')}>
                Dosis y escenario
              </button>
              <button type="button" class={`subtab ${guideTab === 'comparar' ? 'active' : ''}`} onClick={() => setGuideTab('comparar')}>
                Comparar 2 solares
              </button>
            </div>

            {guideTab === 'dosis' && (
              <div class="card">
                <div class="control-group">
                  <label class="field-label">1. ¿Dónde vas a estar?</label>
                  <div class="filter-pills">
                    {SCENARIO_GUIDES.map((sc) => (
                      <button key={sc.id} type="button" class={`filter-pill ${guideScenId === sc.id ? 'active' : ''}`} onClick={() => { setGuideScenId(sc.id); setGuideTimerMin(sc.defaultTimerMin); }}>
                        {sc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div class="form-row-2">
                  <div class="control-group">
                    <label class="field-label">2. Fototipo aproximado</label>
                    <select value={guidePhoto} onChange={(e) => setGuidePhoto(e.target.value)}>
                      <option value="I-II">Fototipo I–II (muy clara / clara)</option>
                      <option value="III-IV">Fototipo III–IV (intermedia)</option>
                      <option value="V-VI">Fototipo V–VI (morena / oscura)</option>
                    </select>
                  </div>
                  <div class="control-group">
                    <label class="field-label">3. Índice UV estimado</label>
                    <select value={guideUv} onChange={(e) => setGuideUv(e.target.value)}>
                      <option value="bajo">Bajo (1–2)</option>
                      <option value="moderado">Moderado (3–5)</option>
                      <option value="alto">Alto (6–7)</option>
                      <option value="extremo">Muy alto / Extremo (8–11+)</option>
                    </select>
                  </div>
                </div>

                <div class="four-cards">
                  <div class="scan-card scan-verdict"><span class="scan-label">Cantidad orientativa</span><p>{activeScen.dose}</p></div>
                  <div class="scan-card"><span class="scan-label">Reaplicación</span><p>{activeScen.reapply}</p></div>
                  <div class="scan-card"><span class="scan-label">Barrera habitual</span><p>{activeScen.barrier}</p></div>
                  <div class="scan-card"><span class="scan-label">Consejo práctico</span><p>{activeScen.tip}</p></div>
                </div>

                <p class="footnote" style={{ marginTop: '12px' }}>{uvAdvice} {photoAdvice}</p>

                <div class="control-group" style={{ marginTop: '14px', marginBottom: '10px' }}>
                  <label class="field-label">Tiempo de recordatorio preferido (minutos)</label>
                  <div class="filter-pills" style={{ alignItems: 'center' }}>
                    {[30, 45, 60, 80, 90, 120].map((m) => (
                      <button key={m} type="button" class={`filter-pill ${Number(guideTimerMin) === m ? 'active' : ''}`} onClick={() => setGuideTimerMin(m)}>
                        {m} min
                      </button>
                    ))}
                    <input
                      type="number"
                      min="1"
                      max="360"
                      value={guideTimerMin}
                      onInput={(e) => setGuideTimerMin(e.target.value)}
                      style={{ width: '92px', padding: '6px 10px', fontSize: '0.84rem' }}
                      aria-label="Minutos personalizados"
                    />
                  </div>
                </div>

                <div class="timer-box">
                  <div>
                    <span class="scan-label" style={{ marginBottom: '2px' }}>Recordatorio de reaplicación</span>
                    <div class="timer-readout">
                      {timerRunning ? formatTimer(timerSec) : `${Math.max(1, Number(guideTimerMin) || activeScen.defaultTimerMin)} min`}
                    </div>
                    {timerAlert && <small style={{ color: '#9A3412', fontWeight: 700 }}>{timerAlert}</small>}
                  </div>
                  <div class="action-row" style={{ marginTop: 0 }}>
                    {!timerRunning ? (
                      <button type="button" class="btn btn-primary btn-sm" onClick={() => startReapplyTimer(Math.max(1, Math.min(360, Number(guideTimerMin) || activeScen.defaultTimerMin)))}>
                        Avisarme en {Math.max(1, Number(guideTimerMin) || activeScen.defaultTimerMin)} min
                      </button>
                    ) : (
                      <button type="button" class="btn btn-danger-outline btn-sm" onClick={() => { setTimerRunning(false); setTimerSec(0); }}>
                        Detener aviso
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {guideTab === 'comparar' && prodA && prodB && (
              <div class="card">
                <div class="compare-selectors">
                  <div class="control-group" style={{ marginBottom: 0 }}>
                    <label class="field-label">Solar A</label>
                    <select value={prodA.id} onChange={(e) => setCmpA(e.target.value)}>
                      {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>)}
                    </select>
                  </div>
                  <div class="control-group" style={{ marginBottom: 0 }}>
                    <label class="field-label">Solar B</label>
                    <select value={prodB.id} onChange={(e) => setCmpB(e.target.value)}>
                      {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>)}
                    </select>
                  </div>
                </div>

                <div class="compare-grid">
                  {[prodA, prodB].map((p, idx) => (
                    <div key={`${p.id}-${idx}`} class="compare-col">
                      <div class="compare-head">
                        {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
                        <div>
                          <strong>{p.shortTitle || p.name}</strong>
                          <small>{p.scenario}</small>
                        </div>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Protección</span>
                        <p><strong>{p.spf}</strong> · {p.uva}</p>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Valoración VeriSol</span>
                        <p>{p.avgRating ? `★ ${p.avgRating} / 5 (${p.reviewCount} reseñas)` : 'Sin reseñas aún'}</p>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Textura</span>
                        <p>{p.texture}</p>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Qué sí hace</span>
                        <p>{p.does?.[0]}</p>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Qué no hace</span>
                        <p>{p.doesNot?.[0]}</p>
                      </div>
                      <div class="compare-row">
                        <span class="cr-lbl">Filtros UV clave</span>
                        <p>{(p.filters || []).map((f) => f.name.split('(')[0].trim()).join(' · ')}</p>
                      </div>
                      <button
                        type="button"
                        class="btn btn-outline btn-sm"
                        onClick={() => { setActiveProdId(p.id); setPpTab('resumen'); setView('pasaporte'); }}
                      >
                        Ver ficha completa
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
          );
        })()}

        {/* VISTA 2C: SUN CHALLENGE · RETO 21 DÍAS */}
        {view === 'reto' && <SunChallengeView currentUser={currentUser} socialOrigin={socialOrigin} lang={lang} />}

        {/* VISTA 3: PANEL PRIVADO DE EMPRESA (SOLO SU PROPIA EMPRESA) */}
        {view === 'b2b' && currentUser?.role === 'company' && (() => {
          const pendingCount = companyReports.filter((r) => !r.company_reply).length;
          const repliedCount = companyReports.length - pendingCount;
          const avgScore = companyReports.length
            ? (companyReports.reduce((s, r) => s + r.rating, 0) / companyReports.length).toFixed(1)
            : '—';
          const filteredCompanyReports = companyReports.filter((r) =>
            b2bStatusFilter === 'all' ? true : b2bStatusFilter === 'pending' ? !r.company_reply : Boolean(r.company_reply)
          );
          return (
          <section class="app-view active">
            <div class="view-header">
              <h1>{t.v3Title} · {currentUser.company_name}</h1>
              <p>{t.v3Sub}</p>
            </div>

            <div class="kpi-strip">
              <div class="kpi-card"><span>Total reportes</span><strong>{companyReports.length}</strong></div>
              <div class="kpi-card"><span>Pendientes</span><strong>{pendingCount}</strong></div>
              <div class="kpi-card"><span>Respondidos</span><strong>{repliedCount}</strong></div>
              <div class="kpi-card"><span>Valoración media</span><strong>{avgScore === '—' ? '—' : `★ ${avgScore}`}</strong></div>
            </div>

            <div class="subtabs" style={{ marginBottom: '20px' }}>
              <button type="button" class={`subtab ${b2bSubTab === 'product' ? 'active' : ''}`} onClick={() => setB2bSubTab('product')}>
                Fichas y códigos QR
              </button>
              <button type="button" class={`subtab ${b2bSubTab === 'reports' ? 'active' : ''}`} onClick={() => setB2bSubTab('reports')}>
                Bandeja privada ({companyReports.length})
              </button>
            </div>

            {b2bSubTab === 'reports' && (
              <div class="card">
                <div class="section-toolbar">
                  <div>
                    <h2>Reportes exclusivos de {currentUser.company_name}</h2>
                    <small class="muted">Las reseñas no se pueden editar ni borrar; tu respuesta aparece debajo del comentario.</small>
                  </div>
                  <div class="filter-pills">
                    <button type="button" class={`filter-pill ${b2bStatusFilter === 'all' ? 'active' : ''}`} onClick={() => setB2bStatusFilter('all')}>Todos ({companyReports.length})</button>
                    <button type="button" class={`filter-pill ${b2bStatusFilter === 'pending' ? 'active' : ''}`} onClick={() => setB2bStatusFilter('pending')}>Pendientes ({pendingCount})</button>
                    <button type="button" class={`filter-pill ${b2bStatusFilter === 'replied' ? 'active' : ''}`} onClick={() => setB2bStatusFilter('replied')}>Respondidos ({repliedCount})</button>
                  </div>
                </div>
                {replyMsg && <p class="live-status" style={{ marginBottom: '12px' }}>{replyMsg}</p>}
                {filteredCompanyReports.length === 0 ? (
                  <p class="muted">No hay reportes en este filtro.</p>
                ) : (
                  <div class="private-reports-list">
                    {filteredCompanyReports.map((r) => {
                      const draft = replyDrafts[r.id] ?? r.company_reply ?? '';
                      const draftAlerts = CLAIM_RULES.filter((rule) => rule.regex.test(draft));
                      return (
                        <div key={r.id} class="private-report-item">
                          <div class="rc-top">
                            <div class="rc-author">
                              <strong>{r.product_name}</strong>
                              <span class="tag tag-amber">{r.category}</span>
                              <span class={`tag ${r.author_role === 'pharmacist' ? 'tag-petrol' : 'tag-soft'}`}>
                                {r.author_name} ({r.author_role === 'pharmacist' ? 'Farmacia' : 'Consumidor'})
                              </span>
                              <span class="muted">Piel: {r.skin_type}</span>
                            </div>
                            <Stars value={r.rating} />
                          </div>
                          <p class="rc-body">«{r.comment}»</p>

                          <div class="reply-composer">
                            <div class="reply-template-row">
                              <label class="field-label" style={{ marginBottom: 0 }}>Respuesta oficial de {currentUser.company_name}</label>
                              <select
                                value=""
                                onChange={(e) => {
                                  if (e.target.value) setReplyDrafts((prev) => ({ ...prev, [r.id]: e.target.value }));
                                }}
                              >
                                <option value="">Insertar plantilla conforme a Reg. 655/2013...</option>
                                {B2B_REPLY_TEMPLATES.map((tpl) => (
                                  <option key={tpl.label} value={tpl.text}>{tpl.label}</option>
                                ))}
                              </select>
                            </div>
                            <textarea
                              rows="2"
                              value={draft}
                              onInput={(e) => setReplyDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))}
                              placeholder="Elige una plantilla o redacta tu respuesta con lenguaje llano..."
                            />
                            {draftAlerts.length > 0 && (
                              <div class="auditor-box auditor-warn" style={{ marginTop: '8px' }}>
                                <strong>Revisa antes de publicar:</strong> {draftAlerts.map((a) => a.issue).join(', ')}
                              </div>
                            )}
                            <div class="action-row" style={{ marginTop: '8px' }}>
                              <button type="button" class="btn btn-primary btn-sm" onClick={() => submitCompanyReply(r.id)}>
                                {r.company_reply ? 'Actualizar respuesta' : 'Publicar respuesta'}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {b2bSubTab === 'product' && (
              <>
                <div class="card" style={{ marginBottom: '16px' }}>
                  <div class="section-toolbar">
                    <div>
                      <span class="fieldset-title" style={{ marginBottom: 0 }}>Productos de {currentUser.company_name} ({companyOwnProducts.length})</span>
                      <small class="muted">Edita datos, elimina fichas o regenera el código QR cuando necesites actualizar el envase.</small>
                    </div>
                    {editingProdId && (
                      <button type="button" class="btn btn-outline btn-sm" onClick={cancelEditB2bProduct}>+ Crear producto nuevo</button>
                    )}
                  </div>
                  <div class="manage-prod-list">
                    {companyOwnProducts.map((p) => (
                      <div key={p.id} class={`manage-prod-row ${editingProdId === p.id ? 'is-editing' : ''}`}>
                        <div>
                          <strong>{p.name}</strong>
                          <small class="muted"> {p.spf} · {p.batch || p.id} {p.qrVersion ? `· QR ${p.qrVersion}` : ''}</small>
                        </div>
                        <div class="action-row">
                          <button type="button" class="btn btn-secondary btn-sm" onClick={() => startEditB2bProduct(p)}>Editar</button>
                          <button type="button" class="btn btn-outline btn-sm" onClick={() => handleRegenerateQr(p, setQrMsg)}>Regenerar QR</button>
                          <button type="button" class="btn btn-outline btn-sm" onClick={() => handleDeleteProduct(p, setQrMsg)}>Eliminar</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              <div class="two-col">
                <div class="card">
                  <form onSubmit={saveB2bProduct}>
                    <div class="form-fieldset">
                      <span class="fieldset-title">{editingProdId ? `Editando ficha (${editingProdId})` : '1. Nuevo producto'}</span>
                      <div class="form-row-2">
                        <div class="control-group">
                          <label class="field-label">Marca (sesión activa)</label>
                          <input type="text" value={b2bBrand} disabled />
                        </div>
                        <div class="control-group">
                          <label class="field-label">Nombre del producto</label>
                          <input type="text" value={b2bName} onInput={(e) => setB2bName(e.target.value)} required />
                        </div>
                      </div>
                      <div class="form-row-2">
                        <div class="control-group">
                          <label class="field-label">Perfil de piel</label>
                          <select value={b2bSkinProfile} onChange={(e) => setB2bSkinProfile(e.target.value)}>
                            {B2B_SKIN_PROFILES.map((opt) => <option key={opt}>{opt}</option>)}
                          </select>
                        </div>
                        <div class="control-group">
                          <label class="field-label">Escenario principal</label>
                          <select value={b2bScenario} onChange={(e) => setB2bScenario(e.target.value)}>
                            <option>Vida diaria</option><option>Playa / piscina</option><option>Trabajo en exterior</option><option>Deportes al aire libre</option><option>Actividades en la nieve</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div class="form-fieldset">
                      <span class="fieldset-title">2. Eficacia, filtros UV y límites honestos</span>
                      <div class="form-row-2">
                        <div class="control-group">
                          <label class="field-label">SPF</label>
                          <select value={b2bSpf} onChange={(e) => setB2bSpf(e.target.value)}><option>SPF 30</option><option>SPF 50</option><option>SPF 50+</option></select>
                        </div>
                        <div class="control-group">
                          <label class="field-label">Cobertura UVA / ensayos</label>
                          <select value={b2bUva} onChange={(e) => setB2bUva(e.target.value)}>
                            {B2B_UVA_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
                          </select>
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Textura y acabado</label>
                        <select value={b2bTexture} onChange={(e) => setB2bTexture(e.target.value)}>
                          {B2B_TEXTURE_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
                        </select>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Filtros UV autorizados UE (Anexo VI CosIng)</label>
                        <div class="check-grid-compact">
                          {B2B_EU_FILTERS.map((f) => {
                            const isOn = b2bFiltersSel.includes(f);
                            return (
                              <label key={f} class={`check-pill ${isOn ? 'checked' : ''}`}>
                                <input type="checkbox" checked={isOn} onChange={() => toggleItem(b2bFiltersSel, setB2bFiltersSel, f)} />
                                <span>{f}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Activos complementarios</label>
                        <div class="check-grid-compact">
                          {B2B_ACTIVES_OPTIONS.map((a) => {
                            const isOn = b2bActivesSel.includes(a);
                            return (
                              <label key={a} class={`check-pill ${isOn ? 'checked' : ''}`}>
                                <input type="checkbox" checked={isOn} onChange={() => toggleItem(b2bActivesSel, setB2bActivesSel, a)} />
                                <span>{a}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Qué sí hace este producto (marca las aplicables)</label>
                        <div class="check-grid">
                          {B2B_DOES_OPTIONS.map((d) => {
                            const isOn = b2bDoesSel.includes(d);
                            return (
                              <label key={d} class={`check-option ${isOn ? 'checked' : ''}`}>
                                <input type="checkbox" checked={isOn} onChange={() => toggleItem(b2bDoesSel, setB2bDoesSel, d)} />
                                <span>{d}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Qué no hace (transparencia obligatoria VeriSol)</label>
                        <div class="check-grid">
                          {B2B_DOESNOT_OPTIONS.map((dn) => {
                            const isOn = b2bDoesNotSel.includes(dn);
                            return (
                              <label key={dn} class={`check-option ${isOn ? 'checked' : ''}`}>
                                <input type="checkbox" checked={isOn} onChange={() => toggleItem(b2bDoesNotSel, setB2bDoesNotSel, dn)} />
                                <span>{dn}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div class="form-fieldset">
                      <span class="fieldset-title">3. Lote, foto y auditoría de alegaciones</span>
                      <div class="form-row-2">
                        <div class="control-group"><label class="field-label">Lote</label><input type="text" value={b2bBatch} onInput={(e) => setB2bBatch(e.target.value)} /></div>
                        <div class="control-group"><label class="field-label">Caducidad</label><input type="text" value={b2bExpiry} onInput={(e) => setB2bExpiry(e.target.value)} /></div>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Foto del envase</label>
                        <div class="photo-upload-row">
                          {b2bImage ? <img src={b2bImage} alt="Envase" class="upload-thumb" /> : <div class="upload-thumb upload-thumb-empty">Sin foto</div>}
                          <label class="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>Subir foto<input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} /></label>
                        </div>
                      </div>
                      <div class="control-group"><label class="field-label">Alegaciones comerciales</label><textarea rows="2" value={b2bClaims} onInput={(e) => setB2bClaims(e.target.value)} /></div>
                      <div class={`auditor-box ${auditFindings.length ? 'auditor-warn' : 'auditor-ok'}`}>
                        {auditFindings.length === 0 ? <strong>Textos conformes al Reglamento (UE) 655/2013.</strong> : <><strong>{auditFindings.length} expresión(es) a revisar</strong><ul>{auditFindings.map((f, i) => <li key={i}><strong>{f.issue}:</strong> {f.fix}</li>)}</ul></>}
                      </div>
                      <div class="action-row">
                        <button type="submit" class="btn btn-primary">{editingProdId ? 'Guardar cambios' : 'Guardar producto'}</button>
                        {editingProdId && <button type="button" class="btn btn-outline" onClick={cancelEditB2bProduct}>Cancelar</button>}
                      </div>
                      {b2bStatus && <p class="live-status">{b2bStatus}</p>}
                    </div>
                  </form>
                </div>

                <div class="stack-col">
                  <div class="card">
                    <span class="fieldset-title">Generador de QR para envases</span>
                    <div class="form-row-2" style={{ marginBottom: '12px' }}>
                      <div class="control-group" style={{ marginBottom: 0 }}>
                        <label class="field-label">Producto del cliente</label>
                        <select value={activeQrProduct.id} onChange={(e) => setB2bQrProdId(e.target.value)}>
                          {companyOwnProducts.map((p) => (
                            <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>
                          ))}
                          <option value="custom">Nuevo producto ({b2bName})</option>
                        </select>
                      </div>
                      <div class="control-group" style={{ marginBottom: 0 }}>
                        <label class="field-label">Al escanear abre</label>
                        <select value={b2bQrTarget} onChange={(e) => setB2bQrTarget(e.target.value)}>
                          <option value="card">Tarjeta del producto + enlace</option>
                          <option value="passport">Ficha completa del producto</option>
                        </select>
                      </div>
                    </div>
                    <div class="qr-label-preview">
                      <div class="cert-qr-sticker">
                        <div class="cert-qr-head">
                          <span class="cert-qr-check" aria-hidden="true">✓</span>
                          <div>
                            <strong>CERTIFICADO POR MUTTULAB</strong>
                            <small>GARANTÍA DE CALIDAD · VERISOL</small>
                          </div>
                        </div>
                        <div class="cert-qr-body">
                          <QrSvg text={b2bQrUrl} />
                        </div>
                        <div class="cert-qr-foot">
                          <strong>{activeQrProduct.shortTitle || activeQrProduct.name}</strong>
                          <span>{activeQrProduct.spf} · {activeQrProduct.batch || `Ref. ${activeQrProduct.id}`}</span>
                        </div>
                      </div>
                      <div class="qr-info">
                        <h3>{activeQrProduct.name}</h3>
                        <p class="muted">Etiqueta adhesiva oficial con sello <strong>Certificado por MuttuLab</strong> lista para imprimir y pegar en el envase como garantía de transparencia.</p>
                        <small class="muted" style={{ display: 'block', wordBreak: 'break-all' }}>{b2bQrUrl}</small>
                        <div class="action-row" style={{ marginTop: '12px' }}>
                          <button type="button" class="btn btn-primary btn-sm" onClick={() => printCertifiedQrSheet(activeQrProduct, b2bQrTarget, setQrMsg)}>
                            Imprimir etiquetas (envases)
                          </button>
                          <button type="button" class="btn btn-secondary btn-sm" onClick={() => downloadProductQrSvg(activeQrProduct.id, activeQrProduct.id, b2bQrTarget, setQrMsg)}>
                            Descargar etiqueta (SVG)
                          </button>
                          {activeQrProduct.id !== 'custom' && (
                            <button type="button" class="btn btn-outline btn-sm" onClick={() => handleRegenerateQr(activeQrProduct, setQrMsg)}>
                              Regenerar QR
                            </button>
                          )}
                          <button type="button" class="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(b2bQrUrl); setQrMsg('Enlace del QR copiado.'); }}>
                            Copiar enlace
                          </button>
                        </div>
                        {qrMsg && <p class="live-status">{qrMsg}</p>}
                      </div>
                    </div>
                  </div>
                  <div class="card">
                    <div class="script-head">
                      <div class="segmented">
                        <button type="button" class={`seg-btn ${b2bResTab === 'script' ? 'active' : ''}`} onClick={() => setB2bResTab('script')}>Guion</button>
                        <button type="button" class={`seg-btn ${b2bResTab === 'brief' ? 'active' : ''}`} onClick={() => setB2bResTab('brief')}>Guía creadores</button>
                      </div>
                      <button type="button" class="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(socialOutput); setCopyMsg('Copiado.'); }}>Copiar</button>
                    </div>
                    <div class="script-preview">{socialOutput}</div>
                    {copyMsg && <p class="live-status">{copyMsg}</p>}
                  </div>
                </div>
              </div>
              </>
            )}
          </section>
          );
        })()}

        {/* VISTA 4: PANEL VERISOL (SOLO ADMIN Y GESTORES) */}
        {view === 'verisol' && isVeriSolStaff && (() => {
          const modPending = modReports.filter((r) => !r.company_reply).length;
          const activeAccountsCount = vsUsers.filter((u) => u.active).length;
          const filteredModReports = modReports.filter((r) =>
            modStatusFilter === 'all' ? true : modStatusFilter === 'pending' ? !r.company_reply : Boolean(r.company_reply)
          );
          return (
          <section class="app-view active">
            <div class="view-header">
              <h1>{t.v4Title} · {currentUser.role === 'admin' ? 'Admin' : 'Gestor'}</h1>
              <p>{t.v4Sub}</p>
            </div>

            <div class="kpi-strip">
              <div class="kpi-card"><span>Reseñas totales</span><strong>{modReports.length}</strong></div>
              <div class="kpi-card"><span>Sin respuesta</span><strong>{modPending}</strong></div>
              <div class="kpi-card"><span>Mitos oficiales</span><strong>{myths.length}</strong></div>
              {currentUser.role === 'admin' && (
                <div class="kpi-card"><span>Cuentas activas</span><strong>{activeAccountsCount} / {vsUsers.length}</strong></div>
              )}
            </div>

            <div class="subtabs" style={{ marginBottom: '20px' }}>
              <button type="button" class={`subtab ${vsTab === 'moderation' ? 'active' : ''}`} onClick={() => setVsTab('moderation')}>
                Moderación ({modReports.length})
              </button>
              <button type="button" class={`subtab ${vsTab === 'myths' ? 'active' : ''}`} onClick={() => setVsTab('myths')}>
                Publicar mito oficial
              </button>
              <button type="button" class={`subtab ${vsTab === 'qrs' ? 'active' : ''}`} onClick={() => setVsTab('qrs')}>
                Códigos QR clientes
              </button>
              {currentUser.role === 'admin' && (
                <button type="button" class={`subtab ${vsTab === 'users' ? 'active' : ''}`} onClick={() => setVsTab('users')}>
                  Cuentas ({vsUsers.length})
                </button>
              )}
            </div>

            {vsTab === 'moderation' && (
              <div class="card">
                <div class="section-toolbar">
                  <div>
                    <h2>Moderación de reseñas</h2>
                    <small class="muted">Solo Admin y Gestores de VeriSol pueden retirar contenido abusivo o spam.</small>
                  </div>
                  <div class="filter-pills">
                    <button type="button" class={`filter-pill ${modStatusFilter === 'all' ? 'active' : ''}`} onClick={() => setModStatusFilter('all')}>Todas ({modReports.length})</button>
                    <button type="button" class={`filter-pill ${modStatusFilter === 'pending' ? 'active' : ''}`} onClick={() => setModStatusFilter('pending')}>Sin respuesta ({modPending})</button>
                    <button type="button" class={`filter-pill ${modStatusFilter === 'replied' ? 'active' : ''}`} onClick={() => setModStatusFilter('replied')}>Respondidas ({modReports.length - modPending})</button>
                  </div>
                </div>
                {modFeedback && <p class="live-status" style={{ marginBottom: '12px' }}>{modFeedback}</p>}
                <div class="private-reports-list">
                  {filteredModReports.map((r) => (
                    <div key={r.id} class="private-report-item">
                      <div class="rc-top">
                        <div class="rc-author">
                          <strong>{r.company_name} · {r.product_name}</strong>
                          <span class="tag tag-amber">{r.category}</span>
                          <span class={`tag ${r.author_role === 'pharmacist' ? 'tag-petrol' : 'tag-soft'}`}>
                            {r.author_name} ({r.author_role === 'pharmacist' ? 'Farmacia' : 'Consumidor'})
                          </span>
                          <span class="muted">Piel: {r.skin_type}</span>
                        </div>
                        <div class="action-row" style={{ marginTop: 0, alignItems: 'center' }}>
                          <Stars value={r.rating} />
                          <button type="button" class="btn btn-danger-outline btn-sm" onClick={() => deleteModerationReview(r.id)}>
                            Eliminar
                          </button>
                        </div>
                      </div>
                      <p class="rc-body">«{r.comment}»</p>
                      {r.company_reply && (
                        <div class="company-reply-box">
                          <span class="cr-kicker">Respuesta oficial de {r.company_name} · {r.replied_at}</span>
                          <p>{r.company_reply}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {vsTab === 'myths' && (
              <div class="card">
                <h2 class="card-title">Añadir nuevo mito oficial</h2>
                <form onSubmit={submitOfficialMyth}>
                  <div class="form-row-2">
                    <div class="control-group">
                      <label class="field-label">Categoría</label>
                      <select value={newMythCat} onChange={(e) => setNewMythCat(e.target.value)}>
                        <option value="redes">Bulos en redes</option>
                        <option value="compras">Reseñas y marketing</option>
                      </select>
                    </div>
                    <div class="control-group">
                      <label class="field-label">Etiqueta de veredicto</label>
                      <input type="text" value={newMythBadge} onInput={(e) => setNewMythBadge(e.target.value)} required />
                    </div>
                  </div>
                  <div class="control-group">
                    <label class="field-label">Titular o bulo</label>
                    <input type="text" value={newMythLabel} onInput={(e) => setNewMythLabel(e.target.value)} placeholder="Ej. El SPF 100 protege el doble que el SPF 50" required />
                  </div>
                  <div class="control-group">
                    <label class="field-label">Veredicto en 1 frase</label>
                    <textarea rows="2" value={newMythVerdict} onInput={(e) => setNewMythVerdict(e.target.value)} required />
                  </div>
                  <div class="control-group">
                    <label class="field-label">Evidencia científica / normativa UE</label>
                    <textarea rows="2" value={newMythEvidence} onInput={(e) => setNewMythEvidence(e.target.value)} required />
                  </div>
                  <div class="form-row-2">
                    <div class="control-group">
                      <label class="field-label">Técnica de clickbait / sesgo</label>
                      <input type="text" value={newMythTech} onInput={(e) => setNewMythTech(e.target.value)} />
                    </div>
                    <div class="control-group">
                      <label class="field-label">Interés detrás</label>
                      <input type="text" value={newMythInc} onInput={(e) => setNewMythInc(e.target.value)} />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Publicar mito</button>
                  {newMythMsg && <p class="live-status">{newMythMsg}</p>}
                </form>
              </div>
            )}

            {vsTab === 'qrs' && (() => {
              const selP = products.find((p) => p.id === vsQrProdId) || products[0];
              if (!selP) return null;
              const selUrl = buildProductQrUrl(selP.id, vsQrTarget);
              return (
                <div class="card">
                  <h2 class="card-title">Generar código QR para productos de clientes</h2>
                  <p class="muted" style={{ marginBottom: '14px' }}>
                    Genera el QR oficial para el envase de cualquier cliente. Al escanearlo, el usuario accede a la tarjeta del producto y su enlace en VeriSol.
                  </p>
                  <div class="form-row-2" style={{ marginBottom: '14px' }}>
                    <div class="control-group" style={{ marginBottom: 0 }}>
                      <label class="field-label">Producto del cliente</label>
                      <select value={selP.id} onChange={(e) => setVsQrProdId(e.target.value)}>
                        {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.spf})</option>)}
                      </select>
                    </div>
                    <div class="control-group" style={{ marginBottom: 0 }}>
                      <label class="field-label">Destino al escanear</label>
                      <select value={vsQrTarget} onChange={(e) => setVsQrTarget(e.target.value)}>
                        <option value="card">Tarjeta del producto + enlace</option>
                        <option value="passport">Ficha completa del producto</option>
                      </select>
                    </div>
                  </div>
                  <div class="qr-label-preview">
                    <div class="cert-qr-sticker">
                      <div class="cert-qr-head">
                        <span class="cert-qr-check" aria-hidden="true">✓</span>
                        <div>
                          <strong>CERTIFICADO POR MUTTULAB</strong>
                          <small>GARANTÍA DE CALIDAD · VERISOL</small>
                        </div>
                      </div>
                      <div class="cert-qr-body">
                        <QrSvg text={selUrl} />
                      </div>
                      <div class="cert-qr-foot">
                        <strong>{selP.shortTitle || selP.name}</strong>
                        <span>{selP.spf} · {selP.batch || `Ref. ${selP.id}`}</span>
                      </div>
                    </div>
                    <div class="qr-info">
                      <h3>{selP.name}</h3>
                      <p class="muted">{selP.spf} · {selP.scenario} · Etiqueta oficial <strong>Certificado por MuttuLab</strong> lista para imprenta o envases.</p>
                      <small class="muted" style={{ display: 'block', wordBreak: 'break-all' }}>{selUrl}</small>
                      <div class="action-row" style={{ marginTop: '12px' }}>
                        <button type="button" class="btn btn-primary btn-sm" onClick={() => printCertifiedQrSheet(selP, vsQrTarget, setVsQrMsg)}>
                          Imprimir etiquetas (envases)
                        </button>
                        <button type="button" class="btn btn-secondary btn-sm" onClick={() => downloadProductQrSvg(selP.id, selP.id, vsQrTarget, setVsQrMsg)}>
                          Descargar etiqueta (SVG)
                        </button>
                        <button type="button" class="btn btn-outline btn-sm" onClick={() => handleRegenerateQr(selP, setVsQrMsg)}>
                          Regenerar QR
                        </button>
                        <button type="button" class="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(selUrl); setVsQrMsg('Enlace copiado.'); }}>
                          Copiar enlace
                        </button>
                      </div>
                      {vsQrMsg && <p class="live-status">{vsQrMsg}</p>}
                    </div>
                  </div>

                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                    <span class="fieldset-title">Gestionar productos publicados ({products.length})</span>
                    <div class="manage-prod-list">
                      {products.map((p) => (
                        <div key={p.id} class={`manage-prod-row ${adminEditProd?.id === p.id ? 'is-editing' : ''}`}>
                          <div>
                            <strong>{p.name}</strong>
                            <small class="muted"> {p.spf} · {p.batch || p.id} {p.qrVersion ? `· QR ${p.qrVersion}` : ''}</small>
                          </div>
                          <div class="action-row">
                            <button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              onClick={() => {
                                setAdminEditMsg('');
                                setAdminEditProd({
                                  id: p.id,
                                  name: p.name.includes('—') ? p.name.split('—').slice(1).join('—').trim() : p.name,
                                  companyName: p.companyName || p.brand.split('·')[0].trim(),
                                  scenario: p.scenario,
                                  spf: p.spf,
                                  texture: p.texture || '',
                                  batch: String(p.batch || '').replace(/^Lote\s+/i, ''),
                                  doesText: (p.does || []).join('\n'),
                                  doesNotText: (p.doesNot || []).join('\n')
                                });
                              }}
                            >
                              Editar
                            </button>
                            <button type="button" class="btn btn-outline btn-sm" onClick={() => handleRegenerateQr(p, setVsQrMsg)}>
                              Regenerar QR
                            </button>
                            <button type="button" class="btn btn-outline btn-sm" onClick={() => handleDeleteProduct(p, setVsQrMsg)}>
                              Eliminar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {adminEditProd && (
                      <form onSubmit={saveAdminEditProduct} class="admin-edit-box">
                        <span class="fieldset-title">Editando producto ({adminEditProd.id})</span>
                        <div class="form-row-2">
                          <div class="control-group">
                            <label class="field-label">Marca</label>
                            <input type="text" value={adminEditProd.companyName} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, companyName: e.target.value }))} required />
                          </div>
                          <div class="control-group">
                            <label class="field-label">Nombre</label>
                            <input type="text" value={adminEditProd.name} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, name: e.target.value }))} required />
                          </div>
                        </div>
                        <div class="form-row-3">
                          <div class="control-group">
                            <label class="field-label">Escenario</label>
                            <select value={adminEditProd.scenario} onChange={(e) => setAdminEditProd((prev) => ({ ...prev, scenario: e.target.value }))}>
                              <option>Vida diaria</option><option>Playa / piscina</option><option>Trabajo en exterior</option><option>Deportes al aire libre</option><option>Actividades en la nieve</option>
                            </select>
                          </div>
                          <div class="control-group">
                            <label class="field-label">SPF</label>
                            <select value={adminEditProd.spf} onChange={(e) => setAdminEditProd((prev) => ({ ...prev, spf: e.target.value }))}>
                              <option>SPF 30</option><option>SPF 50</option><option>SPF 50+</option>
                            </select>
                          </div>
                          <div class="control-group">
                            <label class="field-label">Lote</label>
                            <input type="text" value={adminEditProd.batch} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, batch: e.target.value }))} />
                          </div>
                        </div>
                        <div class="control-group">
                          <label class="field-label">Textura y acabado</label>
                          <input type="text" value={adminEditProd.texture} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, texture: e.target.value }))} />
                        </div>
                        <div class="form-row-2">
                          <div class="control-group">
                            <label class="field-label">Qué sí hace (1 punto por línea)</label>
                            <textarea rows="3" value={adminEditProd.doesText} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, doesText: e.target.value }))} />
                          </div>
                          <div class="control-group">
                            <label class="field-label">Qué no hace (1 punto por línea)</label>
                            <textarea rows="3" value={adminEditProd.doesNotText} onInput={(e) => setAdminEditProd((prev) => ({ ...prev, doesNotText: e.target.value }))} />
                          </div>
                        </div>
                        <div class="action-row">
                          <button type="submit" class="btn btn-primary btn-sm">Guardar cambios</button>
                          <button type="button" class="btn btn-outline btn-sm" onClick={() => setAdminEditProd(null)}>Cancelar</button>
                        </div>
                        {adminEditMsg && <p class="live-status">{adminEditMsg}</p>}
                      </form>
                    )}
                  </div>
                </div>
              );
            })()}

            {vsTab === 'users' && currentUser.role === 'admin' && (
              <div class="card">
                <div class="section-toolbar">
                  <div>
                    <h2>Directorio de cuentas registradas</h2>
                    <small class="muted">Solo farmacéuticos, empresas y equipo VeriSol tienen cuenta. Los consumidores no se registran.</small>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm" onClick={() => setShowAdminNewUser((v) => !v)}>
                    {showAdminNewUser ? 'Cerrar formulario' : '+ Nueva cuenta'}
                  </button>
                </div>

                {admUserMsg && <p class="live-status" style={{ marginBottom: '12px' }}>{admUserMsg}</p>}

                {showAdminNewUser && (
                  <form class="collapsible-form" onSubmit={handleAdminCreateUser}>
                    <span class="fieldset-title">Dar de alta nueva cuenta</span>
                    <div class="form-row-2">
                      <div class="control-group">
                        <label class="field-label">Rol</label>
                        <select value={admRole} onChange={(e) => setAdmRole(e.target.value)}>
                          <option value="manager">Gestor VeriSol</option>
                          <option value="pharmacist">Farmacéutico / a</option>
                          <option value="company">Empresa cosmética</option>
                          <option value="admin">Admin VeriSol</option>
                        </select>
                      </div>
                      <div class="control-group">
                        <label class="field-label">Nombre completo</label>
                        <input type="text" value={admName} onInput={(e) => setAdmName(e.target.value)} placeholder="Ej. Carla V." required />
                      </div>
                    </div>
                    <div class="form-row-2">
                      <div class="control-group">
                        <label class="field-label">Correo electrónico</label>
                        <input type="email" value={admEmail} onInput={(e) => setAdmEmail(e.target.value)} placeholder="gestor2@verisol.muttulab.com" required />
                      </div>
                      <div class="control-group">
                        <label class="field-label">Contraseña (mín. 6 caracteres)</label>
                        <input type="password" value={admPass} onInput={(e) => setAdmPass(e.target.value)} minLength={6} required />
                      </div>
                    </div>
                    {admRole === 'company' && (
                      <div class="control-group">
                        <label class="field-label">Nombre de la empresa</label>
                        <input type="text" value={admCompany} onInput={(e) => setAdmCompany(e.target.value)} placeholder="Ej. Cantabria Labs" required />
                      </div>
                    )}
                    {admRole === 'pharmacist' && (
                      <div class="control-group">
                        <label class="field-label">N.º de colegiado (opcional)</label>
                        <input type="text" value={admLicense} onInput={(e) => setAdmLicense(e.target.value)} placeholder="Ej. Col. 18422" />
                      </div>
                    )}
                    <div class="action-row" style={{ marginTop: 0 }}>
                      <button type="submit" class="btn btn-primary btn-sm">Crear cuenta</button>
                      <button type="button" class="btn btn-outline btn-sm" onClick={() => setShowAdminNewUser(false)}>Cancelar</button>
                    </div>
                  </form>
                )}

                <div class="transparency-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th>Acreditación</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vsUsers.map((u) => {
                        const isProtected = u.id === 'u-admin' || u.id === currentUser.id;
                        return (
                          <tr key={u.id} style={{ opacity: u.active ? 1 : 0.6 }}>
                            <td class="col-nowrap" data-label="Nombre"><strong>{u.name}</strong></td>
                            <td class="col-nowrap" data-label="Correo">{u.email}</td>
                            <td class="col-nowrap" data-label="Rol"><span class={`tag ${u.role === 'company' ? 'tag-amber' : 'tag-petrol'}`}>{u.role}</span></td>
                            <td data-label="Acreditación">{u.company_name || u.badge_info}</td>
                            <td class="col-nowrap" data-label="Estado">
                              <span class={`tag ${u.active ? 'tag-petrol' : 'tag-soft'}`}>
                                {u.active ? 'Activa' : 'Desactivada'}
                              </span>
                            </td>
                            <td class="col-nowrap" data-label="Acciones">
                              {isProtected ? (
                                <span class="muted">Principal</span>
                              ) : (
                                <div class="action-row" style={{ marginTop: 0, gap: '6px' }}>
                                  <button type="button" class="btn btn-outline btn-sm" onClick={() => handleAdminToggleUser(u.id)}>
                                    {u.active ? 'Desactivar' : 'Reactivar'}
                                  </button>
                                  <button type="button" class="btn btn-danger-outline btn-sm" onClick={() => handleAdminDeleteUser(u.id)}>
                                    Eliminar
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
          );
        })()}
      </main>

      <footer class="app-footer">
        <div class="container footer-inner">
          <span><strong>VeriSol</strong> · MuttuLab · Reg. (CE) 1223/2009 y (UE) 655/2013</span>
          <div class="header-utils">
            <button type="button" class="link-inline" onClick={() => setGovOpen(true)}>Neutralidad</button>
            <div class="lang-switch">
              <button type="button" class={`lang-btn ${lang === 'es' ? 'active' : ''}`} onClick={() => setLang('es')}>ES</button>
              <button type="button" class={`lang-btn ${lang === 'ca' ? 'active' : ''}`} onClick={() => setLang('ca')}>CA</button>
            </div>
            <button
              type="button"
              class="icon-btn"
              onClick={cycleTheme}
              title={theme === 'light' ? 'Modo Sol (alto contraste)' : theme === 'sun' ? 'Modo Oscuro' : 'Modo Claro'}
              aria-label="Cambiar contraste o tema"
            >
              {theme === 'sun' ? (
                <span style={{ fontSize: '0.7rem', fontWeight: 800 }}>SOL</span>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
                  <circle cx="12" cy="12" r="4.5" /><path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </footer>

      <nav class={`mobile-nav ${currentUser?.role === 'company' || isVeriSolStaff ? 'cols-4' : 'cols-3'}`}>
        <button type="button" class={`m-nav-btn ${view === 'pasaporte' ? 'active' : ''}`} onClick={() => setView('pasaporte')}>
          <span class="m-nav-pill" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 3h6v3H9zM7 6h10l1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 6z" /><path d="M10 12h4M12 10v4" />
            </svg>
          </span>
          <span>{t.nav1}</span>
        </button>
        <button type="button" class={`m-nav-btn ${view === 'verificador' ? 'active' : ''}`} onClick={() => setView('verificador')}>
          <span class="m-nav-pill" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35M8.5 11l1.8 1.8 3.4-3.6" />
            </svg>
          </span>
          <span>{t.nav2}</span>
        </button>
        <button type="button" class={`m-nav-btn ${view === 'reto' ? 'active' : ''}`} onClick={() => setView('reto')}>
          <span class="m-nav-pill" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3" />
            </svg>
          </span>
          <span>{t.navRetoMob}</span>
        </button>
        {currentUser?.role === 'company' && (
          <button type="button" class={`m-nav-btn ${view === 'b2b' ? 'active' : ''}`} onClick={() => setView('b2b')}>
            <span class="m-nav-pill" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5" />
              </svg>
            </span>
            <span>{t.nav3}</span>
          </button>
        )}
        {isVeriSolStaff && (
          <button type="button" class={`m-nav-btn ${view === 'verisol' ? 'active' : ''}`} onClick={() => { refreshModeration(); setView('verisol'); }}>
            <span class="m-nav-pill" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <span>{t.nav4}</span>
          </button>
        )}
      </nav>

      {/* MODAL ACCESO Y REGISTRO (SOLO FARMACÉUTICOS, EMPRESAS Y EQUIPO VERISOL) */}
      {authOpen && (
        <div class="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setAuthOpen(false)}>
          <div class="modal-card share-modal-card">
            <div class="modal-head">
              <h2>{t.authTitle}</h2>
              <button type="button" class="icon-btn" onClick={() => setAuthOpen(false)} aria-label="Cerrar">✕</button>
            </div>

            <div class="segmented" style={{ marginBottom: '16px' }}>
              <button type="button" class={`seg-btn ${authMode === 'login' ? 'active' : ''}`} onClick={() => { setAuthMode('login'); setAuthError(''); }}>{t.loginTab}</button>
              <button type="button" class={`seg-btn ${authMode === 'register' ? 'active' : ''}`} onClick={() => { setAuthMode('register'); setAuthError(''); }}>{t.registerTab}</button>
            </div>

            {authError && <div class="auditor-box auditor-warn" style={{ marginBottom: '12px' }}>{authError}</div>}
            {authSuccess && <div class="auditor-box auditor-ok" style={{ marginBottom: '12px' }}>{authSuccess}</div>}

            {authMode === 'login' ? (
              <div>
                <form onSubmit={handleEmailLogin} class="auth-form-box">
                  <div class="form-row-2">
                    <div class="control-group">
                      <label class="field-label">Correo electrónico</label>
                      <input type="email" value={loginEmail} onInput={(e) => setLoginEmail(e.target.value)} placeholder="correo@empresa.com" required />
                    </div>
                    <div class="control-group">
                      <label class="field-label">Contraseña</label>
                      <input type="password" value={loginPass} onInput={(e) => setLoginPass(e.target.value)} placeholder="••••••••" required />
                    </div>
                  </div>
                  <div class="action-row" style={{ marginTop: 0 }}>
                    <button type="submit" class="btn btn-primary btn-sm">Entrar</button>
                    {currentUser && (
                      <button type="button" class="btn btn-outline btn-sm" onClick={() => applySessionUser(null)}>
                        Cerrar sesión (modo consumidor)
                      </button>
                    )}
                  </div>
                </form>

                <div class="auth-groups" style={{ marginTop: '18px' }}>
                  <div class="auth-group">
                    <span class="scan-label">Acceso rápido · Usuario normal (sin cuenta)</span>
                    <button type="button" class={`auth-row ${!currentUser ? 'active' : ''}`} onClick={() => applySessionUser(null)}>
                      <div>
                        <strong>Usuario normal (Consumidor)</strong>
                        <small>Acceso libre sin cuenta · Productos, Mitos, Guía solar y Reseñas</small>
                      </div>
                      <span class="tag tag-soft">Consumidor</span>
                    </button>
                  </div>
                  <div class="auth-group">
                    <span class="scan-label">Acceso rápido · Equipo VeriSol</span>
                    {accounts.filter((a) => ['admin', 'manager'].includes(a.role)).map((acc) => (
                      <button key={acc.id} type="button" class={`auth-row ${acc.id === currentUser?.id ? 'active' : ''}`} onClick={() => applySessionUser(acc)}>
                        <div><strong>{acc.name}</strong><small>{acc.email}</small></div>
                        <span class="tag tag-petrol">{acc.badge_info}</span>
                      </button>
                    ))}
                  </div>
                  <div class="auth-group">
                    <span class="scan-label">Acceso rápido · Farmacéuticos</span>
                    {accounts.filter((a) => a.role === 'pharmacist').map((acc) => (
                      <button key={acc.id} type="button" class={`auth-row ${acc.id === currentUser?.id ? 'active' : ''}`} onClick={() => applySessionUser(acc)}>
                        <div><strong>{acc.name}</strong><small>{acc.email}</small></div>
                        <span class="tag tag-soft">{acc.badge_info}</span>
                      </button>
                    ))}
                  </div>
                  <div class="auth-group">
                    <span class="scan-label">Acceso rápido · Empresas (aisladas por marca)</span>
                    {accounts.filter((a) => a.role === 'company').map((acc) => (
                      <button key={acc.id} type="button" class={`auth-row ${acc.id === currentUser?.id ? 'active' : ''}`} onClick={() => applySessionUser(acc)}>
                        <div><strong>{acc.name}</strong><small>{acc.email}</small></div>
                        <span class="tag tag-amber">{acc.company_name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegisterAccount}>
                <p class="muted" style={{ marginBottom: '12px' }}>
                  Los consumidores no necesitan crear cuenta para consultar fichas ni publicar reseñas. El registro es exclusivo para farmacéuticos y empresas.
                </p>
                <div class="control-group">
                  <label class="field-label">Tipo de cuenta</label>
                  <select value={regRole} onChange={(e) => setRegRole(e.target.value)}>
                    <option value="pharmacist">Farmacéutico / a</option>
                    <option value="company">Empresa cosmética</option>
                  </select>
                </div>
                <div class="form-row-2">
                  <div class="control-group">
                    <label class="field-label">Nombre completo / Responsable</label>
                    <input type="text" value={regName} onInput={(e) => setRegName(e.target.value)} required />
                  </div>
                  <div class="control-group">
                    <label class="field-label">{regRole === 'company' ? 'Nombre de la empresa' : 'N.º de colegiado (opcional)'}</label>
                    {regRole === 'company' ? (
                      <input type="text" value={regCompany} onInput={(e) => setRegCompany(e.target.value)} placeholder="Ej. Cantabria Labs" required />
                    ) : (
                      <input type="text" value={regLicense} onInput={(e) => setRegLicense(e.target.value)} placeholder="Ej. Col. 18422" />
                    )}
                  </div>
                </div>
                <div class="form-row-2">
                  <div class="control-group">
                    <label class="field-label">Correo electrónico</label>
                    <input type="email" value={regEmail} onInput={(e) => setRegEmail(e.target.value)} required />
                  </div>
                  <div class="control-group">
                    <label class="field-label">Contraseña (mín. 6 caracteres)</label>
                    <input type="password" value={regPass} onInput={(e) => setRegPass(e.target.value)} minLength={6} required />
                  </div>
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Crear cuenta y entrar</button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL TARJETA COMPARTIBLE EDITORIAL MUTTULAB */}
      {shareCardOpen && activeProd && (
        <div class="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShareCardOpen(false)}>
          <div class="modal-card share-modal-card">
            <div class="modal-head">
              <h2>{t.shareModalTitle}</h2>
              <button type="button" class="icon-btn" onClick={() => setShareCardOpen(false)}>✕</button>
            </div>
            <div class="control-group">
              <label class="field-label">{t.mythRespondsTo}</label>
              <select value={shareMythId} onChange={(e) => setShareMythId(e.target.value)}>
                {localizedMyths.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </div>
            {(() => {
              const { url, myth: sm } = buildSharePayload();
              const cleanUrl = url.replace(/^https?:\/\//, '');
              return (
                <div class="share-preview-card">
                  <div class="sp-brand-bar">
                    <span class="sp-brand-logo">
                      <img src="./assets/logo-gota-icono.svg" alt="MuttuLab" />
                      <span class="sp-brand-name">MuttuLab</span>
                    </span>
                    <span class="sp-brand-sub">VeriSol</span>
                  </div>
                  {sm && (
                    <div class="sp-myth" style={{ marginTop: '16px', marginBottom: '0' }}>
                      <span class="sp-myth-kicker">{t.cardMythKicker}</span>
                      <p class="sp-myth-title" style={{ fontStyle: 'normal', fontWeight: 700, fontSize: '0.96rem', color: '#1F261A' }}>{sm.label}</p>
                      <p class="sp-myth-verdict">{sm.verdict}</p>
                      <small>{sm.evidence}</small>
                    </div>
                  )}
                  <div class="sp-top">
                    {activeProd.imageUrl && <div class="sp-img-frame"><img src={activeProd.imageUrl} alt={activeProd.name} class="sp-img" /></div>}
                    <div><span class="sp-spf-pill">{activeProd.spf}</span><h3>{activeProd.name}</h3><p class="sp-meta">{activeProd.scenario} · {activeProd.texture}</p></div>
                  </div>
                  <div class="sp-split">
                    <div class="sp-yes"><strong>{t.doesTitle}</strong><p>{activeProd.does?.[0]}</p></div>
                    <div class="sp-no"><strong>{t.doesNotTitle}</strong><p>{activeProd.doesNot?.[0]}</p></div>
                  </div>
                  <div class="sp-footer">
                    <div class="sp-footer-qr-wrap">
                      <div class="sp-footer-meta">
                        <strong>{t.cardFullSheet}</strong>
                        <a href={url} target="_blank" rel="noopener noreferrer" class="sp-footer-link">{cleanUrl}</a>
                        <div class="sp-footer-social">
                          <strong>{t.followUs}</strong> IG @muttulab · TikTok @muttulab · FB /muttulab
                        </div>
                      </div>
                      <div class="sp-qr-col">
                        <div class="sp-mini-qr"><img src="./assets/qr-muttulab.jpg" alt="QR MuttuLab" class="sp-qr-img" /></div>
                        <span>MuttuLab</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
            {(() => {
              const { text, url } = buildSharePayload();
              const encText = encodeURIComponent(text);
              const encUrl = encodeURIComponent(url);
              return (
                <div class="share-sections">
                  <div class="share-block">
                    <span class="share-block-title">{t.shareImageBlock}</span>
                    <div class="social-share-row">
                      <button type="button" class="btn btn-primary btn-sm" onClick={handleNativeShareCard}>{t.shareImageBtn}</button>
                      <a href={`https://wa.me/?text=${encText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-wa">WhatsApp</a>
                      <a href={`https://t.me/share/url?url=${encUrl}&text=${encText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-tg">Telegram</a>
                      <a href={`https://twitter.com/intent/tweet?text=${encText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-x">X / Twitter</a>
                      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-li">LinkedIn</a>
                    </div>
                  </div>
                  <div class="share-block">
                    <span class="share-block-title">{t.dlBlock}</span>
                    <div class="action-row" style={{ marginTop: 0 }}>
                      <button type="button" class="btn btn-secondary btn-sm" onClick={handleDownloadSharePng}>{t.dlPng}</button>
                      <button type="button" class="btn btn-outline btn-sm" onClick={handleCopyShareText}>{t.copyTextLink}</button>
                    </div>
                  </div>
                </div>
              );
            })()}
            {shareFeedback && <p class="live-status">{shareFeedback}</p>}
          </div>
        </div>
      )}

      {/* MODAL ESCÁNER QR (TODOS LOS ROLES) */}
      <QrScannerModal
        open={qrScanOpen}
        onClose={() => setQrScanOpen(false)}
        products={localizedProducts}
        lang={lang}
        onSelectProduct={(pid) => { setActiveProdId(pid); setPpTab('resumen'); setView('pasaporte'); }}
        onOpenShareCard={(pid) => { setActiveProdId(pid); openShareModal('callo'); }}
      />

      {/* MODAL NEUTRALIDAD */}
      {govOpen && (
        <div class="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setGovOpen(false)}>
          <div class="modal-card">
            <div class="modal-head"><h2>{t.govTitle}</h2><button type="button" class="icon-btn" onClick={() => setGovOpen(false)}>✕</button></div>
            <ol class="gov-rules">
              <li><strong>{t.govR1T}</strong><span>{t.govR1D}</span></li>
              <li><strong>{t.govR2T}</strong><span>{t.govR2D}</span></li>
              <li><strong>{t.govR3T}</strong><span>{t.govR3D}</span></li>
            </ol>
            <div class="modal-footer"><button type="button" class="btn btn-primary btn-sm" onClick={() => setGovOpen(false)}>{t.govClose}</button></div>
          </div>
        </div>
      )}
    </>
  );
}
