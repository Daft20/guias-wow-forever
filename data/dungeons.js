export const DUNGEONS = [
  {
    "id": "01-sima-ignea",
    "num": "01",
    "title": "Sima Ígnea",
    "english": "Ragefire Chasm",
    "faction": "Horda",
    "level": "13–18",
    "minLevel": 10,
    "zone": "Orgrimmar (Hendidura de las Sombras, 52.0 49.0)",
    "isNew": false,
    "youtubeId": "EEbIGV29n2A",
    "isShort": true,
    "prereq": "Ninguna llave. Sacar Insignia de Teniente en Roca del Cráneo (Durotar, 55 10) para abrir Enemigos ocultos con Thrall.",
    "summary": "La mazmorra más accesible para arrancar en Horda: 6 misiones con arma azul/verde de Thrall y hasta 3 ciudades en ruta.",
    "maps": [
      {
        "title": "Durotar · Roca del Cráneo (55, 10) y Orgrimmar",
        "src": "assets/mazmorras/map_01_durotar.jpg"
      },
      {
        "title": "Orgrimmar · Thrall, Neeru y Portal Sima Ígnea",
        "src": "assets/mazmorras/map_01_orgrimmar.jpg"
      }
    ],
    "steps": [
      {
        "where": "Roca del Cráneo (Durotar, 55 10 al este de Orgrimmar)",
        "npc": "Agentes del Filo Ardiente",
        "text": "Entra a la cueva de Roca del Cráneo y mata sectarios hasta saquear la Insignia de Teniente."
      },
      {
        "where": "Orgrimmar · Valle de la Sabiduría (31.8, 37.8)",
        "npc": "Thrall",
        "text": "Entrega la insignia y avanza Enemigos ocultos hablando con Neeru Hojafuego."
      },
      {
        "where": "Orgrimmar · Hendidura de las Sombras (49.0, 50.0)",
        "npc": "Neeru Hojafuego",
        "text": "Recoge Matar a la bestia (Corazón de Taragaman el Hambriento)."
      },
      {
        "where": "Cima del Trueno · Alto del Anciano (70, 30) [Opcional]",
        "npc": "Rahauro",
        "text": "Buscando la cartera perdida (Maur Tótem Siniestro) y Midiendo fuerzas con el enemigo (8 troggs y 8 chamanes)."
      },
      {
        "where": "Entrañas · Barrio Real (56, 92) [Opcional]",
        "npc": "Varimathras",
        "text": "Poder destructivo: recoger Hechizos de las Sombras y Encantamientos desde el infierno."
      },
      {
        "where": "Dentro de Sima Ígnea (portal en 52.0, 49.0)",
        "npc": "Jefes y objetivos",
        "text": "Elimina a Ogglesílex (cueva derecha, busca a Maur), Taragaman el Hambriento (corazón), Bazzalan y Jergosh el Convocador."
      }
    ],
    "rewards": "Enemigos ocultos: Puñal hindú de Orgrimmar, Martillo, Hacha o Bastón de Orgrimmar (nv. 18). Cartera perdida: Brazales. Poder destructivo: Pantalones.",
    "tip": "Lleva un Mago o Sacerdote/Chamán para cortar Onda de curación de los chamanes y alejar a Taragaman de la lava.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · 1 paso rápido",
    "prequestLabelEn": "No key · 1 quick step",
    "isRecommended": true,
    "recReason": "Mejor inicio Horda: sin llave, 6 misiones juntas y arma de Thrall al salir",
    "recReasonEn": "Best Horde opener: no key, 6 stacked quests & Thrall weapon reward"
  },
  {
    "id": "02-salon-de-los-feudales",
    "num": "02",
    "title": "El Salón de los Feudales",
    "english": "Hall of Thanes",
    "faction": "Alianza",
    "level": "13–18",
    "minLevel": null,
    "zone": "Forjaz (Antigua Forjaz, puerta izquierda de la Sala del Trono)",
    "isNew": true,
    "youtubeId": "jPTSoPq5xbc",
    "isShort": true,
    "prereq": "Ninguna llave. El Mapa Hierro Negro cae de espías Hierro Negro al sureste de Dun Morogh (64.8, 58.4) para iniciar la prequest oculta.",
    "summary": "Mazmorra nueva de WoW Forever bajo Forjaz con prequest secreta de los espías Hierro Negro.",
    "maps": [
      {
        "title": "Dun Morogh · Farsen (64.8, 58.4) y Forjaz",
        "src": "assets/mazmorras/map_02_dun_morogh.jpg"
      },
      {
        "title": "Forjaz · Thom Filch (32.6, 44.6) y Antigua Forjaz",
        "src": "assets/mazmorras/map_02_ironforge.jpg"
      },
      {
        "title": "Referencia visual · Entrada bajo Forjaz",
        "src": "assets/mazmorras/ref_02_salon_feudales.jpg"
      }
    ],
    "steps": [
      {
        "where": "Sureste de Dun Morogh",
        "npc": "Espías Hierro Negro",
        "text": "Derrota espías hasta saquear el Mapa Hierro Negro y úsalo para abrir Mapa subterráneo."
      },
      {
        "where": "Dun Morogh · Cantera Gol'Golar (64.8, 58.4)",
        "npc": "Videnterra Farsen",
        "text": "Entrega el mapa e inicia Incursión en la Antigua Forjaz."
      },
      {
        "where": "Forjaz · Antigua Forjaz (32.6, 44.6, puerta izq. Sala del Trono)",
        "npc": "Thom Filch y Afadra Murocre",
        "text": "Recoge Reliquias importantes y Los muertos sin descanso antes de cruzar el portal."
      },
      {
        "where": "Dentro · Antiguas galerías",
        "npc": "Faldrim",
        "text": "Completa Un agravio antiguo derrotando a Faldrim."
      },
      {
        "where": "Dentro · Sala final",
        "npc": "Durgen Martillo Funesto",
        "text": "Recoge El tratado de entendimiento y la cabeza de Durgen Martillo Funesto."
      },
      {
        "where": "Regreso",
        "npc": "Farsen, Thom Filch y Afadra",
        "text": "Entrega todas las misiones y reclama el premio final con Farsen."
      }
    ],
    "rewards": "Gran martillo de Forjaz, un arcabuz o Llamarada profunda.",
    "tip": "Limpia los saqueadores alrededor antes de pullear a Durgen Martillo Funesto: lanza miedo en área.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Prequest en Dun Morogh",
    "prequestLabelEn": "No key · Dun Morogh drop",
    "isRecommended": true,
    "recReason": "Nueva en Forever bajo Forjaz: entrada sin llave y equipo temprano fuerte",
    "recReasonEn": "New Forever dungeon under Ironforge: no key & strong early gear"
  },
  {
    "id": "03-ruinas-de-lordaeron",
    "num": "03",
    "title": "Ruinas de Lordaeron",
    "english": "Ruins of Lordaeron",
    "faction": "Horda",
    "level": "15–20",
    "minLevel": null,
    "zone": "Claros de Tirisfal (sobre Entrañas)",
    "isNew": true,
    "youtubeId": "V2fGp_upFhY",
    "isShort": true,
    "prereq": "Ninguna llave. Algunas misiones requieren avanzar cadenas en Claros de Tirisfal y Bosque de Argénteos.",
    "summary": "Instancia nueva de WoW Forever situada encima de Entrañas con 5 misiones, 2 cadenas previas y una misión secreta dentro.",
    "maps": [
      {
        "title": "Claros de Tirisfal · Linnea (65.6, 60.2) y Ruinas",
        "src": "assets/mazmorras/map_03_tirisfal.jpg"
      },
      {
        "title": "Bosque de Argénteos · El Sepulcro (42.8, 40.8)",
        "src": "assets/mazmorras/map_03_silverpine.jpg"
      },
      {
        "title": "Referencia visual · Portal en las Ruinas de Lordaeron",
        "src": "assets/mazmorras/ref_03_ruinas_lordaeron.jpg"
      }
    ],
    "steps": [
      {
        "where": "Claros de Tirisfal · campamento al salir de Entrañas (65.6, 60.2)",
        "npc": "Linnea y Kristof",
        "text": "Haz Patrulla de la retaguardia con Linnea para desbloquear La cólera de Rath'mael con Kristof."
      },
      {
        "where": "Bosque de Argénteos · El Sepulcro (44.6, 42.8)",
        "npc": "Tabitha Tejecorazón",
        "text": "Acepta Una petición aterradora."
      },
      {
        "where": "El Sepulcro (42.8, 40.8) → Entrañas",
        "npc": "Boticario Renferrel → Faranell → Theodore Griffs",
        "text": "Completa Una fórmula mortal ×3 con Renferrel, ve con Faranell y toma La nueva peste con Theodore Griffs."
      },
      {
        "where": "Entrañas · El Apothecarium (57.8, 89.8)",
        "npc": "Morbin Penívea",
        "text": "Acepta Justicia de la Luz (recoger 25 extremidades)."
      },
      {
        "where": "Dentro de Ruinas de Lordaeron (encima de Entrañas)",
        "npc": "Jefes y secreto",
        "text": "Derrota a Colmimarchito (la cepa), El Barón (su cabeza), Rath'mael, Edward Tejecorazón y busca la misión secreta interior."
      }
    ],
    "rewards": "Equipo de nivel 18–22 y reputación de los Renegados tras entregar en el campamento, El Sepulcro y El Apothecarium.",
    "tip": "Si ya hiciste las cadenas del Boticario en Tirisfal y Argénteos, desbloquearás todas las misiones del recorrido en una sola visita.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Cadenas previas",
    "prequestLabelEn": "No key · Prior zone chains"
  },
  {
    "id": "04-minas-de-la-muerte",
    "num": "04",
    "title": "Las Minas de la Muerte",
    "english": "The Deadmines",
    "faction": "Alianza",
    "level": "18–23",
    "minLevel": 10,
    "zone": "Páramos de Poniente (Arroyo de la Luna, 42.4 70.4)",
    "isNew": false,
    "youtubeId": "BlfB0ZojyXc",
    "isShort": true,
    "prereq": "Ninguna llave. La Hermandad Defias exige 6 pasos previos desde Colina del Centinela (56, 47).",
    "summary": "Clásico de Alianza con 7 misiones, recompensa de pecho azul/verde icónica y entrega extra con Baros Alexston.",
    "maps": [
      {
        "title": "Páramos de Poniente · Colina del Centinela (56, 47) y Arroyo (42, 70)",
        "src": "assets/mazmorras/map_04_westfall.jpg"
      },
      {
        "title": "Ventormenta · Wilder (65, 21) y Shoni (55, 13)",
        "src": "assets/mazmorras/map_04_stormwind.jpg"
      }
    ],
    "steps": [
      {
        "where": "Páramos de Poniente · Colina del Centinela (56, 47 y 52.6, 53.2)",
        "npc": "Gryan Mantorrecio, Exploradora Riell y Alba Lunajusta",
        "text": "Recoge las misiones arriba de la torre (Riell), con Gryan y empieza la cadena de Alba hasta Destrucción en las Minas de la Muerte."
      },
      {
        "where": "Villa del Lago → Colina del Centinela",
        "npc": "Wiley el Negro → Gryan",
        "text": "Avanza La Hermandad Defias hasta quedar listo para traer la cabeza de Edwin VanCleef."
      },
      {
        "where": "Ventormenta · Distrito de los Enanos (65, 21 y 55, 13)",
        "npc": "Wilder Cardortiga y Shoni el Shilenshioso",
        "text": "Recoge las misiones de pólvora, tarjetas de sindicato y componentes de trituradora."
      },
      {
        "where": "Dentro (bajo Arroyo de la Luna, 42.4, 70.4)",
        "npc": "Jefes y objetos",
        "text": "Recoge pañuelos rojos, tarjetas, insignia, piezas de la Trituradora Piñonera, explosivos, la cabeza de VanCleef y La carta sin enviar."
      },
      {
        "where": "Entregas",
        "npc": "Alba, Gryan, Riell, Wilder, Shoni y Baros Alexston",
        "text": "Entrega a Alba en la salida y completa la vuelta en Colina del Centinela y Ventormenta (lleva La carta sin enviar a Baros Alexston)."
      }
    ],
    "rewards": "Armadura de la Hermandad / Túnica de los Defias y armas excelentes para subir al 25.",
    "tip": "No olvides lootear La carta sin enviar del cuerpo de Edwin VanCleef para desbloquear la misión extra en Ventormenta.",
    "prequestTier": "larga",
    "prequestLabel": "Sin llave · Cadena Defias (6 pasos)",
    "prequestLabelEn": "No key · Defias chain (6 steps)"
  },
  {
    "id": "05-cuevas-de-los-lamentos",
    "num": "05",
    "title": "Cuevas de los Lamentos",
    "english": "Wailing Caverns",
    "faction": "Horda",
    "level": "15–25",
    "minLevel": 10,
    "zone": "Los Baldíos (al suroeste de El Cruce, 45.5 35.5)",
    "isNew": false,
    "youtubeId": "gBEM-YZ47_U",
    "isShort": true,
    "prereq": "Ninguna llave. Líderes del Colmillo pide 5 pasos previos iniciando con Tonga Runatótem en El Cruce.",
    "summary": "7 misiones repartidas entre Cima del Trueno, El Cruce, Trinquete y la cueva oculta sobre la entrada.",
    "maps": [
      {
        "title": "Los Baldíos · El Cruce, Trinquete y Entrada (45.5, 35.5)",
        "src": "assets/mazmorras/map_05_barrens.jpg"
      },
      {
        "title": "Cima del Trueno · Zamah (34, 21) y Nara Bravacrín (76, 30)",
        "src": "assets/mazmorras/map_05_thunder_bluff.jpg"
      }
    ],
    "steps": [
      {
        "where": "Cima del Trueno (34, 21 y 76, 30)",
        "npc": "Zamah y Nara Bravacrín",
        "text": "Acepta Repitilia (Zamah) y prepara Líderes del Colmillo (Nara Bravacrín)."
      },
      {
        "where": "Los Baldíos · El Cruce (52, 32)",
        "npc": "Tonga Runatótem",
        "text": "Inicia la cadena de los oasis hasta desbloquear Líderes del Colmillo (las 4 gemas)."
      },
      {
        "where": "Los Baldíos · Trinquete (62, 37)",
        "npc": "Mebok Mizzyrix y Pelardo",
        "text": "Recoge esencias y la misión de la botella de 99 años (dentro cerca de los colmillos/murlocs)."
      },
      {
        "where": "Encima de la entrada (cueva alta, 46, 35)",
        "npc": "Nalpak y Ebru",
        "text": "Acepta Deviate Hides y Smart Drinks / limpieza antes de bajar."
      },
      {
        "where": "Dentro (portal en 45.5, 35.5)",
        "npc": "4 Señores del Colmillo + Mutanus",
        "text": "Reúne reptilias, cueros, esencias, las 4 gemas de los señores y escolta al discípulo para el evento de Naralex (jefe final Mutanus)."
      }
    ],
    "rewards": "Bastón / Espada de Crestalluna / Guantes de colmillo y gran carga de XP de 18 a 24.",
    "tip": "Al terminar los 4 señores, habla con el discípulo en la entrada para que camine hasta Naralex y aparezca Mutanus el Devorador.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Da Hoguera 5 huecos",
    "prequestLabelEn": "No key · Drops 5-slot Campfire",
    "isRecommended": true,
    "recReason": "Obligatoria en Forever: cae el plano de Hoguera de oficial (5 huecos) en Lord Serpentis",
    "recReasonEn": "Must-run in Forever: drops Journeyman Campfire (5 slots) from Lord Serpentis"
  },
  {
    "id": "06-las-mazmorras",
    "num": "06",
    "title": "Las Mazmorras (Ventormenta)",
    "english": "The Stockade",
    "faction": "Alianza",
    "level": "22–30",
    "minLevel": 15,
    "zone": "Ventormenta (Distrito del Canal, 41.0 58.0)",
    "isNew": false,
    "youtubeId": "YTG45gTxB_I",
    "isShort": true,
    "prereq": "Ninguna llave. 3 de sus 6 misiones arrancan fuera de Ventormenta (Dun Modr 49, 18 · Villa del Lago 26, 46 · Villa Oscura 42, 47).",
    "summary": "Instancia cortita ideal para farmear XP rápida siempre que recojas antes las 3 misiones de los pueblos cercanos.",
    "maps": [
      {
        "title": "Ventormenta · Alcaide Thelagua y Portal (41, 58)",
        "src": "assets/mazmorras/map_06_stormwind.jpg"
      },
      {
        "title": "Crestagrana · Guardia Berton (Villa del Lago 26, 46)",
        "src": "assets/mazmorras/map_06_redridge_wetlands.jpg"
      }
    ],
    "steps": [
      {
        "where": "Los Humedales · Dun Modr (49, 18)",
        "npc": "Motley Garmason",
        "text": "Recoge la misión de las 3 cabezas / Enanos Hierro Negro."
      },
      {
        "where": "Montañas Crestagrana · Villa del Lago (26, 46)",
        "npc": "Guardia Berton",
        "text": "Acepta El color de la sangre (pañuelos rojos)."
      },
      {
        "where": "Bosque del Ocaso · Villa Oscura (42, 47)",
        "npc": "Consejero Tallolino",
        "text": "Recoge Crimen y castigo (mano de Dextren Ward)."
      },
      {
        "where": "Ventormenta (Casco Antiguo y Canal 41, 58)",
        "npc": "Nikova Raskol (patrulla) y Alcaide Thelagua",
        "text": "Habla con Nikova Raskol (patrulla por Casco Antiguo) y con el Alcaide Thelagua en la puerta."
      },
      {
        "where": "Dentro (portal en 41.0, 58.0)",
        "npc": "Pabellones",
        "text": "Reúne pañuelos rojos, la mano de Dextren Ward, 3 cabezas de jefes y limpia prisioneros (jefe Bazil Thredd)."
      }
    ],
    "rewards": "XP muy densa en menos de 25 minutos y recompensas azules/verdes entre Ventormenta y los tres pueblos.",
    "tip": "Muchos entran solo con la del Alcaide: recoge antes las de Villa Oscura, Villa del Lago y Dun Modr para sacar casi un nivel entero.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · 3 zonas externas",
    "prequestLabelEn": "No key · 3 outside zones"
  },
  {
    "id": "07-colmillo-oscuro",
    "num": "07",
    "title": "Castillo de Colmillo Oscuro",
    "english": "Shadowfang Keep",
    "faction": "Horda",
    "level": "22–30",
    "minLevel": 14,
    "zone": "Bosque de Argénteos (sobre Aldea Piroleña, 42.6 66.6)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Necesitas nivel 18 para aceptar las dos misiones de El Sepulcro.",
    "summary": "3 misiones muy concentradas (2 en El Sepulcro y 1 en Entrañas) y el icónico anillo/toga de Arugal.",
    "maps": [
      {
        "title": "Bosque de Argénteos · Sepulcro (43, 40) y Colmillo Oscuro (42.6, 66.6)",
        "src": "assets/mazmorras/map_07_silverpine.jpg"
      },
      {
        "title": "Entrañas · Vigilante Bel'dugur (53, 54)",
        "src": "assets/mazmorras/map_07_undercity.jpg"
      }
    ],
    "steps": [
      {
        "where": "Bosque de Argénteos · El Sepulcro (nv. 18 · 43, 41)",
        "npc": "Hadrec y Dalar Tejalba",
        "text": "Recoge Corazones de mortacechador y Arugal debe morir."
      },
      {
        "where": "Entrañas · Apothecarium (53, 54)",
        "npc": "Bel'dugur",
        "text": "Acepta El Libro de Ur (está en la biblioteca sobre la primera gran sala tras cruzar el patio)."
      },
      {
        "where": "Dentro · Celdas iniciales",
        "npc": "Vincent",
        "text": "Libera a Vincent tras matar al primer jefe para abrir la puerta del patio."
      },
      {
        "where": "Dentro · Biblioteca y torre final (42.6, 66.6)",
        "npc": "Libro de Ur y Archimagus Arugal",
        "text": "Coge el Libro de Ur, junta mortacechadores y derrota a Arugal (lleva la cabeza a Dalar Tejalba)."
      }
    ],
    "rewards": "Sello de Argénteos / Anillo de Arugal y equipo azul de hechicero/cazador muy duradero.",
    "tip": "El Libro de Ur suele pasarse de largo: está sobre la mesa en la sala alta antes de salir hacia las murallas exteriores.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Solo Nv. 18",
    "prequestLabelEn": "No key · Just Lvl 18",
    "isRecommended": true,
    "recReason": "Muy rápida sin prequests largas: misiones directas en El Sepulcro y botín brutal",
    "recReasonEn": "Fast run with minimal setup: direct Sepulcher quests & top loot"
  },
  {
    "id": "08-excavacion-los-humedales",
    "num": "08",
    "title": "Excavación: Los Humedales",
    "english": "Excavation Site",
    "faction": "Alianza",
    "level": "24–29",
    "minLevel": null,
    "zone": "Los Humedales (sobre la Excavación de Whelgar)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Dos misiones arrancan al recoger una reliquia de titán dentro de la instancia.",
    "summary": "Nueva mazmorra de WoW Forever con 8 misiones (4 previas antes de entrar + cadena titánica interior).",
    "maps": [
      {
        "title": "Los Humedales · Menethil, Guardaverde y Excavación Whelgar",
        "src": "assets/mazmorras/map_08_wetlands.jpg"
      },
      {
        "title": "Referencia visual · Entrada sobre la Excavación de Whelgar",
        "src": "assets/mazmorras/ref_08_excavacion_humedales.jpg"
      }
    ],
    "steps": [
      {
        "where": "Los Humedales · Puerto de Menethil (8, 55 y 12, 59)",
        "npc": "Halloran y Caitlin Pastal",
        "text": "Recoge las misiones iniciales en el puerto."
      },
      {
        "where": "Los Humedales · Arboleda del Guardaverde (56.2, 40.6)",
        "npc": "Rethiel el Guardaverde",
        "text": "Acepta su misión ecológica antes de acercarte a la excavación."
      },
      {
        "where": "Villa del Lago (25.6, 46.6)",
        "npc": "Dorin Filosón",
        "text": "Toma el encargo en Crestagrana para aprovechar la vuelta."
      },
      {
        "where": "Dentro (sobre la Excavación de Whelgar)",
        "npc": "Objetos y Daewyn",
        "text": "Consigue núcleo, pellejos, ayuda a Ardin, encuentra a Daewyn y recoge la reliquia titánica."
      },
      {
        "where": "Entregas",
        "npc": "Whelgar → Magellas (Forjaz), Rethiel, Halloran, Caitlin y Dorin",
        "text": "Entrega la reliquia titánica a Whelgar y luego con Magellas en Forjaz."
      }
    ],
    "rewards": "Excelente botín y XP de rango 24–29 en Alianza antes de dar el salto a Gnomeregan o Dalaran.",
    "tip": "Revisa bien la reliquia titánica dentro para no salir sin activar su cadena hacia Forjaz. (Hotfix 1 dic: reducido el efecto de podredumbre Muculet).",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Misiones dentro",
    "prequestLabelEn": "No key · In-dungeon quests",
    "isRecommended": true,
    "recReason": "Nueva en Forever con cero fricción: 2 misiones arrancan al recoger la reliquia dentro",
    "recReasonEn": "New Forever dungeon with zero friction: 2 quests start inside"
  },
  {
    "id": "09-cavernas-de-brazanegra",
    "num": "09",
    "title": "Cavernas de Brazanegra",
    "english": "Blackfathom Deeps",
    "faction": "Horda",
    "level": "24–32",
    "minLevel": 15,
    "zone": "Vallefresno (Ensenada de Zoram, 13.4 12.8)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. La cadena principal arranca en Sierra Espolón (Tsunaman) y abre 3 misiones con Je'neu Sancrea en Zoram'gar (11, 34).",
    "summary": "6 misiones Horda centradas en Avanzada de Zoram'gar y Cima del Trueno, con el jefe oculto Barón Aquanis.",
    "maps": [
      {
        "title": "Vallefresno · Avanzada de Zoram'gar (11, 34) y Brazanegra (13.4, 12.8)",
        "src": "assets/mazmorras/map_09_ashenvale.jpg"
      }
    ],
    "steps": [
      {
        "where": "Sierra Espolón",
        "npc": "Tsunaman",
        "text": "Toma la primera misión que te envía con Je'neu Sancrea."
      },
      {
        "where": "Vallefresno · Avanzada de Zoram'gar (11, 34)",
        "npc": "Je'neu Sancrea",
        "text": "Recoge sus 3 misiones de zafiros, núcleo elemental y Lorgus Jett."
      },
      {
        "where": "Dentro (Ensenada de Zoram, 13.4, 12.8)",
        "npc": "Objetivos y globo",
        "text": "Consigue zafiros, mata a Lorgus Jett, recoge el globo del Barón Aquanis (tras Ghamoo-ra) y la cabeza de Señor Crepuscular Kelris."
      },
      {
        "where": "Entregas",
        "npc": "Je'neu y Bashana Runatótem (Cima del Trueno)",
        "text": "Entrega en Zoram'gar y lleva la cabeza de Kelris a Bashana en Cima del Trueno."
      }
    ],
    "rewards": "Anillo / Vara de Brazanegra y muy buena experiencia para subir de 24 a 29.",
    "tip": "Interactúa con el globo extraño en el agua para invocar al Barón Aquanis y no perder esa misión.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Inicia en Sierra Espolón",
    "prequestLabelEn": "No key · Starts in Stonetalon"
  },
  {
    "id": "10-ciudad-de-dalaran",
    "num": "10",
    "title": "Ciudad de Dalaran",
    "english": "City of Dalaran",
    "faction": "Alianza",
    "level": "28–33",
    "minLevel": null,
    "zone": "Montañas de Alterac (junto al Lago Lordamere, 14.2 60.0)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Modera en Lago Lordamere da la llave de las cloacas y 2 misiones piden cadenas en Costasur (48, 60) o Arathi.",
    "summary": "Mazmorra nueva de WoW Forever ambientada en el enclave mágico de Dalaran, con 5 misiones repartidas en 4 puntos.",
    "maps": [
      {
        "title": "Montañas de Alterac · Archimaga Celindra (14.2, 60) y Dalaran",
        "src": "assets/mazmorras/map_10_alterac.jpg"
      },
      {
        "title": "Laderas de Trabalomas · Costasur (48, 60) y Molino Tarren (62, 21)",
        "src": "assets/mazmorras/map_10_hillsbrad.jpg"
      },
      {
        "title": "Referencia visual · Entrada a la Ciudad de Dalaran",
        "src": "assets/mazmorras/ref_10_ciudad_dalaran.jpg"
      }
    ],
    "steps": [
      {
        "where": "Ventormenta · Barrio de los Magos (49, 88) y El Parque (32, 63)",
        "npc": "Andromath y Shylamiir",
        "text": "Recoge las dos misiones iniciales en Ventormenta antes de viajar al norte."
      },
      {
        "where": "Laderas de Trabalomas · Costasur (48, 60 · nv. 30)",
        "npc": "Emisario Jacques",
        "text": "Acepta el encargo diplomático camino a Alterac."
      },
      {
        "where": "Alterac / Lago Lordamere (14.2, 60)",
        "npc": "Modera / Celindra",
        "text": "Consigue su misión y la llave de las cloacas para entrar."
      },
      {
        "where": "Dentro de Ciudad de Dalaran",
        "npc": "Elementales y Enigma Arcano",
        "text": "Consigue mota Arcana, limpia elementales, recoge la flor y resuelve el Enigma Arcano."
      },
      {
        "where": "Entregas",
        "npc": "Modera, Shylamiir y Andromath",
        "text": "Cierra las entregas en el lago y de vuelta en Ventormenta."
      }
    ],
    "rewards": "Equipo azul de lanzador de hechizos y gran empuje hacia nivel 33.",
    "tip": "Coordina la visita con tu paso por Costasur / Trabalomas para recoger la misión del Emisario Jacques al subir a nivel 30. (Hotfix 1 dic: corregida la palanca de la rejilla de las cloacas que se quedaba bloqueada).",
    "prequestTier": "larga",
    "prequestLabel": "Llave cloacas + cadena previa",
    "prequestLabelEn": "Sewer key + prior chain"
  },
  {
    "id": "11-monasterio-escarlata-cementerio",
    "num": "11",
    "title": "Monasterio Escarlata: Cementerio",
    "english": "Scarlet Monastery: Graveyard",
    "faction": "Horda",
    "level": "28–38",
    "minLevel": 21,
    "zone": "Claros de Tirisfal (noreste, 83.5 32.0)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Sin llave para Cementerio (la Llave Escarlata solo hace falta para Armería y Catedral). Faranell pide haber hecho Guano del Horado.",
    "summary": "El ala más rápida de Monasterio Escarlata: 3 misiones Horda con recompensa de corazones y la venganza de Vorrel.",
    "maps": [
      {
        "title": "Entrañas · Varimathras (56, 92) y Faranell (48, 69)",
        "src": "assets/mazmorras/map_11_undercity.jpg"
      },
      {
        "title": "Claros de Tirisfal · Entrada Monasterio Escarlata (83.5, 32.0)",
        "src": "assets/mazmorras/map_11_tirisfal.jpg"
      }
    ],
    "steps": [
      {
        "where": "Entrañas · Barrio Real (56, 92) y Apothecarium (48, 69)",
        "npc": "Varimathras y Faranell",
        "text": "Varimathras te manda al Monasterio; Faranell da Corazones de fervor (requiere previa Guano del Horado)."
      },
      {
        "where": "Claros de Tirisfal (noreste, 83.5, 32.0)",
        "npc": "Entrada izquierda (Cementerio)",
        "text": "Entra al ala izquierda de Monasterio Escarlata."
      },
      {
        "where": "Dentro · Celdas antes de la cripta",
        "npc": "Vorrel Sengutz",
        "text": "Habla con Vorrel Sengutz para iniciar su cadena y junta 20 corazones de fervor."
      },
      {
        "where": "Alterac · Lago Lordamere",
        "npc": "Nancy Vishas",
        "text": "Ve al campamento humano junto al lago para recuperar el anillo de Nancy Vishas."
      },
      {
        "where": "Entregas",
        "npc": "Monika (Molino Tarren) y Faranell (Entrañas)",
        "text": "Entrega el anillo a Monika en Molino Tarren y los corazones a Faranell."
      }
    ],
    "rewards": "Experiencia muy rápida para el salto de nivel 29–34 y piezas azules de los raros del Cementerio.",
    "tip": "Si vas en grupo de 5, recuerda el límite de 5 resets/hora en Forever para organizar tus pasadas.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Pide Guano del Horado",
    "prequestLabelEn": "No key · Needs RFK guano"
  },
  {
    "id": "12-gnomeregan",
    "num": "12",
    "title": "Gnomeregan",
    "english": "Gnomeregan",
    "faction": "Alianza",
    "level": "29–38",
    "minLevel": 19,
    "zone": "Dun Morogh (oeste de Forjaz, 30.5 36.3)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Opcional: Llave de taller del Electrocutor 6000 (puerta trasera). La Horda usa el teletransportador de Bahía del Botín tras la misión de Nogg (76, 25).",
    "summary": "7 misiones entre Forjaz, Kharanos y Ventormenta con unos de los mejores pantalones de cuero/malla de nivel 30+.",
    "maps": [
      {
        "title": "Dun Morogh · Kharanos (45, 49) y Entrada Gnomeregan (30.5, 36.3)",
        "src": "assets/mazmorras/map_12_dun_morogh.jpg"
      },
      {
        "title": "Forjaz · Ciudad Manitas (68, 49 y 47, 64)",
        "src": "assets/mazmorras/map_12_ironforge.jpg"
      }
    ],
    "steps": [
      {
        "where": "Forjaz · Ciudad Manitas (68, 49 y 47, 64)",
        "npc": "Sobrechispa, Palmalicate, Funditubo y Mekkatorque",
        "text": "Recoge todas las misiones del barrio gnomo, incluida la del Rey Mekkatorque contra Termochufe."
      },
      {
        "where": "Dun Morogh · Kharanos (45, 49)",
        "npc": "Oci Voltiflop",
        "text": "Acepta Gnogaine para cargar las botellas en el agua irradiada de la entrada."
      },
      {
        "where": "Ventormenta (55, 12)",
        "npc": "Shoni el Shilenshioso",
        "text": "Acepta recolectar 24 entrañas robomecánicas."
      },
      {
        "where": "Dentro de Gnomeregan (portal en 30.5, 36.3)",
        "npc": "Jefes y objetivos",
        "text": "Carga Gnogaine, limpia tarjetas perforadas, busca la memoria/esencias, entrañas de robots y derrota a Mekgineer Termochufe."
      },
      {
        "where": "Entregas",
        "npc": "Forjaz, Kharanos y Ventormenta",
        "text": "Entrega en Ciudad Manitas para elegir pantalones Triprunner o anillo."
      }
    ],
    "rewards": "Pantalones Triprunner (bis hasta nivel 45+ en físicos) y gran cantidad de experiencia.",
    "tip": "Cuidado con los saltos del túnel central: guarda todas las mascotas antes de saltar de los balcones para no pullear la planta baja.",
    "prequestTier": "larga",
    "prequestLabel": "Llave opcional · Teletransporte Horda",
    "prequestLabelEn": "Optional key · Horde teleporter"
  },
  {
    "id": "13-monasterio-escarlata-biblioteca",
    "num": "13",
    "title": "Monasterio Escarlata: Biblioteca",
    "english": "Scarlet Monastery: Library",
    "faction": "Horda",
    "level": "29–39",
    "minLevel": 21,
    "zone": "Claros de Tirisfal (noreste, 83.5 32.0 · ala derecha)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "No exige llave para entrar; AQUÍ se consigue La llave Escarlata en el cofre tras Arcanista Doan (indispensable para Armería y Catedral).",
    "summary": "El ala obligatoria de Monasterio Escarlata: suelta La llave Escarlata en el cofre de Doan y la icónica Vara ilusoria.",
    "maps": [
      {
        "title": "Claros de Tirisfal · Entrada Monasterio Escarlata (83.5, 32.0)",
        "src": "assets/mazmorras/map_11_tirisfal.jpg"
      },
      {
        "title": "Cima del Trueno · Sabio Buscaverdades (36, 26)",
        "src": "assets/mazmorras/map_13_thunder_bluff.jpg"
      },
      {
        "title": "Entrañas · Parqual Fintallas (57, 65) y Varimathras (56, 92)",
        "src": "assets/mazmorras/map_13_undercity.jpg"
      }
    ],
    "steps": [
      {
        "where": "Cima del Trueno · Primer Alto (36, 26)",
        "npc": "Sabio Buscaverdades",
        "text": "Acepta Compendio de los caídos (nota: los No-muertos no pueden recogerla)."
      },
      {
        "where": "Entrañas · El Apothecarium (57, 65)",
        "npc": "Parqual Fintallas",
        "text": "Toma Prueba de conocimiento (exige haber iniciado la cadena de Las Mil Agujas en 54, 42)."
      },
      {
        "where": "Entrañas · Barrio Real (56, 92)",
        "npc": "Varimathras",
        "text": "Recoge Hacia el Monasterio Escarlata (requiere matar a Loksey aquí en Biblioteca)."
      },
      {
        "where": "Forjaz · Sala de los Exploradores (75, 12) [Alianza]",
        "npc": "Bibliotecaria Mae Polvo",
        "text": "Acepta Mitología de los Titanes."
      },
      {
        "where": "Dentro de Biblioteca (cofre tras Arcanista Doan)",
        "npc": "Arcanista Doan y Maestro de canes Loksey",
        "text": "Recoge el libro tras Doan y ¡NO salgas sin abrir el Cofre fuerte de Doan para llevarte La llave Escarlata!"
      }
    ],
    "rewards": "La llave Escarlata (abre Armería y Catedral), Vara ilusoria, Escudo hipnótico y misiones Hacia el Monasterio Escarlata.",
    "tip": "Todos los jugadores de la banda pueden lootear La llave Escarlata del cofre de Doan tras matarlo: asegura que al menos un amigo o tú la guarde.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Da Llave Escarlata",
    "prequestLabelEn": "No key · Gives Scarlet Key",
    "isRecommended": true,
    "recReason": "Entrada directa sin llave y abre Armería, Catedral y Stratholme Vivo al sacar la llave",
    "recReasonEn": "No key needed & unlocks Armory, Cathedral and Live Strat via Scarlet Key"
  },
  {
    "id": "14-la-ciudad-sumergida",
    "num": "14",
    "title": "La Ciudad Sumergida",
    "english": "The Drowned City",
    "faction": "Alianza",
    "level": "35–40",
    "minLevel": null,
    "zone": "Vega de Tuercespina (entrada bajo el agua frente a la costa)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Cadenas previas con Cronista Dibbs en Costasur (50.6, 57.0) y con Kin'weelay en Grom'gol (32.2, 27.8).",
    "summary": "Mazmorra nueva de WoW Forever ambientada en unas ruinas trol sumergidas en la costa de Tuercespina (el interior es seco).",
    "maps": [
      {
        "title": "Costasur · Cronista Dibbs (50.6, 57.0)",
        "src": "assets/mazmorras/map_14_hillsbrad.jpg"
      },
      {
        "title": "Tuercespina · Grom'gol (32, 28) y Bahía del Botín (27, 77)",
        "src": "assets/mazmorras/map_14_stranglethorn.jpg"
      },
      {
        "title": "Referencia visual · Entrada de La Ciudad Sumergida",
        "src": "assets/mazmorras/ref_14_ciudad_sumergida.jpg"
      }
    ],
    "steps": [
      {
        "where": "Laderas de Trabalomas · Costasur (50.6, 57.0) [Alianza]",
        "npc": "Cronista Dibbs",
        "text": "Completa La segunda rebelión / Brujería trol para desbloquear Magias de la Ciudad Sumergida y Tomar dos con agua."
      },
      {
        "where": "Montañas de Alterac · Dalaran (15.6, 73.6)",
        "npc": "Archimago Timear",
        "text": "Recoge Secretos Gurubashi antiguos."
      },
      {
        "where": "Vega de Tuercespina · Bahía del Botín (27.0, 77.2) [Neutral]",
        "npc": "Krazek",
        "text": "Acepta Suspicaces Videntes de sal y El Capitán Vidente de sal."
      },
      {
        "where": "Vega de Tuercespina · Grom'gol (32.2, 28.0) [Horda]",
        "npc": "Kin'weelay y Comandante Aggro'gosh",
        "text": "Completa El Arrecife Vil y Enemigos en el agua para abrir sus 2 misiones de mazmorra."
      },
      {
        "where": "Dentro (bajo el agua frente a la costa)",
        "npc": "Zul'Alai, Capitán Dreadrise y Min'loth la Serpiente",
        "text": "Limpia los 6 jefes (el interior no tiene barra de aire) y entrega todo de vuelta en Costasur y Bahía del Botín."
      }
    ],
    "rewards": "Bolsa vudú antigua (mágica/ranura), Cota de malla de explorador intrépido y gran salto de XP de 35 a 40.",
    "tip": "Aunque la entrada esté sumergida en la costa de Tuercespina, toda la instancia es en tierra firme: no necesitas pociones de respiración dentro.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Costasur / Grom'gol",
    "prequestLabelEn": "No key · Southshore / Grom'gol"
  },
  {
    "id": "15-horado-rajacieno",
    "num": "15",
    "title": "Horado Rajacieno",
    "english": "Razorfen Kraul",
    "faction": "Horda",
    "level": "30–40",
    "minLevel": 25,
    "zone": "Sur de Los Baldíos (42.6, 88.5)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Traer el Guano de Horado de los murciélagos a Faranell en Entrañas desbloquea Corazones de fervor para Monasterio Escarlata.",
    "summary": "Instancia clave en Los Baldíos: incluye escolta dentro (Willix), el guano que abre misión de Escarlata y el pergamino de Charlga para Zahúrda.",
    "maps": [
      {
        "title": "Los Baldíos · Mebok (62, 37) y Portal Horado Rajacieno (42.6, 88.5)",
        "src": "assets/mazmorras/map_15_barrens.jpg"
      },
      {
        "title": "Cima del Trueno · Auld Petrafuerte (37, 29)",
        "src": "assets/mazmorras/map_15_thunder_bluff.jpg"
      }
    ],
    "steps": [
      {
        "where": "Cima del Trueno · junto al ascensor (37, 29)",
        "npc": "Auld Petrafuerte",
        "text": "Acepta Un destino vengativo."
      },
      {
        "where": "Entrañas · El Apothecarium (48, 69)",
        "npc": "Maestro Boticario Faranell",
        "text": "Recoge ¡Guano de Horado! (es el paso previo obligatorio para Corazones de fervor en Monasterio Escarlata)."
      },
      {
        "where": "Los Baldíos · Trinquete (62, 37)",
        "npc": "Mebok Mizzyrix",
        "text": "Acepta Tubérculos de Hojaazul y recoge las cajas al lado del NPC."
      },
      {
        "where": "Dentro de Horado (portal en 42.6, 88.5)",
        "npc": "Willix, Heralath y Charlga Razorflank",
        "text": "Escolta a Willix el Importador, habla con Heralath tras el jefe y saquea el Pergamino pequeño de Charlga."
      }
    ],
    "rewards": "Cadena de Charlga hacia Zahúrda Rajacieno, acceso a Corazones de fervor y anillos/varitas de nivel 32–36.",
    "tip": "No olvides lootearte el Pergamino pequeño del cadáver de Charlga Razorflank: abre la cadena de Alianza profana en Zahúrda.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Acceso directo",
    "prequestLabelEn": "No key · Direct entry",
    "isRecommended": true,
    "recReason": "Excelente XP en ruta de Baldíos: el guano aquí desbloquea la cadena de Monasterio",
    "recReasonEn": "Great Barrens XP: guano here unlocks the Scarlet Monastery quest chain"
  },
  {
    "id": "16-bastion-kroldok",
    "num": "16",
    "title": "Bastión Krol'dok",
    "english": "Krol'dok Stronghold",
    "faction": "Alianza",
    "level": "40–45",
    "minLevel": null,
    "zone": "Riverglades (colinas al este de los Reinos del Este)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Cadenas previas en Fuerte Farholde (Alianza, 66.6 81.0) y en Rom'gar (Horda, 59.4 45.6).",
    "summary": "Bastión exclusivo de WoW Forever en la nueva zona de Riverglades: repleto de ogros Krol'dok y misiones encadenadas desde Farholde.",
    "maps": [
      {
        "title": "Dalaran (Alterac) · Ranath Noctámbulo (17.8, 66.0)",
        "src": "assets/mazmorras/map_16_alterac.jpg"
      },
      {
        "title": "Referencia visual · Entrada al Bastión Krol'dok",
        "src": "assets/mazmorras/ref_16_bastion_kroldok.jpg"
      }
    ],
    "steps": [
      {
        "where": "Riverglades · Fuerte Farholde (66.6, 81.0) [Alianza]",
        "npc": "Ashe Amberhall y Demar Brant",
        "text": "Completa sus 3 misiones iniciales (Curious Trinkets, Scraps, Saving Sunnyglade) para abrir Ojo de Mugg, Tomo del Crepúsculo y Recuerdos."
      },
      {
        "where": "Riverglades · Twilights Shroud (30.6, 49.0) [Alianza]",
        "npc": "Sargento Riftan",
        "text": "Acepta Recuerdos del Crepúsculo tras avanzar Farholde."
      },
      {
        "where": "Alterac · Dalaran (17.8, 66.0) [Alianza]",
        "npc": "Ranath Noctámbulo",
        "text": "Recoge Venganza de los Altonato."
      },
      {
        "where": "Riverglades · Rom'gar (59.4, 45.6) y afueras (33.4, 38) [Horda]",
        "npc": "Krom'rosh, Tran'gul y Da'grosh",
        "text": "Completa la cadena de Krom'rosh para desbloquear Ojo de Mugg, Tomo del Crepúsculo y Ficha de venganza."
      },
      {
        "where": "Dentro de Bastión Krol'dok",
        "npc": "Tunk y jefes ogros",
        "text": "Consigue el objeto de Tunk (inicia Moldeado de Krol'dok → Ingredientes clave) y limpia la fortaleza."
      }
    ],
    "rewards": "Equipo nivel 40–45 de la campaña de Riverglades y cierre de cadena en Farholde / Rom'gar.",
    "tip": "Limpia primero las patrullas de Farholde para desbloquear las 3 misiones juntas antes de viajar a las colinas del Bastión.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Da Hoguera 10 huecos",
    "prequestLabelEn": "No key · Drops 10-slot Campfire",
    "isRecommended": true,
    "recReason": "Nueva en Forever y clave al 40+: suelta Hoguera experta (10 huecos) en Grox",
    "recReasonEn": "New Forever highlight at 40+: drops Expert Campfire (10 slots) from Grox"
  },
  {
    "id": "17-monasterio-escarlata-armeria",
    "num": "17",
    "title": "Monasterio Escarlata: Armería",
    "english": "Scarlet Monastery: Armory",
    "faction": "Horda",
    "level": "32–42",
    "minLevel": 21,
    "zone": "Claros de Tirisfal (83.5, 32.0 · puerta derecha con llave)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Exige La llave Escarlata (del cofre tras Doan en Biblioteca) o Ganzúa 175. Comparte las grandes misiones de Varimathras / Raleigh.",
    "summary": "El ala del campeón Herod: hacha Segadora, yelmo y hombreras de mallas icónicas, más el paso obligatorio de Hacia el Monasterio.",
    "maps": [
      {
        "title": "Claros de Tirisfal · Puerta de Armería (83.5, 32.0)",
        "src": "assets/mazmorras/map_19_tirisfal.jpg"
      },
      {
        "title": "Costasur · Raleigh el Devoto (51, 58 · Alianza)",
        "src": "assets/mazmorras/map_17_hillsbrad.jpg"
      },
      {
        "title": "Desolace · Punta de Nijel (Hermano Anton · Pre Alianza)",
        "src": "assets/mazmorras/map_17_desolace.jpg"
      }
    ],
    "steps": [
      {
        "where": "Requisito obligatorio de entrada",
        "npc": "Biblioteca (Cofre de Doan)",
        "text": "Asegúrate de llevar La llave Escarlata (o un Pícaro con Ganzúa 175) para abrir la puerta derecha."
      },
      {
        "where": "Entrañas · Barrio Real (56, 92) [Horda]",
        "npc": "Varimathras",
        "text": "Recoge Hacia el Monasterio Escarlata (pide matar a Herod aquí, a Loksey en Biblioteca y a Mograine/Whitemane en Catedral)."
      },
      {
        "where": "Desolace · Punta de Nijel → Costasur (51, 58) [Alianza]",
        "npc": "Hermano Anton → Raleigh el Devoto",
        "text": "Mata 30 devastadores al sur de Desolace para conseguir la carta hacia Raleigh y desbloquear En el nombre de la Luz."
      },
      {
        "where": "Dentro de Armería (jefe final Herod)",
        "npc": "Herod, el Campeón Escarlata",
        "text": "Cuando Herod grite \"¡Hojas de Luz!\" y gire en Torbellino, todos los cuerpo a cuerpo deben salir del centro. Tras morir, prepara AoE para los 20+ aprendices."
      }
    ],
    "rewards": "Hacia el Monasterio / En el nombre de la Luz (Espada de augurio / Hacha Huesomordedor), Segadora, Yelmo de rabioso y Hombreras de Herod.",
    "tip": "Herod es inmune a la magia mientras gira con Torbellino: que el tanque y los melees se separen hasta que termine la animación.",
    "prequestTier": "larga",
    "prequestLabel": "Llave Escarlata o Ganzúa 175",
    "prequestLabelEn": "Scarlet Key or Lockpick 175"
  },
  {
    "id": "18-uldaman",
    "num": "18",
    "title": "Uldaman",
    "english": "Uldaman",
    "faction": "Alianza",
    "level": "42–52",
    "minLevel": 30,
    "zone": "Tierras Inhóspitas (42.6, 10.8)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. El Collar destrozado cae de mobs fuera de la puerta y los Discos de Norgannon se activan tras derrotar a Archaedas.",
    "summary": "Una de las mazmorras con más misiones de todo Classic: hasta 12 misiones entre Forjaz, Loch Modan, Kargath y Tierras Inhóspitas.",
    "maps": [
      {
        "title": "Tierras Inhóspitas · Kargath, Rigglefuzz, Theldurin y Uldaman",
        "src": "assets/mazmorras/map_18_badlands.jpg"
      },
      {
        "title": "Forjaz · Sala de los Exploradores (Stoutarm, Stormpike, Belgrum)",
        "src": "assets/mazmorras/map_18_ironforge.jpg"
      }
    ],
    "steps": [
      {
        "where": "Forjaz · Sala de los Exploradores (75, 11) [Alianza]",
        "npc": "Krom Stoutarm, Prospector Stormpike y Consejero Belgrum",
        "text": "Recoge Tesoros reclamados, Los enanos perdidos y avanza Las tablillas perdidas (tras mapa arrugado en Tierras Inhóspitas 53, 34)."
      },
      {
        "where": "Loch Modan · Thelsamar (37, 49) y Excavación (65, 65)",
        "npc": "Ghak Healtouch y Prospector Ironband",
        "text": "Recoge Búsqueda de reactivos y El destino de Agmond."
      },
      {
        "where": "Tierras Inhóspitas · Kargath (3, 46) [Horda]",
        "npc": "Jarkal Musgofusión",
        "text": "Completa Reactivos en Kargath para abrir Búsqueda de reactivos de Uldaman (más Patrick Garrett en Entrañas 62, 48)."
      },
      {
        "where": "Tierras Inhóspitas · centro/sur y puerta (42, 52 / 51, 76)",
        "npc": "Rigglefuzz, Theldurin y Collar destrozado",
        "text": "Coge Piedras de poder, Solución a la perdición y farmea el Collar destrozado antes de cruzar el portal (42.6, 10.8)."
      },
      {
        "where": "Dentro (Los Enanos Perdidos y Archaedas)",
        "npc": "Diario de Baelog y Discos de Norgannon",
        "text": "Lee el diario donde los enanos perdidos (La cámara oculta) y tras matar a Archaedas interactúa con los Discos de Norgannon."
      }
    ],
    "rewards": "Gran volumen de XP, bolsa de 14 casillas (Tesoros/Discos) y acceso a la historia de los titanes en Cima del Trueno/Forjaz.",
    "tip": "Lleva nivel 44+ si quieres matar cómodo a Archaedas (es nivel 47): los niveles bajos fallan muchos golpes al final.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Collar fuera de puerta",
    "prequestLabelEn": "No key · Drop right outside",
    "isRecommended": true,
    "recReason": "Sin llave y con gran densidad de XP: el Collar destrozado cae justo en la entrada",
    "recReasonEn": "No key and high XP density: Shattered Necklace drops right outside"
  },
  {
    "id": "19-monasterio-escarlata-catedral",
    "num": "19",
    "title": "Monasterio Escarlata: Catedral",
    "english": "Scarlet Monastery: Cathedral",
    "faction": "Horda",
    "level": "35–45",
    "minLevel": 21,
    "zone": "Claros de Tirisfal (83.5, 32.0 · puerta central con llave)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Exige La llave Escarlata (Biblioteca) o Ganzúa 175. Remata las misiones Hacia el Monasterio Escarlata (Horda) y En el nombre de la Luz (Alianza).",
    "summary": "La gran final del Monasterio Escarlata contra Comandante Mograine y la Alta Inquisidora Whitemane, con dos armas y un sombrero míticos.",
    "maps": [
      {
        "title": "Claros de Tirisfal · Entrada Monasterio Escarlata (83.5, 32.0)",
        "src": "assets/mazmorras/map_19_tirisfal.jpg"
      },
      {
        "title": "Costasur · Raleigh el Devoto (51, 58 · Alianza)",
        "src": "assets/mazmorras/map_17_hillsbrad.jpg"
      }
    ],
    "steps": [
      {
        "where": "Requisito obligatorio de entrada",
        "npc": "Biblioteca (Cofre de Doan)",
        "text": "Lleva La llave Escarlata (o Ganzúa 175) para abrir el portón central de la Catedral."
      },
      {
        "where": "Entrañas (56, 92) o Costasur (51, 58)",
        "npc": "Varimathras (Horda) / Raleigh (Alianza)",
        "text": "Asegúrate de tener activa Hacia el Monasterio o En el nombre de la Luz tras limpiar Biblioteca y Armería."
      },
      {
        "where": "Dentro · Patio y nave principal",
        "npc": "Limpia todo antes del altar",
        "text": "Cuando atacas a Mograine en el altar, TODOS los enemigos que dejes vivos en la Catedral vendrán corriendo a ayudarle."
      },
      {
        "where": "Jefe final · Mograine y Whitemane",
        "npc": "Comandante Escarlata Mograine y Alta Inquisidora Whitemane",
        "text": "Corta las curas de Whitemane cuando salga de la capilla trasera, controla a Mograine al resucitar y remátalos a ambos."
      }
    ],
    "rewards": "Sombrero de Whitemane, Égida del Comandante Escarlata, Fuerza de Mograine y armas azules de recompensa de misión (Huesomordedor / Espada de augurio).",
    "tip": "Limpia cada rincón lateral del patio antes de tocar a Mograine para evitar pulls gigantes de toda la catedral a la vez.",
    "prequestTier": "larga",
    "prequestLabel": "Llave Escarlata o Ganzúa 175",
    "prequestLabelEn": "Scarlet Key or Lockpick 175"
  },
  {
    "id": "20-zulfarrak",
    "num": "20",
    "title": "Zul'Farrak",
    "english": "Zul'Farrak",
    "faction": "Alianza",
    "level": "44–54",
    "minLevel": 39,
    "zone": "Tanaris (noroeste, 39.5 21.3)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Al menos 1 jugador necesita la Marra de Zul'Farrak (de Qiaga en Altar de Zul, Tierras del Interior) para invocar al jefe opcional Gahz'rilla.",
    "summary": "Cielo abierto en el desierto, 9 misiones concentradas en Gadgetzan y el famoso evento de la pirámide junto al botín de Sul'thraze.",
    "maps": [
      {
        "title": "Tanaris · Gadgetzan, Puerto Bonvapor y Portal Zul'Farrak (39.5, 21.3)",
        "src": "assets/mazmorras/map_20_tanaris.jpg"
      },
      {
        "title": "Tierras del Interior · Marra de Zul'Farrak y cadenas previas",
        "src": "assets/mazmorras/map_20_hinterlands.jpg"
      }
    ],
    "steps": [
      {
        "where": "Tanaris · Gadgetzan (51, 27) y Puerto Bonvapor (67, 22)",
        "npc": "Bilgewhizzle, Tran'rek, Trenton Lighthammer y Yeh'kinya",
        "text": "Recoge Varilla divinomática, Caparazones de escarabajo, Temple trol y completa Espíritus chillones para abrir La profecía de Mosh'aru."
      },
      {
        "where": "Mil Agujas (78, 77) y Marjal Revolcafango (46, 57)",
        "npc": "Wizzle Brassbolts y Tabetha",
        "text": "Toma Gahz'rilla en el Circuito del Espejismo y Tiara de las profundidades con Tabetha."
      },
      {
        "where": "Durotar · Poblado Sen'jin (56, 74) [Horda] / Tierras Devastadas (66, 19) [Alianza]",
        "npc": "Maestro Gadrin / Thadius Sombraespanto",
        "text": "Completa sus cadenas previas (Botellas en Tierras del Interior 23, 58 / Jaulas en 10, 47) para abrir El dios araña y Medallón de Nekrum."
      },
      {
        "where": "Tierras del Interior · Altar de Zul (49, 68)",
        "npc": "Qiaga el Vigía → Jintha'alor",
        "text": "Saquea el Mazo sagrado y cárgalo en la cima de Jintha'alor para forjar la Marra de Zul'Farrak."
      },
      {
        "where": "Dentro de Zul'Farrak (39.5, 21.3)",
        "npc": "Pirámide, Zum'rah y Gahz'rilla",
        "text": "Defiende la escalinata de la pirámide, toca el gong con la Marra para invocar a Gahz'rilla y entrega todo de vuelta en Gadgetzan."
      }
    ],
    "rewards": "Zanahoria en un palo (+3 % velocidad de montura), Masona de Zul'Farrak / Sul'thraze y más de un nivel entero en misiones.",
    "tip": "Lleva la Marra de Zul'Farrak hecha antes de entrar: te da el trinket permanente de +3 % velocidad en montura al entregar Gahz'rilla.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Marra opcional",
    "prequestLabelEn": "No key · Optional Mallet",
    "isRecommended": true,
    "recReason": "Top XP/hora del 44 al 54 sin llave obligatoria: la Marra solo invoca un jefe extra",
    "recReasonEn": "Top XP/hour from 44-54 with no required key: Mallet is only for bonus boss"
  },
  {
    "id": "21-zahurda-rajacieno",
    "num": "21",
    "title": "Zahúrda Rajacieno",
    "english": "Razorfen Downs",
    "faction": "Horda",
    "level": "40–50",
    "minLevel": 35,
    "zone": "Sur de Los Baldíos (50.0, 92.0)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Alianza profana requiere traer antes el Pergamino de Charlga desde Horado Rajacieno. Forever añade El ojo del Frío.",
    "summary": "La fortaleza helada de la Plaga en Los Baldíos: incluye la nueva misión de Forever (Ojo del Frío), escolta de Belnistrasz y los botines de Tuten'kash y Amnennar.",
    "maps": [
      {
        "title": "Los Baldíos · Portal Zahúrda Rajacieno (50.0, 92.0)",
        "src": "assets/mazmorras/map_21_barrens.jpg"
      },
      {
        "title": "Entrañas · Andrew Brownell (74, 33) y Varimathras (56, 92)",
        "src": "assets/mazmorras/map_21_undercity.jpg"
      }
    ],
    "steps": [
      {
        "where": "Mulgore · Meseta Cielovigilante (35, 23) [Horda] / Dalaran (39, 27) [Alianza]",
        "npc": "Sutara Plainstalker / Archimago Lan'dalock",
        "text": "Acepta la nueva misión de Forever: El ojo del Frío (contra Amnennar)."
      },
      {
        "where": "Entrañas · Barrio de la Magia (74, 33) y Barrio Real (36, 26) [Horda]",
        "npc": "Andrew Brownell y Varimathras",
        "text": "Recoge Traer el fin y Alianza profana (previa de Horado Rajacieno). En Alianza: Arzobispo Benedictus en Catedral de Ventormenta (39, 27)."
      },
      {
        "where": "Fuera del portal (Los Baldíos, 50.0, 92.0)",
        "npc": "Myriam Moonsinger",
        "text": "Acepta Una hueste maligna justo antes de entrar."
      },
      {
        "where": "Dentro · Corral de la Matanza",
        "npc": "Belnistrasz",
        "text": "MUY IMPORTANTE: todos en el grupo deben entregar Plaga de las Colinas antes de que alguien acepte Apagar el ídolo (escolta), o perderán el crédito."
      }
    ],
    "rewards": "Alianza profana (gran recompensa de arma/pecho/anillo), Botines de Amnennar y túnicas/espadas épicas de nivel 40+.",
    "tip": "Nunca aceptes la segunda misión de Belnistrasz hasta que los 5 miembros del grupo hayan terminado la primera dentro de la jaula.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Ojo del Frío Forever",
    "prequestLabelEn": "No key · Forever Frost eye"
  },
  {
    "id": "22-prision-de-alcaz",
    "num": "22",
    "title": "Prisión de Alcaz",
    "english": "Alcaz Prison",
    "faction": "Alianza",
    "level": "48–53",
    "minLevel": null,
    "zone": "Marjal Revolcafango (Isla de Alcaz, noreste)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Cadenas previas desde Ventormenta (Mathias Shaw → Theramore) para Alianza o Orgrimmar (Eitrigg) para Horda.",
    "summary": "Nueva instancia de nivel 48–53 en la Isla de Alcaz donde los Defias y Naga se disputan prisioneros nobles y Kor'kron.",
    "maps": [
      {
        "title": "Marjal Revolcafango · Cementerio Theramore (63.4, 42.4) e Isla de Alcaz",
        "src": "assets/mazmorras/map_22_dustwallow.jpg"
      },
      {
        "title": "Referencia visual · Entrada a la Prisión de Alcaz",
        "src": "assets/mazmorras/ref_22_prision_alcaz.jpg"
      }
    ],
    "steps": [
      {
        "where": "Ventormenta (Casco Antiguo) → Cementerio de Theramore (63.4, 42.4) [Alianza]",
        "npc": "Maestro Mathias Shaw → Sully McCleary",
        "text": "Completa Nuestro hombre en Theramore para abrir Trabajo sucio y La prisión secreta."
      },
      {
        "where": "Orgrimmar (34.6, 38.6) → Isla de Alcaz [Horda]",
        "npc": "Eitrigg → Sargento Ulka",
        "text": "Toma Los Kor'kron desaparecidos con Eitrigg para desbloquear 3 misiones con Ulka junto a la entrada."
      },
      {
        "where": "Alterac · Dalaran (15.6, 73.6)",
        "npc": "Archimago Lan'dalock",
        "text": "Recoge El diario del dragón antes de viajar a Marjal."
      },
      {
        "where": "Dentro de la Prisión de Alcaz",
        "npc": "El Interrogador y Mason Connery",
        "text": "Si dejas vivo al jefe El Interrogador al vencer al jefe final, aparece Mason Connery con la misión extra El hombre de las cadenas de hierro."
      }
    ],
    "rewards": "Rodela ligada al destino, Broche del mensajero y equipo azul previo al nivel 55.",
    "tip": "Si buscas completar la misión oculta dentro (Mason Connery), confirma si tu grupo quiere dejar vivo al Interrogador o limpiarlo todo.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Cadena capitales",
    "prequestLabelEn": "No key · Capital quest chain"
  },
  {
    "id": "23-maraudon",
    "num": "23",
    "title": "Maraudon",
    "english": "Maraudon",
    "faction": "Horda",
    "level": "45–57",
    "minLevel": 30,
    "zone": "Desolace (oeste, 29.5 57.8)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Cetro de Celebras (opcional): se consigue dentro tras Leyendas de Maraudon y abre un portal directo a las Cascadas del Canto de la Tierra.",
    "summary": "Tres alas en una sola mega-instancia: Gruta Maligna (morado), Caverna Esporapútrida (naranja) y Cascadas (Princesa Theradras).",
    "maps": [
      {
        "title": "Desolace · Cazaombres, Nijel, Paria y Entrada Maraudon (29.5, 57.8)",
        "src": "assets/mazmorras/map_23_desolace.jpg"
      }
    ],
    "steps": [
      {
        "where": "Desolace · Poblado Cazaombres (23, 70 y 26, 77) [Horda]",
        "npc": "Vark Battlescar y Selendra",
        "text": "Recoge Corrupción de lengua vil y Corrupción de tierra y semilla. (También Uthel'nay en Orgrimmar 39, 86 y Olana en Mulgore 32.6, 24)."
      },
      {
        "where": "Desolace · Punta de Nijel (68, 8 y 63, 10) [Alianza]",
        "npc": "Talendria y Guardián Marandis",
        "text": "Recoge Corrupción de lengua vil (no se comparte) y Corrupción de tierra y semilla. (Más Archmage Tervosh en Theramore 66, 49)."
      },
      {
        "where": "Desolace · sur de Aquelarre Mannoroc (48.4, 87.0)",
        "npc": "Centauro Paria (patrulla)",
        "text": "Recoge Las instrucciones del paria y fuera del portal habla con Cavindra para Leyendas de Maraudon."
      },
      {
        "where": "Dentro (Lado Naranja + Morado → Celebras)",
        "npc": "Celebras el Redimido y Princesa Theradras",
        "text": "Forja el Cetro de Celebras con el bastón tras Celebras para abrir para siempre el portal rápido a Cascadas y mata a Theradras (Semilla de vida con Espíritu de Zaetar)."
      }
    ],
    "rewards": "Anillo Blackstone (Princesa Theradras), Espada/Báculo de Marca de Thrall / Resplandor de Verdant y acceso rápido con el Cetro.",
    "tip": "Dedica la primera vuelta completa a sacar el Cetro de Celebras: todas las futuras visitas para farmeo duran la mitad de tiempo.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Cetro opcional",
    "prequestLabelEn": "No key · Optional Scepter",
    "isRecommended": true,
    "recReason": "Mejor ruta 45–57 sin llave obligatoria: el Cetro de Celebras se hace dentro",
    "recReasonEn": "Best 45-57 run with no required key: Celebras Scepter earned inside"
  },
  {
    "id": "24-templo-de-atalhakkar",
    "num": "24",
    "title": "El Templo de Atal'Hakkar",
    "english": "Sunken Temple",
    "faction": "Alianza",
    "level": "50–60",
    "minLevel": 45,
    "zone": "Pantano de las Penas (69.6, 53.2)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Al menos 1 jugador debe llevar el Pergamino de Yeh'kinya (de Yeh'kinya en Puerto Bonvapor, Tanaris) para invocar al Avatar de Hakkar.",
    "summary": "El templo sumergido del dios de la sangre Hakkar: alberga también la misión de clase de nivel 50 y la cadena larga de Eranikus.",
    "maps": [
      {
        "title": "Pantano de las Penas · Fel'zerul (47, 54) y Templo Sumergido (69.6, 53.2)",
        "src": "assets/mazmorras/map_24_swamp.jpg"
      },
      {
        "title": "Tanaris · Marvon Buscaoro (52, 45) y Yeh'kinya (67, 22)",
        "src": "assets/mazmorras/map_24_tanaris_stormwind.jpg"
      }
    ],
    "steps": [
      {
        "where": "Pantano de las Penas · Rencor (47, 54) [Horda] o Ventormenta (64, 21) [Alianza]",
        "npc": "Fel'zerul / Brohann Caskbelly",
        "text": "Completa la cadena de Estanque de Lágrimas (Horda) o En busca del templo (Alianza) para abrir El Templo de Atal'Hakkar."
      },
      {
        "where": "Tanaris · Gadgetzan sur (52, 45) y Puerto Bonvapor (67, 22)",
        "npc": "Marvon Buscaoro y Yeh'kinya",
        "text": "Avanza Secreto del círculo con Marvon y completa La profecía de Mosh'aru con Yeh'kinya para conseguir su Pergamino."
      },
      {
        "where": "Tierras del Interior (33, 75) + Tu entrenador de clase nv. 50",
        "npc": "Exiliado Atal'ai + Entrenador",
        "text": "Recoge Jammal'an el Profeta y no olvides aceptar la misión de clase de nivel 50 antes de ir."
      },
      {
        "where": "Dentro (Estatuas, Jammal'an, Avatar y Eranikus)",
        "npc": "Sombra de Eranikus",
        "text": "Activa las 6 estatuas en orden (S, N, SO, SE, NO, NE), usa el Pergamino de Yeh'kinya en el huevo y lootea Esencia de Eranikus."
      }
    ],
    "rewards": "Abalorio/Objeto de misión de clase nivel 50, Hombros/Anillos de nivel 52–56 y el inicio de Esencia de Eranikus.",
    "tip": "Apunta el orden de las 6 estatuas del piso inferior (Sur, Norte, Suroeste, Sureste, Noroeste, Noreste) o los trols te harán perder mucho tiempo.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Pergamino opcional",
    "prequestLabelEn": "No key · Optional scroll"
  },
  {
    "id": "25-profundidades-de-roca-negra",
    "num": "25",
    "title": "Profundidades de Roca Negra",
    "english": "Blackrock Depths (BRD)",
    "faction": "Horda",
    "level": "52–60",
    "minLevel": 48,
    "zone": "Montaña Roca Negra (35.2, 84.2) · Límite: 5 jugadores",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Llave Sombratiniebla (hablar estando MUERTO al espíritu de Franclorn Forjador sobre la lava en Roca Negra; o Ganzúa 280).",
    "summary": "La mazmorra más épica y enorme de nivel 52–60: armonización del Núcleo de Magma, cadena de la Princesa / Marshal Windsor y llaves obligatorias.",
    "maps": [
      {
        "title": "Montaña Roca Negra · Acceso BRD y Franclorn (35.2, 84.2)",
        "src": "assets/mazmorras/map_25_searing_gorge.jpg"
      },
      {
        "title": "Tierras Inhóspitas · Kargath (Todas las misiones Horda BRD)",
        "src": "assets/mazmorras/map_25_badlands_steppes.jpg"
      },
      {
        "title": "Estepas Ardientes · Vigilia de Morgan y Peñasco Llamarada",
        "src": "assets/mazmorras/map_26_burning_steppes.jpg"
      }
    ],
    "steps": [
      {
        "where": "Montaña Roca Negra · tumba central sobre la cadena",
        "npc": "Espíritu de Franclorn Forjador (SOLO EN FANTASMA)",
        "text": "Tírate a la lava fuera, camina en fantasma hasta la estructura central y habla con Franclorn para sacar Legado Hierro Negro (Llave Sombratiniebla)."
      },
      {
        "where": "Kargath (4, 47) [Horda] / Vigilia de Morgan (84, 68) [Alianza]",
        "npc": "Cartel Se Busca, Goretooth, Thunderheart / Marshal Maxwell y Jalinda",
        "text": "Recoge todas las misiones de facción (en Alianza inicia Amenaza dragonante para liberar luego a Marshal Windsor; en Horda Comandante Gor'shak → Thrall)."
      },
      {
        "where": "Peñasco Llamarada (65, 21) y entrada de Núcleo de Magma [Neutral]",
        "npc": "Yuka, Maxwort y Lothos Riftwaker",
        "text": "Coge El corazón de la montaña, Ribbly Screwspigot y Armonización con el Núcleo."
      },
      {
        "where": "Dentro de BRD (máx. 5 jugadores)",
        "npc": "Taberna, Gran Forja y Emperador Thaurissan",
        "text": "Toca el fragmento del Núcleo antes del puente, visita a Nagmara en la Taberna (Poción de amor) y derrota a Thaurissan (cuidado: no matar a la Princesa Moira si llevas la misión)."
      }
    ],
    "rewards": "Acceso al Núcleo de Magma, Llave Sombratiniebla permanente, Mano de Justicia y cadena de acceso a Guarida de Onyxia.",
    "tip": "En BRD el límite de grupo es 5 jugadores (no 10): consigue antes la Llave Sombratiniebla estando muerto para abrir el atajo de la izquierda.",
    "prequestTier": "larga",
    "prequestLabel": "Llave Sombratiniebla o Ganzúa 280",
    "prequestLabelEn": "Shadowforge Key or Lockpick 280"
  },
  {
    "id": "26-cumbre-de-roca-negra-inferior",
    "num": "26",
    "title": "Cumbre de Roca Negra Inferior",
    "english": "Lower Blackrock Spire (LBRS)",
    "faction": "Alianza",
    "level": "55–60",
    "minLevel": 48,
    "zone": "Montaña Roca Negra (piso superior al entrar, 35.2 84.2)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave para entrar, pero AQUÍ se farmean las 3 gemas (Humo, Espina, Hacha Sangrienta) y el Sello sin adornar para forjar el Sello de Ascensión (UBRS).",
    "summary": "El paso obligado antes de Cumbre Superior: reúne las 3 gemas del Sello de Ascensión, libera a Bijou y coge el decreto de Onyxia/Señor Supremo.",
    "maps": [
      {
        "title": "Montaña Roca Negra · Acceso Cumbre Inferior (35.2, 84.2)",
        "src": "assets/mazmorras/map_25_searing_gorge.jpg"
      },
      {
        "title": "Estepas Ardientes · Vigilia de Morgan y Peñasco Llamarada",
        "src": "assets/mazmorras/map_26_burning_steppes.jpg"
      },
      {
        "title": "Tierras Inhóspitas · Kargath (5, 47)",
        "src": "assets/mazmorras/map_25_badlands_steppes.jpg"
      }
    ],
    "steps": [
      {
        "where": "Kargath (5, 47) [Horda] / Vigilia de Morgan (65, 69) [Alianza]",
        "npc": "Goretooth, Lexlort, Galamav / Helendis Riverhorn",
        "text": "Acepta Orden del Señor de la Guerra (Horda — inicia cadena larga de Onyxia), Agente Bijou y Ponla a dormir."
      },
      {
        "where": "Estepas Ardientes · Peñasco Llamarada (65, 22)",
        "npc": "Kibler y John el Desharrapado",
        "text": "Recoge Mascotas exóticas de Kibler (araña), ¡N-A-S-T-Y! y Leche de madre."
      },
      {
        "where": "Dentro · Pasillo inicial y ogros",
        "npc": "Warosh y Bijou",
        "text": "Habla con Warosh (Urok Aullasiniestro) y con Bijou en la plataforma media tras completar la parte de Kargath."
      },
      {
        "where": "Dentro · 3 Jefes de Gema y Señor Supremo Wyrmthalak",
        "npc": "Voone, Omokk y Wyrmthalak",
        "text": "Saquea las gemas de Smolderthorn, Spirestone y Bloodaxe para el Sello de Ascensión y coge Orden del General Drakkisath de Wyrmthalak."
      }
    ],
    "rewards": "Las 3 gemas para el Sello de Ascensión (llave de UBRS), mascota Worg/Araña y la misión final para Onyxia.",
    "tip": "Lleva el Sello de Ascensión sin adornar (cae de orcos fuera o al inicio) antes de matar a Omokk, Voone y Wyrmthalak para que te caigan las gemas.",
    "prequestTier": "media",
    "prequestLabel": "Sin llave · Farmea sello UBRS",
    "prequestLabelEn": "No key · Farms UBRS seal"
  },
  {
    "id": "27-bastion-faucenegra",
    "num": "27",
    "title": "Bastión Faucenegra",
    "english": "Blackmaw Hold",
    "faction": "Horda",
    "level": "55–60",
    "minLevel": null,
    "zone": "Azshara (tras el túnel de Bastión Timbermaw, oeste)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ser Neutral con Bastión Timbermaw abre la cadena principal con Guardapuertas Rageroar (42.4, 20.2).",
    "summary": "Mega-mazmorra nueva de WoW Forever (tamaño similar a BRD/Maraudon) con 11 encuentros entre fúrbolgs corruptos y sátiros Legashi.",
    "maps": [
      {
        "title": "Azshara · Ruinas de Eldarath, Timbermaw y Bastión Faucenegra",
        "src": "assets/mazmorras/map_27_azshara.jpg"
      },
      {
        "title": "Referencia visual · Entrada a Bastión Faucenegra (Azshara)",
        "src": "assets/mazmorras/ref_27_bastion_faucenegra.jpg"
      }
    ],
    "steps": [
      {
        "where": "Azshara · Ruinas de Eldarath (42.0, 38.8 y 41.4, 20.0)",
        "npc": "Ekkal, Ogtinc y Lorekeeper Nok",
        "text": "Recoge Bolsas Faucenegra, La amenaza Legashi, Garras que desgarran y Los osos gemelos."
      },
      {
        "where": "Azshara · Bastión Timbermaw (42.4, 20.2) [Neutral Timbermaw]",
        "npc": "Guardapuertas Rageroar",
        "text": "Completa La amenaza Legashi con Ekkal para desbloquear Reclamación de Faucenegra (premios de anillo BiS pre-raid)."
      },
      {
        "where": "Cima del Trueno (76, 30.4) / Mulgore [Horda]",
        "npc": "Nara Bravacrín y Muln Terrafuria",
        "text": "Inicia Bajo Nordrassil en Azshara (22.4, 51.4) con Jediga → Llegar a la raíz y Magia de Faucenegra."
      },
      {
        "where": "Darnassus (35.2, 8.6) y Dalaran (15.6, 73.6) [Alianza]",
        "npc": "Mathrengyl Bearwalker y Archimago Timear",
        "text": "Completa la previa en Azshara para Llegar a la raíz y recoge Magia de Faucenegra en Dalaran."
      },
      {
        "where": "Dentro de Bastión Faucenegra (jefe final Varrox Bleakhoof)",
        "npc": "Bonesnout, Clawbert y Varrox",
        "text": "Mata a los 4 ritualistas que protegen a Bonesnout, salta por el hueco en la sala de Clawbert hasta Varrox y limpia sus adds/detonaciones."
      }
    ],
    "rewards": "Anillo de Ouroboros, Sello de cabeza de águila, Anillo de Malhechor y armas/armaduras azules pre-raid nivel 58–60.",
    "tip": "Lleva un Chamán con Tótem de Tremor o Resguardo contra el miedo: varios jefes y campeones lanzan miedo en área hacia otros pulls. (Hotfix 1 dic: criaturas exteriores regresan a distancia normal y enemigos 50+ hacen +10 % daño).",
    "prequestTier": "larga",
    "prequestLabel": "Requiere Neutral Timbermaw",
    "prequestLabelEn": "Requires Neutral Timbermaw"
  },
  {
    "id": "28-cumbre-de-roca-negra-superior",
    "num": "28",
    "title": "Cumbre de Roca Negra Superior",
    "english": "Upper Blackrock Spire (UBRS)",
    "faction": "Alianza",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Montaña Roca Negra (grupo de 10 jugadores · 35.2 84.2)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Sello de Ascensión obligatorio en al menos 1 jugador para abrir la puerta; en el pasillo lateral hacia Guarida Alanegra cae Orden de Blackhand.",
    "summary": "El puente de 10 jugadores hacia las bandas de nivel 60: acceso a Guarida Alanegra, acceso a Guarida de Onyxia (Amuleto Dracofuego) y Dal'Rend.",
    "maps": [
      {
        "title": "Montaña Roca Negra · Entrada UBRS (35.2, 84.2)",
        "src": "assets/mazmorras/map_25_searing_gorge.jpg"
      },
      {
        "title": "Estepas Ardientes · Vigilia de Morgan y Peñasco Llamarada",
        "src": "assets/mazmorras/map_26_burning_steppes.jpg"
      },
      {
        "title": "Cuna del Invierno · Haleh (56, 49) y Lorax (63, 73)",
        "src": "assets/mazmorras/map_28_winterspring.jpg"
      }
    ],
    "steps": [
      {
        "where": "Requisito clave",
        "npc": "Sello de Ascensión",
        "text": "Comprueba que alguien de la banda de 10 tiene el Sello de Ascensión forjado en Cumbre Inferior."
      },
      {
        "where": "Orgrimmar / Desolace [Horda] o Vigilia / Mazthoril [Alianza]",
        "npc": "Thrall / Rexxar / Maxwell / Haleh",
        "text": "Trae la última parte de tu acceso a Onyxia (Sangre del Campeón Dragón Negro / Amuleto Dracofuego) contra el General Drakkisath."
      },
      {
        "where": "Estepas Ardientes (65, 23 / 84, 69) y Azshara (79, 73)",
        "npc": "Tinkee Steamboil, Mayara Brightwing, Vivian Lagrave y Duque Hydraxis",
        "text": "Recoge Colección de huevos, Broche de Condenado / Tablilla de Piedraoscura y Ojo del Brasa."
      },
      {
        "where": "Fuera en Roca Negra (pasillo Guarida Alanegra) + Dentro de UBRS",
        "npc": "Intendente Escudo del Estigma y General Drakkisath",
        "text": "Mata al Intendente fuera para Orden de Blackhand (acceso BWL) y toca el orbe detrás de Drakkisath antes de salir."
      }
    ],
    "rewards": "Acceso permanente a Guarida de Onyxia y Guarida Alanegra, Espadas gemelas de Dal'Rend y hombros/pecheras BiS pre-raid.",
    "tip": "Lleva un Cazador para hacer kite a Drakkisath o usa la táctica clásica mientras el grupo limpia los dos guardias Drakonid.",
    "prequestTier": "larga",
    "prequestLabel": "Sello de Ascensión obligatorio",
    "prequestLabelEn": "Seal of Ascension required"
  },
  {
    "id": "29-el-bancal-del-creador",
    "num": "29",
    "title": "El Bancal del Creador",
    "english": "Shaper's Terrace",
    "faction": "Horda",
    "level": "58–60",
    "minLevel": null,
    "zone": "Cráter de Un'Goro (borde norte sobre Refugio de Marshal, 48.1 6.1)",
    "isNew": true,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Ninguna llave. Alianza arranca en Forjaz (Curador Thorius 71.5, 15.7); Horda en Mulgore (Mayena) y Entrañas (Fuely y Faranell).",
    "summary": "Complejo titánico exclusivo de nivel 58–60 en Un'Goro con dinosaurios, cienos y reliquias de los Titanes para cerrar el salto a bandas.",
    "maps": [
      {
        "title": "Cráter de Un'Goro · Refugio de Marshal y El Bancal del Creador (48.1, 6.1)",
        "src": "assets/mazmorras/map_29_ungoro.jpg"
      },
      {
        "title": "Forjaz · Curador Thorius (71.5, 15.7 · Alianza)",
        "src": "assets/mazmorras/map_29_ironforge_undercity.jpg"
      },
      {
        "title": "Referencia visual · Entrada al Bancal del Creador",
        "src": "assets/mazmorras/ref_29_bancal_creador.jpg"
      }
    ],
    "steps": [
      {
        "where": "Mulgore y Entrañas [Horda]",
        "npc": "Mayena Earthseeker, Químico Fuely y Maestro Boticario Faranell",
        "text": "Acepta Elementos cristalinos, Esencia de cienos rezumantes y El cristal oscuro."
      },
      {
        "where": "Forjaz · Sala de los Exploradores (71.5, 15.7) [Alianza]",
        "npc": "Curador Thorius",
        "text": "Recoge Pánico en la excavación y Cartografiar el camino por delante."
      },
      {
        "where": "Subida norte sobre Refugio de Marshal (Un'Goro, 48.1, 6.1)",
        "npc": "Escaleras titánicas",
        "text": "Sube por las escaleras titánicas al norte de Refugio de Marshal hasta el portal."
      },
      {
        "where": "Dentro de El Bancal del Creador",
        "npc": "Diario junto a la puerta y puntos titánicos",
        "text": "Recoge Investigación digerible del diario en la entrada y explora el Pilar de Asimilación y el Cristal Acromático."
      }
    ],
    "rewards": "Equipo azul/pre-raid de nivel 58–60, reputación y cierre de la trama titánica en Un'Goro.",
    "tip": "Fija la piedra de hogar en Refugio de Marshal o Silithus: llegar desde Forjaz o Entrañas lleva varios vuelos largos.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Nueva Nv. 58–60",
    "prequestLabelEn": "No key · New Lvl 58–60",
    "isRecommended": true,
    "recReason": "Nueva en Forever al 58–60: entras directo sin llave y con pre-BiS de nivel máximo",
    "recReasonEn": "New Forever endgame dungeon: no key required & strong pre-BiS drops"
  },
  {
    "id": "30-la-masacre-este",
    "num": "30",
    "title": "La Masacre: Este (Barrio Alabeo)",
    "english": "Dire Maul East",
    "faction": "Alianza",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Feralas (58.9, 41.5 · entrada oriental)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "No exige llave; AQUÍ suelta Pusillín la Llave creciente (necesaria para abrir La Masacre Oeste y Norte, salvo Ganzúa 300).",
    "summary": "El ala más rápida de La Masacre: persigue al diablillo Pusillín por la Llave creciente, saca el agua de Mago nv. 60 y farmea cristales/hierbas.",
    "maps": [
      {
        "title": "Feralas · Mojache (76, 43), Plumaluna (30, 46) y La Masacre (58.9, 41.5)",
        "src": "assets/mazmorras/map_30_feralas.jpg"
      },
      {
        "title": "Claro de la Luna · Rabine Saturna (51, 45)",
        "src": "assets/mazmorras/map_31_moonglade.jpg"
      }
    ],
    "steps": [
      {
        "where": "Feralas · Pabellón Lariss (76, 37) [Neutral]",
        "npc": "Azj'Tordin",
        "text": "Acepta Pusillín y el Anciano Azj'Tordin."
      },
      {
        "where": "Feralas · Campamento Mojache (76, 43) [Horda] / Bastión Plumaluna (30, 46) [Alianza]",
        "npc": "Talo Thornhoof / Latronicus Moonspear",
        "text": "Recoge La telaraña de Lethtendris."
      },
      {
        "where": "Claro de la Luna · Amparo de la Noche (51, 45)",
        "npc": "Rabine Saturna",
        "text": "Toma Un relicario de pureza (luego te abre Fragmentos de la vilevid con Alzzin)."
      },
      {
        "where": "Dentro de La Masacre Este",
        "npc": "Pusillín (diablillo) y Alzzin el Formaferal",
        "text": "Habla con Pusillín nada más entrar y síguelo hasta su esquina para matarlo y llevarte la Llave creciente."
      }
    ],
    "rewards": "Llave creciente (abre Oeste y Norte), agua conjurada Rango 7 (para Magos en biblioteca), mineral de Torio rico y reliquias.",
    "tip": "Persigue y mata a Pusillín en tu primer paseo: esa única Llave creciente ahorra cientos de vueltas por Feralas.",
    "prequestTier": "directa",
    "prequestLabel": "Sin llave · Da Llave creciente",
    "prequestLabelEn": "No key · Gives Crescent Key",
    "isRecommended": true,
    "recReason": "Mejor inicio al 58–60: sin llave y Pusillín suelta la Llave creciente para Oeste y Norte",
    "recReasonEn": "Best 58-60 opener: no key & Pusillin drops Crescent Key for West/North"
  },
  {
    "id": "31-la-masacre-oeste",
    "num": "31",
    "title": "La Masacre: Oeste (Jardines Capitales)",
    "english": "Dire Maul West",
    "faction": "Horda",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Feralas (58.9, 41.5 · puerta con Llave creciente)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Exige Llave creciente (de Pusillín en Este) o Ganzúa 300. Dentro se entrega el Compendio de Nostro (Quel'Serrar) y viven los 5 pilones.",
    "summary": "La biblioteca de los Shen'dralar: misión de los 5 pilones contra Immol'thar y el Príncipe Tortheldrin, montura de Brujo/Paladín y espada Quel'Serrar.",
    "maps": [
      {
        "title": "Feralas · La Masacre (58.9, 41.5 · Puerta Oeste)",
        "src": "assets/mazmorras/map_30_feralas.jpg"
      }
    ],
    "steps": [
      {
        "where": "Requisito obligatorio de entrada",
        "npc": "Pusillín (La Masacre Este)",
        "text": "Lleva la Llave creciente (o un Pícaro con Ganzúa 300) para abrir el acceso al ala Oeste."
      },
      {
        "where": "Dentro · Segundo piso de la biblioteca (Ancestro Shen'dralar)",
        "npc": "Ancestro Shen'dralar y Custodio del saber Lydros",
        "text": "Acepta La locura interior (matar a Immol'thar y al Príncipe Tortheldrin). Los Magos hablan con Lydros para Refresco Arcano."
      },
      {
        "where": "Libros sueltos (Tomo polvoriento / botín raro)",
        "npc": "Compendio de Nostro",
        "text": "Si tienes el Compendio de Nostro (Guerrero/Paladín), inicia aquí la cadena de la espada tanque Quel'Serrar."
      },
      {
        "where": "Dentro · Apagar los 5 pilones",
        "npc": "Immol'thar y Príncipe Tortheldrin",
        "text": "Mata a los elementales alrededor de los 5 cristales de maná para bajar la barrera de Immol'thar y remata a Tortheldrin."
      }
    ],
    "rewards": "Cadena de Quel'Serrar, Agua de nivel 60 (Mago), abalorios de clase/encantamiento de cabeza y piernas.",
    "tip": "Los 5 pilones están repartidos arriba y abajo del patio central: limpia alrededor antes de tocar los cristales para no pullear fantasmales extra. (Hotfix 1 dic: Immol'thar y Tsu'zee reaparecen bien al reiniciar; mazmorras 50+ hacen +10 % daño).",
    "prequestTier": "larga",
    "prequestLabel": "Llave creciente o Ganzúa 300",
    "prequestLabelEn": "Crescent Key or Lockpick 300"
  },
  {
    "id": "32-la-masacre-norte",
    "num": "32",
    "title": "La Masacre: Norte (Tributo Gordok)",
    "english": "Dire Maul North",
    "faction": "Alianza",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Feralas (58.9, 41.5 · puerta con Llave creciente)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Exige Llave creciente o Ganzúa 300. Para un Tributo completo necesitas telas/hilo/tanino para el Traje de ogro Gordok.",
    "summary": "La famosa carrera del Tributo al Rey Gordok: NO mates a los guardias previos para ganar el cofre extra y los 3 bufos reales más fuertes de Classic.",
    "maps": [
      {
        "title": "Feralas · Sabio Korolusk (74, 43), Runethorn (31, 43) y Entrada",
        "src": "assets/mazmorras/map_30_feralas.jpg"
      }
    ],
    "steps": [
      {
        "where": "Requisito obligatorio de entrada",
        "npc": "Llave creciente (de Este) o Ganzúa 300",
        "text": "Abre la puerta norte y, si quieres ahorrar una vuelta, lleva material del Traje de ogro Gordok."
      },
      {
        "where": "Feralas · Campamento Mojache (74, 43) [Horda] / Plumaluna (31, 43) [Alianza]",
        "npc": "Sabio Korolusk / Erudito Runethorn",
        "text": "Recoge Leyendas élficas para habilitar los tratados de Protección, Celeridad y Enfoque en la biblioteca."
      },
      {
        "where": "Dentro · Estrategia Tributo (NO matar guardias)",
        "npc": "Knot Thimblejack y Capitán Kromcrush",
        "text": "Salta por los laterales y usa el Traje de ogro Gordok con Kromcrush para pasar SIN matar a Guardias Mol'dar, Fengus ni Slip'kik."
      },
      {
        "where": "Cima · Rey Gordok (y Observador Cho'Rush)",
        "npc": "Rey Gordok",
        "text": "Derrota solo al Rey Gordok (deja vivir a Cho'Rush si puedes) para convertirte en Rey de los ogros, recibir los 3 bufos y abrir el Cofre del Tributo."
      }
    ],
    "rewards": "Cofre de Tributo Gordok (anillo Tarnished Elven Ring, bastón/maza azul pre-raid), bufos de +crit/+vida/+AP y Libros de Tributo.",
    "tip": "Lleva los materiales del Traje de ogro desde casa (4 Paño rúnico, 8 Hilo rúnico, 4 Cuero basto, 1 Tanino ogro de dentro): evitarás tener que matar al capitán.",
    "prequestTier": "larga",
    "prequestLabel": "Llave creciente o Ganzúa 300",
    "prequestLabelEn": "Crescent Key or Lockpick 300"
  },
  {
    "id": "33-scholomance",
    "num": "33",
    "title": "Scholomance",
    "english": "Scholomance",
    "faction": "Horda",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Tierras de la Peste del Oeste · Castel Darrow (69.8, 76.0 · Máx 5)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Exige Llave esqueleto (cadena en Bulwark / Orvallo → Andorhal → Cráter Un'Goro) o Ganzúa/Carga de seforio. Guarda la Esencia espectral para ver a Marduke.",
    "summary": "Escuela de nigromancia para 5 jugadores con la larga cadena de los Barov, Eva Sarkhoff, Doctor Krastinov y los sets Tier 0.",
    "maps": [
      {
        "title": "Tierras Peste del Oeste · Orvallo (43, 83) y Castel Darrow (69.8, 76)",
        "src": "assets/mazmorras/map_33_wpl.jpg"
      },
      {
        "title": "Tierras Peste del Este · Capilla Esperanza de la Luz (81, 59)",
        "src": "assets/mazmorras/map_34_epl.jpg"
      }
    ],
    "steps": [
      {
        "where": "El Baluarte (83, 71) [Horda] o Campamento del Orvallo (43, 83) [Alianza]",
        "npc": "Alexi Barov / Weldon Barov",
        "text": "Coge La fortuna de la familia Barov (también inicia la cadena larga de la Llave esqueleto con el boticario/ejecutor de zona)."
      },
      {
        "where": "Tierras Peste del Oeste · Castel Darrow (70, 73 · fuera puerta)",
        "npc": "Eva Sarkhoff (usa Esencia espectral cuando la tengas)",
        "text": "Completa Krastinov el Carnicero → Bolsa de horrores → Kirtonos (da la Esencia espectral para ver a Magistrado Marduke y completar Ras Murmuhielo)."
      },
      {
        "where": "Tierras Peste del Este · Capilla Esperanza de la Luz (81, 59)",
        "npc": "Betina Bigglezink",
        "text": "Recoge Crías infestadas y avanza la cadena de Gambito del Alba."
      },
      {
        "where": "Orgrimmar · Valle de la Sabiduría (38, 35) [Solo Chamán]",
        "npc": "Sagorne Zancacresta",
        "text": "Completa Asistencia material para abrir La amenaza de Oscuroreaver."
      }
    ],
    "rewards": "Pechera / Yelmos de clase Tier 0 (Gandling), Llave esqueleto, Baratija Esencia espectral y abalorio / arma de Kirtonos y Ras.",
    "tip": "NUNCA tires ni vendas tu baratija Esencia espectral tras matar a Kirtonos: la necesitas equipada para ver a los fantasmas fuera de Scholomance. (Hotfix 1 dic: Traquesangre / Rattlegore reaparece bien al reiniciar; mazmorras 50+ hacen +10 % daño).",
    "prequestTier": "larga",
    "prequestLabel": "Llave esqueleto o Ganzúa",
    "prequestLabelEn": "Skeleton Key or Lockpick"
  },
  {
    "id": "34-stratholme",
    "num": "34",
    "title": "Stratholme",
    "english": "Stratholme",
    "faction": "Alianza",
    "level": "58–60",
    "minLevel": 48,
    "zone": "Tierras de la Peste del Este (Viva: 30.9 15.2 · No-muerta: 48.3 21.8 · Máx 5)",
    "isNew": false,
    "youtubeId": null,
    "isShort": false,
    "prereq": "Lado Vivo requiere La llave Escarlata (Bastión Escarlata); Lado No-muerto usa la Llave de la ciudad (de Magistrado Barthilas, 88 % botín). Ganzúa 275 abre ambas.",
    "summary": "La gran ciudad caída de Lordaeron dividida en dos alas (Viva: Balnazzar; No-muerta: Barón Osahendido y su montura rara), máximo 5 jugadores.",
    "maps": [
      {
        "title": "Tierras Peste del Este · Capilla Esperanza (81, 58) y Entradas Stratholme",
        "src": "assets/mazmorras/map_34_epl.jpg"
      },
      {
        "title": "Tierras Peste del Oeste · Artista Renfray en Caer Darrow (65, 75)",
        "src": "assets/mazmorras/map_33_wpl.jpg"
      }
    ],
    "steps": [
      {
        "where": "Tierras Peste del Este · Capilla Esperanza de la Luz (80–81, 57–59)",
        "npc": "Betina, Duque Zverenhoff, Leonid Barthalomew y Smokey LaRue",
        "text": "Recoge todas: El Archivista (abre Cabeza de Balnazzar), Casas de lo sagrado, La carne no miente → Agente activo y El gran Ezra Grimm."
      },
      {
        "where": "Terrordale (14, 33) y Caer Darrow (65, 75)",
        "npc": "Egan y Artista Renfray",
        "text": "Completa Almas inquietas (luego dentro habla con Aurius) y la emotiva cadena Amor y Familia con Tirion Fordring."
      },
      {
        "where": "Hacienda de Marris (26, 74) [Horda] / Entrada Viva (30, 16) [Alianza/Neutral]",
        "npc": "Nathanos Clamañublo y Anthion Harmon",
        "text": "En Horda toma Ramstein tras la cadena de Nathanos; y para Tier 0.5 habla con Anthion usando el revelador fantasmagórico."
      },
      {
        "where": "Dentro de Stratholme (Lado Vivo vs No-muerto, máx. 5 jugadores)",
        "npc": "Magistrado Barthilas, Balnazzar y Barón Osahendido",
        "text": "Limpia los 3 zigurats en el lado No-muerto antes de la plaza del Barón y recoge la Llave de la ciudad de Barthilas para futuros atajos."
      }
    ],
    "rewards": "Pantalones/Cinturones Tier 0, Riendas del Corcel de la Muerte (Barón Osahendido), Sortija de Tirion / Insignia de Cruzada y Llave de la ciudad.",
    "tip": "Stratholme limita el grupo a 5 jugadores y las cajas rojas/verdes de suministro explotan con trampa o tratan enfermedades: cura al que la abre. Desde el 1 dic 2026, el botín de Jarien y Sothos es para todo el grupo y las mazmorras 50+ hacen +10 % de daño.",
    "prequestTier": "larga",
    "prequestLabel": "Llave Escarlata / Ciudad o Ganzúa",
    "prequestLabelEn": "Scarlet/City Key or Lockpick"
  }
];

export const DUNGEON_KEYS = [
  {
    "dungeon": "11, 13, 17, 19 · Monasterio Escarlata (4 alas)",
    "key": "La llave Escarlata (Armería y Catedral)",
    "how": "Cofre fuerte de Doan al final de Biblioteca (Ganzúa 175 también abre).",
    "min": "Nv. 21"
  },
  {
    "dungeon": "12 · Gnomeregan",
    "key": "Llave de taller (opcional, puerta trasera)",
    "how": "Electrocutor 6000 (63 %). Horda llega vía teletransportador en Bahía del Botín tras Nogg (Orgrimmar 76, 25).",
    "min": "Nv. 19"
  },
  {
    "dungeon": "20 · Zul'Farrak",
    "key": "Marra de Zul'Farrak (jefe Gahz'rilla)",
    "how": "Cae de Qiaga en Altar de Zul y se carga en la cima de Jintha'alor (Tierras del Interior).",
    "min": "Nv. 39"
  },
  {
    "dungeon": "23 · Maraudon",
    "key": "Cetro de Celebras (opcional, atajo portal)",
    "how": "Leyendas de Maraudon (Cavindra fuera) → Celebras en el lado Morado.",
    "min": "Nv. 30"
  },
  {
    "dungeon": "24 · El Templo de Atal'Hakkar",
    "key": "Pergamino de Yeh'kinya (Avatar de Hakkar)",
    "how": "Cadena de Yeh'kinya en Puerto Bonvapor (Tanaris 67, 22).",
    "min": "Nv. 45"
  },
  {
    "dungeon": "25 · Profundidades de Roca Negra",
    "key": "Llave Sombratiniebla (atajo Puertas)",
    "how": "Hablar ESTANDO MUERTO al espíritu de Franclorn Forjador sobre la lava en Roca Negra (Ganzúa 280). Máx. 5 jugadores.",
    "min": "Nv. 48"
  },
  {
    "dungeon": "28 · Cumbre de Roca Negra Superior",
    "key": "Sello de Ascensión (obligatoria, banda 10)",
    "how": "Farmear las 3 gemas en Cumbre Inferior (Omokk, Voone, Wyrmthalak) + Sello sin adornar.",
    "min": "Nv. 48"
  },
  {
    "dungeon": "30–32 · La Masacre (3 alas)",
    "key": "Llave creciente (abre Oeste y Norte)",
    "how": "Matar al diablillo Pusillín tras perseguirlo por el ala Este (Ganzúa 300 también abre).",
    "min": "Nv. 48"
  },
  {
    "dungeon": "33 · Scholomance",
    "key": "Llave esqueleto (puerta Castel Darrow)",
    "how": "Cadena larga desde Bulwark / Orvallo → Andorhal → Un'Goro. Guarda la Esencia espectral. Máx. 5 jugadores.",
    "min": "Nv. 48"
  },
  {
    "dungeon": "34 · Stratholme",
    "key": "Llave Escarlata (Viva) + Llave de la ciudad (No-muerta)",
    "how": "Llave de la ciudad cae de Magistrado Barthilas (89 %). Ganzúa 275 abre ambas. Máx. 5 jugadores.",
    "min": "Nv. 48"
  }
];
