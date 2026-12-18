import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function hashPassword(pw) {
  return crypto.createHash('sha256').update(`verisol_salt_${pw}`).digest('hex');
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'verisol.db');
const JSON_PATH = path.join(__dirname, 'verisol_base_datos.json');

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    short_title TEXT NOT NULL,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    scenario TEXT NOT NULL,
    spf TEXT NOT NULL,
    uva TEXT NOT NULL,
    batch TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS myths (
    id TEXT PRIMARY KEY,
    category TEXT DEFAULT 'redes',
    label TEXT NOT NULL,
    badge TEXT NOT NULL,
    verdict TEXT NOT NULL,
    evidence TEXT NOT NULL,
    technique TEXT NOT NULL,
    incentive TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS claim_audits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    claims_text TEXT NOT NULL,
    alerts_count INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    company_name TEXT,
    badge_info TEXT
  );

  CREATE TABLE IF NOT EXISTS reviews_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_role TEXT NOT NULL,
    skin_type TEXT NOT NULL,
    category TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    company_reply TEXT DEFAULT '',
    replied_at TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

export const SEED_USERS = [
  { id: 'u-admin', email: 'admin@verisol.muttulab.com', pw: 'verisol2026', name: 'Admin VeriSol', role: 'admin', company_name: 'VeriSol / MuttuLab', badge_info: 'Administrador VeriSol' },
  { id: 'u-manager', email: 'gestor@verisol.muttulab.com', pw: 'verisol2026', name: 'Núria V. (Gestora)', role: 'manager', company_name: 'VeriSol / MuttuLab', badge_info: 'Gestora VeriSol' },
  { id: 'u-ona', email: 'ona.benfatta@farmacia.verisol', pw: 'farmacia2026', name: 'Ona Benfatta Saiz', role: 'pharmacist', company_name: null, badge_info: 'Farmacéutica · Grup 8' },
  { id: 'u-carla', email: 'carla.raurell@soliaderm.verisol', pw: 'empresa2026', name: 'Carla Raurell Pont', role: 'company', company_name: 'SOLIA DERM', badge_info: 'Empresa · SOLIA DERM' },
  { id: 'u-elisabeth', email: 'elisabeth.duran@briosport.verisol', pw: 'empresa2026', name: 'Elisabeth Duran Oliveras', role: 'company', company_name: 'BRIOSPORT LAB', badge_info: 'Empresa · BRIOSPORT LAB' },
  { id: 'u-raquel', email: 'raquel.rived@alpicare.verisol', pw: 'empresa2026', name: 'Raquel Rived Martin', role: 'company', company_name: 'ALPICARE DERM', badge_info: 'Empresa · ALPICARE DERM' }
];

export const SEED_REVIEWS = [
  {
    product_id: 'M-01', product_name: 'Solia Derm — Fluido Facial Diario Invisible SPF 50+', company_name: 'SOLIA DERM',
    author_name: 'Eric Botello Papell', author_role: 'consumer', skin_type: 'Mixta / grasa', category: 'Textura / Bolitas', rating: 5,
    comment: 'Se absorbe en segundos y no deja nada de brillo para ir a trabajar. Si pongo sérum muy denso debajo hay que esperar 2 minutos para evitar bolitas.',
    company_reply: 'Gracias por tu comentario. Recomendamos dejar absorber el sérum hidratante 1–2 minutos antes de aplicar los dos dedos de fluido para un acabado uniforme.',
    replied_at: '2026-12-18'
  },
  {
    product_id: 'M-01', product_name: 'Solia Derm — Fluido Facial Diario Invisible SPF 50+', company_name: 'SOLIA DERM',
    author_name: 'Ona Benfatta Saiz', author_role: 'pharmacist', skin_type: 'Sensible', category: 'Bulo en redes', rating: 5,
    comment: 'Varios pacientes preguntan en farmacia si sus filtros orgánicos son tóxicos por un vídeo viral; explicamos que todos están evaluados y autorizados en la UE.',
    company_reply: '', replied_at: ''
  },
  {
    product_id: 'M-02', product_name: 'BrioSport Lab — Gel-Crema Deporte Toque Seco SPF 50', company_name: 'BRIOSPORT LAB',
    author_name: 'Rita Torrent Pons', author_role: 'consumer', skin_type: 'Grasa / acneica', category: 'Tolerancia / Ojos', rating: 4,
    comment: 'Muy buen toque seco saliendo a correr 1 hora. No deja sensación pegajosa, aunque si sudas mucho conviene reaplicar al secarte con toalla.',
    company_reply: '', replied_at: ''
  },
  {
    product_id: 'M-03', product_name: 'AlpiCare Derm — Stick Alta Montaña y Nieve SPF 50+', company_name: 'ALPICARE DERM',
    author_name: 'Hassan Adraou Adraou', author_role: 'consumer', skin_type: 'Normal', category: 'Duda de uso', rating: 5,
    comment: 'Muy práctico para llevar en la chaqueta en la nieve y reaplicar en nariz y pómulos sin manchar los guantes. Deja un ligero velo blanco al dar varias pasadas.',
    company_reply: '', replied_at: ''
  }
];

function buildProductsFromPackage() {
  const raw = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
  const filterIndex = new Map(
    (raw.filtros_uv || []).map((f) => [f.nombre_comun.toLowerCase(), f])
  );

  const sensoryById = {
    'P-01': [
      { label: 'Textura ultraligera / absorción', pct: 96, text: 'Muy alta' },
      { label: 'Cero residuo blanco', pct: 95, text: 'Muy alto' },
      { label: 'Comodidad uso diario', pct: 94, text: 'Muy alta' }
    ],
    'P-02': [
      { label: 'Control de brillos / mate', pct: 95, text: 'Muy alto' },
      { label: 'Toque seco seborregulador', pct: 93, text: 'Muy alto' },
      { label: 'Tolerancia en deporte', pct: 88, text: 'Alta' }
    ],
    'P-03': [
      { label: 'Cobertura UVA ultra-largo', pct: 98, text: '400 nm' },
      { label: 'Acabado fluido invisible', pct: 92, text: 'Muy alto' },
      { label: 'Apto piel sensible / manchas', pct: 94, text: 'Muy alto' }
    ],
    'P-04': [
      { label: 'Tolerancia piel intolerante', pct: 96, text: 'Muy alta' },
      { label: 'Acabado imperceptible', pct: 91, text: 'Alto' },
      { label: 'Cobertura luz azul (HEV)', pct: 92, text: 'TriAsorB™' }
    ],
    'P-05': [
      { label: 'Efecto matificante seco', pct: 94, text: 'Muy alto' },
      { label: 'No pegajoso en exterior', pct: 91, text: 'Alto' },
      { label: 'Cero residuo graso', pct: 93, text: 'Muy alto' }
    ],
    'P-06': [
      { label: 'Accesibilidad calidad-precio', pct: 95, text: 'Muy alta' },
      { label: 'Textura fluida hidratante', pct: 89, text: 'Alta' },
      { label: 'Comodidad uso cotidiano', pct: 90, text: 'Alta' }
    ]
  };

  const realReviewsById = {
    'P-01': {
      note: 'Reseñas abiertas en España destacan su textura acuosa, aunque algunos usuarios reportan picor ocular puntual o bolitas al reaplicar.',
      links: [
        { name: 'Farmacia Jiménez (opiniones)', url: 'https://farmaciajimenez.com/nuestras-marcas/isdin-dermatologia/isdin-fotoproteccion/fotoprotector-isdin-fusion-water-spf-50-50ml/opiniones' },
        { name: 'PromoFarma', url: 'https://www.promofarma.com/es/isdin-fotoprotector-fusion-water-magic-spf50-50-ml/p-729350' },
        { name: 'Sephora España', url: 'https://www.sephora.es/p/fusion-water-magic-spf50---fotoprotector-facial-P10061199.html' },
        { name: 'INCIDecoder (INCI real)', url: 'https://incidecoder.com/products/isdin-fusion-water-magic-spf-50-2' }
      ]
    },
    'P-02': {
      note: 'Muy valorado en pieles grasas o mixtas; varios usuarios señalan olor intenso o sensación distinta entre invierno y verano.',
      links: [
        { name: 'Farmacia Jiménez (opiniones)', url: 'https://farmaciajimenez.com/nuestras-marcas/cantabria-labs/heliocare/heliocare-360o-gel-oil-free-spf-50-50-ml/opiniones' },
        { name: 'PromoFarma', url: 'https://www.promofarma.com/es/heliocare-360o-gel-oil-free-protector-solar-spf50-50ml/p-46216' }
      ]
    },
    'P-03': {
      note: 'Testimonios de deportistas destacan resistencia al sudor; hay quejas puntuales por olor o ligero escozor en piel muy sensible.',
      links: [
        { name: 'Farmacia Jiménez (opiniones)', url: 'https://farmaciajimenez.com/nuestras-marcas/la-roche-posay/la-roche-posay-anthelios/la-roche-posay-anthelios-shaka-fluid-spf50-50-ml/opiniones' },
        { name: 'PromoFarma (Fluido Invisible)', url: 'https://www.promofarma.com/es/la-roche-posay-anthelios-uvmune-400-fluido-invisible-spf50-sin-perfume-50-ml/p-625334' }
      ]
    },
    'P-04': {
      note: 'Buena tolerancia en piel sensible en reseñas de farmacia; la web de marca muestra una encuesta propia (68 mujeres), no reseñas abiertas.',
      links: [
        { name: 'Farmacia Market (opiniones)', url: 'https://www.farmaciamarket.es/avene-solar-spf50-ultra-fluid-invisible-50ml/opiniones' },
        { name: 'Web oficial Avène España', url: 'https://www.eau-thermale-avene.es/p/ultra-fluido-invisible-spf50-3282770397376-cdb6f609' }
      ]
    },
    'P-05': {
      note: 'Apreciado para control de brillos en piel mixta/acneica; ojo en tiendas que mezclan reseñas del solar con otros productos de la gama.',
      links: [
        { name: 'Notino España (verificadas)', url: 'https://www.notino.es/opiniones/eucerin/sun-oil-control-gel-crema-protector-facial-spf-50/' },
        { name: 'Farmacia Market (opiniones)', url: 'https://www.farmaciamarket.es/eucerin-oil-control/opiniones' }
      ]
    },
    'P-06': {
      note: 'Alternativa accesible (~11 € en variantes fluidas); en la web de marca algunas reseñas proceden de muestras gratuitas.',
      links: [
        { name: 'Primor (variante Vitamina C)', url: 'https://www.primor.eu/es_es/garnier-delial-super-uv-vitamina-c-fps50-crema-facial-fluida-anti-manchas-95398.html' },
        { name: 'Druni (Sensitive Advanced)', url: 'https://www.druni.es/sensitive-advanced-facial-super-uv-fluid-spf-50-delial-crema-solar-facial' },
        { name: 'Web oficial Garnier España', url: 'https://www.garnier.es/marcas/delial/rostro-super-uv/crema-anti-edad-acido-hialuronico-spf-50?bvstate=pg:4/ct:r' }
      ]
    }
  };

  return (raw.productos || []).map((p) => {
    const imgFile = path.basename(p.imagen_png || '');
    const filterNames = String(p.filtros_uv_clave || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const filters = filterNames.map((fn) => {
      const info = filterIndex.get(fn.toLowerCase());
      return info
        ? {
            name: `${info.nombre_comun} (${info.inci})`,
            type: info.espectro_principal,
            desc: `${info.explicacion_neutra} ${info.marco_regulatorio_ue}`
          }
        : {
            name: fn,
            type: 'Filtro UV UE',
            desc: 'Filtro autorizado en el Anexo VI del Reglamento (CE) 1223/2009.'
          };
    });

    const cleanProfile = String(p.categoria_perfil_piel || '').replace(/\s*\([^)]*maqueta[^)]*\)/gi, '').trim();

    return {
      id: p.id,
      companyName: p.marca,
      shortTitle: `${p.marca} · ${p.nombre.slice(0, 22)}${p.nombre.length > 22 ? '…' : ''}`,
      name: `${p.marca} — ${p.nombre}`,
      brand: `${p.marca} · ${cleanProfile}`,
      scenario: p.escenario_ideal,
      spf: p.spf,
      uva: 'UVA / Amplio espectro',
      batch: `Ref. ${p.id}`,
      rating: p.valoracion_demo_sobre_5,
      imageUrl: imgFile ? `/assets/products/${imgFile}` : '',
      texture: p.textura_acabado,
      actives: p.activos_excipientes,
      realReviewNote: realReviewsById[p.id]?.note || '',
      realLinks: realReviewsById[p.id]?.links || [],
      tests: [
        { label: 'Estándar UVB / UVA', value: 'UVA en círculo · ISO 24444', note: p.cobertura_uva_luz_azul },
        { label: 'Textura y acabado', value: p.textura_acabado, note: p.tipologia_filtros },
        { label: 'Activos clave', value: p.activos_excipientes.split(',')[0].trim(), note: p.activos_excipientes }
      ],
      sensory: sensoryById[p.id] || sensoryById['P-01'],
      pharmacy: [
        `Perfil recomendado: ${cleanProfile}.`,
        `Escenario ideal: ${p.escenario_ideal}. Textura: ${p.textura_acabado}.`,
        `Nota regulatoria: ${p.notas_regulatorias}`
      ],
      does: [
        p.que_hace,
        `Filtros clave: ${p.filtros_uv_clave}.`,
        `Activos complementarios: ${p.activos_excipientes}.`
      ],
      doesNot: [
        p.que_no_hace,
        'No sustituye sombra, gafas homologadas ni gorra en exposición solar prolongada.'
      ],
      filters,
      usage: [
        { title: 'Cantidad de referencia', text: 'Aprox. 2 líneas de dedo para rostro y cuello (referencia estándar 2 mg/cm²).' },
        { title: 'Cuándo aplicar', text: '15–20 minutos antes de la exposición solar, sin olvidar orejas, cuello, párpados y labios.' },
        { title: 'Reaplicación', text: 'Cada 2 horas en exposición continuada y siempre tras baño, sudor intenso o secado con toalla.' }
      ],
      transparency: [
        ['ID / Estado', `${p.id} · ${p.estado_verificacion} (Datos ilustrativos)`],
        ['Tipología de filtros', p.tipologia_filtros],
        ['Cobertura', p.cobertura_uva_luz_azul],
        ['Marco legal', 'Reg. (CE) 1223/2009 · Reg. (UE) 655/2013 · CosIng / AEMPS'],
        ['Nota regulatoria', p.notas_regulatorias]
      ]
    };
  });
}

function buildQaTestProducts() {
  const qaSpecs = [
    { id: 'T-01', brand: 'MARCA TEST A', name: 'Producto Test 01 SPF 50', scenario: 'Vida diaria', spf: 'SPF 50', texture: 'Fluido test aa abbb', img: './assets/products/P-01_ISDIN_Fusion_Water_Magic_SPF50.png', skin: 'Piel mixta test' },
    { id: 'T-02', brand: 'MARCA TEST B', name: 'Producto Test 02 Gel aaabbb', scenario: 'Deportes al aire libre', spf: 'SPF 50', texture: 'Gel prueba qa 123', img: './assets/products/P-02_Heliocare_360_Gel_Oil_Free_SPF50.png', skin: 'Piel grasa test' },
    { id: 'T-03', brand: 'MARCA TEST C', name: 'Crema Prueba QA 03 SPF 50+', scenario: 'Playa / piscina', spf: 'SPF 50+', texture: 'Crema test xyz', img: './assets/products/P-03_La_Roche_Posay_Anthelios_UVMune400_SPF50plus.png', skin: 'Todo tipo de piel test' },
    { id: 'T-04', brand: 'MARCA TEST D', name: 'Fluido Test 04 xyz', scenario: 'Vida diaria', spf: 'SPF 50+', texture: 'Fluido prueba aaa', img: './assets/products/P-04_Avene_Ultra_Fluido_Invisible_SPF50plus.png', skin: 'Piel sensible test' },
    { id: 'T-05', brand: 'MARCA TEST E', name: 'Stick Test 05 qatest', scenario: 'Actividades en la nieve', spf: 'SPF 50+', texture: 'Stick test bb cc', img: './assets/products/P-05_Eucerin_Sun_Gel_Cream_Oil_Control_SPF50plus.png', skin: 'Zonas sensibles test' },
    { id: 'T-06', brand: 'MARCA TEST F', name: 'Loción Test 06 abcd', scenario: 'Trabajo en exterior', spf: 'SPF 30', texture: 'Loción prueba qa', img: './assets/products/P-06_Garnier_Delial_Super_UV_Fluido_SPF50plus.png', skin: 'Uso exterior test' }
  ];

  return qaSpecs.map((p) => ({
    id: p.id,
    companyName: p.brand,
    shortTitle: `${p.brand} · ${p.name.slice(0, 18)}`,
    name: `${p.brand} — ${p.name}`,
    brand: `${p.brand} · ${p.skin}`,
    scenario: p.scenario,
    spf: p.spf,
    uva: 'UVA test / QA',
    batch: `Lote QA-${p.id}`,
    imageUrl: p.img,
    texture: p.texture,
    actives: 'Activo test A, Activo test B',
    realLinks: [],
    tests: [
      { label: 'Estándar UVB / UVA', value: 'ISO test QA', note: 'Prueba qa cobertura aaa bbb' },
      { label: 'Textura y acabado', value: p.texture, note: p.skin },
      { label: 'Activos clave', value: 'Activo test A', note: 'Activo test A · Activo test B' }
    ],
    sensory: [
      { label: 'Textura / absorción', pct: 88, text: 'Test alto' },
      { label: 'Residuo blanco', pct: 82, text: 'Test bajo' },
      { label: 'Comodidad uso diario', pct: 90, text: 'Test ok' }
    ],
    pharmacy: [
      `Nota QA farmacia para ${p.name}.`,
      `Escenario test: ${p.scenario}. Texto prueba aa abbb.`
    ],
    does: [
      `Texto prueba QA «qué sí hace» para ${p.name} (aa abbb 123).`,
      'Filtros test incluidos para validar renderizado.'
    ],
    doesNot: [
      `Texto prueba QA «qué no hace» para ${p.name} (no pantalla total test).`,
      'Requiere reaplicación test cada 2 h.'
    ],
    filters: [
      { name: 'Filtro Test UV-A (QA-01)', type: 'UVA test', desc: 'Descripción de prueba QA para filtro UV autorizado test aa abbb.' },
      { name: 'Filtro Test UV-B (QA-02)', type: 'UVB test', desc: 'Descripción de prueba QA para comprobar listado de filtros.' }
    ],
    usage: [
      { title: 'Cantidad test', text: 'Prueba qa 2 dedos rostro (texto improvisado test).' },
      { title: 'Reaplicación test', text: 'Reaplicar cada 2 h en prueba qa.' }
    ],
    transparency: [
      ['ID / Lote QA', `${p.id} · Lote QA-${p.id}`],
      ['Tipo de datos', 'Datos ficticios de pruebas QA (sin marcas reales)'],
      ['Estado', 'Test activo aa abbb']
    ]
  }));
}

export const SEED_PRODUCTS = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'seedData.json'), 'utf8')
).products;

export const SEED_MYTHS = [
  { id: 'callo', category: 'redes', label: '«El callo solar entrena tu piel para no quemarse»', badge: 'Bulo en redes', verdict: 'Falso: el bronceado no entrena ni protege tu piel; es la señal de que el sol ya ha dañado tus células.', evidence: 'Ponerse moreno solo aporta una defensa mínima (equivalente a un SPF de 2 a 4). El daño del sol se va acumulando en la piel con los años y aumenta el riesgo de manchas y cáncer cutáneo.', technique: 'Falsa analogía biológica («entrenar» la piel como un músculo).', incentive: 'Vídeos virales contraculturales, estética del bronceado y venta de programas «ancestrales».' },
  { id: 'casero', category: 'redes', label: '«Protector solar casero con aceite de coco y óxido de zinc»', badge: 'Bulo en redes', verdict: 'Falso: una crema casera no puede garantizar una protección fiable ni uniforme frente a las quemaduras.', evidence: 'El aceite de coco apenas filtra el sol y el polvo de óxido de zinc mezclado en casa forma grumos, dejando zonas de la piel desprotegidas. Un solar regulado pasa pruebas de laboratorio que miden su protección real (ISO 24444).', technique: 'Presentar lo «casero y natural» como sinónimo automático de seguro y eficaz.', incentive: 'Venta de recetarios DIY, ingredientes a granel y tráfico de contenido viral.' },
  { id: 'toxica', category: 'redes', label: '«Tu crema solar es más tóxica que el sol»', badge: 'Bulo en redes', verdict: 'Falso: el daño del sol está demostrado; en cambio, los filtros solares vendidos en Europa pasan controles estrictos de seguridad.', evidence: 'La Organización Mundial de la Salud confirma que la radiación UV del sol causa cáncer de piel. En Europa ningún filtro solar puede usarse sin una evaluación científica independiente y límites de dosis seguros (OMS/IARC · comité europeo SCCS).', technique: 'Alarma emocional + confundir estudios a dosis extremas en laboratorio con el uso real sobre la piel.', incentive: 'Clickbait basado en el miedo y venta de alternativas sin ensayos.' },
  { id: 'nublado', category: 'redes', label: '«Si está nublado o hace frío en la nieve no hace falta protección»', badge: 'Bulo en redes', verdict: 'Falso: el frío y las nubes finas no frenan la radiación UV; en la nieve puedes quemarte incluso más rápido que en la playa.', evidence: 'La radiación UV no depende del calor que notas. Las nubes ligeras dejan pasar gran parte de los rayos, la altitud aumenta la radiación (~10–12 % cada 1.000 m) y la nieve fresca refleja hasta un 80 % hacia la cara.', technique: 'Confundir sensación de calor con radiación solar.', incentive: 'Inercia cultural y campañas centradas únicamente en el verano.' },
  { id: 'maquillaje', category: 'redes', label: '«El maquillaje con SPF 15 ya equivale a un protector solar»', badge: 'Bulo en redes', verdict: 'Engañoso: el maquillaje con SPF ayuda un poco, pero casi nunca se aplica en la cantidad necesaria para proteger bien.', evidence: 'Para alcanzar el SPF que marca el envase habría que aplicar entre 4 y 6 veces más base de maquillaje de la que usamos habitualmente. Conviene aplicar primero un fotoprotector y después el maquillaje.', technique: 'Falsa equivalencia comercial («todo en uno» para ahorrar tiempo).', incentive: 'Vender conveniencia rápida en anuncios de maquillaje.' },
  { id: 'minerales', category: 'redes', label: '«Las cremas minerales son las únicas seguras»', badge: 'Bulo en redes', verdict: 'Falso: tanto los filtros minerales como los orgánicos autorizados en Europa cumplen exactamente las mismas exigencias de seguridad.', evidence: 'Un filtro mineral puede venir muy bien si tienes la piel muy reactiva o intolerante, pero eso no significa que los filtros orgánicos regulados en la UE sean peligrosos.', technique: 'Dividir ingredientes en «buenos naturales» frente a «malos químicos».', incentive: 'Marketing «clean / sin químicos» que busca diferenciarse generando miedo.' },
  { id: 'oral', category: 'redes', label: '«Con cápsulas de fotoprotección oral ya no necesito crema»', badge: 'Bulo en redes', verdict: 'Falso: las cápsulas son un complemento antioxidante, nunca sustituyen a la crema ni a la sombra.', evidence: 'Los suplementos orales no crean una barrera sobre la piel comparable a un SPF 30 o 50+ ni evitan las quemaduras solares por sí solos.', technique: 'Promesa de comodidad («protegerse desde dentro sin mancharse»).', incentive: 'Alto margen comercial en suplementos y nutricosmética solar.' },
  { id: 'vitaminad', category: 'redes', label: '«Si uso SPF 50 todos los días tendré déficit de vitamina D»', badge: 'Bulo en redes', verdict: 'Engañoso: usar protector solar a diario no impide por sí solo mantener niveles adecuados de vitamina D.', evidence: 'Ninguna crema bloquea el 100 % de los rayos y el cuerpo produce vitamina D con exposiciones breves. Si un médico detecta déficit, se corrige con dieta o suplementación controlada, no quemándose al sol.', technique: 'Dilema falso («elegir entre cuidar la piel o tener vitamina D»).', incentive: 'Contenido viral contracultural sobre «tomar el sol sin filtros».' },
  { id: 'estrellas', category: 'compras', label: '«Tiene 4,8 estrellas en la tienda, así que es el mejor protector»', badge: 'Reseñas y marketing', verdict: 'Engañoso: una nota alta (o baja) en una tienda online no garantiza eficacia UV ni que encaje con tu piel.', evidence: 'Muchas tiendas juntan opiniones de productos distintos de la misma gama (con color, sin color o limpiadores), incluyen reseñas de muestras regaladas o mezclan quejas de envío con la calidad de la crema.', technique: 'Acumular cientos de estrellas bajo una misma ficha sin separar versiones ni regalos.', incentive: 'Subir las ventas en e-commerce mediante prueba social aparente.' },
  { id: 'encuestas96', category: 'compras', label: '«Pone que al 96% le funciona, así que está probado científicamente»', badge: 'Reseñas y marketing', verdict: 'Engañoso: ese porcentaje suele venir de una encuesta de opinión propia, no de un estudio independiente de protección solar.', evidence: 'Frases como «al 96 % le gusta su acabado» suelen basarse en cuestionarios de la propia marca a grupos pequeños (ej. 50–70 personas). La protección UV real se mide aparte con pruebas estandarizadas (ISO 24444 / 24443).', technique: 'Usar un porcentaje exacto con apariencia de dato clínico para transmitir rigor.', incentive: 'Destacar en el envase frente a otros solares similares.' },
  { id: 'bolitas_ojos', category: 'compras', label: '«Si promete "no pica en los ojos" o "sin bolitas", nunca me pasará»', badge: 'Reseñas y marketing', verdict: 'A medias: incluso los solares mejor valorados se comportan distinto según tu piel, el sudor y las cremas que pongas debajo.', evidence: 'En reseñas independientes de farmacia sobre líderes del mercado conviven valoraciones excelentes con avisos reales de ligero escozor al sudar, olor intenso o bolitas al reaplicar sobre otros sérums.', technique: 'Promesa de comodidad universal que omite el contexto real de uso.', incentive: 'Facilitar la compra evitando mencionar matices sensoriales.' },
  { id: 'yuka', category: 'compras', label: '«Si una app como Yuka le pone un 20/100, mi crema es peligrosa»', badge: 'Reseñas y marketing', verdict: 'Engañoso: una nota baja en apps de escaneo suele mirar ingredientes aislados fuera de contexto, no si el solar es seguro ni si protege bien.', evidence: 'Estas apps penalizan filtros UV por estudios a dosis irreales sin tener en cuenta la concentración segura permitida en Europa ni la eficacia SPF real del producto.', technique: 'Reducir una fórmula compleja a un semáforo simple (rojo/verde).', incentive: 'Retención en apps freemium y recomendación de marcas alternativas.' },
  { id: 'supermercado', category: 'compras', label: '«La crema de 5 € del supermercado protege igual que una de farmacia»', badge: 'Reseñas y marketing', verdict: 'A medias: si ambas cumplen la normativa europea, el SPF mínimo es real; la diferencia suele estar en la textura y la comodidad para usarla a diario.', evidence: 'En Europa cualquier fotoprotector legal pasa los mismos requisitos mínimos de seguridad y SPF. Las fórmulas más avanzadas suelen invertir en texturas más ligeras, mejor cobertura UVA larga y menos escozor ocular.', technique: 'Titular polarizador («barato vs. caro») para generar debate en comentarios.', incentive: 'Clics y retención en comparativas virales de verano.' }
];

export function seedIfEmpty() {
  // Ensure schema has category column on myths if upgrading existing DB
  try { db.exec("ALTER TABLE myths ADD COLUMN category TEXT DEFAULT 'redes'"); } catch { /* already exists */ }

  const m01 = db.prepare("SELECT id FROM products WHERE id = 'M-01'").get();
  if (!m01) {
    db.exec('DELETE FROM products');
    const insP = db.prepare(`
      INSERT OR REPLACE INTO products (id, short_title, name, brand, scenario, spf, uva, batch, payload_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SEED_PRODUCTS) {
      insP.run(p.id, p.shortTitle, p.name, p.brand, p.scenario, p.spf, p.uva, p.batch, JSON.stringify(p));
    }
    db.exec('DELETE FROM users');
    const insU = db.prepare('INSERT INTO users (id, email, password_hash, name, role, company_name, badge_info, active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)');
    for (const u of SEED_USERS) {
      insU.run(u.id, u.email, hashPassword(u.pw), u.name, u.role, u.company_name, u.badge_info);
    }
    db.exec('DELETE FROM reviews_reports');
    const insR = db.prepare(`
      INSERT INTO reviews_reports (product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of SEED_REVIEWS) {
      insR.run(r.product_id, r.product_name, r.company_name, r.author_name, r.author_role, r.skin_type, r.category, r.rating, r.comment, r.company_reply, r.replied_at);
    }
  }

  const toxica = db.prepare("SELECT verdict FROM myths WHERE id = 'toxica'").get();
  const needsMythsRefresh = !toxica || !String(toxica.verdict).startsWith('Falso:');
  if (needsMythsRefresh) {
    db.exec('DELETE FROM myths');
    const insM = db.prepare(`
      INSERT INTO myths (id, category, label, badge, verdict, evidence, technique, incentive)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const m of SEED_MYTHS) {
      insM.run(m.id, m.category, m.label, m.badge, m.verdict, m.evidence, m.technique, m.incentive);
    }
  }

  try { db.exec("ALTER TABLE users ADD COLUMN password_hash TEXT NOT NULL DEFAULT ''"); } catch { /* exists */ }
  try { db.exec('ALTER TABLE users ADD COLUMN active INTEGER NOT NULL DEFAULT 1'); } catch { /* exists */ }

  const hasGrup8 = db.prepare("SELECT COUNT(*) as c FROM users WHERE id = 'u-ona'").get().c;
  if (hasGrup8 === 0) {
    db.exec('DELETE FROM users');
    const insU = db.prepare('INSERT INTO users (id, email, password_hash, name, role, company_name, badge_info, active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)');
    for (const u of SEED_USERS) {
      insU.run(u.id, u.email, hashPassword(u.pw), u.name, u.role, u.company_name, u.badge_info);
    }
    db.exec('DELETE FROM reviews_reports');
    const insR = db.prepare(`
      INSERT INTO reviews_reports (product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of SEED_REVIEWS) {
      insR.run(r.product_id, r.product_name, r.company_name, r.author_name, r.author_role, r.skin_type, r.category, r.rating, r.comment, r.company_reply, r.replied_at);
    }
  }

  const countR = db.prepare('SELECT COUNT(*) as c FROM reviews_reports').get().c;
  if (countR === 0) {
    const insR = db.prepare(`
      INSERT INTO reviews_reports (product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of SEED_REVIEWS) {
      insR.run(r.product_id, r.product_name, r.company_name, r.author_name, r.author_role, r.skin_type, r.category, r.rating, r.comment, r.company_reply, r.replied_at);
    }
  }
}

export function getAllProducts() {
  const rows = db.prepare('SELECT payload_json FROM products ORDER BY rowid ASC').all();
  return rows.map((r) => JSON.parse(r.payload_json));
}

export function upsertProduct(p) {
  db.prepare(`
    INSERT INTO products (id, short_title, name, brand, scenario, spf, uva, batch, payload_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET
      short_title = excluded.short_title,
      name = excluded.name,
      brand = excluded.brand,
      scenario = excluded.scenario,
      spf = excluded.spf,
      uva = excluded.uva,
      batch = excluded.batch,
      payload_json = excluded.payload_json,
      updated_at = CURRENT_TIMESTAMP
  `).run(p.id, p.shortTitle, p.name, p.brand, p.scenario, p.spf, p.uva, p.batch, JSON.stringify(p));
}

export function resetCustomProducts() {
  db.prepare("DELETE FROM products WHERE id NOT IN ('P-01','P-02','P-03','P-04','P-05','P-06')").run();
}

export function getAllMyths() {
  return db.prepare('SELECT id, category, label, badge, verdict, evidence, technique, incentive FROM myths ORDER BY rowid ASC').all();
}

export function logClaimAudit(productName, claimsText, alertsCount) {
  db.prepare('INSERT INTO claim_audits (product_name, claims_text, alerts_count) VALUES (?, ?, ?)').run(
    productName,
    claimsText,
    alertsCount
  );
}

export function getAllUsers(includeInactive = false) {
  const sql = includeInactive
    ? 'SELECT id, email, name, role, company_name, badge_info, active FROM users ORDER BY rowid ASC'
    : 'SELECT id, email, name, role, company_name, badge_info, active FROM users WHERE active = 1 ORDER BY rowid ASC';
  return db.prepare(sql).all();
}

export function getUserById(id) {
  return db.prepare('SELECT id, email, name, role, company_name, badge_info, active FROM users WHERE id = ?').get(id);
}

export function getUserByEmailAndPassword(email, password) {
  const row = db.prepare('SELECT id, email, name, role, company_name, badge_info, active, password_hash FROM users WHERE LOWER(email) = LOWER(?)').get(email);
  if (!row) return null;
  if (!row.active) return { disabled: true };
  if (row.password_hash !== hashPassword(password)) return null;
  const { password_hash, ...safe } = row;
  return safe;
}

export function createUserByAdmin({ email, password, name, role, companyName, licenseNumber }) {
  if (!['admin', 'manager', 'pharmacist', 'company'].includes(role)) {
    return { ok: false, error: 'Rol no válido.' };
  }
  const exists = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)').get(email);
  if (exists) return { ok: false, error: 'Ya existe una cuenta registrada con ese correo.' };

  const id = `u-${Date.now()}`;
  const badge = role === 'admin'
    ? 'Admin VeriSol'
    : role === 'manager'
      ? 'Gestor VeriSol'
      : role === 'company'
        ? `Empresa · ${companyName}`
        : `Farmacéutico · Col. ${licenseNumber || 'Verificado'}`;

  db.prepare('INSERT INTO users (id, email, password_hash, name, role, company_name, badge_info, active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)').run(
    id, email.trim(), hashPassword(password), name.trim(), role, role === 'company' ? companyName.trim() : null, badge
  );
  return { ok: true, user: getUserById(id) };
}

export function toggleUserActive(targetId) {
  if (targetId === 'u-admin') {
    return { ok: false, status: 400, error: 'No se puede desactivar la cuenta principal de Admin VeriSol.' };
  }
  const row = db.prepare('SELECT id, active FROM users WHERE id = ?').get(targetId);
  if (!row) return { ok: false, status: 404, error: 'Cuenta no encontrada.' };
  const nextActive = row.active ? 0 : 1;
  db.prepare('UPDATE users SET active = ? WHERE id = ?').run(nextActive, targetId);
  return { ok: true, active: nextActive };
}

export function deleteUserById(targetId) {
  if (targetId === 'u-admin') {
    return { ok: false, status: 400, error: 'No se puede eliminar la cuenta principal de Admin VeriSol.' };
  }
  const res = db.prepare('DELETE FROM users WHERE id = ?').run(targetId);
  if (res.changes === 0) return { ok: false, status: 404, error: 'Cuenta no encontrada.' };
  return { ok: true };
}

export function registerAccount({ email, password, name, role, companyName, licenseNumber }) {
  if (!['pharmacist', 'company'].includes(role)) {
    return { ok: false, error: 'Solo los farmacéuticos y las empresas necesitan crear cuenta.' };
  }
  const exists = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)').get(email);
  if (exists) return { ok: false, error: 'Ya existe una cuenta registrada con ese correo.' };

  const id = `u-${Date.now()}`;
  const badge = role === 'company' ? `Empresa · ${companyName}` : `Farmacéutico · Col. ${licenseNumber || 'Verificado'}`;
  db.prepare('INSERT INTO users (id, email, password_hash, name, role, company_name, badge_info) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    id, email.trim(), hashPassword(password), name.trim(), role, role === 'company' ? companyName.trim() : null, badge
  );
  return { ok: true, user: getUserById(id) };
}

export function getAllReviewsForModeration() {
  return db.prepare(`
    SELECT id, product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at, created_at
    FROM reviews_reports
    ORDER BY id DESC
  `).all();
}

export function deleteReviewById(reportId) {
  const res = db.prepare('DELETE FROM reviews_reports WHERE id = ?').run(reportId);
  return res.changes > 0;
}

export function createOfficialMyth({ category, label, badge, verdict, evidence, technique, incentive }) {
  const id = `m-${Date.now()}`;
  db.prepare(`
    INSERT INTO myths (id, category, label, badge, verdict, evidence, technique, incentive)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, category || 'redes', label, badge || 'Verificado VeriSol', verdict, evidence, technique, incentive);
  return id;
}

export function getProductById(id) {
  const row = db.prepare('SELECT payload_json FROM products WHERE id = ?').get(id);
  return row ? JSON.parse(row.payload_json) : null;
}

export function deleteProductById(id) {
  const res = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  db.prepare('DELETE FROM reviews_reports WHERE product_id = ?').run(id);
  return res.changes > 0;
}

export function getReviewsByProduct(productId) {
  return db.prepare(`
    SELECT id, product_id, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at, created_at
    FROM reviews_reports
    WHERE product_id = ?
    ORDER BY id DESC
  `).all(productId);
}

export function createReviewReport({ product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment }) {
  const res = db.prepare(`
    INSERT INTO reviews_reports (product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment);
  return Number(res.lastInsertRowid);
}

// Tabla GLOBAL anonimizada: nunca expone ni company_name ni product_name
export function getGlobalAnonymizedReports() {
  return db.prepare(`
    SELECT id, category, skin_type, rating, author_role, comment,
           CASE WHEN company_reply != '' THEN 1 ELSE 0 END as has_reply,
           created_at
    FROM reviews_reports
    ORDER BY id DESC
  `).all();
}

// Tabla PRIVADA de cada empresa: estrictamente filtrada por company_name
export function getCompanyPrivateReports(companyName) {
  return db.prepare(`
    SELECT id, product_id, product_name, company_name, author_name, author_role, skin_type, category, rating, comment, company_reply, replied_at, created_at
    FROM reviews_reports
    WHERE UPPER(company_name) = UPPER(?)
    ORDER BY id DESC
  `).all(companyName);
}

export function replyToCompanyReport(reportId, companyName, replyText) {
  const existing = db.prepare('SELECT id, company_name FROM reviews_reports WHERE id = ?').get(reportId);
  if (!existing) return { ok: false, status: 404, error: 'Reporte no encontrado' };
  if (String(existing.company_name).toUpperCase() !== String(companyName).toUpperCase()) {
    return { ok: false, status: 403, error: 'No tienes permiso para responder reportes de otra empresa' };
  }
  const today = new Date().toISOString().slice(0, 10);
  db.prepare('UPDATE reviews_reports SET company_reply = ?, replied_at = ? WHERE id = ?').run(replyText, today, reportId);
  return { ok: true };
}

seedIfEmpty();
