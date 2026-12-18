import SEED_DATA from './seedData.json';

const STORAGE_KEY = 'verisol_static_db_v4';

const SEED_USERS = [
  { id: 'u-admin', email: 'admin@verisol.muttulab.com', pw: 'verisol2026', name: 'Admin VeriSol', role: 'admin', company_name: null, badge_info: 'Admin VeriSol', active: 1 },
  { id: 'u-manager', email: 'gestor@verisol.muttulab.com', pw: 'verisol2026', name: 'Núria V. (Gestora)', role: 'manager', company_name: null, badge_info: 'Gestora VeriSol', active: 1 },
  { id: 'u-ona', email: 'ona.benfatta@farmacia.verisol', pw: 'farmacia2026', name: 'Ona Benfatta Saiz', role: 'pharmacist', company_name: null, badge_info: 'Farmacéutica · Grup 8', active: 1 },
  { id: 'u-carla', email: 'carla.raurell@soliaderm.verisol', pw: 'empresa2026', name: 'Carla Raurell Pont', role: 'company', company_name: 'SOLIA DERM', badge_info: 'Empresa · SOLIA DERM', active: 1 },
  { id: 'u-elisabeth', email: 'elisabeth.duran@briosport.verisol', pw: 'empresa2026', name: 'Elisabeth Duran Oliveras', role: 'company', company_name: 'BRIOSPORT LAB', badge_info: 'Empresa · BRIOSPORT LAB', active: 1 },
  { id: 'u-raquel', email: 'raquel.rived@alpicare.verisol', pw: 'empresa2026', name: 'Raquel Rived Martin', role: 'company', company_name: 'ALPICARE DERM', badge_info: 'Empresa · ALPICARE DERM', active: 1 }
];

const SEED_REVIEWS = [
  {
    id: 1, product_id: 'M-01', product_name: 'Solia Derm — Fluido Facial Diario Invisible SPF 50+', company_name: 'SOLIA DERM',
    author_name: 'Eric Botello Papell', author_role: 'consumer', skin_type: 'Mixta / grasa', category: 'Textura / Bolitas', rating: 5,
    comment: 'Se absorbe en segundos y no deja nada de brillo para ir a trabajar. Si pongo sérum muy denso debajo hay que esperar 2 minutos para evitar bolitas.',
    company_reply: 'Gracias por tu comentario. Recomendamos dejar absorber el sérum hidratante 1–2 minutos antes de aplicar los dos dedos de fluido para un acabado uniforme.',
    replied_at: '2026-12-18', created_at: '2026-12-18'
  },
  {
    id: 2, product_id: 'M-01', product_name: 'Solia Derm — Fluido Facial Diario Invisible SPF 50+', company_name: 'SOLIA DERM',
    author_name: 'Ona Benfatta Saiz', author_role: 'pharmacist', skin_type: 'Sensible', category: 'Bulo en redes', rating: 5,
    comment: 'Varios pacientes preguntan en farmacia si sus filtros orgánicos son tóxicos por un vídeo viral; explicamos que todos están evaluados y autorizados en la UE.',
    company_reply: '', replied_at: '', created_at: '2026-12-18'
  },
  {
    id: 3, product_id: 'M-02', product_name: 'BrioSport Lab — Gel-Crema Deporte Toque Seco SPF 50', company_name: 'BRIOSPORT LAB',
    author_name: 'Rita Torrent Pons', author_role: 'consumer', skin_type: 'Grasa / acneica', category: 'Tolerancia / Ojos', rating: 4,
    comment: 'Muy buen toque seco saliendo a correr 1 hora. No deja sensación pegajosa, aunque si sudas mucho conviene reaplicar al secarte con toalla.',
    company_reply: '', replied_at: '', created_at: '2026-12-18'
  },
  {
    id: 4, product_id: 'M-03', product_name: 'AlpiCare Derm — Stick Alta Montaña y Nieve SPF 50+', company_name: 'ALPICARE DERM',
    author_name: 'Hassan Adraou Adraou', author_role: 'consumer', skin_type: 'Normal', category: 'Duda de uso', rating: 5,
    comment: 'Muy práctico para llevar en la chaqueta en la nieve y reaplicar en nariz y pómulos sin manchar los guantes. Deja un ligero velo blanco al dar varias pasadas.',
    company_reply: '', replied_at: '', created_at: '2026-12-18'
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
    const editId = body.id ? String(body.id).trim() : '';
    const existingIdx = editId ? db.products.findIndex((p) => p.id === editId) : -1;
    const existing = existingIdx >= 0 ? db.products[existingIdx] : null;
    if (existing && user.role === 'company' && String(existing.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
      return makeRes({ error: 'Solo puedes editar productos de tu propia empresa.' }, 403);
    }

    const name = String(body.name || 'Producto Solar').trim();
    const brand = user.role === 'company'
      ? user.company_name
      : String(body.brand || existing?.companyName || 'Marca socia MuttuLab').trim();
    const skinProfile = String(body.skinProfile || 'Facial · Todo tipo de piel').trim();
    const scenario = String(body.scenario || existing?.scenario || 'Vida diaria');
    const spf = String(body.spf || existing?.spf || 'SPF 50+');
    const uvaCoverage = String(body.uvaCoverage || existing?.uva || 'Amplio espectro UVA/UVB (UVA en círculo)').trim();
    const texture = String(body.texture || existing?.texture || 'Fluido ligero').trim();
    const filtersRaw = String(body.filtersRaw || 'Tinosorb S, Uvinul A Plus').trim();
    const actives = String(body.actives || existing?.actives || 'Vitamina E').trim();
    const doesText = String(body.doesText || '').trim();
    const doesNotText = String(body.doesNotText || '').trim();
    const batchCode = String(body.batch || existing?.batch || 'ML-2026-08').replace(/^Lote\s+/i, '').trim();
    const expiry = String(body.expiry || '09/2028').trim();
    const imageUrl = typeof body.imageUrl === 'string' && body.imageUrl.startsWith('data:image/')
      ? body.imageUrl.slice(0, 120000)
      : (existing?.imageUrl || '');

    const filters = filtersRaw.split(',').map((s) => s.trim()).filter(Boolean).map((fn) => ({
      name: fn, type: 'Filtro UV autorizado UE',
      desc: 'Incluido en el Anexo VI del Reglamento (CE) 1223/2009 dentro de los límites de concentración vigentes en CosIng.'
    }));

    const newId = existing ? existing.id : `M-${Date.now().toString(36).slice(-4).toUpperCase()}`;
    const cleanName = name.includes('—') ? name : `${brand} — ${name}`;
    const shortPart = name.includes('—') ? name.split('—').slice(1).join('—').trim() : name;

    const savedProd = {
      ...(existing || {}),
      id: newId,
      companyName: brand,
      shortTitle: `${brand} · ${shortPart.slice(0, 22)}${shortPart.length > 22 ? '…' : ''}`,
      name: cleanName,
      brand: `${brand} · ${skinProfile}`,
      scenario,
      spf,
      uva: uvaCoverage.slice(0, 34),
      batch: `Lote ${batchCode}`,
      qrVersion: existing?.qrVersion || '',
      imageUrl,
      texture,
      actives,
      tests: [
        { label: 'Estándar UVB / UVA', value: `${spf} · UVA ≥ 1/3`, note: uvaCoverage },
        { label: 'Textura y acabado', value: texture, note: skinProfile },
        { label: 'Activos clave', value: actives.split(',')[0].trim(), note: actives }
      ],
      sensory: existing?.sensory || SEED_DATA.products[0].sensory,
      pharmacy: existing?.pharmacy || [`Perfil recomendado: ${skinProfile}.`, `Escenario ideal: ${scenario}. Textura: ${texture}.`, `Lote ${batchCode} (Cad. ${expiry}).`],
      does: doesText ? doesText.split('\n').map((s) => s.trim()).filter(Boolean) : (existing?.does || [`Filtros UV declarados: ${filtersRaw}.`]),
      doesNot: doesNotText ? doesNotText.split('\n').map((s) => s.trim()).filter(Boolean) : (existing?.doesNot || ['No sustituye sombra, gafas homologadas ni gorra en exposición solar prolongada.']),
      filters: filters.length ? filters : (existing?.filters || SEED_DATA.products[0].filters),
      usage: existing?.usage || SEED_DATA.products[0].usage,
      transparency: [
        ['Referencia / Lote', `${newId} · Lote ${batchCode} · Cad. ${expiry}`],
        ['Certificación', 'Certificado por MuttuLab · Garantía de transparencia'],
        ['Marco legal', 'Reg. (CE) 1223/2009 · Reg. (UE) 655/2013 · AEMPS / Stanpa']
      ]
    };
    if (existingIdx >= 0) db.products[existingIdx] = savedProd;
    else db.products.unshift(savedProd);
    saveDb(db);
    return makeRes({ ok: true, product: savedProd, products: enrichProducts(db) }, existing ? 200 : 201);
  }

  const regenQrMatch = urlPath.match(/^\/api\/products\/([^/]+)\/regenerate-qr$/);
  if (regenQrMatch && method === 'POST') {
    const user = resolveUser();
    if (!user || !['company', 'admin', 'manager'].includes(user.role)) return makeRes({ error: 'Sin permisos para regenerar QR.' }, 403);
    const pid = decodeURIComponent(regenQrMatch[1]);
    const idx = db.products.findIndex((p) => p.id === pid);
    if (idx < 0) return makeRes({ error: 'Producto no encontrado.' }, 404);
    const target = db.products[idx];
    if (user.role === 'company' && String(target.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
      return makeRes({ error: 'Solo puedes regenerar el QR de tus propios productos.' }, 403);
    }
    const qrVersion = `V${Date.now().toString(36).slice(-5).toUpperCase()}`;
    db.products[idx] = { ...target, qrVersion };
    saveDb(db);
    return makeRes({ ok: true, product: db.products[idx], products: enrichProducts(db) });
  }

  const delProdMatch = urlPath.match(/^\/api\/products\/([^/]+)$/);
  if (delProdMatch && method === 'DELETE') {
    const user = resolveUser();
    if (!user || !['company', 'admin', 'manager'].includes(user.role)) return makeRes({ error: 'Sin permisos para eliminar productos.' }, 403);
    const pid = decodeURIComponent(delProdMatch[1]);
    const idx = db.products.findIndex((p) => p.id === pid);
    if (idx < 0) return makeRes({ error: 'Producto no encontrado.' }, 404);
    const target = db.products[idx];
    if (user.role === 'company' && String(target.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
      return makeRes({ error: 'Solo puedes eliminar productos de tu propia empresa.' }, 403);
    }
    db.products.splice(idx, 1);
    db.reviews = db.reviews.filter((r) => r.product_id !== pid);
    saveDb(db);
    return makeRes({ ok: true, products: enrichProducts(db) });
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
