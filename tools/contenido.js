/**
 * Contenido del portafolio de Montserrat Martínez.
 * Edita este archivo y ejecuta:  node tools/aplicar-contenido.js
 * Las rutas de imágenes son relativas a la carpeta del sitio (./media/...).
 */
const fs = require('fs');
const path = require('path');

const M = './media/';
const P = M + 'proyectos/';

// Lista las imágenes g01.jpg, g02.jpg… de media/proyectos/<carpeta>/ como galería
const galeria = (carpeta) => {
  const dir = path.join(__dirname, '..', 'media', 'proyectos', carpeta);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^g\d+\.jpg$/.test(f)).sort().map((f) => P + carpeta + '/' + f);
};

module.exports = {
  name: 'Montserrat Martínez',
  introName: 'Montserrat', // palabra de la animación de entrada: "Montserrat ▢ UX/UI"
  tagline: 'Diseñadora UX/UI y Product Owner enfocada en productos digitales, gestión remota de equipos y soluciones con analítica de IA',
  intro:
    '¡Hola! Soy Montserrat. Diseño interfaces amigables para decisiones de alto impacto: flujos de alerta, dashboards y apps móviles donde la confianza, la seguridad y la accesibilidad son clave.',

  media: {
    hero: M + 'hero.jpg',
    portrait: M + 'retrato.jpg',
    cover: M + 'portada.jpg',
    intro: [M + 'intro-1.jpg', M + 'intro-2.jpg', M + 'intro-3.jpg'],
    about: M + 'sobre-mi.jpg',
  },

  // Los "id" deben coincidir con las secciones de la plantilla; solo cambia "label".
  // ("herramientas" la crea assets/proyectos.js dentro de #extras)
  nav: [
    { id: 'contenido', label: 'Proyectos' },
    { id: 'herramientas', label: 'Herramientas' },
    { id: 'nichos', label: 'Enfoque' },
    { id: 'marcas', label: 'Experiencia' },
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'contacto', label: 'Contacto' },
  ],

  // Herramientas que manejo (sección después de Proyectos), agrupadas por uso
  toolsTitle: 'Herramientas que manejo',
  tools: [
    { group: 'Diseño UX/UI y prototipado', items: ['Figma', 'Adobe XD', 'InVision', 'FlutterFlow'] },
    { group: 'Producto y colaboración', items: ['Jira', 'Trello', 'Miro'] },
    { group: 'Diseño gráfico e ilustración', items: ['Illustrator', 'Photoshop', 'InDesign', 'Blender'] },
    { group: 'Front-end', items: ['HTML', 'CSS', 'JavaScript', 'Flutter', 'Dreamweaver'] },
  ],

  brandsTitle: 'Dónde he trabajado',
  // Logotipos con fondo transparente en media/marcas/ (el "name" se usa como texto alternativo)
  brands: [
    { name: 'Seguritech', src: M + 'marcas/seguritech.png' },
    { name: 'SEDEMA · Calidad del Aire CDMX', src: M + 'marcas/sedema.png' },
    { name: 'Grupo CECAPTA', src: M + 'marcas/cecapta.png' },
  ],

  reelsTitle: 'Proyectos',
  // Capturas de pantalla completa (16:10) en media/proyectos/.
  // type 'video': recorrido grabado del prototipo; "poster" es la imagen fija mientras carga.
  // Cada proyecto abre un modal (assets/proyectos.js) con: video o portada, roles, descripción,
  // botones (demo, documentos, videos), proceso y galería con zoom.
  // "gallery" se arma con las imágenes de media/proyectos/<carpeta>/ (ver galeria()).
  reels: [
    {
      title: 'SAIMON PSIM Móvil', kind: 'App móvil', tag: 'UX/UI · Seguritech',
      type: 'video', src: P + 'psim-movil.mp4', poster: P + 'psim-movil.jpg',
      roles: ['UX/UI', 'Product Owner'],
      description: 'Visor móvil de solo lectura para supervisores de alto rango: 960 dispositivos en 5 regiones, alertas críticas, detecciones de IA, Hit LPR, mapa de dispositivos y reproductor en vivo o clip.',
      process: [
        'Alcance por pantalla (PAN-01 a PAN-10) ligado a historias de usuario HU-01 a HU-07 con prioridad P1–P3.',
        'Supuestos de diseño documentados: estados en línea / sin conexión, señal degradada, mantenimiento y sin información.',
        'Prototipo interactivo con simulación de eventos (Hit LPR entrante, alerta crítica de video) para validar con el cliente.',
      ],
      links: [
        { label: 'Probar demo', href: './demos/psim-movil.html', primary: true },
        { label: 'Alcance y requerimientos', href: 'https://docs.google.com/document/d/13m1Wv4W6byHolHI-HOuuDlJcOzV2DMRbValTxMXcux4/edit?tab=t.0' },
      ],
      gallery: galeria('psim-movil'),
    },
    {
      title: 'Tablero de operación Dentalia', kind: 'Dashboard', tag: 'Saimon Vision · KPIs operativos',
      type: 'video', src: P + 'dentalia.mp4', poster: P + 'dentalia.jpg',
      roles: ['UX/UI', 'Product Owner'],
      description: 'Tablero para gerentes regionales que convierte la analítica de video en KPIs de operación por sucursal: tiempo de espera, saturación, ocupación de consultorios, afluencia y abandono.',
      process: [
        'Definición de 7 KPIs operativos con el cliente y la analítica de video que alimenta cada uno (Person Tracking, Line Crossing, Crowd Density).',
        'Demos remotas de avance por KPI: fase, configuración aplicada en sucursal y cómo funciona.',
        'Tablero con comparativo por sucursal y periodo, metas por indicador y definiciones en lenguaje de negocio.',
      ],
      links: [{ label: 'Probar demo', href: './demos/dentalia.html', primary: true }],
      gallery: galeria('dentalia'),
    },
    {
      title: 'Saimon Vision', kind: 'Escritorio', tag: 'VMS · Design System',
      type: 'video', src: P + 'sv-cliente.mp4', poster: P + 'sv-cliente.jpg',
      roles: ['UX/UI'],
      description: 'Plataforma de video que centraliza cámaras de múltiples fabricantes con analítica de IA: composiciones personalizadas, alertas en tiempo real, reproducción y reportes.',
      process: [
        'Cliente de escritorio para operadores: árbol de cámaras, layouts de 1 a 100 cuadros y alertas recientes.',
        'Design System oscuro para largas jornadas frente a muro de video.',
        'Material comercial del producto: presentación y flyer.',
      ],
      links: [
        { label: 'Probar demo', href: './demos/sv-cliente.html', primary: true },
        { label: 'Video comercial', href: 'https://drive.google.com/file/d/1rMSZqP-MTce34BVvUughU8uUFDEQTUjR/view' },
      ],
      gallery: galeria('saimon-vision'),
    },
    {
      title: 'AireCDMX', kind: 'App móvil', tag: 'Rediseño UX · SEDEMA',
      type: 'image', src: P + 'airecdmx.jpg',
      roles: ['UX/UI', 'Front-End'],
      description: 'Rediseño de la app de calidad del aire de la Ciudad de México (2023–2025): índice AIRE Y SALUD por alcaldía, pronóstico para mañana, nivel de polen y notificaciones.',
      process: [
        'Estudio de caso: user research, entrevistas y contexto de uso.',
        'Análisis del problema: necesidades, journey map, personas y priorización MoSCoW; mapas de navegación de la app anterior.',
        'Estrategia e ideación: backlog, user flow, arquitectura de información, wireframes y censo iconográfico con públicos clave.',
        'Desarrollo: prototipo v1 para evaluar look & feel, usabilidad y accesibilidad; exportación de widgets con FlutterFlow.',
        'Feedback v2: ajustes a normativas oficiales e identidad institucional; manual técnico para replicar la app.',
        'Herramientas: Illustrator, Adobe XD, Figma, FlutterFlow, Miro y Trello.',
      ],
      gallery: galeria('airecdmx'),
    },
    {
      title: 'Seguimiento de alertas', kind: 'Plataforma web', tag: 'Saimon · Patrullaje robótico',
      type: 'video', src: P + 'patrullaje.mp4', poster: P + 'patrullaje.jpg',
      roles: ['UX/UI'],
      description: 'Consola para atender alertas de un robot de patrullaje: cola priorizada, evidencia con detección, cámara en vivo sincronizada con el mapa y envío del robot al evento.',
      process: [
        'Guía de flujo en 6 pasos para validar el recorrido del operador en pruebas.',
        'Atajos de teclado para decisiones rápidas: Confirmar (A), Descartar (D), Escalar (E).',
      ],
      links: [{ label: 'Probar demo', href: './demos/patrullaje.html', primary: true }],
      gallery: galeria('patrullaje'),
    },
    {
      title: 'Soporte Técnico 3.0', kind: 'Aplicación web', tag: 'Mesa de ayuda · Folios QR',
      type: 'image', src: P + 'soporte.jpg',
      roles: ['UX/UI', 'Front-End'],
      description: 'Aplicación web de mesa de ayuda: creación de solicitudes, consulta de estado por folio con QR y acceso por usuario.',
      process: ['Análisis UX, wireframes, diseño de interfaz, documentación y maquetación de las pantallas del sistema.'],
      gallery: galeria('soporte'),
    },
    {
      title: 'Índice AIRE Y SALUD', kind: 'Visualización', tag: 'Datos para todo público',
      type: 'image', src: P + 'indice-aire.jpg',
      roles: ['Diseño de información'],
      description: 'Actualización de la norma del Índice AIRE Y SALUD e infografías para explicar contaminantes y sus efectos en la salud a todo público.',
      gallery: galeria('indice-aire'),
    },
    {
      title: 'Reservación de salas', kind: 'Aplicación web', tag: 'Diseño UI · Front-End',
      type: 'image', src: P + 'salas.jpg',
      roles: ['UX/UI', 'Front-End'],
      description: 'Sistema interno para reservar salas: diseño de interfaz, reglamento de uso y maquetación front-end.',
      gallery: galeria('salas'),
    },
    {
      title: 'Dashboard de salud', kind: 'Dashboard', tag: 'Saimon · Monitoreo en tiempo real',
      type: 'video', src: P + 'salud-dispositivos.mp4', poster: P + 'salud-dispositivos.jpg',
      roles: ['UX/UI'],
      description: 'Estado de salud de cámaras y lectores LPR agrupado por ubicación, proveedor y nodo, con bitácora de alertas.',
      links: [{ label: 'Probar demo', href: './demos/salud-dispositivos.html', primary: true }],
      gallery: galeria('salud-dispositivos'),
    },
    {
      title: 'Pronosticador de incidentes', kind: 'Plataforma web', tag: 'Saimon IA · Análisis predictivo',
      type: 'image', src: P + 'pronostico/cover.jpg',
      roles: ['UX/UI'],
      description: 'Pronóstico de incidentes por zona y tipo a partir del histórico 9-1-1: mapas de calor, probabilidad por incidente y proyección a 7 días.',
      process: [
        'Generar predicción por subcentro, sector, tiempo de proyección y tipo de evento.',
        'Detalle de predicción: proyección de los próximos 7 días contra el histórico de 90 días.',
        'Umbrales de riesgo configurables (bajo, medio, alto, crítico) con vista previa de la escala.',
      ],
      gallery: galeria('pronostico'),
    },
    {
      title: 'Panel de telefonía', kind: 'Plataforma web', tag: 'Saimon · 9-1-1 y videollamada',
      type: 'image', src: P + 'telefonia/cover.jpg',
      roles: ['Product Owner', 'UX/UI', 'Analista de negocio'],
      description: 'Monitor de llamadas para operadores 9-1-1: transcripción en tiempo real, análisis de la llamada con IA (tipificación, emoción y palabras clave), videollamada con el ciudadano, mapa y resumen operativo.',
      process: [
        'Levantamiento de requerimientos y flujos operativos con el cliente; historias de usuario y criterios de aceptación.',
        'Panel de llamadas no procedentes con probabilidad de voz y nivel de ruido ambiental.',
        'Videollamada desde el navegador del ciudadano (sin instalar app), con permisos y aviso de grabación.',
      ],
      links: [{ label: 'Ver video del funcionamiento', href: 'https://drive.google.com/file/d/1m-uB8oxYXFbZ_4I_NaxN4psedQ_SJg-Z/view' }],
      gallery: galeria('telefonia'),
    },
    {
      title: 'Mujer Segura', kind: 'Solución integral', tag: 'Smartwatch · Apps · CAD Saimon',
      type: 'image', src: P + 'mujer-segura/cover.jpg',
      roles: ['UX/UI', 'Product Owner', 'Analista de negocio'],
      description: 'Programa del Gobierno de Chiapas: reloj inteligente con botón de alerta conectado al 9-1-1 y a contactos de emergencia. La solución tiene tres frentes: el pre-registro web, la app móvil de la usuaria y la plataforma del administrador para visualizar y atender todas las alertas.',
      process: [
        'Pre-registro web en 4 pasos (datos personales, dirección, contactos de emergencia y validación de identidad) con campos de inclusión: etnia, lengua materna y discapacidad.',
        'App móvil: botón de ayuda (mantener 3 segundos), grabación y envío de audio, llamada al 9-1-1 y reporte de incidentes, con estados de éxito y error.',
        'Administrador: historial de alertas con filtros, aviso de alerta nueva, detalle con ubicación, recorrido en mapa, datos de la ciudadana y notas.',
        'Brochure del producto y presentación del programa en la universidad.',
      ],
      links: [{ label: 'Publicación del programa', href: 'https://www.facebook.com/Unicach.Press/posts/no-te-quedes-sin-tu-smartwatch-del-programa-mujer-segura-tu-seguridad-es-primero/1350285757129994/' }],
      galleryGroups: [
        { title: 'El programa y el smartwatch', text: 'Entrega de dispositivos a las usuarias.', images: galeria('mujer-segura/smartwatch') },
        { title: 'Flujo 1 · Pre-registro web', text: 'Landing del programa y formulario de pre-registro.', images: galeria('mujer-segura/preregistro') },
        { title: 'Flujo 2 · App móvil', text: 'Acceso, botón de ayuda y envío de grabación.', images: galeria('mujer-segura/app') },
        { title: 'Administrador de alertas', text: 'Historial, alerta entrante y detalle de la alerta.', images: galeria('mujer-segura/admin') },
        { title: 'Brochure', images: galeria('mujer-segura/brochure') },
      ],
    },
    {
      title: 'Playas sin sargazo', kind: 'Sitio web', tag: 'Saimon Vision · Cancún',
      type: 'image', src: P + 'sargazo/cover.jpg',
      roles: ['UX/UI'],
      description: 'Sitio público que muestra en vivo las playas sin sargazo de hoteles en Cancún, verificadas por IA cada 15 minutos: mapa de la costa, ficha por hotel con timelapse y afiliación de hoteles.',
      gallery: galeria('sargazo'),
    },
    {
      title: 'Sistema de Control PMO', kind: 'Dashboard ejecutivo', tag: 'Portafolio de proyectos',
      type: 'video', src: P + 'pmo.mp4', poster: P + 'pmo.jpg',
      roles: ['UX/UI', 'Product Owner'],
      description: 'Tablero en cuatro niveles (Ejecutivo, PMO, PM/SM y Operativo) para ver salud del portafolio, dependencias, riesgos y pendientes. Nombres de proyectos y personas anonimizados.',
      links: [{ label: 'Probar demo', href: './demos/pmo.html', primary: true }],
      gallery: galeria('pmo'),
    },
  ],

  // ---------- Secciones adicionales (render en assets/proyectos.js) ----------
  presentationsTitle: 'Presentaciones con cliente',
  presentations: [
    { name: 'Showroom Farmacia San Pablo', text: 'Presentación de soluciones Saimon en showroom con el cliente.', logo: M + 'marcas/san-pablo.png' },
    { name: 'Universidad de Ciencias y Artes de Chiapas', text: 'Presentación del programa Mujer Segura.', logo: M + 'marcas/ssp-chiapas.jpg', href: 'https://www.facebook.com/Unicach.Press/posts/no-te-quedes-sin-tu-smartwatch-del-programa-mujer-segura-tu-seguridad-es-primero/1350285757129994/' },
    // logoFit 'cover': el PNG es cuadrado con mucho margen blanco; se recorta para que no desborde
    { name: 'Dentalia', text: 'Demos remotas de avance del tablero de KPIs operativos y presentación de la plataforma de detección de eventos en 3 sucursales piloto.', logo: M + 'marcas/dentalia.png', logoFit: 'cover' },
  ],

  graphicTitle: 'Diseño gráfico y comunicación',
  graphic: [
    { title: 'Brochure Mujer Segura', kind: 'Brochure', cover: P + 'grafico/brochure-mujer-segura/g01.jpg', gallery: galeria('grafico/brochure-mujer-segura') },
    { title: 'Flyer Saimon Vision', kind: 'Flyer', cover: P + 'grafico/flyer-saimon-vision/g01.jpg', gallery: galeria('grafico/flyer-saimon-vision') },
    { title: 'Presentación Saimon Vision', kind: 'Presentación', cover: P + 'grafico/presentacion-saimon-vision/g01.jpg', gallery: galeria('grafico/presentacion-saimon-vision') },
    { title: 'Presentación Saimon IA', kind: 'Presentación', cover: P + 'grafico/presentacion-saimon-ia/g01.jpg', gallery: galeria('grafico/presentacion-saimon-ia') },
    { title: 'Avances por KPI · Dentalia', kind: 'Presentación', cover: P + 'grafico/presentacion-dentalia/g01.jpg', gallery: galeria('grafico/presentacion-dentalia') },
    // Del portafolio 2025 ("unit" cambia el conteo de la tarjeta: páginas / imágenes)
    { title: 'Manuales de capacitación técnica', kind: 'Diseño editorial', unit: 'imagen', cover: P + 'grafico/manuales/g01.jpg', gallery: galeria('grafico/manuales') },
    { title: 'Juegos de mesa: Dark Bonfire y Dragorange', kind: 'Ilustración · Diseño de producto', unit: 'imagen', cover: P + 'grafico/juegos-de-mesa/g01.jpg', gallery: galeria('grafico/juegos-de-mesa') },
    { title: 'Esquemas para Secretaría de Salud', kind: 'Visualización infográfica', unit: 'imagen', cover: P + 'grafico/esquemas-salud/g01.jpg', gallery: galeria('grafico/esquemas-salud') },
    { title: 'Esquemas de malacología (biología marina)', kind: 'Ilustración científica', unit: 'imagen', cover: P + 'grafico/malacologia/g01.jpg', gallery: galeria('grafico/malacologia') },
  ],
  videosTitle: 'Videos',
  videos: [
    { title: 'Funcionamiento CAD Saimon', href: 'https://drive.google.com/file/d/11xcukYtHlr3BZeniqdKFujCvVzNc8OxD/view' },
    { title: 'Saimon Vision (comercial, inglés)', href: 'https://drive.google.com/file/d/1rMSZqP-MTce34BVvUughU8uUFDEQTUjR/view' },
    { title: 'Panel de telefonía · Videollamada', href: 'https://drive.google.com/file/d/1m-uB8oxYXFbZ_4I_NaxN4psedQ_SJg-Z/view' },
    { title: 'Mapa táctico LPR', href: 'https://drive.google.com/file/d/1sT4Ye399CO-_EbBKwe0O8TtfZ4WVHtUK/view' },
  ],

  nichesTitle: 'Principios de mi trabajo',
  // "icon": SVG de trazo (estilo Lucide) que sustituye a los números 01–04
  niches: [
    { title: 'Confianza y seguridad', text: 'Flujos de acceso, alertas y estados claros para que cada persona sepa qué pasa y qué hacer.',
      icon: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>' },
    { title: 'Datos que se entienden', text: 'Dashboards, KPIs y visualizaciones que convierten información compleja en decisiones rápidas.',
      icon: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>' },
    { title: 'Accesibilidad', text: 'Interfaces legibles y consistentes para todo tipo de usuarios, en web y móvil.',
      icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5"/><path d="M12 10v5l-3 6"/><path d="M12 15l3 6"/></svg>' },
    { title: 'Producto y negocio', text: 'Backlog priorizado, historias de usuario y criterios de aceptación alineados a valor.',
      icon: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>' },
  ],

  contentTitle: 'Áreas en las que me desempeño',
  contentTypes: [
    { title: 'Investigación UX', example: 'Entrevistas con usuarios y stakeholders, journey maps y validación de hipótesis.' },
    { title: 'Arquitectura y flujos', example: 'User flows, mapas de navegación y wireframes para procesos críticos.' },
    { title: 'Diseño UI y prototipos', example: 'Prototipos funcionales en Figma listos para validar antes de desarrollar.' },
    { title: 'Design Systems', example: 'Componentes y lineamientos consistentes para web, móvil y escritorio.' },
    { title: 'Product Ownership', example: 'Requerimientos, backlog y acompañamiento al equipo en sprints Scrum.' },
  ],

  aboutTitle: 'Sobre mí',
  about: [
    'Llevo 4 años diseñando productos digitales web y móviles, y 1.5 años liderando producto en soluciones de seguridad con analítica de IA.',
    'Soy licenciada en Diseño de la Comunicación Gráfica por la UAM Azcapotzalco y Scrum Product Owner Certified Expert (SPOCE). Combino investigación, análisis funcional y diseño de interfaces para equilibrar usuario, negocio y tecnología.',
  ],

  // Sección de testimonios desactivada (la plantilla traía citas de ejemplo).
  testimonialsTitle: '',
  testimonials: [],

  contactTitle: 'Hablemos',
  contactText: 'Cuéntame de tu producto o de tu equipo. Me encantará saber cómo puedo ayudarte.',
  email: 'mon.martinezmendoza@gmail.com',
  whatsapp: { label: 'Escríbeme por WhatsApp', href: 'https://wa.me/525645119636' },
  socialsTitle: '',
  socials: [],
  footer: '© 2026 Montserrat Martínez · Diseño UX/UI',
};

// Orden en que aparecen los proyectos en el carrusel (por título).
// Para reordenar, mueve los títulos en esta lista.
const ORDEN = [
  'SAIMON PSIM Móvil',
  'Tablero de operación Dentalia',
  'Playas sin sargazo',
  'Mujer Segura',
  'Pronosticador de incidentes',
  'Panel de telefonía',
  'Saimon Vision',
  'AireCDMX',
  'Seguimiento de alertas',
  'Sistema de Control PMO',
  'Dashboard de salud',
  'Reservación de salas',
  'Índice AIRE Y SALUD',
  'Soporte Técnico 3.0',
];
const pos = (t) => (ORDEN.indexOf(t) < 0 ? ORDEN.length : ORDEN.indexOf(t));
module.exports.reels.sort((a, b) => pos(a.title) - pos(b.title));
