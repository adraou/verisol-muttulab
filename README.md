# VeriSol by MuttuLab

Aplicación web progresiva (PWA) B2B2C de transparencia en fotoprotección y verificación anti-clickbait desarrollada para el **Reto 14 de las 24h d'Innovació** junto a **MuttuLab**.

## Funcionalidades principales
- **Pasaporte Solar (`Productos`):** fichas transparentes con SPF/UVA, perfil sensorial, bloque honesto *«Qué sí hace / Qué no hace»*, filtros UV autorizados en la UE (CosIng), traductor *Peligro teórico vs. riesgo real* y reseñas con respuesta oficial de la marca debajo.
- **Verificador de Mitos (`Mitos`):** desmontaje rápido en lenguaje llano de bulos virales y sesgos de reseñas + **Observatorio global anonimizado** (sin exponer empresa ni producto) + generador de **tarjetas PNG compartibles** con logo MuttuLab y enlace directo.
- **Guía solar (`Guía solar`):** calculadora de dosis y reaplicación por escenario (vida diaria, playa, trabajo exterior, deporte, nieve) con temporizador y **comparador cara a cara** de 2 productos.
- **Gestión de roles y permisos:**
  - **Consumidor:** acceso libre sin crear cuenta.
  - **Farmacéutico / Empresa:** registro e inicio de sesión; cada empresa solo ve y responde reportes de sus propios productos (las reseñas son inmutables).
  - **Admin y Gestor VeriSol:** moderación de reseñas, publicación de mitos oficiales y gestión de cuentas.

## Modos de ejecución
1. **GitHub Pages (100 % estático):** al publicar en `main`, GitHub Actions compila `opcion-a-preact-sqlite/` automáticamente y la app usa `localStorage` como respaldo local sin necesidad de servidor.
2. **Local con servidor + SQLite (`Node 24`):**
   ```bash
   cd opcion-a-preact-sqlite
   npm install
   npm run build
   node server/index.js
   ```
   Disponible en `http://127.0.0.1:3001/`.
