# Opción B — Plugin de WordPress `verisol-muttulab`

Plugin listo para subir a cualquier instalación de **WordPress** (compatible con **Oxygen Builder** como `muttulab.com`, Gutenberg o Elementor).

## Instalación en 3 pasos
1. En el panel de WordPress ve a **Plugins → Añadir nuevo → Subir plugin**.
2. Sube el archivo `verisol-muttulab.zip` (ubicado en esta misma carpeta) y pulsa **Activar**.
3. Crea una página nueva (ej. `/verisol/`) y añade el shortcode:
   ```text
   [verisol_app]
   ```

## Qué incluye el plugin
* **Custom Post Types** en el panel de WordPress:
  * *Productos Solares (VeriSol)* (`verisol_product`)
  * *Mitos Anti-Clickbait* (`verisol_myth`)
* **WP REST API nativa:**
  * `GET /wp-json/verisol/v1/products`
  * `POST /wp-json/verisol/v1/products` (protegido por rol `edit_posts` + `nonce`)
  * `GET /wp-json/verisol/v1/myths`
* **Interfaz encapsulada `[verisol_app]`** con las 3 funciones MVP (Pasaporte Solar + Modo Farmacia, Verificador Anti-Clickbait con 10 mitos y Panel B2B con auditor AEMPS/UE + QR SVG + Briefing influencers).
