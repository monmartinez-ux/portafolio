/**
 * Aplica tools/contenido.js y tools/paleta.js a la plantilla compilada.
 *  - JS:  reemplaza el objeto de configuración, textos fijos y la ruta base de módulos.
 *  - CSS: reemplaza los tokens de color.
 * Es idempotente: siempre parte de las copias originales guardadas en tools/.
 * Uso:  node tools/aplicar-contenido.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const assets = path.join(root, 'assets');
const findAsset = (re) => fs.readdirSync(assets).find((f) => re.test(f));
const original = (file) => {
  const copy = path.join(__dirname, file.replace(/^index-[^.]+/, 'original'));
  if (!fs.existsSync(copy)) fs.copyFileSync(path.join(assets, file), copy);
  return fs.readFileSync(copy, 'utf8');
};
const replaceOnce = (s, from, to) => {
  const n = s.split(from).length - 1;
  if (n !== 1) throw new Error(`Se esperaba 1 coincidencia de ${JSON.stringify(from).slice(0, 70)} y hubo ${n}`);
  return s.replace(from, () => to);
};

/* ---------- JS ---------- */
const jsFile = findAsset(/^index-.*\.js$/);
let js = original(jsFile);
delete require.cache[require.resolve('./contenido.js')];
const c = require('./contenido.js');

// 1) Objeto de configuración: desde "ht={url:" hasta antes de ",_t=`modulepreload`"
const a = js.indexOf('ht={url:`/ugc-v13/media/portada-laura.jpg`}');
const b = js.indexOf(',_t=`modulepreload`');
if (a < 0 || b < 0) throw new Error('No se encontró el bloque de configuración');
// window.__P expone el contenido a assets/proyectos.js (modal y secciones adicionales)
js = js.slice(0, a) + 'ht={url:' + JSON.stringify(c.media.hero) + '},gt=`./media/`,j=(window.__P=' + JSON.stringify(c) + ')' + js.slice(b);

// 2) Textos fijos dentro de los componentes
js = replaceOnce(js, 'text:`UGC`', 'text:`UX/UI`');
js = replaceOnce(js, 'alt:`${j.name}, creadora de contenido`', 'alt:`${j.name}, diseñadora UX/UI`');
js = replaceOnce(js, 'alt:`Laura sentada en el estudio`', 'alt:`Muro de video de la plataforma Saimon Vision`');
js = replaceOnce(js, 'alt:`Retrato de Laura`', 'alt:`App AireCDMX rediseñada`');
js = replaceOnce(js, 'alt:`Laura`', 'alt:`Montserrat Martínez`');

// 2b) "Áreas en las que me desempeño": sin prefijo "Ej.:" y con clase propia para espaciado (ver ajustes.css)
js = replaceOnce(js, '(0,O.jsx)(`span`,{className:`font-medium text-accent`,children:`Ej.:`}),` `,', '');
js = replaceOnce(js, 'className:`mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3`', 'className:`areas-grid mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3`');

// 2c) Proyectos en formato horizontal (16:10) para ver la pantalla completa (ver ajustes.css)
//     - tarjetas más anchas, marco 16:10 y visor que muestra la imagen sin recortar
//     - videos con póster (imagen fija) que solo se descargan al entrar en pantalla
js = replaceOnce(js, 'className:`group w-[68vw] shrink-0 snap-start text-left sm:w-[42vw] md:w-[28vw] lg:w-[20vw]`', 'className:`group reel-card shrink-0 snap-start text-left`');
js = replaceOnce(js, 'className:`relative aspect-[9/16] overflow-hidden rounded-2xl bg-muted`', 'className:`reel-frame relative overflow-hidden rounded-2xl bg-muted`');
js = replaceOnce(js, 'src:e.src,muted:!0,loop:!0,playsInline:!0,preload:`metadata`', 'src:e.src,poster:e.poster,muted:!0,loop:!0,playsInline:!0,preload:`none`');
js = replaceOnce(js, 'className:`aspect-[9/16] h-[86vh] max-w-full overflow-hidden', 'className:`reel-modal max-w-full overflow-hidden');
js = replaceOnce(js, '{src:r.src,controls:!0', '{src:r.src,poster:r.poster,controls:!0');
js = replaceOnce(js, '{src:r.src,alt:r.title,className:`size-full object-cover`}', '{src:r.src,alt:r.title,className:`size-full object-contain`}');
js = js.split('Creadora de contenido UGC').join('Diseñadora UX/UI');

// 2d) Al hacer clic en un proyecto se abre el modal propio (galería, proceso y demo) de assets/proyectos.js
js = replaceOnce(js, 'onClick:()=>!a.current.moved&&i(e)', 'onClick:()=>!a.current.moved&&window.abrirProyecto&&window.abrirProyecto(e)');

// 2e) Principios de mi trabajo: ícono SVG en lugar de "01–04"
js = replaceOnce(js, '(0,O.jsxs)(`span`,{className:`flex size-12 items-center justify-center rounded-full bg-muted font-display text-lg`,children:[`0`,t+1]})',
  '(0,O.jsx)(`span`,{className:`niche-icon flex size-12 items-center justify-center rounded-full bg-muted`,"aria-hidden":!0,dangerouslySetInnerHTML:{__html:e.icon}})');

// 2f) Contenedor para "Presentaciones con cliente" y "Diseño gráfico" justo después de Proyectos
js = replaceOnce(js, '(0,O.jsx)(Et,{}),(0,O.jsx)(Ft,{})', '(0,O.jsx)(Et,{}),(0,O.jsx)(`div`,{id:`extras`}),(0,O.jsx)(Ft,{})');

// 2g) Menú: la pastilla de redes sociales solo se muestra si hay redes (vacía se veía como un botón flotante)
js = replaceOnce(js, '(0,O.jsx)(`div`,{className:`pointer-events-auto hidden items-center gap-4 px-5 py-3 lg:flex ${At}`,children:j.socials.map(',
  'j.socials.length>0&&(0,O.jsx)(`div`,{className:`pointer-events-auto hidden items-center gap-4 px-5 py-3 lg:flex ${At}`,children:j.socials.map(');

// 3) Quitar la sección de testimonios del layout
js = replaceOnce(js, '(0,O.jsx)(Lt,{}),(0,O.jsx)(Rt,{}),', '(0,O.jsx)(Lt,{}),');

// 2h) Animación de entrada: "Montserrat ▢ UX/UI" (nombre corto para que quepa) y el recuadro de imágenes
//     centrado en pantalla. El desplazamiento inicial de la plantilla tenía el signo invertido:
//     para centrar el recuadro hay que mover la línea (ancho_final − ancho_inicial) / 2.
js = replaceOnce(js, 'className:`hl__start`,children:(0,O.jsx)(Mt,{text:j.name,className:`hl__letter`})',
  'className:`hl__start`,children:(0,O.jsx)(Mt,{text:j.introName||j.name,className:`hl__letter`})');
// (las palabras usan ancho automático; ver .hl__start/.hl__end en ajustes.css)
js = replaceOnce(js, 'n.set(i,{x:-(a(t)-a(e))/2})', 'n.set(i,{x:(a(t)-a(e))/2})');
// …y se conserva ese desplazamiento al crecer (antes volvía a x:0 y la imagen final quedaba corrida)
js = replaceOnce(js, '.to(i??[],{x:0,duration:2},`<`)', '.to(i??[],{duration:2},`<`)');

// 3b) Orden de secciones:
//     Inicio → Proyectos → #extras (Herramientas, Presentaciones, Diseño gráfico, Videos)
//     → Principios y Áreas (Ft) → Dónde he trabajado (Pt) → Sobre mí (Lt) → Contacto (zt).
//     Se quita la imagen grande que iba antes de Sobre mí (It).
js = replaceOnce(js,
  '(0,O.jsx)(Pt,{}),(0,O.jsx)(Et,{}),(0,O.jsx)(`div`,{id:`extras`}),(0,O.jsx)(Ft,{}),(0,O.jsx)(It,{}),(0,O.jsx)(Lt,{}),',
  '(0,O.jsx)(Et,{}),(0,O.jsx)(`div`,{id:`extras`}),(0,O.jsx)(Ft,{}),(0,O.jsx)(Pt,{}),(0,O.jsx)(Lt,{}),');

// 4) Precarga de módulos relativa a la carpeta del sitio (no a /ugc-v13/)
js = replaceOnce(js, 'return`/ugc-v13/`+e', 'return new URL(`../`+e,import.meta.url).href');

for (const w of ['Laura', 'ugc-v13', 'ugc-v4', 'creadora']) if (js.includes(w)) console.warn('Aviso: queda el texto', w);
fs.writeFileSync(path.join(assets, jsFile), js);

/* ---------- CSS ---------- */
const cssFile = findAsset(/^index-.*\.css$/);
let css = original(cssFile);
delete require.cache[require.resolve('./paleta.js')];
for (const [from, to] of require('./paleta.js')) css = css.split(from).join(to);
fs.writeFileSync(path.join(assets, cssFile), css);

console.log('Contenido aplicado a', jsFile, 'y paleta a', cssFile);
