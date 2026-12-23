// Videos reales y YouTube Shorts de WoW Forever del canal @daftplay-1
// Orden cronologico: el #1 es el video recien subido (TOP_VIDEO)

export const RECENT_VIDEOS = [
  {
    youtubeId: 'zThXCgg2URk',
    title: 'Esto es lo que Blizzard DESTRUYÓ en 2009... y WoW Forever lo trae de VUELTA',
    publishedLabel: 'Recién subido',
    category: 'Especial WoW Forever',
    isTop: true,
    summary: 'Análisis a fondo de la filosofía de diseño clásica que Blizzard eliminó en 2009 y cómo WoW Forever la recupera en su mundo abierto, mazmorras nuevas y progresión del 1 al 60.',
    actions: [
      { type: 'consumes', label: '🧪 Probar Consumibles 1–60' },
      { type: 'dungeons', label: '⚔ Ver las 34 Mazmorras' }
    ]
  },
  {
    youtubeId: 'blrOiJqU1uo',
    title: 'Guerrero DPS 1–60 en WoW: Forever (Horda y Alianza)',
    publishedLabel: 'Hace 2 días',
    category: 'Guía de clase',
    clase: 'Guerrero',
    summary: 'Por qué Furia doble arma falla del 10 al 39, cómo usar Lanzazo para generar +15 de ira y romper escudos, combo de Golpes de barrido + Torbellino y transición a Furia al 60.',
    actions: [
      { type: 'guide', target: 'orco-guerrero-armas', label: 'Guía Horda (Armas) →' },
      { type: 'guide', target: 'humano-guerrero-armas', label: 'Guía Alianza (Armas) →' }
    ]
  },
  {
    youtubeId: 'Eo1AR3ixMyc',
    title: 'Por qué las MACROS FALLAN en WoW Forever',
    publishedLabel: 'Hace 5 días',
    category: 'Herramienta ES/EN',
    summary: 'Qué rompe las macros cuando las copias en otro idioma y cómo dejar listas las 5 macros universales en español o inglés en un solo clic.',
    actions: [
      { type: 'macros', label: '⌨ Copiar 5 Macros ES/EN →' }
    ]
  },
  {
    youtubeId: 'Kn6Q2Wl9XEA',
    title: 'PALADÍN PROTECCIÓN 1–60 en WoW: Forever (ALIANZA) | Maná Infinito, 80% Amenaza y 0 Cola',
    publishedLabel: 'Hace 6 días',
    category: 'Guía de clase',
    clase: 'Paladín',
    summary: 'Build 12/31/8 de Maná Infinito con Furia justa al 80 %, Sentencia funcionando como Provocar y ruta completa por las 34 mazmorras sin esperar cola.',
    actions: [
      { type: 'guide', target: 'humano-paladin-prot', label: 'Humano Protección →' },
      { type: 'guide', target: 'enano-paladin', label: 'Enano Protección →' }
    ]
  },
  {
    youtubeId: 'SMzyu6Qf8os',
    title: 'WoW Está Viviendo EXACTAMENTE Lo que Temía BLIZZARD',
    publishedLabel: 'Hace 7 días · 9.8K vistas',
    category: 'Análisis WoW Forever',
    summary: 'Qué está pasando con la población real, la economía y el ritmo de juego de WoW Forever frente al WoW moderno.',
    actions: [
      { type: 'hotfixes', label: '⚡ Ver cambios de Forever →' }
    ]
  },
  {
    youtubeId: 'izIBlEAZbn4',
    title: 'Guía PÍCARO 1-60 WoW Forever: La Build que Rompe el Parche, Mejor Raza y Oro',
    publishedLabel: 'Hace 7 días · 2.6K vistas',
    category: 'Guía de clase',
    clase: 'Pícaro',
    tiktokUrl: 'https://vt.tiktok.com/ZSGfFsEvx/',
    summary: 'Build de Combate 1–60, comparación entre razas (incluidos Gnomo, No-Muerto y Humano), macros bilingües y rutas de oro en mundo abierto.',
    actions: [
      { type: 'guide', target: 'gnomo-picaro', label: 'Gnomo Combate →' },
      { type: 'guide', target: 'nomuerto-picaro', label: 'No-Muerto →' },
      { type: 'guide', target: 'humano-picaro', label: 'Humano →' }
    ]
  },
  {
    youtubeId: 'TgdjpFztkTQ',
    title: '¡NO TIRES TU ORO! 5 Reglas antes de las Bandas de WoW Forever',
    publishedLabel: 'Hace 2 semanas',
    category: 'Economía y Bandas',
    summary: 'Cómo preparar consumibles, elixires de 1 hora y muebles de acampada sin quemar tu oro antes de entrar a banda.',
    actions: [
      { type: 'consumes', label: '🧪 Calculadora Consumibles →' }
    ]
  },
  {
    youtubeId: 'To8wDXnnwDs',
    title: 'GUÍA DEFINITIVA MAGO FARM AoE (1–60) SIN VENTISCA · WoW: Forever',
    publishedLabel: 'Hace 2 semanas · 3.8K vistas',
    category: 'Guía de clase',
    clase: 'Mago',
    tiktokUrl: 'https://vt.tiktok.com/ZSsvW7Vux/',
    summary: 'Ruta probada en cliente real sin Ventisca: Arcano 10–25, reset a Escarcha al 26, combo Fogonazo + Cono de frío y 7 mapas marcados.',
    actions: [
      { type: 'guide', target: 'trol-mago-aoe', label: 'Trol Mago AoE →' },
      { type: 'guide', target: 'gnomo-mago-aoe', label: 'Gnomo Mago AoE →' }
    ]
  },
  {
    youtubeId: '-3sR6edRqqk',
    title: 'WoW Forever Update 1 Dic 2026: +50% vida, +20% daño afuera, 6 clases y botín grupal en Stratholme',
    publishedLabel: 'Hace 2 semanas',
    category: 'Update Oficial',
    summary: 'Resumen completo de los cambios grandes del 1 de diciembre: ajuste de clases, pociones de sanación al +25 % y cambios en mazmorras.',
    actions: [
      { type: 'hotfixes', label: '⚡ Abrir Hotfixes →' }
    ]
  },
  {
    youtubeId: 'R1bkzV9P_ns',
    title: 'Guía No-Muerto Sacerdote Sombras 1-60 | WoW Forever',
    publishedLabel: 'Hace 3 semanas',
    category: 'Guía de clase',
    clase: 'Sacerdote',
    summary: 'Subida fluida con varita, Conexión espiritual, talentos de Sombras 13/0/38 y raciales de No-Muerto para sobrevivir en PvE y PvP.',
    actions: [
      { type: 'guide', target: 'nomuerto-sacerdote-sombras', label: 'Abrir guía Sombras →' }
    ]
  },
  {
    youtubeId: 'iOIpbCkNRkI',
    title: 'Guía TAUREN DRUIDA FERAL 1-60 | WoW Forever (el truco del oso, talentos y oro)',
    publishedLabel: 'Hace 4 semanas · 7.8K vistas',
    category: 'Guía de clase',
    clase: 'Druida',
    summary: 'Cómo encadenar pulls sin beber usando forma de gato y oso, talentos 0/50/1 y trucos reales de farmeo.',
    actions: [
      { type: 'guide', target: 'tauren-druida-feral', label: 'Abrir guía Feral →' }
    ]
  },
  {
    youtubeId: 'Y0apcjlyS-M',
    title: 'Guía GNOMO MAGO ESCARCHA 1-60 | WoW Forever',
    publishedLabel: 'Hace 1 mes · 3.9K vistas',
    category: 'Guía de clase',
    clase: 'Mago',
    summary: 'Subida segura a un objetivo y packs pequeños en la Alianza usando Artista del escape y control de Escarcha.',
    actions: [
      { type: 'guide', target: 'gnomo-mago-escarcha', label: 'Abrir guía Escarcha →' }
    ]
  },
  {
    youtubeId: '1MEMQ_xQ7sE',
    title: 'Guía ORCO GUERRERO PROTECCIÓN 1-60 | WoW Forever',
    publishedLabel: 'Hace 1 mes · 4.8K vistas',
    category: 'Guía de clase',
    clase: 'Guerrero',
    summary: 'Talentos de tanque 0/5/46, generación de amenaza en área y macros de cambio de postura para mazmorras.',
    actions: [
      { type: 'guide', target: 'orco-guerrero-proteccion', label: 'Abrir guía Tanque →' }
    ]
  },
  {
    youtubeId: 'jiblV7RfWNU',
    title: 'Guía ORCO BRUJO AFLICCIÓN 1-60 | WoW Forever',
    publishedLabel: 'Hace 1 mes · 9.5K vistas',
    category: 'Guía de clase',
    clase: 'Brujo',
    summary: 'Drenaje de vida sin pausas, manejo de mascota y talentos de Aflicción para limpiar zonas enteras sin sentarte a comer.',
    actions: [
      { type: 'guide', target: 'orco-brujo-afliccion', label: 'Abrir guía Aflicción →' }
    ]
  },
  {
    youtubeId: 'uk3c1-CjHsk',
    title: 'Enano Chamán Mejora 1-60 en WoW Forever: Viento Furioso doble y oro fácil',
    publishedLabel: 'Hace 1 mes · 11K vistas',
    category: 'Guía de clase',
    clase: 'Chamán',
    summary: 'Cómo exprimir la nueva combinación de Enano Chamán en la Alianza con Viento Furioso, tótems clave y farmeo rentable.',
    actions: [
      { type: 'guide', target: 'enano-chaman-mejora', label: 'Abrir guía Mejora →' }
    ]
  },
  {
    youtubeId: '1yxXp1mFdrs',
    title: 'Paladín No-Muerto Retribución 1-60 | Guía WoW Forever',
    publishedLabel: 'Hace 1 mes · 4.3K vistas',
    category: 'Guía de clase',
    clase: 'Paladín',
    summary: 'Subida en la Horda con Paladín No-Muerto: sellos, sentencias, talentos de Retribución y gestión del maná.',
    actions: [
      { type: 'guide', target: 'nomuerto-paladin-ret', label: 'Abrir guía Retribución →' }
    ]
  },
  {
    youtubeId: '79dF3EC_lJY',
    title: 'Hotfix WoW Forever: Chamán PEOR, Brujo MEJOR, Cazador CAMBIA',
    publishedLabel: 'Hace 1 mes',
    category: 'Hotfix',
    summary: 'Repaso rápido de uno de los primeros ajustes de balance en Chamán, Brujo y Cazador.',
    actions: [
      { type: 'hotfixes', label: '⚡ Ver historial →' }
    ]
  },
  {
    youtubeId: 'PZ137y4aLE8',
    title: 'Guía Cazador Dominio de Bestias 1-60 (ORCO) - WoW Forever',
    publishedLabel: 'Hace 1 mes',
    category: 'Guía de clase',
    clase: 'Cazador',
    summary: 'Mascotas recomendadas, rotación fluida de disparo automático y talentos de Dominio de Bestias para subir sin parar.',
    actions: [
      { type: 'guide', target: 'orco-cazador-bm', label: 'Abrir guía Cazador →' }
    ]
  }
];

export const TOP_VIDEO = RECENT_VIDEOS[0];

export const WOW_SHORTS = [
  {
    youtubeId: 'KhIj44U6FgM',
    title: 'WoW Forever RECORDÓ algo que BLIZZARD había DESTRUIDO en 2009',
    tag: 'Nuevo Short',
    action: { type: 'video', target: 'zThXCgg2URk', label: 'Ver video completo →' }
  },
  {
    youtubeId: 'm5t1TYfIsNQ',
    title: '¡Este build de Guerrero DPS está roto en WoW: Forever!',
    tag: 'Guerrero',
    clase: 'Guerrero',
    action: { type: 'guide', target: 'orco-guerrero-armas', label: 'Guía Guerrero DPS →' }
  },
  {
    youtubeId: 'Wfl7pJ8J4T0',
    title: 'El juego VIEJO destruyó al MODERNO… y Blizzard lo vio',
    tag: 'Análisis'
  },
  {
    youtubeId: '1XtjAamtRFA',
    title: '4 de cada 5 MACROS que COPIAS de internet FALLAN',
    tag: 'Macros ES/EN',
    action: { type: 'macros', label: 'Copiar Macros →' }
  },
  {
    youtubeId: 'CaVvft-md10',
    title: 'El Paladín Tanque en WoW: Forever es una MÁQUINA de maná infinito',
    tag: 'Paladín',
    clase: 'Paladín',
    action: { type: 'guide', target: 'humano-paladin-prot', label: 'Guía Paladín Tanque →' }
  },
  {
    youtubeId: 'fUJrtMD3OLg',
    title: 'WoW Está Viviendo EXACTAMENTE Lo Que Temía BLIZZARD',
    tag: 'Viral'
  },
  {
    youtubeId: 'S49-jtKrBYE',
    title: 'El truco del Pícaro Combate para borrar de a DOS sin perder vida',
    tag: 'Pícaro',
    clase: 'Pícaro',
    action: { type: 'guide', target: 'gnomo-picaro', label: 'Guía Pícaro →' }
  },
  {
    youtubeId: 'ZjYV-cOXkHw',
    title: '4 Clases EXPLOTAN en WoW Forever y NO vendas tu equipo de banda',
    tag: 'Hotfix',
    action: { type: 'hotfixes', label: 'Ver Hotfixes →' }
  },
  {
    youtubeId: '9jRlNmqLnRo',
    title: '0/3 Ventisca: El combo de Mago que borra 8 bichos en WoW Forever',
    tag: 'Mago AoE',
    clase: 'Mago',
    action: { type: 'guide', target: 'trol-mago-aoe', label: 'Guía Mago AoE →' }
  },
  {
    youtubeId: 'YTG45gTxB_I',
    title: 'Las Mazmorras de Ventormenta en WoW Forever: PreQuests (Alianza)',
    tag: 'Mazmorras',
    action: { type: 'dungeons', label: 'Ver Mazmorras →' }
  },
  {
    youtubeId: 'gBEM-YZ47_U',
    title: 'Cuevas de los Lamentos en WoW Forever: Todas las prequests (Horda)',
    tag: 'Mazmorras',
    action: { type: 'dungeons', label: 'Ver Prequests →' }
  },
  {
    youtubeId: 'BlfB0ZojyXc',
    title: 'Minas de la Muerte en WoW Forever: todas las prequests (Alianza)',
    tag: 'Mazmorras',
    action: { type: 'dungeons', label: 'Ver Prequests →' }
  },
  {
    youtubeId: 'V2fGp_upFhY',
    title: 'Ruinas de Lordaeron en WoW Forever: todas las prequests (Horda)',
    tag: 'Nueva Forever',
    action: { type: 'dungeons', label: 'Ver Prequests →' }
  },
  {
    youtubeId: 'jPTSoPq5xbc',
    title: 'El Salón de los Feudales en WoW Forever: la prequest escondida (Alianza)',
    tag: 'Nueva Forever',
    action: { type: 'dungeons', label: 'Ver Prequests →' }
  },
  {
    youtubeId: 'EEbIGV29n2A',
    title: 'Sima Ígnea en WoW Forever: las prequests paso a paso (Horda)',
    tag: 'Mazmorras',
    action: { type: 'dungeons', label: 'Ver Prequests →' }
  },
  {
    youtubeId: '2_FmX-TqE88',
    title: 'Cómo acabó la plaga que infectó a todo un mundo (Parte 3)',
    tag: 'Lore WoW'
  },
  {
    youtubeId: 'rb_pPiRZU9E',
    title: '¿Qué pasaría si una mascota infectara a todo un mundo? (Parte 2)',
    tag: 'Lore WoW'
  },
  {
    youtubeId: 'DxD9tKRG0CI',
    title: '¿Qué pasaría si una mascota infectara a todo un mundo? (Parte 1)',
    tag: 'Lore WoW'
  }
];
