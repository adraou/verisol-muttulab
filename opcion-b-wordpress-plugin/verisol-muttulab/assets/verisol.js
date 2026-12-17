// =========================================================================
// VeriSol by MuttuLab — PWA B2B2C (Reto 14 · 24h d'Innovació)
// =========================================================================

// 1. I18N (ES / CA)
const I18N = {
  es: {
    skip: 'Saltar al contenido principal',
    brandSub: 'Impulsado por MuttuLab · Reto 14',
    nav1: 'Pasaporte Solar',
    nav2: 'Anti-Clickbait',
    nav5: 'Panel B2B',
    mNav1: 'Pasaporte',
    mNav2: 'Verificar',
    mNav5: 'Panel B2B',
    govBtn: 'Neutralidad',
    demoNotice: '<strong>Datos de demostración</strong> · Prototipo PWA sin instalación (acceso por QR/NFC) alineado con Reg. (CE) 1223/2009 y Reg. (UE) 655/2013.',
    govLink: 'Cómo garantizamos la neutralidad',
    v1Eyebrow: 'Experiencia QR / NFC en envase',
    v1Title: 'Pasaporte Solar del Producto',
    v1Sub: 'Simula el escaneo de un envase cosmético para consultar en segundos pruebas reales, filtros sin alarmismo y limitaciones honestas.',
    demoDataTag: 'Datos de demostración',
    ppTab1: 'Resumen',
    ppTab2: 'Filtros UV',
    ppTab3: 'Cómo usarlo',
    ppTab4: 'Transparencia',
    doesTitle: 'Qué hace este producto',
    doesNotTitle: 'Qué NO hace (sin falsas promesas)',
    pharmToggle: 'Modo consejo de farmacia (vista rápida de mostrador)',
    sensoryTitle: 'Perfil sensorial (calor y uso real en España · Demo)',
    shareWaBtn: 'Copiar resumen para WhatsApp / Stories',
    scriptEyebrow: 'Herramientas para redes y creadores · España / UE',
    b2bTabScript: 'Guion 15–30 s',
    b2bTabBrief: 'Briefing influencers',
    filtersIntro: 'Lista neutral de filtros UV autorizados en la Unión Europea (Anexo VI, Reg. CE 1223/2009), sin semáforos alarmistas ni sesgos por origen sintético o mineral.',
    transEyebrow: 'Mini-traductor científico · Marco CosIng UE',
    transTitle: 'Peligro teórico vs. riesgo real',
    riskBtn1: 'Ingrediente aislado',
    riskBtn2: 'En fórmula regulada UE',
    transFootnote: 'Aviso: Los valores de lote y laboratorio mostrados corresponden a <strong>datos de demostración</strong> para ilustrar la trazabilidad exigida bajo el Reglamento (UE) 655/2013.',
    v2Eyebrow: 'Acceso libre y gratuito · Lectura en 20 segundos',
    v2Title: 'Verificador Anti-Clickbait',
    v2Sub: 'Pega un titular viral de redes sociales o elige un mito frecuente. Analizamos la evidencia sin ridiculizar y señalamos qué hay detrás del titular.',
    v2InputLabel: 'Busca un tema o pega un titular viral',
    verifyBtn: 'Verificar',
    card1: '1. Veredicto en 1 frase',
    card2: '2. Qué dice la evidencia',
    card3: '3. Técnica de clickbait detectada',
    card4: '4. Posible incentivo económico detrás',
    v3Eyebrow: 'Más allá de la playa y el verano',
    v3Title: 'Guía por Escenario Real',
    v3Sub: 'Ajusta tu entorno, fototipo aproximado y condiciones del día para obtener recomendaciones prácticas y realistas.',
    photoLabel: 'Fototipo aproximado (escala Fitzpatrick I–VI)',
    uvSimLabel: 'Índice UV simulado (datos de demostración)',
    sweatLabel: 'Nivel de sudor, agua o roce',
    recQty: 'Cantidad visual recomendada',
    recFreq: 'Frecuencia orientativa de reaplicación',
    recBarrier: 'Barrera real habitual en este entorno',
    recTip: 'Consejo concreto para resolverla',
    v4Eyebrow: 'Simulador didáctico · Estimación orientativa',
    v4Title: 'Errores Invisibles al Aplicar Fotoprotección',
    v4Sub: 'Comprueba cómo cambia la protección efectiva orientativa cuando aplicamos menos cantidad de la estándar (2 mg/cm²) y repasa las zonas que más se olvidan.',
    spfEnvaseLabel: 'SPF indicado en el envase',
    doseLabel: 'Cantidad aplicada respecto al estándar (2 mg/cm²)',
    effSpfLabel: 'Protección efectiva orientativa',
    orientativeNote: '<strong>Estimación orientativa con fin educativo</strong> (no es un cálculo médico exacto; en uso real depende también de la uniformidad de aplicación y del tipo de piel).',
    zonesTitle: 'Zonas frecuentemente olvidadas',
    zonesSub: 'Pulsa en cada zona para ver un consejo rápido de aplicación:',
    uvLabEyebrow: 'Simulación visual · Cámara UV 365 nm (Datos de demostración)',
    uvLabTitle: 'Cámara UV: lo que el ojo no ve en la piel',
    uvLabSub: 'Desliza la lente UV para comparar cómo cubre una fórmula regulada frente a una mezcla casera, el «callo solar» o una aplicación insuficiente.',
    uvBadgeVis: 'Luz visible',
    uvBadgeUv: 'Cámara UV · 365 nm',
    uvSliderLabel: 'Desliza para mover la lente de cámara UV',
    v5Eyebrow: 'Vista B2B · Marcas cosméticas y MuttuLab',
    v5Title: 'Panel de Comunicación Responsable',
    v5Sub: 'Crea o edita un producto demo, audita tus alegaciones en tiempo real según el marco europeo, genera su código QR y prepara un guion honesto de 15–30 s para redes.',
    b2bName: 'Nombre del producto demo',
    b2bScen: 'Escenario principal',
    b2bClaims: 'Alegaciones / claims que quiere usar la marca',
    saveDemoBtn: 'Guardar y abrir en Pasaporte Solar',
    resetDemoBtn: 'Restaurar ejemplos',
    openQrBtn: 'Simular escaneo de este QR',
    scriptTitle: 'Guion honesto anti-clickbait',
    copyScriptBtn: 'Copiar guion',
    govModalTitle: 'Cómo garantizamos la neutralidad en VeriSol'
  },
  ca: {
    skip: 'Saltar al contingut principal',
    brandSub: 'Impulsat per MuttuLab · Repte 14',
    nav1: 'Passaport Solar',
    nav2: 'Anti-Clickbait',
    nav5: 'Panell B2B',
    mNav1: 'Passaport',
    mNav2: 'Verificar',
    mNav5: 'Panell B2B',
    govBtn: 'Neutralitat',
    demoNotice: '<strong>Dades de demostració</strong> · Prototip PWA sense instal·lació (accés per QR/NFC) alineat amb Reg. (CE) 1223/2009 i Reg. (UE) 655/2013.',
    govLink: 'Com garantim la neutralitat',
    v1Eyebrow: 'Experiència QR / NFC a l’envàs',
    v1Title: 'Passaport Solar del Producte',
    v1Sub: 'Simula l’escaneig d’un envàs cosmètic per consultar en segons proves reals, filtres sense alarmisme i limitacions honestes.',
    demoDataTag: 'Dades de demostració',
    ppTab1: 'Resum',
    ppTab2: 'Filtres UV',
    ppTab3: 'Com usar-lo',
    ppTab4: 'Transparència',
    doesTitle: 'Què fa aquest producte',
    doesNotTitle: 'Què NO fa (sense falses promeses)',
    pharmToggle: 'Mode consell de farmàcia (vista ràpida de taulell)',
    sensoryTitle: 'Perfil sensorial (calor i ús real · Demo)',
    shareWaBtn: 'Copiar resum per a WhatsApp / Stories',
    scriptEyebrow: 'Eines per a xarxes i creadors · Espanya / UE',
    b2bTabScript: 'Guió 15–30 s',
    b2bTabBrief: 'Briefing influencers',
    filtersIntro: 'Llista neutral de filtres UV autoritzats a la Unió Europea (Annex VI, Reg. CE 1223/2009), sense semàfors alarmistes ni biaixos per origen sintètic o mineral.',
    transEyebrow: 'Mini-traductor científic · Marc CosIng UE',
    transTitle: 'Perill teòric vs. risc real',
    riskBtn1: 'Ingredient aïllat',
    riskBtn2: 'En fórmula regulada UE',
    transFootnote: 'Avís: Els valors de lot i laboratori mostrats són <strong>dades de demostració</strong> per il·lustrar la traçabilitat del Reglament (UE) 655/2013.',
    v2Eyebrow: 'Accés lliure i gratuït · Lectura en 20 segons',
    v2Title: 'Verificador Anti-Clickbait',
    v2Sub: 'Enganxa un titular viral de xarxes socials o tria un mite freqüent. Analitzem l’evidència sense ridiculitzar i indiquem què hi ha darrere.',
    v2InputLabel: 'Cerca un tema o enganxa un titular viral',
    verifyBtn: 'Verificar',
    card1: '1. Veredicte en 1 frase',
    card2: '2. Què diu l’evidència',
    card3: '3. Tècnica de clickbait detectada',
    card4: '4. Possible incentiu econòmic darrere',
    v3Eyebrow: 'Més enllà de la platja i l’estiu',
    v3Title: 'Guia per Escenari Real',
    v3Sub: 'Ajusta el teu entorn, fototipus aproximat i condicions del dia per obtenir recomanacions pràctiques i realistes.',
    photoLabel: 'Fototipus aproximat (escala Fitzpatrick I–VI)',
    uvSimLabel: 'Índex UV simulat (dades de demostració)',
    sweatLabel: 'Nivell de suor, aigua o frec',
    recQty: 'Quantitat visual recomanada',
    recFreq: 'Freqüència orientativa de reaplicació',
    recBarrier: 'Barrera real habitual en aquest entorn',
    recTip: 'Consell concret per resoldre-la',
    v4Eyebrow: 'Simulador didàctic · Estimació orientativa',
    v4Title: 'Errors Invisibles en Aplicar Fotoprotecció',
    v4Sub: 'Comprova com canvia la protecció efectiva orientativa en aplicar menys quantitat de l’estàndard (2 mg/cm²) i repassa les zones més oblidades.',
    spfEnvaseLabel: 'SPF indicat a l’envàs',
    doseLabel: 'Quantitat aplicada respecte a l’estàndard (2 mg/cm²)',
    effSpfLabel: 'Protecció efectiva orientativa',
    orientativeNote: '<strong>Estimació orientativa amb finalitat educativa</strong> (no és un càlcul mèdic exacte; en ús real depèn també de la uniformitat d’aplicació i del tipus de pell).',
    zonesTitle: 'Zones sovint oblidades',
    zonesSub: 'Prem cada zona per veure un consell ràpid d’aplicació:',
    uvLabEyebrow: 'Simulació visual · Càmera UV 365 nm (Dades de demostració)',
    uvLabTitle: 'Càmera UV: allò que l’ull no veu a la pell',
    uvLabSub: 'Llisca la lent UV per comparar com cobreix una fórmula regulada davant una barreja casolana, el «call solar» o una aplicació insuficient.',
    uvBadgeVis: 'Llum visible',
    uvBadgeUv: 'Càmera UV · 365 nm',
    uvSliderLabel: 'Llisca per moure la lent de càmera UV',
    v5Eyebrow: 'Vista B2B · Marques cosmètiques i MuttuLab',
    v5Title: 'Panell de Comunicació Responsable',
    v5Sub: 'Crea o edita un producte demo, audita les teves al·legacions en temps real segons el marc europeu, genera el seu QR i prepara un guió honest de 15–30 s.',
    b2bName: 'Nom del producte demo',
    b2bScen: 'Escenari principal',
    b2bClaims: 'Al·legacions / claims que vol usar la marca',
    saveDemoBtn: 'Desar i obrir al Passaport Solar',
    resetDemoBtn: 'Restaurar exemples',
    openQrBtn: 'Simular escaneig d’aquest QR',
    scriptTitle: 'Guió honest anti-clickbait',
    copyScriptBtn: 'Copiar guió',
    govModalTitle: 'Com garantim la neutralitat a VeriSol'
  }
};

// 2. PRODUCTOS DE EJEMPLO (VISTA 1 + LOCALSTORAGE)
const DEFAULT_PRODUCTS = [
  {
    id: 'urbano',
    shortTitle: 'Fluido diario urbano',
    name: 'Fluido facial de uso diario SPF 50+',
    brand: 'Marca demo: Solara Derm · Formulado con MuttuLab',
    scenario: 'Vida diaria urbana',
    spf: 'SPF 50+',
    uva: 'UVA en círculo',
    batch: 'Lote demo: ML-2604',
    tests: [
      { label: 'Protección UVB (ISO 24444)', value: 'SPF 61,8 (Etiqueta 50+)', note: 'Ensayo estandarizado en laboratorio independiente (demo).' },
      { label: 'Protección UVA (ISO 24443)', value: 'UVA-PF 24,5 (≥1/3 SPF)', note: 'Cumple el estándar europeo del círculo UVA.' },
      { label: 'Coste diario / mensual (demo)', value: '0,18 €/uso · ~5,40 €/mes', note: 'Referencia transparente frente a la barrera de precio.' }
    ],
    sensory: [
      { label: 'Acabado ligero / sin brillos', pct: 90, text: 'Alto' },
      { label: 'Cero residuo blanco', pct: 95, text: 'Muy alto' },
      { label: 'Tolerancia ocular (calor)', pct: 85, text: 'Alta' }
    ],
    pharmacy: [
      'Indicación de mostrador: piel normal, mixta o con tendencia a manchas (uso urbano 365 días).',
      'Compatibilidad: no comedogénico; apto bajo maquillaje y compatible con rutinas con retinoides/vitamina C.',
      'Consejo clave: dos dedos extendidos en rostro/cuello; si va a playa o baño, recomendar versión resistente al agua.'
    ],
    does: [
      'Aporta protección cosmética muy alta frente a radiación UVB y UVA en exposición diaria.',
      'Acabado seco y ligero pensado para facilitar el hábito todo el año sin residuo blanco.',
      'Compatible con maquillaje o barba sin apelmazar.'
    ],
    doesNot: [
      'NO ofrece «pantalla total» ni bloquea el 100% de la radiación solar.',
      'NO sustituye medidas físicas (sombra, gafas homologadas o gorra) en exposición prolongada.',
      'NO es resistente al baño prolongado ni evita la reaplicación cada 2 horas al aire libre.'
    ],
    filters: [
      { name: 'Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine (Tinosorb S)', type: 'Orgánico', desc: 'Filtro fotoestable de amplio espectro (UVA y UVB) autorizado en el Anexo VI de la UE.' },
      { name: 'Diethylamino Hydroxybenzoyl Hexyl Benzoate (Uvinul A Plus)', type: 'Orgánico', desc: 'Aporta cobertura específica frente a radiación UVA con alta estabilidad a la luz.' },
      { name: 'Ethylhexyl Triazone', type: 'Orgánico', desc: 'Filtro UVB de alta eficacia que permite fórmulas ligeras con menor concentración total.' }
    ],
    usage: [
      { title: 'Cantidad de referencia', text: 'Dos líneas extendidas en los dedos índice y corazón para cubrir rostro y cuello de forma homogénea.' },
      { title: 'Cuándo aplicarlo', text: 'Al terminar tu rutina facial, 15 minutos antes de salir al exterior.' },
      { title: 'Reaplicación', text: 'Cada 2 horas si permaneces al aire libre o tras sudar y secarte.' }
    ],
    transparency: [
      ['Lote (demo)', 'ML-2604 · Caducidad 09/2028'],
      ['Ensayos de eficacia', 'ISO 24444 (SPF in vivo) · ISO 24443 (UVA) · Compatible HDRS ISO 23675 (demo)'],
      ['Supervisión España / UE', 'Reg. (CE) 1223/2009 · Reg. (UE) 655/2013 · Guías AEMPS / Stanpa'],
      ['Alertas AEMPS (demo)', 'Sin alertas ni retiradas de lote registradas (datos ilustrativos)'],
      ['Coste orientativo', '0,18 € por aplicación facial (~5,40 €/mes uso diario, demo)']
    ]
  },
  {
    id: 'deporte',
    shortTitle: 'Gel deportivo sudor/agua',
    name: 'Gel deportivo resistente al agua y sudor SPF 50',
    brand: 'Marca demo: Kinetik Lab · Formulado con MuttuLab',
    scenario: 'Deportes al aire libre',
    spf: 'SPF 50',
    uva: 'UVA en círculo',
    batch: 'Lote demo: ML-2611',
    tests: [
      { label: 'Protección UVB (ISO 24444)', value: 'SPF 56,2 (Etiqueta 50)', note: 'Ensayo estandarizado de eficacia (demo).' },
      { label: 'Resistencia al agua (ISO 16217)', value: 'Muy resistente (80 min)', note: 'Minimiza el escozor ocular con el sudor.' },
      { label: 'Coste diario / mensual (demo)', value: '0,14 €/uso · ~4,20 €/mes', note: 'Formato pensado para deporte y trabajo exterior.' }
    ],
    sensory: [
      { label: 'Secado rápido anti-polvo', pct: 92, text: 'Muy alto' },
      { label: 'Cero residuo blanco', pct: 88, text: 'Alto' },
      { label: 'Sin escozor ocular', pct: 96, text: 'Testado' }
    ],
    pharmacy: [
      'Indicación de mostrador: deportistas al aire libre, trabajadores exteriores (construcción/agro) y pieles que sudan mucho.',
      'Compatibilidad: gel fresco de absorción rápida, apto en piel con vello corporal.',
      'Consejo clave: recordar que el secado con toalla retira parte de la película; reaplicar cada 2h y combinar con gorra/UPF.'
    ],
    does: [
      'Mantiene una película estable frente a sudoración intensa y salpicaduras.',
      'Secado rápido que evita manos resbaladizas y reduce la adherencia de polvo o arena.',
      'Testado oftalmológicamente para mayor confort en deporte y trabajo físico.'
    ],
    doesNot: [
      'NO es «waterproof» permanente: el secado con toalla y la fricción retiran parte de la película.',
      'NO protege toda una jornada deportiva con una sola aplicación matinal.',
      'NO sustituye gorra técnica, gafas de sol ni prendas con factor UPF.'
    ],
    filters: [
      { name: 'Phenylbenzimidazole Sulfonic Acid', type: 'Orgánico hidrosoluble', desc: 'Permite texturas frescas en gel con absorción rápida para pieles activas.' },
      { name: 'Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine', type: 'Orgánico', desc: 'Refuerza la protección de amplio espectro UVA/UVB y estabiliza la fórmula.' },
      { name: 'Titanium Dioxide (nano, recubierto)', type: 'Mineral', desc: 'Autorizado en la UE en aplicaciones tópicas no inhalables para reforzar la cobertura UV.' }
    ],
    usage: [
      { title: 'Cantidad de referencia', text: 'Dos dedos en rostro/cuello y una cucharilla aproximada por cada brazo y dos por pierna expuesta.' },
      { title: 'Zonas clave en deporte', text: 'Insiste en nuca, orejas, zona superior de hombros y parte posterior de las piernas.' },
      { title: 'Reaplicación', text: 'Cada 2 horas y siempre tras baños o secado con toalla.' }
    ],
    transparency: [
      ['Lote (demo)', 'ML-2611 · Caducidad 11/2028'],
      ['Estado de verificación', 'Verificado en laboratorio acreditado (Datos de demostración)'],
      ['Marco legal aplicable', 'Reglamento (CE) 1223/2009 · Recomendación 2006/647/CE'],
      ['Prueba oftalmológica', 'Evaluado bajo control oftalmológico en voluntarios (demo)'],
      ['Coste orientativo por uso', '0,14 € por aplicación facial (estimación demo)']
    ]
  },
  {
    id: 'nieve',
    shortTitle: 'Stick alta montaña / nieve',
    name: 'Stick alta montaña / nieve SPF 50+',
    brand: 'Marca demo: Alpinia Care · Formulado con MuttuLab',
    scenario: 'Actividades en la nieve',
    spf: 'SPF 50+',
    uva: 'UVA en círculo',
    batch: 'Lote demo: ML-2619',
    tests: [
      { label: 'Protección UVB (ISO 24444)', value: 'SPF 64,0 (Etiqueta 50+)', note: 'Alta protección para radiación intensa en altitud (demo).' },
      { label: 'Estabilidad térmica', value: 'Fórmula anhidra (-10 °C)', note: 'No se congela en bolsillo en montaña.' },
      { label: 'Coste orientativo (demo)', value: '0,21 €/uso localizado', note: 'Rinde ~70 aplicaciones en nariz, pómulos y orejas.' }
    ],
    sensory: [
      { label: 'Confort frente al viento frío', pct: 94, text: 'Muy alto' },
      { label: 'Aplicación limpia con guantes', pct: 95, text: 'Muy alto' },
      { label: 'Cero residuo blanco', pct: 74, text: 'Moderado' }
    ],
    pharmacy: [
      'Indicación de mostrador: esquí, alta montaña, zonas sensibles (cicatrices, nariz, pómulos, orejas) y deportistas de invierno.',
      'Compatibilidad: fórmula anhidra emoliente sin agua libre; apta para piel sensible al frío.',
      'Consejo clave: insistir en 4 pasadas solapadas por zona (especialmente bajo la barbilla por el reflejo del 80% en nieve).'
    ],
    does: [
      'Protege zonas muy expuestas al viento, frío y reflejo de la nieve (nariz, pómulos, barbilla, orejas).',
      'Formato compacto aplicable con guantes sin mancharse las manos en telesilla.',
      'Barrera emoliente que ayuda a prevenir la sequedad por viento frío.'
    ],
    doesNot: [
      'NO protege con una sola pasada rápida: los sticks requieren 4 pasadas por zona para cubrir bien.',
      'NO sustituye máscara o gafas homologadas categoría 3–4 frente a la radiación ocular.',
      'NO elimina el riesgo de quemadura si se evita reaplicar durante la jornada.'
    ],
    filters: [
      { name: 'Zinc Oxide', type: 'Mineral', desc: 'Filtro mineral de amplio espectro dispersado industrialmente en matriz anhidra homogénea.' },
      { name: 'Diethylamino Hydroxybenzoyl Hexyl Benzoate', type: 'Orgánico', desc: 'Refuerza la protección frente a radiación UVA intensa en montaña.' },
      { name: 'Ethylhexyl Triazone', type: 'Orgánico', desc: 'Complementa la protección UVB manteniendo el stick cómodo y no pegajoso.' }
    ],
    usage: [
      { title: 'Cómo aplicar un stick', text: 'Realiza 4 pasadas solapadas por cada zona expuesta (especialmente bajo nariz y barbilla por el reflejo de la nieve).' },
      { title: 'Cuándo reaplicar', text: 'Cada 2 horas o tras pausas en cafetería y roce con bufanda/braga.' },
      { title: 'Complemento imprescindible', text: 'Combínalo con bálsamo labial SPF 50+ y gafas/máscara UV.' }
    ],
    transparency: [
      ['Lote (demo)', 'ML-2619 · Caducidad 01/2029'],
      ['Estado de verificación', 'Verificado en laboratorio acreditado (Datos de demostración)'],
      ['Marco legal aplicable', 'Reglamento (CE) 1223/2009 · Reglamento (UE) 655/2013'],
      ['Estabilidad en frío', 'Testado a -10 °C sin cristalización (demo)'],
      ['Coste orientativo por uso', '0,21 € por aplicación localizada (estimación demo)']
    ]
  }
];

const RISK_TRANSLATOR = {
  peligro:
    'En estudios de laboratorio se evalúa el peligro intrínseco de un ingrediente puro o a concentraciones muy elevadas (por ejemplo, en cultivos celulares o ingestión animal) para identificar su umbral teórico de toxicidad. Sacar ese dato de contexto suele generar titulares alarmistas.',
  riesgo:
    'En una fórmula cosmética comercializada en la UE, el riesgo real depende de la dosis, la vía de exposición (cutánea, no oral) y los límites máximos fijados en el Anexo VI / base de datos CosIng tras la evaluación independiente del comité científico SCCS, con amplios márgenes de seguridad.'
};

// 3. MITOS ANTI-CLICKBAIT (VISTA 2)
const MYTHS = [
  {
    id: 'callo',
    label: '«El callo solar entrena tu piel para no quemarse»',
    badge: 'Mito viral de riesgo',
    verdict: 'El «callo solar» no existe como protección segura: el bronceado indica daño previo en las células y ofrece una defensa mínima.',
    evidence: 'La melanina y el ligero engrosamiento cutáneo aportan apenas un SPF orientativo de 2 a 4. La radiación UV tiene efecto acumulativo en el ADN y aumenta el riesgo de fotoenvejecimiento y lesiones cutáneas a largo plazo.',
    technique: 'Falsa analogía biológica (comparar la piel con un músculo o un callo mecánico) + tono contracultural.',
    incentive: 'Monetización de atención y viralidad en vídeos cortos, cultura estética del bronceado y venta de programas de «salud ancestral».'
  },
  {
    id: 'casero',
    label: '«Protector solar casero con aceite de coco y óxido de zinc»',
    badge: 'Riesgo de infraprotección',
    verdict: 'Una mezcla casera no puede garantizar un SPF fiable ni uniforme sobre la piel.',
    evidence: 'El aceite de coco tiene un SPF muy bajo e insuficiente, y el óxido de zinc sin homogeneización profesional forma aglomerados que dejan huecos sin protección. Los fotoprotectores regulados superan ensayos normalizados (ISO 24444/24443).',
    technique: 'Apelación a lo «natural» como sinónimo automático de eficaz + simplificación extrema de la química de emulsiones.',
    incentive: 'Venta de e-books DIY, ingredientes a granel, asesorías holísticas y alto engagement en contenido casero.'
  },
  {
    id: 'toxica',
    label: '«Tu crema solar es más tóxica que el sol»',
    badge: 'Alarmismo descontextualizado',
    verdict: 'Los filtros solares autorizados en la UE se evalúan con estrictos márgenes de seguridad; el daño de la radiación UV sin protección sí está ampliamente demostrado.',
    evidence: 'La radiación UV solar es un carcinógeno conocido (IARC Grupo 1). En cambio, los filtros del Anexo VI europeo son revisados periódicamente por el comité independiente SCCS en las concentraciones reales de uso tópico.',
    technique: 'Alarma emocional + dato de laboratorio sin contexto (confundir peligro teórico de una sustancia aislada con riesgo real en fórmula).',
    incentive: 'Clickbait indignado (alta retención en redes), venta de productos alternativos no regulados o marketing del miedo de marcas rivales.'
  },
  {
    id: 'nublado',
    label: '«Si está nublado o hace frío en la nieve no hace falta protección»',
    badge: 'Confusión térmica frecuente',
    verdict: 'El frío y las nubes no bloquean la radiación UV; en la nieve la exposición puede ser incluso mayor que en la playa.',
    evidence: 'Confundimos el calor (radiación infrarroja) con la radiación ultravioleta. Las nubes finas dejan pasar gran parte de los UV, la altitud incrementa la radiación ~10–12% cada 1.000 m y la nieve fresca refleja hasta un 80%.',
    technique: 'Sesgo de sentido común (asociar quemadura solo con sensación de calor) reforzado por campañas centradas solo en verano.',
    incentive: 'En este caso suele ser inercia cultural y falta de comunicación estacional más que un incentivo directo de venta.'
  },
  {
    id: 'maquillaje',
    label: '«El maquillaje con SPF 15 ya equivale a un protector solar»',
    badge: 'Media verdad',
    verdict: 'El maquillaje con SPF suma un extra, pero casi nunca se aplica en la cantidad necesaria para ofrecer esa protección.',
    evidence: 'Los ensayos de SPF se realizan con 2 mg/cm². De base de maquillaje solemos aplicar entre 4 y 6 veces menos cantidad, reduciendo drásticamente el SPF real y dejando zonas sin cubrir.',
    technique: 'Falsa equivalencia comercial («todo en uno») que omite la variable clave de la dosis aplicada.',
    incentive: 'Simplificación publicitaria para vender conveniencia rápida sin explicar las condiciones reales de eficacia.'
  },
  {
    id: 'minerales',
    label: '«Las cremas minerales son las únicas seguras»',
    badge: 'Falsa dicotomía',
    verdict: 'Tanto los filtros minerales como los orgánicos autorizados en la UE cumplen los mismos estándares legales de seguridad.',
    evidence: 'Elegir un filtro mineral puede tener sentido por tolerancia en pieles muy reactivas o preferencias sensoriales, pero no significa que los filtros orgánicos regulados en la UE sean inseguros. El mejor fotoprotector es el que toleras y aplicas correctamente.',
    technique: 'Dicotomía «bueno vs. malo» basada en el origen del ingrediente (quimiofobia) en lugar de en la evidencia toxicológica.',
    incentive: 'Posicionamiento comercial «clean / sin químicos» que busca diferenciarse generando desconfianza hacia fórmulas competidoras.'
  },
  {
    id: 'yuka',
    label: '«Si una app como Yuka le pone un 20/100, mi crema es peligrosa»',
    badge: 'Confusión de criterio (España)',
    verdict: 'Una nota baja en apps de escaneo suele reflejar peligro teórico de un ingrediente aislado, no la seguridad real ni la eficacia SPF del producto.',
    evidence: 'Muchas apps penalizan filtros UV por estudios in vitro o dosis irreales sin evaluar la concentración real permitida por el comité europeo SCCS ni si el protector cumple el SPF/UVA prometido.',
    technique: 'Semáforo simplificado (rojo/verde) que reduce la toxicología y la eficacia solar a un número único.',
    incentive: 'Retención de usuarios en apps freemium y recomendación de productos alternativos con acuerdos o suscripciones.'
  },
  {
    id: 'supermercado',
    label: '«La crema de 5 € del supermercado protege igual que una de farmacia»',
    badge: 'Matiz clave (OCU / Farmacia)',
    verdict: 'Si ambas cumplen el ensayo ISO 24444, el SPF mínimo es real; la diferencia suele estar en la textura, el espectro UVA y la comodidad para usarla a diario.',
    evidence: 'En la UE cualquier fotoprotector legal debe cumplir el mismo estándar mínimo de SPF y seguridad (Reg. 1223/2009). Las fórmulas más avanzadas suelen invertir en acabados ligeros, resistencia al sudor, menor picor ocular o protección UVA largo.',
    technique: 'Titular polarizador («barato vs. caro») que omite que el mejor protector es el que realmente te aplicas en cantidad suficiente.',
    incentive: 'Alto volumen de clics en comparativas virales de verano y enfrentamiento comercial entre canales.'
  },
  {
    id: 'oral',
    label: '«Con cápsulas de fotoprotección oral ya no necesito crema»',
    badge: 'Media verdad peligrosa',
    verdict: 'La fotoprotección oral es un complemento antioxidante, nunca un sustituto de la crema solar ni de la sombra.',
    evidence: 'Los suplementos orales pueden ayudar a reducir el estrés oxidativo en pieles muy sensibles, pero no crean una barrera sobre la piel equivalente a un SPF 30 o 50+ ni evitan las quemaduras por sí solos.',
    technique: 'Falsa equivalencia («protegerse desde dentro sin mancharse») que confunde complemento con sustituto.',
    incentive: 'Alto margen comercial en nutricosmética y suplementación solar durante primavera y verano.'
  },
  {
    id: 'vitaminad',
    label: '«Si uso SPF 50 todos los días tendré déficit de vitamina D»',
    badge: 'Mito muy repetido en consulta',
    verdict: 'El uso habitual de fotoprotector no impide por sí solo mantener niveles adecuados de vitamina D y no justifica exponerse sin protección.',
    evidence: 'Ningún protector bloquea el 100% de la radiación y la síntesis de vitamina D se satura con exposiciones breves. Si existe déficit confirmado por analítica, los médicos recomiendan dieta o suplementación controlada, no quemarse al sol.',
    technique: 'Dilema falso («proteger la piel o tener vitamina D») usado para justificar la exposición sin filtro.',
    incentive: 'Contenido viral contracultural sobre «sol sin filtros» y venta de rutinas de biohacking.'
  }
];

// 4. GUÍA POR ESCENARIO REAL (VISTA 3)
const SCENARIOS = {
  diaria: {
    name: 'Vida diaria',
    desc: 'Desplazamientos urbanos, terrazas, parques y exposición acumulada junto a ventanas.',
    qty: 'Dos dedos extendidos para rostro y cuello (unos 1,2–1,5 ml) y una pequeña cantidad en el dorso de las manos.',
    barrier: 'Pereza diaria, sensación pesada o grasa y coste de usar fotoprotección todo el año.',
    tip: 'Elige un fluido ligero de absorción rápida que disfrutes aplicar; prioriza el hábito matinal y revisa el coste por aplicación.'
  },
  playa: {
    name: 'Playa / piscina',
    desc: 'Exposición directa prolongada, baños repetidos y reflexión sobre agua y arena.',
    qty: 'Dos dedos en rostro/cuello y unas 6–7 cucharillas de café (aprox. 30–35 ml) para todo el cuerpo adulto.',
    barrier: 'Olvidar reaplicar tras el baño o la toalla, y la presión estética por ponerse moreno rápido.',
    tip: 'Aplica antes de salir de casa sin prisas, lleva camiseta UPF y sombrilla para las horas centrales (12:00–16:00).'
  },
  trabajo: {
    name: 'Trabajo en exterior',
    desc: 'Construcción, agricultura, jardinería, reparto o mantenimiento con exposición crónica diaria.',
    qty: 'Dos dedos en rostro, orejas y nuca + una cucharilla en cada antebrazo si trabajas en manga corta.',
    barrier: 'Mezcla incómoda de crema grasa con sudor y polvo, falta de pausas y escasa cultura de prevención solar en obra.',
    tip: 'Combina gel-crema de secado rápido (sin escozor ocular) con gorra con cubrenuca, ropa transpirable UPF y dispensadores en zona de sombra.'
  },
  deporte: {
    name: 'Deportes al aire libre',
    desc: 'Running, ciclismo, pádel, trail o deportes náuticos con alta sudoración.',
    qty: 'Dos dedos en cara/cuello/orejas y cobertura generosa en hombros, brazos y parte posterior de las piernas.',
    barrier: 'Escozor en los ojos al sudar, manos resbaladizas y dificultad para parar a reaplicar.',
    tip: 'Usa geles testados oftalmológicamente resistentes al sudor y lleva un stick pequeño en el bolsillo para reaplicar sin mancharte.'
  },
  nieve: {
    name: 'Actividades en la nieve',
    desc: 'Esquí, snowboard y alta montaña con frío, viento, altitud y reflejo UV elevado.',
    qty: 'Crema abundante o 4 pasadas solapadas de stick en rostro, bajo la nariz, barbilla, orejas y bálsamo labial SPF 50+.',
    barrier: 'El frío elimina la sensación de alerta térmica mientras la nieve fresca refleja hasta un 80% de la radiación UV.',
    tip: 'Lleva un stick anhidro en el bolsillo de la chaqueta para reaplicar con guantes en el telesilla y usa siempre gafas/máscara homologadas.'
  }
};

// 5. ZONAS OLVIDADAS (VISTA 4)
const ZONES = [
  { name: 'Párpados y contorno', tip: 'Usa fórmulas testadas oftalmológicamente o un stick alrededor del ojo, y complétalo siempre con gafas de sol con filtro UV.' },
  { name: 'Orejas (borde superior)', tip: 'Una de las zonas con mayor acumulación solar, sobre todo con pelo corto o recogido: pasa los restos de crema por detrás y por el borde.' },
  { name: 'Puente de la nariz', tip: 'Recibe radiación perpendicular todo el año; reaplica un toque extra con stick si practicas deporte o esquías.' },
  { name: 'Cuello y nuca', tip: 'Muy olvidada al caminar, ir en bici o trabajar agachado. Extiende la crema hasta la línea del pelo y el escote.' },
  { name: 'Labios', tip: 'La piel labial tiene muy poca melanina: utiliza un bálsamo labial específico con SPF 30 o 50+.' },
  { name: 'Dorso de las manos', tip: 'Expuesto a diario al conducir o caminar; aplica una gota al terminar con el rostro y tras lavarte las manos.' },
  { name: 'Empeines', tip: 'En playa, piscina o con sandalias suelen quemarse con facilidad. Recuerda incluirlos antes de salir.' }
];

// =========================================================================
// STATE & STORAGE
// =========================================================================
const STORAGE_KEY = 'verisol_demo_products_v1';
let currentLang = 'es';
let products = loadProducts();
let activeProductId = products[0].id;
let activeRiskMode = 'peligro';
let activeScenarioKey = 'diaria';
let selectedSpf = 50;

function loadProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length >= 3) return parsed;
    }
  } catch { /* fallback */ }
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

function saveProducts() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(products)); } catch { /* ignore */ }
}

// =========================================================================
// NAVIGATION, THEME & LANGUAGE
// =========================================================================
function switchView(viewId) {
  document.querySelectorAll('.app-view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewId}`));
  document.querySelectorAll('.nav-btn, .m-nav-btn').forEach((btn) => {
    const active = btn.dataset.view === viewId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-btn, .m-nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.getElementById('brand-home').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('pasaporte');
});

// Language ES / CA
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Light / Dark Mode
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  const next = cur === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('verisol_theme', next); } catch { /* ignore */ }
});
try {
  const savedTheme = localStorage.getItem('verisol_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
} catch { /* ignore */ }

// Governance Modal
const govModal = document.getElementById('governance-modal');
function openGovModal() {
  govModal.classList.remove('hidden');
  document.getElementById('close-governance-btn').focus();
}
function closeGovModal() {
  govModal.classList.add('hidden');
}
document.getElementById('open-governance-btn').addEventListener('click', openGovModal);
document.getElementById('banner-gov-link').addEventListener('click', openGovModal);
document.getElementById('footer-gov-link').addEventListener('click', openGovModal);
document.getElementById('close-governance-btn').addEventListener('click', closeGovModal);
document.getElementById('close-governance-cta').addEventListener('click', closeGovModal);
govModal.addEventListener('click', (e) => { if (e.target === govModal) closeGovModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !govModal.classList.contains('hidden')) closeGovModal(); });

// =========================================================================
// VISTA 1: PASAPORTE SOLAR
// =========================================================================
function renderProductSelector() {
  const wrap = document.getElementById('product-selector');
  wrap.innerHTML = products
    .map((p) => `
      <button type="button" class="prod-select-card ${p.id === activeProductId ? 'active' : ''}" data-pid="${p.id}">
        <div>
          <strong>${p.shortTitle || p.name}</strong>
          <span>${p.scenario}</span>
        </div>
        <span class="tag tag-petrol">${p.spf}</span>
      </button>
    `)
    .join('');

  wrap.querySelectorAll('.prod-select-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProductId = btn.dataset.pid;
      renderProductSelector();
      renderPassport();
    });
  });
}

function renderPassport() {
  const p = products.find((item) => item.id === activeProductId) || products[0];
  document.getElementById('pp-scenario').textContent = p.scenario;
  document.getElementById('pp-batch').textContent = p.batch;
  document.getElementById('pp-name').textContent = p.name;
  document.getElementById('pp-brand').textContent = p.brand;
  document.getElementById('pp-spf-label').textContent = p.spf;
  document.getElementById('pp-uva-label').textContent = p.uva;

  document.getElementById('pp-tests').innerHTML = p.tests
    .map((t) => `<div class="test-tile"><span>${t.label}</span><strong>${t.value}</strong><small>${t.note}</small></div>`)
    .join('');

  const sensoryList = p.sensory || DEFAULT_PRODUCTS[0].sensory;
  document.getElementById('pp-sensory').innerHTML = sensoryList
    .map((s) => `<div class="sensory-item"><span>${s.label}<small>${s.text}</small></span><div class="sensory-track"><div class="sensory-fill" style="width:${s.pct}%"></div></div></div>`)
    .join('');

  const pharmList = p.pharmacy || DEFAULT_PRODUCTS[0].pharmacy;
  document.getElementById('pp-pharmacy-panel').innerHTML =
    `<strong>Resumen rápido de mostrador (Farmacia / Parafarmacia · Demo)</strong><ul>${pharmList.map((i) => `<li>${i}</li>`).join('')}</ul>`;

  document.getElementById('pp-does').innerHTML = p.does.map((d) => `<li>${d}</li>`).join('');
  document.getElementById('pp-doesnot').innerHTML = p.doesNot.map((d) => `<li>${d}</li>`).join('');

  document.getElementById('pp-filters').innerHTML = p.filters
    .map((f) => `<div class="filter-row"><strong>${f.name}</strong><span class="filter-type">${f.type}</span><p>${f.desc}</p></div>`)
    .join('');

  document.getElementById('pp-usage').innerHTML = p.usage
    .map((u) => `<div class="usage-tile"><strong>${u.title}</strong><p>${u.text}</p></div>`)
    .join('');

  document.getElementById('pp-transparency-rows').innerHTML = p.transparency
    .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`)
    .join('');

  document.getElementById('translator-copy').textContent = RISK_TRANSLATOR[activeRiskMode];
}

document.querySelectorAll('.subtab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.subtab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const target = tab.dataset.pptab;
    document.querySelectorAll('.subtab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `pptab-${target}`);
    });
  });
});

document.getElementById('pharmacy-mode-toggle').addEventListener('change', (e) => {
  document.getElementById('pp-pharmacy-panel').classList.toggle('hidden', !e.target.checked);
});

document.querySelectorAll('[data-riskmode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-riskmode]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeRiskMode = btn.dataset.riskmode;
    document.getElementById('translator-copy').textContent = RISK_TRANSLATOR[activeRiskMode];
  });
});

// =========================================================================
// VISTA 2: VERIFICADOR ANTI-CLICKBAIT
// =========================================================================
function renderMythChips() {
  const wrap = document.getElementById('myth-chips');
  wrap.innerHTML = MYTHS
    .map((m, i) => `<button type="button" class="chip-btn ${i === 0 ? 'active' : ''}" data-mid="${m.id}">${m.label}</button>`)
    .join('');

  wrap.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      wrap.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const myth = MYTHS.find((m) => m.id === btn.dataset.mid);
      if (myth) showMythResult(myth);
    });
  });
}

let activeMythObj = MYTHS[0];

function showMythResult(m) {
  activeMythObj = m;
  document.getElementById('vo-badge').textContent = m.badge;
  document.getElementById('vo-title').textContent = m.label;
  document.getElementById('vo-verdict').textContent = m.verdict;
  document.getElementById('vo-evidence').textContent = m.evidence;
  document.getElementById('vo-technique').textContent = m.technique;
  document.getElementById('vo-incentive').textContent = m.incentive;
  document.getElementById('wa-feedback').textContent = '';
}

function verifyFreeText(raw) {
  const text = raw.trim().toLowerCase();
  if (!text) return;
  if (text.includes('callo') || text.includes('curt')) return showMythResult(MYTHS[0]);
  if (text.includes('casero') || text.includes('coco') || text.includes('frambuesa') || text.includes('diy')) return showMythResult(MYTHS[1]);
  if (text.includes('yuka') || text.includes('20/100') || text.includes('puntuaci')) return showMythResult(MYTHS[6]);
  if (text.includes('supermercado') || text.includes('mercadona') || text.includes('ocu') || text.includes('barat') || text.includes('farmacia')) return showMythResult(MYTHS[7]);
  if (text.includes('oral') || text.includes('cápsula') || text.includes('capsula') || text.includes('pastilla')) return showMythResult(MYTHS[8]);
  if (text.includes('vitamina d') || text.includes('déficit') || text.includes('deficit')) return showMythResult(MYTHS[9]);
  if (text.includes('tóxic') || text.includes('toxic') || text.includes('cáncer') || text.includes('veneno')) return showMythResult(MYTHS[2]);
  if (text.includes('nubl') || text.includes('frío') || text.includes('frio') || text.includes('nieve')) return showMythResult(MYTHS[3]);
  if (text.includes('maquill') || text.includes('base') || text.includes('spf 15')) return showMythResult(MYTHS[4]);
  if (text.includes('mineral') || text.includes('químic') || text.includes('quimic')) return showMythResult(MYTHS[5]);

  showMythResult({
    label: `«${raw.trim()}»`,
    badge: 'Análisis orientativo de titular',
    verdict: 'Conviene contrastar este titular antes de cambiar tus hábitos de fotoprotección.',
    evidence: 'En fotoprotección, la información fiable cita ensayos normalizados (ISO 24444 / 24443), marco regulatorio europeo (CosIng / SCCS / AEMPS) y reconoce siempre las limitaciones del producto.',
    technique: 'Posible brecha de curiosidad o afirmación categórica diseñada para captar atención rápida en redes sociales.',
    incentive: 'Revisa quién publica el mensaje: si monetiza clics, vende una alternativa no regulada o intenta diferenciarse generando miedo.'
  });
}

document.getElementById('share-wa-btn').addEventListener('click', async () => {
  const m = activeMythObj;
  const txt = `VeriSol by MuttuLab · Verificación rápida\n${m.label}\n• Veredicto: ${m.verdict}\n• Evidencia: ${m.evidence}`;
  try {
    await navigator.clipboard.writeText(txt);
    document.getElementById('wa-feedback').textContent = 'Resumen copiado para WhatsApp / Stories.';
  } catch {
    document.getElementById('wa-feedback').textContent = 'Resumen listo para compartir.';
  }
});

document.getElementById('verify-btn').addEventListener('click', () => {
  const val = document.getElementById('myth-input').value;
  if (!val.trim()) return;
  document.querySelectorAll('#myth-chips .chip-btn').forEach((b) => b.classList.remove('active'));
  verifyFreeText(val);
});

document.getElementById('myth-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); document.getElementById('verify-btn').click(); }
});

// =========================================================================
// VISTA 3 (MVP): PANEL B2B (AUDITOR DE CLAIMS + QR SVG + GUION 15–30s)
// =========================================================================
const CLAIM_RULES = [
  { regex: /pantalla\s+total|bloqueo\s+total/i, issue: '«Pantalla total / bloqueo total»', fix: 'Sustituye por «Protección muy alta SPF 50+» (Recomendación 2006/647/CE).' },
  { regex: /100\s*%\s*(libre\s+de\s+químicos|sin\s+químicos|protección)?|libre\s+de\s+químicos|sin\s+filtros\s+químicos|sin\s+parabenos/i, issue: '«Sin químicos / sin parabenos»', fix: 'Criterio 5 Reg. 655/2013 (Imparcialidad) y guías AEMPS/Stanpa: no denigres ingredientes legalmente autorizados.' },
  { regex: /protege\s+todo\s+el\s+día|todo\s+el\s+día\s+sin\s+reaplicar/i, issue: '«Protege todo el día»', fix: 'Sustituye por «Reaplicar con frecuencia, especialmente tras transpirar, bañarse o secarse».' },
  { regex: /waterproof/i, issue: '«Waterproof»', fix: 'Usa «Resistente al agua» o «Muy resistente al agua» según ensayo ISO 16217.' },
  { regex: /reef\s*safe|respetuoso\s+con\s+los\s+océanos|eco\s*friendly/i, issue: '«Reef safe / eco-friendly» sin prueba', fix: 'Sin estándar oficial armonizado en la UE (riesgo de greenwashing, Dir. 2024/825). Explica ensayos concretos de biodegradabilidad si los tienes.' },
  { regex: /dermatológicamente\s+aprobado/i, issue: '«Dermatológicamente aprobado»', fix: 'En España (Autocontrol/AEMPS) usa «Testado bajo control dermatológico» si dispones del estudio.' },
  { regex: /hipoalergénico/i, issue: '«Hipoalergénico»', fix: 'Requiere justificación específica de muy bajo potencial alergénico según la guía técnica del Reg. 655/2013.' },
  { regex: /sustituye\s+al\s+dermatólogo|cura|previene\s+el\s+cáncer/i, issue: 'Alegación médica no cosmética', fix: 'En la UE los fotoprotectores son cosméticos (Reg. 1223/2009): habla de protección frente a radiación UVA/UVB, sin alegaciones médicas.' },
  { regex: /clean\s+sin\s+tóxicos|sin\s+tóxicos/i, issue: '«Clean / sin tóxicos»', fix: 'Evita mensajes de miedo sobre ingredientes legalmente autorizados (Criterio de imparcialidad, Reg. 655/2013).' }
];

let activeB2bResourceTab = 'script';

function runClaimsAuditor() {
  const text = document.getElementById('b2b-claims').value;
  const box = document.getElementById('claims-auditor');
  const findings = CLAIM_RULES.filter((r) => r.regex.test(text));

  if (findings.length === 0) {
    box.className = 'auditor-box auditor-ok';
    box.innerHTML = '<strong>Auditor orientativo: sin alertas detectadas.</strong><p style="margin:4px 0 0;">El texto evita expresiones ambiguas o prohibidas y resulta claro para el consumidor medio (Reg. UE 655/2013).</p>';
  } else {
    box.className = 'auditor-box auditor-warn';
    box.innerHTML = `<strong>Auditor orientativo: ${findings.length} expresión(es) a revisar</strong><ul>${findings
      .map((f) => `<li><strong>${f.issue}:</strong> ${f.fix}</li>`)
      .join('')}</ul>`;
  }
}

// Deterministic clean SVG QR preview generator (decorative-scannable grid seeded by product ID)
function renderQrSvg(seedStr) {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const size = 21;
  const cells = [];
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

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
      if (dark) cells.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#1D2A29"/>`);
    }
  }
  document.getElementById('qr-svg-wrap').innerHTML =
    `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" role="img" aria-label="Código QR de demostración">${cells.join('')}</svg>`;
}

function updateB2bPreview() {
  const name = document.getElementById('b2b-name').value.trim() || 'Producto Solar Demo';
  const scenario = document.getElementById('b2b-scenario').value;
  const spf = document.getElementById('b2b-spf').value;

  document.getElementById('qr-prod-title').textContent = name;
  document.getElementById('qr-link-label').textContent = `Enlace interno demo: #pasaporte/custom`;
  renderQrSvg(`${name}-${spf}-${scenario}`);

  const script =
    `[0–5 s · Gancho honesto]\n` +
    `«¿Sabías que ningún protector solar bloquea el 100% ni dura todo el día? Te enseñamos qué hace —y qué NO hace— ${name}.»\n\n` +
    `[5–20 s · Dato verificable]\n` +
    `«Está formulado para ${scenario.toLowerCase()} con ${spf} testado bajo norma europea ISO 24444 y protección UVA en círculo. Escaneando el QR del envase ves sus filtros explicados sin miedo y el lote real.»\n\n` +
    `[20–30 s · Cierre útil]\n` +
    `«Aplica la cantidad adecuada (dos dedos en rostro), reaplica cada 2 horas y combínalo con sombra y gafas. Ciencia clara, cero bulos.»`;

  const brief =
    `BRIEFING PARA CREADORES / INFLUENCERS — ${name} (Reg. UE 655/2013 · AEMPS / Autocontrol)\n\n` +
    `SÍ PUEDES DECIR:\n` +
    `• «Protección ${spf} con UVA en círculo pensada para ${scenario.toLowerCase()}.»\n` +
    `• «Puedes escanear el QR del envase para ver los ensayos y qué hace y qué NO hace.»\n` +
    `• «Recuerda aplicar la cantidad adecuada y reaplicar cada 2 horas.»\n\n` +
    `NO DEBES DECIR (riesgo legal / desinformación):\n` +
    `• Evita «pantalla total», «100% protección», «waterproof» o «dura todo el día».\n` +
    `• Evita «sin químicos», «sin tóxicos» o «reef safe» sin ensayo verificable.\n` +
    `• Nunca afirmes que «previene o cura el cáncer» ni que sustituye al dermatólogo.\n` +
    `• Señaliza siempre la colaboración comercial (#Publicidad / #Publi).`;

  document.getElementById('social-script-output').textContent = activeB2bResourceTab === 'brief' ? brief : script;
  runClaimsAuditor();
}

document.querySelectorAll('[data-b2btab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-b2btab]').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    activeB2bResourceTab = btn.dataset.b2btab;
    updateB2bPreview();
  });
});

['b2b-name', 'b2b-scenario', 'b2b-spf', 'b2b-claims'].forEach((id) => {
  document.getElementById(id).addEventListener('input', updateB2bPreview);
  document.getElementById(id).addEventListener('change', updateB2bPreview);
});

document.getElementById('b2b-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('b2b-name').value.trim() || 'Producto Demo B2B';
  const scenario = document.getElementById('b2b-scenario').value;
  const spf = document.getElementById('b2b-spf').value;

  const customProd = {
    id: 'custom',
    shortTitle: `${name.slice(0, 24)}${name.length > 24 ? '…' : ''}`,
    name,
    brand: 'Marca creada en Panel B2B · MuttuLab (Demo)',
    scenario,
    spf,
    uva: 'UVA en círculo',
    batch: 'Lote demo: ML-CUSTOM',
    tests: [
      { label: 'Protección UVB (ISO 24444)', value: `${spf} (Demo)`, note: 'Configurado desde el Panel B2B.' },
      { label: 'Protección UVA (ISO 24443)', value: '≥1/3 del SPF', note: 'Estándar europeo del círculo UVA.' },
      { label: 'Escenario principal', value: scenario, note: 'Adaptado a las barreras de este entorno.' }
    ],
    does: [
      `Protección cosmética ${spf} frente a radiación UVB y UVA orientada a ${scenario.toLowerCase()}.`,
      'Alegaciones revisadas con el auditor orientativo del Reglamento (UE) 655/2013.'
    ],
    doesNot: [
      'NO bloquea el 100% de la radiación ni sustituye medidas físicas (sombra, ropa, gafas).',
      'NO evita la reaplicación periódica tras 2 horas, sudor o baño.'
    ],
    filters: DEFAULT_PRODUCTS[0].filters,
    usage: DEFAULT_PRODUCTS[0].usage,
    transparency: [
      ['Lote (demo)', 'ML-CUSTOM · Datos de demostración'],
      ['Estado', 'Borrador B2B guardado en navegador (localStorage)'],
      ['Marco legal', 'Reglamento (CE) 1223/2009 · Reglamento (UE) 655/2013']
    ]
  };

  const idx = products.findIndex((p) => p.id === 'custom');
  if (idx >= 0) products[idx] = customProd;
  else products.push(customProd);

  saveProducts();
  activeProductId = 'custom';
  renderProductSelector();
  renderPassport();
  document.getElementById('b2b-status').textContent = 'Producto demo guardado en tu Pasaporte Solar.';
  switchView('pasaporte');
});

document.getElementById('open-from-qr-btn').addEventListener('click', () => {
  const hasCustom = products.some((p) => p.id === 'custom');
  if (!hasCustom) {
    document.getElementById('b2b-form').requestSubmit();
  } else {
    activeProductId = 'custom';
    renderProductSelector();
    renderPassport();
    switchView('pasaporte');
  }
});

document.getElementById('reset-demo-btn').addEventListener('click', () => {
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProducts();
  activeProductId = products[0].id;
  renderProductSelector();
  renderPassport();
  document.getElementById('b2b-status').textContent = 'Productos de ejemplo restaurados.';
});

document.getElementById('copy-script-btn').addEventListener('click', async () => {
  const text = document.getElementById('social-script-output').textContent;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById('script-feedback').textContent = 'Guion copiado al portapapeles.';
  } catch {
    document.getElementById('script-feedback').textContent = 'Guion listo para copiar.';
  }
});

// =========================================================================
// INIT (MVP 3 FUNCIONES BÁSICAS)
// =========================================================================
renderProductSelector();
renderPassport();
renderMythChips();
showMythResult(MYTHS[0]);
updateB2bPreview();
