# Portafolio · Jaime Mahe

Sitio personal publicado en **https://jmahek.github.io** con GitHub Pages.

Es HTML, CSS y JavaScript sin frameworks ni dependencias: se edita directo y se publica al hacer push a `main`.

El estilo sigue la referencia **Vercel** de [styles.refero.design](https://styles.refero.design/style/f24daf3a-d43f-4dec-85a9-8ac1d5148a03): monocromo, lienzo `#fafafa`, texto `#171717`, bordes finos con doble anillo, radio de 6 px, Geist Sans para leer y Geist Mono (mayúsculas, 12 px) para etiquetas. El único color es el verde `#297a3a` de las palomitas. Las fuentes Geist van en `assets/fonts` con su licencia (SIL OFL 1.1).

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Todo el contenido, en español e inglés (`lang="es"` / `lang="en"`) |
| `assets/css/styles.css` | Estilos; colores en variables y modo oscuro automático |
| `assets/js/main.js` | Botón ES/EN (se recuerda en el navegador) y año del pie |
| `assets/img/` | Capturas de proyectos y favicon |
| `assets/fonts/` | Geist Sans y Geist Mono (variables, woff2) y su licencia |
| `cv/` | PDFs del CV: `CV-JaimeMahe-ES.pdf` y `CV-JaimeMahe-EN.pdf` |

## Editar

- **Texto:** cada bloque viene dos veces, una con `lang="es"` y otra con `lang="en"`. Cambia los dos.
- **Capturas:** van en `assets/img/` en WebP de ~1200 px de ancho. MultiVentas usa una de las capturas del sitio del repo `POS` (`sitio/img/venta.webp`); Alfabetizar es fácil, la portada de la tienda; DigitalInvitation, tres diseños renderizados con datos de ejemplo.
- **Probar en local:** `python -m http.server` en esta carpeta y abre `http://localhost:8000`.

## Publicar

En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
