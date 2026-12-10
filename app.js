import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* =========================================================
   AZ-DISSENY · EDITORIAL STORYTELLING ENGINE (v10)
   Una sola escultura 3D Yin-Yang guía + Obra real + Eclipse líquido A -> Z
   ========================================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Bilingual ES / EN Dictionary ---------- */
const I18N = {
  es: {
    pageTitle: 'AZ-DISSENY · De la Materia al Software',
    'nav.origin': '00 · Origen',
    'nav.surfrack': '01 · Surfrack',
    'nav.roca': '02 · Roca de Foc',
    'nav.bolet': '03 · Bolet Lamp',
    'legal.aviso': 'Aviso legal',
    'legal.privacidad': 'Privacidad',
    'legal.cookies': 'Cookies',
    'nav.naval': '04 · Naval',
    'naval.kicker': '04 / PRODUCCIÓN EN SERIE · +60 BARCOS · BAJO NDA',
    'naval.title': 'Sistemas navales',
    'naval.lead': '<strong>Del CAD al astillero.</strong> Sistemas electromecánicos interiores, consolas y bastidores de electrónica en chapa marina 5083, diseñados y producidos en serie para más de 60 embarcaciones.',
    'naval.spec1K': 'ESCALA',
    'naval.spec1V': '+60 barcos · +600 componentes',
    'naval.spec2K': 'CADENA DE SUMINISTRO',
    'naval.spec2V': 'CNC, corte láser y soldadura TIG · control de calidad en taller',
    'naval.thumb1': 'Puente ↗',
    'naval.thumb2': 'Electrónica ↗',
    'naval.thumb3': 'Baterías ↗',
    'naval.nda': 'Imágenes representativas: las fotografías, planos e identidad del cliente están protegidos por NDA.',
    'nav.software': '05 · Software e IA',
    'nav.cta': 'Iniciar proyecto ↗',
    'hero.metaLeft': 'ESTUDIO DE PRODUCTO FÍSICO Y DIGITAL · BARCELONA',
    'hero.metaRight': 'A · MATERIA / Z · SOFTWARE',
    'hero.title': 'Toda idea nace sin forma.<br /><em>Nosotros la materializamos.</em>',
    'hero.lead': 'Diseño industrial, ingeniería y software propio bajo una misma dirección de arte.',
    'hero.cue': 'EXPLORAR LA OBRA',
    'surfrack.kicker': '01 / DISEÑO INDUSTRIAL · CAD 3D',
    'surfrack.lead': '<strong>Líquido convertido en estructura.</strong> Un soporte vertical escultórico impreso en 3D con base fluida anti-vuelco, pensado para sostener una tabla 5\'10" como una pieza de galería.',
    'surfrack.spec1K': 'GEOMETRÍA',
    'surfrack.spec1V': 'Tres quillas thruster · 2 piezas ensamblables',
    'surfrack.spec2K': 'PROCESO',
    'surfrack.spec2V': 'CAD paramétrico · Impresión 3D Bambu P1S',
    'surfrack.thumb1': 'En uso · 5\'10" ↗',
    'surfrack.thumb2': 'Base líquida ↗',
    'surfrack.reelCaption': 'RENDER 360° REAL · NEGRO MATE',
    'roca.kicker': '02 / LUZ ESCULPIDA · RESERVA ABIERTA · 50 €',
    'roca.lead': 'Cinco pétalos orgánicos impresos en 3D en PLA que envuelven una esfera de luz cálida y proyectan sombras vivas sobre la arquitectura.',
    'roca.spec1K': 'FABRICACIÓN',
    'roca.spec1V': 'Impresa en 3D en PLA tono hueso mate',
    'roca.spec2K': 'DISPONIBILIDAD',
    'roca.spec2V': 'Reservas abiertas sin pago previo · 50 €',
    'roca.cta': 'Ver a pantalla completa ↗',
    'bolet.kicker': '03 / MATERIA VIVA · I+D BIOMATERIALES · PAÍSES BAJOS',
    'bolet.lead': 'Lámpara circular 100% biodegradable cultivada en micelio orgánico dentro de moldes 3D a medida. Se enciende y regula pasando la mano, sin tocar el material.',
    'bolet.spec1K': 'INTERACCIÓN',
    'bolet.spec1V': 'Sensor de proximidad sin contacto integrado',
    'bolet.spec2K': 'INGENIERÍA',
    'bolet.spec2V': 'Moldes 3D de densidad variable · encastres snap-fit',
    'bolet.cta': 'Ver fotografía real ↗',
    'eclipse.kicker': 'EL GIRO · A → Z',
    'eclipse.title': 'La misma disciplina.<br /><em>En software e IA.</em>',
    'eclipse.lead': 'Cuando el objeto físico existe, diseñamos las herramientas digitales que protegen tu atención y ordenan el trabajo real.',
    'prometeos.badge1': 'CÓMO CREO TODO ESTO',
    'prometeos.badge2': 'SISTEMA MULTI-AGENTE',
    'prometeos.title': 'Creado con <em>prometeOS</em>',
    'prometeos.lead': 'Un fundador. Un equipo entero de IA especializada. <strong>prometeOS</strong> es nuestro sistema operativo multi-agente con especialistas dedicados a diseño industrial, software, QA y marketing — creado para materializar cualquier idea, automatizar trabajo real y aprender de cada decisión tuya.',
    'prometeos.cta1': 'Descubrir prometeOS ↗',
    'prometeos.cta2': 'Explorar las apps ↓',
    'prometeos.l1Tag': '01 · CEREBRO',
    'prometeos.l1Title': 'Oficio reutilizable',
    'prometeos.l1Desc': 'Agentes especialistas (CAD, software, diseño, QA, marketing) y leyes de ingeniería reutilizables en cualquier proyecto.',
    'prometeos.l2Tag': '02 · EMPRESA',
    'prometeos.l2Title': 'Memoria de marca',
    'prometeos.l2Desc': 'Tu identidad, estándares visuales, hechos globales y preferencias propias — siempre separados de las reglas genéricas.',
    'prometeos.l3Tag': '03 · PROYECTOS',
    'prometeos.l3Title': 'Estado vivo aislado',
    'prometeos.l3Desc': 'Cada producto mantiene su propio estado vivo, código fuente y entregables para que nada se mezcle ni se pierda.',
    'prometeos.l4Tag': '04 · APRENDIZAJE',
    'prometeos.l4Title': 'Aprende de ti',
    'prometeos.l4Desc': 'Cada corrección se propone y aprueba por capa (Global → Sala → Agente → Proyecto), evolucionando contigo bajo control.',
    'medixi.kicker': '01 · YA EN APP STORE · BARCELONA',
    'medixi.lead': 'Encuentra a tu gente en el mundo real. Mapa en vivo de cafeterías seleccionadas por gremio en Barcelona — Creators, Strategy, Design, Tech and AI — con check-in, muro social y chat directo.',
    'medixi.p1': 'Disponible en iOS',
    'medixi.p2': 'Mapa en vivo',
    'medixi.p3': '4 Gremios',
    'medixi.p4': 'Conexiones reales',
    'medixi.cta': 'Descargar en App Store ↗',
    'menir.kicker': '02 · ENFOQUE · BLOQUEADOR DE APPS',
    'menir.lead': 'Frena el scroll automático al instante. Tres micro-retos mentales antes de abrir tus apps más adictivas, 100% privado.',
    'menir.p1': 'Pausa consciente',
    'menir.p2': 'Retos a medida',
    'menir.p3': '100% Privada',
    'menir.cta': 'Descargar en App Store ↗',
    'matinium.kicker': '03 · RITUAL DIARIO · BIENESTAR',
    'matinium.lead': 'Empieza el día con claridad y ciérralo en silencio. Diseño circadiano y recorrido guiado de 12 semanas sin rachas ni ruido.',
    'matinium.p1': 'Ritmo circadiano',
    'matinium.p2': '12 semanas',
    'matinium.p3': 'Offline privado',
    'producty.kicker': '04 · ENFOQUE PROFUNDO · EJECUCIÓN',
    'producty.lead': 'Convierte grandes objetivos en 6 fases ejecutables, entra en modo búnker sin distracciones y mide cada minuto real.',
    'producty.p1': 'Plan en 6 fases',
    'producty.p2': 'Modo búnker',
    'producty.p3': 'Telemetría real',
    'outro.title': 'Traes la idea.<br /><em>La hacemos realidad.</em>',
    'outro.back': 'Volver al origen ↑',
  },
  en: {
    pageTitle: 'AZ-DISSENY · From Matter to Software',
    'nav.origin': '00 · Origin',
    'nav.surfrack': '01 · Surfrack',
    'nav.roca': '02 · Roca de Foc',
    'nav.bolet': '03 · Bolet Lamp',
    'legal.aviso': 'Legal notice',
    'legal.privacidad': 'Privacy',
    'legal.cookies': 'Cookies',
    'nav.naval': '04 · Naval',
    'naval.kicker': '04 / SERIES PRODUCTION · 60+ VESSELS · UNDER NDA',
    'naval.title': 'Naval systems',
    'naval.lead': '<strong>From CAD to shipyard.</strong> Interior electromechanical systems, consoles and electronics racks in marine 5083 sheet metal, engineered and produced in series for 60+ vessels.',
    'naval.spec1K': 'SCALE',
    'naval.spec1V': '60+ vessels · 600+ components',
    'naval.spec2K': 'SUPPLY CHAIN',
    'naval.spec2V': 'CNC, laser cutting and TIG welding · shop-floor quality control',
    'naval.thumb1': 'Bridge ↗',
    'naval.thumb2': 'Electronics ↗',
    'naval.thumb3': 'Batteries ↗',
    'naval.nda': 'Representative visuals: original photographs, drawings and client identity are protected under NDA.',
    'nav.software': '05 · Software and AI',
    'nav.cta': 'Start a project ↗',
    'hero.metaLeft': 'PHYSICAL AND DIGITAL PRODUCT STUDIO · BARCELONA',
    'hero.metaRight': 'A · MATTER / Z · SOFTWARE',
    'hero.title': 'Every idea starts formless.<br /><em>We shape it into reality.</em>',
    'hero.lead': 'Industrial design, product engineering and in-house software under one clear art direction.',
    'hero.cue': 'EXPLORE THE WORK',
    'surfrack.kicker': '01 / INDUSTRIAL DESIGN · 3D CAD',
    'surfrack.lead': '<strong>Liquid turned into structure.</strong> A sculptural 3D-printed vertical surfboard stand with a fluid anti-tip base, crafted to hold a 5\'10" board like a gallery piece.',
    'surfrack.spec1K': 'ARCHITECTURE',
    'surfrack.spec1V': 'Thruster triple-fin · 2 interlocking halves',
    'surfrack.spec2K': 'PROCESS',
    'surfrack.spec2V': 'Parametric CAD · Bambu P1S 3D printing',
    'surfrack.thumb1': 'In use · 5\'10" ↗',
    'surfrack.thumb2': 'Fluid base ↗',
    'surfrack.reelCaption': 'REAL 360° RENDER · MATTE BLACK',
    'roca.kicker': '02 / SCULPTED LIGHT · OPEN FOR RESERVATIONS · €50',
    'roca.lead': 'Five organic 3D-printed PLA petals cradling a warm light globe and casting living shadows across the room.',
    'roca.spec1K': 'BUILD',
    'roca.spec1V': '3D printed in matte bone-white PLA',
    'roca.spec2K': 'AVAILABILITY',
    'roca.spec2V': 'Reservations open with no upfront payment · €50',
    'roca.cta': 'View full screen ↗',
    'bolet.kicker': '03 / LIVING MATTER · BIOMATERIAL RESEARCH · NETHERLANDS',
    'bolet.lead': '100% biodegradable circular lamp grown in organic mycelium inside custom 3D-printed molds. Controlled effortlessly by hovering your hand, without touching the material.',
    'bolet.spec1K': 'INTERACTION',
    'bolet.spec1V': 'Integrated contactless proximity sensor',
    'bolet.spec2K': 'ENGINEERING',
    'bolet.spec2V': 'Variable-density 3D molds · snap-fit joints',
    'bolet.cta': 'View real photograph ↗',
    'eclipse.kicker': 'THE SHIFT · A → Z',
    'eclipse.title': 'The same discipline.<br /><em>In software and AI.</em>',
    'eclipse.lead': 'Once the physical object exists, we build the digital tools that protect your attention and organize real work.',
    'prometeos.badge1': 'HOW I CREATE ALL OF THIS',
    'prometeos.badge2': 'MULTI-AGENTIC OS',
    'prometeos.title': 'Built with <em>prometeOS</em>',
    'prometeos.lead': 'One founder. An entire specialized AI team. <strong>prometeOS</strong> is our multi-agentic operating system with dedicated agents for industrial design, software, QA and marketing — built to create anything you imagine, automate real work, and learn from every decision you make.',
    'prometeos.cta1': 'Discover prometeOS ↗',
    'prometeos.cta2': 'Explore the apps ↓',
    'prometeos.l1Tag': '01 · BRAIN',
    'prometeos.l1Title': 'Reusable Craft',
    'prometeos.l1Desc': 'Specialized agents (CAD, software, design, QA, marketing) and engineering laws reusable across any venture.',
    'prometeos.l2Tag': '02 · COMPANY',
    'prometeos.l2Title': 'Brand Memory',
    'prometeos.l2Desc': 'Your identity, visual standards, global facts and personal preferences — kept cleanly separated from generic rules.',
    'prometeos.l3Tag': '03 · PROJECTS',
    'prometeos.l3Title': 'Live Isolation',
    'prometeos.l3Desc': 'Every product keeps its own living state, source code and deliverables so nothing gets mixed or lost.',
    'prometeos.l4Tag': '04 · LEARNING',
    'prometeos.l4Title': 'Learns From You',
    'prometeos.l4Desc': 'Every correction is proposed and approved by scope (Global → Room → Agent → Project), evolving safely with you.',
    'medixi.kicker': '01 · LIVE ON APP STORE · BARCELONA',
    'medixi.lead': 'Find your people in the real world. A live map of curated guild cafés across Barcelona — Creators, Strategy, Design, Tech and AI — with check-ins, social wall and direct chat.',
    'medixi.p1': 'Available on iOS',
    'medixi.p2': 'Live Map',
    'medixi.p3': '4 Guilds',
    'medixi.p4': 'Real Connections',
    'medixi.cta': 'Download on App Store ↗',
    'menir.kicker': '02 · FOCUS · APP BLOCKER',
    'menir.lead': 'Break mindless scrolling in seconds. Solve three quick mental math challenges before opening distracting apps — 100% private.',
    'menir.p1': 'Mental pause',
    'menir.p2': 'Custom challenges',
    'menir.p3': '100% Private',
    'menir.cta': 'Download on App Store ↗',
    'matinium.kicker': '03 · DAILY RITUAL · WELLNESS',
    'matinium.lead': 'Start your morning with clarity and close your night in silence. Circadian design and a 12-week guided practice free of streaks and noise.',
    'matinium.p1': 'Circadian flow',
    'matinium.p2': '12-week journey',
    'matinium.p3': 'Private offline',
    'producty.kicker': '04 · DEEP FOCUS · EXECUTION',
    'producty.lead': 'Turn big goals into a 6-phase executable roadmap, lock into distraction-free bunker mode and track every real minute.',
    'producty.p1': '6-phase roadmap',
    'producty.p2': 'Bunker mode',
    'producty.p3': 'Real telemetry',
    'outro.title': 'You bring the idea.<br /><em>We make it real.</em>',
    'outro.back': 'Back to origin ↑',
  },
};

const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang =
  urlLang === 'en' || urlLang === 'es'
    ? urlLang
    : localStorage.getItem('az_proto_lang') === 'en'
      ? 'en'
      : 'es';

const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  localStorage.setItem('az_proto_lang', currentLang);
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  langButtons.forEach((b) => {
    b.classList.toggle('is-active', b.getAttribute('data-lang') === currentLang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});
applyLanguage(currentLang);

const canvas = document.getElementById('stage-canvas');
const introVeil = document.getElementById('intro-veil');
const railFill = document.getElementById('rail-fill');
const railCode = document.getElementById('rail-code');
const navButtons = Array.from(document.querySelectorAll('.nav-link'));
const floatCards = Array.from(document.querySelectorAll('.float-card'));
const parallaxPrints = Array.from(document.querySelectorAll('[data-parallax-media]'));
const surfrackVideo = document.getElementById('surfrack-video');

if (surfrackVideo) {
  surfrackVideo.playbackRate = 0.45;
  surfrackVideo.addEventListener('loadedmetadata', () => {
    surfrackVideo.playbackRate = 0.45;
  });
}

const sections = {
  hero: document.getElementById('act-hero'),
  surfrack: document.getElementById('act-surfrack'),
  roca: document.getElementById('act-roca'),
  bolet: document.getElementById('act-bolet'),
  naval: document.getElementById('act-naval'),
  eclipse: document.getElementById('act-eclipse'),
  software: document.getElementById('act-software'),
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ---------- Native Smooth Section Navigation ---------- */
document.querySelectorAll('[data-scroll-to]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const sel = btn.getAttribute('data-scroll-to');
    const el = document.querySelector(sel);
    if (!el) return;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (sel === '#act-hero') {
      window.scrollTo({ top: 0, behavior });
    } else if (sel === '#act-software' || sel === '#app-medixi') {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top, behavior });
    } else {
      el.scrollIntoView({ behavior, block: 'center' });
    }
  });
});

/* ---------- Lightbox Modal ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption || '';
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    const cap =
      el.getAttribute(`data-caption-${currentLang}`) ||
      el.getAttribute('data-caption') ||
      '';
    openLightbox(el.getAttribute('data-lightbox'), cap);
  });
});
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});


/* ---------- Legal modal (Aviso legal, Privacidad, Cookies) ---------- */
const LEGAL = {
  aviso: `<h3>Titularidad del sitio web</h3>
    <p><strong>A-Z DISSENY, SL</strong> · NIF: <strong>B60369329</strong><br>
    Domicilio fiscal: Mas Beulovi s/n, 08589 Sobremunt (Barcelona), España.<br>
    Correo electrónico de contacto: <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a></p>
    <h3>Propiedad intelectual</h3>
    <p>Todos los diseños, renders, modelos 3D, fotografías, código y textos mostrados en este sitio son titularidad de A-Z DISSENY, SL o se muestran con fines estrictamente demostrativos de proyectos realizados.</p>`,
  privacidad: `<h3>Protección de datos personales</h3>
    <p><strong>Responsable:</strong> A-Z DISSENY, SL (NIF B60369329).<br>
    <strong>Finalidad:</strong> Gestionar solicitudes de contacto, presupuestos y comunicaciones profesionales recibidas por correo electrónico.<br>
    <strong>Legitimación:</strong> Consentimiento expreso del interesado (Art. 6.1.a RGPD) y medidas precontractuales (Art. 6.1.b RGPD).<br>
    <strong>Encargados técnicos:</strong> Proveedor de alojamiento web (GitHub Pages) y de red (Cloudflare). Este sitio carga tipografías de Google Fonts y librerías de jsDelivr, que reciben la dirección IP del visitante para servir esos archivos.<br>
    <strong>Derechos:</strong> Puede ejercer sus derechos de acceso, rectificación, supresión y oposición escribiendo a <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a>.</p>`,
  cookies: `<h3>Política de cookies</h3>
    <p>Este sitio web no utiliza cookies publicitarias ni rastreadores. Solo guarda en el navegador la preferencia de idioma (ES/EN) mediante almacenamiento local técnico. Las tipografías (Google Fonts) y librerías (jsDelivr) se descargan de servicios externos, que pueden registrar la dirección IP de la petición.</p>`,
};
const legalModal = document.getElementById('legal-modal');
const legalBody = document.getElementById('legal-body');
function closeLegal() {
  legalModal.classList.remove('is-open');
  legalModal.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('[data-open-legal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    legalBody.innerHTML = LEGAL[btn.getAttribute('data-open-legal')] || '';
    legalModal.classList.add('is-open');
    legalModal.setAttribute('aria-hidden', 'false');
  });
});
document.getElementById('legal-close').addEventListener('click', closeLegal);
legalModal.addEventListener('click', (e) => { if (e.target === legalModal) closeLegal(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLegal(); });

/* ---------- Pointer Smoothing & Gentle 3D Card Tilt ---------- */
const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
window.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

if (!prefersReducedMotion) {
  floatCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.dataset.tiltX = (-py * 3.2).toFixed(2);
      card.dataset.tiltY = (px * 3.8).toFixed(2);
    });
    card.addEventListener('pointerleave', () => {
      card.dataset.tiltX = '0';
      card.dataset.tiltY = '0';
    });
  });
}

/* =========================================================
   THREE.JS STAGE
   ========================================================= */
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#f4f3ef');

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.08, 7.6);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const orbGroup = new THREE.Group();
scene.add(orbGroup);

/* Soft Hero Ground Shadow */
function createContactShadow() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  g.addColorStop(0, 'rgba(10, 11, 14, 0.28)');
  g.addColorStop(0.52, 'rgba(10, 11, 14, 0.10)');
  g.addColorStop(1, 'rgba(10, 11, 14, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.25), mat);
  mesh.position.set(0, -1.72, -0.8);
  return mesh;
}
const contactShadow = createContactShadow();
scene.add(contactShadow);

/* =========================================================
   SCULPTURAL 3D YIN-YANG LIQUID ORB (GLSL)
   ========================================================= */
function createYinYangOrb() {
  const geo = new THREE.IcosahedronGeometry(1.18, 64);
  const uniforms = {
    uTime: { value: 0 },
    uGravity: { value: 0 },
    uDarkExpand: { value: 0 },
    uOpacity: { value: 1 },
  };

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform float uGravity;

    varying vec3 vNormalW;
    varying vec3 vPosL;
    varying vec3 vViewPos;
    varying float vDisp;

    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }

    vec3 deform(vec3 p) {
      float gMag = abs(uGravity);
      float gDir = sign(uGravity);

      // Rich, sculptural, calm living liquid waves
      float flow = 0.14 + gMag * 0.09;
      float n1 = snoise(p * 0.84 + vec3(0.0, uTime * flow, uTime * 0.07));
      float n2 = snoise(p * 1.55 - vec3(uTime * 0.08, uTime * 0.13, 0.0)) * 0.25;
      float amp = 0.072 + gMag * 0.05;
      vec3 outP = p + normalize(p) * (n1 + n2) * amp;

      // Subtle viscous elongation during scroll
      float ny = clamp(p.y / 1.18, -1.0, 1.0);
      outP.y *= 1.0 + gMag * 0.20;
      float pinch = max(0.80, 1.0 - gDir * ny * gMag * 0.12 - gMag * 0.05);
      outP.x *= pinch;
      outP.z *= pinch;

      return outP;
    }

    void main() {
      vec3 pos = deform(position);
      vPosL = normalize(position);
      vDisp = length(pos) - length(position);

      float eps = 0.02;
      vec3 tangent = normalize(abs(normal.y) < 0.99 ? cross(normal, vec3(0.0, 1.0, 0.0)) : cross(normal, vec3(1.0, 0.0, 0.0)));
      vec3 bitangent = normalize(cross(normal, tangent));
      vec3 pT = deform(position + tangent * eps);
      vec3 pB = deform(position + bitangent * eps);
      vec3 newNormal = normalize(cross(pT - pos, pB - pos));

      vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
      vViewPos = -mvPos.xyz;
      vNormalW = normalize(normalMatrix * newNormal);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform float uGravity;
    uniform float uDarkExpand;
    uniform float uOpacity;

    varying vec3 vNormalW;
    varying vec3 vPosL;
    varying vec3 vViewPos;
    varying float vDisp;

    void main() {
      vec3 N = normalize(vNormalW);
      vec3 V = normalize(vViewPos);

      float angle = uTime * 0.09;
      float ca = cos(angle);
      float sa = sin(angle);
      vec3 p = vPosL;
      float twist = p.y * (0.20 + abs(uGravity) * 0.18) + sin(uTime * 0.24 + p.z * 1.4) * 0.06;
      float ct = cos(twist);
      float st = sin(twist);
      vec2 q = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      q = vec2(q.x * ct - q.y * st, q.x * st + q.y * ct);

      float sCurve = sin(clamp(q.y, -1.0, 1.0) * 3.14159265) * 0.44;
      float wave = sin(q.y * 3.0 + uTime * 0.4) * 0.02 + vDisp * 0.24;
      float side = q.x - (sCurve + wave);

      float dTop = length(q - vec2(0.0, 0.48));
      float dBot = length(q - vec2(0.0, -0.48));

      float whiteMask = smoothstep(-0.045, 0.045, side);
      whiteMask = max(whiteMask, 1.0 - smoothstep(0.42, 0.48, dTop));
      whiteMask = min(whiteMask, smoothstep(0.42, 0.48, dBot));

      float dotTop = 1.0 - smoothstep(0.11, 0.155, dTop);
      float dotBot = 1.0 - smoothstep(0.11, 0.155, dBot);
      whiteMask = mix(whiteMask, 0.0, dotTop);
      whiteMask = mix(whiteMask, 1.0, dotBot);

      // During the A -> Z climax, obsidian black consumes the white half
      whiteMask *= (1.0 - smoothstep(0.0, 0.72, uDarkExpand));

      vec3 L1 = normalize(vec3(0.62, 0.80, 0.72));
      vec3 L2 = normalize(vec3(-0.75, 0.35, -0.45));
      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);

      float diff1 = max(dot(N, L1), 0.0);
      float diff2 = max(dot(N, L2), 0.0);
      float spec1 = pow(max(dot(N, H1), 0.0), 78.0);
      float spec2 = pow(max(dot(N, H2), 0.0), 30.0);
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

      vec3 whiteCol = vec3(0.955, 0.95, 0.93) * (0.58 + 0.48 * diff1 + 0.16 * diff2);
      whiteCol += vec3(1.0) * spec1 * 0.75;
      whiteCol = mix(whiteCol, vec3(0.84, 0.85, 0.88), fresnel * 0.35);

      vec3 blackCol = vec3(0.030, 0.034, 0.045) * (0.52 + 0.88 * diff1 + 0.35 * diff2);
      blackCol += vec3(0.95, 0.97, 1.0) * spec1 * 1.18;
      blackCol += vec3(0.55, 0.62, 0.75) * spec2 * 0.35;
      blackCol += vec3(0.42, 0.45, 0.52) * fresnel * 0.68;

      float seam = 4.0 * whiteMask * (1.0 - whiteMask);
      vec3 color = mix(blackCol, whiteCol, whiteMask);
      color += vec3(0.58, 0.61, 0.68) * seam * (0.16 + fresnel * 0.42);

      gl_FragColor = vec4(color, uOpacity);
    }
  `;

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: true,
  });

  return { mesh: new THREE.Mesh(geo, mat), uniforms };
}

const yinYang = createYinYangOrb();
orbGroup.add(yinYang.mesh);

/* =========================================================
   FULLSCREEN LIQUID INK ECLIPSE (A -> Z CLIMAX)
   ========================================================= */
function createLiquidEclipsePlane() {
  const uniforms = {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uAspect: { value: window.innerWidth / window.innerHeight },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uTime;
      uniform float uAspect;
      varying vec2 vUv;

      void main() {
        if (uProgress <= 0.001) discard;
        vec2 p = (vUv - 0.5);
        p.x *= uAspect;

        float angle = atan(p.y, p.x);
        float dist = length(p);

        float wave =
          sin(angle * 4.0 + uTime * 0.85) * 0.052 +
          sin(angle * 7.0 - uTime * 1.15 + dist * 4.0) * 0.028 +
          cos(p.x * 5.0 - p.y * 4.5 + uTime * 0.6) * 0.022;

        float maxR = length(vec2(0.55 * uAspect, 0.55)) + 0.25;
        float radius = mix(-0.08, maxR, uProgress) + wave * sin(uProgress * 3.14159);

        float mask = 1.0 - smoothstep(radius - 0.035, radius + 0.035, dist);
        float rim = smoothstep(radius - 0.06, radius - 0.01, dist) * mask * (1.0 - uProgress);

        vec3 ink = vec3(0.0196, 0.0235, 0.0353) + vec3(0.20, 0.22, 0.28) * rim;
        gl_FragColor = vec4(ink, mask);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 50;
  return { mesh, uniforms };
}

const eclipseOverlay = createLiquidEclipsePlane();
scene.add(eclipseOverlay.mesh);

/* =========================================================
   ZERO-G PARTICLES IN DARK DIGITAL SPACE
   ========================================================= */
function createZeroGParticles() {
  const count = 80;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = -1.5 - Math.random() * 5.5;
    sizes[i] = 10 + Math.random() * 22;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

  const uniforms = { uOpacity: { value: 0 }, uTime: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute float aSize;
      uniform float uTime;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.35 + position.x * 0.9) * 0.24;
        p.x += cos(uTime * 0.28 + position.y * 0.8) * 0.16;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * (1.0 / -mv.z);
        vAlpha = smoothstep(-7.5, -1.5, p.z);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.12, d);
        gl_FragColor = vec4(vec3(0.88, 0.90, 0.96), core * vAlpha * uOpacity * 0.30);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.renderOrder = 60;
  return { points, uniforms };
}

const zeroGParticles = createZeroGParticles();
scene.add(zeroGParticles.points);

/* =========================================================
   SCROLL CHOREOGRAPHY
   ========================================================= */
let visualScrollY = window.scrollY;
let lastVisualScrollY = window.scrollY;
let scrollVelSmooth = 0;
let gravityPull = 0;

function getLiveMarks() {
  const vh = window.innerHeight;
  const sy = window.scrollY;
  const centerOf = (el) => {
    const r = el.getBoundingClientRect();
    return r.top + sy + r.height * 0.5 - vh * 0.5;
  };
  const eclipseRect = sections.eclipse.getBoundingClientRect();
  const eclipseTop = eclipseRect.top + sy;
  return {
    hero: 0,
    surfrack: Math.max(1, centerOf(sections.surfrack)),
    roca: Math.max(2, centerOf(sections.roca)),
    bolet: Math.max(3, centerOf(sections.bolet)),
    naval: Math.max(4, centerOf(sections.naval)),
    eclipseCenter: eclipseTop + eclipseRect.height * 0.5 - vh * 0.5,
    eclipseStart: eclipseTop - vh * 0.35,
    eclipseEnd: eclipseTop + eclipseRect.height * 0.52,
    maxScroll: Math.max(1, document.documentElement.scrollHeight - vh),
  };
}

function computeStageCoord(y, m) {
  if (y <= m.surfrack) return clamp(y / Math.max(1, m.surfrack), 0, 1);
  if (y <= m.roca) return 1 + clamp((y - m.surfrack) / Math.max(1, m.roca - m.surfrack), 0, 1);
  if (y <= m.bolet) return 2 + clamp((y - m.roca) / Math.max(1, m.bolet - m.roca), 0, 1);
  if (y <= m.naval) return 3 + clamp((y - m.bolet) / Math.max(1, m.naval - m.bolet), 0, 1);
  if (y <= m.eclipseCenter) return 4 + clamp((y - m.naval) / Math.max(1, m.eclipseCenter - m.naval), 0, 1);
  return 5;
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.position.z = w < 1024 ? 8.8 : 7.6;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  eclipseOverlay.uniforms.uAspect.value = w / h;
}
window.addEventListener('resize', onResize);

/* Smooth waypoint interpolation for the guiding 3D Yin-Yang orb across chapters */
function sampleOrbPose(stage, isMobile) {
  // 0: Hero giant center
  // 1: Surfrack (open center-left gutter)
  // 2: Roca de Foc (open center-right gutter)
  // 3: Bolet Lamp (open center-left gutter)
  // 4: Naval (open center-right gutter)
  // 5: El Giro A -> Z (dead center & swells to trigger full-screen dark ink eclipse)
  const desk = [
    [0.0, 0.05, 1.06],
    [-0.58, 1.48, 0.19],
    [0.47, 1.48, 0.19],
    [-0.65, 1.48, 0.19],
    [0.47, 1.48, 0.19],
    [0.0, 0.0, 1.35],
  ];
  const mob = [
    [0.0, 0.45, 0.92],
    [1.25, 2.05, 0.18],
    [-1.25, 2.05, 0.18],
    [1.25, 2.05, 0.18],
    [-1.25, 2.05, 0.18],
    [0.0, 0.0, 1.15],
  ];
  const pts = isMobile ? mob : desk;
  const s = clamp(stage, 0, 5);
  const i = Math.min(4, Math.floor(s));
  const f = smoothstep(0, 1, s - i);
  return {
    x: lerp(pts[i][0], pts[i + 1][0], f),
    y: lerp(pts[i][1], pts[i + 1][1], f),
    scale: lerp(pts[i][2], pts[i + 1][2], f),
  };
}

/* =========================================================
   ANIMATION LOOP
   ========================================================= */
const clock = new THREE.Clock();
let firstFrame = true;

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  const rawScrollY = window.scrollY;
  visualScrollY = prefersReducedMotion
    ? rawScrollY
    : lerp(visualScrollY, rawScrollY, 1 - Math.exp(-3.2 * dt));
  const scrollY = visualScrollY;

  const m = getLiveMarks();
  const rawVel = (visualScrollY - lastVisualScrollY) / Math.max(dt, 0.008);
  lastVisualScrollY = visualScrollY;

  // Overdamped viscous gravity
  const targetGravity = prefersReducedMotion ? 0 : clamp(rawVel / 2500, -0.9, 0.9);
  scrollVelSmooth = lerp(scrollVelSmooth, targetGravity, 1 - Math.exp(-3.2 * dt));
  gravityPull = lerp(gravityPull, scrollVelSmooth, 1 - Math.exp(-2.8 * dt));

  pointer.sx = lerp(pointer.sx, pointer.x, 1 - Math.exp(-2.0 * dt));
  pointer.sy = lerp(pointer.sy, pointer.y, 1 - Math.exp(-2.0 * dt));

  const stage = computeStageCoord(scrollY, m);
  const navStage = computeStageCoord(rawScrollY, m);
  const eclipseT = smoothstep(m.eclipseStart, m.eclipseEnd, scrollY);
  const navEclipseT = smoothstep(m.eclipseStart, m.eclipseEnd, rawScrollY);

  // Instant crisp theme polarity
  const isDark = navEclipseT > 0.48;
  if (isDark && !document.body.classList.contains('theme-dark')) {
    document.body.classList.add('theme-dark');
    document.body.classList.remove('theme-light');
  } else if (!isDark && !document.body.classList.contains('theme-light')) {
    document.body.classList.add('theme-light');
    document.body.classList.remove('theme-dark');
  }

  // Rail & Nav active state
  const globalPct = clamp(rawScrollY / m.maxScroll, 0, 1);
  railFill.style.height = `${(globalPct * 100).toFixed(1)}%`;
  const activeAct = navEclipseT > 0.5 ? 5 : Math.round(clamp(navStage, 0, 4));
  railCode.textContent = `0${activeAct} / 05`;
  navButtons.forEach((b) => {
    const match = Number(b.dataset.act) === activeAct;
    if (match) b.classList.add('is-active');
    else b.classList.remove('is-active');
  });

  // Update Guiding 3D Yin-Yang Liquid Orb
  const isMobile = window.innerWidth < 1024;
  const pose = sampleOrbPose(stage, isMobile);
  const idleBob = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.6) * 0.04;
  const showOrb = eclipseT < 0.88;

  orbGroup.visible = showOrb;
  if (showOrb) {
    orbGroup.position.set(
      pose.x + pointer.sx * 0.08,
      pose.y + idleBob - gravityPull * 0.16,
      0
    );
    orbGroup.rotation.x = pointer.sy * 0.08 + gravityPull * 0.05;
    orbGroup.rotation.y = pointer.sx * 0.12 + Math.sin(elapsed * 0.2) * 0.22;

    yinYang.mesh.scale.setScalar(pose.scale * (1.0 + eclipseT * 0.45));
    yinYang.uniforms.uTime.value = elapsed;
    yinYang.uniforms.uGravity.value = gravityPull;
    yinYang.uniforms.uDarkExpand.value = smoothstep(0.0, 0.55, eclipseT);
    yinYang.uniforms.uOpacity.value = 1.0 - smoothstep(0.62, 0.88, eclipseT);
  }

  // Hero contact shadow fades out gracefully as orb lifts into companion mode
  const heroShadow = (1.0 - smoothstep(0.05, 0.55, stage)) * (1.0 - eclipseT);
  contactShadow.visible = heroShadow > 0.01;
  contactShadow.material.opacity = 0.68 * heroShadow;

  // Fullscreen Liquid Ink Eclipse (A -> Z)
  eclipseOverlay.uniforms.uProgress.value = eclipseT;
  eclipseOverlay.uniforms.uTime.value = elapsed * 0.35;

  // Zero-G Particles in Dark Digital World
  zeroGParticles.uniforms.uOpacity.value = smoothstep(0.55, 0.95, eclipseT);
  zeroGParticles.uniforms.uTime.value = elapsed * 0.32;
  zeroGParticles.points.rotation.y = pointer.sx * 0.03;
  zeroGParticles.points.rotation.x = pointer.sy * 0.02;

  // Subtle depth parallax on large editorial photographs
  if (!prefersReducedMotion) {
    const vh = window.innerHeight;
    parallaxPrints.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const offset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const factor = parseFloat(el.dataset.parallaxMedia || '0.06');
      el.style.transform = `translate3d(0, ${(offset * factor * 90).toFixed(1)}px, 0)`;
    });

    if (eclipseT > 0.3) {
      floatCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const offset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const factor = parseFloat(card.dataset.parallax || '0.07');
        const py = offset * factor * 36;
        const tx = parseFloat(card.dataset.tiltX || '0');
        const ty = parseFloat(card.dataset.tiltY || '0');
        card.style.transform = `translate3d(0, ${py.toFixed(1)}px, 0) rotateX(${tx}deg) rotateY(${ty}deg)`;
      });
    }
  }

  renderer.render(scene, camera);

  if (firstFrame) {
    firstFrame = false;
    requestAnimationFrame(() => introVeil.classList.add('is-hidden'));
  }
}

requestAnimationFrame(animate);
