export const DUNGEONS = [
  {
    id: '01-sima-ignea',
    num: '01',
    title: 'Sima Ígnea',
    english: 'Ragefire Chasm',
    faction: 'Horda',
    level: '13–18',
    minLevel: 10,
    zone: 'Orgrimmar (Hendidura de las Sombras, 52.0 49.0)',
    isNew: false,
    youtubeId: 'EEbIGV29n2A',
    isShort: true,
    prereq: 'Ninguna llave. Sacar Insignia de Teniente en Roca del Cráneo (Durotar, 55 10) para abrir Enemigos ocultos con Thrall.',
    summary: 'La mazmorra más accesible para arrancar en Horda: 6 misiones con arma azul/verde de Thrall y hasta 3 ciudades en ruta.',
    maps: [
      { title: 'Durotar · Roca del Cráneo (55, 10) y Orgrimmar', src: 'assets/mazmorras/map_01_durotar.jpg' },
      { title: 'Orgrimmar · Thrall, Neeru y Portal Sima Ígnea', src: 'assets/mazmorras/map_01_orgrimmar.jpg' }
    ],
    steps: [
      { where: 'Roca del Cráneo (Durotar, 55 10 al este de Orgrimmar)', npc: 'Agentes del Filo Ardiente', text: 'Entra a la cueva de Roca del Cráneo y mata sectarios hasta saquear la Insignia de Teniente.' },
      { where: 'Orgrimmar · Valle de la Sabiduría (31.8, 37.8)', npc: 'Thrall', text: 'Entrega la insignia y avanza Enemigos ocultos hablando con Neeru Hojafuego.' },
      { where: 'Orgrimmar · Hendidura de las Sombras (49.0, 50.0)', npc: 'Neeru Hojafuego', text: 'Recoge Matar a la bestia (Corazón de Taragaman el Hambriento).' },
      { where: 'Cima del Trueno · Alto del Anciano (70, 30) [Opcional]', npc: 'Rahauro', text: 'Buscando la cartera perdida (Maur Tótem Siniestro) y Midiendo fuerzas con el enemigo (8 troggs y 8 chamanes).' },
      { where: 'Entrañas · Barrio Real (56, 92) [Opcional]', npc: 'Varimathras', text: 'Poder destructivo: recoger Hechizos de las Sombras y Encantamientos desde el infierno.' },
      { where: 'Dentro de Sima Ígnea (portal en 52.0, 49.0)', npc: 'Jefes y objetivos', text: 'Elimina a Ogglesílex (cueva derecha, busca a Maur), Taragaman el Hambriento (corazón), Bazzalan y Jergosh el Convocador.' }
    ],
    rewards: 'Enemigos ocultos: Puñal hindú de Orgrimmar, Martillo, Hacha o Bastón de Orgrimmar (nv. 18). Cartera perdida: Brazales. Poder destructivo: Pantalones.',
    tip: 'Lleva un Mago o Sacerdote/Chamán para cortar Onda de curación de los chamanes y alejar a Taragaman de la lava.'
  },
  {
    id: '02-salon-de-los-feudales',
    num: '02',
    title: 'El Salón de los Feudales',
    english: 'Hall of Thanes',
    faction: 'Alianza',
    level: '13–18',
    minLevel: null,
    zone: 'Forjaz (Antigua Forjaz, puerta izquierda de la Sala del Trono)',
    isNew: true,
    youtubeId: 'jPTSoPq5xbc',
    isShort: true,
    prereq: 'Ninguna llave. El Mapa Hierro Negro cae de espías Hierro Negro al sureste de Dun Morogh (64.8, 58.4) para iniciar la prequest oculta.',
    summary: 'Mazmorra nueva de WoW Forever bajo Forjaz con prequest secreta de los espías Hierro Negro.',
    maps: [
      { title: 'Dun Morogh · Farsen (64.8, 58.4) y Forjaz', src: 'assets/mazmorras/map_02_dun_morogh.jpg' },
      { title: 'Forjaz · Thom Filch (32.6, 44.6) y Antigua Forjaz', src: 'assets/mazmorras/map_02_ironforge.jpg' },
      { title: 'Referencia visual · Entrada bajo Forjaz', src: 'assets/mazmorras/ref_02_salon_feudales.jpg' }
    ],
    steps: [
      { where: 'Sureste de Dun Morogh', npc: 'Espías Hierro Negro', text: 'Derrota espías hasta saquear el Mapa Hierro Negro y úsalo para abrir Mapa subterráneo.' },
      { where: 'Dun Morogh · Cantera Gol\'Golar (64.8, 58.4)', npc: 'Videnterra Farsen', text: 'Entrega el mapa e inicia Incursión en la Antigua Forjaz.' },
      { where: 'Forjaz · Antigua Forjaz (32.6, 44.6, puerta izq. Sala del Trono)', npc: 'Thom Filch y Afadra Murocre', text: 'Recoge Reliquias importantes y Los muertos sin descanso antes de cruzar el portal.' },
      { where: 'Dentro · Antiguas galerías', npc: 'Faldrim', text: 'Completa Un agravio antiguo derrotando a Faldrim.' },
      { where: 'Dentro · Sala final', npc: 'Durgen Martillo Funesto', text: 'Recoge El tratado de entendimiento y la cabeza de Durgen Martillo Funesto.' },
      { where: 'Regreso', npc: 'Farsen, Thom Filch y Afadra', text: 'Entrega todas las misiones y reclama el premio final con Farsen.' }
    ],
    rewards: 'Gran martillo de Forjaz, un arcabuz o Llamarada profunda.',
    tip: 'Limpia los saqueadores alrededor antes de pullear a Durgen Martillo Funesto: lanza miedo en área.'
  },
  {
    id: '03-ruinas-de-lordaeron',
    num: '03',
    title: 'Ruinas de Lordaeron',
    english: 'Ruins of Lordaeron',
    faction: 'Horda',
    level: '15–20',
    minLevel: null,
    zone: 'Claros de Tirisfal (sobre Entrañas)',
    isNew: true,
    youtubeId: 'V2fGp_upFhY',
    isShort: true,
    prereq: 'Ninguna llave. Algunas misiones requieren avanzar cadenas en Claros de Tirisfal y Bosque de Argénteos.',
    summary: 'Instancia nueva de WoW Forever situada encima de Entrañas con 5 misiones, 2 cadenas previas y una misión secreta dentro.',
    maps: [
      { title: 'Claros de Tirisfal · Linnea (65.6, 60.2) y Ruinas', src: 'assets/mazmorras/map_03_tirisfal.jpg' },
      { title: 'Bosque de Argénteos · El Sepulcro (42.8, 40.8)', src: 'assets/mazmorras/map_03_silverpine.jpg' },
      { title: 'Referencia visual · Portal en las Ruinas de Lordaeron', src: 'assets/mazmorras/ref_03_ruinas_lordaeron.jpg' }
    ],
    steps: [
      { where: 'Claros de Tirisfal · campamento al salir de Entrañas (65.6, 60.2)', npc: 'Linnea y Kristof', text: 'Haz Patrulla de la retaguardia con Linnea para desbloquear La cólera de Rath\'mael con Kristof.' },
      { where: 'Bosque de Argénteos · El Sepulcro (44.6, 42.8)', npc: 'Tabitha Tejecorazón', text: 'Acepta Una petición aterradora.' },
      { where: 'El Sepulcro (42.8, 40.8) → Entrañas', npc: 'Boticario Renferrel → Faranell → Theodore Griffs', text: 'Completa Una fórmula mortal ×3 con Renferrel, ve con Faranell y toma La nueva peste con Theodore Griffs.' },
      { where: 'Entrañas · El Apothecarium (57.8, 89.8)', npc: 'Morbin Penívea', text: 'Acepta Justicia de la Luz (recoger 25 extremidades).' },
      { where: 'Dentro de Ruinas de Lordaeron (encima de Entrañas)', npc: 'Jefes y secreto', text: 'Derrota a Colmimarchito (la cepa), El Barón (su cabeza), Rath\'mael, Edward Tejecorazón y busca la misión secreta interior.' }
    ],
    rewards: 'Equipo de nivel 18–22 y reputación de los Renegados tras entregar en el campamento, El Sepulcro y El Apothecarium.',
    tip: 'Si ya hiciste las cadenas del Boticario en Tirisfal y Argénteos, desbloquearás todas las misiones del recorrido en una sola visita.'
  },
  {
    id: '04-minas-de-la-muerte',
    num: '04',
    title: 'Las Minas de la Muerte',
    english: 'The Deadmines',
    faction: 'Alianza',
    level: '18–23',
    minLevel: 10,
    zone: 'Páramos de Poniente (Arroyo de la Luna, 42.4 70.4)',
    isNew: false,
    youtubeId: 'BlfB0ZojyXc',
    isShort: true,
    prereq: 'Ninguna llave. La Hermandad Defias exige 6 pasos previos desde Colina del Centinela (56, 47).',
    summary: 'Clásico de Alianza con 7 misiones, recompensa de pecho azul/verde icónica y entrega extra con Baros Alexston.',
    maps: [
      { title: 'Páramos de Poniente · Colina del Centinela (56, 47) y Arroyo (42, 70)', src: 'assets/mazmorras/map_04_westfall.jpg' },
      { title: 'Ventormenta · Wilder (65, 21) y Shoni (55, 13)', src: 'assets/mazmorras/map_04_stormwind.jpg' }
    ],
    steps: [
      { where: 'Páramos de Poniente · Colina del Centinela (56, 47 y 52.6, 53.2)', npc: 'Gryan Mantorrecio, Exploradora Riell y Alba Lunajusta', text: 'Recoge las misiones arriba de la torre (Riell), con Gryan y empieza la cadena de Alba hasta Destrucción en las Minas de la Muerte.' },
      { where: 'Villa del Lago → Colina del Centinela', npc: 'Wiley el Negro → Gryan', text: 'Avanza La Hermandad Defias hasta quedar listo para traer la cabeza de Edwin VanCleef.' },
      { where: 'Ventormenta · Distrito de los Enanos (65, 21 y 55, 13)', npc: 'Wilder Cardortiga y Shoni el Shilenshioso', text: 'Recoge las misiones de pólvora, tarjetas de sindicato y componentes de trituradora.' },
      { where: 'Dentro (bajo Arroyo de la Luna, 42.4, 70.4)', npc: 'Jefes y objetos', text: 'Recoge pañuelos rojos, tarjetas, insignia, piezas de la Trituradora Piñonera, explosivos, la cabeza de VanCleef y La carta sin enviar.' },
      { where: 'Entregas', npc: 'Alba, Gryan, Riell, Wilder, Shoni y Baros Alexston', text: 'Entrega a Alba en la salida y completa la vuelta en Colina del Centinela y Ventormenta (lleva La carta sin enviar a Baros Alexston).' }
    ],
    rewards: 'Armadura de la Hermandad / Túnica de los Defias y armas excelentes para subir al 25.',
    tip: 'No olvides lootear La carta sin enviar del cuerpo de Edwin VanCleef para desbloquear la misión extra en Ventormenta.'
  },
  {
    id: '05-cuevas-de-los-lamentos',
    num: '05',
    title: 'Cuevas de los Lamentos',
    english: 'Wailing Caverns',
    faction: 'Horda',
    level: '15–25',
    minLevel: 10,
    zone: 'Los Baldíos (al suroeste de El Cruce, 45.5 35.5)',
    isNew: false,
    youtubeId: 'gBEM-YZ47_U',
    isShort: true,
    prereq: 'Ninguna llave. Líderes del Colmillo pide 5 pasos previos iniciando con Tonga Runatótem en El Cruce.',
    summary: '7 misiones repartidas entre Cima del Trueno, El Cruce, Trinquete y la cueva oculta sobre la entrada.',
    maps: [
      { title: 'Los Baldíos · El Cruce, Trinquete y Entrada (45.5, 35.5)', src: 'assets/mazmorras/map_05_barrens.jpg' },
      { title: 'Cima del Trueno · Zamah (34, 21) y Nara Bravacrín (76, 30)', src: 'assets/mazmorras/map_05_thunder_bluff.jpg' }
    ],
    steps: [
      { where: 'Cima del Trueno (34, 21 y 76, 30)', npc: 'Zamah y Nara Bravacrín', text: 'Acepta Repitilia (Zamah) y prepara Líderes del Colmillo (Nara Bravacrín).' },
      { where: 'Los Baldíos · El Cruce (52, 32)', npc: 'Tonga Runatótem', text: 'Inicia la cadena de los oasis hasta desbloquear Líderes del Colmillo (las 4 gemas).' },
      { where: 'Los Baldíos · Trinquete (62, 37)', npc: 'Mebok Mizzyrix y Pelardo', text: 'Recoge esencias y la misión de la botella de 99 años (dentro cerca de los colmillos/murlocs).' },
      { where: 'Encima de la entrada (cueva alta, 46, 35)', npc: 'Nalpak y Ebru', text: 'Acepta Deviate Hides y Smart Drinks / limpieza antes de bajar.' },
      { where: 'Dentro (portal en 45.5, 35.5)', npc: '4 Señores del Colmillo + Mutanus', text: 'Reúne reptilias, cueros, esencias, las 4 gemas de los señores y escolta al discípulo para el evento de Naralex (jefe final Mutanus).' }
    ],
    rewards: 'Bastón / Espada de Crestalluna / Guantes de colmillo y gran carga de XP de 18 a 24.',
    tip: 'Al terminar los 4 señores, habla con el discípulo en la entrada para que camine hasta Naralex y aparezca Mutanus el Devorador.'
  },
  {
    id: '06-las-mazmorras',
    num: '06',
    title: 'Las Mazmorras (Ventormenta)',
    english: 'The Stockade',
    faction: 'Alianza',
    level: '22–30',
    minLevel: 15,
    zone: 'Ventormenta (Distrito del Canal, 41.0 58.0)',
    isNew: false,
    youtubeId: 'YTG45gTxB_I',
    isShort: true,
    prereq: 'Ninguna llave. 3 de sus 6 misiones arrancan fuera de Ventormenta (Dun Modr 49, 18 · Villa del Lago 26, 46 · Villa Oscura 42, 47).',
    summary: 'Instancia cortita ideal para farmear XP rápida siempre que recojas antes las 3 misiones de los pueblos cercanos.',
    maps: [
      { title: 'Ventormenta · Alcaide Thelagua y Portal (41, 58)', src: 'assets/mazmorras/map_06_stormwind.jpg' },
      { title: 'Crestagrana · Guardia Berton (Villa del Lago 26, 46)', src: 'assets/mazmorras/map_06_redridge_wetlands.jpg' }
    ],
    steps: [
      { where: 'Los Humedales · Dun Modr (49, 18)', npc: 'Motley Garmason', text: 'Recoge la misión de las 3 cabezas / Enanos Hierro Negro.' },
      { where: 'Montañas Crestagrana · Villa del Lago (26, 46)', npc: 'Guardia Berton', text: 'Acepta El color de la sangre (pañuelos rojos).' },
      { where: 'Bosque del Ocaso · Villa Oscura (42, 47)', npc: 'Consejero Tallolino', text: 'Recoge Crimen y castigo (mano de Dextren Ward).' },
      { where: 'Ventormenta (Casco Antiguo y Canal 41, 58)', npc: 'Nikova Raskol (patrulla) y Alcaide Thelagua', text: 'Habla con Nikova Raskol (patrulla por Casco Antiguo) y con el Alcaide Thelagua en la puerta.' },
      { where: 'Dentro (portal en 41.0, 58.0)', npc: 'Pabellones', text: 'Reúne pañuelos rojos, la mano de Dextren Ward, 3 cabezas de jefes y limpia prisioneros (jefe Bazil Thredd).' }
    ],
    rewards: 'XP muy densa en menos de 25 minutos y recompensas azules/verdes entre Ventormenta y los tres pueblos.',
    tip: 'Muchos entran solo con la del Alcaide: recoge antes las de Villa Oscura, Villa del Lago y Dun Modr para sacar casi un nivel entero.'
  },
  {
    id: '07-colmillo-oscuro',
    num: '07',
    title: 'Castillo de Colmillo Oscuro',
    english: 'Shadowfang Keep',
    faction: 'Horda',
    level: '22–30',
    minLevel: 14,
    zone: 'Bosque de Argénteos (sobre Aldea Piroleña, 42.6 66.6)',
    isNew: false,
    youtubeId: null,
    isShort: false,
    prereq: 'Ninguna llave. Necesitas nivel 18 para aceptar las dos misiones de El Sepulcro.',
    summary: '3 misiones muy concentradas (2 en El Sepulcro y 1 en Entrañas) y el icónico anillo/toga de Arugal.',
    maps: [
      { title: 'Bosque de Argénteos · Sepulcro (43, 40) y Colmillo Oscuro (42.6, 66.6)', src: 'assets/mazmorras/map_07_silverpine.jpg' },
      { title: 'Entrañas · Vigilante Bel\'dugur (53, 54)', src: 'assets/mazmorras/map_07_undercity.jpg' }
    ],
    steps: [
      { where: 'Bosque de Argénteos · El Sepulcro (nv. 18 · 43, 41)', npc: 'Hadrec y Dalar Tejalba', text: 'Recoge Corazones de mortacechador y Arugal debe morir.' },
      { where: 'Entrañas · Apothecarium (53, 54)', npc: 'Bel\'dugur', text: 'Acepta El Libro de Ur (está en la biblioteca sobre la primera gran sala tras cruzar el patio).' },
      { where: 'Dentro · Celdas iniciales', npc: 'Vincent', text: 'Libera a Vincent tras matar al primer jefe para abrir la puerta del patio.' },
      { where: 'Dentro · Biblioteca y torre final (42.6, 66.6)', npc: 'Libro de Ur y Archimagus Arugal', text: 'Coge el Libro de Ur, junta mortacechadores y derrota a Arugal (lleva la cabeza a Dalar Tejalba).' }
    ],
    rewards: 'Sello de Argénteos / Anillo de Arugal y equipo azul de hechicero/cazador muy duradero.',
    tip: 'El Libro de Ur suele pasarse de largo: está sobre la mesa en la sala alta antes de salir hacia las murallas exteriores.'
  },
  {
    id: '08-excavacion-los-humedales',
    num: '08',
    title: 'Excavación: Los Humedales',
    english: 'Excavation Site',
    faction: 'Alianza',
    level: '24–29',
    minLevel: null,
    zone: 'Los Humedales (sobre la Excavación de Whelgar)',
    isNew: true,
    youtubeId: null,
    isShort: false,
    prereq: 'Ninguna llave. Dos misiones arrancan al recoger una reliquia de titán dentro de la instancia.',
    summary: 'Nueva mazmorra de WoW Forever con 8 misiones (4 previas antes de entrar + cadena titánica interior).',
    maps: [
      { title: 'Los Humedales · Menethil, Guardaverde y Excavación Whelgar', src: 'assets/mazmorras/map_08_wetlands.jpg' },
      { title: 'Referencia visual · Entrada sobre la Excavación de Whelgar', src: 'assets/mazmorras/ref_08_excavacion_humedales.jpg' }
    ],
    steps: [
      { where: 'Los Humedales · Puerto de Menethil (8, 55 y 12, 59)', npc: 'Halloran y Caitlin Pastal', text: 'Recoge las misiones iniciales en el puerto.' },
      { where: 'Los Humedales · Arboleda del Guardaverde (56.2, 40.6)', npc: 'Rethiel el Guardaverde', text: 'Acepta su misión ecológica antes de acercarte a la excavación.' },
      { where: 'Villa del Lago (25.6, 46.6)', npc: 'Dorin Filosón', text: 'Toma el encargo en Crestagrana para aprovechar la vuelta.' },
      { where: 'Dentro (sobre la Excavación de Whelgar)', npc: 'Objetos y Daewyn', text: 'Consigue núcleo, pellejos, ayuda a Ardin, encuentra a Daewyn y recoge la reliquia titánica.' },
      { where: 'Entregas', npc: 'Whelgar → Magellas (Forjaz), Rethiel, Halloran, Caitlin y Dorin', text: 'Entrega la reliquia titánica a Whelgar y luego con Magellas en Forjaz.' }
    ],
    rewards: 'Excelente botín y XP de rango 24–29 en Alianza antes de dar el salto a Gnomeregan o Dalaran.',
    tip: 'Revisa bien la reliquia titánica dentro para no salir sin activar su cadena hacia Forjaz.'
  },
  {
    id: '09-cavernas-de-brazanegra',
    num: '09',
    title: 'Cavernas de Brazanegra',
    english: 'Blackfathom Deeps',
    faction: 'Horda',
    level: '24–32',
    minLevel: 15,
    zone: 'Vallefresno (Ensenada de Zoram, 13.4 12.8)',
    isNew: false,
    youtubeId: null,
    isShort: false,
    prereq: 'Ninguna llave. La cadena principal arranca en Sierra Espolón (Tsunaman) y abre 3 misiones con Je\'neu Sancrea en Zoram\'gar (11, 34).',
    summary: '6 misiones Horda centradas en Avanzada de Zoram\'gar y Cima del Trueno, con el jefe oculto Barón Aquanis.',
    maps: [
      { title: 'Vallefresno · Avanzada de Zoram\'gar (11, 34) y Brazanegra (13.4, 12.8)', src: 'assets/mazmorras/map_09_ashenvale.jpg' }
    ],
    steps: [
      { where: 'Sierra Espolón', npc: 'Tsunaman', text: 'Toma la primera misión que te envía con Je\'neu Sancrea.' },
      { where: 'Vallefresno · Avanzada de Zoram\'gar (11, 34)', npc: 'Je\'neu Sancrea', text: 'Recoge sus 3 misiones de zafiros, núcleo elemental y Lorgus Jett.' },
      { where: 'Dentro (Ensenada de Zoram, 13.4, 12.8)', npc: 'Objetivos y globo', text: 'Consigue zafiros, mata a Lorgus Jett, recoge el globo del Barón Aquanis (tras Ghamoo-ra) y la cabeza de Señor Crepuscular Kelris.' },
      { where: 'Entregas', npc: 'Je\'neu y Bashana Runatótem (Cima del Trueno)', text: 'Entrega en Zoram\'gar y lleva la cabeza de Kelris a Bashana en Cima del Trueno.' }
    ],
    rewards: 'Anillo / Vara de Brazanegra y muy buena experiencia para subir de 24 a 29.',
    tip: 'Interactúa con el globo extraño en el agua para invocar al Barón Aquanis y no perder esa misión.'
  },
  {
    id: '10-ciudad-de-dalaran',
    num: '10',
    title: 'Ciudad de Dalaran',
    english: 'City of Dalaran',
    faction: 'Alianza',
    level: '28–33',
    minLevel: null,
    zone: 'Montañas de Alterac (junto al Lago Lordamere, 14.2 60.0)',
    isNew: true,
    youtubeId: null,
    isShort: false,
    prereq: 'Modera en Lago Lordamere da la llave de las cloacas y 2 misiones piden cadenas en Costasur (48, 60) o Arathi.',
    summary: 'Mazmorra nueva de WoW Forever ambientada en el enclave mágico de Dalaran, con 5 misiones repartidas en 4 puntos.',
    maps: [
      { title: 'Montañas de Alterac · Archimaga Celindra (14.2, 60) y Dalaran', src: 'assets/mazmorras/map_10_alterac.jpg' },
      { title: 'Laderas de Trabalomas · Costasur (48, 60) y Molino Tarren (62, 21)', src: 'assets/mazmorras/map_10_hillsbrad.jpg' },
      { title: 'Referencia visual · Entrada a la Ciudad de Dalaran', src: 'assets/mazmorras/ref_10_ciudad_dalaran.jpg' }
    ],
    steps: [
      { where: 'Ventormenta · Barrio de los Magos (49, 88) y El Parque (32, 63)', npc: 'Andromath y Shylamiir', text: 'Recoge las dos misiones iniciales en Ventormenta antes de viajar al norte.' },
      { where: 'Laderas de Trabalomas · Costasur (48, 60 · nv. 30)', npc: 'Emisario Jacques', text: 'Acepta el encargo diplomático camino a Alterac.' },
      { where: 'Alterac / Lago Lordamere (14.2, 60)', npc: 'Modera / Celindra', text: 'Consigue su misión y la llave de las cloacas para entrar.' },
      { where: 'Dentro de Ciudad de Dalaran', npc: 'Elementales y Enigma Arcano', text: 'Consigue mota Arcana, limpia elementales, recoge la flor y resuelve el Enigma Arcano.' },
      { where: 'Entregas', npc: 'Modera, Shylamiir y Andromath', text: 'Cierra las entregas en el lago y de vuelta en Ventormenta.' }
    ],
    rewards: 'Equipo azul de lanzador de hechizos y gran empuje hacia nivel 33.',
    tip: 'Coordina la visita con tu paso por Costasur / Trabalomas para recoger la misión del Emisario Jacques al subir a nivel 30.'
  },
  {
    id: '11-monasterio-escarlata-cementerio',
    num: '11',
    title: 'Monasterio Escarlata: Cementerio',
    english: 'Scarlet Monastery: Graveyard',
    faction: 'Horda',
    level: '28–38',
    minLevel: 21,
    zone: 'Claros de Tirisfal (noreste, 83.5 32.0)',
    isNew: false,
    youtubeId: null,
    isShort: false,
    prereq: 'Sin llave para Cementerio (la Llave Escarlata solo hace falta para Armería y Catedral). Faranell pide haber hecho Guano del Horado.',
    summary: 'El ala más rápida de Monasterio Escarlata: 3 misiones Horda con recompensa de corazones y la venganza de Vorrel.',
    maps: [
      { title: 'Entrañas · Varimathras (56, 92) y Faranell (48, 69)', src: 'assets/mazmorras/map_11_undercity.jpg' },
      { title: 'Claros de Tirisfal · Entrada Monasterio Escarlata (83.5, 32.0)', src: 'assets/mazmorras/map_11_tirisfal.jpg' }
    ],
    steps: [
      { where: 'Entrañas · Barrio Real (56, 92) y Apothecarium (48, 69)', npc: 'Varimathras y Faranell', text: 'Varimathras te manda al Monasterio; Faranell da Corazones de fervor (requiere previa Guano del Horado).' },
      { where: 'Claros de Tirisfal (noreste, 83.5, 32.0)', npc: 'Entrada izquierda (Cementerio)', text: 'Entra al ala izquierda de Monasterio Escarlata.' },
      { where: 'Dentro · Celdas antes de la cripta', npc: 'Vorrel Sengutz', text: 'Habla con Vorrel Sengutz para iniciar su cadena y junta 20 corazones de fervor.' },
      { where: 'Alterac · Lago Lordamere', npc: 'Nancy Vishas', text: 'Ve al campamento humano junto al lago para recuperar el anillo de Nancy Vishas.' },
      { where: 'Entregas', npc: 'Monika (Molino Tarren) y Faranell (Entrañas)', text: 'Entrega el anillo a Monika en Molino Tarren y los corazones a Faranell.' }
    ],
    rewards: 'Experiencia muy rápida para el salto de nivel 29–34 y piezas azules de los raros del Cementerio.',
    tip: 'Si vas en grupo de 5, recuerda el límite de 5 resets/hora en Forever para organizar tus pasadas.'
  },
  {
    id: '12-gnomeregan',
    num: '12',
    title: 'Gnomeregan',
    english: 'Gnomeregan',
    faction: 'Alianza',
    level: '29–38',
    minLevel: 19,
    zone: 'Dun Morogh (oeste de Forjaz, 30.5 36.3)',
    isNew: false,
    youtubeId: null,
    isShort: false,
    prereq: 'Opcional: Llave de taller del Electrocutor 6000 (puerta trasera). La Horda usa el teletransportador de Bahía del Botín tras la misión de Nogg (76, 25).',
    summary: '7 misiones entre Forjaz, Kharanos y Ventormenta con unos de los mejores pantalones de cuero/malla de nivel 30+.',
    maps: [
      { title: 'Dun Morogh · Kharanos (45, 49) y Entrada Gnomeregan (30.5, 36.3)', src: 'assets/mazmorras/map_12_dun_morogh.jpg' },
      { title: 'Forjaz · Ciudad Manitas (68, 49 y 47, 64)', src: 'assets/mazmorras/map_12_ironforge.jpg' }
    ],
    steps: [
      { where: 'Forjaz · Ciudad Manitas (68, 49 y 47, 64)', npc: 'Sobrechispa, Palmalicate, Funditubo y Mekkatorque', text: 'Recoge todas las misiones del barrio gnomo, incluida la del Rey Mekkatorque contra Termochufe.' },
      { where: 'Dun Morogh · Kharanos (45, 49)', npc: 'Oci Voltiflop', text: 'Acepta Gnogaine para cargar las botellas en el agua irradiada de la entrada.' },
      { where: 'Ventormenta (55, 12)', npc: 'Shoni el Shilenshioso', text: 'Acepta recolectar 24 entrañas robomecánicas.' },
      { where: 'Dentro de Gnomeregan (portal en 30.5, 36.3)', npc: 'Jefes y objetivos', text: 'Carga Gnogaine, limpia tarjetas perforadas, busca la memoria/esencias, entrañas de robots y derrota a Mekgineer Termochufe.' },
      { where: 'Entregas', npc: 'Forjaz, Kharanos y Ventormenta', text: 'Entrega en Ciudad Manitas para elegir pantalones Triprunner o anillo.' }
    ],
    rewards: 'Pantalones Triprunner (bis hasta nivel 45+ en físicos) y gran cantidad de experiencia.',
    tip: 'Cuidado con los saltos del túnel central: guarda todas las mascotas antes de saltar de los balcones para no pullear la planta baja.'
  }
];

export const UPCOMING_DUNGEONS = [
  { num: '13', faction: 'Horda', title: 'Monasterio Escarlata: Biblioteca', level: '29–39', zone: 'Claros de Tirisfal', key: 'Aquí se obtiene La llave Escarlata', isNew: false },
  { num: '14', faction: 'Alianza', title: 'La Ciudad Sumergida', level: '35–40', zone: 'Vega de Tuercespina', key: 'Cadenas en Costasur y Grom\'gol', isNew: true },
  { num: '15', faction: 'Horda', title: 'Horado Rajacieno', level: '30–40', zone: 'Los Baldíos', key: 'Ninguna', isNew: false },
  { num: '16', faction: 'Alianza', title: 'Bastión Krol\'dok', level: '40–45', zone: 'Riverglades', key: 'Ninguna conocida', isNew: true },
  { num: '17', faction: 'Horda', title: 'Monasterio Escarlata: Armería', level: '32–42', zone: 'Claros de Tirisfal', key: 'La llave Escarlata (o Ganzúa 175)', isNew: false },
  { num: '18', faction: 'Alianza', title: 'Uldaman', level: '42–52', zone: 'Tierras Inhóspitas', key: 'Ninguna', isNew: false },
  { num: '19', faction: 'Horda', title: 'Monasterio Escarlata: Catedral', level: '35–45', zone: 'Claros de Tirisfal', key: 'La llave Escarlata (o Ganzúa 175)', isNew: false },
  { num: '20', faction: 'Alianza', title: 'Zul\'Farrak', level: '44–54', zone: 'Tanaris', key: 'Marra de Zul\'Farrak (jefe Gahz\'rilla)', isNew: false },
  { num: '21', faction: 'Horda', title: 'Zahúrda Rajacieno', level: '40–50', zone: 'Los Baldíos', key: 'Ninguna', isNew: false },
  { num: '22', faction: 'Alianza', title: 'Prisión de Alcaz', level: '48–53', zone: 'Marjal Revolcafango', key: 'Ninguna conocida', isNew: true },
  { num: '23', faction: 'Horda', title: 'Maraudon', level: '45–57', zone: 'Desolace', key: 'Cetro de Celebras (portal rápido)', isNew: false },
  { num: '24', faction: 'Alianza', title: 'El Templo de Atal\'Hakkar', level: '50–60', zone: 'Pantano de las Penas', key: 'Pergamino de Yeh\'kinya (Avatar)', isNew: false },
  { num: '25', faction: 'Horda', title: 'Profundidades de Roca Negra', level: '52–60', zone: 'Montaña Roca Negra', key: 'Llave Sombratiniebla (o Ganzúa 280)', isNew: false },
  { num: '26', faction: 'Alianza', title: 'Cumbre de Roca Negra Inferior', level: '55–60', zone: 'Montaña Roca Negra', key: 'Gemas del Sello de Ascensión', isNew: false },
  { num: '27', faction: 'Horda', title: 'Bastión Faucenegra', level: '55–60', zone: 'Azshara', key: 'Tras Puertas de los Fúrbolg', isNew: true },
  { num: '28', faction: 'Alianza', title: 'Cumbre de Roca Negra Superior', level: '58–60', zone: 'Montaña Roca Negra', key: 'Sello de Ascensión (banda 10)', isNew: false },
  { num: '29', faction: 'Horda', title: 'El Bancal del Creador', level: '58–60', zone: 'Cráter de Un\'Goro', key: 'Cerca del Refugio de Marshal', isNew: true },
  { num: '30', faction: 'Alianza', title: 'La Masacre: Este', level: '58–60', zone: 'Feralas', key: 'Botín de Pusillín: Llave creciente', isNew: false },
  { num: '31', faction: 'Horda', title: 'La Masacre: Oeste', level: '58–60', zone: 'Feralas', key: 'Llave creciente (o Ganzúa 300)', isNew: false },
  { num: '32', faction: 'Alianza', title: 'La Masacre: Norte', level: '58–60', zone: 'Feralas', key: 'Llave creciente (o Ganzúa 300)', isNew: false },
  { num: '33', faction: 'Horda', title: 'Scholomance', level: '58–60', zone: 'Tierras Peste del Oeste', key: 'Llave esqueleto (Castel Darrow)', isNew: false },
  { num: '34', faction: 'Alianza', title: 'Stratholme', level: '58–60', zone: 'Tierras Peste del Este', key: 'Llave Escarlata y Llave de la ciudad (o Ganzúa 275)', isNew: false }
];
