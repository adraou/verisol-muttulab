# VeriSol by MuttuLab — Documentación de Presentación

**Reto 14 · 24h d'Innovació · Grup 8**  
**Equipo:** Ona Benfatta Saiz · Carla Raurell Pont · Elisabeth Duran Oliveras · Raquel Rived Martin · Rita Torrent Pons · Eric Botello Papell · Hassan Adraou Adraou  
**Enlace público en línea (HTTPS):** https://adraou.github.io/verisol-muttulab/  
**Repositorio GitHub:** https://github.com/adraou/verisol-muttulab

---

## 1. Resumen Ejecutivo y Problema que Resuelve

En redes sociales (Instagram y TikTok) proliferan tendencias pseudocientíficas sobre fotoprotección (*«callo solar»*, protectores caseros, quimiofobia hacia filtros solares) y reseñas sesgadas. El consumidor medio no sabe si creer a las marcas ni a los *influencers*, y la comunicación habitual se limita a la playa, descuidando la vida diaria, el deporte, el trabajo exterior y la nieve.

**VeriSol by MuttuLab** es una **aplicación web progresiva (PWA) B2B2C**, *mobile-first* y **bilingüe automática (Català / Español según el idioma del dispositivo)**, que transforma la comunicación cosmética en tres pilares claros:

1. **Transparencia instantánea (`Productos` + QR):** al escanear el QR del envase (sin descargar apps ni crear cuenta), el usuario ve qué **sí hace** y qué **no hace** el producto, sus filtros UV sin alarmismos, su perfil sensorial y reseñas reales con respuesta oficial de la marca.
2. **Respuesta rápida frente al clickbait (`Mitos` + Tarjeta compartible):** desmonta 13 mitos y sesgos en lenguaje llano (en menos de 20 segundos) y genera tarjetas PNG listas para compartir en WhatsApp, Instagram, TikTok o X, con el **logo y QR oficial de MuttuLab**.
3. **Hábito diario y retención desde redes (`Reto 21 días · Sun Challenge`):** redirige seguidores desde Instagram y TikTok (`@muttulab`) a misiones diarias, preguntas A/B/C, **recordatorios personalizables de crema solar**, ranking en vivo, medallas y premios de campaña.

---

## 2. Arquitectura Técnica y Cumplimiento Europeo

- **Frontend:** Preact + Vite (diseño dermocosmético limpio, *responsive* móvil/tablet/escritorio, PWA instalable con `manifest.webmanifest`, Modo Claro / Modo Sol alto contraste / Modo Oscuro).
- **Backend y modo dual:** API REST en **Hono + Node 24 (`node:sqlite`)** para entorno local/servidor y **adaptador automático `localStorage`** para despliegue 100 % estático gratuito en **GitHub Pages** con despliegue continuo vía GitHub Actions.
- **QR real bidireccional:** generación de códigos QR escaneables en SVG (`qrcode`) y lectura con cámara trasera o foto (`jsqr`).
- **Marco regulatorio UE:** redactado bajo el **Reglamento (CE) 1223/2009** (cosméticos, sin alegaciones médicas) y el **Reglamento (UE) 655/2013** (criterios comunes y consumidor medio), con auditor de *claims* en tiempo real para marcas.

---

## 3. Roles, Permisos y Gobernanza

| Rol | ¿Requiere cuenta? | Permisos principales | Reglas de protección y neutralidad |
| --- | --- | --- | --- |
| **Consumidor** | **No** (acceso libre) | Consultar fichas, escanear QR, comparar 2 solares, puntuar (1–5 ★), reportar incidencias/bulos, participar en el Reto 21 días y activar recordatorios | No puede editar ni borrar reseñas publicadas |
| **Farmacéutico/a** | **Sí** (registro/login) | Todo lo del consumidor + distintivo **Farmacia verificada** y **Vista farmacia** de mostrador | No puede editar ni borrar reseñas |
| **Empresa cliente** | **Sí** (registro/login) | Gestionar sus fichas, generar QR escaneables para envases, auditar *claims* y responder debajo de los comentarios en `Mi Empresa` | **Aislamiento total:** solo ve sus propios reportes; **no puede editar ni eliminar reseñas** |
| **Gestora VeriSol** | **Sí** (equipo VeriSol) | `Panel VeriSol`: moderación de reseñas abusivas, publicación de mitos oficiales y generación de QR para clientes | No accede al directorio de cuentas |
| **Admin VeriSol** | **Sí** (equipo VeriSol) | Control total en `Panel VeriSol`, incluido el directorio de cuentas (alta, desactivación y borrado) | Cuenta principal protegida frente a borrado accidental |

*Observatorio global anonimizado:* todas las incidencias enviadas por consumidores y farmacias aparecen en `Mitos → Observatorio global` mostrando categoría, tipo de piel, valoración y comentario **sin exponer nunca el nombre de la empresa ni del producto**.

---

## 4. Vistas Principales en Escritorio (`1280 × 820`)

### 4.1. Pasaporte Solar (`Productos`)
Selector horizontal compacto en 1 fila, cabecera con foto integrada, **QR descargable del producto** junto al indicador **SPF/UVA**, y 4 sub-pestañas limpias (`Resumen`, `Reseñas`, `Filtros y datos`, `Comparar`). Prioriza arriba del todo el bloque honesto **«Qué sí hace / Qué no hace»**.

![Vista escritorio Productos](capturas_presentacion/01_desktop_productos.png)

### 4.2. Verificador Anti-Clickbait (`Mitos`)
Layout *master-detail* en 2 columnas: buscador y lista filtrable a la izquierda (*Redes* / *Reseñas*), y ficha a la derecha con **3 tonos funcionales** (verde petróleo suave para el **Veredicto**, blanco limpio para la **Evidencia**, arena/ámbar suave para **Por qué engaña** e **Interés detrás**).

![Vista escritorio Mitos](capturas_presentacion/02_desktop_mitos.png)

### 4.3. Reto 21 Días (`Sun Challenge`)
Módulo de fidelización y hábito diario: progreso (`Día 7 de 21 · 350 pts`), reto diario con preguntas A/B/C, **recordatorio de crema solar personalizable** (por escenario y minutos a elección del usuario), misiones diarias, ranking, medallas y premios.

![Vista escritorio Reto 21 días](capturas_presentacion/03_desktop_reto21.png)

### 4.4. Tarjeta Compartible Editorial + QR MuttuLab
Generada en tiempo real (vista previa + PNG 1080×1350) con el **logo oficial de MuttuLab**, titular del bulo y veredicto, resumen del producto, enlace directo a la ficha, redes **`@muttulab`** y el **QR oficial de MuttuLab** en el pie. Separa claramente **Compartir en redes** (WhatsApp, Telegram, X, LinkedIn, menú móvil) de **Descargar PNG / Copiar texto**.

![Vista escritorio Tarjeta compartible](capturas_presentacion/04_desktop_tarjeta_qr.png)

### 4.5. Panel Privado de Empresa (`Mi Empresa`)
Acceso aislado por marca con dos pestañas: **`Fichas y códigos QR`** (formulario guiado con desplegables, *checks* de filtros UV UE, auditor de alegaciones Reg. 655/2013 y generador de QR escaneable por producto) y **`Bandeja privada`** (reportes exclusivos de la marca con plantillas de respuesta verificada).

![Vista escritorio Mi Empresa](capturas_presentacion/05_desktop_b2b_empresa.png)

---

## 5. Experiencia Móvil (`390 × 844`)

Diseñada para uso real en exterior (farmacia, playa, deporte, nieve): barra inferior nativa con iconos SVG lineales, cabecera compacta sin desbordamientos, botones táctiles amplios (≥ 44 px), tablas convertidas automáticamente en tarjetas verticales y **Modo Sol** de alto contraste.

| Pasaporte Solar en móvil | Reto 21 días desde Instagram | Escáner QR en vivo |
| :---: | :---: | :---: |
| ![Móvil Productos](capturas_presentacion/06_mobile_productos.png) | ![Móvil Reto 21 días](capturas_presentacion/07_mobile_reto21.png) | ![Móvil Escáner QR](capturas_presentacion/08_mobile_qr_scanner.png) |

---

## 6. Casos de Uso y Escenarios Reales

### Caso de Uso 1 — Consumidor en farmacia o supermercado (Móvil)
- **Situación:** Un cliente duda entre dos fotoprotectores en el lineal y quiere saber si pican en los ojos o dejan residuo blanco.
- **Flujo en VeriSol:** Pulsa **`Escanear QR`** en la cabecera → apunta al envase → abre el **Pasaporte Solar** sin registrarse → revisa **«Qué sí hace / Qué no hace»**, filtra reseñas por su tipo de piel y usa **`Productos → Comparar`** para decidir en menos de 1 minuto.

### Caso de Uso 2 — Seguidor de Instagram o TikTok entrando al Reto 21 días (Móvil)
- **Situación:** Un usuario ve un Reel de `@muttulab` sobre el reto de los 2 dedos y pulsa el enlace de la historia (`?view=reto&from=instagram` o `?view=reto&from=tiktok`).
- **Flujo en VeriSol:** Recibe una bienvenida personalizada desde Instagram/TikTok → responde el **Reto de hoy** (+50 pts) → elige su escenario (*Playa, Ciudad, Deporte, Nieve*) y los minutos preferidos para activar su **recordatorio de crema** (+15 pts) → aparece en el ranking y desbloquea medallas y sorteos.

### Caso de Uso 3 — Desmontar un bulo viral en WhatsApp o redes (Móvil / Escritorio)
- **Situación:** Un consumidor recibe un vídeo afirmando que *«el callo solar entrena la piel»* o que *«la crema solar es más tóxica que el sol»*.
- **Flujo en VeriSol:** Entra en **`Mitos`** → lee el veredicto en 3 segundos (*«Falso: …»*) → pulsa **`Compartir tarjeta`** → envía la imagen editorial con el logo y QR de MuttuLab directamente a WhatsApp, Telegram o Instagram Stories.

### Caso de Uso 4 — Farmacéutica en mostrador (Escritorio / Tablet)
- **Situación:** Ona Benfatta Saiz atiende a varios pacientes preocupados por un bulo viral sobre un solar concreto.
- **Flujo en VeriSol:** Inicia sesión como **Farmacéutica** → activa **`Vista farmacia`** para consultar la ficha rápida de mostrador → publica el reporte en `Reseñas` con distintivo **Farmacia verificada** → el aviso llega de forma privada a la marca y de forma anonimizada al **Observatorio global**.

### Caso de Uso 5 — Empresa socia y Equipo VeriSol (Escritorio)
- **Situación:** Carla Raurell Pont (responsable de marca) recibe una reseña sobre bolitas al reaplicar y necesita emitir el QR de un envase.
- **Flujo en VeriSol:** Entra en **`Mi Empresa`** → en **`Fichas y códigos QR`** selecciona el producto y descarga el **QR escaneable (SVG)** → en **`Bandeja privada`** usa una plantilla conforme al **Reg. (UE) 655/2013** y publica la respuesta oficial debajo del comentario (sin poder borrar la reseña). Si hubiera spam, solo **Admin** o **Gestora VeriSol** pueden moderarlo en **`Panel VeriSol`**.

---

## 7. Enlaces y Credenciales de Demostración (Grup 8)

- **App en línea:** https://adraou.github.io/verisol-muttulab/
- **Enlace directo desde Instagram:** https://adraou.github.io/verisol-muttulab/?view=reto&from=instagram
- **Enlace directo desde TikTok:** https://adraou.github.io/verisol-muttulab/?view=reto&from=tiktok

| Perfil | Correo | Contraseña |
| --- | --- | --- |
| **Consumidor (sin cuenta)** | *Acceso libre directo* | *No requiere contraseña* |
| **Admin VeriSol** | `admin@verisol.muttulab.com` | `verisol2026` |
| **Núria V. (Gestora)** | `gestor@verisol.muttulab.com` | `verisol2026` |
| **Ona Benfatta Saiz (Farmacéutica)** | `ona.benfatta@farmacia.verisol` | `farmacia2026` |
| **Carla Raurell Pont (MARCA TEST A)** | `carla.raurell@test-a.verisol` | `empresa2026` |
| **Elisabeth / Raquel / Rita / Eric / Hassan (MARCA TEST B–F)** | `*.verisol` (disponibles en acceso rápido) | `empresa2026` |
