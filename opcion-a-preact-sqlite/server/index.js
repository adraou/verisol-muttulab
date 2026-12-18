import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SEED_PRODUCTS,
  getAllProducts,
  getProductById,
  upsertProduct,
  deleteProductById,
  resetCustomProducts,
  getAllMyths,
  logClaimAudit,
  getAllUsers,
  getUserById,
  getUserByEmailAndPassword,
  registerAccount,
  createUserByAdmin,
  toggleUserActive,
  deleteUserById,
  getReviewsByProduct,
  createReviewReport,
  getGlobalAnonymizedReports,
  getCompanyPrivateReports,
  replyToCompanyReport,
  getAllReviewsForModeration,
  deleteReviewById,
  createOfficialMyth
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

const app = new Hono();

app.use('/api/*', cors());

// Helper: resolve logged-in active user (null = anonymous consumer, no account required!)
function resolveUser(c) {
  const uid = c.req.header('x-user-id');
  if (!uid || uid === 'guest') return null;
  const user = getUserById(uid);
  if (!user || !user.active) return null;
  return user;
}

app.get('/api/health', (c) => c.json({ ok: true, stack: 'Hono + Node 24 SQLite' }));

// Auth & Registration (ONLY Pharmacists, Companies, and VeriSol Admin/Manager have accounts)
app.get('/api/auth/accounts', (c) => c.json(getAllUsers(false)));

app.post('/api/auth/login', async (c) => {
  const body = await c.req.json();
  if (body.userId) {
    const user = getUserById(String(body.userId));
    if (!user || !user.active) return c.json({ error: 'Cuenta no disponible o desactivada.' }, 403);
    return c.json({ ok: true, user });
  }
  const user = getUserByEmailAndPassword(String(body.email || ''), String(body.password || ''));
  if (!user) return c.json({ error: 'Correo o contraseña incorrectos.' }, 401);
  if (user.disabled) return c.json({ error: 'Esta cuenta ha sido desactivada por un administrador.' }, 403);
  return c.json({ ok: true, user });
});

app.post('/api/auth/register', async (c) => {
  const body = await c.req.json();
  const email = String(body.email || '').trim();
  const password = String(body.password || '');
  const name = String(body.name || '').trim();
  const role = String(body.role || '');
  const companyName = String(body.companyName || '').trim();
  const licenseNumber = String(body.licenseNumber || '').trim();

  if (!email.includes('@') || password.length < 6 || !name) {
    return c.json({ error: 'Completa nombre, correo válido y contraseña (mín. 6 caracteres).' }, 400);
  }
  if (role === 'company' && !companyName) {
    return c.json({ error: 'Indica el nombre de la empresa.' }, 400);
  }
  const res = registerAccount({ email, password, name, role, companyName, licenseNumber });
  if (!res.ok) return c.json({ error: res.error }, 400);
  return c.json({ ok: true, user: res.user }, 201);
});

app.get('/api/products', (c) => {
  const list = getAllProducts().map((p) => {
    const revs = getReviewsByProduct(p.id);
    const avg = revs.length ? Number((revs.reduce((s, r) => s + r.rating, 0) / revs.length).toFixed(1)) : null;
    return { ...p, reviewCount: revs.length, avgRating: avg };
  });
  return c.json(list);
});

// Public reviews for a product (includes official company reply underneath)
app.get('/api/products/:id/reviews', (c) => {
  const pid = c.req.param('id');
  return c.json(getReviewsByProduct(pid));
});

// Anonymous Consumers (NO account needed!) & Pharmacists can post reviews/ratings
app.post('/api/products/:id/reviews', async (c) => {
  const user = resolveUser(c);
  if (user && user.role === 'company') {
    return c.json({ error: 'Las cuentas de empresa solo pueden responder reseñas, no publicar valoraciones.' }, 403);
  }
  const pid = c.req.param('id');
  const prod = getProductById(pid);
  if (!prod) return c.json({ error: 'Producto no encontrado' }, 404);

  const body = await c.req.json();
  const rating = Math.max(1, Math.min(5, Number(body.rating || 5)));
  const skinType = String(body.skinType || 'Normal').trim();
  const category = String(body.category || 'Bulo en redes').trim();
  const comment = String(body.comment || '').trim();
  const guestAlias = String(body.alias || '').trim();
  if (comment.length < 5) {
    return c.json({ error: 'Escribe un comentario de al menos 5 caracteres.' }, 400);
  }

  const authorName = user ? user.name : (guestAlias || 'Consumidor anónimo');
  const authorRole = user ? user.role : 'consumer';
  const companyName = prod.companyName || prod.brand.split('·')[0].trim();

  const id = createReviewReport({
    product_id: prod.id,
    product_name: prod.name,
    company_name: companyName,
    author_name: authorName,
    author_role: authorRole,
    skin_type: skinType,
    category,
    rating,
    comment
  });

  return c.json({ ok: true, id, reviews: getReviewsByProduct(pid) }, 201);
});

// Reviews are IMMUTABLE for consumers, pharmacists and companies!
// Only VeriSol Admin & Manager can moderate/delete abusive reviews or add official myths
app.get('/api/verisol/reports', (c) => {
  const user = resolveUser(c);
  if (!user || !['admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Acceso exclusivo para Admin y Gestores de VeriSol.' }, 403);
  }
  return c.json(getAllReviewsForModeration());
});

app.delete('/api/verisol/reports/:id', (c) => {
  const user = resolveUser(c);
  if (!user || !['admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Solo Admin y Gestores de VeriSol pueden eliminar reseñas (inmutables para marcas y usuarios).' }, 403);
  }
  const ok = deleteReviewById(Number(c.req.param('id')));
  if (!ok) return c.json({ error: 'Reseña no encontrada.' }, 404);
  return c.json({ ok: true, reports: getAllReviewsForModeration() });
});

app.post('/api/verisol/myths', async (c) => {
  const user = resolveUser(c);
  if (!user || !['admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Solo Admin y Gestores de VeriSol pueden publicar mitos oficiales.' }, 403);
  }
  const body = await c.req.json();
  if (!body.label || !body.verdict) {
    return c.json({ error: 'Completa titular y veredicto.' }, 400);
  }
  const id = createOfficialMyth(body);
  return c.json({ ok: true, id, myths: getAllMyths() }, 201);
});

app.get('/api/verisol/users', (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Solo el Administrador de VeriSol puede consultar el directorio de cuentas.' }, 403);
  }
  return c.json(getAllUsers(true));
});

app.post('/api/verisol/users', async (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Solo el Administrador de VeriSol puede dar de alta cuentas.' }, 403);
  }
  const body = await c.req.json();
  const email = String(body.email || '').trim();
  const password = String(body.password || '');
  const name = String(body.name || '').trim();
  const role = String(body.role || 'manager');
  const companyName = String(body.companyName || '').trim();
  const licenseNumber = String(body.licenseNumber || '').trim();

  if (!email.includes('@') || password.length < 6 || !name) {
    return c.json({ error: 'Completa nombre, correo válido y contraseña (mín. 6 caracteres).' }, 400);
  }
  if (role === 'company' && !companyName) {
    return c.json({ error: 'Indica el nombre de la empresa.' }, 400);
  }
  const res = createUserByAdmin({ email, password, name, role, companyName, licenseNumber });
  if (!res.ok) return c.json({ error: res.error }, 400);
  return c.json({ ok: true, user: res.user, users: getAllUsers(true) }, 201);
});

app.patch('/api/verisol/users/:id/toggle', (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Solo el Administrador de VeriSol puede activar o desactivar cuentas.' }, 403);
  }
  const targetId = c.req.param('id');
  if (targetId === user.id) {
    return c.json({ error: 'No puedes desactivar tu propia cuenta activa.' }, 400);
  }
  const res = toggleUserActive(targetId);
  if (!res.ok) return c.json({ error: res.error }, res.status);
  return c.json({ ok: true, active: res.active, users: getAllUsers(true) });
});

app.delete('/api/verisol/users/:id', (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Solo el Administrador de VeriSol puede eliminar cuentas.' }, 403);
  }
  const targetId = c.req.param('id');
  if (targetId === user.id) {
    return c.json({ error: 'No puedes eliminar tu propia cuenta activa.' }, 400);
  }
  const res = deleteUserById(targetId);
  if (!res.ok) return c.json({ error: res.error }, res.status);
  return c.json({ ok: true, users: getAllUsers(true) });
});

// Global anonymized table: NO company_name, NO product_name
app.get('/api/reports/global', (c) => {
  return c.json(getGlobalAnonymizedReports());
});

// Company PRIVATE table: strictly scoped to the logged-in company
app.get('/api/company/reports', (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'company' || !user.company_name) {
    return c.json({ error: 'Acceso restringido a cuentas de empresa.' }, 403);
  }
  return c.json({
    company: user.company_name,
    reports: getCompanyPrivateReports(user.company_name)
  });
});

// Company official reply under a user critique (strictly own company only)
app.post('/api/company/reports/:id/reply', async (c) => {
  const user = resolveUser(c);
  if (!user || user.role !== 'company' || !user.company_name) {
    return c.json({ error: 'Solo cuentas de empresa pueden responder.' }, 403);
  }
  const id = Number(c.req.param('id'));
  const body = await c.req.json();
  const reply = String(body.reply || '').trim();
  if (reply.length < 4) return c.json({ error: 'Escribe una respuesta válida.' }, 400);

  const res = replyToCompanyReport(id, user.company_name, reply);
  if (!res.ok) return c.json({ error: res.error }, res.status);
  return c.json({ ok: true, reports: getCompanyPrivateReports(user.company_name) });
});

app.post('/api/products', async (c) => {
  const user = resolveUser(c);
  if (!user || !['company', 'admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Solo cuentas de empresa o VeriSol pueden gestionar fichas.' }, 403);
  }
  const body = await c.req.json();
  const editId = body.id ? String(body.id).trim() : '';
  const existing = editId ? getProductById(editId) : null;
  if (existing && user.role === 'company' && String(existing.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
    return c.json({ error: 'Solo puedes editar productos de tu propia empresa.' }, 403);
  }
  const name = String(body.name || existing?.name || 'Producto Solar Demo').trim();
  const brand = user.role === 'company'
    ? user.company_name
    : String(body.brand || existing?.companyName || 'Marca socia MuttuLab').trim();
  const skinProfile = String(body.skinProfile || 'Facial · Todo tipo de piel').trim();
  const scenario = String(body.scenario || existing?.scenario || 'Vida diaria');
  const spf = String(body.spf || existing?.spf || 'SPF 50+');
  const uvaCoverage = String(body.uvaCoverage || existing?.uva || 'Amplio espectro UVA/UVB (UVA en círculo)').trim();
  const texture = String(body.texture || existing?.texture || 'Fluido ligero de rápida absorción').trim();
  const filtersRaw = String(body.filtersRaw || 'Tinosorb S, Uvinul A Plus').trim();
  const actives = String(body.actives || existing?.actives || 'Vitamina E, Ácido Hialurónico').trim();
  const doesText = String(body.doesText || `Protección cosmética ${spf} adaptada a ${scenario.toLowerCase()}.`).trim();
  const doesNotText = String(body.doesNotText || 'No es «pantalla total» ni dura todo el día sin reaplicar.').trim();
  const batchCode = String(body.batch || existing?.batch || 'ML-2026-08').replace(/^Lote\s+/i, '').trim();
  const expiry = String(body.expiry || '09/2028').trim();
  const imageUrl = typeof body.imageUrl === 'string' && body.imageUrl.startsWith('data:image/')
    ? body.imageUrl.slice(0, 120000)
    : (existing?.imageUrl || '');
  const claimsText = String(body.claimsText || '');
  const alertsCount = Number(body.alertsCount || 0);

  // Build neutral EU filter list from comma-separated input
  const filters = filtersRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((fn) => ({
      name: fn,
      type: 'Filtro UV autorizado UE',
      desc: 'Incluido en el Anexo VI del Reglamento (CE) 1223/2009 dentro de los límites de concentración vigentes en CosIng.'
    }));

  const newId = existing ? existing.id : `M-${Date.now().toString(36).slice(-4).toUpperCase()}`;
  const cleanName = name.includes('—') ? name : `${brand} — ${name}`;
  const shortPart = name.includes('—') ? name.split('—').slice(1).join('—').trim() : name;

  const customProd = {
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
      { label: 'Protección UVB / UVA', value: spf, note: uvaCoverage },
      { label: 'Textura y acabado', value: texture, note: skinProfile },
      { label: 'Activos complementarios', value: `Lote ${batchCode}`, note: actives }
    ],
    sensory: SEED_PRODUCTS[0].sensory,
    pharmacy: [
      `Perfil recomendado: ${skinProfile}.`,
      `Escenario ideal: ${scenario}. Textura: ${texture}.`,
      `Lote ${batchCode} (Cad. ${expiry}) · Alegaciones auditadas bajo Reg. (UE) 655/2013.`
    ],
    does: [
      doesText,
      `Filtros UV declarados: ${filtersRaw}.`,
      `Activos complementarios: ${actives}.`
    ],
    doesNot: [
      doesNotText,
      'No sustituye medidas físicas (sombra, gafas homologadas o gorra) en exposición prolongada.'
    ],
    filters: filters.length ? filters : SEED_PRODUCTS[0].filters,
    usage: SEED_PRODUCTS[0].usage,
    transparency: [
      ['Lote y caducidad', `${batchCode} · Cad. ${expiry} (Datos de demostración)`],
      ['Cobertura declarada', uvaCoverage],
      ['Persistencia', 'Guardado en SQLite (server/verisol.db)'],
      ['Marco legal', 'Reg. (CE) 1223/2009 · Reg. (UE) 655/2013 · AEMPS / Stanpa']
    ]
  };

  upsertProduct(customProd);
  if (claimsText) logClaimAudit(`${brand} — ${name}`, claimsText, alertsCount);

  return c.json({ ok: true, product: customProd, products: getAllProducts() }, 201);
});

app.post('/api/products/:id/regenerate-qr', (c) => {
  const user = resolveUser(c);
  if (!user || !['company', 'admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Sin permisos para regenerar el QR.' }, 403);
  }
  const pid = c.req.param('id');
  const existing = getProductById(pid);
  if (!existing) return c.json({ error: 'Producto no encontrado.' }, 404);
  if (user.role === 'company' && String(existing.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
    return c.json({ error: 'Solo puedes regenerar el QR de tus propios productos.' }, 403);
  }
  const updated = { ...existing, qrVersion: `V${Date.now().toString(36).slice(-5).toUpperCase()}` };
  upsertProduct(updated);
  return c.json({ ok: true, product: updated, products: getAllProducts() });
});

app.delete('/api/products/:id', (c) => {
  const user = resolveUser(c);
  if (!user || !['company', 'admin', 'manager'].includes(user.role)) {
    return c.json({ error: 'Sin permisos para eliminar productos.' }, 403);
  }
  const pid = c.req.param('id');
  if (pid === 'custom') {
    resetCustomProducts();
    return c.json({ ok: true, products: getAllProducts() });
  }
  const existing = getProductById(pid);
  if (!existing) return c.json({ error: 'Producto no encontrado.' }, 404);
  if (user.role === 'company' && String(existing.companyName || '').toUpperCase() !== String(user.company_name || '').toUpperCase()) {
    return c.json({ error: 'Solo puedes eliminar productos de tu propia empresa.' }, 403);
  }
  deleteProductById(pid);
  return c.json({ ok: true, products: getAllProducts() });
});

app.get('/api/myths', (c) => c.json(getAllMyths()));

// Serve built Preact frontend in production mode
if (fs.existsSync(DIST_DIR)) {
  app.use('/*', serveStatic({ root: './dist' }));
}

const PORT = Number(process.env.PORT || 3001);
serve({ fetch: app.fetch, port: PORT, hostname: '127.0.0.1' }, () => {
  console.log(`VeriSol API + SQLite activa en http://127.0.0.1:${PORT}`);
});
