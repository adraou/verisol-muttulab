import SEED_DATA from './seedData.json';

const STORAGE_KEY = 'verisol_static_db_v1';

const SEED_USERS = [
  { id: 'u-admin', email: 'admin@verisol.muttulab.com', pw: 'verisol2026', name: 'Admin VeriSol', role: 'admin', company_name: null, badge_info: 'Admin VeriSol', active: 1 },
  { id: 'u-manager', email: 'gestor@verisol.muttulab.com', pw: 'verisol2026', name: 'Gestor VeriSol', role: 'manager', company_name: null, badge_info: 'Gestor VeriSol', active: 1 },
  { id: 'u-pharm', email: 'marc.farmacia@cofb.cat', pw: 'farmacia2026', name: 'Marc Soler', role: 'pharmacist', company_name: null, badge_info: 'Farmacéutico · Col. 18422', active: 1 },
  { id: 'u-isdin', email: 'equipo@isdin.demo', pw: 'empresa2026', name: 'Equipo ISDIN', role: 'company', company_name: 'ISDIN', badge_info: 'Empresa · ISDIN', active: 1 },
  { id: 'u-heliocare', email: 'equipo@heliocare.demo', pw: 'empresa2026', name: 'Equipo Heliocare', role: 'company', company_name: 'HELIOCARE', badge_info: 'Empresa · HELIOCARE', active: 1 },
  { id: 'u-lrp', email: 'equipo@lrp.demo', pw: 'empresa2026', name: 'Equipo La Roche-Posay', role: 'company', company_name: 'LA ROCHE-POSAY', badge_info: 'Empresa · LA ROCHE-POSAY', active: 1 },
  { id: 'u-avene', email: 'equipo@avene.demo', pw: 'empresa2026', name: 'Equipo Avène', role: 'company', company_name: 'AVÈNE', badge_info: 'Empresa · AVÈNE', active: 1 },
  { id: 'u-eucerin', email: 'equipo@eucerin.demo', pw: 'empresa2026', name: 'Equipo Eucerin', role: 'company', company_name: 'EUCERIN', badge_info: 'Empresa · EUCERIN', active: 1 },
  { id: 'u-garnier', email: 'equipo@garnier.demo', pw: 'empresa2026', name: 'Equipo Garnier', role: 'company', company_name: 'GARNIER DELIAL', badge_info: 'Empresa · GARNIER DELIAL', active: 1 }
];

const SEED_REVIEWS = [
  {
    id: 1, product_id: 'P-01', product_name: 'ISDIN — Fotoprotector Fusion Water Magic SPF 50', company_name: 'ISDIN',
    author_name: 'Elena G.', author_role: 'consumer', skin_type: 'Mixta / grasa', category: 'Tolerancia / Ojos', rating: 4,
    comment: 'Muy cómodo para diario, pero si sudo mucho corriendo me escuece ligeramente en un ojo al reaplicar.',
    company_reply: 'Gracias por compartirlo. Aunque está testado bajo control oftalmológico, el sudor intenso puede arrastrar producto al borde lagrimal; recomendamos evitar la línea directa del párpado o usar un stick en la frente al hacer deporte.',
    replied_at: '2026-12-15', created_at: '2026-12-14'
  },
  {
    id: 2, product_id: 'P-01', product_name: 'ISDIN — Fotoprotector Fusion Water Magic SPF 50', company_name: 'ISDIN',
    author_name: 'Marc Soler', author_role: 'pharmacist', skin_type: 'Sensible', category: 'Bulo en redes', rating: 5,
    comment: 'En mostrador varios pacientes preguntan por un vídeo viral que dice que los filtros orgánicos de esta fórmula «penetran y son tóxicos».',
    company_reply: '', replied_at: '', created_at: '2026-12-15'
  },
  {
    id: 3, product_id: 'P-02', product_name: 'HELIOCARE — 360° Gel Oil-Free SPF 50', company_name: 'HELIOCARE',
    author_name: 'Carlos R.', author_role: 'consumer', skin_type: 'Grasa / acneica', category: 'Textura / Bolitas', rating: 4,
    comment: 'Controla muy bien los brillos, pero si aplico sérum debajo me hace alguna bolita y el perfume se nota bastante.',
    company_reply: '', replied_at: '', created_at: '2026-12-15'
  },
  {
    id: 4, product_id: 'P-03', product_name: 'LA ROCHE-POSAY — Anthelios UVMune 400 Fluido Invisible SPF 50+', company_name: 'LA ROCHE-POSAY',
    author_name: 'Marc Soler', author_role: 'pharmacist', skin_type: 'Normal', category: 'Bulo en redes', rating: 5,
    comment: 'Bulo en TikTok afirmando que «como es fluido invisible no protege frente al UVA largo». Conviene reforzar la explicación del filtro Mexoryl 400.',
    company_reply: 'Correcto: la transparencia cosmética no reduce la cobertura. UVMune 400 incorpora Mexoryl 400 autorizado en la UE para cubrir el rango UVA ultra-largo (380–400 nm).',
    replied_at: '2026-12-16', created_at: '2026-12-16'
  }
];

let useStaticMode = null;

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.users)) {
        return parsed;
      }
    }
  } catch { /* ignore */ }
  const fresh = {
    products: JSON.parse(JSON.stringify(SEED_DATA.products)),
    myths: JSON.parse(JSON.stringify(SEED_DATA.myths)),
    users: JSON.parse(JSON.stringify(SEED_USERS)),
    reviews: JSON.parse(JSON.stringify(SEED_REVIEWS)),
    nextReviewId: 5
  };
  saveDb(fresh);
  return fresh;
}

function saveDb(db) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch { /* ignore */ }
}

function stripPw(u) {
  if (!u) return null;
  const { pw, ...safe } = u;
  return safe;
}

function makeRes(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data
  };
}

async function detectBackend() {
  if (useStaticMode !== null) return useStaticMode;
  // On GitHub Pages or file://, skip network probe and go straight to static localStorage mode
  if (window.location.hostname.endsWith('github.io') || window.location.protocol === 'file:') {
    useStaticMode = true;
    return true;
  }
  try {
    const r = await fetch('/api/health');
    const ct = r.headers.get('content-type') || '';
    useStaticMode = !(r.ok && ct.includes('application/json'));
  } catch {
    useStaticMode = true;
  }
  return useStaticMode;
}

function enrichProducts(db) {
  return db.products.map((p) => {
    const revs = db.reviews.filter((r) => r.product_id === p.id);
    const avg = revs.length ? Number((revs.reduce((s, r) => s + r.rating, 0) / revs.length).toFixed(1)) : null;
    return { ...p, reviewCount: revs.length, avgRating: avg };
  });
}

function handleStaticApi(urlPath, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = options.headers || {};
  const uid = headers['X-User-Id'] || headers['x-user-id'] || 'guest';
  const body = options.body ? JSON.parse(options.body) : {};
  const db = loadDb();

  const resolveUser = () => {
    if (!uid || uid === 'guest') return null;
    const u = db.users.find((x) => x.id === uid);
    return u && u.active ? stripPw(u) : null;
  };

  if (urlPath === '/api/auth/accounts' && method === 'GET') {
    return makeRes(db.users.filter((u) => u.active).map(stripPw));
  }

  if (urlPath === '/api/auth/login' && method === 'POST') {
    if (body.userId) {
      const u = db.users.find((x) => x.id === String(body.userId));
      if (!u || !u.active) return makeRes({ error: 'Cuenta no disponible o desactivada.' }, 403);
      return makeRes({ ok: true, user: stripPw(u) });
    }
    const u = db.users.find((x) => x.email.toLowerCase() === String(body.email || '').trim().toLowerCase());
    if (!u || u.pw !== String(body.password || '')) return makeRes({ error: 'Correo o contraseña incorrectos.' }, 401);
    if (!u.active) return makeRes({ error: 'Esta cuenta ha sido desactivada por un administrador.' }, 403);
    return makeRes({ ok: true, user: stripPw(u) });
  }

  if (urlPath === '/api/auth/register' && method === 'POST') {
    const role = String(body.role || '');
    if (!['pharmacist', 'company'].includes(role)) return makeRes({ error: 'Solo farmacéuticos y empresas necesitan cuenta.' }, 400);
    const email = String(body.email || '').trim();
    const pw = String(body.password || '');
    const name = String(body.name || '').trim();
    const companyName = String(body.companyName || '').trim();
    const licenseNumber = String(body.licenseNumber || '').trim();
    if (!email.includes('@') || pw.length < 6 || !name) return makeRes({ error: 'Completa nombre, correo válido y contraseña (mín. 6 caracteres).' }, 400);
    if (role === 'company' && !companyName) return makeRes({ error: 'Indica el nombre de la empresa.' }, 400);
    if (db.users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return makeRes({ error: 'Ya existe una cuenta registrada con ese correo.' }, 400);
    const nu = {
      id: `u-${Date.now()}`, email, pw, name, role,
      company_name: role === 'company' ? companyName : null,
      badge_info: role === 'company' ? `Empresa · ${companyName}` : `Farmacéutico · Col. ${licenseNumber || 'Verificado'}`,
      active: 1
    };
    db.users.push(nu);
    saveDb(db);
    return makeRes({ ok: true, user: stripPw(nu) }, 201);
  }

  if (urlPath === '/api/products' && method === 'GET') {
    return makeRes(enrichProducts(db));
  }

  if (urlPath === '/api/products' && method === 'POST') {
    const user = resolveUser();
    if (!user || !['company', 'admin', 'manager'].includes(user.role)) return makeRes({ error: 'Solo cuentas de empresa o VeriSol pueden gestionar fichas.' }, 403);
    const name = String(body.name || 'Producto Solar').trim();
    const brand = user.company_name || String(body.brand || 'Marca socia MuttuLab').trim();
    const skinProfile = String(body.skinProfile || 'Facial · Todo tipo de piel').trim();
    const scenario = String(body.scenario || 'Vida diaria');
    const spf = String(body.spf || 'SPF 50+');
    const uvaCoverage = String(body.uvaCoverage || 'Amplio espectro UVA/UVB (UVA en círculo)').trim();
    const texture = String(body.texture || 'Fluido ligero').trim();
    const filtersRaw = String(body.filtersRaw || 'Tinosorb S, Uvinul A Plus').trim();
    const actives = String(body.actives || 'Vitamina E').trim();
    const doesText = String(body.doesText || '').trim();
    const doesNotText = String(body.doesNotText || '').trim();
    const batchCode = String(body.batch || 'ML-2026-08').trim();
    const expiry = String(body.expiry || '09/2028').trim();
    const imageUrl = typeof body.imageUrl === 'string' && body.imageUrl.startsWith('data:image/') ? body.imageUrl.slice(0, 120000) : '';

    const filters = filtersRaw.split(',').map((s) => s.trim()).filter(Boolean).map((fn) => ({
      name: fn, type: 'Filtro UV autorizado UE',
      desc: 'Incluido en el Anexo VI del Reglamento (CE) 1223/2009 dentro de los límites de concentración vigentes en CosIng.'
    }));

    const customProd = {
      id: 'custom', companyName: brand,
      shortTitle: `${brand} · ${name.slice(0, 20)}${name.length > 20 ? '…' : ''}`,
      name: `${brand} — ${name}`, brand: `${brand} · ${skinProfile}`,
      scenario, spf, uva: 'UVA / Amplio espectro', batch: `Lote ${batchCode}`,
      imageUrl, texture, actives,
      tests: [
        { label: 'Estándar UVB / UVA', value: 'UVA en círculo · ISO 24444', note: uvaCoverage },
        { label: 'Textura y acabado', value: texture, note: skinProfile },
        { label: 'Activos clave', value: actives.split(',')[0].trim(), note: actives }
      ],
      sensory: SEED_DATA.products[0].sensory,
      pharmacy: [`Perfil recomendado: ${skinProfile}.`, `Escenario ideal: ${scenario}. Textura: ${texture}.`, `Lote ${batchCode} (Cad. ${expiry}).`],
      does: [doesText, `Filtros UV declarados: ${filtersRaw}.`, `Activos complementarios: ${actives}.`],
      doesNot: [doesNotText, 'No sustituye sombra, gafas homologadas ni gorra en exposición solar prolongada.'],
      filters: filters.length ? filters : SEED_DATA.products[0].filters,
      usage: SEED_DATA.products[0].usage,
      transparency: [
        ['Lote y caducidad', `${batchCode} · Cad. ${expiry}`],
        ['Cobertura declarada', uvaCoverage],
        ['Almacenamiento', 'Guardado en navegador (GitHub Pages estático)'],
        ['Marco legal', 'Reg. (CE) 1223/2009 · Reg. (UE) 655/2013 · AEMPS / Stanpa']
      ]
    };
    const idx = db.products.findIndex((p) => p.id === 'custom');
    if (idx >= 0) db.products[idx] = customProd; else db.products.unshift(customProd);
    saveDb(db);
    return makeRes({ ok: true, product: customProd, products: enrichProducts(db) }, 201);
  }

  const revMatch = urlPath.match(/^\/api\/products\/([^/]+)\/reviews$/);
  if (revMatch && method === 'GET') {
    const pid = decodeURIComponent(revMatch[1]);
    return makeRes(db.reviews.filter((r) => r.product_id === pid).sort((a, b) => b.id - a.id));
  }
  if (revMatch && method === 'POST') {
    const user = resolveUser();
    if (user && user.role === 'company') return makeRes({ error: 'Las cuentas de empresa solo pueden responder reseñas.' }, 403);
    const pid = decodeURIComponent(revMatch[1]);
    const prod = db.products.find((p) => p.id === pid);
    if (!prod) return makeRes({ error: 'Producto no encontrado' }, 404);
    const comment = String(body.comment || '').trim();
    if (comment.length < 5) return makeRes({ error: 'Escribe un comentario de al menos 5 caracteres.' }, 400);
    const nr = {
      id: db.nextReviewId++,
      product_id: prod.id,
      product_name: prod.name,
      company_name: prod.companyName || prod.brand.split('·')[0].trim(),
      author_name: user ? user.name : (String(body.alias || '').trim() || 'Consumidor anónimo'),
      author_role: user ? user.role : 'consumer',
      skin_type: String(body.skinType || 'Normal').trim(),
      category: String(body.category || 'Bulo en redes').trim(),
      rating: Math.max(1, Math.min(5, Number(body.rating || 5))),
      comment,
      company_reply: '',
      replied_at: '',
      created_at: new Date().toISOString().slice(0, 10)
    };
    db.reviews.unshift(nr);
    saveDb(db);
    return makeRes({ ok: true, id: nr.id, reviews: db.reviews.filter((r) => r.product_id === pid).sort((a, b) => b.id - a.id) }, 201);
  }

  if (urlPath === '/api/reports/global' && method === 'GET') {
    return makeRes(db.reviews.map((r) => ({
      id: r.id, category: r.category, skin_type: r.skin_type, rating: r.rating,
      author_role: r.author_role, comment: r.comment, has_reply: r.company_reply ? 1 : 0, created_at: r.created_at
    })));
  }

  if (urlPath === '/api/company/reports' && method === 'GET') {
    const user = resolveUser();
    if (!user || user.role !== 'company' || !user.company_name) return makeRes({ error: 'Acceso restringido a empresas.' }, 403);
    const reps = db.reviews.filter((r) => String(r.company_name).toUpperCase() === user.company_name.toUpperCase());
    return makeRes({ company: user.company_name, reports: reps });
  }

  const replyMatch = urlPath.match(/^\/api\/company\/reports\/(\d+)\/reply$/);
  if (replyMatch && method === 'POST') {
    const user = resolveUser();
    if (!user || user.role !== 'company' || !user.company_name) return makeRes({ error: 'Solo cuentas de empresa pueden responder.' }, 403);
    const id = Number(replyMatch[1]);
    const item = db.reviews.find((r) => r.id === id);
    if (!item) return makeRes({ error: 'Reporte no encontrado' }, 404);
    if (String(item.company_name).toUpperCase() !== user.company_name.toUpperCase()) return makeRes({ error: 'Sin permiso para otra empresa.' }, 403);
    item.company_reply = String(body.reply || '').trim();
    item.replied_at = new Date().toISOString().slice(0, 10);
    saveDb(db);
    return makeRes({ ok: true, reports: db.reviews.filter((r) => String(r.company_name).toUpperCase() === user.company_name.toUpperCase()) });
  }

  if (urlPath === '/api/myths' && method === 'GET') {
    return makeRes(db.myths);
  }

  if (urlPath === '/api/verisol/reports' && method === 'GET') {
    const user = resolveUser();
    if (!user || !['admin', 'manager'].includes(user.role)) return makeRes({ error: 'Acceso exclusivo VeriSol.' }, 403);
    return makeRes(db.reviews);
  }

  const delRepMatch = urlPath.match(/^\/api\/verisol\/reports\/(\d+)$/);
  if (delRepMatch && method === 'DELETE') {
    const user = resolveUser();
    if (!user || !['admin', 'manager'].includes(user.role)) return makeRes({ error: 'Solo Admin y Gestores pueden eliminar reseñas.' }, 403);
    const id = Number(delRepMatch[1]);
    db.reviews = db.reviews.filter((r) => r.id !== id);
    saveDb(db);
    return makeRes({ ok: true, reports: db.reviews });
  }

  if (urlPath === '/api/verisol/myths' && method === 'POST') {
    const user = resolveUser();
    if (!user || !['admin', 'manager'].includes(user.role)) return makeRes({ error: 'Acceso exclusivo VeriSol.' }, 403);
    const nm = {
      id: `m-${Date.now()}`, category: body.category || 'redes', label: body.label,
      badge: body.badge || 'Verificado VeriSol', verdict: body.verdict, evidence: body.evidence || '',
      technique: body.technique || '', incentive: body.incentive || ''
    };
    db.myths.push(nm);
    saveDb(db);
    return makeRes({ ok: true, id: nm.id, myths: db.myths }, 201);
  }

  if (urlPath === '/api/verisol/users' && method === 'GET') {
    const user = resolveUser();
    if (!user || user.role !== 'admin') return makeRes({ error: 'Solo Admin VeriSol.' }, 403);
    return makeRes(db.users.map(stripPw));
  }

  if (urlPath === '/api/verisol/users' && method === 'POST') {
    const user = resolveUser();
    if (!user || user.role !== 'admin') return makeRes({ error: 'Solo Admin VeriSol.' }, 403);
    const role = String(body.role || 'manager');
    const email = String(body.email || '').trim();
    const pw = String(body.password || '');
    const name = String(body.name || '').trim();
    const companyName = String(body.companyName || '').trim();
    const licenseNumber = String(body.licenseNumber || '').trim();
    if (!email.includes('@') || pw.length < 6 || !name) return makeRes({ error: 'Completa nombre, correo y contraseña.' }, 400);
    if (db.users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return makeRes({ error: 'Correo ya registrado.' }, 400);
    const badge = role === 'admin' ? 'Admin VeriSol' : role === 'manager' ? 'Gestor VeriSol' : role === 'company' ? `Empresa · ${companyName}` : `Farmacéutico · Col. ${licenseNumber || 'Verificado'}`;
    const nu = { id: `u-${Date.now()}`, email, pw, name, role, company_name: role === 'company' ? companyName : null, badge_info: badge, active: 1 };
    db.users.push(nu);
    saveDb(db);
    return makeRes({ ok: true, user: stripPw(nu), users: db.users.map(stripPw) }, 201);
  }

  const toggleUserMatch = urlPath.match(/^\/api\/verisol\/users\/([^/]+)\/toggle$/);
  if (toggleUserMatch && method === 'PATCH') {
    const user = resolveUser();
    if (!user || user.role !== 'admin') return makeRes({ error: 'Solo Admin VeriSol.' }, 403);
    const tid = decodeURIComponent(toggleUserMatch[1]);
    if (tid === 'u-admin' || tid === user.id) return makeRes({ error: 'No puedes desactivar esta cuenta.' }, 400);
    const target = db.users.find((x) => x.id === tid);
    if (!target) return makeRes({ error: 'Cuenta no encontrada.' }, 404);
    target.active = target.active ? 0 : 1;
    saveDb(db);
    return makeRes({ ok: true, active: target.active, users: db.users.map(stripPw) });
  }

  const delUserMatch = urlPath.match(/^\/api\/verisol\/users\/([^/]+)$/);
  if (delUserMatch && method === 'DELETE') {
    const user = resolveUser();
    if (!user || user.role !== 'admin') return makeRes({ error: 'Solo Admin VeriSol.' }, 403);
    const tid = decodeURIComponent(delUserMatch[1]);
    if (tid === 'u-admin' || tid === user.id) return makeRes({ error: 'No puedes eliminar esta cuenta.' }, 400);
    db.users = db.users.filter((x) => x.id !== tid);
    saveDb(db);
    return makeRes({ ok: true, users: db.users.map(stripPw) });
  }

  return makeRes({ error: 'Ruta no soportada en modo estático.' }, 404);
}

export async function apiFetch(urlPath, options = {}) {
  const isStatic = await detectBackend();
  if (isStatic) {
    return handleStaticApi(urlPath, options);
  }
  return fetch(urlPath, options);
}
