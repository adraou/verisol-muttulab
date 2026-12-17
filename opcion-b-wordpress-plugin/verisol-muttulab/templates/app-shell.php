<div id="verisol-wp-root">
  <a href="#main-content" class="skip-link" data-i18n="skip">Saltar al contenido principal</a>

  <!-- Top Header (Desktop + Mobile Controls) -->
  <header class="app-header">
    <div class="container header-inner">
      <a href="#pasaporte" class="brand" id="brand-home" aria-label="VeriSol by MuttuLab">
        <svg class="brand-mark" viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="#2F4F4F" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="16" cy="16" r="6" />
          <path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" />
        </svg>
        <span class="brand-text">
          <strong>VeriSol</strong>
          <small data-i18n="brandSub">Impulsado por MuttuLab Â· Reto 14</small>
        </span>
      </a>

      <!-- Desktop Navigation (Centered Professional Segmented Bar) -->
      <nav class="desktop-nav" aria-label="NavegaciÃ³n principal" role="tablist">
        <button type="button" class="nav-btn active" data-view="pasaporte" role="tab" aria-selected="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.9"/><rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.9"/><rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.9"/><path d="M14 14h2v2h-2zM18 14h2v6h-6v-2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          <span data-i18n="nav1">Pasaporte Solar</span>
        </button>
        <button type="button" class="nav-btn" data-view="verificador" role="tab" aria-selected="false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.9"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          <span data-i18n="nav2">Anti-Clickbait</span>
        </button>
        <button type="button" class="nav-btn" data-view="b2b" role="tab" aria-selected="false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h16V8l-6-4H4v16z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          <span data-i18n="nav5">Panel B2B</span>
        </button>
      </nav>

      <!-- Utility controls: Governance, ES/CA, Light/Dark -->
      <div class="header-utils">
        <button type="button" id="open-governance-btn" class="util-btn" aria-haspopup="dialog">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>
          <span data-i18n="govBtn">Neutralidad</span>
        </button>
        <span class="util-divider" aria-hidden="true"></span>
        <div class="lang-switch" role="group" aria-label="Idioma">
          <button type="button" class="lang-btn active" data-lang="es" aria-pressed="true">ES</button>
          <button type="button" class="lang-btn" data-lang="ca" aria-pressed="false">CA</button>
        </div>
        <button type="button" id="theme-toggle" class="icon-btn" aria-label="Cambiar modo claro u oscuro" title="Modo claro / oscuro">
          <svg id="theme-icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.8"/>
            <path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <main id="main-content" class="container app-main">
    <!-- Demo context banner (subtle, honest) -->
    <div class="demo-strip" role="note">
      <span data-i18n="demoNotice"><strong>Datos de demostraciÃ³n</strong> Â· Prototipo PWA sin instalaciÃ³n (acceso por QR/NFC) alineado con Reg. (CE) 1223/2009 y Reg. (UE) 655/2013.</span>
      <button type="button" class="link-inline" id="banner-gov-link" data-i18n="govLink">CÃ³mo garantizamos la neutralidad</button>
    </div>

    <!-- ================================================================
         VISTA 1: PASAPORTE SOLAR DEL PRODUCTO (QR / NFC)
         ================================================================ -->
    <section id="view-pasaporte" class="app-view active" role="tabpanel" aria-labelledby="v1-title">
      <div class="view-header">
        <span class="eyebrow" data-i18n="v1Eyebrow">Experiencia QR / NFC en envase</span>
        <h1 id="v1-title" data-i18n="v1Title">Pasaporte Solar del Producto</h1>
        <p data-i18n="v1Sub">Simula el escaneo de un envase cosmÃ©tico para consultar en segundos pruebas reales, filtros sin alarmismo y limitaciones honestas.</p>
      </div>

      <!-- Product Scan Selector -->
      <div class="product-selector-bar" id="product-selector" role="group" aria-label="Seleccionar producto de ejemplo"></div>

      <!-- Passport Card -->
      <article class="card passport-shell" id="passport-card">
        <div class="passport-top">
          <div>
            <div class="meta-row">
              <span class="tag tag-petrol" id="pp-scenario">Uso diario urbano</span>
              <span class="tag tag-soft" id="pp-batch">Lote demo: ML-2604</span>
              <span class="tag tag-amber" data-i18n="demoDataTag">Datos de demostraciÃ³n</span>
            </div>
            <h2 id="pp-name">Fluido facial de uso diario SPF 50+</h2>
            <p class="muted" id="pp-brand">Marca demo: Solara Derm Â· Formulado con MuttuLab</p>
          </div>
          <div class="spf-medallion" aria-label="Nivel de protecciÃ³n">
            <span id="pp-spf-label">SPF 50+</span>
            <small id="pp-uva-label">UVA en cÃ­rculo</small>
          </div>
        </div>

        <!-- 4 Clean Sub-tabs -->
        <div class="subtabs" role="tablist" aria-label="Secciones de la ficha del producto">
          <button type="button" class="subtab active" data-pptab="resumen" role="tab" aria-selected="true" data-i18n="ppTab1">Resumen</button>
          <button type="button" class="subtab" data-pptab="filtros" role="tab" aria-selected="false" data-i18n="ppTab2">Filtros UV</button>
          <button type="button" class="subtab" data-pptab="uso" role="tab" aria-selected="false" data-i18n="ppTab3">CÃ³mo usarlo</button>
          <button type="button" class="subtab" data-pptab="transparencia" role="tab" aria-selected="false" data-i18n="ppTab4">Transparencia</button>
        </div>

        <!-- Subtab 1: Resumen -->
        <div class="subtab-panel active" id="pptab-resumen">
          <div class="pharmacy-bar">
            <label class="toggle-chip">
              <input type="checkbox" id="pharmacy-mode-toggle" />
              <span data-i18n="pharmToggle">Modo consejo de farmacia (vista rÃ¡pida de mostrador)</span>
            </label>
          </div>
          <div class="pharmacy-panel hidden" id="pp-pharmacy-panel" aria-live="polite"></div>

          <div class="tests-grid" id="pp-tests"></div>

          <div class="sensory-card">
            <span class="scan-label" data-i18n="sensoryTitle">Perfil sensorial (calor y uso real en EspaÃ±a Â· Demo)</span>
            <div class="sensory-grid" id="pp-sensory"></div>
          </div>

          <div class="honesty-grid">
            <div class="honesty-box honesty-does">
              <h3 data-i18n="doesTitle">QuÃ© hace este producto</h3>
              <ul id="pp-does"></ul>
            </div>
            <div class="honesty-box honesty-doesnot">
              <h3 data-i18n="doesNotTitle">QuÃ© NO hace (sin falsas promesas)</h3>
              <ul id="pp-doesnot"></ul>
            </div>
          </div>
        </div>

        <!-- Subtab 2: Filtros UV + Traductor Peligro vs Riesgo -->
        <div class="subtab-panel" id="pptab-filtros">
          <p class="section-intro" data-i18n="filtersIntro">Lista neutral de filtros UV autorizados en la UniÃ³n Europea (Anexo VI, Reg. CE 1223/2009), sin semÃ¡foros alarmistas ni sesgos por origen sintÃ©tico o mineral.</p>
          <div class="filters-list" id="pp-filters"></div>

          <!-- Interactive mini-translator: Peligro teÃ³rico vs Riesgo real -->
          <div class="translator-box">
            <div class="translator-head">
              <div>
                <span class="eyebrow" data-i18n="transEyebrow">Mini-traductor cientÃ­fico Â· Marco CosIng UE</span>
                <h3 data-i18n="transTitle">Peligro teÃ³rico vs. riesgo real</h3>
              </div>
              <div class="segmented" role="group" aria-label="Cambiar enfoque de explicaciÃ³n">
                <button type="button" class="seg-btn active" data-riskmode="peligro" data-i18n="riskBtn1">Ingrediente aislado</button>
                <button type="button" class="seg-btn" data-riskmode="riesgo" data-i18n="riskBtn2">En fÃ³rmula regulada UE</button>
              </div>
            </div>
            <p id="translator-copy"></p>
          </div>
        </div>

        <!-- Subtab 3: CÃ³mo usarlo -->
        <div class="subtab-panel" id="pptab-uso">
          <div class="usage-grid" id="pp-usage"></div>
        </div>

        <!-- Subtab 4: Transparencia -->
        <div class="subtab-panel" id="pptab-transparencia">
          <div class="transparency-table-wrap">
            <table class="clean-table" aria-label="Datos de lote y verificaciÃ³n">
              <tbody id="pp-transparency-rows"></tbody>
            </table>
          </div>
          <p class="footnote" data-i18n="transFootnote">Aviso: Los valores de lote y laboratorio mostrados corresponden a <strong>datos de demostraciÃ³n</strong> para ilustrar la trazabilidad exigida bajo los criterios del Reglamento (UE) 655/2013.</p>
        </div>
      </article>
    </section>

    <!-- ================================================================
         VISTA 2: VERIFICADOR ANTI-CLICKBAIT (20 SEGUNDOS)
         ================================================================ -->
    <section id="view-verificador" class="app-view" role="tabpanel" aria-labelledby="v2-title">
      <div class="view-header">
        <span class="eyebrow" data-i18n="v2Eyebrow">Acceso libre y gratuito Â· Lectura en 20 segundos</span>
        <h1 id="v2-title" data-i18n="v2Title">Verificador Anti-Clickbait</h1>
        <p data-i18n="v2Sub">Pega un titular viral de redes sociales o elige un mito frecuente. Analizamos la evidencia sin ridiculizar y seÃ±alamos quÃ© hay detrÃ¡s del titular.</p>
      </div>

      <div class="card verifier-search-card">
        <label for="myth-input" class="field-label" data-i18n="v2InputLabel">Busca un tema o pega un titular viral</label>
        <div class="input-action-row">
          <input type="search" id="myth-input" placeholder="Ej.: Â«Tu crema solar es mÃ¡s tÃ³xica que el solÂ» o Â«callo solarÂ»..." />
          <button type="button" id="verify-btn" class="btn btn-primary" data-i18n="verifyBtn">Verificar</button>
        </div>

        <div class="chips-wrap" id="myth-chips" role="group" aria-label="Mitos frecuentes"></div>
      </div>

      <article class="card verifier-output" id="verifier-output" aria-live="polite">
        <div class="vo-head">
          <span class="tag tag-amber" id="vo-badge">Mito frecuente</span>
          <h2 id="vo-title"></h2>
        </div>

        <div class="four-cards">
          <div class="scan-card scan-verdict">
            <span class="scan-label" data-i18n="card1">1. Veredicto en 1 frase</span>
            <p id="vo-verdict"></p>
          </div>
          <div class="scan-card">
            <span class="scan-label" data-i18n="card2">2. QuÃ© dice la evidencia</span>
            <p id="vo-evidence"></p>
          </div>
          <div class="scan-card">
            <span class="scan-label" data-i18n="card3">3. TÃ©cnica de clickbait detectada</span>
            <p id="vo-technique"></p>
          </div>
          <div class="scan-card">
            <span class="scan-label" data-i18n="card4">4. Posible incentivo econÃ³mico detrÃ¡s</span>
            <p id="vo-incentive"></p>
          </div>
        </div>
        <div class="action-row">
          <button type="button" id="share-wa-btn" class="btn btn-outline btn-sm" data-i18n="shareWaBtn">Copiar resumen para WhatsApp / Stories</button>
          <span class="live-status" id="wa-feedback" role="status" style="margin:0;"></span>
        </div>
      </article>
    </section>

    <!-- ================================================================
         VISTA 3 (MVP): PANEL B2B "COMUNICACIÃ“N RESPONSABLE" (MARCA / MUTTULAB)
         ================================================================ -->
    <section id="view-b2b" class="app-view" role="tabpanel" aria-labelledby="v5-title">
      <div class="view-header">
        <span class="eyebrow" data-i18n="v5Eyebrow">Vista B2B Â· Marcas cosmÃ©ticas y MuttuLab</span>
        <h1 id="v5-title" data-i18n="v5Title">Panel de ComunicaciÃ³n Responsable</h1>
        <p data-i18n="v5Sub">Crea o edita un producto demo, audita tus alegaciones en tiempo real segÃºn el marco europeo, genera su cÃ³digo QR y prepara un guion honesto de 15â€“30 s para redes.</p>
      </div>

      <div class="two-col">
        <!-- Form + Claims Auditor -->
        <div class="card">
          <form id="b2b-form" novalidate>
            <div class="control-group">
              <label for="b2b-name" class="field-label" data-i18n="b2bName">Nombre del producto demo</label>
              <input type="text" id="b2b-name" value="Fluido Urbano Transparente SPF 50+" required />
            </div>

            <div class="form-row-2">
              <div class="control-group">
                <label for="b2b-scenario" class="field-label" data-i18n="b2bScen">Escenario principal</label>
                <select id="b2b-scenario">
                  <option value="Vida diaria">Vida diaria</option>
                  <option value="Playa / piscina">Playa / piscina</option>
                  <option value="Trabajo en exterior">Trabajo en exterior</option>
                  <option value="Deportes al aire libre">Deportes al aire libre</option>
                  <option value="Actividades en la nieve">Actividades en la nieve</option>
                </select>
              </div>
              <div class="control-group">
                <label for="b2b-spf" class="field-label">SPF</label>
                <select id="b2b-spf">
                  <option value="SPF 30">SPF 30</option>
                  <option value="SPF 50">SPF 50</option>
                  <option value="SPF 50+" selected>SPF 50+</option>
                </select>
              </div>
            </div>

            <div class="control-group">
              <label for="b2b-claims" class="field-label" data-i18n="b2bClaims">Alegaciones / claims que quiere usar la marca</label>
              <textarea id="b2b-claims" rows="4">ProtecciÃ³n muy alta SPF 50+ con UVA en cÃ­rculo. Prueba escribir Â«pantalla totalÂ», Â«waterproofÂ» o Â«100% libre de quÃ­micosÂ» para ver el auditor en acciÃ³n.</textarea>
            </div>

            <!-- Real-time Claims Auditor -->
            <div class="auditor-box" id="claims-auditor" aria-live="polite"></div>

            <div class="action-row">
              <button type="submit" class="btn btn-primary" data-i18n="saveDemoBtn">Guardar y abrir en Pasaporte Solar</button>
              <button type="button" id="reset-demo-btn" class="btn btn-outline" data-i18n="resetDemoBtn">Restaurar ejemplos</button>
            </div>
            <p class="live-status" id="b2b-status" role="status"></p>
          </form>
        </div>

        <!-- QR Preview + Social Script Generator -->
        <div class="stack-col">
          <div class="card qr-card">
            <div class="qr-layout">
              <div id="qr-svg-wrap" class="qr-box" aria-label="Vista previa del cÃ³digo QR para envase"></div>
              <div class="qr-info">
                <span class="eyebrow">QR / NFC para envase (Demo)</span>
                <h3 id="qr-prod-title">Fluido Urbano Transparente SPF 50+</h3>
                <p class="muted" id="qr-link-label">Enlace interno: #pasaporte/custom</p>
                <button type="button" id="open-from-qr-btn" class="btn btn-secondary btn-sm" data-i18n="openQrBtn">Simular escaneo de este QR</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="script-head">
              <div>
                <span class="eyebrow" data-i18n="scriptEyebrow">Herramientas para redes y creadores Â· EspaÃ±a / UE</span>
                <div class="segmented" style="margin-top:6px;" role="tablist" aria-label="Tipo de recurso B2B">
                  <button type="button" class="seg-btn active" data-b2btab="script" role="tab" aria-selected="true" data-i18n="b2bTabScript">Guion 15â€“30 s</button>
                  <button type="button" class="seg-btn" data-b2btab="brief" role="tab" aria-selected="false" data-i18n="b2bTabBrief">Briefing influencers</button>
                </div>
              </div>
              <button type="button" id="copy-script-btn" class="btn btn-outline btn-sm" data-i18n="copyScriptBtn">Copiar</button>
            </div>
            <div class="script-preview" id="social-script-output"></div>
            <p class="live-status" id="script-feedback" role="status"></p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Mobile Bottom Navigation (Native App Style) -->
  <nav class="mobile-nav" aria-label="NavegaciÃ³n mÃ³vil" role="tablist">
    <button type="button" class="m-nav-btn active" data-view="pasaporte" role="tab" aria-selected="true">
      <span class="m-nav-pill"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.8"/><path d="M14 14h2v2h-2zM18 14h2v6h-6v-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span data-i18n="mNav1">Pasaporte</span>
    </button>
    <button type="button" class="m-nav-btn" data-view="verificador" role="tab" aria-selected="false">
      <span class="m-nav-pill"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span data-i18n="mNav2">Verificar</span>
    </button>
    <button type="button" class="m-nav-btn" data-view="b2b" role="tab" aria-selected="false">
      <span class="m-nav-pill"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h16V8l-6-4H4v16z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span data-i18n="mNav5">Panel B2B</span>
    </button>
  </nav>

  <!-- Modal Transversal: Gobernanza y Transparencia -->
  <div class="modal-backdrop hidden" id="governance-modal" role="dialog" aria-modal="true" aria-labelledby="gov-modal-title">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <span class="eyebrow">Gobernanza y transparencia</span>
          <h2 id="gov-modal-title" data-i18n="govModalTitle">CÃ³mo garantizamos la neutralidad en VeriSol</h2>
        </div>
        <button type="button" id="close-governance-btn" class="icon-btn" aria-label="Cerrar ventana">âœ•</button>
      </div>
      <ol class="gov-rules">
        <li>
          <strong>1. Criterios fijos y obligatorios para todas las marcas:</strong>
          <span>Ninguna empresa puede ocultar el apartado Â«QuÃ© NO hace este productoÂ» ni pagar para destacar por encima de otra en las fichas tÃ©cnicas.</span>
        </li>
        <li>
          <strong>2. RevisiÃ³n basada en evidencia externa y normativa UE:</strong>
          <span>Las fichas se auditan con ensayos normalizados (ISO 24444 / 24443), evaluaciones toxicolÃ³gicas (SCCS / CosIng) y criterios del Reglamento (UE) 655/2013, sin semÃ¡foros alarmistas.</span>
        </li>
        <li>
          <strong>3. Verificador anti-clickbait gratuito y neutral:</strong>
          <span>Cualquier ciudadano puede comprobar mitos virales y usar los simuladores de forma 100% gratuita, sin registro ni obligaciÃ³n de comprar ninguna marca.</span>
        </li>
      </ol>
      <div class="modal-footer">
        <button type="button" id="close-governance-cta" class="btn btn-primary btn-sm">Entendido</button>
      </div>
    </div>
  </div>

  <footer class="app-footer">
    <div class="container footer-inner">
      <span><strong>VeriSol</strong> Â· Prototipo B2B2C impulsado desde <strong>MuttuLab</strong> (Reto 14 Â· 24h d'InnovaciÃ³)</span>
      <button type="button" class="link-inline" id="footer-gov-link" data-i18n="govLink">CÃ³mo garantizamos la neutralidad</button>
    </div>
  </footer>

  </div>
