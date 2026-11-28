# Portafolio · Jaime Mahe

Sitio personal publicado en **https://jmahek.github.io** con GitHub Pages.

Es HTML, CSS y JavaScript sin frameworks ni dependencias: se edita directo y se publica al hacer push a `main`.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Todo el contenido, en español e inglés (`lang="es"` / `lang="en"`) |
| `assets/css/styles.css` | Estilos; colores en variables y modo oscuro automático |
| `assets/js/main.js` | Botón ES/EN (se recuerda en el navegador) y año del pie |
| `assets/img/` | Capturas de proyectos y favicon |
| `cv/` | PDFs del CV: `CV-JaimeMahe-ES.pdf` y `CV-JaimeMahe-EN.pdf` |

## Editar

- **Texto:** cada bloque viene dos veces, una con `lang="es"` y otra con `lang="en"`. Cambia los dos.
- **Capturas:** las de MultiVentas y Alfabetizar es fácil son un recuadro ilustrativo (`.mock`). Para poner una real, guarda la imagen en `assets/img/` (WebP, ~1200 px de ancho) y cambia el bloque `.mock` por un `<img>`.
- **Probar en local:** `python -m http.server` en esta carpeta y abre `http://localhost:8000`.

## Publicar

En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
