/* =========================================================
   AZ-DISSENY · EDITORIAL STORYTELLING ENGINE (v11)
   Una sola escultura 3D Yin-Yang guía + Obra real + Eclipse líquido A -> Z
   Carga diferida de Three.js + fallback sin WebGL + shader nítido fwidth()
   ========================================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Reserve Products Config ---------- */
const COLUMNA_CONFIG = {
  // Endpoint oficial de Web3Forms
  formEndpoint: 'https://api.web3forms.com/submit',
  web3formsKey: '1bc0e67d-793a-4735-b4d4-1b2bd1dc4a83',
  formTimeoutMs: 10000,
  // Pega aquí el enlace público de MakerWorld cuando esté publicado (si está vacío se muestra "próximamente")
  makerworldUrl: '',
};

const RESERVE_PRODUCTS = {
  columna: {
    eyebrow: 'AZ-DISSENY · 8 €',
    titleKey: 'reserve.titleColumna',
    ctaKey: 'columna.ctaReserve',
    subject: 'Solicitud Lapicero Columna — azdisseny.com',
    product: 'Lapicero Columna (8 €)',
  },
  'sf-lampara': {
    eyebrow: 'AZ-DISSENY · 250 €',
    titleKey: 'reserve.titleSfLampara',
    ctaKey: 'sfLampara.ctaReserve',
    subject: 'Solicitud Lámpara Sagrada Família — azdisseny.com',
    product: 'Lámpara Sagrada Família (250 €)',
  },
  'sf-mini': {
    eyebrow: 'AZ-DISSENY · 20 €',
    titleKey: 'reserve.titleSfMini',
    ctaKey: 'sfMini.ctaReserve',
    subject: 'Solicitud Mini Sagrada Família — azdisseny.com',
    product: 'Mini Sagrada Família (20 €)',
  },
  'sf-maqueta': {
    eyebrow: 'AZ-DISSENY · 100 €',
    titleKey: 'reserve.titleSfMaqueta',
    ctaKey: 'sfMaqueta.ctaReserve',
    subject: 'Solicitud Maqueta Sagrada Família — azdisseny.com',
    product: 'Maqueta Sagrada Família (100 €)',
  },
  roca: {
    eyebrow: 'AZ-DISSENY · 50 €',
    titleKey: 'reserve.titleRoca',
    ctaKey: 'roca.ctaReserve',
    subject: 'Solicitud Roca de Foc — azdisseny.com',
    product: 'Roca de Foc (50 €)',
  },
};
let activeReserveProduct = 'columna';
let lightboxReserveProduct = 'columna';

/* ---------- Collection Reel (Serie Sagrada Família) ----------
   Para añadir un nuevo objeto en el futuro (p. ej. Firestone, La Pedrera),
   añade una nueva entrada a este array con:
   - id: identificador único
   - index: numeración visual ('05', '06', ...)
   - image: ruta relativa a la imagen optimizada (.webp)
   - alt / title / subtitle / tag / caption: textos en { es, en }
   - targetAct (opcional): selector CSS de su capítulo propio (si existe).
     Si se omite, al hacer clic se abre en el visor lightbox.
   - available (opcional): true para destacar la etiqueta de disponibilidad.
   - objectPosition (opcional): encuadre CSS si la pieza necesita ajuste vertical.
   ------------------------------------------------------------- */
const COLLECTION_REEL = [
  {
    id: 'sf-lampara',
    index: '01',
    image: 'assets/images/sf-lampara.webp',
    alt: {
      es: 'Render de lámpara inspirada en la Sagrada Família',
      en: 'Render of a lamp inspired by Sagrada Família',
    },
    title: {
      es: 'Lámpara',
      en: 'Lamp',
    },
    subtitle: {
      es: 'Luz interior cálida · Bajo pedido',
      en: 'Warm interior light · Made to order',
    },
    tag: {
      es: 'BAJO PEDIDO · 250 €',
      en: 'MADE TO ORDER · €250',
    },
    caption: {
      es: 'Lámpara · Diseño propio inspirado en la Sagrada Família · 250 €',
      en: 'Lamp · Original design inspired by Sagrada Família · €250',
    },
    available: true,
    reserveKey: 'sf-lampara',
  },
  {
    id: 'lapicero-columna',
    index: '02',
    image: 'assets/images/lapicero-columna-estudio.webp',
    alt: {
      es: 'Render de estudio del Lapicero Columna',
      en: 'Studio render of the Columna Pen Holder',
    },
    title: {
      es: 'Lapicero Columna',
      en: 'Columna Pen Holder',
    },
    subtitle: {
      es: 'Objeto de escritorio · Impresión 3D bajo pedido',
      en: 'Desk object · Made-to-order 3D printing',
    },
    tag: {
      es: 'BAJO PEDIDO · 8 €',
      en: 'MADE TO ORDER · €8',
    },
    caption: {
      es: 'Lapicero Columna · Diseño propio inspirado en la arquitectura de Gaudí · 8 €',
      en: 'Columna Pen Holder · Original design inspired by Gaudí architecture · €8',
    },
    available: true,
    reserveKey: 'columna',
    showMakerworld: true,
    objectPosition: 'center 54%',
  },
  {
    id: 'sf-mini',
    index: '03',
    image: 'assets/images/sf-mini.webp',
    alt: {
      es: 'Render de versión mini inspirada en la Sagrada Família',
      en: 'Render of a mini version inspired by Sagrada Família',
    },
    title: {
      es: 'Mini',
      en: 'Mini',
    },
    subtitle: {
      es: 'Formato reducido · Bajo pedido',
      en: 'Compact format · Made to order',
    },
    tag: {
      es: 'BAJO PEDIDO · 20 €',
      en: 'MADE TO ORDER · €20',
    },
    caption: {
      es: 'Mini · Diseño propio inspirado en la Sagrada Família · 20 €',
      en: 'Mini · Original design inspired by Sagrada Família · €20',
    },
    available: true,
    reserveKey: 'sf-mini',
  },
  {
    id: 'sf-maqueta',
    index: '04',
    image: 'assets/images/sf-maqueta.webp',
    alt: {
      es: 'Render de maqueta inspirada en la Sagrada Família',
      en: 'Render of a scale model inspired by Sagrada Família',
    },
    title: {
      es: 'Maqueta',
      en: 'Scale Model',
    },
    subtitle: {
      es: 'Estudio volumétrico · Bajo pedido',
      en: 'Volumetric study · Made to order',
    },
    tag: {
      es: 'BAJO PEDIDO · 100 €',
      en: 'MADE TO ORDER · €100',
    },
    caption: {
      es: 'Maqueta · Diseño propio inspirado en la Sagrada Família · 100 €',
      en: 'Scale Model · Original design inspired by Sagrada Família · €100',
    },
    available: true,
    reserveKey: 'sf-maqueta',
  },
];

const APPS_REEL = [
  {
    id: 'app-menir',
    index: '01',
    icon: 'assets/images/icon-menir.webp',
    image: 'assets/images/menir-01.webp',
    kicker: {
      es: '01 · ENFOQUE · BLOQUEADOR DE APPS',
      en: '01 · FOCUS · APP BLOCKER',
    },
    alt: {
      es: 'Menir · Bloqueador de apps con micro-retos mentales',
      en: 'Menir · App blocker with quick mental challenges',
    },
    title: { es: 'Menir', en: 'Menir' },
    description: {
      es: 'Frena el scroll automático al instante. Tres micro-retos mentales antes de abrir tus apps más adictivas, 100% privada y sin cuentas.',
      en: 'Break automatic scrolling instantly. Three quick mental challenges before opening distracting apps, 100% private.',
    },
    pills: {
      es: ['iOS', 'Pausa consciente', 'Retos a medida', '100% privada'],
      en: ['iOS', 'Mindful pause', 'Custom challenges', '100% private'],
    },
    tag: {
      es: 'APP STORE',
      en: 'APP STORE',
    },
    slides: [
      {
        src: 'assets/images/menir-01.webp',
        caption: {
          es: 'Panel principal y control de atención diario',
          en: 'Main dashboard and daily attention control',
        },
      },
      {
        src: 'assets/images/menir-02.png',
        caption: {
          es: 'Micro-reto mental antes de abrir apps adictivas',
          en: 'Quick mental math challenge before opening distracting apps',
        },
      },
      {
        src: 'assets/images/menir-03.webp',
        caption: {
          es: 'Dificultad y fricción adaptables a tu momento',
          en: 'Customizable difficulty and friction level',
        },
      },
      {
        src: 'assets/images/menir-04.webp',
        caption: {
          es: 'Selección de apps protegidas 100% en local',
          en: 'Guarded apps selection — 100% private on device',
        },
      },
    ],
    available: true,
    appStoreUrl: 'https://apps.apple.com/es/app/menir-bloqueador-de-apps/id6831104861',
  },
  {
    id: 'app-medixi',
    index: '02',
    icon: 'assets/images/icon-medixi.webp',
    image: 'assets/images/medixi-01.webp',
    kicker: {
      es: '02 · YA EN APP STORE · BARCELONA',
      en: '02 · LIVE ON APP STORE · BARCELONA',
    },
    alt: {
      es: 'mediXI · Mapa en vivo de cafeterías por gremio en Barcelona',
      en: 'mediXI · Live map of curated guild cafés in Barcelona',
    },
    title: { es: 'mediXI', en: 'mediXI' },
    description: {
      es: 'Encuentra a tu gente en el mundo real. Mapa en vivo de cafeterías seleccionadas por gremio en Barcelona — Creators, Strategy, Design, Tech and AI — con check-in, muro social y chat directo.',
      en: 'Find your people in the real world. Live map of curated guild cafés in Barcelona — Creators, Strategy, Design, Tech and AI — with check-ins, social wall and direct chat.',
    },
    pills: {
      es: ['iOS', 'Mapa en vivo', '4 gremios', 'Conexiones reales'],
      en: ['iOS', 'Live map', '4 guilds', 'Real connections'],
    },
    tag: {
      es: 'APP STORE',
      en: 'APP STORE',
    },
    slides: [
      {
        src: 'assets/images/medixi-01.webp',
        caption: {
          es: 'Mapa en vivo de cafeterías seleccionadas por gremio en Barcelona',
          en: 'Live map of curated guild cafés across Barcelona',
        },
      },
      {
        src: 'assets/images/medixi-02.webp',
        caption: {
          es: 'Descubre cafeterías preparadas para trabajar, filtradas por barrio y gremio',
          en: 'Discover cafés built for work, filtered by neighborhood and guild',
        },
      },
      {
        src: 'assets/images/medixi-03.webp',
        caption: {
          es: 'Espacios laptop-friendly con enchufes, WiFi rápido y enlace directo a Google Maps',
          en: 'Laptop-friendly spots with power outlets, fast WiFi and direct Google Maps link',
        },
      },
      {
        src: 'assets/images/medixi-04.webp',
        caption: {
          es: 'Check-in en 1 toque: elige entre Modo Foco o Abierto a conectar (auto check-out 3h)',
          en: '1-tap check-in: switch between Focus Mode and Open to Connect (3h auto checkout)',
        },
      },
      {
        src: 'assets/images/medixi-05.webp',
        caption: {
          es: 'Comparte en qué estás trabajando desde tu mesa, sin algoritmos',
          en: 'Share what you are building from your table, with zero algorithms',
        },
      },
    ],
    available: true,
    appStoreUrl: 'https://apps.apple.com/es/app/medixi/id6835656313',
  },
  {
    id: 'app-matinium',
    index: '03',
    icon: 'assets/images/icon-matinium.webp',
    image: 'assets/images/matinium-hero.webp',
    kicker: {
      es: '03 · RITUAL DIARIO · BIENESTAR',
      en: '03 · DAILY RITUAL · WELLNESS',
    },
    alt: {
      es: 'Matinium · Ritual diario y diseño circadiano',
      en: 'Matinium · Daily ritual and circadian design',
    },
    title: { es: 'Matinium', en: 'Matinium' },
    description: {
      es: 'Empieza el día con claridad y ciérralo en silencio. Diseño circadiano y recorrido guiado de 12 semanas sin rachas ni ruido.',
      en: 'Start your day with clarity and close it in silence. Circadian design and a 12-week guided flow with no streaks or noise.',
    },
    pills: {
      es: ['Ritmo circadiano', '12 semanas', 'Offline privado'],
      en: ['Circadian rhythm', '12 weeks', 'Private offline'],
    },
    tag: {
      es: 'PRÓXIMAMENTE',
      en: 'COMING SOON',
    },
    slides: [
      {
        src: 'assets/images/matinium-hero.webp',
        caption: {
          es: 'Del amanecer al descanso: interfaz circadiana adaptada a la hora del día',
          en: 'Morning to night circadian flow adapted to the time of day',
        },
      },
      {
        src: 'assets/images/matinium-02.png',
        caption: {
          es: 'Tres prioridades claras cada mañana, sin listas infinitas',
          en: 'Three clear daily priorities every morning, no endless lists',
        },
      },
      {
        src: 'assets/images/matinium-03.png',
        caption: {
          es: 'Cierre nocturno en negro puro para desconectar sin ruido',
          en: 'Pure black evening wind-down for calm reflection',
        },
      },
    ],
  },
  {
    id: 'app-producty',
    index: '04',
    icon: 'assets/images/icon-producty.webp',
    image: 'assets/images/producty-01.webp',
    kicker: {
      es: '04 · ENFOQUE PROFUNDO · EJECUCIÓN',
      en: '04 · DEEP FOCUS · EXECUTION',
    },
    alt: {
      es: 'Producty · Modo búnker y ejecución en 6 fases',
      en: 'Producty · Bunker mode and 6-phase execution',
    },
    title: { es: 'Producty', en: 'Producty' },
    description: {
      es: 'Convierte grandes objetivos en 6 fases ejecutables, entra en modo búnker sin distracciones y mide cada minuto real de trabajo.',
      en: 'Turn big goals into 6 executable phases, enter distraction-free bunker mode and measure every real minute of work.',
    },
    pills: {
      es: ['Plan en 6 fases', 'Modo búnker', 'Telemetría real'],
      en: ['6-phase plan', 'Bunker mode', 'Real telemetry'],
    },
    tag: {
      es: 'PRÓXIMAMENTE',
      en: 'COMING SOON',
    },
    slides: [
      {
        src: 'assets/images/producty-01.webp',
        caption: {
          es: 'Modo Búnker sin distracciones para sesiones de foco real',
          en: 'Distraction-free Bunker Mode for deep focus sessions',
        },
      },
      {
        src: 'assets/images/producty-02.webp',
        caption: {
          es: 'Desglose de objetivos complejos en 6 fases ejecutables',
          en: 'Break complex goals into a 6-phase executable roadmap',
        },
      },
      {
        src: 'assets/images/producty-03.webp',
        caption: {
          es: 'Compromiso de sesión para sostener la concentración',
          en: 'Deep focus session lock to sustain momentum',
        },
      },
      {
        src: 'assets/images/producty-04.webp',
        caption: {
          es: 'Telemetría y medición real del tiempo invertido',
          en: 'Real-time telemetry of focused work',
        },
      },
    ],
  },
];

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
    'legal.venta': 'Condiciones de venta',
    'nav.naval': '04 · Naval',
    'archive.ariaSection': 'Más proyectos físicos',
    'archive.kicker': '02 — 04 · MÁS PROYECTOS FÍSICOS',
    'roca.summary': 'Iluminación escultórica · PLA 3D · 50 €',
    'bolet.summary': 'Biomaterial · Micelio',
    'naval.summary': '+45 barcos · Bajo NDA',
    'naval.kicker': '04 / PRODUCCIÓN EN SERIE · +45 BARCOS · BAJO NDA',
    'naval.title': 'Sistemas navales',
    'naval.lead': '<strong>Del CAD al astillero.</strong> Sistemas electromecánicos interiores, consolas y bastidores de electrónica en chapa marina 5083, diseñados y producidos en serie para más de 45 embarcaciones.',
    'naval.spec1K': 'ESCALA',
    'naval.spec1V': '+45 barcos · +600 componentes',
    'naval.spec2K': 'CADENA DE SUMINISTRO',
    'naval.spec2V': 'CNC, corte láser y soldadura TIG · control de calidad en taller',
    'naval.thumb1': 'Puente ↗',
    'naval.thumb2': 'Electrónica ↗',
    'naval.thumb3': 'Baterías ↗',
    'naval.nda': 'Imágenes representativas: las fotografías, planos e identidad del cliente están protegidos por NDA.',
    'columna.ctaReserve': 'Solicitar pieza (8 €)',
    'sfLampara.ctaReserve': 'Solicitar pieza (250 €)',
    'sfMini.ctaReserve': 'Solicitar pieza (20 €)',
    'sfMaqueta.ctaReserve': 'Solicitar pieza (100 €)',
    'columna.ctaMakerworld': 'Ver en MakerWorld ↗',
    'columna.ctaMakerworldSoon': 'MakerWorld (próximamente)',
    'collection.ariaSection': 'Colección inspirada en la Sagrada Família',
    'collection.ariaTrack': 'Piezas de la colección',
    'collection.kicker': 'SERIE INSPIRADA EN GAUDÍ · COLECCIÓN EN DESARROLLO',
    'collection.title': 'Serie <em>Sagrada Família</em>',
    'collection.lead': 'Diseño propio de Francesc Sandalinas inspirado en la arquitectura de Gaudí y la Sagrada Família.',
    'collection.hint': 'Desliza para recorrer →',
    'collection.note': 'Colección independiente no oficial. Imágenes de render de diseño propio.',
    'collection.actionExpand': 'Ampliar ↗',
    'collection.actionChapter': 'Ver ficha ↑',
    'reel.prev': 'Tarjeta anterior',
    'reel.next': 'Tarjeta siguiente',
    'reserve.title': 'Solicitar Lapicero Columna',
    'reserve.titleColumna': 'Solicitar Lapicero Columna',
    'reserve.titleSfLampara': 'Solicitar Lámpara Sagrada Família',
    'reserve.titleSfMini': 'Solicitar Mini Sagrada Família',
    'reserve.titleSfMaqueta': 'Solicitar Maqueta Sagrada Família',
    'reserve.titleRoca': 'Solicitar Roca de Foc',
    'reserve.sub': 'Precio orientativo con IVA (21%) incluido · envío aparte según código postal. Sin cobro online: te escribiremos por WhatsApp para confirmar envío y plazo.',
    'reserve.name': 'Nombre',
    'reserve.email': 'Correo electrónico',
    'reserve.qty': 'Cantidad',
    'reserve.address': 'Dirección de envío',
    'reserve.addressPh': 'Calle, número, piso y puerta',
    'reserve.location': 'Ciudad y código postal',
    'reserve.locationPh': 'Barcelona, 08008',
    'reserve.phone': 'Teléfono / WhatsApp',
    'reserve.phonePh': '+34 600 000 000',
    'reserve.notes': 'Notas / acabado (opcional)',
    'reserve.notesPh': 'Preferencia de tono, comentarios o recogida/envío...',
    'reserve.consentPrefix': 'Consiento el tratamiento de mis datos según la',
    'reserve.privacyLink': 'Política de Privacidad',
    'reserve.consentAnd': 'y he leído las',
    'reserve.rgpd': 'Responsable: A-Z DISSENY, SL (NIF B60369329). Finalidad: gestionar tu solicitud y escribirte por WhatsApp o correo. Envío mediante Web3Forms.',
    'reserve.submit': 'Solicitar pieza',
    'reserve.sending': 'Enviando...',
    'reserve.success': 'Solicitud enviada. Te escribiremos pronto por WhatsApp para confirmar envío y plazo.',
    'reserve.error': 'No se ha podido enviar la solicitud. Inténtalo de nuevo más tarde o escribe a azdisseny.sl@gmail.com.',
    'contact.title': 'Iniciar proyecto',
    'contact.titleDemo': 'Solicitar demo · prometeOS & localIDE',
    'contact.sub': 'Cuéntanos brevemente qué tienes en mente. Te responderemos directamente por correo o teléfono.',
    'contact.type': 'Tipo de proyecto',
    'contact.typeIndustrial': 'Diseño industrial / CAD 3D',
    'contact.typeSoftware': 'Software / App / IA',
    'contact.typeDemo': 'Demo prometeOS & localIDE',
    'contact.typeOther': 'Otro / Consulta general',
    'contact.message': 'Mensaje',
    'contact.messagePh': 'Describe tu idea, plazos o cualquier detalle útil...',
    'contact.rgpd': 'Responsable: A-Z DISSENY, SL (NIF B60369329). Finalidad: responder a tu consulta y preparar propuesta si aplica. Envío mediante Web3Forms.',
    'contact.submit': 'Enviar mensaje',
    'contact.success': 'Mensaje enviado. Te responderemos pronto por correo o teléfono.',
    'contact.error': 'No se ha podido enviar el mensaje. Escríbenos a azdisseny.sl@gmail.com o llama al +34 626 497 263.',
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
    'roca.kicker': '02 / LUZ ESCULPIDA · BAJO PEDIDO · 50 €',
    'roca.lead': 'Cinco pétalos orgánicos impresos en 3D en PLA que envuelven una esfera de luz cálida y proyectan sombras vivas sobre la arquitectura.',
    'roca.spec1K': 'FABRICACIÓN',
    'roca.spec1V': 'Impresa en 3D en PLA tono hueso mate',
    'roca.spec2K': 'DISPONIBILIDAD',
    'roca.spec2V': 'Bajo pedido sin pago previo · 50 €',
    'roca.ctaReserve': 'Solicitar pieza (50 €)',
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
    'prometeos.badge2': 'SISTEMA PROPIO',
    'prometeos.title': 'Creado con <em>prometeOS</em>',
    'prometeos.subtitle': 'y operado desde <span>localIDE</span>',
    'prometeos.lead': 'Una sola persona, la capacidad de un estudio completo. <strong>prometeOS</strong> es el sistema operativo de IA donde viven el oficio, las reglas y la memoria de cada proyecto; <strong>localIDE</strong> es la aplicación donde se opera todo en local y desde el móvil, sin código a la vista y sin atarse a un único modelo.',
    'prometeos.cta1': 'Solicitar demo ↗',
    'prometeos.cta2': 'Explorar las apps ↓',
    'prometeos.p1Tag': '01 · PROMETEOS',
    'prometeos.p1Title': 'El cerebro y las reglas',
    'prometeos.p1Desc': 'Separa el saber hacer reutilizable, la identidad de marca y cada proyecto en su propio espacio aislado. Un arnés de seguridad protege tus secretos y limita cada agente a su función.',
    'prometeos.p1B1': 'Memoria en 4 capas (aprende solo lo que apruebas)',
    'prometeos.p1B2': 'Proyectos aislados con estado vivo',
    'prometeos.p1B3': 'Panel de control y seguimiento',
    'prometeos.p2Tag': '02 · LOCALIDE',
    'prometeos.p2Title': 'La app para operar',
    'prometeos.p2Desc': 'El espacio de trabajo diario en tu ordenador y en el móvil (Android). Conversación directa con el responsable de cada proyecto o con cualquier especialista, cero código en pantalla.',
    'prometeos.p2B1': 'Multimodelo y agnóstico (Gemini, Claude, OpenAI, DeepSeek, Ollama…)',
    'prometeos.p2B2': 'Aprobación de plan antes de actuar',
    'prometeos.p2B3': 'Claves guardadas solo en tu ordenador',
    'prometeos.b1Tag': '01 · AGENTES',
    'prometeos.b1Title': 'Equipo en cascada',
    'prometeos.b1Desc': 'Cada agente tiene una única función, contexto propio y permisos acotados bajo un arnés de seguridad.',
    'prometeos.b2Tag': '02 · MULTIMODELO',
    'prometeos.b2Title': 'Sin atarse a un proveedor',
    'prometeos.b2Desc': 'Elige el mejor motor para cada tarea —en nube o local— con tus claves guardadas solo en tu equipo.',
    'prometeos.b3Tag': '03 · ESTADO VIVO',
    'prometeos.b3Title': 'Plan, memoria y trazabilidad',
    'prometeos.b3Desc': 'Memoria en 4 capas que solo aprende lo que apruebas. Nada se ejecuta sin tu luz verde previa.',
    'prometeos.b4Tag': '04 · ANÁLISIS DE DATOS',
    'prometeos.b4Title': 'Control, consumo y métricas',
    'prometeos.b4Desc': 'Seguimiento real del rendimiento, costes por proyecto, histórico de sesiones y auditoría de cada entrega.',
    'prometeos.flowAria': 'Flujo de trabajo',
    'prometeos.flowKicker': 'FLUJO DE TRABAJO · BAJO EL ARNÉS DE SEGURIDAD',
    'prometeos.f1Tag': '01 · PETICIÓN',
    'prometeos.f1Title': 'Tu objetivo',
    'prometeos.f1Desc': 'Defines qué necesitas en lenguaje natural, desde el ordenador o el móvil.',
    'prometeos.f2Tag': '02 · PLAN',
    'prometeos.f2Title': 'Aprobación humana',
    'prometeos.f2Desc': 'El responsable propone los pasos. Nada se ejecuta hasta que das luz verde.',
    'prometeos.f3Tag': '03 · EJECUCIÓN',
    'prometeos.f3Title': 'Especialistas aislados',
    'prometeos.f3Desc': 'Cada especialista trabaja solo en su proyecto, con reglas claras y permisos limitados.',
    'prometeos.f4Tag': '04 · ENTREGABLE',
    'prometeos.f4Title': 'Listo y trazable',
    'prometeos.f4Desc': 'Resultado revisado, guardado en su sitio y con el estado del proyecto al día.',
    'prometeos.expand': 'Ampliar ↗',
    'prometeos.tabsAria': 'Vistas de localIDE',
    'prometeos.tab1': '01 · Agentes',
    'prometeos.tab2': '02 · Multimodelo',
    'prometeos.tab3': '03 · Estado vivo',
    'prometeos.s1Label': 'LOCALIDE · PROYECTO Y ESPECIALISTAS',
    'prometeos.s1Cap': 'Conversación directa con el responsable del proyecto y acceso inmediato a cada especialista.',
    'prometeos.s2Label': 'LOCALIDE · MULTIMODELO',
    'prometeos.s2Cap': 'Elige proveedor sin ataduras; las claves se guardan únicamente en tu ordenador.',
    'prometeos.s3Label': 'LOCALIDE · ESTADO VIVO',
    'prometeos.s3Cap': 'Estado vivo, siguiente paso y seguimiento de cada proyecto siempre visibles.',
    'apps.kicker': 'APPS PROPIAS · DISEÑO Y DESARROLLO',
    'apps.tabsAria': 'Aplicaciones propias',
    'apps.reelTitle': 'Apps <em>propias</em>',
    'apps.reelLead': 'Herramientas móviles diseñadas y programadas en casa para proteger la atención, ordenar el día y conectar en el mundo real.',
    'apps.reelNote': 'Pulsa cualquier app para abrir su presentación completa o descarga directamente en App Store.',
    'apps.viewScreen': 'Ver presentación ↗',
    'apps.comingSoonNote': 'En desarrollo · Próximamente en App Store',
    'medixi.kicker': '01 · YA EN APP STORE · BARCELONA',
    'medixi.lead': 'Encuentra a tu gente en el mundo real. Mapa en vivo de cafeterías seleccionadas por gremio en Barcelona — Creators, Strategy, Design, Tech and AI — con check-in, muro social y chat directo.',
    'medixi.p1': 'Disponible en iOS',
    'medixi.p2': 'Mapa en vivo',
    'medixi.p3': '4 Gremios',
    'medixi.p4': 'Conexiones reales',
    'medixi.cta': 'Descargar en App Store ↗',
    'matinium.kicker': '02 · RITUAL DIARIO · BIENESTAR',
    'matinium.lead': 'Empieza el día con claridad y ciérralo en silencio. Diseño circadiano y recorrido guiado de 12 semanas sin rachas ni ruido.',
    'matinium.p1': 'Ritmo circadiano',
    'matinium.p2': '12 semanas',
    'matinium.p3': 'Offline privado',
    'menir.kicker': '03 · ENFOQUE · BLOQUEADOR DE APPS',
    'menir.lead': 'Frena el scroll automático al instante. Tres micro-retos mentales antes de abrir tus apps más adictivas, 100% privado.',
    'menir.p1': 'Pausa consciente',
    'menir.p2': 'Retos a medida',
    'menir.p3': '100% Privada',
    'menir.cta': 'Descargar en App Store ↗',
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
    'legal.venta': 'Terms of sale',
    'nav.naval': '04 · Naval',
    'archive.ariaSection': 'More physical work',
    'archive.kicker': '02 — 04 · MORE PHYSICAL WORK',
    'roca.summary': 'Sculpted light · 3D PLA · €50',
    'bolet.summary': 'Biomaterial · Mycelium',
    'naval.summary': '45+ vessels · Under NDA',
    'naval.kicker': '04 / SERIES PRODUCTION · 45+ VESSELS · UNDER NDA',
    'naval.title': 'Naval systems',
    'naval.lead': '<strong>From CAD to shipyard.</strong> Interior electromechanical systems, consoles and electronics racks in marine 5083 sheet metal, engineered and produced in series for 45+ vessels.',
    'naval.spec1K': 'SCALE',
    'naval.spec1V': '45+ vessels · 600+ components',
    'naval.spec2K': 'SUPPLY CHAIN',
    'naval.spec2V': 'CNC, laser cutting and TIG welding · shop-floor quality control',
    'naval.thumb1': 'Bridge ↗',
    'naval.thumb2': 'Electronics ↗',
    'naval.thumb3': 'Batteries ↗',
    'naval.nda': 'Representative visuals: original photographs, drawings and client identity are protected under NDA.',
    'columna.ctaReserve': 'Request piece (€8)',
    'sfLampara.ctaReserve': 'Request piece (€250)',
    'sfMini.ctaReserve': 'Request piece (€20)',
    'sfMaqueta.ctaReserve': 'Request piece (€100)',
    'columna.ctaMakerworld': 'View on MakerWorld ↗',
    'columna.ctaMakerworldSoon': 'MakerWorld (coming soon)',
    'collection.ariaSection': 'Sagrada Família-inspired collection',
    'collection.ariaTrack': 'Collection pieces',
    'collection.kicker': 'GAUDÍ-INSPIRED SERIES · COLLECTION IN PROGRESS',
    'collection.title': '<em>Sagrada Família</em> Series',
    'collection.lead': 'Original design by Francesc Sandalinas inspired by the architecture of Gaudí and Sagrada Família.',
    'collection.hint': 'Scroll to explore →',
    'collection.note': 'Independent, unofficial collection. Original design renders.',
    'collection.actionExpand': 'Expand ↗',
    'collection.actionChapter': 'View chapter ↑',
    'reel.prev': 'Previous card',
    'reel.next': 'Next card',
    'reserve.title': 'Request Columna Pen Holder',
    'reserve.titleColumna': 'Request Columna Pen Holder',
    'reserve.titleSfLampara': 'Request Sagrada Família Lamp',
    'reserve.titleSfMini': 'Request Sagrada Família Mini',
    'reserve.titleSfMaqueta': 'Request Sagrada Família Scale Model',
    'reserve.titleRoca': 'Request Roca de Foc',
    'reserve.sub': 'Indicative price including 21% Spanish VAT · shipping quoted separately by postal code. No online payment: we will message you on WhatsApp to confirm shipping and timeline.',
    'reserve.name': 'Name',
    'reserve.email': 'Email',
    'reserve.qty': 'Quantity',
    'reserve.address': 'Shipping address',
    'reserve.addressPh': 'Street, number, floor and apartment',
    'reserve.location': 'City & postal code',
    'reserve.locationPh': 'Barcelona, 08008',
    'reserve.phone': 'Phone / WhatsApp',
    'reserve.phonePh': '+34 600 000 000',
    'reserve.notes': 'Notes / finish (optional)',
    'reserve.notesPh': 'Color preference, comments or pickup/shipping...',
    'reserve.consentPrefix': 'I consent to my data being processed under the',
    'reserve.privacyLink': 'Privacy Policy',
    'reserve.consentAnd': 'and have read the',
    'reserve.rgpd': 'Controller: A-Z DISSENY, SL (NIF B60369329). Purpose: manage your request and message you via WhatsApp or email. Sent via Web3Forms.',
    'reserve.submit': 'Request piece',
    'reserve.sending': 'Sending...',
    'reserve.success': 'Request sent. We will message you shortly on WhatsApp to confirm shipping and timeline.',
    'reserve.error': 'Your request could not be sent. Please try again later or email azdisseny.sl@gmail.com.',
    'contact.title': 'Start a project',
    'contact.titleDemo': 'Request demo · prometeOS & localIDE',
    'contact.sub': 'Tell us briefly what you have in mind. We will get back to you directly by email or phone.',
    'contact.type': 'Project type',
    'contact.typeIndustrial': 'Industrial design / 3D CAD',
    'contact.typeSoftware': 'Software / App / AI',
    'contact.typeDemo': 'prometeOS & localIDE demo',
    'contact.typeOther': 'Other / General inquiry',
    'contact.message': 'Message',
    'contact.messagePh': 'Describe your idea, timeline or any useful detail...',
    'contact.rgpd': 'Controller: A-Z DISSENY, SL (NIF B60369329). Purpose: answer your inquiry and prepare a proposal if relevant. Sent via Web3Forms.',
    'contact.submit': 'Send message',
    'contact.success': 'Message sent. We will get back to you shortly by email or phone.',
    'contact.error': 'Your message could not be sent. Please email azdisseny.sl@gmail.com or call +34 626 497 263.',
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
    'roca.kicker': '02 / SCULPTED LIGHT · MADE TO ORDER · €50',
    'roca.lead': 'Five organic 3D-printed PLA petals cradling a warm light globe and casting living shadows across the room.',
    'roca.spec1K': 'BUILD',
    'roca.spec1V': '3D printed in matte bone-white PLA',
    'roca.spec2K': 'AVAILABILITY',
    'roca.spec2V': 'Made to order with no upfront payment · €50',
    'roca.ctaReserve': 'Request piece (€50)',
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
    'prometeos.badge2': 'IN-HOUSE SYSTEM',
    'prometeos.title': 'Built with <em>prometeOS</em>',
    'prometeos.subtitle': 'and operated from <span>localIDE</span>',
    'prometeos.lead': 'One person, the capacity of a full studio. <strong>prometeOS</strong> is the AI operating system where the craft, rules and memory of every project live; <strong>localIDE</strong> is the app where everything runs locally and from mobile, with no code in sight and no lock-in to a single model.',
    'prometeos.cta1': 'Request a demo ↗',
    'prometeos.cta2': 'Explore the apps ↓',
    'prometeos.p1Tag': '01 · PROMETEOS',
    'prometeos.p1Title': 'The brain and the rules',
    'prometeos.p1Desc': 'Separates reusable craft, brand identity and each project into its own isolated space. A safety harness protects your credentials and keeps every agent within its role.',
    'prometeos.p1B1': '4-layer memory (learns only what you approve)',
    'prometeos.p1B2': 'Isolated projects with live status',
    'prometeos.p1B3': 'Control and tracking dashboard',
    'prometeos.p2Tag': '02 · LOCALIDE',
    'prometeos.p2Title': 'The app to operate',
    'prometeos.p2Desc': 'Your daily workspace on desktop and mobile (Android). Direct conversation with each project lead or any specialist, with zero code on screen.',
    'prometeos.p2B1': 'Multi-model and agnostic (Gemini, Claude, OpenAI, DeepSeek, Ollama…)',
    'prometeos.p2B2': 'Plan approval before acting',
    'prometeos.p2B3': 'Keys stored only on your computer',
    'prometeos.b1Tag': '01 · AGENTS',
    'prometeos.b1Title': 'Cascaded specialist team',
    'prometeos.b1Desc': 'Each agent has one clear role, isolated context and scoped permissions under a safety harness.',
    'prometeos.b2Tag': '02 · MULTI-MODEL',
    'prometeos.b2Title': 'Zero vendor lock-in',
    'prometeos.b2Desc': 'Pick the best model for every task —cloud or local— with your keys stored strictly on your machine.',
    'prometeos.b3Tag': '03 · LIVE STATUS',
    'prometeos.b3Title': 'Plan, memory & traceability',
    'prometeos.b3Desc': '4-layer memory that only learns what you approve. Nothing runs without your prior go-ahead.',
    'prometeos.b4Tag': '04 · DATA ANALYSIS',
    'prometeos.b4Title': 'Control, usage & metrics',
    'prometeos.b4Desc': 'Real-time visibility into performance, per-project costs, session history and deliverable audits.',
    'prometeos.flowAria': 'Workflow',
    'prometeos.flowKicker': 'WORKFLOW · UNDER THE SAFETY HARNESS',
    'prometeos.f1Tag': '01 · REQUEST',
    'prometeos.f1Title': 'Your goal',
    'prometeos.f1Desc': 'Describe what you need in plain language, from desktop or mobile.',
    'prometeos.f2Tag': '02 · PLAN',
    'prometeos.f2Title': 'Human approval',
    'prometeos.f2Desc': 'The project lead proposes the steps. Nothing runs until you give the go-ahead.',
    'prometeos.f3Tag': '03 · EXECUTION',
    'prometeos.f3Title': 'Isolated specialists',
    'prometeos.f3Desc': 'Each specialist works strictly inside its project, under clear rules and scoped permissions.',
    'prometeos.f4Tag': '04 · DELIVERABLE',
    'prometeos.f4Title': 'Ready and traceable',
    'prometeos.f4Desc': 'Reviewed output, stored where it belongs, with the project status kept up to date.',
    'prometeos.expand': 'Expand ↗',
    'prometeos.tabsAria': 'localIDE views',
    'prometeos.tab1': '01 · Agents',
    'prometeos.tab2': '02 · Multi-model',
    'prometeos.tab3': '03 · Live status',
    'prometeos.s1Label': 'LOCALIDE · PROJECT & SPECIALISTS',
    'prometeos.s1Cap': 'Direct conversation with the project lead and immediate access to every specialist.',
    'prometeos.s2Label': 'LOCALIDE · MULTI-MODEL',
    'prometeos.s2Cap': 'Choose any provider with no lock-in; your keys stay strictly on your computer.',
    'prometeos.s3Label': 'LOCALIDE · LIVE STATUS',
    'prometeos.s3Cap': 'Live status, next step and tracking for every project always in view.',
    'apps.kicker': 'IN-HOUSE APPS · DESIGN & ENGINEERING',
    'apps.tabsAria': 'In-house apps',
    'apps.reelTitle': 'In-house <em>apps</em>',
    'apps.reelLead': 'Mobile tools designed and built in-house to protect attention, structure the day and spark real-world connections.',
    'apps.reelNote': 'Tap any app to open its full presentation or download directly on the App Store.',
    'apps.viewScreen': 'View presentation ↗',
    'apps.comingSoonNote': 'In development · Coming soon to App Store',
    'medixi.kicker': '01 · LIVE ON APP STORE · BARCELONA',
    'medixi.lead': 'Find your people in the real world. A live map of curated guild cafés across Barcelona — Creators, Strategy, Design, Tech and AI — with check-ins, social wall and direct chat.',
    'medixi.p1': 'Available on iOS',
    'medixi.p2': 'Live Map',
    'medixi.p3': '4 Guilds',
    'medixi.p4': 'Real Connections',
    'medixi.cta': 'Download on App Store ↗',
    'matinium.kicker': '02 · DAILY RITUAL · WELLNESS',
    'matinium.lead': 'Start your morning with clarity and close your night in silence. Circadian design and a 12-week guided practice free of streaks and noise.',
    'matinium.p1': 'Circadian flow',
    'matinium.p2': '12-week journey',
    'matinium.p3': 'Private offline',
    'menir.kicker': '03 · FOCUS · APP BLOCKER',
    'menir.lead': 'Break mindless scrolling in seconds. Solve three quick mental math challenges before opening distracting apps — 100% private.',
    'menir.p1': 'Mental pause',
    'menir.p2': 'Custom challenges',
    'menir.p3': '100% Private',
    'menir.cta': 'Download on App Store ↗',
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
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });
  langButtons.forEach((b) => {
    b.classList.toggle('is-active', b.getAttribute('data-lang') === currentLang);
  });
  syncMakerworldLink();
  updateCollectionReelLanguage();
  syncPrometeosViewerLanguage();
  if (activeLegalKey && legalModal && legalModal.classList.contains('is-open')) {
    renderLegal(activeLegalKey);
  }
}

let activeLegalKey = null;
const legalModal = document.getElementById('legal-modal');
const legalBody = document.getElementById('legal-body');
const makerworldLink = document.getElementById('columna-makerworld-link');
const collectionSection = document.getElementById('act-collection');
const collectionStage = document.getElementById('collection-stage');
const collectionTrack = document.getElementById('collection-track');
const collectionProgressFill = document.getElementById('collection-progress-fill');
const collectionCounter = document.getElementById('collection-counter');
const collectionPrevBtn = document.getElementById('collection-prev');
const collectionNextBtn = document.getElementById('collection-next');
let collectionCardNodes = [];

const appsSection = document.getElementById('app-showcase');
const appsStage = document.getElementById('apps-stage');
const appsTrack = document.getElementById('apps-track');
const appsProgressFill = document.getElementById('apps-progress-fill');
const appsCounter = document.getElementById('apps-counter');
const appsPrevBtn = document.getElementById('apps-prev');
const appsNextBtn = document.getElementById('apps-next');
let appsCardNodes = [];

/* ---------- prometeOS & localIDE 3-Tab Viewer ---------- */
const PROMETEOS_SHOTS = {
  agentes: {
    src: 'assets/images/localide-agentes.webp',
    width: 1024,
    height: 591,
    tabId: 'prometeos-tab-agentes',
    labelKey: 'prometeos.s1Label',
    capKey: 'prometeos.s1Cap',
    alt: {
      es: 'localIDE — vista de proyecto y equipo de especialistas',
      en: 'localIDE — project view and specialist team',
    },
    captionEs: 'localIDE · Vista de proyecto con chat directo y equipo de especialistas',
    captionEn: 'localIDE · Project view with direct chat and specialist team',
  },
  modelos: {
    src: 'assets/images/localide-modelos.webp',
    width: 1024,
    height: 640,
    tabId: 'prometeos-tab-modelos',
    labelKey: 'prometeos.s2Label',
    capKey: 'prometeos.s2Cap',
    alt: {
      es: 'localIDE — configuración multimodelo en local',
      en: 'localIDE — local multi-model configuration',
    },
    captionEs: 'localIDE · Conexión multimodelo con claves guardadas solo en tu ordenador',
    captionEn: 'localIDE · Multi-model setup with keys stored only on your computer',
  },
  estado: {
    src: 'assets/images/localide-estado.webp',
    width: 1024,
    height: 591,
    tabId: 'prometeos-tab-estado',
    labelKey: 'prometeos.s3Label',
    capKey: 'prometeos.s3Cap',
    alt: {
      es: 'localIDE — panel de estado vivo del proyecto',
      en: 'localIDE — live project status panel',
    },
    captionEs: 'localIDE · Seguimiento en tiempo real del estado y siguiente paso',
    captionEn: 'localIDE · Real-time tracking of project status and next step',
  },
};

let activePrometeosShot = 'agentes';
const prometeosTabs = Array.from(document.querySelectorAll('.prometeos-tab'));
const prometeosPanel = document.getElementById('prometeos-panel');
const prometeosShotImg = document.getElementById('prometeos-shot-img');
const prometeosShotLabel = document.getElementById('prometeos-shot-label');
const prometeosShotCaption = document.getElementById('prometeos-shot-caption');
let prometeosSwapTimer = null;

function syncPrometeosViewerLanguage() {
  const shot = PROMETEOS_SHOTS[activePrometeosShot];
  if (!shot || !prometeosShotImg) return;
  prometeosShotImg.alt = getLocalized(shot.alt);
}

function selectPrometeosShot(key) {
  const shot = PROMETEOS_SHOTS[key];
  if (!shot || !prometeosPanel || !prometeosShotImg) return;
  activePrometeosShot = key;
  const dict = I18N[currentLang];

  prometeosTabs.forEach((tab) => {
    const isMatch = tab.dataset.shot === key;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });

  prometeosPanel.setAttribute('aria-labelledby', shot.tabId);
  prometeosPanel.setAttribute('data-lightbox', shot.src);
  prometeosPanel.setAttribute('data-caption-es', shot.captionEs);
  prometeosPanel.setAttribute('data-caption-en', shot.captionEn);

  if (prometeosShotLabel) {
    prometeosShotLabel.setAttribute('data-i18n', shot.labelKey);
    if (dict[shot.labelKey] !== undefined) prometeosShotLabel.textContent = dict[shot.labelKey];
  }
  if (prometeosShotCaption) {
    prometeosShotCaption.setAttribute('data-i18n', shot.capKey);
    if (dict[shot.capKey] !== undefined) prometeosShotCaption.textContent = dict[shot.capKey];
  }

  const applyImg = () => {
    prometeosShotImg.src = shot.src;
    prometeosShotImg.width = shot.width;
    prometeosShotImg.height = shot.height;
    prometeosShotImg.alt = getLocalized(shot.alt);
    prometeosShotImg.classList.remove('is-switching');
  };

  if (prometeosSwapTimer) {
    clearTimeout(prometeosSwapTimer);
    prometeosSwapTimer = null;
  }

  if (prefersReducedMotion || prometeosShotImg.getAttribute('src') === shot.src) {
    applyImg();
    return;
  }

  prometeosShotImg.classList.add('is-switching');
  prometeosSwapTimer = setTimeout(applyImg, 130);
}

prometeosTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => selectPrometeosShot(tab.dataset.shot));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + prometeosTabs.length) % prometeosTabs.length;
    prometeosTabs[nextIdx].focus();
    selectPrometeosShot(prometeosTabs[nextIdx].dataset.shot);
  });
});

/* ---------- 4-App Showcase Tabs ---------- */
const appTabs = Array.from(document.querySelectorAll('.app-tab'));
const appPanels = Array.from(document.querySelectorAll('#app-showcase .app-beat'));

function selectAppTab(targetId) {
  if (!appTabs.length || !appPanels.length) return;
  appTabs.forEach((tab) => {
    const isMatch = tab.dataset.appTarget === targetId;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  appPanels.forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
  if (typeof getLiveMarks === 'function' && sections && sections.eclipse) {
    getLiveMarks();
  }
}

appTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => selectAppTab(tab.dataset.appTarget));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + appTabs.length) % appTabs.length;
    appTabs[nextIdx].focus();
    selectAppTab(appTabs[nextIdx].dataset.appTarget);
  });
});

function getLocalized(field) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[currentLang] || field.es || '';
}

function updateReelNodesLanguage(nodes) {
  if (!nodes.length) return;
  const dict = I18N[currentLang];
  nodes.forEach(({ item, btn, mediaBtn, reserveBtn, img, tag, title, action, sub }) => {
    const titleText = getLocalized(item.title);
    const actionText = item.targetAct ? dict['collection.actionChapter'] : dict['collection.actionExpand'];
    const targetBtn = mediaBtn || btn;
    targetBtn.setAttribute('aria-label', `${titleText} — ${actionText.replace(/[↗↑]/g, '').trim()}`);
    img.alt = getLocalized(item.alt);
    tag.textContent = getLocalized(item.tag);
    title.textContent = titleText;
    action.textContent = actionText;
    sub.textContent = getLocalized(item.subtitle);
    if (reserveBtn && item.reserveKey) {
      const prod = RESERVE_PRODUCTS[item.reserveKey] || RESERVE_PRODUCTS.columna;
      reserveBtn.textContent = dict[prod.ctaKey] || dict['columna.ctaReserve'];
    }
  });
}

function updateCollectionReelLanguage() {
  updateReelNodesLanguage(collectionCardNodes);
  if (appsCardNodes.length) {
    const dict = I18N[currentLang] || I18N.es;
    appsCardNodes.forEach(({ item, img, tag, title, desc, pillsEl, storeBtn, expandBtn, stageBtn }) => {
      const titleText = getLocalized(item.title);
      img.alt = getLocalized(item.alt);
      tag.textContent = getLocalized(item.tag);
      title.textContent = titleText;
      desc.textContent = getLocalized(item.description);
      if (pillsEl) {
        const list = (item.pills && (item.pills[currentLang] || item.pills.es)) || [];
        pillsEl.innerHTML = '';
        list.forEach((p) => {
          const li = document.createElement('li');
          li.textContent = p;
          pillsEl.appendChild(li);
        });
      }
      if (storeBtn) storeBtn.textContent = dict['medixi.cta'];
      if (expandBtn) expandBtn.textContent = dict['apps.viewScreen'];
      if (stageBtn) stageBtn.setAttribute('aria-label', `${titleText} — ${dict['apps.viewScreen'].replace(/[↗]/g, '').trim()}`);
    });
  }
}

function syncMakerworldLink() {
  if (!makerworldLink) return;
  const dict = I18N[currentLang];
  const url = (COLUMNA_CONFIG.makerworldUrl || '').trim();
  if (url) {
    makerworldLink.setAttribute('href', url);
    makerworldLink.setAttribute('target', '_blank');
    makerworldLink.setAttribute('rel', 'noopener noreferrer');
    makerworldLink.classList.remove('is-disabled');
    makerworldLink.removeAttribute('aria-disabled');
    makerworldLink.removeAttribute('tabindex');
    makerworldLink.textContent = dict['columna.ctaMakerworld'];
  } else {
    makerworldLink.removeAttribute('href');
    makerworldLink.removeAttribute('target');
    makerworldLink.removeAttribute('rel');
    makerworldLink.classList.add('is-disabled');
    makerworldLink.setAttribute('aria-disabled', 'true');
    makerworldLink.setAttribute('tabindex', '-1');
    makerworldLink.textContent = dict['columna.ctaMakerworldSoon'];
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});
applyLanguage(currentLang);

const canvas = document.getElementById('stage-canvas');
const introVeil = document.getElementById('intro-veil');
if (introVeil) introVeil.classList.add('is-hidden');
const railFill = document.getElementById('rail-fill');
const railCode = document.getElementById('rail-code');
const navButtons = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
const floatCards = Array.from(document.querySelectorAll('.float-card'));
const parallaxPrints = Array.from(document.querySelectorAll('[data-parallax-media]'));
const surfrackVideo = document.getElementById('surfrack-video');
const eclipseStatement = document.querySelector('.eclipse-statement');

/* Mobile compact navigation drawer */
const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

function setMobileNavOpen(open) {
  if (!mobileNavToggle || !mobileNavDrawer) return;
  const isOpen = Boolean(open);
  mobileNavDrawer.classList.toggle('is-open', isOpen);
  mobileNavDrawer.setAttribute('aria-hidden', String(!isOpen));
  mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
  mobileNavToggle.classList.toggle('is-open', isOpen);
}

if (mobileNavToggle && mobileNavDrawer) {
  mobileNavToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setMobileNavOpen(!mobileNavDrawer.classList.contains('is-open'));
  });
  mobileNavDrawer.querySelectorAll('[data-scroll-to]').forEach((btn) => {
    btn.addEventListener('click', () => setMobileNavOpen(false));
  });
  document.addEventListener('click', (e) => {
    if (
      mobileNavDrawer.classList.contains('is-open') &&
      !mobileNavDrawer.contains(e.target) &&
      !mobileNavToggle.contains(e.target)
    ) {
      setMobileNavOpen(false);
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavDrawer.classList.contains('is-open')) {
      setMobileNavOpen(false);
    }
  });
}

if (surfrackVideo) {
  surfrackVideo.playbackRate = 0.45;
  surfrackVideo.addEventListener('loadedmetadata', () => {
    surfrackVideo.playbackRate = 0.45;
  });
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            surfrackVideo.play().catch(() => {});
          } else {
            surfrackVideo.pause();
          }
        });
      },
      { rootMargin: '180px 0px' }
    );
    videoObserver.observe(surfrackVideo);
  }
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
  const span = e1 - e0;
  if (Math.abs(span) < 1e-6) return x >= e1 ? 1 : 0;
  const t = clamp((x - e0) / span, 0, 1);
  return t * t * (3 - 2 * t);
};

/* ---------- Editorial Physical Projects Accordion (02–04) ---------- */
const accordionItems = Array.from(document.querySelectorAll('#physical-accordion .accordion-item'));
let accordionMarkTimer = null;

function refreshAccordionMarks() {
  if (typeof getLiveMarks === 'function' && sections && sections.eclipse) {
    getLiveMarks();
  }
}

function setAccordionState(targetItem, forceOpen = null) {
  if (!targetItem) return false;
  const targetIdx = accordionItems.indexOf(targetItem);
  const wasOpen = targetItem.classList.contains('is-open');
  const nextOpen = forceOpen === null ? !wasOpen : Boolean(forceOpen);
  let closedAbove = false;

  accordionItems.forEach((item, idx) => {
    const isTarget = item === targetItem;
    const itemWasOpen = item.classList.contains('is-open');
    const shouldOpen = isTarget ? nextOpen : false;
    if (!isTarget && itemWasOpen && !shouldOpen && idx < targetIdx) {
      closedAbove = true;
    }
    item.classList.toggle('is-open', shouldOpen);
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (trigger) trigger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    if (panel) panel.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
  });

  refreshAccordionMarks();
  if (accordionMarkTimer) clearTimeout(accordionMarkTimer);
  accordionMarkTimer = setTimeout(() => {
    refreshAccordionMarks();
    accordionMarkTimer = null;
  }, 400);

  return closedAbove;
}

accordionItems.forEach((item) => {
  const trigger = item.querySelector('.accordion-trigger');
  const panel = item.querySelector('.accordion-panel');
  if (trigger) {
    trigger.addEventListener('click', () => {
      setAccordionState(item);
    });
  }
  if (panel) {
    panel.addEventListener('transitionend', (e) => {
      if (e.target === panel && e.propertyName === 'grid-template-rows') {
        refreshAccordionMarks();
      }
    });
  }
});

/* ---------- Native Smooth Section Navigation ---------- */
document.querySelectorAll('[data-scroll-to]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const sel = btn.getAttribute('data-scroll-to');
    const el = document.querySelector(sel);
    if (!el) return;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (el.classList.contains('accordion-item')) {
      const closedAbove = setAccordionState(el, true);
      const scrollToRow = (scrollBehavior) => {
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
        window.scrollTo({ top, behavior: scrollBehavior });
      };
      scrollToRow(behavior);
      if (closedAbove) {
        setTimeout(() => scrollToRow(behavior), prefersReducedMotion ? 0 : 400);
      }
      return;
    }
    if (sel === '#act-hero') {
      window.scrollTo({ top: 0, behavior });
    } else if (sel === '#act-software' || sel === '#app-medixi' || sel === '#app-showcase') {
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
const lightboxActions = document.getElementById('lightbox-actions');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption, options = {}) {
  const showReserve = Boolean(options.showActions);
  const reserveKey = options.reserveKey || 'columna';
  const showMakerworld = Boolean(options.showMakerworld);
  lightboxReserveProduct = reserveKey;
  lightboxImg.src = src;
  lightboxImg.alt = caption || '';
  lightboxCaption.textContent = caption || '';
  if (lightboxActions) {
    lightboxActions.hidden = !showReserve;
  }
  lightbox.classList.toggle('has-actions', showReserve);
  if (openReserveBtn) {
    openReserveBtn.hidden = !showReserve;
    if (showReserve) {
      const prod = RESERVE_PRODUCTS[reserveKey] || RESERVE_PRODUCTS.columna;
      const dict = I18N[currentLang] || I18N.es;
      openReserveBtn.setAttribute('data-i18n', prod.ctaKey || 'columna.ctaReserve');
      openReserveBtn.textContent = dict[prod.ctaKey] || dict['columna.ctaReserve'];
    }
  }
  const mwLink = document.getElementById('columna-makerworld-link');
  if (mwLink) {
    mwLink.hidden = !(showReserve && showMakerworld);
    if (showReserve && showMakerworld) syncMakerworldLink();
  }
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

/* ---------- Dedicated Formal App Presentation Modal ---------- */
const appDetailModal = document.getElementById('app-detail-modal');
const appDetailClose = document.getElementById('app-detail-close');
const appDetailIcon = document.getElementById('app-detail-icon');
const appDetailKicker = document.getElementById('app-detail-kicker');
const appDetailBadge = document.getElementById('app-detail-badge');
const appDetailTitle = document.getElementById('app-detail-title');
const appDetailLead = document.getElementById('app-detail-lead');
const appDetailPills = document.getElementById('app-detail-pills');
const appDetailSlideImg = document.getElementById('app-detail-slide-img');
const appDetailSlideCounter = document.getElementById('app-detail-slide-counter');
const appDetailSlideCaption = document.getElementById('app-detail-slide-caption');
const appDetailThumbs = document.getElementById('app-detail-thumbs');
const appDeckPrev = document.getElementById('app-deck-prev');
const appDeckNext = document.getElementById('app-deck-next');
const appDetailStore = document.getElementById('app-detail-store');
const appDetailSoon = document.getElementById('app-detail-soon');

let activeAppPresentation = null;
let activeAppSlideIdx = 0;

function renderAppPresentationSlide() {
  if (!activeAppPresentation) return;
  const slides = activeAppPresentation.slides || [{ src: activeAppPresentation.image, caption: activeAppPresentation.description }];
  const total = slides.length;
  activeAppSlideIdx = clamp(activeAppSlideIdx, 0, total - 1);
  const current = slides[activeAppSlideIdx];
  if (appDetailSlideImg) {
    appDetailSlideImg.src = current.src;
    appDetailSlideImg.alt = `${getLocalized(activeAppPresentation.title)} — ${getLocalized(current.caption)}`;
  }
  if (appDetailSlideCounter) {
    appDetailSlideCounter.textContent = `${String(activeAppSlideIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
  if (appDetailSlideCaption) {
    appDetailSlideCaption.textContent = getLocalized(current.caption);
  }
  if (appDeckPrev) {
    appDeckPrev.hidden = total <= 1;
    appDeckPrev.disabled = activeAppSlideIdx <= 0;
  }
  if (appDeckNext) {
    appDeckNext.hidden = total <= 1;
    appDeckNext.disabled = activeAppSlideIdx >= total - 1;
  }
  if (appDetailThumbs) {
    Array.from(appDetailThumbs.children).forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeAppSlideIdx);
    });
  }
}

function openAppPresentation(appItem) {
  if (!appDetailModal || !appItem) return;
  activeAppPresentation = appItem;
  activeAppSlideIdx = 0;
  const dict = I18N[currentLang] || I18N.es;

  if (appDetailIcon) appDetailIcon.src = appItem.icon;
  if (appDetailKicker) appDetailKicker.textContent = getLocalized(appItem.kicker);
  if (appDetailBadge) {
    appDetailBadge.textContent = getLocalized(appItem.tag);
    appDetailBadge.className = appItem.available ? 'reel-card-tag is-available' : 'reel-card-tag';
  }
  if (appDetailTitle) appDetailTitle.textContent = getLocalized(appItem.title);
  if (appDetailLead) appDetailLead.textContent = getLocalized(appItem.description);
  if (appDetailPills) {
    const list = (appItem.pills && (appItem.pills[currentLang] || appItem.pills.es)) || [];
    appDetailPills.innerHTML = '';
    list.forEach((p) => {
      const li = document.createElement('li');
      li.textContent = p;
      appDetailPills.appendChild(li);
    });
  }
  if (appDetailThumbs) {
    const slides = appItem.slides || [];
    appDetailThumbs.innerHTML = '';
    appDetailThumbs.hidden = slides.length <= 1;
    slides.forEach((s, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = idx === 0 ? 'app-detail-thumb is-active' : 'app-detail-thumb';
      b.setAttribute('aria-label', `${getLocalized(appItem.title)} ${idx + 1}`);
      const im = document.createElement('img');
      im.src = s.src;
      im.alt = '';
      im.loading = 'lazy';
      b.appendChild(im);
      b.addEventListener('click', () => {
        activeAppSlideIdx = idx;
        renderAppPresentationSlide();
      });
      appDetailThumbs.appendChild(b);
    });
  }
  if (appDetailStore) {
    if (appItem.appStoreUrl) {
      appDetailStore.hidden = false;
      appDetailStore.href = appItem.appStoreUrl;
      appDetailStore.textContent = dict['medixi.cta'];
    } else {
      appDetailStore.hidden = true;
      appDetailStore.removeAttribute('href');
    }
  }
  if (appDetailSoon) {
    appDetailSoon.hidden = Boolean(appItem.appStoreUrl);
    appDetailSoon.textContent = dict['apps.comingSoonNote'];
  }

  renderAppPresentationSlide();
  appDetailModal.classList.add('is-open');
  appDetailModal.setAttribute('aria-hidden', 'false');
}

function closeAppPresentation() {
  if (!appDetailModal) return;
  appDetailModal.classList.remove('is-open');
  appDetailModal.setAttribute('aria-hidden', 'true');
  activeAppPresentation = null;
}

if (appDetailClose) appDetailClose.addEventListener('click', closeAppPresentation);
if (appDetailModal) {
  appDetailModal.addEventListener('click', (e) => {
    if (e.target === appDetailModal) closeAppPresentation();
  });
}
if (appDeckPrev) {
  appDeckPrev.addEventListener('click', () => {
    activeAppSlideIdx -= 1;
    renderAppPresentationSlide();
  });
}
if (appDeckNext) {
  appDeckNext.addEventListener('click', () => {
    activeAppSlideIdx += 1;
    renderAppPresentationSlide();
  });
}
window.addEventListener('keydown', (e) => {
  if (!appDetailModal || !appDetailModal.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeAppPresentation();
  else if (e.key === 'ArrowLeft') { activeAppSlideIdx -= 1; renderAppPresentationSlide(); }
  else if (e.key === 'ArrowRight') { activeAppSlideIdx += 1; renderAppPresentationSlide(); }
});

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

/* ---------- Render Horizontal 3D Reels (Collection + Apps) ---------- */
function buildReelTrack(items, trackEl, counterEl) {
  if (!trackEl) return [];
  trackEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  const nodes = items.map((item) => {
    const card = document.createElement('article');
    card.className = 'reel-card';
    card.setAttribute('role', 'listitem');

    const shell = document.createElement('div');
    shell.className = 'reel-card-btn reel-card-shell';

    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'reel-card-media reel-card-media-btn';

    const img = document.createElement('img');
    img.src = item.image;
    img.loading = 'lazy';
    img.decoding = 'async';
    if (item.objectPosition) img.style.objectPosition = item.objectPosition;

    const idx = document.createElement('span');
    idx.className = 'reel-card-index';
    idx.textContent = item.index;
    idx.setAttribute('aria-hidden', 'true');

    mediaBtn.append(img, idx);

    const openItemView = () => {
      if (item.targetAct) {
        const target = document.querySelector(item.targetAct);
        if (target) {
          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'center',
          });
        }
        return;
      }
      openLightbox(item.image, getLocalized(item.caption), {
        showActions: Boolean(item.reserveKey),
        reserveKey: item.reserveKey || 'columna',
        showMakerworld: Boolean(item.showMakerworld),
        appStoreUrl: item.appStoreUrl || '',
      });
    };
    mediaBtn.addEventListener('click', openItemView);

    const body = document.createElement('div');
    body.className = 'reel-card-body';

    const tag = document.createElement('span');
    tag.className = item.available ? 'reel-card-tag is-available' : 'reel-card-tag';

    const titleRow = document.createElement('div');
    titleRow.className = 'reel-card-title-row';

    const title = document.createElement('h3');
    title.className = 'reel-card-title';

    const action = document.createElement('span');
    action.className = 'reel-card-action';
    action.setAttribute('aria-hidden', 'true');

    titleRow.append(title, action);

    const sub = document.createElement('p');
    sub.className = 'reel-card-sub';

    body.append(tag, titleRow, sub);

    let reserveBtn = null;
    if (item.reserveKey) {
      reserveBtn = document.createElement('button');
      reserveBtn.type = 'button';
      reserveBtn.className = 'reel-card-reserve-btn';
      reserveBtn.addEventListener('click', () => openReserveModal(item.reserveKey));
      body.appendChild(reserveBtn);
    }

    shell.append(mediaBtn, body);
    card.append(shell);
    frag.append(card);

    return { item, card, btn: shell, mediaBtn, reserveBtn, img, tag, title, action, sub };
  });

  trackEl.append(frag);
  if (counterEl) {
    const total = String(items.length).padStart(2, '0');
    counterEl.textContent = `01 / ${total}`;
  }
  return nodes;
}

function buildAppsReelTrack(items, trackEl, counterEl) {
  if (!trackEl) return [];
  trackEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  const nodes = items.map((item) => {
    const card = document.createElement('article');
    card.className = 'reel-card app-reel-card';
    card.setAttribute('role', 'listitem');

    const shell = document.createElement('div');
    shell.className = 'reel-card-btn app-card-shell';

    const stageBtn = document.createElement('button');
    stageBtn.type = 'button';
    stageBtn.className = 'app-card-stage';

    const img = document.createElement('img');
    img.src = item.image;
    img.loading = 'lazy';
    img.decoding = 'async';

    const idx = document.createElement('span');
    idx.className = 'reel-card-index';
    idx.textContent = item.index;
    idx.setAttribute('aria-hidden', 'true');

    stageBtn.append(img, idx);

    const openAppLightbox = () => openAppPresentation(item);
    stageBtn.addEventListener('click', openAppLightbox);

    const body = document.createElement('div');
    body.className = 'app-card-body';

    const head = document.createElement('div');
    head.className = 'app-card-head';

    const iconImg = document.createElement('img');
    iconImg.src = item.icon;
    iconImg.alt = '';
    iconImg.className = 'app-card-icon';
    iconImg.loading = 'lazy';
    iconImg.decoding = 'async';
    iconImg.setAttribute('aria-hidden', 'true');

    const meta = document.createElement('div');
    meta.className = 'app-card-meta';

    const title = document.createElement('h3');
    title.className = 'reel-card-title app-card-title';

    const tag = document.createElement('span');
    tag.className = item.available ? 'reel-card-tag is-available' : 'reel-card-tag';

    meta.append(title, tag);
    head.append(iconImg, meta);

    const desc = document.createElement('p');
    desc.className = 'app-card-desc';

    const pillsEl = document.createElement('ul');
    pillsEl.className = 'app-card-pills';

    const actions = document.createElement('div');
    actions.className = 'app-card-actions';

    let storeBtn = null;
    if (item.appStoreUrl) {
      storeBtn = document.createElement('a');
      storeBtn.className = 'app-card-cta-primary';
      storeBtn.href = item.appStoreUrl;
      storeBtn.target = '_blank';
      storeBtn.rel = 'noopener noreferrer';
      actions.appendChild(storeBtn);
    }

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = item.appStoreUrl ? 'app-card-cta-secondary' : 'app-card-cta-primary is-ghost';
    expandBtn.addEventListener('click', openAppLightbox);
    actions.appendChild(expandBtn);

    body.append(head, desc, pillsEl, actions);
    shell.append(stageBtn, body);
    card.append(shell);
    frag.append(card);

    return { item, card, btn: shell, stageBtn, img, tag, title, desc, pillsEl, storeBtn, expandBtn };
  });

  trackEl.append(frag);
  if (counterEl) {
    const total = String(items.length).padStart(2, '0');
    counterEl.textContent = `01 / ${total}`;
  }
  return nodes;
}

function renderCollectionReel() {
  collectionCardNodes = buildReelTrack(COLLECTION_REEL, collectionTrack, collectionCounter);
  appsCardNodes = buildAppsReelTrack(APPS_REEL, appsTrack, appsCounter);
  updateCollectionReelLanguage();
}

renderCollectionReel();


/* ---------- Legal modal (summary linked to full standalone pages) ---------- */
const LEGAL = {
  es: {
    aviso: `<h3>Titularidad del sitio web (LSSI art. 10)</h3>
      <p><strong>A-Z DISSENY, SL</strong> · NIF: <strong>B60369329</strong><br>
      Domicilio fiscal: Mas Beulovi s/n, 08589 Sobremunt (Barcelona), España.<br>
      Correo: <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a> · Tel.: <a href="tel:+34626497263">+34 626 497 263</a><br>
      Registro Mercantil de Barcelona: <em>[Pendiente: Tomo ____, Folio ____, Hoja ____]</em></p>
      <p><a href="aviso-legal.html" target="_blank" rel="noopener noreferrer">Leer Aviso Legal completo ↗</a></p>`,
    privacidad: `<h3>Protección de datos personales (RGPD / LOPDGDD)</h3>
      <p><strong>Responsable:</strong> A-Z DISSENY, SL (NIF B60369329).<br>
      <strong>Finalidad:</strong> Gestionar solicitudes de piezas, envíos y consultas por WhatsApp o correo electrónico.<br>
      <strong>Base jurídica:</strong> Consentimiento (Art. 6.1.a RGPD) y medidas precontractuales (Art. 6.1.b RGPD).<br>
      <strong>Conservación:</strong> Máximo 12 meses para solicitudes sin compra; 6 años si se emite factura.<br>
      <strong>Destinatarios y transferencias:</strong> Web3Forms, Google (Gmail y Google Fonts), WhatsApp/Meta, GitHub Pages, jsDelivr, Cloudflare (solo DNS) y mensajería si se confirma envío.<br>
      <strong>Derechos:</strong> Acceso, rectificación, supresión, oposición, limitación y portabilidad en <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a>, y reclamación ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">AEPD</a>.</p>
      <p><a href="privacidad.html" target="_blank" rel="noopener noreferrer">Leer Política de Privacidad completa ↗</a></p>`,
    cookies: `<h3>Política de cookies</h3>
      <p>Este sitio web no instala cookies publicitarias ni analíticas. Solo guarda la preferencia de idioma (ES/EN) en <code>localStorage</code> técnico.</p>
      <p><a href="cookies.html" target="_blank" rel="noopener noreferrer">Leer Política de Cookies completa ↗</a></p>`,
  },
  en: {
    aviso: `<h3>Website ownership (LSSI Art. 10)</h3>
      <p><strong>A-Z DISSENY, SL</strong> · Tax ID (NIF): <strong>B60369329</strong><br>
      Address: Mas Beulovi s/n, 08589 Sobremunt (Barcelona), Spain.<br>
      Email: <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a> · Phone: <a href="tel:+34626497263">+34 626 497 263</a><br>
      Mercantile Registry of Barcelona: <em>[Pending: Volume ____, Page ____, Sheet ____]</em></p>
      <p><a href="aviso-legal.html" target="_blank" rel="noopener noreferrer">Read full Legal Notice ↗</a></p>`,
    privacidad: `<h3>Personal data protection (GDPR / LOPDGDD)</h3>
      <p><strong>Controller:</strong> A-Z DISSENY, SL (NIF B60369329).<br>
      <strong>Purpose:</strong> Handle piece requests, shipping quotes and inquiries via WhatsApp or email.<br>
      <strong>Legal basis:</strong> Consent (Art. 6.1.a GDPR) and pre-contractual measures (Art. 6.1.b GDPR).<br>
      <strong>Retention:</strong> Up to 12 months for inquiries without purchase; 6 years if invoiced.<br>
      <strong>Processors &amp; transfers:</strong> Web3Forms, Google (Gmail &amp; Google Fonts), WhatsApp/Meta, GitHub Pages, jsDelivr, Cloudflare (DNS only) and courier if shipped.<br>
      <strong>Rights:</strong> Access, rectification, erasure, objection, restriction and portability at <a href="mailto:azdisseny.sl@gmail.com">azdisseny.sl@gmail.com</a>, plus complaint before the <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">AEPD</a>.</p>
      <p><a href="privacidad.html" target="_blank" rel="noopener noreferrer">Read full Privacy Policy ↗</a></p>`,
    cookies: `<h3>Cookies policy</h3>
      <p>This website installs no analytics or advertising cookies. It only saves your language preference (ES/EN) in technical <code>localStorage</code>.</p>
      <p><a href="cookies.html" target="_blank" rel="noopener noreferrer">Read full Cookies Policy ↗</a></p>`,
  },
};
function renderLegal(key) {
  const pack = LEGAL[currentLang] || LEGAL.es;
  legalBody.innerHTML = pack[key] || '';
}
function closeLegal() {
  activeLegalKey = null;
  legalModal.classList.remove('is-open');
  legalModal.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('[data-open-legal]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    activeLegalKey = btn.getAttribute('data-open-legal');
    renderLegal(activeLegalKey);
    legalModal.classList.add('is-open');
    legalModal.setAttribute('aria-hidden', 'false');
  });
});
document.getElementById('legal-close').addEventListener('click', closeLegal);
legalModal.addEventListener('click', (e) => { if (e.target === legalModal) closeLegal(); });

/* ---------- Reserve modal (Lapicero Columna + Roca de Foc) ---------- */
const reserveModal = document.getElementById('reserve-modal');
const reserveForm = document.getElementById('reserve-form');
const reserveStatus = document.getElementById('reserve-status');
const reserveSubmit = document.getElementById('reserve-submit');
const reserveEyebrow = document.getElementById('reserve-eyebrow');
const reserveTitle = document.getElementById('reserve-title');
const openReserveBtn = document.getElementById('open-reserve-columna');
const closeReserveBtn = document.getElementById('reserve-close');

function syncReserveModalCopy(productKey = activeReserveProduct) {
  const prod = RESERVE_PRODUCTS[productKey] || RESERVE_PRODUCTS.columna;
  const dict = I18N[currentLang] || I18N.es;
  if (reserveEyebrow) reserveEyebrow.textContent = prod.eyebrow;
  if (reserveTitle) {
    reserveTitle.setAttribute('data-i18n', prod.titleKey);
    reserveTitle.textContent = dict[prod.titleKey] || dict['reserve.title'];
  }
}

function openReserveModal(productKey = 'columna') {
  if (!reserveModal) return;
  activeReserveProduct = RESERVE_PRODUCTS[productKey] ? productKey : 'columna';
  syncReserveModalCopy(activeReserveProduct);
  reserveStatus.className = 'reserve-status';
  reserveStatus.textContent = '';
  reserveSubmit.disabled = false;
  reserveSubmit.textContent = I18N[currentLang]['reserve.submit'];
  reserveModal.classList.add('is-open');
  reserveModal.setAttribute('aria-hidden', 'false');
  const firstInput = document.getElementById('reserve-name');
  if (firstInput) setTimeout(() => firstInput.focus(), 60);
}

function closeReserveModal() {
  if (!reserveModal) return;
  reserveModal.classList.remove('is-open');
  reserveModal.setAttribute('aria-hidden', 'true');
}

if (openReserveBtn) {
  openReserveBtn.addEventListener('click', () => {
    closeLightbox();
    openReserveModal(lightboxReserveProduct || 'columna');
  });
}
document.querySelectorAll('[data-open-reserve]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const prod = btn.getAttribute('data-open-reserve') || 'columna';
    openReserveModal(prod);
  });
});
if (closeReserveBtn) closeReserveBtn.addEventListener('click', closeReserveModal);
if (reserveModal) {
  reserveModal.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserveModal();
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (legalModal && legalModal.classList.contains('is-open')) {
    closeLegal();
  } else if (reserveModal && reserveModal.classList.contains('is-open')) {
    closeReserveModal();
  } else if (contactModal && contactModal.classList.contains('is-open')) {
    closeContactModal();
  }
});

/* ---------- Contact modal (Iniciar proyecto / Solicitar demo) ---------- */
const contactModal = document.getElementById('contact-modal');
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const contactSubmit = document.getElementById('contact-submit');
const contactTitle = document.getElementById('contact-title');
const contactTypeSelect = document.getElementById('contact-type');
const closeContactBtn = document.getElementById('contact-close');

function openContactModal(preset = 'proyecto') {
  if (!contactModal) return;
  setMobileNavOpen(false);
  const dict = I18N[currentLang] || I18N.es;
  const isDemo = preset === 'demo';
  if (contactTitle) {
    const key = isDemo ? 'contact.titleDemo' : 'contact.title';
    contactTitle.setAttribute('data-i18n', key);
    contactTitle.textContent = dict[key];
  }
  if (contactTypeSelect && isDemo) {
    contactTypeSelect.value = 'Demo prometeOS & localIDE';
  }
  if (contactStatus) {
    contactStatus.className = 'reserve-status';
    contactStatus.textContent = '';
  }
  if (contactSubmit) {
    contactSubmit.disabled = false;
    contactSubmit.textContent = dict['contact.submit'];
  }
  contactModal.classList.add('is-open');
  contactModal.setAttribute('aria-hidden', 'false');
  const firstInput = document.getElementById('contact-name');
  if (firstInput) setTimeout(() => firstInput.focus(), 60);
}

function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove('is-open');
  contactModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-open-contact]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const preset = btn.getAttribute('data-open-contact') || 'proyecto';
    openContactModal(preset);
  });
});
if (closeContactBtn) closeContactBtn.addEventListener('click', closeContactModal);
if (contactModal) {
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContactModal();
  });
}

async function submitToWeb3Forms(formEl, meta) {
  const raw = Object.fromEntries(new FormData(formEl));
  if (raw._honey) return { success: true };
  delete raw._honey;

  const payload = {
    access_key: COLUMNA_CONFIG.web3formsKey,
    from_name: 'azdisseny.com',
    replyto: raw.email || '',
    botcheck: false,
    ...meta,
    ...raw,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), COLUMNA_CONFIG.formTimeoutMs);
  try {
    const res = await fetch(COLUMNA_CONFIG.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success !== true) {
      throw new Error(data.message || 'HTTP ' + res.status);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = I18N[currentLang] || I18N.es;
    contactSubmit.disabled = true;
    contactSubmit.textContent = dict['reserve.sending'];
    contactStatus.className = 'reserve-status';
    contactStatus.textContent = '';
    let sent = false;
    try {
      const tipo = contactTypeSelect ? contactTypeSelect.value : 'Web';
      await submitToWeb3Forms(contactForm, {
        subject: `Nuevo proyecto (${tipo}) — azdisseny.com`,
        origen: 'Formulario de contacto azdisseny.com',
        idioma: currentLang,
      });
      sent = true;
      contactStatus.textContent = dict['contact.success'];
      contactStatus.classList.add('is-success');
      contactForm.reset();
    } catch (err) {
      contactStatus.textContent = dict['contact.error'];
      contactStatus.classList.add('is-error');
    } finally {
      contactSubmit.disabled = sent;
      contactSubmit.textContent = dict['contact.submit'];
    }
  });
}

if (reserveForm) {
  reserveForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = I18N[currentLang] || I18N.es;
    const prod = RESERVE_PRODUCTS[activeReserveProduct] || RESERVE_PRODUCTS.columna;
    reserveSubmit.disabled = true;
    reserveSubmit.textContent = dict['reserve.sending'];
    reserveStatus.className = 'reserve-status';
    reserveStatus.textContent = '';
    let sent = false;
    try {
      await submitToWeb3Forms(reserveForm, {
        subject: prod.subject,
        producto: prod.product,
        tipo: 'Reserva sin cobro online ni compromiso de compra',
        idioma: currentLang,
      });
      sent = true;
      reserveStatus.textContent = dict['reserve.success'];
      reserveStatus.classList.add('is-success');
      reserveForm.reset();
    } catch (err) {
      reserveStatus.textContent = dict['reserve.error'];
      reserveStatus.classList.add('is-error');
    } finally {
      reserveSubmit.disabled = sent;
      reserveSubmit.textContent = dict['reserve.submit'];
    }
  });
}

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
   THREE.JS STAGE (DEFERRED LOAD + GRACEFUL NO-WEBGL FALLBACK)
   ========================================================= */
let stage3D = null;
let webglActive = false;

function hasWebGLSupport() {
  try {
    const probe = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

async function initWebGLStage() {
  if (!canvas || !hasWebGLSupport()) {
    document.body.classList.add('no-webgl');
    return;
  }

  try {
    const [THREE, envMod] = await Promise.all([
      import('three'),
      import('three/addons/environments/RoomEnvironment.js'),
    ]);
    const { RoomEnvironment } = envMod;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const isInitialMobile = window.innerWidth < 1024;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isInitialMobile ? 1.75 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f4f3ef');

    const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.08, isInitialMobile ? 8.8 : 7.6);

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
       SCULPTURAL 3D YIN-YANG LIQUID ORB (GLSL · CRISP fwidth AA)
       ========================================================= */
    function createYinYangOrb() {
      const detail = isInitialMobile ? 28 : 48;
      const geo = new THREE.IcosahedronGeometry(1.18, detail);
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

          // Screen-space derivative antialiasing: razor-sharp at any scale (60px to 4K)
          float aaSide = max(fwidth(side) * 1.15, 0.0025);
          float aaTop = max(fwidth(dTop) * 1.15, 0.0025);
          float aaBot = max(fwidth(dBot) * 1.15, 0.0025);

          float whiteMask = smoothstep(-aaSide, aaSide, side);
          whiteMask = max(whiteMask, 1.0 - smoothstep(0.45 - aaTop, 0.45 + aaTop, dTop));
          whiteMask = min(whiteMask, smoothstep(0.45 - aaBot, 0.45 + aaBot, dBot));

          float dotTop = 1.0 - smoothstep(0.132 - aaTop, 0.132 + aaTop, dTop);
          float dotBot = 1.0 - smoothstep(0.132 - aaBot, 0.132 + aaBot, dBot);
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
          float spec1 = pow(max(dot(N, H1), 0.0), 86.0);
          float spec2 = pow(max(dot(N, H2), 0.0), 34.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

          vec3 whiteCol = vec3(0.955, 0.95, 0.93) * (0.58 + 0.48 * diff1 + 0.16 * diff2);
          whiteCol += vec3(1.0) * spec1 * 0.78;
          whiteCol = mix(whiteCol, vec3(0.84, 0.85, 0.88), fresnel * 0.35);

          vec3 blackCol = vec3(0.030, 0.034, 0.045) * (0.52 + 0.88 * diff1 + 0.35 * diff2);
          blackCol += vec3(0.95, 0.97, 1.0) * spec1 * 1.22;
          blackCol += vec3(0.55, 0.62, 0.75) * spec2 * 0.35;
          blackCol += vec3(0.42, 0.45, 0.52) * fresnel * 0.68;

          float seam = 4.0 * whiteMask * (1.0 - whiteMask);
          vec3 color = mix(blackCol, whiteCol, whiteMask);
          color += vec3(0.58, 0.61, 0.68) * seam * (0.06 + fresnel * 0.16);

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

            float aaEdge = max(fwidth(dist) * 1.6, 0.006);
            float mask = 1.0 - smoothstep(radius - aaEdge, radius + aaEdge, dist);
            float rim = smoothstep(radius - 0.042, radius - aaEdge, dist) * mask * (1.0 - uProgress);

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
      const count = isInitialMobile ? 42 : 80;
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

    stage3D = {
      renderer,
      scene,
      camera,
      orbGroup,
      contactShadow,
      yinYang,
      eclipseOverlay,
      zeroGParticles,
      firstFrameRendered: false,
    };
    webglActive = true;
    onResize();
  } catch (err) {
    document.body.classList.add('no-webgl');
  }
}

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
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return r.top + sy + r.height * 0.5 - vh * 0.5;
  };
  const eclipseRect = sections.eclipse.getBoundingClientRect();
  const eclipseTop = eclipseRect.top + sy;
  const surfrackMark = Math.max(1, centerOf(sections.surfrack));
  const rocaMark = Math.max(surfrackMark + 1, centerOf(sections.roca));
  const boletMark = Math.max(rocaMark + 1, centerOf(sections.bolet));
  const navalMark = Math.max(boletMark + 1, centerOf(sections.naval));
  const eclipseApproachMark = collectionSection
    ? Math.max(navalMark + 1, eclipseTop - vh)
    : navalMark + 1;
  const eclipseCenterMark = Math.max(
    eclipseApproachMark + 1,
    eclipseTop + eclipseRect.height * 0.5 - vh * 0.5
  );
  return {
    hero: 0,
    surfrack: surfrackMark,
    roca: rocaMark,
    bolet: boletMark,
    naval: navalMark,
    eclipseApproach: eclipseApproachMark,
    eclipseCenter: eclipseCenterMark,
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
  if (y <= m.eclipseApproach) return 4;
  if (y <= m.eclipseCenter) return 4 + clamp((y - m.eclipseApproach) / Math.max(1, m.eclipseCenter - m.eclipseApproach), 0, 1);
  return 5;
}

function onResize() {
  if (!stage3D) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  stage3D.camera.aspect = w / h;
  stage3D.camera.position.z = w < 1024 ? 8.8 : 7.6;
  stage3D.camera.updateProjectionMatrix();
  stage3D.renderer.setSize(w, h);
  stage3D.eclipseOverlay.uniforms.uAspect.value = w / h;
}
window.addEventListener('resize', onResize);

/* Smooth waypoint interpolation for the guiding 3D Yin-Yang orb across chapters */
function sampleOrbPose(stage, isMobile, viewportH) {
  // Adaptive Hero Y/scale so the sphere never collides with the headline on short viewports (1280x720 or iPhone 390x664)
  const isShortDesktop = !isMobile && viewportH <= 760;
  const isShortMobile = isMobile && viewportH <= 740;

  const desk = [
    [0.0, isShortDesktop ? 0.24 : 0.08, isShortDesktop ? 0.90 : 1.04],
    [-0.58, 1.48, 0.19],
    [0.47, 1.48, 0.19],
    [-0.65, 1.48, 0.19],
    [0.47, 1.48, 0.19],
    [0.0, 0.0, 1.35],
  ];
  const mob = [
    [0.0, isShortMobile ? 0.86 : 0.68, isShortMobile ? 0.72 : 0.82],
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
   COLLECTION & APPS REELS · SCROLL-LINKED 3D COVERFLOW
   ========================================================= */
const reelStates = {
  collection: { progress: 0, activeIdx: -1 },
  apps: { progress: 0, activeIdx: -1 },
};

function stepReel(state, sectionEl, stageEl, trackEl, nodes, delta) {
  if (!sectionEl || !stageEl || !trackEl || !nodes.length) return;
  const currentIdx = state.activeIdx < 0 ? 0 : state.activeIdx;
  const targetIdx = clamp(currentIdx + delta, 0, nodes.length - 1);
  if (targetIdx === currentIdx) return;
  const behavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (window.innerWidth <= 768) {
    const card = nodes[targetIdx].card;
    const cardCenter = trackEl.offsetLeft + card.offsetLeft + card.offsetWidth * 0.5;
    const targetScrollLeft = Math.max(0, cardCenter - stageEl.clientWidth * 0.5);
    stageEl.scrollTo({ left: targetScrollLeft, behavior });
  } else {
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    const targetProgress = targetIdx / Math.max(1, nodes.length - 1);
    window.scrollTo({ top: sectionTop + travel * targetProgress, behavior });
  }
}

if (collectionPrevBtn) {
  collectionPrevBtn.addEventListener('click', () =>
    stepReel(reelStates.collection, collectionSection, collectionStage, collectionTrack, collectionCardNodes, -1)
  );
}
if (collectionNextBtn) {
  collectionNextBtn.addEventListener('click', () =>
    stepReel(reelStates.collection, collectionSection, collectionStage, collectionTrack, collectionCardNodes, 1)
  );
}
if (appsPrevBtn) {
  appsPrevBtn.addEventListener('click', () =>
    stepReel(reelStates.apps, appsSection, appsStage, appsTrack, appsCardNodes, -1)
  );
}
if (appsNextBtn) {
  appsNextBtn.addEventListener('click', () =>
    stepReel(reelStates.apps, appsSection, appsStage, appsTrack, appsCardNodes, 1)
  );
}

function updateReelInstance(state, sectionEl, stageEl, trackEl, progressEl, counterEl, prevBtn, nextBtn, nodes, dt) {
  if (!sectionEl || !stageEl || !trackEl || !nodes.length) return;
  const count = nodes.length;
  const totalStr = String(count).padStart(2, '0');
  const stageW = stageEl.clientWidth;
  if (stageW <= 0) return;

  if (prefersReducedMotion) {
    if (progressEl) progressEl.style.width = '100%';
    if (counterEl) counterEl.textContent = `01 / ${totalStr}`;
    return;
  }

  const isTouchCarousel = window.innerWidth <= 768;
  const trackOffset = trackEl.offsetLeft;
  let progress = 0;
  let closestIdx = 0;
  let closestAbs = Infinity;

  if (isTouchCarousel) {
    const maxScroll = Math.max(1, stageEl.scrollWidth - stageW);
    progress = clamp(stageEl.scrollLeft / maxScroll, 0, 1);
    const viewCenter = stageEl.scrollLeft + stageW * 0.5;
    nodes.forEach(({ card, btn }, i) => {
      const cardCenter = trackOffset + card.offsetLeft + card.offsetWidth * 0.5;
      const dist = clamp((cardCenter - viewCenter) / Math.max(1, stageW * 0.65), -1.2, 1.2);
      const absD = Math.abs(dist);
      if (absD < closestAbs) {
        closestAbs = absD;
        closestIdx = i;
      }
      const rotY = clamp(-dist * 14, -15, 15);
      const scale = lerp(1.0, 0.92, clamp(absD, 0, 1));
      btn.style.transform = `rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      btn.style.opacity = lerp(1.0, 0.72, clamp(absD - 0.2, 0, 1)).toFixed(3);
    });
  } else {
    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) return;
    const travel = Math.max(1, sectionEl.offsetHeight - vh);
    const rawProgress = clamp(-rect.top / travel, 0, 1);
    state.progress = lerp(state.progress, rawProgress, 1 - Math.exp(-9.0 * dt));
    progress = state.progress;

    const firstCard = nodes[0].card;
    const lastCard = nodes[count - 1].card;
    const startX = stageW * 0.5 - (trackOffset + firstCard.offsetLeft + firstCard.offsetWidth * 0.5);
    const endX = stageW * 0.5 - (trackOffset + lastCard.offsetLeft + lastCard.offsetWidth * 0.5);
    const translateX = lerp(startX, endX, progress);
    trackEl.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

    const stageCenter = stageW * 0.5;
    nodes.forEach(({ card, btn }, i) => {
      const cardCenter = trackOffset + card.offsetLeft + card.offsetWidth * 0.5 + translateX;
      const dist = clamp((cardCenter - stageCenter) / Math.max(1, stageW * 0.42), -1.5, 1.5);
      const absD = Math.abs(dist);
      if (absD < closestAbs) {
        closestAbs = absD;
        closestIdx = i;
      }
      const rotY = clamp(-dist * 24, -26, 26);
      const scale = lerp(1.0, 0.88, clamp(absD, 0, 1.15) / 1.15);
      const depthZ = -clamp(absD, 0, 1.2) * 44;
      const opacity = lerp(1.0, 0.62, clamp(absD - 0.12, 0, 1.1) / 1.1);
      btn.style.transform = `translate3d(0, 0, ${depthZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      btn.style.opacity = opacity.toFixed(3);
    });
  }

  if (progressEl) {
    progressEl.style.width = `${(progress * 100).toFixed(1)}%`;
  }
  if (closestIdx !== state.activeIdx) {
    state.activeIdx = closestIdx;
    nodes.forEach(({ card }, i) => {
      card.classList.toggle('is-active', i === closestIdx);
    });
    if (counterEl) {
      counterEl.textContent = `${String(closestIdx + 1).padStart(2, '0')} / ${totalStr}`;
    }
    if (prevBtn) prevBtn.disabled = closestIdx <= 0;
    if (nextBtn) nextBtn.disabled = closestIdx >= count - 1;
  }
}

function updateCollectionReel(dt) {
  updateReelInstance(
    reelStates.collection,
    collectionSection,
    collectionStage,
    collectionTrack,
    collectionProgressFill,
    collectionCounter,
    collectionPrevBtn,
    collectionNextBtn,
    collectionCardNodes,
    dt
  );
  updateReelInstance(
    reelStates.apps,
    appsSection,
    appsStage,
    appsTrack,
    appsProgressFill,
    appsCounter,
    appsPrevBtn,
    appsNextBtn,
    appsCardNodes,
    dt
  );
}

/* =========================================================
   ANIMATION LOOP (RUNS INDEPENDENTLY OF WEBGL)
   ========================================================= */
let lastFrameTime = performance.now();
let elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  if (document.hidden) {
    lastFrameTime = now;
    return;
  }

  const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0.001), 0.05);
  lastFrameTime = now;
  elapsed += dt;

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

  // Delay white headline reveal in "El giro" until dark ink covers the center
  if (eclipseStatement && !prefersReducedMotion) {
    if (webglActive) {
      const reveal = smoothstep(0.46, 0.82, eclipseT);
      eclipseStatement.style.opacity = reveal.toFixed(3);
      eclipseStatement.style.transform = `translate3d(0, ${((1 - reveal) * 18).toFixed(1)}px, 0)`;
    } else {
      eclipseStatement.style.opacity = '1';
      eclipseStatement.style.transform = 'none';
    }
  }

  // Rail & Nav active state
  const globalPct = clamp(rawScrollY / m.maxScroll, 0, 1);
  if (railFill) railFill.style.height = `${(globalPct * 100).toFixed(1)}%`;
  const activeAct = navEclipseT > 0.5 ? 5 : Math.round(clamp(navStage, 0, 4));
  if (railCode) railCode.textContent = `0${activeAct} / 05`;
  navButtons.forEach((b) => {
    const match = Number(b.dataset.act) === activeAct;
    if (match) b.classList.add('is-active');
    else b.classList.remove('is-active');
  });

  // Update 3D WebGL stage if available
  if (stage3D) {
    const isMobile = window.innerWidth < 1024;
    const vh = window.innerHeight;
    const fullyInDarkZone = eclipseT >= 0.995;

    // On mobile, pause WebGL rendering completely in the long dark Software/Apps section to save battery/heat
    if (isMobile && fullyInDarkZone && stage3D.firstFrameRendered) {
      if (canvas.style.visibility !== 'hidden') canvas.style.visibility = 'hidden';
    } else {
      if (canvas.style.visibility === 'hidden') canvas.style.visibility = 'visible';

      const pose = sampleOrbPose(stage, isMobile, vh);
      const idleBob = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.6) * 0.04;
      const showOrb = eclipseT < 0.88;

      stage3D.orbGroup.visible = showOrb;
      if (showOrb) {
        stage3D.orbGroup.position.set(
          pose.x + pointer.sx * 0.08,
          pose.y + idleBob - gravityPull * 0.16,
          0
        );
        stage3D.orbGroup.rotation.x = pointer.sy * 0.08 + gravityPull * 0.05;
        stage3D.orbGroup.rotation.y = pointer.sx * 0.12 + Math.sin(elapsed * 0.2) * 0.22;

        stage3D.yinYang.mesh.scale.setScalar(pose.scale * (1.0 + eclipseT * 0.45));
        stage3D.yinYang.uniforms.uTime.value = elapsed;
        stage3D.yinYang.uniforms.uGravity.value = gravityPull;
        stage3D.yinYang.uniforms.uDarkExpand.value = smoothstep(0.0, 0.55, eclipseT);
        stage3D.yinYang.uniforms.uOpacity.value = 1.0 - smoothstep(0.62, 0.88, eclipseT);
      }

      // Hero contact shadow fades out gracefully as orb lifts into companion mode
      const heroShadow = (1.0 - smoothstep(0.05, 0.55, stage)) * (1.0 - eclipseT);
      stage3D.contactShadow.visible = heroShadow > 0.01;
      stage3D.contactShadow.material.opacity = 0.68 * heroShadow;

      // Fullscreen Liquid Ink Eclipse (A -> Z)
      stage3D.eclipseOverlay.uniforms.uProgress.value = eclipseT;
      stage3D.eclipseOverlay.uniforms.uTime.value = elapsed * 0.35;

      // Zero-G Particles in Dark Digital World
      stage3D.zeroGParticles.uniforms.uOpacity.value = smoothstep(0.55, 0.95, eclipseT);
      stage3D.zeroGParticles.uniforms.uTime.value = elapsed * 0.32;
      stage3D.zeroGParticles.points.rotation.y = pointer.sx * 0.03;
      stage3D.zeroGParticles.points.rotation.x = pointer.sy * 0.02;

      stage3D.renderer.render(stage3D.scene, stage3D.camera);

      if (!stage3D.firstFrameRendered) {
        stage3D.firstFrameRendered = true;
        document.body.classList.add('has-webgl');
        canvas.classList.add('is-ready');
      }
    }
  }

  // Subtle depth parallax on large editorial photographs
  updateCollectionReel(dt);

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
}

requestAnimationFrame(animate);
initWebGLStage();
