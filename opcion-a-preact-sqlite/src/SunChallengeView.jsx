import { useState, useEffect, useMemo } from 'preact/hooks';

const CHALLENGE_STORAGE_KEY = 'verisol_sun_challenge_v1';

const CONTENT = {
  es: {
    h1: 'Sun Challenge · 21 días',
    sub: 'Un reto diario, tu recordatorio de crema y premios por cuidar tu piel.',
    welcomeFrom: (src) => `¡Bienvenido desde ${src}! Activa tu recordatorio de crema solar y completa el reto de hoy para sumar puntos.`,
    levelTag: (n) => `SUN CHALLENGE · NIVEL ${n}`,
    dayOf: (d) => `Día ${d} de 21`,
    participatingAs: 'Participando como',
    youDefault: 'Tú (Participante)',
    ptsLabel: 'puntos',
    progress: (p) => `Progreso del reto (${p} %)`,
    nextLevel: (n) => `Siguiente nivel: ${n} pts`,
    aliasPh: 'Elige tu alias para aparecer en el ranking (sin crear cuenta)…',
    joinRank: 'Unirme al ranking',
    tabToday: 'Hoy',
    tabRanking: 'Ranking y premios',
    todayQuiz: 'Reto de hoy',
    todayQuizSub: 'Responde correctamente y suma +50 puntos.',
    dayPrefix: 'Día',
    correctHead: '¡Respuesta correcta!',
    wrongHead: (c) => `La respuesta correcta es la ${c}.`,
    remTitle: 'Recordatorio de crema según tu caso',
    remSub: 'Elige dónde vas a estar hoy y ajusta el intervalo a tu preferencia.',
    remMinLabel: 'Elige cada cuántos minutos quieres el aviso',
    nextAlert: (lbl) => `Próximo aviso (${lbl})`,
    startRem: 'Activar recordatorio (+15 pts)',
    stopRem: 'Detener',
    habitsTitle: 'Misiones diarias de fotoprotección',
    habitsSub: 'Marca los hábitos que has cumplido hoy para sumar puntos extra.',
    badgesTitle: 'Tus medallas e insignias',
    unlocked: 'Conseguida',
    locked: 'Bloqueada',
    rankTitle: 'Ranking Sun Challenge',
    colPos: 'Posición', colPart: 'Participante', colProg: 'Progreso', colBadge: 'Insignia', colPts: 'Puntos',
    yourProgress: 'Tu progreso',
    rewardsTitle: 'Premios y sorteos',
    claimed: 'Activado ✓', claim: 'Canjear', missingPts: (n) => `Faltan ${n} pts`,
    socialTitle: 'Retos en Instagram y TikTok',
    socialSub: 'Comparte tu puntuación (+30 pts) o copia el enlace directo para Stories y Bio de @muttulab.',
    copyIg: 'Copiar enlace IG', copyTt: 'Copiar enlace TikTok',
    levels: ['Inicio protegido', 'Hábito solar activo', 'Experto en fotoprotección', 'Embajador VeriSol'],
    cases: [
      { id: 'ciudad', label: 'Ciudad / vida diaria', min: 120, note: 'Aplica 2 dedos antes de salir y reaplica cada 2 h si estás en exterior o terraza.' },
      { id: 'playa', label: 'Playa / piscina', min: 80, note: 'Reaplica cada 80 min y siempre al salir del agua o secarte con la toalla.' },
      { id: 'deporte', label: 'Deporte al aire libre', min: 60, note: 'El sudor retira el filtro más rápido: aviso recomendado cada 60 min.' },
      { id: 'trabajo', label: 'Trabajo en exterior', min: 120, note: 'Aprovecha cada pausa para reaplicar rostro, cuello y antebrazos.' },
      { id: 'nieve', label: 'Nieve / montaña', min: 90, note: 'La nieve refleja hasta un 80 % de UV: reaplica rostro y labios cada 90 min.' }
    ],
    habits: [
      { id: 'crema', label: 'Ponerse crema solar antes de salir a la calle', pts: 25 },
      { id: 'reaplicar', label: 'Recordar reaplicarla cuando sea necesario (cada 2 h / tras baño o sudor)', pts: 25 },
      { id: 'gafas', label: 'Llevar gafas de sol homologadas y gorra', pts: 20 },
      { id: 'sombra', label: 'Buscar la sombra en las horas de mayor intensidad solar (12:00–16:00)', pts: 20 }
    ],
    quizzes: [
      { day: 1, title: 'Día 1 · Regla básica', question: '¿Cuál es la cantidad orientativa recomendada de fotoprotector para rostro y cuello?', options: [{ id: 'A', text: 'Un guisante pequeño bien extendido.' }, { id: 'B', text: 'Aproximadamente dos líneas completas de dedo (2 mg/cm²).' }, { id: 'C', text: 'Solo una capa fina en la nariz y pómulos.' }], correct: 'B', explain: 'Aplicar menos cantidad reduce de forma marcada la protección real respecto al SPF del envase.' },
      { day: 2, title: 'Día 2 · Mitos de verano', question: '¿Qué ocurre realmente cuando aparece el llamado «callo solar» (bronceado sin crema)?', options: [{ id: 'A', text: 'La piel queda inmunizada frente al sol.' }, { id: 'B', text: 'Equivale a un SPF 50 natural.' }, { id: 'C', text: 'Indica daño previo en las células y solo aporta un SPF orientativo de 2 a 4.' }], correct: 'C', explain: 'El bronceado no es un escudo seguro: el daño UV se acumula en la piel con los años.' },
      { day: 3, title: 'Día 3 · Zonas olvidadas', question: '¿Cuál de estas zonas suele olvidarse con más frecuencia al aplicar crema solar?', options: [{ id: 'A', text: 'Orejas, nuca, párpados, labios y dorso de las manos.' }, { id: 'B', text: 'Solo la frente.' }, { id: 'C', text: 'Las zonas cubiertas por ropa oscura gruesa.' }], correct: 'A', explain: 'Orejas, nuca, labios y empeines reciben mucha radiación acumulada.' },
      { day: 4, title: 'Día 4 · Protectores caseros', question: '¿Por qué no es fiable un protector solar casero con aceite de coco y óxido de zinc?', options: [{ id: 'A', text: 'Porque huele demasiado.' }, { id: 'B', text: 'Porque sin formulación profesional forma grumos y deja huecos sin SPF medido.' }, { id: 'C', text: 'Porque solo funciona en invierno.' }], correct: 'B', explain: 'Los fotoprotectores regulados en la UE pasan ensayos de eficacia (ISO 24444).' },
      { day: 5, title: 'Día 5 · Nieve y montaña', question: 'En actividades en la nieve con frío intenso, ¿qué sucede con la radiación UV?', options: [{ id: 'A', text: 'El frío bloquea los rayos UV.' }, { id: 'B', text: 'La altitud aumenta la radiación y la nieve fresca refleja hasta un 80 %.' }, { id: 'C', text: 'Solo hace falta crema si hace más de 20 °C.' }], correct: 'B', explain: 'La radiación UV no depende del calor; en montaña el riesgo de quemadura es muy alto.' },
      { day: 6, title: 'Día 6 · Maquillaje con SPF', question: '¿El maquillaje con SPF 15 sustituye por sí solo al fotoprotector diario?', options: [{ id: 'A', text: 'Sí, protege exactamente igual.' }, { id: 'B', text: 'No: solemos aplicar 4–6 veces menos base de la cantidad necesaria.' }, { id: 'C', text: 'Sí, si lleva vitamina C.' }], correct: 'B', explain: 'Conviene aplicar primero un fotoprotector en la dosis adecuada y después el maquillaje.' },
      { day: 7, title: 'Día 7 · Reto semanal', question: '¿Sabes identificar cuál de estos consejos sobre protección solar es falso?', options: [{ id: 'A', text: 'Hay que protegerse también los días nublados.' }, { id: 'B', text: 'Solo hay que ponerse crema cuando vamos a la playa.' }, { id: 'C', text: 'Hay que reaplicar la crema según las indicaciones del producto y las condiciones de exposición.' }], correct: 'B', explain: 'La exposición solar ocurre también en la vida diaria, terrazas, deporte, trabajo exterior y montaña.' }
    ],
    badges: [
      { id: 'b1', name: 'Piel protegida', desc: 'Alcanza 100 puntos o completa 2 hábitos diarios.' },
      { id: 'b2', name: 'Reto completado', desc: 'Supera el Día 7 y alcanza 350 puntos.' },
      { id: 'b3', name: 'Experto en fotoprotección', desc: 'Acierta 2 retos de mitos o supera 400 puntos.' },
      { id: 'b4', name: 'Comunidad solar', desc: 'Comparte tu progreso del Sun Challenge en redes.' }
    ],
    rewards: [
      { id: 'r1', pts: 150, title: 'Guía práctica de rutina solar', desc: 'Checklist descargable según tu piel y escenario.' },
      { id: 'r2', pts: 350, title: '10 % dto. en marcas socias MuttuLab', desc: 'Código de campaña en fotoprotectores verificados.' },
      { id: 'r3', pts: 500, title: 'Sorteo mensual de lote solar', desc: 'Participación directa en el sorteo de un pack solar.' }
    ]
  },
  ca: {
    h1: 'Sun Challenge · 21 dies',
    sub: 'Un repte diari, el teu recordatori de crema i premis per cuidar la pell.',
    welcomeFrom: (src) => `Benvingut/da des d’${src}! Activa el teu recordatori de crema solar i completa el repte d’avui per sumar punts.`,
    levelTag: (n) => `SUN CHALLENGE · NIVELL ${n}`,
    dayOf: (d) => `Dia ${d} de 21`,
    participatingAs: 'Participant com a',
    youDefault: 'Tu (Participant)',
    ptsLabel: 'punts',
    progress: (p) => `Progrés del repte (${p} %)`,
    nextLevel: (n) => `Següent nivell: ${n} pts`,
    aliasPh: 'Tria el teu àlies per sortir al rànquing (sense crear compte)…',
    joinRank: 'Unir-me al rànquing',
    tabToday: 'Avui',
    tabRanking: 'Rànquing i premis',
    todayQuiz: 'Repte d’avui',
    todayQuizSub: 'Respon correctament i suma +50 punts.',
    dayPrefix: 'Dia',
    correctHead: 'Resposta correcta!',
    wrongHead: (c) => `La resposta correcta és la ${c}.`,
    remTitle: 'Recordatori de crema segons el teu cas',
    remSub: 'Tria on seràs avui i ajusta l’interval a la teva preferència.',
    remMinLabel: 'Tria cada quants minuts vols l’avís',
    nextAlert: (lbl) => `Proper avís (${lbl})`,
    startRem: 'Activar recordatori (+15 pts)',
    stopRem: 'Aturar',
    habitsTitle: 'Missions diàries de fotoprotecció',
    habitsSub: 'Marca els hàbits que has complert avui per sumar punts extra.',
    badgesTitle: 'Les teves medalles i insígnies',
    unlocked: 'Aconseguida',
    locked: 'Bloquejada',
    rankTitle: 'Rànquing Sun Challenge',
    colPos: 'Posició', colPart: 'Participant', colProg: 'Progrés', colBadge: 'Insígnia', colPts: 'Punts',
    yourProgress: 'El teu progrés',
    rewardsTitle: 'Premis i sortejos',
    claimed: 'Activat ✓', claim: 'Bescanviar', missingPts: (n) => `Falten ${n} pts`,
    socialTitle: 'Reptes a Instagram i TikTok',
    socialSub: 'Comparteix la teva puntuació (+30 pts) o copia l’enllaç directe per a Stories i Bio de @muttulab.',
    copyIg: 'Copiar enllaç IG', copyTt: 'Copiar enllaç TikTok',
    levels: ['Inici protegit', 'Hàbit solar actiu', 'Expert en fotoprotecció', 'Ambaixador VeriSol'],
    cases: [
      { id: 'ciudad', label: 'Ciutat / vida diària', min: 120, note: 'Aplica 2 dits abans de sortir i reaplica cada 2 h si ets a l’exterior o en terrassa.' },
      { id: 'playa', label: 'Platja / piscina', min: 80, note: 'Reaplica cada 80 min i sempre en sortir de l’aigua o assecar-te amb la tovallola.' },
      { id: 'deporte', label: 'Esport a l’aire lliure', min: 60, note: 'La suor retira el filtre més ràpid: avís recomanat cada 60 min.' },
      { id: 'trabajo', label: 'Treball a l’exterior', min: 120, note: 'Aprofita cada pausa per reaplicar rostre, coll i avantbraços.' },
      { id: 'nieve', label: 'Neu / muntanya', min: 90, note: 'La neu reflecteix fins a un 80 % d’UV: reaplica rostre i llavis cada 90 min.' }
    ],
    habits: [
      { id: 'crema', label: 'Posar-se crema solar abans de sortir al carrer', pts: 25 },
      { id: 'reaplicar', label: 'Recordar reaplicar-la quan calgui (cada 2 h / després de bany o suor)', pts: 25 },
      { id: 'gafas', label: 'Portar ulleres de sol homologades i gorra', pts: 20 },
      { id: 'sombra', label: 'Buscar l’ombra a les hores de màxima intensitat solar (12:00–16:00)', pts: 20 }
    ],
    quizzes: [
      { day: 1, title: 'Dia 1 · Regla bàsica', question: 'Quina és la quantitat orientativa recomanada de fotoprotector per a rostre i coll?', options: [{ id: 'A', text: 'Un pèsol petit ben estès.' }, { id: 'B', text: 'Aproximadament dues línies completes de dit (2 mg/cm²).' }, { id: 'C', text: 'Només una capa fina al nas i pòmuls.' }], correct: 'B', explain: 'Aplicar menys quantitat redueix notablement la protecció real respecte a l’SPF de l’envàs.' },
      { day: 2, title: 'Dia 2 · Mites d’estiu', question: 'Què passa realment quan apareix l’anomenat «call solar» (bronzejat sense crema)?', options: [{ id: 'A', text: 'La pell queda immunitzada davant el sol.' }, { id: 'B', text: 'Equival a un SPF 50 natural.' }, { id: 'C', text: 'Indica dany previ a les cèl·lules i només aporta un SPF orientatiu de 2 a 4.' }], correct: 'C', explain: 'El bronzejat no és un escut segur: el dany UV s’acumula a la pell amb els anys.' },
      { day: 3, title: 'Dia 3 · Zones oblidades', question: 'Quina d’aquestes zones se sol oblidar més sovint en aplicar crema solar?', options: [{ id: 'A', text: 'Orelles, clatell, parpelles, llavis i dors de les mans.' }, { id: 'B', text: 'Només el front.' }, { id: 'C', text: 'Les zones cobertes per roba fosca gruixuda.' }], correct: 'A', explain: 'Orelles, clatell, llavis i empenyes reben molta radiació acumulada.' },
      { day: 4, title: 'Dia 4 · Protectors casolans', question: 'Per què no és fiable un protector solar casolà amb oli de coco i òxid de zinc?', options: [{ id: 'A', text: 'Perquè fa massa olor.' }, { id: 'B', text: 'Perquè sense formulació professional fa grumolls i deixa forats sense SPF mesurat.' }, { id: 'C', text: 'Perquè només funciona a l’hivern.' }], correct: 'B', explain: 'Els fotoprotectors regulats a la UE passen assaigs d’eficàcia (ISO 24444).' },
      { day: 5, title: 'Dia 5 · Neu i muntanya', question: 'En activitats a la neu amb fred intens, què passa amb la radiació UV?', options: [{ id: 'A', text: 'El fred bloqueja els raigs UV.' }, { id: 'B', text: 'L’altitud augmenta la radiació i la neu fresca en reflecteix fins a un 80 %.' }, { id: 'C', text: 'Només cal crema si fa més de 20 °C.' }], correct: 'B', explain: 'La radiació UV no depèn de la calor; a la muntanya el risc de cremada és molt alt.' },
      { day: 6, title: 'Dia 6 · Maquillatge amb SPF', question: 'El maquillatge amb SPF 15 substitueix per si sol el fotoprotector diari?', options: [{ id: 'A', text: 'Sí, protegeix exactament igual.' }, { id: 'B', text: 'No: solem aplicar 4–6 vegades menys base de la quantitat necessària.' }, { id: 'C', text: 'Sí, si porta vitamina C.' }], correct: 'B', explain: 'Convé aplicar primer un fotoprotector en la dosi adequada i després el maquillatge.' },
      { day: 7, title: 'Dia 7 · Repte setmanal', question: 'Saps identificar quin d’aquests consells sobre protecció solar és fals?', options: [{ id: 'A', text: 'Cal protegir-se també els dies ennuvolats.' }, { id: 'B', text: 'Només cal posar-se crema quan anem a la platja.' }, { id: 'C', text: 'Cal reaplicar la crema segons les indicacions del producte i les condicions d’exposició.' }], correct: 'B', explain: 'L’exposició solar passa també a la vida diària, terrasses, esport, treball exterior i muntanya.' }
    ],
    badges: [
      { id: 'b1', name: 'Pell protegida', desc: 'Arriba a 100 punts o completa 2 hàbits diaris.' },
      { id: 'b2', name: 'Repte completat', desc: 'Supera el Dia 7 i arriba a 350 punts.' },
      { id: 'b3', name: 'Expert en fotoprotecció', desc: 'Encerta 2 reptes de mites o supera 400 punts.' },
      { id: 'b4', name: 'Comunitat solar', desc: 'Comparteix el teu progrés del Sun Challenge a xarxes.' }
    ],
    rewards: [
      { id: 'r1', pts: 150, title: 'Guia pràctica de rutina solar', desc: 'Checklist descarregable segons la teva pell i escenari.' },
      { id: 'r2', pts: 350, title: '10 % dte. en marques sòcies MuttuLab', desc: 'Codi de campanya en fotoprotectors verificats.' },
      { id: 'r3', pts: 500, title: 'Sorteig mensual de lot solar', desc: 'Participació directa al sorteig d’un pack solar.' }
    ]
  }
};

const SEED_RANKING = [
  { name: 'Ona Benfatta Saiz', city: 'Grup 8', points: 480, days: 11, bIdx: 2 },
  { name: 'Carla Raurell Pont', city: 'Grup 8', points: 430, days: 10, bIdx: 2 },
  { name: 'Elisabeth Duran Oliveras', city: 'Grup 8', points: 390, days: 9, bIdx: 1 },
  { name: 'Raquel Rived Martin', city: 'Grup 8', points: 365, days: 8, bIdx: 1 },
  { name: 'Rita Torrent Pons', city: 'Grup 8', points: 320, days: 7, bIdx: 1 },
  { name: 'Eric Botello Papell', city: 'Grup 8', points: 275, days: 6, bIdx: 0 },
  { name: 'Hassan Adraou Adraou', city: 'Grup 8', points: 240, days: 5, bIdx: 0 }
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
    alias: '', currentDay: 7, points: 350,
    completedHabits: ['crema'], answeredDays: {}, claimedRewards: [], sharedSocial: false
  };
}

export default function SunChallengeView({ currentUser, socialOrigin = '', lang = 'es' }) {
  const c = CONTENT[lang] || CONTENT.es;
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
    try { localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  useEffect(() => {
    if (!remRunning || remSec <= 0) return;
    const id = setInterval(() => {
      setRemSec((s) => {
        if (s <= 1) {
          setRemRunning(false);
          setRemAlert(lang === 'ca' ? 'És hora de reaplicar la teva crema solar!' : '¡Hora de reaplicar tu crema solar!');
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('VeriSol · Sun Challenge', { body: lang === 'ca' ? 'És hora de reaplicar el fotoprotector!' : '¡Hora de reaplicar tu fotoprotector!' });
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [remRunning, remSec, lang]);

  const activeRemCase = c.cases.find((x) => x.id === remCaseId) || c.cases[0];
  const playerName = state.alias || currentUser?.name || c.youDefault;
  const quiz = c.quizzes.find((q) => q.day === selectedDay) || c.quizzes[c.quizzes.length - 1];
  const answered = state.answeredDays[quiz.day];

  const levelInfo = useMemo(() => {
    if (state.points >= 500) return { level: 4, name: c.levels[3], next: 700 };
    if (state.points >= 400) return { level: 3, name: c.levels[2], next: 500 };
    if (state.points >= 250) return { level: 2, name: c.levels[1], next: 400 };
    return { level: 1, name: c.levels[0], next: 250 };
  }, [state.points, c.levels]);

  const badges = useMemo(() => [
    { ...c.badges[0], unlocked: state.points >= 100 || state.completedHabits.length >= 2 },
    { ...c.badges[1], unlocked: state.points >= 350 },
    { ...c.badges[2], unlocked: state.points >= 400 || Object.values(state.answeredDays).filter((a) => a.correct).length >= 2 },
    { ...c.badges[3], unlocked: Boolean(state.sharedSocial) }
  ], [state, c.badges]);

  const ranking = useMemo(() => {
    const myBadge = badges.filter((b) => b.unlocked).slice(-1)[0]?.name || c.levels[0];
    const list = [
      ...SEED_RANKING.map((r) => ({ ...r, badge: c.badges[r.bIdx].name })),
      { name: playerName, city: c.yourProgress, points: state.points, days: state.currentDay, badge: myBadge, isMe: true }
    ];
    return list.sort((a, b) => b.points - a.points);
  }, [playerName, state.points, state.currentDay, badges, c]);

  function selectRemCase(item) {
    setRemCaseId(item.id);
    setRemMinutes(item.min);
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
      setFeedback(`${activeRemCase.label} (${mins} min) · +15 pts`);
    } else {
      setFeedback(`${activeRemCase.label} (${mins} min)`);
    }
  }

  function formatCountdown(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function toggleHabit(habit) {
    const exists = state.completedHabits.includes(habit.id);
    const nextHabits = exists ? state.completedHabits.filter((x) => x !== habit.id) : [...state.completedHabits, habit.id];
    setState((prev) => ({ ...prev, completedHabits: nextHabits, points: Math.max(0, prev.points + (exists ? -habit.pts : habit.pts)) }));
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
    setFeedback(isCorrect ? `+50 pts` : `+15 pts`);
  }

  function saveAlias(e) {
    e.preventDefault();
    if (!aliasInput.trim()) return;
    setState((prev) => ({ ...prev, alias: aliasInput.trim() }));
    setAliasInput('');
  }

  function claimReward(r) {
    if (state.points < r.pts || state.claimedRewards.includes(r.id)) return;
    setState((prev) => ({ ...prev, claimedRewards: [...prev.claimedRewards, r.id] }));
    setFeedback(`${r.title} ✓`);
  }

  function markSharedSocial() {
    if (!state.sharedSocial) {
      setState((prev) => ({ ...prev, sharedSocial: true, points: prev.points + 30 }));
      setFeedback('+30 pts');
    }
  }

  function copySocialDeepLink(platform) {
    const base = window.location.href.split('?')[0].split('#')[0];
    const url = `${base}?view=reto&from=${platform}`;
    navigator.clipboard?.writeText(url);
    setLinkCopied(url);
  }

  const shareText = encodeURIComponent(
    `Sun Challenge VeriSol by MuttuLab · ${c.dayOf(state.currentDay)} · ${state.points} ${c.ptsLabel}\n${window.location.href.split('?')[0]}\n@muttulab`
  );
  const progressPct = Math.min(100, Math.round((state.currentDay / 21) * 100));

  return (
    <section class="app-view active">
      <div class="view-header">
        <h1>{c.h1}</h1>
        <p>{c.sub}</p>
      </div>

      {socialOrigin && (
        <div class="auditor-box auditor-ok" style={{ marginBottom: '16px', marginTop: 0 }}>
          <strong>{c.welcomeFrom(socialOrigin === 'tiktok' ? 'TikTok' : socialOrigin === 'instagram' ? 'Instagram' : 'xarxes')}</strong>
        </div>
      )}

      <article class="card challenge-hero">
        <div class="ch-top">
          <div>
            <span class="tag tag-amber">{c.levelTag(levelInfo.level)}</span>
            <h2 style={{ margin: '8px 0 2px' }}>{c.dayOf(state.currentDay)} · {levelInfo.name}</h2>
            <p class="muted" style={{ margin: 0 }}>{c.participatingAs} <strong>{playerName}</strong></p>
          </div>
          <div class="ch-score-box">
            <strong>{state.points}</strong>
            <span>{c.ptsLabel}</span>
          </div>
        </div>

        <div class="ch-progress-wrap">
          <div class="ch-progress-head">
            <span>{c.progress(progressPct)}</span>
            <span>{c.nextLevel(levelInfo.next)}</span>
          </div>
          <div class="sensory-track" style={{ height: '7px' }}>
            <div class="sensory-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {!state.alias && !currentUser && (
          <form onSubmit={saveAlias} class="qr-manual-row" style={{ marginTop: '12px' }}>
            <input type="text" value={aliasInput} onInput={(e) => setAliasInput(e.target.value)} placeholder={c.aliasPh} />
            <button type="submit" class="btn btn-primary btn-sm">{c.joinRank}</button>
          </form>
        )}
      </article>

      <div class="subtabs" style={{ marginBottom: '20px' }}>
        <button type="button" class={`subtab ${subTab === 'hoy' ? 'active' : ''}`} onClick={() => setSubTab('hoy')}>{c.tabToday}</button>
        <button type="button" class={`subtab ${subTab === 'ranking' ? 'active' : ''}`} onClick={() => setSubTab('ranking')}>{c.tabRanking}</button>
      </div>

      {feedback && <p class="live-status" style={{ marginBottom: '14px' }}>{feedback}</p>}

      {subTab === 'hoy' && (
        <div class="two-col">
          <article class="card">
            <div class="section-toolbar">
              <div>
                <h2>{c.todayQuiz}</h2>
                <small class="muted">{c.todayQuizSub}</small>
              </div>
              <select value={selectedDay} onChange={(e) => { setSelectedDay(Number(e.target.value)); setFeedback(''); }} style={{ width: 'auto', minWidth: '130px' }}>
                {c.quizzes.map((q) => (
                  <option key={q.day} value={q.day}>{c.dayPrefix} {q.day} {state.answeredDays[q.day] ? '✓' : ''}</option>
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
                <strong>{answered.correct ? c.correctHead : c.wrongHead(quiz.correct)}</strong>
                <p style={{ margin: '4px 0 0' }}>{quiz.explain}</p>
              </div>
            )}
          </article>

          <div class="stack-col">
            <article class="card">
              <h2 class="card-title">{c.remTitle}</h2>
              <p class="muted" style={{ marginBottom: '10px' }}>{c.remSub}</p>
              <div class="filter-pills" style={{ marginBottom: '10px' }}>
                {c.cases.map((item) => (
                  <button key={item.id} type="button" class={`filter-pill ${remCaseId === item.id ? 'active' : ''}`} onClick={() => selectRemCase(item)}>
                    {item.label}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.86rem', margin: '0 0 12px', color: 'var(--muted)' }}>{activeRemCase.note}</p>

              <div class="control-group" style={{ marginBottom: '12px' }}>
                <label class="field-label">{c.remMinLabel}</label>
                <div class="filter-pills" style={{ alignItems: 'center' }}>
                  {[30, 45, 60, 80, 90, 120].map((m) => (
                    <button key={m} type="button" class={`filter-pill ${Number(remMinutes) === m ? 'active' : ''}`} onClick={() => setRemMinutes(m)}>
                      {m} min
                    </button>
                  ))}
                  <input type="number" min="1" max="360" value={remMinutes} onInput={(e) => setRemMinutes(e.target.value)} style={{ width: '92px', padding: '6px 10px', fontSize: '0.84rem' }} />
                </div>
              </div>

              <div class="timer-box" style={{ marginTop: 0 }}>
                <div>
                  <span class="scan-label" style={{ marginBottom: '2px' }}>{c.nextAlert(activeRemCase.label)}</span>
                  <div class="timer-readout">
                    {remRunning ? formatCountdown(remSec) : `${Math.max(1, Number(remMinutes) || activeRemCase.min)} min`}
                  </div>
                  {remAlert && <small style={{ color: '#9A3412', fontWeight: 700 }}>{remAlert}</small>}
                </div>
                <div class="action-row" style={{ marginTop: 0 }}>
                  {!remRunning ? (
                    <button type="button" class="btn btn-primary btn-sm" onClick={startCaseReminder}>{c.startRem}</button>
                  ) : (
                    <button type="button" class="btn btn-danger-outline btn-sm" onClick={() => { setRemRunning(false); setRemSec(0); }}>{c.stopRem}</button>
                  )}
                </div>
              </div>
            </article>

            <article class="card">
              <h2 class="card-title">{c.habitsTitle}</h2>
              <p class="muted" style={{ marginBottom: '14px' }}>{c.habitsSub}</p>
              <div class="stack-col" style={{ gap: '8px' }}>
                {c.habits.map((h) => {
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

      {subTab === 'ranking' && (
        <div class="stack-col">
          <article class="card">
            <h2 class="card-title">{c.badgesTitle}</h2>
            <div class="badges-grid">
              {badges.map((b) => (
                <div key={b.id} class={`badge-card ${b.unlocked ? 'unlocked' : ''}`}>
                  <span class={`tag ${b.unlocked ? 'tag-petrol' : 'tag-soft'}`}>{b.unlocked ? c.unlocked : c.locked}</span>
                  <strong>{b.name}</strong>
                  <small class="muted">{b.desc}</small>
                </div>
              ))}
            </div>
          </article>

          <article class="card">
            <h2 class="card-title">{c.rankTitle}</h2>
            <div class="transparency-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{c.colPart}</th>
                    <th>{c.colProg}</th>
                    <th>{c.colBadge}</th>
                    <th>{c.colPts}</th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.map((row, idx) => (
                    <tr key={`${row.name}-${idx}`} class={row.isMe ? 'rank-me-row' : ''}>
                      <td class="col-nowrap" data-label={c.colPos}><strong>#{idx + 1}</strong></td>
                      <td class="col-nowrap" data-label={c.colPart}><strong>{row.name}</strong> <small class="muted">· {row.city}</small></td>
                      <td class="col-nowrap" data-label={c.colProg}>{c.dayPrefix} {row.days} / 21</td>
                      <td class="col-nowrap" data-label={c.colBadge}><span class="tag tag-soft">{row.badge}</span></td>
                      <td class="col-nowrap" data-label={c.colPts}><strong>{row.points} pts</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <div class="two-col">
            <article class="card">
              <h2 class="card-title">{c.rewardsTitle}</h2>
              <div class="stack-col" style={{ gap: '10px' }}>
                {c.rewards.map((r) => {
                  const canClaim = state.points >= r.pts;
                  const claimed = state.claimedRewards.includes(r.id);
                  return (
                    <div key={r.id} class="reward-item">
                      <div>
                        <span class="tag tag-amber">{r.pts} pts</span>
                        <strong style={{ display: 'block', marginTop: '5px' }}>{r.title}</strong>
                        <small class="muted">{r.desc}</small>
                      </div>
                      <button type="button" class={`btn btn-sm ${claimed ? 'btn-outline' : canClaim ? 'btn-primary' : 'btn-outline'}`} disabled={!canClaim || claimed} onClick={() => claimReward(r)}>
                        {claimed ? c.claimed : canClaim ? c.claim : c.missingPts(r.pts - state.points)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </article>

            <article class="card">
              <h2 class="card-title">{c.socialTitle}</h2>
              <p class="muted" style={{ marginBottom: '12px' }}>{c.socialSub}</p>
              <div class="social-share-row" style={{ marginBottom: '14px' }}>
                <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-wa" onClick={markSharedSocial}>WhatsApp</a>
                <a href={`https://twitter.com/intent/tweet?text=${shareText}`} target="_blank" rel="noopener noreferrer" class="social-btn social-btn-x" onClick={markSharedSocial}>X</a>
                <a href="https://www.instagram.com/muttulab" target="_blank" rel="noopener noreferrer" class="social-btn" onClick={markSharedSocial}>Instagram ↗</a>
                <a href="https://www.tiktok.com/@muttulab" target="_blank" rel="noopener noreferrer" class="social-btn" onClick={markSharedSocial}>TikTok ↗</a>
              </div>
              <div class="action-row" style={{ marginTop: 0 }}>
                <button type="button" class="btn btn-outline btn-sm" onClick={() => copySocialDeepLink('instagram')}>{c.copyIg}</button>
                <button type="button" class="btn btn-outline btn-sm" onClick={() => copySocialDeepLink('tiktok')}>{c.copyTt}</button>
              </div>
              {linkCopied && <p class="live-status">{linkCopied}</p>}
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
