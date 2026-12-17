export function detectSystemLang() {
  try {
    const saved = localStorage.getItem('verisol_lang');
    if (saved === 'es' || saved === 'ca') return saved;
  } catch { /* ignore */ }
  const navLang = (typeof navigator !== 'undefined' && (navigator.language || navigator.languages?.[0] || '')) || '';
  return navLang.toLowerCase().startsWith('ca') ? 'ca' : 'es';
}

export const UI = {
  es: {
    brandSub: 'by MuttuLab',
    nav1: 'Productos', nav2: 'Mitos', navReto: 'Reto 21 días', navRetoMob: 'Reto 21d', nav3: 'Mi Empresa', nav4: 'Panel VeriSol',
    scanQr: 'Escanear QR', access: 'Acceso', govBtn: 'Neutralidad',
    v1Title: 'Pasaporte Solar', v1Sub: 'Qué hace, qué no hace y qué opinan los usuarios de cada solar.',
    v2Title: 'Mitos solares', v2Sub: 'Respuestas claras frente a bulos de redes y reseñas engañosas.',
    v3Title: 'Mi Empresa', v3Sub: 'Responde a las reseñas de tus productos y genera sus códigos QR.',
    v4Title: 'Panel VeriSol', v4Sub: 'Moderación de reseñas, mitos oficiales y gestión de cuentas.',
    tabSummary: 'Resumen', tabReviews: 'Reseñas', tabFilters: 'Filtros y datos', tabCompare: 'Comparar',
    downloadQr: 'Descargar QR', pharmacyView: 'Vista farmacia', pharmacyCard: 'Ficha rápida de mostrador',
    rateOrReport: 'Valorar o reportar', shareCard: 'Compartir tarjeta',
    doesTitle: 'Qué sí hace', doesNotTitle: 'Qué no hace', sensoryTitle: 'Perfil sensorial',
    reviewsTitle: 'Reseñas e incidencias', reviewsImmutable: 'Registro inmutable: las marcas solo pueden responder debajo del comentario.',
    addReview: '+ Añadir reseña', closeForm: 'Cerrar formulario', replyFromB2b: 'Solo respuesta desde Mi Empresa',
    newReviewTitle: 'Nueva valoración o reporte', consumerNoReg: 'Consumidor · sin registro',
    aliasLabel: 'Nombre o alias (opcional)', aliasPlaceholder: 'Ej. Ana G. (o déjalo vacío para publicar como anónimo)',
    ratingLabel: 'Valoración', skinLabel: 'Tipo de piel', categoryLabel: 'Categoría', contextLabel: 'Contexto de uso',
    obsLabel: 'Selecciona lo que has observado (puedes marcar varias)', detailLabel: 'Detalle adicional (opcional si ya marcaste opciones arriba)',
    detailPlaceholder: 'Añade cualquier detalle útil sobre tu experiencia o el bulo visto...',
    publishReview: 'Publicar reseña', cancel: 'Cancelar', allSkins: 'Todas las pieles', noReviewsFilter: 'No hay reseñas para este filtro.',
    verifiedPharm: 'Farmacia verificada', consumerRole: 'Consumidor', officialReply: 'Respuesta oficial de',
    riskTitle: 'Peligro teórico vs. riesgo real', riskIso: 'Ingrediente aislado', riskEu: 'En fórmula UE',
    riskIsoText: 'En laboratorio se analiza un ingrediente aislado a dosis muy altas para conocer su límite teórico. Sacar ese dato de contexto suele generar titulares alarmistas.',
    riskEuText: 'En un cosmético regulado en la UE, la seguridad real depende de la dosis en la fórmula, el uso sobre la piel y los límites fijados en CosIng tras la revisión del comité SCCS.',
    solarA: 'Solar A', solarB: 'Solar B', protection: 'Protección', rating: 'Valoración', texture: 'Textura',
    noReviewsYet: 'Sin reseñas aún', viewSheet: 'Ver ficha',
    tabVerifier: 'Verificador', tabObservatory: 'Observatorio global',
    searchMythPh: 'Busca un mito o pega un titular...', searchBtn: 'Buscar',
    all: 'Todos', redes: 'Redes', resenas: 'Reseñas',
    verdict: 'Veredicto', evidence: 'Evidencia', whyMisleads: 'Por qué engaña', interestBehind: 'Interés detrás',
    copyText: 'Copiar texto', textCopied: 'Texto copiado.',
    obsTitle: 'Observatorio global anonimizado', obsSub: 'Reportes públicos sin exponer marca ni producto.',
    colCat: 'Categoría', colProfile: 'Perfil', colSkin: 'Tipo de piel', colRating: 'Valoración', colReport: 'Incidencia / bulo', colStatus: 'Estado',
    replied: 'Respondido', pending: 'Pendiente', pharmacyShort: 'Farmacia',
    b2bTabQr: 'Fichas y códigos QR', b2bTabInbox: 'Bandeja privada',
    kpiTotal: 'Total reportes', kpiPending: 'Pendientes', kpiReplied: 'Respondidos', kpiAvg: 'Valoración media',
    b2bInboxTitle: 'Reportes exclusivos de', b2bInboxSub: 'Las reseñas no se pueden editar ni borrar; tu respuesta aparece debajo del comentario.',
    noReportsFilter: 'No hay reportes en este filtro.', replyTplPh: 'Insertar plantilla conforme a Reg. 655/2013...',
    replyPh: 'Elige una plantilla o redacta tu respuesta con lenguaje llano...', updateReply: 'Actualizar respuesta', publishReply: 'Publicar respuesta',
    reviewBeforePub: 'Revisa antes de publicar:',
    qrGenTitle: 'Generador de QR para envases', clientProd: 'Producto del cliente', onScanOpens: 'Al escanear abre',
    optCard: 'Tarjeta del producto + enlace', optPassport: 'Ficha completa del producto', copyLink: 'Copiar enlace',
    saveProduct: 'Guardar producto', script: 'Guion', creatorGuide: 'Guía creadores', copy: 'Copiar',
    vsTabMod: 'Moderación', vsTabMyth: 'Publicar mito oficial', vsTabQrs: 'Códigos QR clientes', vsTabUsers: 'Cuentas',
    deleteBtn: 'Eliminar', deactivate: 'Desactivar', reactivate: 'Reactivar', activeStatus: 'Activa', disabledStatus: 'Desactivada',
    mainAccount: 'Principal', newAccount: '+ Nueva cuenta',
    authTitle: 'Acceso y cuentas', loginTab: 'Iniciar sesión', registerTab: 'Crear cuenta (Farmacia / Empresa)',
    emailLabel: 'Correo electrónico', passLabel: 'Contraseña', enterBtn: 'Entrar', logoutConsumer: 'Cerrar sesión (modo consumidor)',
    quickConsumerTitle: 'Acceso rápido · Usuario normal (sin cuenta)', quickConsumerName: 'Usuario normal (Consumidor)',
    quickConsumerDesc: 'Acceso libre sin cuenta · Productos, Mitos, Reto 21 días y Reseñas',
    quickTeam: 'Acceso rápido · Equipo VeriSol', quickPharm: 'Acceso rápido · Farmacéuticos', quickComp: 'Acceso rápido · Empresas (aisladas por marca)',
    regNote: 'Los consumidores no necesitan crear cuenta para consultar fichas ni publicar reseñas. El registro es exclusivo para farmacéuticos y empresas.',
    createAndEnter: 'Crear cuenta y entrar',
    shareModalTitle: 'Compartir tarjeta', mythRespondsTo: 'Mito al que responde',
    cardMythKicker: 'Bulo en redes · Qué dice la evidencia', cardFullSheet: 'Ficha completa del producto',
    followUs: 'Síguenos:', shareImageBlock: 'Compartir como imagen o en redes', shareImageBtn: 'Compartir imagen',
    dlBlock: 'Descargar o copiar (Instagram Stories / TikTok)', dlPng: 'Descargar imagen PNG', copyTextLink: 'Copiar texto y enlace',
    govTitle: 'Neutralidad', govClose: 'Entendido',
    govR1T: 'Criterios fijos para todas las marcas', govR1D: 'Ninguna empresa puede ocultar el bloque «Qué no hace» ni ver los reportes privados de otra marca.',
    govR2T: 'Evidencia externa y normativa UE', govR2D: 'Basado en ensayos ISO 24444/24443, SCCS/CosIng y el Reglamento (UE) 655/2013.',
    govR3T: 'Observatorio global anonimizado', govR3D: 'Los reportes públicos en Mitos nunca exponen la marca ni el producto; solo las tendencias generales.',
    qrModalTitle: 'Escanear QR del producto', qrModalSub: 'Comprueba el envase con la cámara, sube una foto del QR o prueba un código.',
    qrVerified: 'Producto verificado en VeriSol', qrViewFull: 'Ver ficha completa', qrViewCard: 'Ver tarjeta compartible', qrScanOther: 'Escanear otro',
    qrPointHint: 'Apunta al código QR del envase solar', qrOpenCam: 'Abrir cámara', qrUploadImg: 'Subir foto QR',
    qrFocusHint: 'Enfoca el QR dentro del recuadro…', qrStopCam: 'Detener cámara',
    qrManualPh: 'O escribe código / enlace (ej. T-01, T-02…)', qrSimTitle: 'Simular escaneo rápido'
  },
  ca: {
    brandSub: 'by MuttuLab',
    nav1: 'Productes', nav2: 'Mites', navReto: 'Repte 21 dies', navRetoMob: 'Repte 21d', nav3: 'La meva Empresa', nav4: 'Panell VeriSol',
    scanQr: 'Escanejar QR', access: 'Accés', govBtn: 'Neutralitat',
    v1Title: 'Passaport Solar', v1Sub: 'Què fa, què no fa i què opinen els usuaris de cada solar.',
    v2Title: 'Mites solars', v2Sub: 'Respostes clares davant notícies falses de xarxes i ressenyes enganyoses.',
    v3Title: 'La meva Empresa', v3Sub: 'Respon a les ressenyes dels teus productes i genera els seus codis QR.',
    v4Title: 'Panell VeriSol', v4Sub: 'Moderació de ressenyes, mites oficials i gestió de comptes.',
    tabSummary: 'Resum', tabReviews: 'Ressenyes', tabFilters: 'Filtres i dades', tabCompare: 'Comparar',
    downloadQr: 'Descarregar QR', pharmacyView: 'Vista farmàcia', pharmacyCard: 'Fitxa ràpida de taulell',
    rateOrReport: 'Valorar o reportar', shareCard: 'Compartir targeta',
    doesTitle: 'Què sí fa', doesNotTitle: 'Què no fa', sensoryTitle: 'Perfil sensorial',
    reviewsTitle: 'Ressenyes i incidències', reviewsImmutable: 'Registre immutable: les marques només poden respondre sota el comentari.',
    addReview: '+ Afegir ressenya', closeForm: 'Tancar formulari', replyFromB2b: 'Només resposta des de La meva Empresa',
    newReviewTitle: 'Nova valoració o report', consumerNoReg: 'Consumidor · sense registre',
    aliasLabel: 'Nom o àlies (opcional)', aliasPlaceholder: 'Ex. Anna G. (o deixa-ho buit per publicar com a anònim)',
    ratingLabel: 'Valoració', skinLabel: 'Tipus de pell', categoryLabel: 'Categoria', contextLabel: 'Context d’ús',
    obsLabel: 'Selecciona el que has observat (en pots marcar diverses)', detailLabel: 'Detall addicional (opcional si ja has marcat opcions)',
    detailPlaceholder: 'Afegeix qualsevol detall útil sobre la teva experiència o el bulo vist...',
    publishReview: 'Publicar ressenya', cancel: 'Cancel·lar', allSkins: 'Totes les pells', noReviewsFilter: 'No hi ha ressenyes per a aquest filtre.',
    verifiedPharm: 'Farmàcia verificada', consumerRole: 'Consumidor', officialReply: 'Resposta oficial de',
    riskTitle: 'Perill teòric vs. risc real', riskIso: 'Ingredient aïllat', riskEu: 'En fórmula UE',
    riskIsoText: 'Al laboratori s’analitza un ingredient aïllat a dosis molt altes per conèixer-ne el límit teòric. Treure aquesta dada de context sol generar titulars alarmistes.',
    riskEuText: 'En un cosmètic regulat a la UE, la seguretat real depèn de la dosi a la fórmula, l’ús sobre la pell i els límits fixats a CosIng després de la revisió del comitè SCCS.',
    solarA: 'Solar A', solarB: 'Solar B', protection: 'Protecció', rating: 'Valoració', texture: 'Textura',
    noReviewsYet: 'Encara sense ressenyes', viewSheet: 'Veure fitxa',
    tabVerifier: 'Verificador', tabObservatory: 'Observatori global',
    searchMythPh: 'Cerca un mite o enganxa un titular...', searchBtn: 'Cercar',
    all: 'Tots', redes: 'Xarxes', resenas: 'Ressenyes',
    verdict: 'Veredicte', evidence: 'Evidència', whyMisleads: 'Per què enganya', interestBehind: 'Interès darrere',
    copyText: 'Copiar text', textCopied: 'Text copiat.',
    obsTitle: 'Observatori global anonimitzat', obsSub: 'Reports públics sense exposar marca ni producte.',
    colCat: 'Categoria', colProfile: 'Perfil', colSkin: 'Tipus de pell', colRating: 'Valoració', colReport: 'Incidència / bulo', colStatus: 'Estat',
    replied: 'Respost', pending: 'Pendent', pharmacyShort: 'Farmàcia',
    b2bTabQr: 'Fitxes i codis QR', b2bTabInbox: 'Safata privada',
    kpiTotal: 'Total reports', kpiPending: 'Pendents', kpiReplied: 'Respostos', kpiAvg: 'Valoració mitjana',
    b2bInboxTitle: 'Reports exclusius de', b2bInboxSub: 'Les ressenyes no es poden editar ni esborrar; la teva resposta apareix sota el comentari.',
    noReportsFilter: 'No hi ha reports en aquest filtre.', replyTplPh: 'Inserir plantilla conforme al Reg. 655/2013...',
    replyPh: 'Tria una plantilla o redacta la resposta amb llenguatge planer...', updateReply: 'Actualitzar resposta', publishReply: 'Publicar resposta',
    reviewBeforePub: 'Revisa abans de publicar:',
    qrGenTitle: 'Generador de QR per a envasos', clientProd: 'Producte del client', onScanOpens: 'En escanejar obre',
    optCard: 'Targeta del producte + enllaç', optPassport: 'Fitxa completa del producte', copyLink: 'Copiar enllaç',
    saveProduct: 'Desar producte', script: 'Guió', creatorGuide: 'Guia creadors', copy: 'Copiar',
    vsTabMod: 'Moderació', vsTabMyth: 'Publicar mite oficial', vsTabQrs: 'Codis QR clients', vsTabUsers: 'Comptes',
    deleteBtn: 'Eliminar', deactivate: 'Desactivar', reactivate: 'Reactivar', activeStatus: 'Actiu', disabledStatus: 'Desactivat',
    mainAccount: 'Principal', newAccount: '+ Nou compte',
    authTitle: 'Accés i comptes', loginTab: 'Iniciar sessió', registerTab: 'Crear compte (Farmàcia / Empresa)',
    emailLabel: 'Correu electrònic', passLabel: 'Contrasenya', enterBtn: 'Entrar', logoutConsumer: 'Tancar sessió (mode consumidor)',
    quickConsumerTitle: 'Accés ràpid · Usuari normal (sense compte)', quickConsumerName: 'Usuari normal (Consumidor)',
    quickConsumerDesc: 'Accés lliure sense compte · Productes, Mites, Repte 21 dies i Ressenyes',
    quickTeam: 'Accés ràpid · Equip VeriSol', quickPharm: 'Accés ràpid · Farmacèutics', quickComp: 'Accés ràpid · Empreses (aïllades per marca)',
    regNote: 'Els consumidors no necessiten crear compte per consultar fitxes ni publicar ressenyes. El registre és exclusiu per a farmacèutics i empreses.',
    createAndEnter: 'Crear compte i entrar',
    shareModalTitle: 'Compartir targeta', mythRespondsTo: 'Mite al qual respon',
    cardMythKicker: 'Bulo a xarxes · Què diu l’evidència', cardFullSheet: 'Fitxa completa del producte',
    followUs: 'Segueix-nos:', shareImageBlock: 'Compartir com a imatge o a xarxes', shareImageBtn: 'Compartir imatge',
    dlBlock: 'Descarregar o copiar (Instagram Stories / TikTok)', dlPng: 'Descarregar imatge PNG', copyTextLink: 'Copiar text i enllaç',
    govTitle: 'Neutralitat', govClose: 'Entès',
    govR1T: 'Criteris fixos per a totes les marques', govR1D: 'Cap empresa pot ocultar el bloc «Què no fa» ni veure els reports privats d’una altra marca.',
    govR2T: 'Evidència externa i normativa UE', govR2D: 'Basat en assaigs ISO 24444/24443, SCCS/CosIng i el Reglament (UE) 655/2013.',
    govR3T: 'Observatori global anonimitzat', govR3D: 'Els reports públics a Mites mai no exposen la marca ni el producte; només les tendències generals.',
    qrModalTitle: 'Escanejar QR del producte', qrModalSub: 'Comprova l’envàs amb la càmera, puja una foto del QR o prova un codi.',
    qrVerified: 'Producte verificat a VeriSol', qrViewFull: 'Veure fitxa completa', qrViewCard: 'Veure targeta compartible', qrScanOther: 'Escanejar-ne un altre',
    qrPointHint: 'Apunta al codi QR de l’envàs solar', qrOpenCam: 'Obrir càmera', qrUploadImg: 'Pujar foto QR',
    qrFocusHint: 'Enfoca el QR dins del requadre…', qrStopCam: 'Aturar càmera',
    qrManualPh: 'O escriu codi / enllaç (ex. T-01, T-02…)', qrSimTitle: 'Simular escaneig ràpid'
  }
};

export const MYTHS_CA = {
  callo: {
    label: '«El call solar entrena la teva pell per no cremar-se»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: el bronzejat no entrena ni protegeix la pell; és el senyal que el sol ja ha danyat les cèl·lules.',
    evidence: 'Posar-se moreno només aporta una defensa mínima (equivalent a un SPF de 2 a 4). El dany solar s’acumula a la pell amb els anys i augmenta el risc de taques i càncer cutani.',
    technique: 'Falsa analogia biològica («entrenar» la pell com un múscul).',
    incentive: 'Vídeos virals contraculturals, estètica del bronzejat i venda de programes «ancestrals».'
  },
  casero: {
    label: '«Protector solar casolà amb oli de coco i òxid de zinc»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: una crema casolana no pot garantir una protecció fiable ni uniforme contra les cremades.',
    evidence: 'L’oli de coco amb prou feines filtra el sol i la pols d’òxid de zinc barrejada a casa fa grumolls, deixant zones desprotegides. Un solar regulat passa assaigs de laboratori (ISO 24444).',
    technique: 'Presentar allò «casolà i natural» com a sinònim automàtic de segur i eficaç.',
    incentive: 'Venda de receptaris DIY, ingredients a granel i trànsit de contingut viral.'
  },
  toxica: {
    label: '«La teva crema solar és més tòxica que el sol»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: el dany del sol està demostrat; en canvi, els filtres solars venuts a Europa passen controls estrictes de seguretat.',
    evidence: 'L’Organització Mundial de la Salut confirma que la radiació UV del sol causa càncer de pell. A Europa cap filtre solar pot utilitzar-se sense una avaluació científica independent (OMS/IARC · comitè europeu SCCS).',
    technique: 'Alarma emocional + confondre estudis a dosis extremes al laboratori amb l’ús real sobre la pell.',
    incentive: 'Clickbait basat en la por i venda d’alternatives sense assaigs.'
  },
  nublado: {
    label: '«Si està ennuvolat o fa fred a la neu no cal protecció»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: el fred i els núvols fins no frenen la radiació UV; a la neu et pots cremar fins i tot més ràpid que a la platja.',
    evidence: 'La radiació UV no depèn de la calor que notes. Els núvols lleugers deixen passar gran part dels raigs, l’altitud augmenta la radiació (~10–12 % cada 1.000 m) i la neu fresca en reflecteix fins a un 80 %.',
    technique: 'Confondre sensació de calor amb radiació solar.',
    incentive: 'Inèrcia cultural i campanyes centrades únicament en l’estiu.'
  },
  maquillaje: {
    label: '«El maquillatge amb SPF 15 ja equival a un protector solar»',
    badge: 'Bulo a xarxes',
    verdict: 'Enganyós: el maquillatge amb SPF ajuda una mica, però gairebé mai s’aplica en la quantitat necessària per protegir bé.',
    evidence: 'Per assolir l’SPF de l’envàs caldria aplicar entre 4 i 6 vegades més base de maquillatge de l’habitual. Convé aplicar primer un fotoprotector i després el maquillatge.',
    technique: 'Falsa equivalència comercial («tot en u» per estalviar temps).',
    incentive: 'Vendre conveniència ràpida en anuncis de maquillatge.'
  },
  minerales: {
    label: '«Les cremes minerals són les úniques segures»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: tant els filtres minerals com els orgànics autoritzats a Europa compleixen exactament les mateixes exigències de seguretat.',
    evidence: 'Un filtre mineral pot anar molt bé si tens la pell molt reactiva, però això no vol dir que els filtres orgànics regulats a la UE siguin perillosos.',
    technique: 'Dividir ingredients en «bons naturals» enfront de «dolents químics».',
    incentive: 'Màrqueting «clean / sense químics» basat en la por.'
  },
  oral: {
    label: '«Amb càpsules de fotoprotecció oral ja no necessito crema»',
    badge: 'Bulo a xarxes',
    verdict: 'Fals: les càpsules són un complement antioxidant, mai substitueixen la crema ni l’ombra.',
    evidence: 'Els suplements orals no creen una barrera sobre la pell comparable a un SPF 30 o 50+ ni eviten les cremades solars per si sols.',
    technique: 'Promesa de comoditat («protegir-se des de dins sense tacar-se»).',
    incentive: 'Alt marge comercial en suplements i nutricosmètica solar.'
  },
  vitaminad: {
    label: '«Si faig servir SPF 50 cada dia tindré dèficit de vitamina D»',
    badge: 'Bulo a xarxes',
    verdict: 'Enganyós: utilitzar protector solar diàriament no impedeix per si sol mantenir nivells adequats de vitamina D.',
    evidence: 'Cap crema bloqueja el 100 % dels raigs i el cos produeix vitamina D amb exposicions breus. Si un metge detecta dèficit, es corregeix amb dieta o suplementació, no cremant-se al sol.',
    technique: 'Dilema fals («triar entre cuidar la pell o tenir vitamina D»).',
    incentive: 'Contingut viral contracultural sobre «prendre el sol sense filtres».'
  },
  estrellas: {
    label: '«Té 4,8 estrelles a la botiga, així que és el millor protector»',
    badge: 'Ressenyes i màrqueting',
    verdict: 'Enganyós: una nota alta (o baixa) en una botiga online no garanteix eficàcia UV ni que encaixi amb la teva pell.',
    evidence: 'Moltes botigues ajunten opinions de productes diferents de la mateixa gamma, inclouen mostres regalades o barregen queixes d’enviament amb la qualitat de la crema.',
    technique: 'Acumular centenars d’estrelles sota una mateixa fitxa sense separar versions ni regals.',
    incentive: 'Augmentar les vendes en comerç electrònic mitjançant prova social aparent.'
  },
  encuestas96: {
    label: '«Posa que al 96 % li funciona, així que està provat científicament»',
    badge: 'Ressenyes i màrqueting',
    verdict: 'Enganyós: aquest percentatge sol venir d’una enquesta d’opinió pròpia, no d’un estudi independent de protecció solar.',
    evidence: 'Frases com «al 96 % li agrada l’acabat» solen basar-se en qüestionaris de la marca a grups petits (50–70 persones). La protecció UV real es mesura amb proves ISO 24444 / 24443.',
    technique: 'Utilitzar un percentatge exacte amb aparença de dada clínica.',
    incentive: 'Destacar a l’envàs davant d’altres solars similars.'
  },
  bolitas_ojos: {
    label: '«Si promet "no pica als ulls" o "sense boletes", mai em passarà»',
    badge: 'Ressenyes i màrqueting',
    verdict: 'A mitges: fins i tot els solars més ben valorats es comporten diferent segons la teva pell, la suor i la rutina prèvia.',
    evidence: 'En ressenyes independents de farmàcia conviuen valoracions excel·lents amb avisos reals de lleuger coïssor en suar, olor intensa o boletes en reaplicar sobre altres sèrums.',
    technique: 'Promesa de confort universal que omet el context real d’ús.',
    incentive: 'Facilitar la compra evitant esmentar matisos sensorials.'
  },
  yuka: {
    label: '«Si una app com Yuka li posa un 20/100, la meva crema és perillosa»',
    badge: 'Ressenyes i màrqueting',
    verdict: 'Enganyós: una nota baixa en apps d’escaneig sol mirar ingredients aïllats fora de context, no la seguretat real ni l’SPF.',
    evidence: 'Aquestes apps penalitzen filtres UV per estudis a dosis irreals sense tenir en compte la concentració segura permesa a Europa ni l’eficàcia SPF real.',
    technique: 'Reduir una fórmula complexa a un semàfor simple (vermell/verd).',
    incentive: 'Retenció en apps freemium i recomanació de marques alternatives.'
  },
  supermercado: {
    label: '«La crema de 5 € del supermercat protegeix igual que una de farmàcia»',
    badge: 'Ressenyes i màrqueting',
    verdict: 'A mitges: si totes dues compleixen la normativa europea, l’SPF mínim és real; la diferència sol ser en la textura i la comoditat diària.',
    evidence: 'A Europa qualsevol fotoprotector legal passa els mateixos requisits mínims de seguretat i SPF. Les fórmules avançades solen invertir en textures més lleugeres i millor cobertura UVA llarga.',
    technique: 'Titular polaritzador («barat vs. car») per generar debat en comentaris.',
    incentive: 'Clics i retenció en comparatives virals d’estiu.'
  }
};

export function localizeMyth(m, lang) {
  if (!m || lang !== 'ca') return m;
  const ca = MYTHS_CA[m.id];
  return ca ? { ...m, ...ca } : m;
}

const SCENARIO_CA = {
  'Vida diaria': 'Vida diària',
  'Playa / piscina': 'Platja / piscina',
  'Deportes al aire libre': 'Esports a l’aire lliure',
  'Trabajo en exterior': 'Treball a l’exterior',
  'Actividades en la nieve': 'Activitats a la neu'
};

export function localizeProduct(p, lang) {
  if (!p || lang !== 'ca') return p;
  return {
    ...p,
    scenario: SCENARIO_CA[p.scenario] || p.scenario,
    tests: (p.tests || []).map((t) => ({
      ...t,
      label: t.label === 'Estándar UVB / UVA' ? 'Estàndard UVB / UVA' : t.label === 'Textura y acabado' ? 'Textura i acabat' : t.label === 'Activos clave' ? 'Actius clau' : t.label
    })),
    sensory: (p.sensory || []).map((s) => ({
      ...s,
      label: s.label === 'Textura / absorción' ? 'Textura / absorció' : s.label === 'Residuo blanco' ? 'Residu blanc' : s.label === 'Comodidad uso diario' ? 'Comoditat ús diari' : s.label
    }))
  };
}
