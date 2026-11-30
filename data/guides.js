export const CLASS_COLORS = {
  Mago: '#3FC7EB',
  Guerrero: '#C69B6D',
  Cazador: '#AAD372',
  Paladín: '#F48CBA',
  Brujo: '#8788EE',
  Chamán: '#0070DD',
  Druida: '#FF7C0A',
  Sacerdote: '#FFFFFF',
  Pícaro: '#FFF468',
};

export const GUIDES = [
  {
    id: 'trol-mago-aoe',
    title: 'Trol Mago Escarcha — Farmeo en Área (AoE 1–60)',
    clase: 'Mago',
    raza: 'Trol',
    faction: 'Horda',
    updated: '29 nov 2026',
    driveId: '1jjtm_W4-2IyW1NVsF0c3ZLTMpbNqJt4y',
    youtubeId: null,
    talentPreset: 'aoe',
    summary: 'Guía especializada para subir lo más rápido posible mediante pulls en área desde nivel 1/3: por qué empezar en Escarcha (y no Arcano), rotación en Forever y 6 mapas marcados.',
    hotfixes: [
      'Nova de Escarcha se rompe con Ventisca y en Forever Ventisca ralentiza menos: espera al último segundo de Nova para lanzarla.',
      'Mazmorras limitadas a 5 entradas por hora y 0 XP si alguien supera en >12 niveles al enemigo (13–19 nov). El AoE en mundo abierto es el rey.',
      'Sin cambios directos al Mago en los hotfixes del 23–25 nov.'
    ],
    roadmap: [
      'Nv 1–9 (Durotar): misiones rápidas con Bola de Fuego → Descarga de Escarcha (4) + Varita mágica menor (5).',
      'Nv 10–13 (Los Baldíos): Nova de Escarcha (10), misiones de bestias (+5 % Matanza de bestias) y Varita mágica mayor (13).',
      'Nv 14–19: primer AoE corto (3–5 enemigos) con Deflagración Arcana (14) y Fogonazo (16).',
      'Nv 20–39: Ventisca (20), Traslación (20), Cono de frío (26), Bloqueo de hielo (28), Mordedura helada (32).',
      'Nv 40–60: Barrera de hielo (40) + giro a Arcano (41–50) para Concentración y Meditación Arcana.'
    ],
    talents: [
      ['10–14', 'Descarga de Escarcha mejorada 5/5', '−0,5 s de casteo para llegar rápido al 20.'],
      ['15–17', 'Escarcha permanente 3/3', 'Más duración y ralentización. PROHIBIDO Mordiescarcha (separa el grupo).'],
      ['18–19', 'Nova de Escarcha mejorada 2/2', '−4 s de enfriamiento en Nova.'],
      ['20–22', 'Ventisca mejorada 3/3', 'Ralentiza grupos enteros justo al aprender Ventisca.'],
      ['23–25', 'Canalización de Escarcha 3/3', '−15 % costo de maná en Escarcha.'],
      ['26–27', 'Alcance ártico 2/2', '+20 % alcance en Ventisca y más radio en Nova/Cono.'],
      ['28', 'Bloqueo de hielo 1/1', '10 s inmune para agrupar o salvar pulls.'],
      ['29–31', 'Trizar 3/3', '+50 % crítico contra congelados (Nova → Fogonazo + Cono).'],
      ['32', 'Mordedura helada 1/1', 'Reinicia Nova, Cono de frío y Bloqueo de hielo.'],
      ['33–35', 'Cono de frío mejorado 3/3', '+15 % daño en Cono de frío.'],
      ['36–39', 'Fragmentos de hielo 4/5', '+80 % daño crítico de Escarcha.'],
      ['40', 'Barrera de hielo 1/1', 'Escudo + 15 % daño de Escarcha + sin corte de casteo.'],
      ['41–42', 'Sutileza Arcana 2/2 (Arcano)', 'Desbloquea fila 2 de Arcano.'],
      ['43–45', 'Concentración Arcana 3/3 (Arcano)', '6 % Conjuro libre (Ventiscas/Fogonazos gratis).'],
      ['46–48', 'Meditación Arcana 3/3 (Arcano)', 'Regeneración de maná activa mientras lanzas hechizos.'],
      ['49–50', 'Recuperación Arcana 2/3 (Arcano)', 'Armadura extra según tu Intelecto.'],
      ['51–60', 'Fragmentos 5/5 · Precisión 3/3 · Custodia 2/2 · Lanza 1/1', 'Evita resistencias de Nova y cierra la build.']
    ],
    rotation: [
      'Nv 14–19 (3–5 enemigos): Armadura de Escarcha → junta bestias → Nova de Escarcha → 4 pasos atrás → Fogonazo → Deflagración Arcana.',
      'Nv 20–60 (6–10 enemigos): Barrera de hielo (40) → junta enemigos cuerpo a cuerpo → Nova de Escarcha → Traslación / paso atrás.',
      'Opción Ventisca: espera al último segundo de Nova para canalizar Ventisca → al acercarse, Cono de frío.',
      'Opción Trizar (29+): sobre Nova mete Fogonazo + Cono de frío (+50 % crítico) → paso atrás → Ventisca o Deflagración.'
    ],
    spots: [
      ['1–13', 'Durotar → Los Baldíos', 'Valle de los Retos → Poblado Sen\'jin → Cerrotajo (misiones rápidas)'],
      ['14–19', 'Los Baldíos', 'Leones y zancudas cerca de El Cruce'],
      ['20–23', 'Bosque de Argénteos / Baldíos', 'Isla de Fenris o Excavación Bael\'Dun'],
      ['22–26', 'Laderas de Trabalomas', 'Campos de Trabalomas (granjeros humanos)'],
      ['26–30', 'Laderas de Trabalomas', 'Mina Azurita / Campamentos Yeti'],
      ['30–35', 'Tierras Altas de Arathi', 'Granja de Dabyrie / Go\'Shek / Puño de Roca'],
      ['35–40', 'Marjal Revolcafango', 'Múrlocs de la costa norte y ruinas'],
      ['40–45', 'Tanaris / Inhóspitas', 'Cala del Aparejo Perdido (piratas)'],
      ['42–50', 'Zul\'Farrak (opcional)', 'Cementerio en solitario (máx. 5 resets/hora)'],
      ['45–50', 'Tanaris / Un\'Goro', 'Campamentos Wastewander / Bestias'],
      ['50–55', 'Tierras de la Peste del Oeste', 'Colina del Pesar (no-muertos, no huyen)'],
      ['55–60', 'Tierras de la Peste', 'Bosque de la Peste / Campamentos Escarlata']
    ],
    maps: [
      { title: 'Durotar (Nv. 1–13 · Arranque Trol)', src: 'assets/mapas/durotar_marcado.jpg' },
      { title: 'Los Baldíos (Nv. 14–23)', src: 'assets/mapas/barrens_marcado.jpg' },
      { title: 'Laderas de Trabalomas (Nv. 22–30)', src: 'assets/mapas/hillsbrad_marcado.jpg' },
      { title: 'Tierras Altas de Arathi (Nv. 30–35)', src: 'assets/mapas/arathi_marcado.jpg' },
      { title: 'Marjal Revolcafango (Nv. 35–40)', src: 'assets/mapas/dustwallow_marcado.jpg' },
      { title: 'Tanaris y Zul\'Farrak (Nv. 40–50)', src: 'assets/mapas/tanaris_marcado.jpg' },
      { title: 'Tierras de la Peste del Oeste (Nv. 50–60)', src: 'assets/mapas/wpl_marcado.jpg' }
    ],
    gear: [
      'Prioridad AoE: Intelecto (más maná = pulls más grandes) → Aguante (aguantar al juntar) → Espíritu → Poder con hechizos.',
      'Piezas verdes «del Águila» (Intelecto + Aguante) en subasta o botín.',
      'Varita mágica menor (nivel 5) y Varita mágica mayor (nivel 13) para subir del 5 al 13 sin gastar maná.'
    ],
    gold: [
      'Compra siempre: Nova de Escarcha, Ventisca, Cono de frío, Fogonazo, Deflagración Arcana, Armadura de hielo, Barrera de hielo, Intelecto Arcano y Agua.',
      'Descarga de Escarcha: solo hasta el 14–20 (en AoE puro usas rango 1 para pullear).',
      'No compres después del 14: Bola de Fuego, Misiles Arcanos ni Custodias de daño.'
    ],
    professions: [
      'Sastrería + Encantamiento (equipo azul de lanzador + varitas con la tela que cae en AoE) o Desuello + Herboristería (oro rápido para montura al 40).',
      'Primeros auxilios obligatorio: Nova o Polimorfia y te vendas gratis.'
    ],
    macros: [
      { name: 'Bloqueo de hielo (entrar/salir)', code: '#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo' },
      { name: 'Ráfaga Trol AoE (Iracundia + Fogonazo)', code: '#showtooltip Fogonazo\n/cast Iracundia\n/cast Fogonazo' },
      { name: 'Varita sin cancelarse (Nv. 5–19)', code: '#showtooltip Disparar\n/cast !Disparar' }
    ]
  },
  {
    id: 'orco-cazador-bm',
    title: 'Orco Cazador Dominio de Bestias (1–60)',
    clase: 'Cazador',
    raza: 'Orco',
    faction: 'Horda',
    updated: '29 nov 2026',
    driveId: '1DWpG1lWJJ24znU9CNRPbp8G2SkZIT_pY',
    youtubeId: 'PZ137y4aLE8',
    summary: 'La clase más rápida y cómoda para subir en solitario: mascota con Furia sangrienta y Ordenar, Invocar halcón (+80 % daño) y crítico de mascota corregido.',
    hotfixes: [
      'Hotfix 25 nov: corregido el error por el que las mascotas tenían 0 % de crítico cuerpo a cuerpo; ajustados los Halcones invocados.',
      'Vida de mascotas al 115 % (10 nov) y Tiro Arcano / Invocar halcón al 11 % de maná base.',
      'Mazmorras limitadas a 5 entradas/hora (17–19 nov).'
    ],
    roadmap: [
      'Nv 1–9 (Valle de los Retos): sube rápido hasta el 10 sin mascota.',
      'Nv 10 (Cerrotajo → Orgrimmar): cadena de Domar la bestia y doma un Jabalí o Ave rapaz.',
      'Nv 16+: desbloqueas Invocar halcón y mantienes hasta 2 activos en peleas largas.',
      'Nv 40–60: Cólera de las bestias + ahorro de oro en rangos innecesarios.'
    ],
    talents: [
      ['10–14', 'Aspectos mortales / Aguante', 'Base de velocidad de ataque y aguante de mascota.'],
      ['15–25', 'Frenesí, Disciplina de las bestias e Invocar halcón', 'Regeneración de maná en combate y halcones extra.'],
      ['26–40', 'Intimidación → Cólera de las bestias', 'Control y ráfaga máxima con tu mascota.']
    ],
    macros: [
      { name: 'Ataque completo con mascota', code: '#showtooltip Marca del cazador\n/cast Marca del cazador\n/petattack' }
    ]
  },
  {
    id: 'nomuerto-paladin-ret',
    title: 'No-Muerto Paladín Retribución (1–60)',
    clase: 'Paladín',
    raza: 'No-Muerto',
    faction: 'Horda',
    updated: '25 nov 2026',
    driveId: '1weN9UMTm78HeTp8hNgZZ3cVIkT0gHKax',
    youtubeId: '1yxXp1mFdrs',
    summary: 'Paladín Retribución en la Horda (exclusivo de Forever): Juicios, sellos, Exorcismo con crítico corregido y trucos para no perder velocidad.',
    hotfixes: [
      'Hotfix 25 nov: corregido un error que impedía que Exorcismo hiciera golpe crítico y fallos al refrescar Juicios.',
      'Juicio de comando vuelve a activar efectos al impacto y cuenta como ataque cuerpo a cuerpo (13–14 nov).'
    ],
    roadmap: [
      'Nv 1–10 (Claros de Tirisfal): Sello de rectitud + arma lenta a dos manos.',
      'Nv 20+: Sello de orden y Sentencia; Canibalizar te ahorra comida entre combates.',
      'Nv 40+: montura de clase y ruta de mazmorras / misiones.'
    ]
  },
  {
    id: 'enano-chaman-mejora',
    title: 'Enano Chamán Mejora (1–60)',
    clase: 'Chamán',
    raza: 'Enano',
    faction: 'Alianza',
    updated: '15 nov 2026',
    driveId: '1gKibBDjBkCDXrlDu-gxA5-EdaGzx12lG',
    youtubeId: 'uk3c1-CjHsk',
    summary: 'Chamán en la Alianza (nuevo en Forever): doble Viento Furioso, tótems, Lobo fantasmal y farmeo de oro fácil.',
    hotfixes: [
      'Tótem Viento Furioso vuelve a activarse con cualquier habilidad cuerpo a cuerpo de arma principal (13–14 nov).'
    ],
    roadmap: [
      'Nv 1–20: Dun Morogh → Loch Modan con Arma Muerdepiedras y Choque de tierra.',
      'Nv 20–30: Lobo fantasmal para moverte rápido y Arma Viento Furioso al 30.',
      'Nv 40–60: Golpe de tormenta y Vorágine.'
    ]
  },
  {
    id: 'orco-brujo-afliccion',
    title: 'Orco Brujo Aflicción (1–60)',
    clase: 'Brujo',
    raza: 'Orco',
    faction: 'Horda',
    updated: '16 nov 2026',
    driveId: '1Uv-ZqZ1-63_39qfZMKJ_YlP1xoUa_-5y',
    youtubeId: 'jiblV7RfWNU',
    summary: 'Drain-tank inmortal con 3 DoTs (Corrupción, Terror de agonía, Succionar vida) + Arruinar acelerando el daño periódico al doble.',
    hotfixes: [
      'Arruinar (10 nov) acelera al doble Corrupción, Succionar vida y Terror de agonía durante 6 s.',
      'Diablillo, Abisario, Íncubo y Súcubo ganan +15 % de vida base (10 nov).'
    ],
    roadmap: [
      'Nv 1–9: Inmolar + varita y cadena del Diablillo.',
      'Nv 10–19: Abisario + Drenar alma rango 1 (Cosecha de almas).',
      'Nv 20–60: Súcubo en mundo abierto, 3 DoTs + Drenar vida + Arruinar al 40.'
    ]
  },
  {
    id: 'orco-guerrero-proteccion',
    title: 'Orco Guerrero Protección (1–60)',
    clase: 'Guerrero',
    raza: 'Orco',
    faction: 'Horda',
    updated: '17 nov 2026',
    driveId: '1giWIq6-G8aalfZ6w1Y_iEJmmbRw6yr2Q',
    youtubeId: '1MEMQ_xQ7sE',
    summary: 'Tanque indestructible para mazmorras y grupos en Forever: generación de ira, ventana de talentos completa, macros de cambio de actitud y ahorro de oro.',
    hotfixes: [
      'Hotfix 23 nov: corregido bug de Golpe Mortal sin puntos en el talento.',
      'Mazmorras: máximo 5 entradas/hora y +50 % XP si todos están en rango de nivel.'
    ]
  },
  {
    id: 'gnomo-mago-escarcha',
    title: 'Gnomo Mago Escarcha (Alianza 1–60)',
    clase: 'Mago',
    raza: 'Gnomo',
    faction: 'Alianza',
    updated: '21 nov 2026',
    driveId: '1ZBvfqwJjY0E8-Ptjdz6l4xb7VY6DvHLH',
    youtubeId: 'Y0apcjlyS-M',
    talentPreset: 'misiones',
    summary: 'Guía maestra para la Alianza con Lanza de hielo (+300 % contra congelados), granjeo en área, talentos validados y rutas 1–60.',
    hotfixes: [
      'Nova de Escarcha se rompe con Ventisca (13 nov); Dedos de Escarcha y Escalofrío del invierno optimizados.'
    ],
    roadmap: [
      'Nv 1–9 (Dun Morogh): Bola de Fuego → Descarga de Escarcha (4) + varita al 5.',
      'Nv 10–19: Nova de Escarcha (10), Mordiescarcha 3/3 y Nova mejorada 2/2.',
      'Nv 20: Lanza de hielo (+300 % contra congelados), Traslación, Evocación y Ventisca.',
      'Nv 25–40: Trizar (25), Bloqueo de hielo (28), Dedos de Escarcha (30) y Barrera de hielo (40).'
    ],
    rotation: [
      'Abre con Descarga de Escarcha desde lejos.',
      'Si Mordiescarcha congela o salta Dedos de Escarcha (30): Lanza de hielo al instante.',
      'Si llega a ti: Nova de Escarcha → paso atrás → Lanza de hielo → Descarga de Escarcha.'
    ]
  },
  {
    id: 'tauren-druida-feral',
    title: 'Tauren Druida Feral (1–60)',
    clase: 'Druida',
    raza: 'Tauren',
    faction: 'Horda',
    updated: '21 nov 2026',
    driveId: '1vBM1t7QEpO5vRk9aI3tKnAvoOvzhn8lw',
    youtubeId: 'iOIpbCkNRkI',
    summary: 'El rey de la versatilidad en la Horda: el truco del oso, forma felina sin paradas para curarte, talentos y rutas de oro.',
    hotfixes: [
      'Hotfix 23–25 nov: conjunto Feralheart 4p corregido y rework completo de Equilibrio.'
    ]
  },
  {
    id: 'nomuerto-sacerdote-sombras',
    title: 'No-Muerto Sacerdote Sombras (1–60)',
    clase: 'Sacerdote',
    raza: 'No-Muerto',
    faction: 'Horda',
    updated: '15 nov 2026',
    driveId: '1scfeK11ulTyUUvl1Yh0lt1xu5AVCU0pq',
    youtubeId: 'R1bkzV9P_ns',
    summary: 'Subida sin downtime con Conexión espiritual, Tortura mental, Forma de las Sombras al 40 y varitas tempranas.',
    hotfixes: [
      'Correcciones de talentos de Sombra (Dark Inspiration y Chastise en Forma de Sombra).'
    ]
  },
  // Resto de guías del Drive (PDFs disponibles, sin video todavía)
  { id: 'trol-mago-misiones', title: 'Trol Mago Escarcha — Misiones y Lanza de hielo (1–60)', clase: 'Mago', raza: 'Trol', faction: 'Horda', updated: '21 nov 2026', driveId: '1TR-gkij3KTQf1mM50TR8TPlUJaPPknCq', youtubeId: null, talentPreset: 'misiones', summary: 'Versión enfocada en misiones de un objetivo a la vez con Lanza de hielo, Mordiescarcha y Dedos de Escarcha.' },
  { id: 'orco-chaman-mejora', title: 'Orco Chamán Mejora (1–60)', clase: 'Chamán', raza: 'Orco', faction: 'Horda', updated: '17 nov 2026', driveId: '1KJlqldhaxLsk118xf2oEJMgHW-wXqu-6', youtubeId: null, summary: 'Guía completa de Orco Chamán Mejora para la Horda con Furia sangrienta y Viento Furioso.' },
  { id: 'cielonato-chaman-mejora', title: 'Cielonato Chamán Mejora (1–60)', clase: 'Chamán', raza: 'Cielonato', faction: 'Alianza', updated: '17 nov 2026', driveId: '1GyXlXNkskQSKcu5ezUr9cIENr1Tl8muX', youtubeId: null, summary: 'Guía de Chamán Mejora para la nueva raza Cielonato en Forever.' },
  { id: 'orco-chaman-elem', title: 'Orco Chamán Elemental (1–60)', clase: 'Chamán', raza: 'Orco', faction: 'Horda', updated: '15 nov 2026', driveId: '1JmaeqK6kZOhztGRmkfnbcKqilgNs0OZR', youtubeId: null, summary: 'Ráfaga elemental con Cadena de relámpagos y Descarga de relámpagos.' },
  { id: 'orco-chaman-rest', title: 'Orco Chamán Restauración (1–60)', clase: 'Chamán', raza: 'Orco', faction: 'Horda', updated: '15 nov 2026', driveId: '1HB1W1D5wh_H9sA4iymyEsFEsrU0LCXDy', youtubeId: null, summary: 'Sanación en mazmorras y subida en grupo para Chamán Horda.' },
  { id: 'enano-chaman-elem', title: 'Enano Chamán Elemental (1–60)', clase: 'Chamán', raza: 'Enano', faction: 'Alianza', updated: '15 nov 2026', driveId: '1m89P6jEclVxxt0KbflhFAMZcne0TcFB5', youtubeId: null, summary: 'Guía Elemental para Enano Chamán en la Alianza.' },
  { id: 'enano-chaman-rest', title: 'Enano Chamán Restauración (1–60)', clase: 'Chamán', raza: 'Enano', faction: 'Alianza', updated: '15 nov 2026', driveId: '1ZJ_BzjYL8soXJ1aFosZ-ZckfI6DymCej', youtubeId: null, summary: 'Sanador Alianza con tótems de maná y curación en cadena.' },
  { id: 'humano-paladin-ret', title: 'Humano Paladín Retribución (1–60)', clase: 'Paladín', raza: 'Humano', faction: 'Alianza', updated: '15 nov 2026', driveId: '1facme7sbfIiYvbqwFEEzwrtV6EFdQ043', youtubeId: null, summary: 'Paladín Retribución clásico de la Alianza adaptado a Forever.' },
  { id: 'enano-paladin', title: 'Enano Paladín (1–60)', clase: 'Paladín', raza: 'Enano', faction: 'Alianza', updated: '15 nov 2026', driveId: '1Xud328g2jizj-HU5v7MlztY7-o9RbWe0', youtubeId: null, summary: 'Subida de Enano Paladín en Forever con Forma de piedra.' },
  { id: 'nomuerto-paladin', title: 'No-Muerto Paladín General (1–60)', clase: 'Paladín', raza: 'No-Muerto', faction: 'Horda', updated: '15 nov 2026', driveId: '1idVvqMEGzH3wWQrq3hfvkBlREhRIqlnA', youtubeId: null, summary: 'Versión general de No-Muerto Paladín en la Horda.' },
  { id: 'humano-brujo', title: 'Humano Brujo Aflicción (1–60)', clase: 'Brujo', raza: 'Humano', faction: 'Alianza', updated: '16 nov 2026', driveId: '14xJFAiit5ORLGcu7eEL3_lLb_oOtbYUE', youtubeId: null, summary: 'Brujo Aflicción para la Alianza con Arruinar y DoTs.' },
  { id: 'elfo-cazador', title: 'Elfo de la Noche Cazador (1–60)', clase: 'Cazador', raza: 'Elfo de la Noche', faction: 'Alianza', updated: '15 nov 2026', driveId: '106w5k82MP4mzrVkKyP80JvFHrxBOENMU', youtubeId: null, summary: 'Cazador Dominio de Bestias en la Alianza con Fusión de las sombras.' },
  { id: 'orco-picaro', title: 'Orco Pícaro (1–60)', clase: 'Pícaro', raza: 'Orco', faction: 'Horda', updated: '15 nov 2026', driveId: '1_GPxGgUrNh7mZpPvCUx8QEftW365ycbZ', youtubeId: null, summary: 'Subida en Combate con espadas/hachas, Furia sangrienta y sigilo.' }
];
