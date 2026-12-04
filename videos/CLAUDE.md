# Vídeos para redes sociales (Remotion)

Proyecto Remotion para crear vídeos verticales (Reels / TikTok / Shorts) de clientes de la agencia
y publicarlos con el Social Planner de GoHighLevel (conector GHL).

## Objetivo
Vídeos premium y con identidad propia que hagan crecer seguidores y presencia. Nada de plantillas
genéricas: cada vídeo debe parecer hecho por un estudio de motion design para esa marca.

## Skills (en `../.claude/skills/`)
- Base técnica: `remotion-best-practices` (enrutador oficial), `remotion-markup`, `remotion-captions`,
  `remotion-render`, `remotion-multimedia`.
- Oficio de motion design: `remotion-motion-graphics` (reglas + ciclo render → revisar fotogramas → corregir).
  No aplicar sus recetas de forma mecánica (Ken Burns en todo, misma entrada siempre): varía según la marca.
- Criterio: `motion-art-direction`, `shot-composition` (zonas seguras 9:16), `animation-principles`,
  `color-motion`, `beat-sync-editing`, `logo-animation`, `motion-background`.
- Errores silenciosos de render: `remotion-overlays-traps`.

## Reglas de calidad (obligatorias)
1. Cada cliente tiene su guía de estilo en movimiento (`src/brands/<cliente>/theme.ts`): tipografías, paleta,
   curvas/springs, 3–4 transiciones firma, tarjeta de gancho propia. Nunca colores ni easings sueltos.
2. Gancho en 0–3 s, promesa en 3–5 s, cambio visual cada 3–5 s, la imagen más fuerte en los primeros 5 s.
3. Subtítulos grandes legibles sin sonido, dentro de zonas seguras (evitar ~250 px inferiores y ~200 px superiores).
4. Priorizar material real del cliente (fotos/vídeos de obras) sobre gráficos genéricos o stock.
5. Antes de entregar: renderizar fotogramas clave (`npx remotion still <id> out/x.png --frame=N`), mirarlos,
   puntuar gancho / ritmo / legibilidad / marca / zonas seguras y corregir.

## Domux
- Mercado: **México**. Español mexicano (departamento, remodelación, plusvalía, enganche, colonia, Infonavit),
  cifras en MXN, horarios en hora del centro de México (UTC-6).
- Subcuenta GHL: Domux (`MFqirLFhW723biMvSyCj`). Cuentas: Facebook "Dommux", Instagram "dommux.fliping".
- Evitar el antes/después puro como vídeo completo (saturado); usarlo como gancho. Preferir proceso narrado,
  números del flip animados, series educativas, análisis de operaciones.

## Técnico
- Instalar dependencias: `npm ci` (en esta carpeta).
- Fuentes **locales** con `@fontsource/*` (importar `@fontsource/<fuente>/<peso>.css`). No usar
  `@remotion/google-fonts`: en el entorno cloud el navegador no puede descargar fuentes de Google.
- `remotion.config.ts` usa el Chromium preinstalado si existe (la descarga del navegador de Remotion está bloqueada).
- Imágenes y vídeos del cliente: guardarlos en `public/` y usar `staticFile()`; no cargarlos por URL en el render.
- Render: `npx remotion render <CompositionId> out/<nombre>.mp4`. `out/` no se sube a git.
- Publicar en GHL requiere una URL pública del MP4 (subirlo antes a la biblioteca de medios de GHL u otro hosting).
- Licencia Remotion: gratis para equipos de hasta 3 personas; empresas mayores necesitan licencia de empresa.
