import { useState, useEffect, useMemo } from 'preact/hooks';

const CHALLENGE_STORAGE_KEY = 'verisol_sun_challenge_v1';

const REMINDER_CASES = [
  { id: 'ciudad', label: 'Ciudad / vida diaria', min: 120, note: 'Aplica 2 dedos antes de salir y reaplica cada 2 h si estás en exterior o terraza.' },
  { id: 'playa', label: 'Playa / piscina', min: 80, note: 'Reaplica cada 80 min y siempre al salir del agua o secarte con la toalla.' },
  { id: 'deporte', label: 'Deporte al aire libre', min: 60, note: 'El sudor retira el filtro más rápido: aviso cada 60 min.' },
  { id: 'trabajo', label: 'Trabajo en exterior', min: 120, note: 'Aprovecha cada pausa (2 h) para reaplicar rostro, cuello y antebrazos.' },
  { id: 'nieve', label: 'Nieve / montaña', min: 90, note: 'La nieve refleja hasta un 80 % de UV: reaplica cada 90 min (rostro y labios).' }
];

const DAILY_HABITS = [
  { id: 'crema', label: 'Ponerse crema solar antes de salir a la calle', pts: 25 },
  { id: 'reaplicar', label: 'Recordar reaplicarla cuando sea necesario (cada 2 h / tras baño o sudor)', pts: 25 },
  { id: 'gafas', label: 'Llevar gafas de sol homologadas y gorra', pts: 20 },
  { id: 'sombra', label: 'Buscar la sombra en las horas de mayor intensidad solar (12:00–16:00)', pts: 20 }
];

const DAILY_QUIZZES = [
  {
    day: 1,
    title: 'Día 1 · Regla básica de aplicación',
    question: '¿Cuál es la cantidad orientativa recomendada de fotoprotector para rostro y cuello?',
    options: [
      { id: 'A', text: 'Un guisante pequeño bien extendido.' },
      { id: 'B', text: 'Aproximadamente dos líneas completas de dedo (referencia 2 mg/cm²).' },
      { id: 'C', text: 'Solo una capa fina en la nariz y pómulos.' }
    ],
    correct: 'B',
    explain: 'Aplicar menos de la dosis de referencia reduce de forma muy marcada la protección real respecto al SPF del envase.'
  },
  {
    day: 2,
    title: 'Día 2 · Mitos de verano',
    question: '¿Qué ocurre realmente cuando aparece el llamado «callo solar» (bronceado sin crema)?',
    options: [
      { id: 'A', text: 'La piel queda inmunizada frente al sol el resto del verano.' },
      { id: 'B', text: 'Equivale a un SPF 50 natural.' },
      { id: 'C', text: 'Es una respuesta al daño previo en las células y solo aporta un SPF orientativo de 2 a 4.' }
    ],
    correct: 'C',
    explain: 'El bronceado no es un escudo seguro: el daño UV se acumula en la piel con los años.'
  },
  {
    day: 3,
    title: 'Día 3 · Zonas olvidadas',
    question: '¿Cuál de estas zonas suele olvidarse con más frecuencia al aplicar crema solar?',
    options: [
      { id: 'A', text: 'Orejas, nuca, párpados, labios y dorso de las manos.' },
      { id: 'B', text: 'Solo la frente.' },
      { id: 'C', text: 'Las zonas cubiertas por ropa oscura gruesa.' }
    ],
    correct: 'A',
    explain: 'Orejas, nuca, labios y empeines reciben mucha radiación acumulada y suelen quedar sin cubrir.'
  },
  {
    day: 4,
    title: 'Día 4 · Protectores caseros',
    question: '¿Por qué no es fiable un protector solar casero con aceite de coco y óxido de zinc?',
    options: [
      { id: 'A', text: 'Porque el aceite de coco huele demasiado.' },
      { id: 'B', text: 'Porque sin formulación profesional el filtro forma grumos y deja huecos sin protección real medida.' },
      { id: 'C', text: 'Porque solo funciona en invierno.' }
    ],
    correct: 'B',
    explain: 'Los fotoprotectores regulados en la UE pasan ensayos de eficacia (ISO 24444) y estabilidad homogénea.'
  },
  {
    day: 5,
    title: 'Día 5 · Nieve y montaña',
    question: 'En actividades en la nieve con frío intenso, ¿qué sucede con la radiación UV?',
    options: [
      { id: 'A', text: 'El frío bloquea los rayos UV y no hace falta protegerse.' },
      { id: 'B', text: 'La altitud aumenta la radiación y la nieve fresca puede reflejar hasta un 80 %.' },
      { id: 'C', text: 'Solo hace falta crema si hace más de 20 °C.' }
    ],
    correct: 'B',
    explain: 'La radiación UV no depende de la temperatura térmica; en montaña el riesgo de quemadura es muy elevado.'
  },
  {
    day: 6,
    title: 'Día 6 · Maquillaje con SPF',
    question: '¿El maquillaje con SPF 15 sustituye por sí solo al fotoprotector diario?',
    options: [
      { id: 'A', text: 'Sí, siempre protege exactamente igual.' },
      { id: 'B', text: 'No: normalmente aplicamos 4–6 veces menos base de la cantidad necesaria para alcanzar ese SPF.' },
      { id: 'C', text: 'Sí, si lleva vitamina C.' }
    ],
    correct: 'B',
    explain: 'Conviene aplicar primero un fotoprotector en la dosis adecuada y después el maquillaje.'
  },
  {
    day: 7,
    title: 'Día 7 · Reto semanal',
    question: '¿Sabes identificar cuál de estos consejos sobre protección solar es falso?',
    options: [
      { id: 'A', text: 'Hay que protegerse también los días nublados.' },
      { id: 'B', text: 'Solo hay que ponerse crema cuando vamos a la playa.' },
      { id: 'C', text: 'Hay que reaplicar la crema según las indicaciones del producto y las condiciones de exposición.' }
    ],
    correct: 'B',
    explain: 'La exposición solar ocurre también en la vida diaria, terrazas, deporte al aire libre, trabajo exterior y montaña.'
  }
];

const SEED_RANKING = [
  { name: 'Ona Benfatta Saiz', city: 'Grup 8', points: 480, days: 11, badge: 'Experto en fotoprotección' },
  { name: 'Carla Raurell Pont', city: 'Grup 8', points: 430, days: 10, badge: 'Experto en fotoprotección' },
  { name: 'Elisabeth Duran Oliveras', city: 'Grup 8', points: 390, days: 9, badge: 'Reto completado' },
  { name: 'Raquel Rived Martin', city: 'Grup 8', points: 365, days: 8, badge: 'Reto completado' },
  { name: 'Rita Torrent Pons', city: 'Grup 8', points: 320, days: 7, badge: 'Reto completado' },
  { name: 'Eric Botello Papell', city: 'Grup 8', points: 275, days: 6, badge: 'Piel protegida' },
  { name: 'Hassan Adraou Adraou', city: 'Grup 8', points: 240, days: 5, badge: 'Piel protegida' }
];

const REWARDS = [
  { id: 'r1', pts: 150, title: 'Guía práctica de rutina solar', desc: 'Checklist descargable según tu tipo de piel y escenario (ciudad, deporte, playa, nieve).' },
  { id: 'r2', pts: 350, title: '10 % dto. en marcas socias MuttuLab', desc: 'Código promocional de campaña en fotoprotectores transparentes verificados.' },
  { id: 'r3', pts: 500, title: 'Sorteo mensual de lote solar', desc: 'Participación directa en el sorteo de un pack de fotoprotección facial + corporal.' }
];

function loadChallengeState() {
  try {
    const raw = localStorage.getItem(CHALLENGE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.points === 'number') return parsed;
    }
  } catch { /* ignore */ }
  return {
    alias: '',
    currentDay: 7,
    points: 350,
    completedHabits: ['crema'],
    answeredDays: {},
    claimedRewards: [],
    sharedSocial: false
  };
}

export default function SunChallengeView({ currentUser, socialOrigin = '' }) {
  const [state, setState] = useState(loadChallengeState);
  const [subTab, setSubTab] = useState('hoy');
  const [aliasInput, setAliasInput] = useState('');
  const [selectedDay, setSelectedDay] = useState(7);
  const [feedback, setFeedback] = useState('');
  const [remCaseId, setRemCaseId] = useState('ciudad');
  const [remMinutes, setRemMinutes] = useState(120);
  const [remSec, setRemSec] = useState(0);
  const [remRunning, setRemRunning] = useState(false);
  const [remAlert, setRemAlert] = useState('');
  const [linkCopied, setLinkCopied] = useState('');

  useEffect(() => {
    if (!remRunning || remSec <= 0) return;
    const id = setInterval(() => {
      setRemSec((s) => {
        if (s <= 1) {
          setRemRunning(false);
          setRemAlert('¡Hora de reaplicar tu crema solar! Marca la misión diaria para sumar puntos.');
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('VeriSol · Sun Challenge', { body: '¡Hora de reaplicar tu fotoprotector!' });
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [remRunning, remSec]);

  const activeRemCase = REMINDER_CASES.find((c) => c.id === remCaseId) || REMINDER_CASES[0];

  function selectRemCase(c) {
    setRemCaseId(c.id);
    setRemMinutes(c.min);
  }

  function startCaseReminder() {
    const mins = Math.max(1, Math.min(360, Number(remMinutes) || activeRemCase.min));
    setRemAlert('');
    setRemSec(mins * 60);
    setRemRunning(true);
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    if (!state.completedHabits.includes('reaplicar')) {
      setState((prev) => ({ ...prev, points: prev.points + 15 }));
      setFeedback(`Recordatorio activado (${activeRemCase.label} · ${mins} min). +15 puntos por cuidar tu rutina.`);
    } else {
      setFeedback(`Recordatorio activado para ${activeRemCase.label} (${mins} min).`);
    }
  }

  function formatCountdown(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function copySocialDeepLink(platform) {
    const base = window.location.href.split('?')[0].split('#')[0];
    const url = `${base}?view=reto&from=${platform}`;
    navigator.clipboard?.writeText(url);
    setLinkCopied(`Enlace para ${platform === 'instagram' ? 'Instagram' : 'TikTok'} copiado: ${url}`);
  }

  useEffect(() => {
    try { localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  const playerName = state.alias || currentUser?.name || 'Tú (Participante)';
  const quiz = DAILY_QUIZZES.find((q) => q.day === selectedDay) || DAILY_QUIZZES[DAILY_QUIZZES.length - 1];
  const answered = state.answeredDays[quiz.day];

  const levelInfo = useMemo(() => {
    if (state.points >= 500) return { level: 4, name: 'Embajador VeriSol', next: 700 };
    if (state.points >= 400) return { level: 3, name: 'Experto en fotoprotección', next: 500 };
    if (state.points >= 250) return { level: 2, name: 'Hábito solar activo', next: 400 };
    return { level: 1, name: 'Inicio protegido', next: 250 };
  }, [state.points]);

  const badges = useMemo(() => [
    { id: 'b1', name: 'Piel protegida', desc: 'Alcanza 100 puntos o completa 2 hábitos diarios.', unlocked: state.points >= 100 || state.completedHabits.length >= 2 },
    { id: 'b2', name: 'Reto completado', desc: 'Supera el Día 7 y alcanza 350 puntos.', unlocked: state.points >= 350 },
    { id: 'b3', name: 'Experto en fotoprotección', desc: 'Acierta al menos 2 retos de mitos o supera 400 puntos.', unlocked: state.points >= 400 || Object.values(state.answeredDays).filter((a) => a.correct).length >= 2 },
    { id: 'b4', name: 'Comunidad solar', desc: 'Comparte tu progreso del Sun Challenge en redes.', unlocked: Boolean(state.sharedSocial) }
  ], [state]);

  const ranking = useMemo(() => {
    const myBadge = badges.filter((b) => b.unlocked).slice(-1)[0]?.name || 'Inicio protegido';
    const list = [
      ...SEED_RANKING,
      { name: playerName, city: 'Tu progreso', points: state.points, days: state.currentDay, badge: myBadge, isMe: true }
    ];
    return list.sort((a, b) => b.points - a.points);
  }, [playerName, state.points, state.currentDay, badges]);

  function toggleHabit(habit) {
    const exists = state.completedHabits.includes(habit.id);
    const nextHabits = exists
      ? state.completedHabits.filter((x) => x !== habit.id)
      : [...state.completedHabits, habit.id];
    const delta = exists ? -habit.pts : habit.pts;
    setState((prev) => ({
      ...prev,
      completedHabits: nextHabits,
      points: Math.max(0, prev.points + delta)
    }));
  }

  function answerQuiz(optId) {
    if (answered) return;
    const isCorrect = optId === quiz.correct;
    const bonus = isCorrect ? 50 : 15;
    setState((prev) => ({
      ...prev,
      points: prev.points + bonus,
      currentDay: Math.min(21, Math.max(prev.currentDay, quiz.day + (isCorrect ? 1 : 0))),
      answeredDays: { ...prev.answeredDays, [quiz.day]: { choice: optId, correct: isCorrect } }
    }));
    setFeedback(isCorrect ? `¡Correcto! +50 puntos sumados a tu puntuación.` : `Buen intento (+15 pts por participar). Revisa la explicación debajo.`);
  }

  function saveAlias(e) {
    e.preventDefault();
    if (!aliasInput.trim()) return;
    setState((prev) => ({ ...prev, alias: aliasInput.trim() }));
    setAliasInput('');
    setFeedback('Nombre guardado en el ranking del Sun Challenge.');
  }

  function claimReward(r) {
    if (state.points < r.pts || state.claimedRewards.includes(r.id)) return;
    setState((prev) => ({ ...prev, claimedRewards: [...prev.claimedRewards, r.id] }));
    setFeedback(`¡Recompensa activada: ${r.title}!`);
  }

  function markSharedSocial() {
    if (!state.sharedSocial) {
      setState((prev) => ({ ...prev, sharedSocial: true, points: prev.points + 30 }));
      setFeedback('¡Gracias por compartir! +30 puntos y medalla «Comunidad solar» desbloqueada.');
    }
  }

  const shareText = encodeURIComponent(
    `Llevo ${state.points} puntos en el Sun Challenge (Día ${state.currentDay} de 21) de VeriSol by MuttuLab. ¡Únete al reto de fotoprotección!\n${window.location.href.split('?')[0]}\nSíguenos: @muttulab`
  );
  const progressPct = Math.min(100, Math.round((state.currentDay / 21) * 100));

  return (
    <section class="app-view active">
      <div class="view-header">
        <h1>Sun Challenge · 21 días</h1>
        <p>Un reto diario, tu recordatorio de crema y premios por cuidar tu piel.</p>
      </div>

      {socialOrigin && (
        <div class="auditor-box auditor-ok" style={{ marginBottom: '16px', marginTop: 0 }}>
          <strong>¡Bienvenido desde {socialOrigin === 'tiktok' ? 'TikTok' : socialOrigin === 'instagram' ? 'Instagram' : 'redes sociales'}!</strong>{' '}
          Activa tu recordatorio de crema solar según tu plan de hoy y completa el reto para sumar puntos en tu cuenta.
        </div>
      )}

      {/* CABECERA PROGRESO SUN CHALLENGE */}
      <article class="card challenge-hero">
        <div class="ch-top">
          <div>
            <span class="tag tag-amber">SUN CHALLENGE · NIVEL {levelInfo.level}</span>
            <h2 style={{ margin: '8px 0 2px' }}>Día {state.currentDay} de 21 · {levelInfo.name}</h2>
            <p class="muted" style={{ margin: 0 }}>Participando como <strong>{playerName}</strong></p>
          </div>
          <div class="ch-score-box">
            <strong>{state.points}</strong>
            <span>puntos</span>
          </div>
        </div>

        <div class="ch-progress-wrap">
          <div class="ch-progress-head">
            <span>Progreso del reto ({progressPct} %)</span>
            <span>Siguiente nivel: {levelInfo.next} pts</span>
          </div>
          <div class="sensory-track" style={{ height: '7px' }}>
            <div class="sensory-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {!state.alias && !currentUser && (
          <form onSubmit={saveAlias} class="qr-manual-row" style={{ marginTop: '12px' }}>
            <input
              type="text"
              value={aliasInput}
              onInput={(e) => setAliasInput(e.target.value)}
              placeholder="Elige tu alias para aparecer en el ranking (sin crear cuenta)…"
            />
            <button type="submit" class="btn btn-primary btn-sm">Unirme al ranking</button>
          </form>
        )}
      </article>

      <div class="subtabs" style={{ marginBottom: '20px' }}>
        <button type="button" class={`subtab ${subTab === 'hoy' ? 'active' : ''}`} onClick={() => setSubTab('hoy')}>Reto de hoy</button>
        <button type="button" class={`subtab ${subTab === 'ranking' ? 'active' : ''}`} onClick={() => setSubTab('ranking')}>Ranking y medallas</button>
        <button type="button" class={`subtab ${subTab === 'premios' ? 'active' : ''}`} onClick={() => setSubTab('premios')}>Premios y redes</button>
      </div>

      {feedback && <p class="live-status" style={{ marginBottom: '14px' }}>{feedback}</p>}

      {/* SUBTAB 1: RETO DE HOY (QUIZ + HÁBITOS DIARIOS) */}
      {subTab === 'hoy' && (
        <div class="two-col">
          <article class="card">
            <div class="section-toolbar">
              <div>
                <h2>Reto de hoy</h2>
                <small class="muted">Responde correctamente y suma +50 puntos.</small>
              </div>
              <select
                value={selectedDay}
                onChange={(e) => { setSelectedDay(Number(e.target.value)); setFeedback(''); }}
                style={{ width: 'auto', minWidth: '140px' }}
                aria-label="Elegir día del reto"
              >
                {DAILY_QUIZZES.map((q) => (
                  <option key={q.day} value={q.day}>
                    Día {q.day} {state.answeredDays[q.day] ? '✓' : ''}
                  </option>
                ))}
              </select>
            </div>

            <span class="scan-label">{quiz.title}</span>
            <p class="ch-question">{quiz.question}</p>

            <div class="ch-options">
              {quiz.options.map((opt) => {
                const isSelected = answered?.choice === opt.id;
                const isCorrectOpt = opt.id === quiz.correct;
                let cls = 'ch-opt-btn';
                if (answered) {
                  if (isCorrectOpt) cls += ' is-correct';
                  else if (isSelected && !isCorrectOpt) cls += ' is-wrong';
                }
                return (
                  <button key={opt.id} type="button" class={cls} onClick={() => answerQuiz(opt.id)} disabled={Boolean(answered)}>
                    <span class="ch-opt-letter">{opt.id}</span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div class={`auditor-box ${answered.correct ? 'auditor-ok' : 'auditor-warn'}`} style={{ marginTop: '14px' }}>
                <strong>{answered.correct ? '¡Respuesta correcta!' : `La respuesta correcta es la ${quiz.correct}.`}</strong>
                <p style={{ margin: '4px 0 0' }}>{quiz.explain}</p>
              </div>
            )}
          </article>

          <div class="stack-col">
            <article class="card">
              <h2 class="card-title">Recordatorio de crema según tu caso</h2>
              <p class="muted" style={{ marginBottom: '10px' }}>Elige dónde vas a estar hoy y te avisamos cuándo reaplicar.</p>
              <div class="filter-pills" style={{ marginBottom: '10px' }}>
                {REMINDER_CASES.map((c) => (
                  <button key={c.id} type="button" class={`filter-pill ${remCaseId === c.id ? 'active' : ''}`} onClick={() => selectRemCase(c)}>
                    {c.label}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.86rem', margin: '0 0 12px', color: 'var(--muted)' }}>{activeRemCase.note}</p>

              <div class="control-group" style={{ marginBottom: '12px' }}>
                <label class="field-label">Elige cada cuántos minutos quieres el aviso</label>
                <div class="filter-pills" style={{ alignItems: 'center' }}>
                  {[30, 45, 60, 80, 90, 120].map((m) => (
                    <button key={m} type="button" class={`filter-pill ${Number(remMinutes) === m ? 'active' : ''}`} onClick={() => setRemMinutes(m)}>
                      {m} min
                    </button>
                  ))}
                  <input
                    type="number"
                    min="1"
                    max="360"
                    value={remMinutes}
                    onInput={(e) => setRemMinutes(e.target.value)}
                    style={{ width: '92px', padding: '6px 10px', fontSize: '0.84rem' }}
                    aria-label="Minutos personalizados"
                  />
                </div>
              </div>

              <div class="timer-box" style={{ marginTop: 0 }}>
                <div>
                  <span class="scan-label" style={{ marginBottom: '2px' }}>Próximo aviso ({activeRemCase.label})</span>
                  <div class="timer-readout">
                    {remRunning ? formatCountdown(remSec) : `${Math.max(1, Number(remMinutes) || activeRemCase.min)} min`}
                  </div>
                  {remAlert && <small style={{ color: '#9A3412', fontWeight: 700 }}>{remAlert}</small>}
                </div>
                <div class="action-row" style={{ marginTop: 0 }}>
                  {!remRunning ? (
                    <button type="button" class="btn btn-primary btn-sm" onClick={startCaseReminder}>
                      Activar recordatorio (+15 pts)
                    </button>
                  ) : (
                    <button type="button" class="btn btn-danger-outline btn-sm" onClick={() => { setRemRunning(false); setRemSec(0); }}>
                      Detener
                    </button>
                  )}
                </div>
              </div>
            </article>

            <article class="card">
              <h2 class="card-title">Misiones diarias de fotoprotección</h2>
              <p class="muted" style={{ marginBottom: '14px' }}>Marca los hábitos que has cumplido hoy para sumar puntos extra.</p>
              <div class="stack-col" style={{ gap: '8px' }}>
                {DAILY_HABITS.map((h) => {
                  const isOn = state.completedHabits.includes(h.id);
                  return (
                    <label key={h.id} class={`check-option ${isOn ? 'checked' : ''}`}>
                      <input type="checkbox" checked={isOn} onChange={() => toggleHabit(h)} />
                      <span style={{ flex: 1 }}>{h.label}</span>
                      <strong style={{ color: 'var(--petrol)', whiteSpace: 'nowrap' }}>+{h.pts} pts</strong>
                    </label>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      )}

      {/* SUBTAB 2: RANKING Y MEDALLAS */}
      {subTab === 'ranking' && (
        <div class="stack-col">
          <article class="card">
            <h2 class="card-title">Tus medallas e insignias</h2>
            <div class="badges-grid">
              {badges.map((b) => (
                <div key={b.id} class={`badge-card ${b.unlocked ? 'unlocked' : ''}`}>
                  <span class={`tag ${b.unlocked ? 'tag-petrol' : 'tag-soft'}`}>
                    {b.unlocked ? 'Conseguida' : 'Bloqueada'}
                  </span>
                  <strong>{b.name}</strong>
                  <small class="muted">{b.desc}</small>
                </div>
              ))}
            </div>
          </article>

          <article class="card">
            <h2 class="card-title">Ranking Sun Challenge</h2>
            <div class="transparency-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Participante</th>
                    <th>Progreso</th>
                    <th>Insignia</th>
                    <th>Puntos</th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.map((row, idx) => (
                    <tr key={`${row.name}-${idx}`} class={row.isMe ? 'rank-me-row' : ''}>
                      <td class="col-nowrap" data-label="Posición"><strong>#{idx + 1}</strong></td>
                      <td class="col-nowrap" data-label="Participante">
                        <strong>{row.name}</strong> <small class="muted">· {row.city}</small>
                      </td>
                      <td class="col-nowrap" data-label="Progreso">Día {row.days} / 21</td>
                      <td class="col-nowrap" data-label="Insignia"><span class="tag tag-soft">{row.badge}</span></td>
                      <td class="col-nowrap" data-label="Puntos"><strong>{row.points} pts</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>
      )}

      {/* SUBTAB 3: PREMIOS Y REDES SOCIALES */}
      {subTab === 'premios' && (
        <div class="two-col">
          <article class="card">
            <h2 class="card-title">Premios y sorteos de campaña</h2>
            <p class="muted" style={{ marginBottom: '14px' }}>Canjea tus puntos del Sun Challenge o participa en sorteos de productos.</p>
            <div class="stack-col" style={{ gap: '10px' }}>
              {REWARDS.map((r) => {
                const canClaim = state.points >= r.pts;
                const claimed = state.claimedRewards.includes(r.id);
                return (
                  <div key={r.id} class="reward-item">
                    <div>
                      <span class="tag tag-amber">{r.pts} puntos</span>
                      <strong style={{ display: 'block', marginTop: '6px' }}>{r.title}</strong>
                      <small class="muted">{r.desc}</small>
                    </div>
                    <button
                      type="button"
                      class={`btn btn-sm ${claimed ? 'btn-outline' : canClaim ? 'btn-primary' : 'btn-outline'}`}
                      disabled={!canClaim || claimed}
                      onClick={() => claimReward(r)}
                    >
                      {claimed ? 'Activado ✓' : canClaim ? 'Participar / Canjear' : `Faltan ${r.pts - state.points} pts`}
                    </button>
                  </div>
                );
              })}
            </div>
          </article>

          <article class="card">
            <h2 class="card-title">Retos semanales en redes sociales</h2>
            <p class="muted" style={{ marginBottom: '14px' }}>
              Cada semana publicamos nuevos retos, vídeos explicativos e historias en <strong>Instagram</strong> y <strong>TikTok</strong>. Comparte tu puntuación y suma <strong>+30 puntos</strong>.
            </p>
            <div class="social-share-row" style={{ marginBottom: '16px' }}>
              <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-wa" onClick={markSharedSocial}>Compartir en WhatsApp</a>
              <a href={`https://twitter.com/intent/tweet?text=${shareText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-x" onClick={markSharedSocial}>Compartir en X</a>
              <a href="https://www.instagram.com/muttulab" target="_blank" rel="noopener noreferrer" class="social-btn" onClick={markSharedSocial}>Instagram @muttulab ↗</a>
              <a href="https://www.tiktok.com/@muttulab" target="_blank" rel="noopener noreferrer" class="social-btn" onClick={markSharedSocial}>TikTok @muttulab ↗</a>
            </div>
            <div class="scan-card scan-verdict" style={{ marginBottom: '14px' }}>
              <span class="scan-label">Reto de esta semana en @muttulab</span>
              <p>Graba o comparte tu rutina de los «2 dedos» antes de salir a la calle mencionando <strong>@muttulab</strong> con <strong>#SunChallengeVeriSol</strong>.</p>
            </div>
            <div class="share-block">
              <span class="share-block-title">Enlaces directos para Bio / Stories (Instagram y TikTok)</span>
              <p class="muted" style={{ fontSize: '0.82rem', margin: '0 0 10px' }}>
                Redirige a tus seguidores desde un Reel o Historia directamente a su reto diario y recordatorio de crema:
              </p>
              <div class="action-row" style={{ marginTop: 0 }}>
                <button type="button" class="btn btn-outline btn-sm" onClick={() => copySocialDeepLink('instagram')}>Copiar enlace Instagram</button>
                <button type="button" class="btn btn-outline btn-sm" onClick={() => copySocialDeepLink('tiktok')}>Copiar enlace TikTok</button>
              </div>
              {linkCopied && <p class="live-status">{linkCopied}</p>}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
