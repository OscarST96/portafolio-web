# Portafolio WEB

Sitio estático de portafolio (HTML + CSS + JS) listo para publicarse en GitHub Pages. No requiere build ni dependencias instaladas.

## Estructura

```
index.html              Página principal (one-page)
css/main.css            Base, header, hero y tipografía
css/components.css      Tarjetas, secciones y componentes
css/responsive.css      Adaptación a móvil
js/projects-data.js     Datos de los proyectos
js/gallery-data.js      Datos del 3D Lab (imágenes y videos)
js/gallery.js           Grid de imágenes y carrusel de videos
js/main.js              Render de tarjetas, menú, tema y animaciones
js/project-modal.js     Vista de detalle de cada proyecto
assets/images/          Imágenes de proyectos y renders 3D
assets/videos/          Videos de gameplay / demos
assets/models-3d/       Modelos 3D (.glb)
assets/Proyectos Game/  Una carpeta por proyecto (Info.txt + Imagenes/)
assets/info/links.txt   Tus enlaces e información personal
```

## Actualizar contenido

- **Imágenes y videos del 3D Lab:** cópialos dentro de `assets/images/` y `assets/videos/`, y decláralos en `js/gallery-data.js`.
- **Proyectos:** cada proyecto vive en `assets/Proyectos Game/<Nombre>/` con su `Info.txt` y su carpeta `Imagenes/`. Luego se registra en `js/projects-data.js`.
- **Enlaces e información personal:** edita `assets/info/links.txt`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta.
2. Entra a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda y espera a que GitHub genere la URL del sitio.

El archivo `.nojekyll` ya está incluido para que GitHub Pages sirva las carpetas de `assets` sin procesarlas con Jekyll.
