# 2. Propuesta de Solución: UV·REAL by MuttuLab (App Web & Móvil)

> **Eslogan:** *«Detecta bulos en Instagram y TikTok. Responde con ciencia llana desde el laboratorio.»*

---

## 2.1. Resumen de la solución

**UV·REAL by MuttuLab** es una **aplicación web y móvil** diseñada para combatir la desinformación solar en **Instagram y TikTok** conectando directamente el problema en redes con las **empresas socias de MuttuLab**:

1. **Importación de comentarios de Instagram y TikTok:** las marcas socias (o el equipo de MuttuLab) importan comentarios de publicaciones/Reels virales mediante carga de archivo `.csv`/`.json`, pegado en lote o monitorización de tendencias.
2. **Análisis y clasificación automática antes de responder:** antes de redactar ninguna respuesta, el motor clasifica cada comentario en 4 categorías por prioridad y riesgo de *clickbait*:
   * 🚨 **Bulo peligroso** (*callo solar*, crema casera DIY con óxido de zinc/aceite de frambuesa, pastillas sustitutivas, «pantalla total 100%», mitos de frío/nieve).
   * ⚠️ **Quimiofobia / Alarmismo** (miedo descontextualizado a filtros químicos/disruptores endocrinos).
   * ❓ **Duda legítima / Barrera real de uso** (dosis de maquillaje SPF, escozor ocular en deporte, polvo/PRL en obra, coste, miedo al *greenwashing*).
   * ✅ **Comentario neutro / positivo** (comunidad constructiva).
3. **Portal de Empresas Socias de MuttuLab — Respuesta científica por producto en lenguaje llano:**
   * Cada empresa socia accede a los bulos clasificados, selecciona **su producto concreto** (conectado a su expediente *Full Regulatory* / PIF / ensayos ISO 24444 y 24443 realizados en MuttuLab) y genera una **respuesta empática y clara para el consumidor medio**, adaptada al tono de Instagram o TikTok.
   * **Semáforo Regulatorio UE en tiempo real:** valida automáticamente que la respuesta cumpla el **Reglamento (UE) 655/2013** (incluyendo *Imparcialidad*: sin denigrar otros filtros autorizados) y la **Recomendación 2006/647/CE** (sin claims prohibidos como «pantalla total» o «100%»).
4. **Evidencia visual de Laboratorio Abierto (Cámara UV 365 nm):** pruebas visuales grabadas en el *Laboratorio de Aplicaciones* de MuttuLab (Mataró) que las marcas socias pueden adjuntar en Reels/Stories para desmontar bulos en 5 segundos.

---

## 2.2. Encaje 360º con MuttuLab

* **Extensión directa de *Full Regulatory* y *Medical Marketing*:** aprovecha la documentación técnica que MuttuLab ya produce para sus clientes (PIF, evaluación toxicológica, ensayos ISO, revisión de *claims*) y la convierte en respuestas ágiles y legales para redes sociales.
* **Neutralidad sin conflicto de intereses:** al no tener marca propia de consumo, MuttuLab aporta rigor científico independiente a toda su red de marcas socias.
* **Laboratorio físico en Mataró:** su equipamiento (emulsionadores, turborreactores, sala limpia) permite generar las pruebas visuales con cámara UV que respaldan las respuestas de sus socias.
* **Sostenibilidad científica y ética *win-win*:** frena tanto los bulos de *influencers* DIY como el *greenwashing* y la quimiofobia dentro del propio sector cosmético.

---

## 2.3. Flujo técnico de importación y clasificación

* **Entradas soportadas en el prototipo:**
  * Subida de archivos `.csv` o `.json` exportados de Instagram/TikTok (con plantilla descargable incluida).
  * Pegado directo en lote (`@usuario: comentario`).
  * Lotes de ejemplo precargados de Instagram Reels y TikTok (bulos virales, DIY y ámbitos olvidados: trabajo exterior, deporte y nieve).
* **Salida accionable:**
  * Panel de KPIs en tiempo real por categoría de riesgo.
  * Filtros por clasificación, búsqueda y exportación del informe clasificado en `.csv`.
  * Acceso directo desde cada comentario al generador de respuestas por producto socio + registro de comentarios marcados como respondidos.

---

## 2.4. Modelo de sostenibilidad y hoja de ruta

* **Modelo B2B para MuttuLab:** suscripción incluida o módulo adicional dentro del servicio mensual **Full Regulatory** para empresas socias (acceso al Radar de Bulos IG/TikTok, respuestas validadas legalmente y banco de vídeos con Cámara UV).
* **Fase 1 (Meses 1–3):** piloto con 3–5 marcas socias de MuttuLab (importación CSV/manual + validación de respuestas con el equipo de *Medical Marketing* + primeras 15 cápsulas de cámara UV).
* **Fase 2 (Meses 4–9):** app móvil nativa/PWA con notificaciones de bulos virales emergentes, integración con APIs oficiales de Instagram Graph / TikTok para comentarios de cuentas propias y biblioteca compartida con dermatólogos (AEDV).
* **Fase 3 (Meses 10–18):** apertura del ecosistema a nuevas marcas europeas certificadas por MuttuLab y observatorio anual de desinformación solar.
