// Página del desarrollador en la App Store (todas las apps juntas). Sin país
// en la ruta: Apple redirige a la tienda de cada visitante.
export const APP_STORE_DEVELOPER_URL =
  "https://apps.apple.com/developer/id1617442259";

// `appleId` es la clave que enlaza cada app con la App Store. Con él,
// `npm run store` (scripts/fetch-store-meta.mjs) descarga precio, valoraciones
// y capturas OFICIALES a src/data/store-meta.json, y `src/data/store.js` las
// fusiona con lo de aquí. Regla: si una app tiene ficha en la tienda, la web
// dice "Disponible" y enlaza — la web no vuelve a decir "Próximamente" de
// algo que está a la venta.
export const APP_STORE_PORTFOLIO_URL = APP_STORE_DEVELOPER_URL;

export const BRAND_SLOGAN = "Tu Doctor musical";

export const apps = [
  {
    slug: "tuner",
    appleId: 6770253477,
    name: "iDoctor TunerPro",
    tagline: "Afinación precisa en un universo de frecuencias.",
    status: "Disponible",
    description:
      "iDoctor TunerPro es un afinador multiinstrumento para músicos que quieren precisión, sencillez y cero distracciones. Afina 13 instrumentos —guitarra, guitarra de 12 cuerdas, bajo de 4 y 5 cuerdas, ukelele, guitalele, mandolina, violín, tres cubano, requinto, bandurria y banjo de 4 y 5 cuerdas— en afinación estándar o alternativa (Drop D, medio tono abajo, Open G, Open D, DADGAD…). Con cuatro modos de afinación y cejilla por trastes: eliges el traste y el afinador recalcula cada cuerda, para afinar el instrumento tal y como lo vas a tocar. El micrófono solo analiza frecuencias: nada se graba ni sale del iPhone. Sin anuncios, sin suscripción y sin compras dentro de la app: pagas una vez y es tuyo.",
    features: [
      "13 instrumentos: de la guitarra y el bajo al tres cubano, la bandurria o el banjo",
      "Afinaciones alternativas: Drop D, medio tono abajo, Open G, Open D, DADGAD…",
      "Cejilla por trastes: el afinador recalcula cada cuerda del traste 1 al 12",
      "Cuatro modos: galga digital de colores, medidor en cents, aguja analógica y de oído",
      "Indicadores fluidos que se deslizan hacia la nota, sin saltos",
      "En castellano, inglés, francés y alemán",
      "El audio no se graba ni se envía: solo se analizan frecuencias",
      "Sin anuncios, sin suscripción y sin compras dentro de la app",
    ],
    audience:
      "Guitarristas, bajistas, cantantes, profesores, músicos de directo y estudiantes.",
    appStoreUrl: "https://apps.apple.com/app/id6770253477",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "Gauge",
    accent: "cyan",
  },
  {
    slug: "metronome",
    appleId: 6772919575,
    name: "iDoctor Metronome Pro",
    tagline: "El pulso de la galaxia, en la palma de tu mano.",
    status: "Disponible",
    description:
      "iDoctor Metronome Pro es un metrónomo profesional para músicos que necesitan precisión, control y una interfaz visual potente, con app nativa para Apple Watch: el tempo va contigo en la muñeca, sin sacar el iPhone. Está pensado para practicar, ensayar, estudiar ritmos complejos y tocar en directo con un tempo sólido.",
    features: [
      "App nativa para Apple Watch, también sin el iPhone cerca",
      "Tap Tempo en el iPhone y en el reloj, con confirmación háptica",
      "Rango amplio de BPM, compases configurables y subdivisiones",
      "Sonidos distintos para acento, pulso y subdivisión",
      "LEDs visuales sincronizados y primer tiempo bien marcado",
      "Presets musicales de tempo",
      "En 7 idiomas: castellano, inglés, francés, alemán, italiano, hindi y chino",
      "Interfaz oscura, clara y visible en el escenario",
    ],
    audience:
      "Bateristas, guitarristas, bajistas, pianistas, profesores, estudiantes y bandas.",
    appStoreUrl: "https://apps.apple.com/app/id6772919575",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "Timer",
    accent: "violet",
  },
  {
    slug: "beatbuddy-assistant",
    appleId: 6788465334,
    name: "iDoctor Beatbuddy Assistant",
    tagline: "El radar rítmico de tu BeatBuddy.",
    status: "Disponible",
    description:
      "iDoctor Beatbuddy Assistant analiza cualquier canción y te dice exactamente qué patrón de tu pedal BeatBuddy 2 usar para tocarla en directo. Detecta el BPM, el groove y el compás en el propio iPhone en segundos, compara con los 267 patrones del catálogo del pedal y, si conectas tu clave de Claude, la IA afina la recomendación con criterio musical y consejos de directo. Se acabó probar patrones a ciegas en mitad del ensayo: eliges la canción, y el pedal ya sabe qué tocar.",
    features: [
      "Análisis de BPM, groove y feel en tu iPhone (sin servidores, sin esperas)",
      "Detección de hi-hat en corcheas o semicorcheas, swing y compás ternario",
      "Ranking de patrones del catálogo BeatBuddy 2 con puntuación explicada",
      "Números MIDI exactos (MSB · LSB · PC) para marcar el patrón en el pedal",
      "Refinado con IA (Claude) usando tu propia clave: género real y consejos para el directo",
      "Re-análisis con IA sin volver a abrir el archivo de audio",
      "Historial con búsqueda, ordenación y copia de seguridad automática en iCloud",
      "Disponible en español, inglés, francés y alemán",
      "Interfaz oscura profesional pensada para el escenario",
    ],
    audience:
      "Músicos que tocan en directo con el pedal BeatBuddy: cantautores, dúos, one-man-bands y bandas sin batería.",
    appStoreUrl: "https://apps.apple.com/app/id6788465334",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "Drum",
    accent: "amber",
  },
  {
    slug: "capo",
    appleId: 6771513138,
    name: "iDoctor Capo Pro",
    tagline: "Transporta canciones como si movieras estrellas.",
    status: "Disponible",
    description:
      "iDoctor Capo Pro resuelve en segundos un problema de cada ensayo: la canción está en un tono incómodo, o el cantante la necesita más baja o más alta. Transporta los acordes por semitonos, calcula en qué traste poner la cejilla para tocar con posiciones abiertas y te propone la forma más cómoda de tocarla, en guitarra o en ukelele. Escribe la progresión (por ejemplo G – D – Em – C), elige el tono y copia el resultado. Funciona sin conexión, sin registro y sin anuncios.",
    features: [
      "Transposición de acordes por semitonos, al momento",
      "Calculadora de cejilla: en qué traste ponerla para tocar con posiciones abiertas",
      "Busca la forma más cómoda de tocar la canción",
      "Modo guitarra y modo ukelele",
      "Convierte progresiones enteras y copia el resultado",
      "Funciona sin conexión, sin registro y sin anuncios",
      "En castellano, inglés, chino, hindi y árabe",
    ],
    audience:
      "Guitarristas, cantantes, compositores, profesores y músicos de versiones.",
    appStoreUrl: "https://apps.apple.com/app/id6771513138",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "Guitar",
    accent: "sky",
  },
  {
    slug: "musicband",
    appleId: 6775728069,
    name: "iDoctor MusicBand Pro",
    displayName: "iDoctor MusicBand Pro",
    tagline: "El centro de mando de tu banda.",
    status: "Disponible",
    description:
      "iDoctor MusicBand es el centro de mando del directo, en iPad, iPhone y Mac: repertorio, setlists, agenda de conciertos y ensayos, y toda la banda dentro con su propio acceso. En el escenario, el Modo Show pinta letra y acordes a pantalla completa, con autoscroll, transposición, cejilla y anotaciones a lápiz; las pistas multipista salen por canales independientes —la música al PA, el click y las órdenes habladas a los in-ears— desde una nube propia que comparte toda la banda. Gobierna el rig con presets MIDI, TouchMIDI, el BeatBuddy, pedales AirTurn, botones Flic 2 o el Apple Watch. Y hay dos cosas que no hace ninguna otra: el Portal del Músico, una web donde cada miembro de la banda consulta sus conciertos, ensayos, setlists y letras aunque no tenga un iPhone; y el Concierto Interactivo, con el público votando por QR la siguiente canción en el bolo, o el repertorio días antes desde un enlace en tus redes. La app se descarga gratis y las funciones Pro van por suscripción, con 14 días de prueba.",
    features: [
      "Portal del Músico: cada músico ve conciertos, setlists y letras desde la web, sin iPhone",
      "Concierto Interactivo: el público vota por QR en el bolo, o días antes desde un enlace",
      "Invita a tu banda con un enlace o un QR: cada músico con su propio acceso",
      "Setlists con duración real, descansos, bloques y temas enlazados",
      "En iPad, iPhone y Mac, en castellano, inglés, francés y alemán",
      "PRO: Modo Show con letra, acordes, autoscroll, transposición y cejilla",
      "PRO: pistas multipista con click y órdenes a los in-ears, en la nube de la banda",
      "PRO: MIDI, TouchMIDI y BeatBuddy, con pedales AirTurn, Flic 2 o el Apple Watch",
    ],
    audience:
      "Bandas, grupos de versiones, orquestas, músicos de directo y directores musicales.",
    // ENLACES PROPIOS (19-09-2026, petición de Juan: «que el link sea más
    // fácil de encontrar»). La web hablaba del Portal del Músico sin enlazarlo.
    links: [
      {
        label: "Abrir el Portal del Músico",
        href: "https://idoctormusicband.web.app/musicos/",
        description: "La web donde tu banda ve conciertos, ensayos, setlists y letras. Entra con el nombre y la contraseña que te dio el gestor, o con tu Google.",
      },
    ],
    note:
      "¿Solo quieres probarla? iDoctor MusicBand se descarga gratis y te deja montar tu repertorio, tus setlists y tu agenda sin pagar nada.",
    appStoreUrl: "https://apps.apple.com/app/id6775728069",
    // SUSCRIPCIÓN (2026-08-19): la app se descarga gratis; las funciones Pro
    // van por suscripción. Este bloque lo pintan la web y las páginas SEO, y
    // debe decir LO MISMO que la ficha de la App Store — es lo que Apple exige
    // (guía 3.1.2) y lo que el usuario espera leer antes de suscribirse.
    subscription: {
      intro:
        "iDoctor MusicBand Pro se descarga gratis: te registras, creas tu banda y empiezas. Las funciones Pro (Modo Show, stems, MIDI, IA…) van por suscripción, con 14 días de prueba gratis.",
      plans: [
        { name: "Mensual", price: "3,99 €/mes" },
        { name: "Anual", price: "44,99 €/año", note: "14 días de prueba gratis" },
      ],
      points: [
        "La suscripción se renueva automáticamente salvo que la canceles al menos 24 horas antes de que acabe el periodo en curso.",
        "El pago se carga a tu cuenta de Apple al confirmar la compra, y la renovación se cobra en las 24 horas previas al final de cada periodo.",
        "Puedes gestionarla o cancelarla cuando quieras en los Ajustes de tu Apple ID; al cancelar conservas el acceso hasta que termine el periodo ya pagado.",
        "Es una sola suscripción por banda: los músicos que des de alta entran con su nombre y contraseña, sin pagar cada uno lo suyo.",
        "Si la suscripción caduca no pierdes nada: tus canciones, setlists y conciertos siguen ahí y puedes seguir consultándolos; para volver a editarlos, reactívala.",
        "Precios de España. En tu país verás el equivalente en tu moneda, en la propia App Store.",
      ],
      eulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
      eulaLabel: "Términos de uso (EULA)",
      privacyPath: "privacidad/",
      privacyLabel: "Política de privacidad",
    },
    screenshot: "/screenshots/musicband-1.webp",
    // Capturas locales de respaldo: en cuanto `npm run store` traiga las
    // oficiales de la ficha, mandan las de la tienda.
    screenshots: [
      "/screenshots/musicband-1.webp",
      "/screenshots/musicband-2.webp",
      "/screenshots/musicband-3.webp",
      "/screenshots/musicband-4.webp",
    ],
    ogImage: "/screenshots/musicband-og.jpg",
    iconImage: "/icons/musicband.png",
    icon: "ListMusic",
    accent: "magenta",
  },
  {
    slug: "livestems",
    appleId: 6785842131,
    name: "iDoctor Live Stems",
    tagline: "El control de misión de tu directo.",
    status: "Disponible",
    description:
      "iDoctor Live Stems convierte tu iPad o iPhone en un reproductor multipista de escenario para bandas que tocan con backing tracks. Hasta 6 stems perfectamente sincronizados, mixer tipo consola y routing multicanal USB-C: el click y las órdenes a los in-ears de la banda, la base al público. Graba tus propias órdenes de voz sincronizadas con cada canción y edítalas en un editor de audio integrado.",
    features: [
      "Hasta 6 stems sincronizados al sample",
      "Mixer tipo consola con faders, VU y salidas independientes",
      "Routing multicanal real por USB-C (click solo a los in-ears)",
      "Pista de órdenes grabada por ti, con editor de audio completo",
      "Marcadores de sección, loop A-B y letra en pantalla",
      "Tono y tempo en tiempo real, recordados por canción",
      "Setlists, medleys encadenados y pedalera MIDI",
      "Preflight: verifica stems, canales y batería antes de salir",
      "Diseño oscuro de escenario, en iPad, iPhone y Mac",
    ],
    audience:
      "Bandas con backing tracks, cantantes solistas con secuencias, grupos de versiones, teclistas-directores musicales y técnicos de directo.",
    appStoreUrl: "https://apps.apple.com/app/id6785842131",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "AudioLines",
    accent: "cyan",
  },
  {
    slug: "vocal-warmup",
    appleId: 6774223047,
    name: "iDoctor Vocal WarmUp",
    displayName: "iDoctor Vocal WarmUp",
    tagline: "Calienta la voz antes de cantar, guiado al piano.",
    status: "Disponible",
    description:
      "Tu voz necesita calentarse antes de cantar, igual que tus músculos antes de correr. iDoctor Vocal WarmUp guía tu calentamiento con piano y micrófono, con ejercicios adaptados a tu tesitura, en 5, 10 o 15 minutos. Elige tu tipo de voz o deja que la app lo estime con un test de dos notas, y observa tu onda en el osciloscopio en tiempo real: cuando la nota es limpia y estable, la onda se mantiene fija. Sin suscripción, sin anuncios y sin conexión.",
    features: [
      "Tres rutinas guiadas: rápida (5 min), completa (10 min) e intensiva (15 min)",
      "Hasta 8 ejercicios clásicos: notas sostenidas, escalas, arpegios, quintas y octavas",
      "El piano sube por semitonos y trabaja todo tu rango de forma progresiva",
      "Ejercicios adaptados a tu tesitura: soprano, mezzo, contralto, tenor, barítono o bajo",
      "Test de dos notas que estima tu perfil vocal de forma orientativa",
      "Osciloscopio en tiempo real para entrenar estabilidad y afinación",
      "Sin suscripción, sin anuncios y sin compras dentro de la app",
      "Funciona sin conexión; el micrófono se procesa solo en tu dispositivo",
    ],
    audience:
      "Cantantes, coristas, profesores de canto, actores de doblaje, locutores, guitarristas que cantan y cualquiera que use la voz.",
    note: "La estimación del tipo vocal es orientativa: no sustituye la valoración de un profesor de canto.",
    appStoreUrl: "https://apps.apple.com/app/id6774223047",
    screenshot: null, // capturas oficiales vía store-meta (npm run store)
    icon: "MicVocal",
    accent: "violet",
  },
];

export const ecosystemPoints = [
  "Afinar con precisión",
  "Practicar con tempo perfecto",
  "Transportar canciones con cejilla",
  "Organizar repertorios y conciertos",
  "Preparar ensayos",
  "Ayudar a cantantes a encontrar su rango y tesitura",
  "Tocar en directo con stems sincronizados y click a los in-ears",
];

export const audiences = [
  {
    label: "Guitarristas",
    icon: "Guitar",
    text: "Transporte, cejilla, afinación y control para tocar con seguridad.",
  },
  {
    label: "Bajistas",
    icon: "AudioLines",
    text: "Precisión de frecuencia y pulso sólido para sostener la banda.",
  },
  {
    label: "Cantantes",
    icon: "MicVocal",
    text: "Herramientas para encontrar una zona vocal cómoda e inspiradora.",
  },
  {
    label: "Bateristas",
    icon: "Timer",
    text: "Tempo claro, acentos visibles y práctica rítmica con intención.",
  },
  {
    label: "Bandas",
    icon: "Users",
    text: "Setlists, ensayos y conciertos organizados desde un mismo panel.",
  },
  {
    label: "Bandas con backing tracks",
    icon: "AudioLines",
    text: "Stems sincronizados, click a los in-ears y órdenes grabadas: el directo, bajo control.",
  },
  {
    label: "Profesores de música",
    icon: "GraduationCap",
    text: "Recursos directos para explicar afinación, tempo y tonalidad.",
  },
  {
    label: "Estudiantes",
    icon: "BookOpen",
    text: "Apps limpias para practicar mejor, sin ruido ni distracciones.",
  },
  {
    label: "Músicos de directo",
    icon: "Headphones",
    text: "Diseño oscuro, lectura rápida y decisiones claras sobre el escenario.",
  },
  {
    label: "Compositores",
    icon: "Sparkles",
    text: "Tecnología musical al servicio de la inspiración y la creación.",
  },
];

export const roadmap = [
  "iDoctor Tuner Pro",
  "iDoctor Metronome Pro",
  "iDoctor Capo Pro",
  "iDoctor MusicBand",
  "iDoctor Live Stems",
  "iDoctor Vocal WarmUp",
  "Nuevas herramientas para músicos",
];
