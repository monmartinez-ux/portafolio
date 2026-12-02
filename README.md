# Portafolio · Montserrat Martínez

Portafolio de diseño UX/UI y Product Ownership. Sitio estático (HTML, CSS y JS ya compilados): no necesita instalar dependencias ni compilar para publicarse.

## Estructura

```
index.html              Página principal
favicon.ico
assets/
  index-*.js / *.css    Plantilla compilada (React + GSAP + Lenis) con el contenido ya aplicado
  ajustes.css           Ajustes propios sobre la plantilla (logos, inicio, carrusel, móvil)
  proyectos.js / .css   Modal de proyecto, visor con zoom y secciones adicionales
                        (Herramientas, Presentaciones con cliente, Diseño gráfico, Videos)
fonts/                  Tipografías
media/                  Imágenes y videos (media/proyectos/<proyecto>/g01.jpg… = galerías)
demos/                  Prototipos HTML interactivos (botón "Probar demo")
tools/                  Scripts para editar el contenido (no se necesitan para publicar)
```

## Editar el contenido

Todo el texto, el orden de los proyectos, las galerías, los enlaces y las herramientas están en
`tools/contenido.js`. Los colores están en `tools/paleta.js`. Después de editar:

```bash
node tools/aplicar-contenido.js
```

El script parte siempre de las copias originales de la plantilla (`tools/original.js` y `tools/original.css`),
así que se puede ejecutar cuantas veces sea necesario.

## Ver en local

```bash
node tools/servidor.js
```

Abre http://localhost:4173

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio.
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. El sitio usa rutas relativas, así que funciona también en `https://<usuario>.github.io/<repositorio>/`.

## Notas

- Los videos de la sección **Videos** y algunos enlaces (alcance de PSIM) apuntan a Google Drive / Docs:
  deben estar compartidos como "cualquier persona con el enlace".
- El prototipo de la PMO (`demos/pmo.html`) está anonimizado: proyectos, clientes y personas tienen nombres genéricos.
- Los datos que aparecen en las pantallas de Mujer Segura y del Tablero Dentalia son datos de prueba.
