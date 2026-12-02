/**
 * Modal de proyecto, visor con zoom y secciones adicionales del portafolio.
 * Lee el contenido de window.__P (lo define el bundle con tools/contenido.js).
 *
 *  - window.abrirProyecto(proyecto): abre el modal (lo llama la tarjeta del carrusel).
 *  - #extras: se llena con "Presentaciones con cliente" y "Diseño gráfico y comunicación".
 */
(function () {
  'use strict';

  /* ---------- Utilidades ---------- */

  // Crea un elemento: h('a', { class: 'x', href: '#' }, [hijos...])
  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    [].concat(children || []).forEach((c) => c && el.append(c));
    return el;
  }

  const ICON = {
    close: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    zoom: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',
    external: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
  };
  // "página" → "páginas", "imagen" → "imágenes"
  const plural = (w, n) => (n === 1 ? w : w === 'imagen' ? 'imágenes' : w + 's');

  const icon = (name) => h('span', { class: 'pm-icon', 'aria-hidden': 'true', html: ICON[name] });

  // Pausa / reanuda el scroll suave de la plantilla (Lenis) mientras hay un modal abierto
  function lockScroll(lock) {
    document.documentElement.classList.toggle('pm-locked', lock);
    const lenis = window.__lenis;
    if (lenis) lock ? lenis.stop() : lenis.start();
  }

  /* ---------- Visor con zoom (lightbox) ---------- */

  let viewer = null;

  function openViewer(images, index, title) {
    closeViewer();
    let i = index;
    const img = h('img', { class: 'pv-img', alt: '' });
    const counter = h('span', { class: 'pv-count' });
    const stage = h('div', { class: 'pv-stage' }, img);

    const show = () => {
      stage.classList.remove('is-zoomed');
      img.src = images[i];
      img.alt = `${title} · imagen ${i + 1} de ${images.length}`;
      counter.textContent = `${i + 1} / ${images.length}`;
      stage.scrollTo(0, 0);
    };
    const go = (d) => { i = (i + d + images.length) % images.length; show(); };

    // Clic en la imagen: alterna ajuste a pantalla / tamaño real (zoom) centrado en el punto
    img.addEventListener('click', (e) => {
      const r = img.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      stage.classList.toggle('is-zoomed');
      if (stage.classList.contains('is-zoomed')) {
        requestAnimationFrame(() => stage.scrollTo(fx * img.scrollWidth - stage.clientWidth / 2, fy * img.scrollHeight - stage.clientHeight / 2));
      }
    });

    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeViewer(); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };

    viewer = h('div', { class: 'pv', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Galería de ${title}`, 'data-lenis-prevent': true }, [
      stage,
      h('button', { class: 'pv-btn pv-close', 'aria-label': 'Cerrar galería', onclick: closeViewer }, icon('close')),
      images.length > 1 && h('button', { class: 'pv-btn pv-prev', 'aria-label': 'Anterior', onclick: () => go(-1) }, icon('prev')),
      images.length > 1 && h('button', { class: 'pv-btn pv-next', 'aria-label': 'Siguiente', onclick: () => go(1) }, icon('next')),
      h('p', { class: 'pv-hint' }, [counter, document.createTextNode(' · clic en la imagen para acercar')]),
    ]);
    viewer._onKey = onKey;
    document.addEventListener('keydown', onKey, true);
    document.body.append(viewer);
    show();
    viewer.querySelector('.pv-close').focus();
  }

  function closeViewer() {
    if (!viewer) return;
    document.removeEventListener('keydown', viewer._onKey, true);
    viewer.remove();
    viewer = null;
  }

  /* ---------- Modal de proyecto ---------- */

  let modal = null;

  // Tira horizontal de miniaturas; cada una abre el visor en su posición
  function strip(images, title) {
    return h('div', { class: 'pm-gallery' }, images.map((src, i) =>
      h('button', { class: 'pm-thumb', 'aria-label': `Ver imagen ${i + 1} de ${images.length}`, onclick: () => openViewer(images, i, title) }, [
        h('img', { src, alt: '', loading: 'lazy' }),
        h('span', { class: 'pm-thumb-zoom' }, icon('zoom')),
      ])));
  }

  // Galería simple (p.gallery) o por grupos/flujos (p.galleryGroups: [{ title, text, images }])
  function buildGallery(p) {
    const groups = (p.galleryGroups || []).filter((g) => g.images && g.images.length);
    const images = p.gallery || [];
    if (!groups.length && !images.length) return null;
    return h('section', { class: 'pm-section' }, [
      h('h3', { class: 'pm-h3', text: groups.length ? 'Flujos y pantallas' : 'Galería' }),
      h('p', { class: 'pm-note', text: 'Desliza y haz clic en una imagen para verla completa y acercarla.' }),
      ...(groups.length
        ? groups.map((g) => h('div', { class: 'pm-group' }, [
          h('h4', { class: 'pm-h4', text: g.title }),
          g.text && h('p', { class: 'pm-group-text', text: g.text }),
          strip(g.images, `${p.title} · ${g.title}`),
        ]))
        : [strip(images, p.title)]),
    ]);
  }

  // Todas las imágenes del proyecto (para la presentación desde la portada)
  const allImages = (p) => [p.src].concat(p.gallery || [], ...(p.galleryGroups || []).map((g) => g.images || []));

  function buildMedia(p) {
    if (p.type === 'video') {
      return h('video', { class: 'pm-media', src: p.src, poster: p.poster, controls: true, autoplay: true, muted: true, loop: true, playsinline: true });
    }
    // Sin video: portada (clic para abrir la presentación de imágenes)
    const all = allImages(p);
    return h('button', { class: 'pm-media pm-cover', 'aria-label': 'Ver presentación de imágenes', onclick: () => openViewer(all, 0, p.title) }, [
      h('img', { src: p.src, alt: p.title }),
      h('span', { class: 'pm-cover-badge' }, [icon('zoom'), document.createTextNode(' Ver presentación')]),
    ]);
  }

  function openProject(p) {
    closeProject();
    const links = (p.links || []).map((l) =>
      h('a', { class: 'pm-link' + (l.primary ? ' is-primary' : ''), href: l.href, target: '_blank', rel: 'noopener' }, [
        l.primary ? icon('play') : icon('external'), document.createTextNode(' ' + l.label)]));

    const body = h('div', { class: 'pm-body' }, [
      buildMedia(p),
      h('header', { class: 'pm-head' }, [
        h('p', { class: 'pm-kicker', text: [p.kind, p.tag].filter(Boolean).join(' · ') }),
        h('h2', { class: 'pm-title', id: 'pm-title', text: p.title }),
        p.roles && h('ul', { class: 'pm-roles', 'aria-label': 'Mi rol' }, p.roles.map((r) => h('li', { text: r }))),
        p.description && h('p', { class: 'pm-desc', text: p.description }),
        links.length && h('div', { class: 'pm-links' }, links),
      ]),
      p.process && p.process.length && h('section', { class: 'pm-section' }, [
        h('h3', { class: 'pm-h3', text: 'Proceso' }),
        h('ol', { class: 'pm-process' }, p.process.map((s) => h('li', { text: s }))),
      ]),
      buildGallery(p),
    ]);

    const onKey = (e) => { if (e.key === 'Escape' && !viewer) closeProject(); };
    // data-lenis-prevent: el scroll suave de la plantilla (Lenis) captura la rueda del mouse;
    // con este atributo el modal usa su scroll nativo (rueda, trackpad y táctil)
    modal = h('div', { class: 'pm', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'pm-title', 'data-lenis-prevent': true,
      onclick: (e) => { if (e.target === modal) closeProject(); } }, [
      h('article', { class: 'pm-panel' }, [
        h('button', { class: 'pm-close', 'aria-label': 'Cerrar proyecto', onclick: closeProject }, icon('close')),
        body,
      ]),
    ]);
    modal._onKey = onKey;
    modal._return = document.activeElement;
    document.addEventListener('keydown', onKey);
    document.body.append(modal);
    lockScroll(true);
    modal.querySelector('.pm-close').focus();
  }

  function closeProject() {
    if (!modal) return;
    closeViewer();
    document.removeEventListener('keydown', modal._onKey);
    const back = modal._return;
    modal.remove();
    modal = null;
    lockScroll(false);
    if (back && back.focus) back.focus();
  }

  window.abrirProyecto = openProject;

  /* ---------- Secciones adicionales (#extras) ---------- */

  function renderExtras(root, P) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';

    const presentations = (P.presentations || []).length && h('section', { class: 'ex-section', 'aria-labelledby': 'ex-pres' }, [
      h('h2', { class: 'ex-title', id: 'ex-pres', text: P.presentationsTitle }),
      h('ul', { class: 'ex-pres' }, P.presentations.map((it) => h('li', { class: 'ex-pres-item' }, [
        h('span', { class: 'ex-pres-logo' }, h('img', { src: it.logo, alt: '', loading: 'lazy', class: it.logoFit === 'cover' ? 'is-cover' : null })),
        h('div', {}, [
          h('h3', { class: 'ex-pres-name', text: it.name }),
          h('p', { class: 'ex-pres-text', text: it.text }),
          it.href && h('a', { class: 'ex-inline-link', href: it.href, target: '_blank', rel: 'noopener' }, [document.createTextNode('Ver publicación '), icon('external')]),
        ]),
      ]))),
    ]);

    const graphic = (P.graphic || []).length && h('section', { class: 'ex-section', 'aria-labelledby': 'ex-graf' }, [
      h('h2', { class: 'ex-title', id: 'ex-graf', text: P.graphicTitle }),
      h('div', { class: 'ex-graphic' }, P.graphic.map((g) => h('button', { class: 'ex-card', onclick: () => openViewer(g.gallery, 0, g.title) }, [
        h('span', { class: 'ex-card-img' }, h('img', { src: g.cover, alt: '', loading: 'lazy' })),
        h('span', { class: 'ex-card-kind', text: `${g.kind} · ${g.gallery.length} ${plural(g.unit || 'página', g.gallery.length)}` }),
        h('span', { class: 'ex-card-title', text: g.title }),
      ]))),
    ]);

    // Videos (sección propia, enlaces a Drive)
    const videos = (P.videos || []).length && h('section', { class: 'ex-section', id: 'videos', 'aria-labelledby': 'ex-videos' }, [
      h('h2', { class: 'ex-title', id: 'ex-videos', text: P.videosTitle }),
      h('ul', { class: 'ex-videos' }, P.videos.map((v) => h('li', {}, h('a', { class: 'ex-video', href: v.href, target: '_blank', rel: 'noopener' }, [
        h('span', { class: 'ex-video-play' }, icon('play')),
        h('span', { class: 'ex-video-title', text: v.title }),
        h('span', { class: 'ex-video-cta', text: 'Ver video' }),
      ])))),
    ]);

    // Herramientas que manejo (grupos con etiquetas)
    const tools = (P.tools || []).length && h('section', { class: 'ex-section', id: 'herramientas', 'aria-labelledby': 'ex-tools' }, [
      h('h2', { class: 'ex-title', id: 'ex-tools', text: P.toolsTitle }),
      h('div', { class: 'ex-tools' }, P.tools.map((g) => h('div', { class: 'ex-tool-group' }, [
        h('h3', { class: 'ex-tool-title', text: g.group }),
        h('ul', { class: 'ex-tool-list' }, g.items.map((t) => h('li', { class: 'ex-tool' }, [
          h('span', { class: 'ex-tool-mark', 'aria-hidden': 'true', text: t.slice(0, 2) }),
          document.createTextNode(t),
        ]))),
      ]))),
    ]);

    root.append(...[tools, presentations, graphic, videos].filter(Boolean));
  }

  // Marca el fin de la animación de entrada (el texto del inicio ya es visible) con .hl--done
  // para ajustar el alto de la imagen y el fondo (ver ajustes.css)
  function watchIntro() {
    const hero = document.querySelector('section.hl');
    const fade = hero && hero.querySelector('.hl__fade');
    if (fade && getComputedStyle(fade).opacity === '1') return hero.classList.add('hl--done');
    setTimeout(watchIntro, 250);
  }
  watchIntro();

  // El bundle de React crea #extras después de cargar; esperamos a que exista
  function whenReady() {
    const root = document.getElementById('extras');
    if (root && window.__P) return renderExtras(root, window.__P);
    requestAnimationFrame(whenReady);
  }
  whenReady();
})();
