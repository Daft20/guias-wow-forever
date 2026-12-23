export const MAGE_TREES = {
  clase: 'Mago',
  arboles: [
    {
      id: 'arcano',
      nombre: 'Arcano',
      fondo: 'assets/talentos/fondo_arcano.png',
      icono: 'assets/talentos/spell_holy_magicalsentry.png',
      tal: [
        [0, 0, 2, 'Especialización en varitas', 'inv_wand_01', '+13/25 % daño con varitas. En Forever las varitas no escalan con poder con hechizos.'],
        [0, 1, 5, 'Canalización mejorada', 'spell_nature_starfall', 'Reduce amenaza y mejora la resistencia al retroceso de hechizos Arcanos.'],
        [0, 2, 3, 'Recuperación Arcana', 'spell_arcane_arcaneresilience', 'Aumenta tu armadura igual a un porcentaje de tu Intelecto.'],
        [1, 0, 2, 'Sutileza Arcana', 'spell_holy_dispelmagic', 'Reduce la amenaza de tus hechizos y protege tus mejoras contra disipaciones.'],
        [1, 1, 2, 'Absorción mágica', 'spell_nature_astralrecalgroup', 'Aumenta todas tus resistencias mágicas y restaura maná al resistir hechizos.'],
        [1, 2, 5, 'Concentración Arcana', 'spell_shadow_manaburn', 'Probabilidad de activar Conjuro libre (siguiente hechizo cuesta 0 maná).'],
        [1, 3, 2, 'Tromba de misiles', 'ability_mage_missilebarrage', 'Tus Descargas pueden hacer que tus próximos Misiles Arcanos sean gratis y el doble de rápidos.'],
        [2, 0, 2, 'Geometría Arcana', 'inv_ability_mage_radiantspark', 'Aumenta el alcance y eficiencia de hechizos Arcanos.'],
        [2, 1, 3, 'Impacto Arcano', 'spell_nature_wispsplode', '+2/4/6 % probabilidad de crítico con Explosión Arcana y Deflagración Arcana.'],
        [2, 3, 1, 'Explosión Arcana', 'spell_arcane_blast', 'Hechizo rápido Arcano que acumula daño con cada lanzamiento.'],
        [3, 0, 2, 'Protección Arcana', 'spell_shadow_detectlesserinvisibility', 'Mejora Escudo de maná y reduce daño físico recibido.'],
        [3, 1, 2, 'Contrahechizo mejorado', 'spell_frost_iceshock', 'Contrahechizo también silencia al objetivo durante 2/4 s.'],
        [3, 2, 3, 'Meditación Arcana', 'spell_shadow_siphonmana', 'Permite que hasta un 50 % de tu regeneración de maná siga activa mientras lanzas hechizos.'],
        [3, 3, 1, 'Cólera Arcana', 'ability_mage_netherwindpresence', 'Aumenta tu celeridad de lanzamiento de hechizos.'],
        [4, 1, 1, 'Presencia mental', 'spell_nature_enchantarmor', 'Tu siguiente hechizo de Mago con tiempo de lanzamiento menor a 10 s es instantáneo.'],
        [4, 2, 5, 'Mente Arcana', 'spell_shadow_charm', 'Aumenta tu Intelecto total hasta un +15 %.'],
        [5, 2, 3, 'Inestabilidad Arcana', 'spell_shadow_teleport', 'Aumenta tu daño con hechizos y probabilidad de crítico.'],
        [6, 1, 1, 'Poder Arcano', 'spell_nature_lightning', 'Activa +30 % de daño con hechizos durante 15 s (+30 % costo de maná).']
      ],
      reqs: [
        { row: 3, col: 2, reqRow: 1, reqCol: 2 },
        { row: 3, col: 3, reqRow: 2, reqCol: 3 },
        { row: 6, col: 1, reqRow: 4, reqCol: 1 }
      ]
    },
    {
      id: 'fuego',
      nombre: 'Fuego',
      fondo: 'assets/talentos/fondo_fuego.png',
      icono: 'assets/talentos/spell_fire_firebolt02.png',
      tal: [
        [0, 1, 5, 'Incineración', 'spell_fire_flameshock', 'Reduce el tiempo de lanzamiento de Bola de Fuego.'],
        [0, 2, 5, 'Acelerante', 'spell_fire_flamebolt', 'Aumenta la probabilidad de crítico de Explosión de Fuego y Chamuscar.'],
        [1, 0, 5, 'Ignición', 'spell_fire_incinerate', 'Tus críticos de Fuego hacen un 40 % de daño adicional en 4 s.'],
        [1, 1, 2, 'Lanzallamas', 'spell_fire_flare', 'Aumenta el alcance de tus hechizos de Fuego.'],
        [1, 2, 3, 'Impacto', 'spell_fire_meteorstorm', 'Tus hechizos de Fuego tienen probabilidad de aturdir 2 s.'],
        [2, 0, 3, 'Alma ardiente', 'spell_fire_fire', 'Reduce la pérdida de casteo al recibir daño y la amenaza de Fuego.'],
        [2, 1, 3, 'Fogonazo mejorado', 'spell_fire_selfdestruct', 'Aumenta el daño y crítico de Fogonazo.'],
        [2, 2, 1, 'Piroexplosión', 'spell_fire_fireball02', 'Lanza una enorme roca ígnea con daño inicial y periódico.'],
        [2, 3, 2, 'Explosión de Fuego mejorada', 'spell_fire_lavaspawn', 'Reduce la reutilización de Explosión de Fuego.'],
        [3, 0, 3, 'Chamuscar mejorado', 'spell_fire_soulburn', 'Chamuscar aplica vulnerabilidad de Fuego hasta un +15 %.'],
        [3, 1, 2, 'Custodia de Fuego mejorada', 'spell_fire_firearmor', 'Refleja hechizos de Fuego mientras Custodia está activa.'],
        [3, 2, 1, 'Calentamiento', 'spell_fire_firebolt', 'Los críticos con Bola de Fuego, Pirofrío, Explosión de Fuego y Chamuscar reducen 25 % el lanzamiento de Piroexplosión (hasta 3 cargas).'],
        [3, 3, 3, 'Maestro de los elementos', 'spell_fire_masterofelements', 'Los críticos de Fuego y Escarcha devuelven parte del maná base.'],
        [4, 1, 3, 'Masa crítica', 'spell_nature_wispheal', 'Aumenta la probabilidad de crítico de tus hechizos de Fuego hasta +6 %.'],
        [4, 2, 1, 'Ola explosiva', 'spell_holy_excorcism_02', 'Onda de llamas alrededor tuyo que daña y ralentiza 6 s.'],
        [5, 2, 3, 'Poder de Fuego', 'spell_fire_immolation', 'Aumenta el daño de todos tus hechizos de Fuego hasta +10 %.'],
        [6, 1, 1, 'Combustión', 'spell_fire_sealoffire', 'Aumenta el crítico de Fuego en cada lanzamiento hasta conseguir 3 críticos.']
      ],
      reqs: [
        { row: 3, col: 2, reqRow: 2, reqCol: 2 },
        { row: 6, col: 1, reqRow: 4, reqCol: 1 }
      ]
    },
    {
      id: 'escarcha',
      nombre: 'Escarcha',
      fondo: 'assets/talentos/fondo_escarcha.png',
      icono: 'assets/talentos/spell_frost_frostbolt02.png',
      tal: [
        [0, 0, 2, 'Custodia de Escarcha', 'spell_frost_frostward', '+15 % armadura y resistencias de Armadura de Escarcha y de hielo.'],
        [0, 1, 5, 'Descarga de Escarcha mejorada', 'spell_frost_frostbolt02', 'Reduce hasta −0,5 s el lanzamiento de Descarga de Escarcha.'],
        [0, 2, 3, 'Precisión', 'spell_ice_magicdamage', '+2/4/6 % probabilidad de acierto con hechizos y reduce su costo de maná.'],
        [1, 0, 5, 'Fragmentos de hielo', 'spell_frost_iceshard', 'Aumenta hasta +100 % el daño crítico adicional de Escarcha.'],
        [1, 1, 3, 'Mordiescarcha', 'spell_frost_frostarmor', '15 % probabilidad de congelar 5 s al ralentizar. NO usar en AoE puro.'],
        [1, 2, 2, 'Nova de Escarcha mejorada', 'spell_frost_freezingbreath', 'Reduce 2/4 s la reutilización de Nova de Escarcha.'],
        [1, 3, 3, 'Escarcha permanente', 'spell_frost_wisp', '+1/2/3 s de duración y +4/7/10 % ralentización a tus efectos de frío.'],
        [2, 0, 3, 'Canalización de Escarcha', 'spell_frost_stun', '−5/10/15 % costo de maná y −10/20/30 % amenaza en Escarcha.'],
        [2, 1, 3, 'Ventisca mejorada', 'spell_frost_icestorm', 'Añade ralentización de frío a tu Ventisca (clave para AoE).'],
        [2, 2, 1, 'Lanza de hielo', 'spell_frost_frostblast', 'Instantánea, 8 s CD, +300 % daño contra objetivos congelados.'],
        [3, 0, 2, 'Alcance ártico', 'spell_shadow_darkritual', '+10/20 % alcance de Descarga/Lanza/Ventisca y radio de Nova/Cono.'],
        [3, 1, 1, 'Bloqueo de hielo', 'spell_frost_frost', '10 s de inmunidad total; quita efectos negativos y salva pulls.'],
        [3, 3, 3, 'Trizar', 'spell_frost_frostshock', '+17/34/50 % probabilidad de crítico contra objetivos congelados.'],
        [4, 0, 3, 'Cono de frío mejorado', 'spell_frost_glacier', '+15/25/35 % daño de Cono de frío.'],
        [4, 1, 1, 'Mordedura helada', 'spell_frost_wizardmark', 'Reinicia al instante la reutilización de todos tus hechizos de Escarcha.'],
        [4, 2, 2, 'Dedos de Escarcha', 'ability_mage_wintersgrasp', 'Tus ralentizaciones pueden hacer que los 2 siguientes hechizos traten al objetivo como congelado.'],
        [5, 2, 5, 'Escalofrío del invierno', 'spell_frost_chillingblast', 'Acumula hasta 5 cargas que potencian el siguiente Cono de frío.'],
        [6, 1, 1, 'Barrera de hielo', 'spell_ice_lament', 'Escudo de absorción + 15 % daño de Escarcha 1 min + sin corte al recibir golpes.']
      ],
      reqs: [
        { row: 3, col: 2, reqRow: 2, reqCol: 2 },
        { row: 6, col: 1, reqRow: 4, reqCol: 1 }
      ]
    }
  ]
};

// Fase 1 (Niveles 10–25 · Arcano Temprano AoE antes del reset obligatorio al 26)
export const ORDER_MAGO_ARCANO_EARLY = [
  [0, 0, 0, 2, 11], // Especialización en varitas 2/2 (+25% daño de varita)
  [0, 0, 2, 3, 14], // Recuperación Arcana 3/3 (armadura según Intelecto)
  [0, 1, 2, 5, 19], // Concentración Arcana 5/5 (Conjuro libre / Clearcasting)
  [0, 2, 1, 3, 22], // Impacto Arcano 3/3 (+6% crítico Deflagración Arcana)
  [0, 1, 0, 2, 24], // Sutileza Arcana 2/2 (-amenaza y protección a disipaciones)
  [0, 3, 2, 1, 25]  // Meditación Arcana 1/3 (regeneración de maná en casteo)
];

// Build definitiva Escarcha AoE Sin Ventisca (19 Arcano / 0 Fuego / 32 Escarcha = 51 pts · Reset al Nv. 26)
export const ORDER_MAGO_AOE = [
  [2, 0, 2, 3, 12], // Precisión 3/3 (reset Nv. 26)
  [2, 0, 0, 2, 14], // Custodia de Escarcha 2/2 (+30% armadura de hielo, reset Nv. 26)
  [2, 1, 2, 2, 16], // Nova de Escarcha mejorada 2/2 (reset Nv. 26)
  [2, 1, 3, 3, 19], // Escarcha permanente 3/3 (PROHIBIDO Mordiescarcha, reset Nv. 26)
  [2, 2, 2, 1, 20], // Lanza de hielo 1/1 (reset Nv. 26)
  [2, 1, 0, 4, 24], // Fragmentos de hielo 4/5 (reset Nv. 26)
  [2, 3, 1, 1, 25], // Bloqueo de hielo 1/1 (reset Nv. 26)
  [2, 3, 3, 1, 26], // Trizar 1/3 (completa los 17 pts iniciales del reset al Nv. 26)
  [2, 3, 3, 2, 28], // Trizar 3/3 (+50% crítico vs congelados)
  [2, 3, 0, 1, 29], // Alcance ártico 1/2
  [2, 4, 1, 1, 30], // Mordedura helada 1/1 (reinicia Nova, Cono y Bloqueo)
  [2, 4, 2, 1, 31], // Dedos de Escarcha 1/2
  [2, 3, 0, 1, 32], // Alcance ártico 2/2 (amplía Sweet Spot de Cono de frío)
  [2, 1, 0, 1, 33], // Fragmentos de hielo 5/5 (+100% daño crítico = doble daño)
  [2, 4, 0, 3, 36], // Cono de frío mejorado 3/3 (+35% daño)
  [2, 2, 0, 3, 39], // Canalización de Escarcha 3/3 (-15% costo maná)
  [2, 6, 1, 1, 40], // Barrera de hielo 1/1 (escudo + +15% daño + cero corte)
  [0, 0, 0, 2, 42], // Especialización en varitas 2/2 (0/3 Ventisca del 41 al 60)
  [0, 0, 2, 3, 45], // Recuperación Arcana 3/3 (más armadura física por Intelecto)
  [0, 1, 2, 5, 50], // Concentración Arcana 5/5 (10% Conjuro libre)
  [0, 2, 1, 3, 53], // Impacto Arcano 3/3 (+6% crítico Deflagración Arcana)
  [0, 1, 0, 2, 55], // Sutileza Arcana 2/2
  [0, 3, 2, 3, 58], // Meditación Arcana 3/3 (maná activo en combate)
  [0, 3, 0, 1, 59], // Protección Arcana 1/2
  [2, 4, 2, 1, 60]  // Dedos de Escarcha 2/2
];

// Build Misiones validada (3 Arcano / 0 Fuego / 48 Escarcha = 51 pts)
export const ORDER_MAGO_MISIONES = [
  [2, 0, 1, 5, 14], // Descarga de Escarcha mejorada 5/5
  [2, 1, 1, 3, 17], // Mordiescarcha 3/3
  [2, 1, 2, 2, 19], // Nova de Escarcha mejorada 2/2
  [2, 2, 2, 1, 20], // Lanza de hielo 1/1
  [2, 2, 0, 3, 23], // Canalización de Escarcha 3/3
  [2, 2, 1, 1, 24], // Ventisca mejorada 1/3
  [2, 3, 3, 3, 27], // Trizar 3/3
  [2, 3, 1, 1, 28], // Bloqueo de hielo 1/1
  [2, 1, 3, 1, 29], // Escarcha permanente 1/3
  [2, 4, 2, 2, 31], // Dedos de Escarcha 2/2
  [2, 4, 1, 1, 32], // Mordedura helada 1/1
  [2, 1, 0, 2, 34], // Fragmentos de hielo 2/5
  [2, 5, 2, 5, 39], // Escalofrío del invierno 5/5
  [2, 6, 1, 1, 40], // Barrera de hielo 1/1
  [2, 1, 0, 3, 43], // Fragmentos de hielo 5/5
  [2, 4, 0, 3, 46], // Cono de frío mejorado 3/3
  [2, 3, 0, 2, 48], // Alcance ártico 2/2
  [2, 0, 2, 3, 51], // Precisión 3/3
  [2, 2, 1, 2, 53], // Ventisca mejorada 3/3
  [2, 1, 3, 2, 55], // Escarcha permanente 3/3
  [2, 0, 0, 2, 57], // Custodia de Escarcha 2/2
  [0, 0, 2, 3, 60]  // Recuperación Arcana 3/3
];

// Build Fuego Piroexplosión y Combustión (17 Arcano / 31 Fuego / 3 Escarcha = 51 pts, Mobalytics Asuna_qt 17 dic 2026)
export const ORDER_MAGO_FUEGO = [
  [1, 0, 2, 5, 14], // Acelerante 5/5
  [1, 1, 0, 5, 19], // Ignición 5/5
  [1, 2, 2, 1, 20], // Piroexplosión 1/1
  [1, 2, 3, 2, 22], // Explosión de Fuego mejorada 2/2
  [1, 0, 1, 5, 27], // Incineración 5/5
  [1, 3, 2, 1, 28], // Calentamiento 1/1
  [1, 3, 0, 3, 31], // Chamuscar mejorado 3/3
  [1, 4, 1, 3, 34], // Masa crítica 3/3
  [1, 5, 2, 3, 37], // Poder de Fuego 3/3
  [1, 3, 3, 2, 39], // Maestro de los elementos 2/3
  [1, 6, 1, 1, 40], // Combustión 1/1
  [2, 0, 2, 3, 43], // Precisión 3/3
  [0, 0, 1, 5, 48], // Canalización mejorada 5/5
  [0, 1, 2, 5, 53], // Concentración Arcana 5/5
  [0, 1, 3, 2, 55], // Tromba de misiles 2/2
  [0, 1, 0, 2, 57], // Sutileza Arcana 2/2
  [0, 2, 3, 1, 58], // Explosión Arcana 1/1
  [0, 3, 2, 2, 60]  // Meditación Arcana 2/3
];

// Build Arcano Explosión y Cólera (32 Arcano / 16 Fuego / 3 Escarcha = 51 pts, Mobalytics Asuna_qt 17 dic 2026)
export const ORDER_MAGO_ARCANO = [
  [0, 0, 1, 5, 14], // Canalización mejorada 5/5
  [0, 1, 2, 5, 19], // Concentración Arcana 5/5
  [0, 1, 3, 2, 21], // Tromba de misiles 2/2
  [0, 1, 0, 2, 23], // Sutileza Arcana 2/2
  [0, 2, 3, 1, 24], // Explosión Arcana 1/1
  [0, 2, 1, 3, 27], // Impacto Arcano 3/3
  [0, 3, 3, 1, 28], // Cólera Arcana 1/1
  [0, 3, 2, 3, 31], // Meditación Arcana 3/3
  [0, 4, 1, 1, 32], // Presencia mental 1/1
  [0, 4, 2, 5, 37], // Mente Arcana 5/5
  [0, 5, 2, 3, 40], // Inestabilidad Arcana 3/3
  [0, 6, 1, 1, 41], // Poder Arcano 1/1
  [2, 0, 2, 3, 44], // Precisión 3/3
  [1, 0, 1, 5, 49], // Incineración 5/5
  [1, 0, 2, 5, 54], // Acelerante 5/5
  [1, 1, 0, 3, 57], // Ignición 3/5
  [1, 2, 3, 2, 59], // Explosión de Fuego mejorada 2/2
  [1, 2, 2, 1, 60]  // Piroexplosión 1/1
];
