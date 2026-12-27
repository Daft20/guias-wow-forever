// Base de datos de Encantamientos y Mejores Armas por Nivel (1-60) para WoW Forever 1.60.1
// Auditoría completa contra Wowhead Forever, Mobalytics WoW Forever, guías DaftPlay y Auctionator.lua:
// - Selector obligatorio de configuración de arma (weaponModes) por clase y especialización
// - Cero encantamientos 2M en modos de 1M o a distancia, cero encantamientos 1M en modos 2M o a distancia
// - En Cazador: Arco/Rifle/Ballesta (SOLO Miras de Ingeniería) separado de Arma secundaria en la espalda (SOLO Agilidad)
// - Cero Recovery en DPS (solo Guerrero/Paladín Protección)
// - Cero armas ilegales por clase (sin hachas en Druida, sin espadas en Chamán/Druida/Sacerdote, sin bastones/dagas en Paladín, sin mazas en Mago/Brujo)
// - Regla Forever verificada: en Druida Feral SÍ funcionan DPS de arma, stats y procs (Cruzado/Arma ígnea) transformado

const I = slug => `assets/iconos/encantamientos/${slug}.jpg`;

export const ENCHANT_REAGENTS = {
  10940: { id: 10940, n: 'Polvo extraño', en: 'Strange Dust', ic: I('mat_strange_dust') },
  11083: { id: 11083, n: 'Polvo de alma', en: 'Soul Dust', ic: I('mat_soul_dust') },
  11137: { id: 11137, n: 'Polvo de visión', en: 'Vision Dust', ic: I('mat_vision_dust') },
  11176: { id: 11176, n: 'Polvo onírico', en: 'Dream Dust', ic: I('mat_dream_dust') },
  16204: { id: 16204, n: 'Polvo de ilusión', en: 'Illusion Dust', ic: I('mat_illusion_dust') },
  10938: { id: 10938, n: 'Esencia mágica inferior', en: 'Lesser Magic Essence', ic: I('mat_lesser_magic_essence') },
  10939: { id: 10939, n: 'Esencia mágica superior', en: 'Greater Magic Essence', ic: I('mat_greater_magic_essence') },
  10998: { id: 10998, n: 'Esencia astral inferior', en: 'Lesser Astral Essence', ic: I('mat_lesser_astral_essence') },
  11082: { id: 11082, n: 'Esencia astral superior', en: 'Greater Astral Essence', ic: I('mat_greater_astral_essence') },
  11134: { id: 11134, n: 'Esencia mística inferior', en: 'Lesser Mystic Essence', ic: I('mat_lesser_mystic_essence') },
  11135: { id: 11135, n: 'Esencia mística superior', en: 'Greater Mystic Essence', ic: I('mat_greater_mystic_essence') },
  11174: { id: 11174, n: 'Esencia abisal inferior', en: 'Lesser Nether Essence', ic: I('mat_lesser_nether_essence') },
  11175: { id: 11175, n: 'Esencia abisal superior', en: 'Greater Nether Essence', ic: I('mat_greater_nether_essence') },
  16202: { id: 16202, n: 'Esencia eterna inferior', en: 'Lesser Eternal Essence', ic: I('mat_lesser_eternal_essence') },
  16203: { id: 16203, n: 'Esencia eterna superior', en: 'Greater Eternal Essence', ic: I('mat_greater_eternal_essence') },
  10978: { id: 10978, n: 'Fragmento resplandeciente pequeño', en: 'Small Glimmering Shard', ic: I('mat_small_glimmering_shard') },
  11084: { id: 11084, n: 'Fragmento resplandeciente grande', en: 'Large Glimmering Shard', ic: I('mat_large_glimmering_shard') },
  11138: { id: 11138, n: 'Fragmento luminoso pequeño', en: 'Small Glowing Shard', ic: I('mat_small_glowing_shard') },
  11139: { id: 11139, n: 'Fragmento luminoso grande', en: 'Large Glowing Shard', ic: I('mat_large_glowing_shard') },
  11177: { id: 11177, n: 'Fragmento radiante pequeño', en: 'Small Radiant Shard', ic: I('mat_small_radiant_shard') },
  11178: { id: 11178, n: 'Fragmento radiante grande', en: 'Large Radiant Shard', ic: I('mat_large_radiant_shard') },
  14343: { id: 14343, n: 'Fragmento brillante pequeño', en: 'Small Brilliant Shard', ic: I('mat_small_brilliant_shard') },
  14344: { id: 14344, n: 'Fragmento brillante grande', en: 'Large Brilliant Shard', ic: I('mat_large_brilliant_shard') },
  20725: { id: 20725, n: 'Cristal de nexo', en: 'Nexus Crystal', ic: I('mat_nexus_crystal') },
  12811: { id: 12811, n: 'Orbe de rectitud', en: 'Righteous Orb', ic: I('mat_righteous_orb') },
  7078: { id: 7078, n: 'Esencia de fuego', en: 'Essence of Fire', ic: I('mat_essence_fire') },
  7080: { id: 7080, n: 'Esencia de agua', en: 'Essence of Water', ic: I('mat_essence_water') },
  7082: { id: 7082, n: 'Esencia de aire', en: 'Essence of Air', ic: I('mat_essence_air') },
  7076: { id: 7076, n: 'Esencia de tierra', en: 'Essence of Earth', ic: I('mat_essence_earth') },
  12803: { id: 12803, n: 'Esencia viva', en: 'Living Essence', ic: I('mat_living_essence') },
  12808: { id: 12808, n: 'Esencia de no-muerte', en: 'Essence of Undeath', ic: I('mat_essence_undeath') },
  13926: { id: 13926, n: 'Perla dorada', en: 'Golden Pearl', ic: I('mat_golden_pearl') },
  7909: { id: 7909, n: 'Aguamarina', en: 'Aquamarine', ic: I('mat_aquamarine') },
  2775: { id: 2775, n: 'Mena de plata', en: 'Silver Ore', ic: I('mat_silver_ore') },
  3819: { id: 3819, n: 'Mordedura invernal', en: 'Wintersbite', ic: I('mat_wintersbite') },
  // Materiales exclusivos de WoW Forever
  249391: { id: 249391, n: 'Pirita', en: 'Pyrite', ic: I('mat_pyrite') },
  249410: { id: 249410, n: 'Ácido sulfúrico', en: 'Sulfuric Acid', ic: I('mat_sulfuric_acid') },
  249409: { id: 249409, n: 'Tinte cerúleo', en: 'Cerulean Dye', ic: I('mat_cerulean_dye') },
  249399: { id: 249399, n: 'Liquen rizado', en: 'Frilled Lichen', ic: I('mat_frilled_lichen') },
  249425: { id: 249425, n: 'Bauxita', en: 'Bauxite', ic: I('mat_bauxite') },
  249430: { id: 249430, n: 'Tinte magenta', en: 'Magenta Dye', ic: I('mat_magenta_dye') },
  248819: { id: 248819, n: 'Cristal vil', en: 'Fel Crystal', ic: I('mat_fel_crystal') },
  248820: { id: 248820, n: 'Torbernita', en: 'Torbernite', ic: I('mat_torbernite') },
  249726: { id: 249726, n: 'Barra de azerotio', en: 'Azerothium Bar', ic: I('mat_azerothium_bar') },
  249274: { id: 249274, n: 'Vid estranguladora', en: 'Stranglevine', ic: I('mat_stranglevine') },
  // Miras y accesorios de Herrería / Ingeniería
  4405: { id: 4405, n: 'Mira rudimentaria', en: 'Crude Scope', ic: I('scope_crude') },
  4406: { id: 4406, n: 'Mira estándar', en: 'Standard Scope', ic: I('scope_standard') },
  4407: { id: 4407, n: 'Mira precisa', en: 'Accurate Scope', ic: I('scope_accurate') },
  10546: { id: 10546, n: 'Mira mortal', en: 'Deadly Scope', ic: I('scope_deadly') },
  10548: { id: 10548, n: 'Mira de francotirador', en: 'Sniper Scope', ic: I('scope_sniper') },
  18283: { id: 18283, n: 'Accurascope de Biznicks 247x128', en: 'Biznicks 247x128 Accurascope', ic: I('scope_biznicks') },
  6043: { id: 6043, n: 'Contrapeso de hierro', en: 'Iron Counterweight', ic: I('bs_iron_counterweight') },
  7967: { id: 7967, n: 'Punta de escudo de mitril', en: 'Mithril Shield Spike', ic: I('bs_mithril_shield_spike') },
  12645: { id: 12645, n: 'Punta de escudo de torio', en: 'Thorium Shield Spike', ic: I('bs_thorium_shield_spike') }
};

export const ENCHANTS_CATALOG = {
  // === Tarjetas honestas de ahorro (sin relleno falso ni ranura incorrecta) ===
  save_gold_statstick: {
    key: 'save_gold_statstick',
    n: 'Sin encantar aún · Ahorra tu oro',
    en: 'Skip for now · Save your gold',
    chatEs: '',
    chatEn: '',
    slot: 'none_advice',
    isAdviceOnly: true,
    isForeverNew: false,
    skill: 0,
    sourceEs: 'Recomendación de ahorro · 0o de gasto',
    sourceEn: 'Gold-saving advice · 0g spent',
    effectEs: 'En Cazador a distancia, los encantamientos de daño cuerpo a cuerpo (Golpeo, Arma ígnea, Cruzado) aportan 0 daño a tus disparos. Prioriza la Mira en tu arco y Botas: Velocidad menor (+8 %) antes de pagar Agilidad en la espalda.',
    effectEn: 'For ranged Hunters, melee damage enchants (Striking, Fiery, Crusader) add 0 damage to your shots. Prioritize your bow Scope and Boots: Minor Speed (+8%) before paying for Agility on your back weapon.',
    minItemLvl: null,
    tipRange: [0, 0],
    tipEs: '0o (ahorra oro)',
    tipEn: '0g (save gold)',
    ic: I('enc_boots_speed'),
    reagents: []
  },
  save_gold_1h_caster: {
    key: 'save_gold_1h_caster',
    n: 'Sin encantar en 1M bajo · Botas +8 % primero',
    en: 'Skip low-lvl 1H · Boots +8% first',
    chatEs: '',
    chatEn: '',
    slot: 'none_advice',
    isAdviceOnly: true,
    isForeverNew: false,
    skill: 0,
    sourceEs: 'Recomendación de ahorro · 0o de gasto',
    sourceEn: 'Gold-saving advice · 0g spent',
    effectEs: 'Intelecto inferior (+3) solo se puede aplicar en bastones de 2 manos. Si llevas arma de 1 mano en niveles bajos y no quieres pagar todavía Revelación o Perspicacia, invierte primero en Botas (+8 % velocidad) y tu varita.',
    effectEn: 'Lesser Intellect (+3) only works on 2H staves. If you wield a 1H weapon early and do not want to buy Revelation or Insight yet, prioritize Boots (+8% speed) and your wand first.',
    minItemLvl: null,
    tipRange: [0, 0],
    tipEs: '0o (ahorra oro)',
    tipEn: '0g (save gold)',
    ic: I('enc_boots_speed'),
    reagents: []
  },

  // === Armas cuerpo a cuerpo / Subida ===
  lesser_striking: {
    key: 'lesser_striking',
    n: 'Golpeo inferior (+2 daño)',
    en: 'Lesser Striking (+2 dmg)',
    chatEs: 'Encantar arma: golpeo inferior',
    chatEn: 'Enchant Weapon - Lesser Striking',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 140,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: '+2 de daño físico plano en cada golpe. Opción muy barata para estrenar un azul de Nv. 18–29.',
    effectEn: '+2 flat physical weapon damage per swing. Dirt-cheap starter pick for Lvl 18–29 blues.',
    minItemLvl: null,
    tipRange: [2500, 5000],
    tipEs: '25p – 50p',
    tipEn: '25s – 50s',
    ic: I('enc_striking'),
    reagents: [{ id: 11083, qty: 2 }, { id: 11084, qty: 1 }]
  },
  striking: {
    key: 'striking',
    n: 'Golpeo (+3 daño)',
    en: 'Striking (+3 dmg)',
    chatEs: 'Encantar arma: golpeo',
    chatEn: 'Enchant Weapon - Striking',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 195,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: '+3 de daño plano. Buen ahorro en armas intermedias si todavía guardas oro para la montura del 40.',
    effectEn: '+3 flat weapon damage. Solid budget pick on mid-level weapons while saving for Lvl 40 mount.',
    minItemLvl: null,
    tipRange: [3000, 5000],
    tipEs: '30p – 50p',
    tipEn: '30s – 50s',
    ic: I('enc_striking'),
    reagents: [{ id: 11135, qty: 2 }, { id: 11139, qty: 1 }]
  },
  greater_striking: {
    key: 'greater_striking',
    n: 'Golpeo superior (+4 daño)',
    en: 'Greater Striking (+4 dmg)',
    chatEs: 'Encantar arma: golpeo superior',
    chatEn: 'Enchant Weapon - Greater Striking',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 230,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: '+4 de daño físico plano. Alternativa estable y barata antes de pagar Cruzado.',
    effectEn: '+4 flat weapon damage. Steady budget alternative before upgrading to Crusader.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_striking'),
    reagents: [{ id: 11178, qty: 2 }, { id: 11175, qty: 2 }]
  },
  superior_striking: {
    key: 'superior_striking',
    n: 'Golpeo excelente (+5 daño)',
    en: 'Superior Striking (+5 dmg)',
    chatEs: 'Encantar arma: golpeo excelente',
    chatEn: 'Enchant Weapon - Superior Striking',
    slot: 'weapon_1h',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Profundidades de Roca Negra (Fórmula)',
    sourceEn: 'Blackrock Depths (Formula)',
    effectEs: '+5 de daño físico plano garantizado. Oro puro en la daga principal de Pícaro porque multiplica directo el golpe de Puñalada y Emboscada.',
    effectEn: '+5 guaranteed flat damage. Gold on a Rogue main-hand dagger because it directly scales Backstab and Ambush multipliers.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_striking'),
    reagents: [{ id: 14344, qty: 2 }, { id: 16203, qty: 10 }]
  },
  impact_2h: {
    key: 'impact_2h',
    n: '2M: Impacto (+5 daño)',
    en: '2H: Impact (+5 dmg)',
    chatEs: 'Encantar arma 2M: impacto',
    chatEn: 'Enchant 2H Weapon - Impact',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 200,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: '+5 de daño en armas de 2 manos. Muy barato para subir Guerrero Armas, Paladín Retri o Chamán Mejora.',
    effectEn: '+5 damage on 2H weapons. Very cheap upgrade for Arms Warriors, Ret Paladins and Enh Shamans.',
    minItemLvl: null,
    tipRange: [3000, 5000],
    tipEs: '30p – 50p',
    tipEn: '30s – 50s',
    ic: I('enc_superior_impact'),
    reagents: [{ id: 11137, qty: 2 }, { id: 11139, qty: 1 }]
  },
  superior_impact_2h: {
    key: 'superior_impact_2h',
    n: '2M: Impacto excelente (+9 daño)',
    en: '2H: Superior Impact (+9 dmg)',
    chatEs: 'Encantar arma 2M: impacto excelente',
    chatEn: 'Enchant 2H Weapon - Superior Impact',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 295,
    sourceEs: 'Cumbre de Roca Negra (Fórmula)',
    sourceEn: 'Blackrock Spire (Formula)',
    effectEs: '+9 de daño plano en 2 manos. Opción sólida y barata si todavía ahorras para Cruzado.',
    effectEn: '+9 flat damage on 2H weapons. Consistent budget choice while saving for Crusader.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_superior_impact'),
    reagents: [{ id: 14344, qty: 4 }, { id: 16204, qty: 10 }]
  },
  lesser_agility_2h: {
    key: 'lesser_agility_2h',
    n: '2M: Agilidad inferior (+15 Agilidad)',
    en: '2H: Lesser Agility (+15 Agility)',
    chatEs: 'Encantar arma 2M: agilidad inferior',
    chatEn: 'Enchant 2H Weapon - Lesser Agility',
    slot: 'weapon_2h',
    isForeverNew: true,
    skill: 210,
    sourceEs: 'Exclusivo Forever · Explorador Crinardiente',
    sourceEn: 'Forever Exclusive · Firemane Scout',
    effectEs: '+15 Agilidad permanente en armas cuerpo a cuerpo de 2 manos por una fracción del precio de +25 Agilidad. Oro puro para el arma secundaria del Cazador y para Druida Feral 2M.',
    effectEn: '+15 permanent Agility on 2H melee weapons for a fraction of +25 Agility cost. Pure gold for a Hunter 2H stat-stick and 2H Feral Druid.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_lesser_agi_2h'),
    reagents: [{ id: 11137, qty: 2 }, { id: 11139, qty: 1 }, { id: 11174, qty: 1 }]
  },
  lesser_strength_2h: {
    key: 'lesser_strength_2h',
    n: '2M: Fuerza inferior (+15 Fuerza)',
    en: '2H: Lesser Strength (+15 Strength)',
    chatEs: 'Encantar arma 2M: fuerza inferior',
    chatEn: 'Enchant 2H Weapon - Lesser Strength',
    slot: 'weapon_2h',
    isForeverNew: true,
    skill: 220,
    sourceEs: 'Exclusivo Forever · Hechicera Crestaodiosa',
    sourceEn: 'Forever Exclusive · Hatecrest Sorceress',
    effectEs: '+15 Fuerza (+30 poder de ataque constante en Guerrero Armas, Paladín Retri y Chamán Mejora). Muy buen puente hacia Cruzado.',
    effectEn: '+15 Strength (+30 flat AP for Arms Warrior, Ret Paladin and Enh Shaman). Great mid-level bridge to Crusader.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_lesser_str_2h'),
    reagents: [{ id: 11137, qty: 1 }, { id: 11139, qty: 1 }, { id: 11174, qty: 2 }]
  },
  fiery_weapon: {
    key: 'fiery_weapon',
    n: 'Arma ígnea (40 daño Fuego)',
    en: 'Fiery Weapon (40 Fire proc)',
    chatEs: 'Encantar arma: arma ígnea',
    chatEn: 'Enchant Weapon - Fiery Weapon',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 265,
    sourceEs: 'Piromántico Loregrain (PRN) · Costo reducido en Forever',
    sourceEn: 'Pyromancer Loregrain (BRD) · Lower cost in Forever',
    effectEs: 'Probabilidad al golpear de meter 40 de daño de Fuego (~6 veces/min). En Forever pide la mitad de fragmentos (2 en vez de 4): el rey calidad-precio de Nv. 18–44.',
    effectEn: 'Chance on hit for 40 Fire damage (~6 PPM). Forever halves shard cost (2 instead of 4): absolute value king from Lvl 18–44.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_fiery'),
    reagents: [{ id: 11177, qty: 2 }, { id: 7078, qty: 1 }]
  },
  recovery: {
    key: 'recovery',
    n: 'Recuperación (solo Tanques · 5 % HP)',
    en: 'Recovery (Tanks only · 5% HP)',
    chatEs: 'Encantar arma: recuperación',
    chatEn: 'Enchant Weapon - Recovery',
    slot: 'weapon_any',
    isForeverNew: true,
    skill: 140,
    sourceEs: '45 Favor del Mercader (Alynsia / Beneris)',
    sourceEn: '45 Merchant\'s Favor (Alynsia / Beneris)',
    effectEs: 'Exclusivo de Forever para TANQUES (NO es de sanador ni rinde en DPS que pegan por la espalda o aturden). Cuando un enemigo te esquiva o para de frente, te cura un 5 % de tu vida máxima (10 s CD).',
    effectEn: 'WoW Forever exclusive for TANKS (NOT a healer enchant, and weak on DPS hitting from behind or stunning). When an enemy dodges or parries you face-to-face, heals 5% of max HP (10s CD).',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_recovery'),
    reagents: [
      { id: 11083, qty: 6 },
      { id: 11084, qty: 4 },
      { id: 11082, qty: 6 },
      { id: 249391, qty: 4 },
      { id: 2775, qty: 4 }
    ]
  },
  revelation: {
    key: 'revelation',
    n: 'Revelación (+100 % crítico)',
    en: 'Revelation (+100% next crit)',
    chatEs: 'Encantar arma: revelación',
    chatEn: 'Enchant Weapon - Revelation',
    slot: 'weapon_any',
    isForeverNew: true,
    skill: 140,
    sourceEs: '45 Favor del Mercader (Alynsia / Beneris)',
    sourceEn: '45 Merchant\'s Favor (Alynsia / Beneris)',
    effectEs: 'Exclusivo de Forever (sirve en 1M y bastón 2M). Si un hechizo directo NO sale crítico, puede activar +100 % crítico garantizado en el siguiente. Bestial en Mago, Brujo Destrucción, Elemental y Equilibrio.',
    effectEn: 'WoW Forever exclusive (works on 1H & 2H). When a direct (non-DoT) spell fails to crit, it can grant +100% crit on your next direct spell. Massive on Mage, Destro Lock, Ele Shaman and Balance Druid.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_revelation'),
    reagents: [
      { id: 11083, qty: 8 },
      { id: 11084, qty: 6 },
      { id: 11082, qty: 2 },
      { id: 249409, qty: 2 },
      { id: 249410, qty: 4 }
    ]
  },
  insight: {
    key: 'insight',
    n: 'Perspicacia (+100 % Espíritu)',
    en: 'Insight (+100% Spirit proc)',
    chatEs: 'Encantar arma: perspicacia',
    chatEn: 'Enchant Weapon - Insight',
    slot: 'weapon_any',
    isForeverNew: true,
    skill: 140,
    sourceEs: '45 Favor del Mercader (Alynsia / Beneris)',
    sourceEn: '45 Merchant\'s Favor (Alynsia / Beneris)',
    effectEs: 'Exclusivo de Forever (1M y 2M) para SANADORES y ramas DoT con Espíritu (Brujo Aflicción / Sacerdote Sombras). Al lanzar hechizos puede duplicar tu Espíritu (+100 %) durante 10 s.',
    effectEn: 'WoW Forever exclusive (1H & 2H) for HEALERS and Spirit-scaling DoT specs (Affliction Lock / Shadow Priest). Spellcasts can double your Spirit (+100%) for 10s.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_insight'),
    reagents: [
      { id: 10940, qty: 10 },
      { id: 11084, qty: 4 },
      { id: 11082, qty: 4 },
      { id: 249391, qty: 4 },
      { id: 249399, qty: 4 }
    ]
  },
  crusader: {
    key: 'crusader',
    n: 'Cruzado (+100 Fuerza y cura)',
    en: 'Crusader (+100 Str & heal)',
    chatEs: 'Encantar arma: cruzado',
    chatEn: 'Enchant Weapon - Crusader',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Tejehechizos Escarlata (Tierras de la Peste Oeste)',
    sourceEn: 'Scarlet Spellbinders (WPL)',
    effectEs: 'Al golpear cura 75–125 y sube +100 Fuerza durante 15 s. En Forever pide 2 Fragmentos + 2 Orbes (y ¡SÍ salta en Gato/Oso de Druida Feral!). Rey absoluto físico en Nv. 45–60.',
    effectEn: 'Heals 75–125 and grants +100 Strength for 15s on hit. Forever uses 2 Shards + 2 Orbs (and WORKS in Feral Cat/Bear forms!). Undisputed physical BiS at Lvl 45–60.',
    minItemLvl: null,
    tipRange: [20000, 50000],
    tipEs: '2o – 5o',
    tipEn: '2g – 5g',
    ic: I('enc_crusader'),
    reagents: [{ id: 14344, qty: 2 }, { id: 12811, qty: 2 }]
  },
  lifestealing: {
    key: 'lifestealing',
    n: 'Robo de vida (30 daño y cura)',
    en: 'Lifestealing (30 drain proc)',
    chatEs: 'Encantar arma: robo de vida',
    chatEn: 'Enchant Weapon - Lifestealing',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Scholomance (Fórmula)',
    sourceEn: 'Scholomance (Formula)',
    effectEs: 'Roba 30 de vida al objetivo (~6 veces/min) incluso pegando por la espalda o a enemigos aturdidos. Excelente aguante y daño extra en subida y JcJ.',
    effectEn: 'Drains 30 HP on hit (~6 PPM) even from behind or against stunned targets. Strong sustain and DPS for leveling and PvP.',
    minItemLvl: null,
    tipRange: [20000, 40000],
    tipEs: '2o – 4o',
    tipEn: '2g – 4g',
    ic: I('enc_lifestealing'),
    reagents: [{ id: 14344, qty: 6 }, { id: 12808, qty: 6 }, { id: 12803, qty: 6 }]
  },
  agility_1h: {
    key: 'agility_1h',
    n: 'Agilidad 1M (+15 Agilidad)',
    en: '1H: Agility (+15 Agility)',
    chatEs: 'Encantar arma: agilidad',
    chatEn: 'Enchant Weapon - Agility',
    slot: 'weapon_1h',
    isForeverNew: false,
    skill: 290,
    sourceEs: 'Bastión Fauces de Madera (Honorable)',
    sourceEn: 'Timbermaw Hold (Honored)',
    effectEs: '+15 Agilidad fija en una arma de 1 mano. Clave en mano izquierda de Pícaro, primera arma stat-stick de Cazador y armas 1M de Tanque/Feral.',
    effectEn: '+15 flat Agility on a single 1H weapon. BiS for Rogue off-hand, first Hunter stat-stick and 1H Tank/Feral builds.',
    minItemLvl: null,
    tipRange: [20000, 50000],
    tipEs: '2o – 5o',
    tipEn: '2g – 5g',
    ic: I('enc_agility_1h'),
    reagents: [{ id: 14344, qty: 6 }, { id: 16203, qty: 6 }, { id: 16204, qty: 4 }, { id: 7082, qty: 2 }]
  },
  agility_1h_dual: {
    key: 'agility_1h_dual',
    n: 'Doble Agilidad 1M (2× +15 = +30)',
    en: 'Dual 1H: Agility (2× +15 = +30)',
    chatEs: 'Encantar arma: agilidad',
    chatEn: 'Enchant Weapon - Agility',
    slot: 'weapon_1h',
    isForeverNew: false,
    skill: 290,
    sourceEs: 'Bastión Fauces de Madera (Honorable · ×2 armas)',
    sourceEn: 'Timbermaw Hold (Honored · 2× weapons)',
    effectEs: 'Costo total por encantar TUS 2 ARMAS 1M en la espalda con +15 Agilidad cada una (+30 Agilidad total pasiva para tus disparos, supera al +25 Agilidad de 2M).',
    effectEn: 'Total cost to enchant BOTH 1H back stat-sticks with +15 Agility each (+30 passive Agility for ranged shots, beating 2H +25 Agility).',
    minItemLvl: null,
    tipRange: [40000, 100000],
    tipEs: '4o – 10o (las 2)',
    tipEn: '4g – 10g (both)',
    ic: I('enc_agility_1h'),
    reagents: [{ id: 14344, qty: 12 }, { id: 16203, qty: 12 }, { id: 16204, qty: 8 }, { id: 7082, qty: 4 }]
  },
  agility_2h: {
    key: 'agility_2h',
    n: '2M: Agilidad (+25 Agilidad)',
    en: '2H: Agility (+25 Agility)',
    chatEs: 'Encantar arma 2M: agilidad',
    chatEn: 'Enchant 2H Weapon - Agility',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 290,
    sourceEs: 'Bastión Fauces de Madera (Amistoso)',
    sourceEn: 'Timbermaw Hold (Friendly)',
    effectEs: '+25 Agilidad permanente en armas cuerpo a cuerpo de 2 manos. El mejor encantamiento stat-stick de 2M para Cazador y muy fuerte en Druida Oso/Gato.',
    effectEn: '+25 permanent Agility on 2H melee weapons. Top 2H stat-stick enchant for Hunters and great on Feral Druid.',
    minItemLvl: null,
    tipRange: [20000, 50000],
    tipEs: '2o – 5o',
    tipEn: '2g – 5g',
    ic: I('enc_agility_2h'),
    reagents: [{ id: 14344, qty: 10 }, { id: 16203, qty: 6 }, { id: 16204, qty: 14 }, { id: 7082, qty: 4 }]
  },
  strength_1h: {
    key: 'strength_1h',
    n: 'Fuerza 1M (+15 Fuerza)',
    en: '1H: Strength (+15 Strength)',
    chatEs: 'Encantar arma: fuerza',
    chatEn: 'Enchant Weapon - Strength',
    slot: 'weapon_1h',
    isForeverNew: false,
    skill: 290,
    sourceEs: 'Hermandad del Torio (Amistoso)',
    sourceEn: 'Thorium Brotherhood (Friendly)',
    effectEs: '+15 Fuerza fija (+30 poder de ataque en Guerrero/Paladín/Chamán y Druida Oso). Alternativa segura y constante sin depender de procs.',
    effectEn: '+15 flat Strength (+30 AP for Warrior/Paladin/Shaman and Bear Druid). Steady stat gain without proc RNG.',
    minItemLvl: null,
    tipRange: [20000, 40000],
    tipEs: '2o – 4o',
    tipEn: '2g – 4g',
    ic: I('enc_strength'),
    reagents: [{ id: 14344, qty: 6 }, { id: 16203, qty: 6 }, { id: 16204, qty: 4 }, { id: 7076, qty: 2 }]
  },
  winters_might: {
    key: 'winters_might',
    n: 'Poderío invernal (+7 Escarcha)',
    en: 'Winter\'s Might (+7 Frost dmg)',
    chatEs: 'Encantar arma: poderío del invierno',
    chatEn: 'Enchant Weapon - Winter\'s Might',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 190,
    sourceEs: 'Evento Festín de Invierno (Fórmula)',
    sourceEn: 'Feast of Winter Veil (Formula)',
    effectEs: '+7 de daño de hechizos de Escarcha (1M y 2M). Opción económica muy limpia para Mago Escarcha y AoE antes del Nv. 60.',
    effectEn: '+7 Frost spell damage (1H & 2H). Clean mid-level budget upgrade for Frost and AoE Mages before raid gear.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_winters_might'),
    reagents: [{ id: 11135, qty: 3 }, { id: 11137, qty: 3 }, { id: 11139, qty: 1 }, { id: 3819, qty: 2 }]
  },
  lesser_intellect_2h: {
    key: 'lesser_intellect_2h',
    n: '2M: Intelecto inferior (+3 Int)',
    en: '2H: Lesser Intellect (+3 Int)',
    chatEs: 'Encantar arma 2M: intelecto inferior',
    chatEn: 'Enchant 2H Weapon - Lesser Intellect',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 100,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: '+3 Intelecto permanente en bastón de 2 manos. Opción baratísima solo para casters y sanadores con bastón en Nv. 18–29.',
    effectEn: '+3 permanent Intellect on a 2H staff. Dirt-cheap starter pick strictly for casters and healers using staves at Lvl 18–29.',
    minItemLvl: null,
    tipRange: [2000, 4000],
    tipEs: '20p – 40p',
    tipEn: '20s – 40s',
    ic: I('enc_lesser_intellect'),
    reagents: [{ id: 10938, qty: 4 }]
  },
  major_intellect_2h: {
    key: 'major_intellect_2h',
    n: '2M: Intelecto (+9 Intelecto)',
    en: '2H: Major Intellect (+9 Int)',
    chatEs: 'Encantar arma 2M: intelecto sublime',
    chatEn: 'Enchant 2H Weapon - Major Intellect',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Profundidades de Roca Negra (Fórmula)',
    sourceEn: 'Blackrock Depths (Formula)',
    effectEs: '+9 Intelecto fijo en bastón. Económico para más maná y crítico de hechizos antes de comprar +30 / +55 Poder con hechizos.',
    effectEn: '+9 flat Intellect on 2H staves. Affordable mana and spell crit upgrade before +30 / +55 Spell Power.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_major_intellect'),
    reagents: [{ id: 16203, qty: 12 }, { id: 14344, qty: 2 }]
  },
  mighty_intellect: {
    key: 'mighty_intellect',
    n: 'Intelecto poderoso (+22 Intelecto)',
    en: 'Mighty Intellect (+22 Int)',
    chatEs: 'Encantar arma: intelecto poderoso',
    chatEn: 'Enchant Weapon - Mighty Intellect',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Hermandad del Torio (Venerado)',
    sourceEn: 'Thorium Brotherhood (Revered)',
    effectEs: '+22 Intelecto fijo en armas 1M o 2M (gran maná y crítico de hechizos). Muy útil en Paladín Sagrado o casters de 1M en peleas largas.',
    effectEn: '+22 flat Intellect on 1H or 2H weapons. Strong option for Holy Paladins or 1H casters on long raid fights.',
    minItemLvl: null,
    tipRange: [30000, 50000],
    tipEs: '3o – 5o',
    tipEn: '3g – 5g',
    ic: I('enc_mighty_intellect'),
    reagents: [{ id: 14344, qty: 15 }, { id: 16203, qty: 12 }, { id: 16204, qty: 20 }]
  },
  mighty_spirit: {
    key: 'mighty_spirit',
    n: 'Espíritu poderoso (+22 Espíritu)',
    en: 'Mighty Spirit (+22 Spirit)',
    chatEs: 'Encantar arma: espíritu poderoso',
    chatEn: 'Enchant Weapon - Mighty Spirit',
    slot: 'weapon_any',
    isForeverNew: true,
    skill: 300,
    sourceEs: 'Núcleo de Magma (Fórmula) · +22 en Forever',
    sourceEn: 'Molten Core (Formula) · +22 in Forever',
    effectEs: 'Subido a +22 de Espíritu en Forever (1M y 2M). Genial para regeneración constante en Sacerdotes, Druidas, Chamanes y Paladín Sagrado antes de +55 / +100 Sanación.',
    effectEn: 'Buffed to +22 Spirit in Forever (1H & 2H). Great regen bridge for Priests, Druids, Shamans and Holy Paladins before +55 / +100 Healing.',
    minItemLvl: null,
    tipRange: [30000, 50000],
    tipEs: '3o – 5o',
    tipEn: '3g – 5g',
    ic: I('enc_mighty_spirit'),
    reagents: [{ id: 14344, qty: 10 }, { id: 16203, qty: 8 }, { id: 16204, qty: 15 }]
  },
  spell_power: {
    key: 'spell_power',
    n: 'Poder con hechizos (+30 daño)',
    en: 'Spell Power (+30 SP)',
    chatEs: 'Encantar arma: poder con hechizos',
    chatEn: 'Enchant Weapon - Spell Power',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Núcleo de Magma (Fórmula rara)',
    sourceEn: 'Molten Core (Rare Formula)',
    effectEs: '+30 Poder con hechizos permanente (funciona en 1M y 2M). El mejor encantamiento para dagas, mazas o espadas de 1 mano de caster en Nv. 60.',
    effectEn: '+30 permanent Spell Power (works on 1H & 2H). BiS enchant for 1H caster daggers, maces and swords at Lvl 60.',
    minItemLvl: null,
    tipRange: [30000, 50000],
    tipEs: '3o – 5o',
    tipEn: '3g – 5g',
    ic: I('enc_spell_power'),
    reagents: [{ id: 14344, qty: 4 }, { id: 16203, qty: 6 }, { id: 13926, qty: 2 }]
  },
  mighty_spell_power_2h: {
    key: 'mighty_spell_power_2h',
    n: '2M: Poder con hechizos (+55 daño)',
    en: '2H: Mighty Spell Power (+55 SP)',
    chatEs: 'Encantar arma 2M: poder con hechizos poderoso',
    chatEn: 'Enchant 2H Weapon - Mighty Spell Power',
    slot: 'weapon_2h',
    isForeverNew: true,
    skill: 300,
    sourceEs: 'Exclusivo Forever · Favor del Mercader',
    sourceEn: 'Forever Exclusive · Merchant\'s Favor',
    effectEs: '+55 Daño y sanación con hechizos SOLO en bastones de 2 manos. Supera por muchísimo al +30 de 1M para Mago, Brujo, Sombras, Elemental y Equilibrio.',
    effectEn: '+55 Spell Damage and Healing strictly on 2H STAVES. Massively beats 1H +30 SP for Mage, Warlock, Shadow, Elemental and Balance.',
    minItemLvl: null,
    tipRange: [50000, 100000],
    tipEs: '5o – 10o',
    tipEn: '5g – 10g',
    ic: I('enc_mighty_sp_2h'),
    reagents: [
      { id: 248819, qty: 2 },
      { id: 16203, qty: 6 },
      { id: 7076, qty: 4 },
      { id: 12808, qty: 4 },
      { id: 20725, qty: 2 },
      { id: 248820, qty: 2 }
    ]
  },
  healing_power: {
    key: 'healing_power',
    n: 'Poder de sanación (+55 san. / +19 daño)',
    en: 'Healing Power (+55 heal / +19 dmg)',
    chatEs: 'Encantar arma: poder de sanación',
    chatEn: 'Enchant Weapon - Healing Power',
    slot: 'weapon_any',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Núcleo de Magma (Fórmula rara)',
    sourceEn: 'Molten Core (Rare Formula)',
    effectEs: '+55 Sanación y +19 Daño con hechizos (funciona en 1M y 2M). El BiS definitivo para sanadores con arma de 1 mano + escudo u orbe.',
    effectEn: '+55 Healing and +19 Spell Damage (works on 1H & 2H). Endgame BiS for healers wielding 1H weapon + shield or off-hand.',
    minItemLvl: null,
    tipRange: [30000, 50000],
    tipEs: '3o – 5o',
    tipEn: '3g – 5g',
    ic: I('enc_healing_power'),
    reagents: [{ id: 14344, qty: 4 }, { id: 16203, qty: 8 }, { id: 12803, qty: 6 }, { id: 7080, qty: 6 }, { id: 12811, qty: 1 }]
  },
  mighty_healing_power_2h: {
    key: 'mighty_healing_power_2h',
    n: '2M: Sanación poderosa (+100 san. / +34 daño)',
    en: '2H: Mighty Healing (+100 heal / +34 dmg)',
    chatEs: 'Encantar arma 2M: poder de sanación poderoso',
    chatEn: 'Enchant 2H Weapon - Mighty Healing Power',
    slot: 'weapon_2h',
    isForeverNew: true,
    skill: 300,
    sourceEs: 'Exclusivo Forever · Favor del Mercader',
    sourceEn: 'Forever Exclusive · Merchant\'s Favor',
    effectEs: '+100 Sanación y +34 Daño con hechizos SOLO en bastones de 2 manos (como Bendición o Bastón de dominancia). El techo máximo de curación en WoW Forever.',
    effectEn: '+100 Healing and +34 Spell Damage strictly on 2H STAVES (like Benediction or Staff of Dominance). Absolute healing ceiling in WoW Forever.',
    minItemLvl: null,
    tipRange: [50000, 100000],
    tipEs: '5o – 10o',
    tipEn: '5g – 10g',
    ic: I('enc_mighty_heal_2h'),
    reagents: [
      { id: 248819, qty: 4 },
      { id: 16203, qty: 6 },
      { id: 249726, qty: 4 },
      { id: 249274, qty: 4 },
      { id: 20725, qty: 4 },
      { id: 248820, qty: 4 }
    ]
  },

  // === Contrapeso (Herrería) ===
  iron_counterweight: {
    key: 'iron_counterweight',
    n: 'Contrapeso de hierro (+3 % vel.)',
    en: 'Iron Counterweight (+3% haste)',
    chatEs: 'Contrapeso de hierro',
    chatEn: 'Iron Counterweight',
    slot: 'weapon_2h',
    isForeverNew: false,
    skill: 165,
    sourceEs: 'Herrería · Se aplica directo desde tu bolsa',
    sourceEn: 'Blacksmithing · Self-applied from your bag',
    effectEs: '+3 % velocidad de ataque SOLO en armas de 2 manos (funciona en forma de Gato/Oso de Druida Feral y sobre Manual Crowd Pummeler). Cómpralo hecho en Subasta.',
    effectEn: '+3% attack speed strictly on 2H weapons (works in Feral Cat/Bear forms and on Manual Crowd Pummeler). Buy directly on AH and apply it yourself.',
    minItemLvl: 20,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te lo pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('bs_iron_counterweight'),
    reagents: [{ id: 6043, qty: 1 }]
  },

  // === Miras (Ingeniería — EXCLUSIVAS de Arco / Rifle / Ballesta) ===
  scope_crude: {
    key: 'scope_crude',
    n: 'Mira rudimentaria (+1 daño a distancia)',
    en: 'Crude Scope (+1 ranged dmg)',
    chatEs: 'Mira rudimentaria',
    chatEn: 'Crude Scope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 60,
    sourceEs: 'Ingeniería · Se aplica directo (arma Nv. 5+)',
    sourceEn: 'Engineering · Self-applied (weapon Lvl 5+)',
    effectEs: '+1 de daño fijo en cada disparo de arco, rifle o ballesta. Opción baratísima desde tus primeros niveles.',
    effectEn: '+1 flat damage on every bow, gun or crossbow shot. Dirt-cheap upgrade for your earliest ranged weapons.',
    minItemLvl: 5,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_crude'),
    reagents: [{ id: 4405, qty: 1 }]
  },
  scope_standard: {
    key: 'scope_standard',
    n: 'Mira estándar (+2 daño a distancia)',
    en: 'Standard Scope (+2 ranged dmg)',
    chatEs: 'Mira estándar',
    chatEn: 'Standard Scope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 110,
    sourceEs: 'Ingeniería · Se aplica directo (arma Nv. 10+)',
    sourceEn: 'Engineering · Self-applied (weapon Lvl 10+)',
    effectEs: '+2 de daño fijo en cada disparo de arco, rifle o ballesta. El mejor equilibrio de costo entre Nv. 10 y 25.',
    effectEn: '+2 flat ranged damage on every shot. Best early value from Lvl 10 to 25.',
    minItemLvl: 10,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_standard'),
    reagents: [{ id: 4406, qty: 1 }]
  },
  scope_accurate: {
    key: 'scope_accurate',
    n: 'Mira precisa (+3 daño a distancia)',
    en: 'Accurate Scope (+3 ranged dmg)',
    chatEs: 'Mira precisa',
    chatEn: 'Accurate Scope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 180,
    sourceEs: 'Ingeniería · Se aplica directo (arma Nv. 20+)',
    sourceEn: 'Engineering · Self-applied (weapon Lvl 20+)',
    effectEs: '+3 de daño fijo en cada disparo de arco, rifle o ballesta. Cómprala hecha en Subasta y úsala sobre tu arma.',
    effectEn: '+3 flat damage on every bow, gun or crossbow shot. Buy directly on AH and apply it yourself.',
    minItemLvl: 20,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_accurate'),
    reagents: [{ id: 4407, qty: 1 }]
  },
  scope_deadly: {
    key: 'scope_deadly',
    n: 'Mira mortal (+5 daño a distancia)',
    en: 'Deadly Scope (+5 ranged dmg)',
    chatEs: 'Mira mortal',
    chatEn: 'Deadly Scope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 210,
    sourceEs: 'Ingeniería · Arma Nv. 30+',
    sourceEn: 'Engineering · Weapon Lvl 30+',
    effectEs: '+5 de daño fijo en cada disparo. Relación calidad-precio brutal para arcos y rifles del 30 al 44.',
    effectEn: '+5 flat ranged damage. Amazing value on Lvl 30–44 blue bows and guns.',
    minItemLvl: 30,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_deadly'),
    reagents: [{ id: 10546, qty: 1 }]
  },
  scope_sniper: {
    key: 'scope_sniper',
    n: 'Mira de francotirador (+7 daño)',
    en: 'Sniper Scope (+7 ranged dmg)',
    chatEs: 'Mira de francotirador',
    chatEn: 'Sniper Scope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 240,
    sourceEs: 'Ingeniería · Arma Nv. 40+',
    sourceEn: 'Engineering · Weapon Lvl 40+',
    effectEs: '+7 de daño por disparo. Estándar de Cazador del 40 al 60 si aún no compras Biznicks.',
    effectEn: '+7 ranged damage per shot. Standard Hunter scope from Lvl 40 to 60 before Biznicks.',
    minItemLvl: 40,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_sniper'),
    reagents: [{ id: 10548, qty: 1 }]
  },
  scope_biznicks: {
    key: 'scope_biznicks',
    n: 'Accurascope de Biznicks (+3 % golpe)',
    en: 'Biznicks 247x128 (+3% Hit)',
    chatEs: 'Accurascope de Biznicks 247x128',
    chatEn: 'Biznicks 247x128 Accurascope',
    slot: 'ranged_scope',
    isForeverNew: false,
    skill: 300,
    sourceEs: 'Núcleo de Magma · Arma Nv. 50+',
    sourceEn: 'Molten Core · Weapon Lvl 50+',
    effectEs: '+3 % de golpe a distancia. La mira definitiva de Cazador en bandas Nv. 60.',
    effectEn: '+3% ranged Hit chance. Undisputed endgame raiding scope for Hunters.',
    minItemLvl: 50,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('scope_biznicks'),
    reagents: [{ id: 18283, qty: 1 }]
  },

  // === Ranuras clave extra ===
  boots_minor_speed: {
    key: 'boots_minor_speed',
    n: 'Botas: Velocidad menor (+8 %)',
    en: 'Boots: Minor Speed (+8%)',
    chatEs: 'Encantar botas: velocidad menor',
    chatEn: 'Enchant Boots - Minor Speed',
    slot: 'boots',
    isForeverNew: false,
    skill: 225,
    sourceEs: 'Instructor de Encantamiento',
    sourceEn: 'Enchanting Trainer',
    effectEs: 'Aumenta un 8 % tu velocidad de movimiento a pie (NO te lo quites hasta Nv. 60). El mejor encantamiento de leveo para todas las clases.',
    effectEn: '+8% run speed permanently. Universally the #1 best leveling enchant for every class.',
    minItemLvl: null,
    tipRange: [3000, 5000],
    tipEs: '30p – 50p',
    tipEn: '30s – 50s',
    ic: I('enc_boots_speed'),
    reagents: [{ id: 11177, qty: 1 }, { id: 7909, qty: 1 }, { id: 11174, qty: 1 }]
  },
  shield_spike_mithril: {
    key: 'shield_spike_mithril',
    n: 'Punta de escudo de mitril',
    en: 'Mithril Shield Spike',
    chatEs: 'Punta de escudo de mitril',
    chatEn: 'Mithril Shield Spike',
    slot: 'shield',
    isForeverNew: false,
    skill: 215,
    sourceEs: 'Herrería · Escudo Nv. 30+',
    sourceEn: 'Blacksmithing · Shield Lvl 30+',
    effectEs: 'Devuelve 16–20 de daño al bloquear. Oro puro para amenaza y velocidad de limpieza en tanques con escudo.',
    effectEn: 'Deals 16–20 damage on block. Huge threat and dungeon clear boost for shield tanks.',
    minItemLvl: 30,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('bs_mithril_shield_spike'),
    reagents: [{ id: 7967, qty: 1 }]
  },
  shield_spike_thorium: {
    key: 'shield_spike_thorium',
    n: 'Punta de escudo de torio',
    en: 'Thorium Shield Spike',
    chatEs: 'Punta de escudo de torio',
    chatEn: 'Thorium Shield Spike',
    slot: 'shield',
    isForeverNew: false,
    skill: 275,
    sourceEs: 'Herrería · Escudo Nv. 50+',
    sourceEn: 'Blacksmithing · Shield Lvl 50+',
    effectEs: 'Devuelve 20–30 de daño al bloquear. Ideal en mazmorras y farmeo de Paladín/Guerrero Tanque.',
    effectEn: 'Deals 20–30 damage on block. Great for AoE pulling and threat in Lvl 50–60 dungeons.',
    minItemLvl: 50,
    tipRange: [0, 0],
    tipEs: 'Sin propina (te la pones tú)',
    tipEn: 'No tip (self-applied)',
    ic: I('bs_thorium_shield_spike'),
    reagents: [{ id: 12645, qty: 1 }]
  },
  shield_greater_stamina: {
    key: 'shield_greater_stamina',
    n: 'Escudo: Aguante superior (+9)',
    en: 'Shield: Greater Stamina (+9)',
    chatEs: 'Encantar escudo: aguante superior',
    chatEn: 'Enchant Shield - Greater Stamina',
    slot: 'shield',
    isForeverNew: false,
    skill: 265,
    sourceEs: 'Fórmula de vendedor · Actualizado a +9',
    sourceEn: 'Vendor Formula · Buffed to +9',
    effectEs: '+9 Aguante (135 de salud extra en Forever). Muy barato y sólido para jefes y mazmorras.',
    effectEn: '+9 Stamina (135 HP in Forever). Super affordable and reliable for bosses and dungeons.',
    minItemLvl: null,
    tipRange: [5000, 10000],
    tipEs: '50p – 1o',
    tipEn: '50s – 1g',
    ic: I('enc_shield_stamina'),
    reagents: [{ id: 11176, qty: 6 }]
  },
  neck_str: {
    key: 'neck_str',
    n: 'Collar: Fuerza (+5)',
    en: 'Necklace: Strength (+5)',
    chatEs: 'Encantar collar: fuerza',
    chatEn: 'Enchant Necklace - Strength',
    slot: 'necklace',
    isForeverNew: true,
    skill: 210,
    sourceEs: 'Exclusivo Forever · Favor del Mercader',
    sourceEn: 'Forever Exclusive · Merchant\'s Favor',
    effectEs: 'Nueva ranura encantable de WoW Forever. +5 Fuerza (+10 poder de ataque para Guerrero/Paladín/Chamán/Oso).',
    effectEn: 'New enchantable slot in WoW Forever. +5 Strength (+10 AP for Warrior/Paladin/Shaman/Bear).',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_neck_str'),
    reagents: [{ id: 11175, qty: 4 }, { id: 11178, qty: 4 }, { id: 11176, qty: 10 }, { id: 249410, qty: 2 }, { id: 249425, qty: 2 }]
  },
  neck_agi: {
    key: 'neck_agi',
    n: 'Collar: Agilidad (+5)',
    en: 'Necklace: Agility (+5)',
    chatEs: 'Encantar collar: agilidad',
    chatEn: 'Enchant Necklace - Agility',
    slot: 'necklace',
    isForeverNew: true,
    skill: 210,
    sourceEs: 'Exclusivo Forever · Favor del Mercader',
    sourceEn: 'Forever Exclusive · Merchant\'s Favor',
    effectEs: 'Nueva ranura encantable de WoW Forever. +5 Agilidad extra para Pícaro, Cazador y Druida Gato.',
    effectEn: 'New enchantable slot in WoW Forever. +5 extra Agility for Rogue, Hunter and Cat Druid.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_neck_agi'),
    reagents: [{ id: 11175, qty: 2 }, { id: 11178, qty: 2 }, { id: 11176, qty: 6 }, { id: 249410, qty: 4 }, { id: 249430, qty: 2 }]
  },
  neck_def: {
    key: 'neck_def',
    n: 'Collar: Desvío (+5 Defensa)',
    en: 'Necklace: Deflection (+5 Def)',
    chatEs: 'Encantar collar: desvío',
    chatEn: 'Enchant Necklace - Deflection',
    slot: 'necklace',
    isForeverNew: true,
    skill: 210,
    sourceEs: 'Exclusivo Forever · Hotfix 9/18 dic (+5 Def)',
    sourceEn: 'Forever Exclusive · Dec 9/18 hotfix (+5 Def)',
    effectEs: 'Corregido a +5 habilidad de Defensa en los hotfixes de diciembre (antes daba +2 por error). Clave para tanques de mazmorra y banda.',
    effectEn: 'Fixed to +5 Defense skill in December hotfixes (previously gave +2 by bug). Top value for tanking dungeons and raids.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_neck_def'),
    reagents: [{ id: 11175, qty: 8 }, { id: 11178, qty: 2 }, { id: 11176, qty: 2 }, { id: 249409, qty: 4 }, { id: 249430, qty: 4 }]
  },
  neck_sp: {
    key: 'neck_sp',
    n: 'Collar: Poder con hechizos (+6)',
    en: 'Necklace: Spell Power (+6)',
    chatEs: 'Encantar collar: poder con hechizos',
    chatEn: 'Enchant Necklace - Spell Power',
    slot: 'necklace',
    isForeverNew: true,
    skill: 210,
    sourceEs: 'Exclusivo Forever · Favor del Mercader',
    sourceEn: 'Forever Exclusive · Merchant\'s Favor',
    effectEs: 'Nueva ranura encantable de WoW Forever. +6 Daño y sanación con hechizos en cualquier collar azul.',
    effectEn: 'New enchantable slot in WoW Forever. +6 Spell Damage and Healing on any blue neck.',
    minItemLvl: null,
    tipRange: [10000, 20000],
    tipEs: '1o – 2o',
    tipEn: '1g – 2g',
    ic: I('enc_neck_sp'),
    reagents: [{ id: 11175, qty: 5 }, { id: 11178, qty: 2 }, { id: 11176, qty: 8 }, { id: 249409, qty: 2 }, { id: 249430, qty: 2 }]
  },
  offhand_wisdom: {
    key: 'offhand_wisdom',
    n: 'Mano izq.: Sabiduría (+6 Int / +5 Esp)',
    en: 'Off-Hand: Wisdom (+6 Int / +5 Spi)',
    chatEs: 'Encantar mano izquierda: sabiduría',
    chatEn: 'Enchant Off-Hand - Wisdom',
    slot: 'offhand',
    isForeverNew: true,
    skill: 300,
    sourceEs: 'Exclusivo Forever · Ranura nueva Off-hand',
    sourceEn: 'Forever Exclusive · New Off-hand slot',
    effectEs: 'Por primera vez puedes encantar tomos, orbes y objetos de mano izquierda (+6 Intelecto y +5 Espíritu).',
    effectEn: 'For the first time, non-shield held-in-off-hand items can be enchanted (+6 Intellect & +5 Spirit).',
    minItemLvl: null,
    tipRange: [20000, 40000],
    tipEs: '2o – 4o',
    tipEn: '2g – 4g',
    ic: I('enc_offhand_wis'),
    reagents: [{ id: 14344, qty: 6 }, { id: 16204, qty: 18 }, { id: 7082, qty: 1 }, { id: 7080, qty: 1 }]
  },
  offhand_spirit: {
    key: 'offhand_spirit',
    n: 'Mano izq.: Espíritu excelente (+12)',
    en: 'Off-Hand: Excellent Spirit (+12)',
    chatEs: 'Encantar mano izquierda: espíritu excelente',
    chatEn: 'Enchant Off-Hand - Excellent Spirit',
    slot: 'offhand',
    isForeverNew: true,
    skill: 300,
    sourceEs: 'Exclusivo Forever · Ranura nueva Off-hand',
    sourceEn: 'Forever Exclusive · New Off-hand slot',
    effectEs: '+12 Espíritu en tu orbe o tomo de mano izquierda. Muy útil para Sacerdotes y Druidas en peleas largas.',
    effectEn: '+12 Spirit on your orb or tome. Huge regen gain for Priests and Druids on long boss fights.',
    minItemLvl: null,
    tipRange: [20000, 40000],
    tipEs: '2o – 4o',
    tipEn: '2g – 4g',
    ic: I('enc_offhand_spi'),
    reagents: [{ id: 20725, qty: 2 }, { id: 16204, qty: 18 }, { id: 7080, qty: 2 }]
  },
  bracer_agility_forever: {
    key: 'bracer_agility_forever',
    n: 'Brazales: Agilidad (+5)',
    en: 'Bracer: Agility (+5)',
    chatEs: 'Encantar brazales: agilidad',
    chatEn: 'Enchant Bracer - Agility',
    slot: 'bracer',
    isForeverNew: true,
    skill: 190,
    sourceEs: 'No se liga desde hotfix 17 dic · Baratísimo',
    sourceEn: 'Unbound since Dec 17 hotfix · Super cheap',
    effectEs: '+5 Agilidad por 1 solo Polvo de visión. Desde el 17 dic la fórmula ya no se liga al recogerla: ganga total.',
    effectEn: '+5 Agility for a single Vision Dust. Formula is no longer BoP since Dec 17: absurd value.',
    minItemLvl: null,
    tipRange: [2500, 5000],
    tipEs: '25p – 50p',
    tipEn: '25s – 50s',
    ic: I('enc_bracer_str'),
    reagents: [{ id: 11137, qty: 1 }]
  }
};

// === Razones y matriz racial oficial de WoW Forever (10 razas verificadas contra guides.js) ===
export const FOREVER_RACES = {
  Humano: {
    id: 'Humano', n: 'Humano', en: 'Human', faction: 'Alianza', ahFac: 'A', sky: 'none',
    classes: ['Guerrero', 'Paladín', 'Cazador', 'Pícaro', 'Sacerdote', 'Mago', 'Brujo'],
    prefKinds: ['sword_1h', 'sword_2h', 'mace_1h', 'mace_2h'],
    bonusEs: 'Humano: pericia racial en Espadas y Mazas (+golpe y menos paradas)',
    bonusEn: 'Human: Sword & Mace specialization (+hit, fewer parries)'
  },
  Enano: {
    id: 'Enano', n: 'Enano', en: 'Dwarf', faction: 'Alianza', ahFac: 'A', sky: 'none',
    classes: ['Guerrero', 'Paladín', 'Cazador', 'Pícaro', 'Sacerdote', 'Chamán'],
    prefKinds: ['gun', 'mace_1h', 'mace_2h'],
    bonusEs: 'Enano: especialización en Armas de fuego (+crítico con rifles) y Forma de piedra',
    bonusEn: 'Dwarf: Gun specialization (+ranged crit with guns) & Stoneform'
  },
  Gnomo: {
    id: 'Gnomo', n: 'Gnomo', en: 'Gnome', faction: 'Alianza', ahFac: 'A', sky: 'none',
    classes: ['Guerrero', 'Pícaro', 'Sacerdote', 'Mago', 'Brujo'],
    prefKinds: ['dagger', 'sword_1h', 'staff'],
    bonusEs: 'Gnomo: +5 % Intelecto (Mente expansiva) y Artista del escape',
    bonusEn: 'Gnome: +5% Intellect (Expansive Mind) & Escape Artist'
  },
  'Elfo de la Noche': {
    id: 'Elfo de la Noche', n: 'Elfo de la Noche', en: 'Night Elf', faction: 'Alianza', ahFac: 'A', sky: 'none',
    classes: ['Guerrero', 'Cazador', 'Pícaro', 'Sacerdote', 'Druida'],
    prefKinds: ['bow', 'dagger', 'staff'],
    bonusEs: 'Elfo de la Noche: +1 % Esquivar base y Fusión de las sombras',
    bonusEn: 'Night Elf: +1% base Dodge & Shadowmeld'
  },
  'Cielonato Orden Eminente': {
    id: 'Cielonato Orden Eminente', n: 'Cielonato Alianza', en: 'Skyborne (Alliance)', faction: 'Alianza', ahFac: 'A', sky: 'A',
    classes: ['Guerrero', 'Cazador', 'Pícaro', 'Druida', 'Mago'],
    prefKinds: [],
    bonusEs: 'Cielonato Alianza: +2 % celeridad física y de hechizos + Leer línea Ley',
    bonusEn: 'Skyborne Alliance: +2% melee/ranged/spell haste + Read Ley Line'
  },
  Orco: {
    id: 'Orco', n: 'Orco', en: 'Orc', faction: 'Horda', ahFac: 'H', sky: 'none',
    classes: ['Guerrero', 'Cazador', 'Pícaro', 'Chamán', 'Mago', 'Brujo'],
    prefKinds: ['axe_1h', 'axe_2h'],
    bonusEs: 'Orco: especialización en Hachas 1M/2M y Furia sangrienta',
    bonusEn: 'Orc: 1H/2H Axe specialization & Blood Fury'
  },
  'No-Muerto': {
    id: 'No-Muerto', n: 'No-Muerto', en: 'Undead', faction: 'Horda', ahFac: 'H', sky: 'none',
    classes: ['Guerrero', 'Paladín', 'Pícaro', 'Sacerdote', 'Mago', 'Brujo'],
    prefKinds: ['sword_1h', 'sword_2h', 'dagger', 'staff'],
    bonusEs: 'No-Muerto: Voluntad de los Renegados y Toque de la tumba',
    bonusEn: 'Undead: Will of the Forsaken & Touch of the Grave'
  },
  Tauren: {
    id: 'Tauren', n: 'Tauren', en: 'Tauren', faction: 'Horda', ahFac: 'H', sky: 'none',
    classes: ['Guerrero', 'Cazador', 'Chamán', 'Druida'],
    prefKinds: ['mace_2h', 'axe_2h', 'staff'],
    bonusEs: 'Tauren: +5 % Salud máxima y Pisotón de guerra',
    bonusEn: 'Tauren: +5% max Health & War Stomp'
  },
  Trol: {
    id: 'Trol', n: 'Trol', en: 'Troll', faction: 'Horda', ahFac: 'H', sky: 'none',
    classes: ['Guerrero', 'Cazador', 'Pícaro', 'Sacerdote', 'Chamán', 'Mago', 'Brujo'],
    prefKinds: ['bow', 'dagger', 'staff'],
    bonusEs: 'Trol: especialización en Arcos y Rabiar (+celeridad)',
    bonusEn: 'Troll: Bow specialization & Berserking (+haste)'
  },
  'Cielonato Formavientos': {
    id: 'Cielonato Formavientos', n: 'Cielonato Horda', en: 'Skyborne (Horde)', faction: 'Horda', ahFac: 'H', sky: 'H',
    classes: ['Guerrero', 'Cazador', 'Pícaro', 'Chamán', 'Druida'],
    prefKinds: [],
    bonusEs: 'Cielonato Horda: +2 % celeridad universal y Visión Cielonata',
    bonusEn: 'Skyborne Horde: +2% universal haste & Skysight'
  }
};

// Armas hito verificadas en Wowhead Forever / Forever AH (SOLO Azules RARE o Moradas EPIC — CERO verdes)
const parseMinLvl = lvl => {
  const m = String(lvl || '').match(/\d+/);
  return m ? Number(m[0]) : 60;
};

const W = (id, n, en, lvl, fac, ic, howEs, howEn, kind, epic = false, opts = {}) => {
  const minLvl = opts.minLvl != null ? Number(opts.minLvl) : parseMinLvl(lvl);
  const isRaid = opts.isRaid != null
    ? Boolean(opts.isRaid)
    : /n[uú]cleo de magma|molten core|onyxia|hyjal|barrow|cadena [eé]pica/i.test(`${howEs} ${howEn}`);
  return { id, n, en, lvl, minLvl, fac, ic: I(ic), howEs, howEn, kind, epic, isRaid, ...opts };
};

// === Cazador: Ranged ONLY vs 2H Back Stat-Stick ONLY vs 1H DW Back Stat-Stick ONLY ===
const HUNTER_RANGED_W = {
  b18: [
    W(6469, 'Golpe venenoso', 'Venomstrike', '19', 'Ambas', 'wp_venomstrike', 'Cuevas de los Lamentos (arco azul clásico Nv. 19)', 'Wailing Caverns (classic Lvl 19 blue bow)', 'bow'),
    W(13136, 'Cerbatana del pequeño Timmy', 'Lil Timmy\'s Peashooter', '16', 'Ambas', 'wp_lil_timmys_peashooter', 'Subasta · rifle azul barato Nv. 16 (ideal Enano)', 'AH BoE blue · early Lvl 16 gun (great for Dwarf)', 'gun', false, { boe: true }),
    W(3021, 'Arco de especialista', 'Ranger Bow', '20', 'Ambas', 'wp_ranger_bow', 'Subasta · arco azul barato Nv. 20 (ideal Trol / Elfo)', 'AH BoE blue · cheap Lvl 20 bow (great for Troll / NElf)', 'bow', false, { boe: true }),
    W(2098, 'Escopeta de doble cañón', 'Double-barreled Shotgun', '22', 'Ambas', 'wp_double_shotgun', 'Subasta · escopeta azul Nv. 22 (ideal Enano)', 'AH BoE blue · Lvl 22 gun (great for Dwarf)', 'gun', false, { boe: true }),
    W(9487, 'Superrifle de alta tecnología', 'Hi-tech Supergun', '24', 'Ambas', 'wp_hitech_supergun', 'Subasta · rifle azul Nv. 24 (gran salto antes del 30)', 'AH BoE blue · strong Lvl 24 gun upgrade', 'gun', false, { boe: true }),
    W(13019, 'Arco corto Garra de arpía', 'Harpyclaw Short Bow', '27', 'Ambas', 'wp_harpyclaw_bow', 'Subasta · arco azul Nv. 27 barato y muy popular', 'AH BoE blue · affordable Lvl 27 bow', 'bow', false, { boe: true })
  ],
  b30: [
    W(13020, 'Arco surcacielos', 'Skystriker Bow', '34', 'Ambas', 'wp_skystriker_bow', 'Subasta · arco azul Nv. 34 muy rentable antes del 40', 'AH BoE blue · high-value Lvl 34 bow', 'bow', false, { boe: true }),
    W(2825, 'Arco de flechas abrasadoras', 'Bow of Searing Arrows', '37', 'Ambas', 'wp_bow_searing_arrows', 'Subasta · arco épico BoE Nv. 37 (dura hasta el 51)', 'AH BoE epic · Lvl 37 bow (lasts until 51)', 'bow', true, { boe: true }),
    W(13138, 'El silenciador', 'The Silencer', '37', 'Ambas', 'wp_the_silencer', 'Subasta · rifle azul Nv. 37 (excelente opción Enano)', 'AH BoE blue · Lvl 37 gun (great for Dwarf)', 'gun', false, { boe: true }),
    W(277254, 'Arco de buscaverdades', 'Truthseeker\'s Bow', '40', 'Ambas', 'wp_truthseekers_bow', 'Misión destacada de WoW Forever (ilvl 45)', 'Signature WoW Forever quest bow (ilvl 45)', 'bow'),
    W(2100, 'Trabuco calibrado con precisión', 'Precisely Calibrated Boomstick', '43', 'Ambas', 'wp_boomstick', 'Subasta · rifle épico BoE Nv. 43 (te lleva al 51+)', 'AH BoE epic · Lvl 43 gun (carries past 51)', 'gun', true, { boe: true })
  ],
  b45: [
    W(19107, 'Buscasangre', 'Bloodseeker', '51', 'Ambas', 'wp_bloodseeker', 'Misión Valle de Alterac (gratis · casi Pre-BiS)', 'Alterac Valley quest (free · near Pre-BiS)', 'crossbow'),
    W(12651, 'Cuervo Negro', 'Blackcrow', '54', 'Ambas', 'wp_blackcrow', 'Cumbre de Roca Negra Inf. (ballesta clásica Pre-BiS)', 'LBRS Shadow Hunter (classic Pre-BiS crossbow)', 'crossbow'),
    W(2099, 'Cañón de mano enano', 'Dwarven Hand Cannon', '53', 'Ambas', 'wp_dwarven_hand_cannon', 'Subasta · rifle épico BoE Pre-BiS Nv. 53', 'AH BoE epic · Pre-BiS Lvl 53 gun', 'gun', true, { boe: true })
  ],
  b60: [
    W(12651, 'Cuervo Negro', 'Blackcrow', '54', 'Ambas', 'wp_blackcrow', 'Cumbre de Roca Negra Inf. (Pre-BiS accesible)', 'LBRS (accessible Pre-BiS crossbow)', 'crossbow'),
    W(279273, 'Rifle de francotirador hiperdeluxe Mk XVII', 'Hyper Deluxe Sniper Rifle Mk XVII', '60', 'Ambas', 'wp_hyper_sniper_mk17', 'Subasta · rifle épico BoE Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS gun (ilvl 65)', 'gun', true, { boe: true }),
    W(18713, 'Rhok\'delar, arco largo', 'Rhok\'delar, Longbow', '60', 'Ambas', 'wp_rhok_delar', 'Cadena épica Cazador (Núcleo de Magma)', 'Hunter epic quest (Molten Core)', 'bow', true, { isRaid: true }),
    W(17069, 'Marca de artillero', 'Striker\'s Mark', '60', 'Ambas', 'wp_strikers_mark', 'Núcleo de Magma (Magmadar · alternativa top)', 'Molten Core (Magmadar · top alt bow)', 'bow', true, { isRaid: true }),
    W(2099, 'Cañón de mano enano', 'Dwarven Hand Cannon', '53', 'Ambas', 'wp_dwarven_hand_cannon', 'Subasta · rifle épico BoE Pre-BiS Nv. 53', 'AH BoE epic · Pre-BiS Lvl 53 gun', 'gun', true, { boe: true })
  ]
};

const HUNTER_STAT2H_W = {
  b18: [
    W(6505, 'Bastón de la Media Luna', 'Crescent Staff', '18', 'Horda', 'wp_crescent_staff', 'Misión Cuevas de los Lamentos (stat-stick Horda Nv. 18)', 'Wailing Caverns quest (Horde Lvl 18 stat-stick)', 'staff'),
    W(2042, 'Bastón de Páramos de Poniente', 'Staff of Westfall', '18', 'Alianza', 'wp_staff_of_westfall', 'Misión Minas de la Muerte (stat-stick Alianza Nv. 18)', 'Deadmines quest (Alliance Lvl 18 stat-stick)', 'staff'),
    W(890, 'Bastón de cantor retorcido', 'Twisted Chanter\'s Staff', '19', 'Ambas', 'wp_twisted_chanters_staff', 'Subasta · bastón azul BoE barato Nv. 19 (stat-stick)', 'AH BoE blue · cheap Lvl 19 staff stat-stick', 'staff', false, { boe: true }),
    W(13057, 'Pica sangrienta', 'Bloodpike', '23', 'Ambas', 'wp_bloodpike', 'Subasta · lanza azul BoE barata Nv. 23', 'AH BoE blue · affordable Lvl 23 polearm', 'polearm', false, { boe: true })
  ],
  b30: [
    W(6505, 'Bastón de la Media Luna', 'Crescent Staff', '18', 'Horda', 'wp_crescent_staff', 'Misión Cuevas de los Lamentos (Horda · dura hasta 40+)', 'Wailing Caverns quest (Horde · lasts past 40)', 'staff'),
    W(2042, 'Bastón de Páramos de Poniente', 'Staff of Westfall', '18', 'Alianza', 'wp_staff_of_westfall', 'Misión Minas de la Muerte (Alianza · dura hasta 40+)', 'Deadmines quest (Alliance · lasts past 40)', 'staff'),
    W(13054, 'Segadora siniestra', 'Grim Reaper', '35', 'Ambas', 'wp_grim_reaper', 'Subasta · lanza azul BoE Nv. 35 para +15 Agilidad', 'AH BoE blue · Lvl 35 polearm for +15 Agility', 'polearm', false, { boe: true }),
    W(13055, 'Mascahuesos', 'Bonechewer', '43', 'Ambas', 'wp_bonechewer', 'Subasta · lanza azul BoE Nv. 43 para +15/+25 Agi', 'AH BoE blue · Lvl 43 polearm for +15/+25 Agi', 'polearm', false, { boe: true })
  ],
  b45: [
    W(18725, 'Pacificadora', 'Peacemaker', '54', 'Ambas', 'wp_peacemaker', 'Stratholme (lanza clásica de Agilidad y Poder de ataque)', 'Stratholme (classic Agility/AP polearm)', 'polearm'),
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (Pre-BiS 2M para Cazador)', 'Dire Maul North (Pre-BiS 2H stat-stick)', 'sword_2h'),
    W(13055, 'Mascahuesos', 'Bonechewer', '43', 'Ambas', 'wp_bonechewer', 'Subasta · lanza azul BoE económica', 'AH BoE blue · budget polearm for +15/+25 Agi', 'polearm', false, { boe: true })
  ],
  b60: [
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (Pre-BiS 2M accesible)', 'Dire Maul North (accessible Pre-BiS 2H)', 'sword_2h'),
    W(13060, 'El Aguijoneador', 'The Needler', '55', 'Ambas', 'wp_the_needler', 'Subasta · lanza azul BoE Pre-BiS barata Nv. 55', 'AH BoE blue · affordable Pre-BiS Lvl 55 polearm', 'polearm', false, { boe: true }),
    W(18715, 'Lok\'delar, bastón de los Guardianes', 'Lok\'delar, Stave of the Ancient Keepers', '60', 'Ambas', 'wp_lok_delar', 'Cadena épica Cazador (pareja de Rhok\'delar)', 'Hunter epic quest (pairs with Rhok\'delar)', 'staff', true, { isRaid: true })
  ]
};

const HUNTER_STATDW_W = {
  b18: [
    W(5196, 'Atracador de acometida', 'Smite\'s Reaver', '18', 'Ambas', 'wp_smites_reaver', 'Minas de la Muerte (hacha 1M azul inicial)', 'Deadmines (starter blue 1H axe)', 'axe_1h'),
    W(6504, 'Espada de ala', 'Wingblade', '18', 'Horda', 'wp_wingblade', 'Misión Cuevas de los Lamentos (espada 1M Horda)', 'Wailing Caverns quest (Horde 1H sword)', 'sword_1h'),
    W(1482, 'Colmillo sombrío', 'Shadowfang', '19', 'Ambas', 'wp_shadowfang', 'Subasta · espada azul BoE Nv. 19 (stat-stick)', 'AH BoE blue · Lvl 19 1H sword stat-stick', 'sword_1h', false, { boe: true }),
    W(7786, 'Partecráneos', 'Headsplitter', '25', 'Ambas', 'wp_headsplitter', 'Subasta · hacha 1M azul BoE Nv. 25', 'AH BoE blue · Lvl 25 1H axe stat-stick', 'axe_1h', false, { boe: true })
  ],
  b30: [
    W(10823, 'Espada del Vencedor', 'Vanquisher\'s Sword', '37', 'Ambas', 'wp_vanquishers_sword', 'Misión Zahúrda Rajacieno (gran stat-stick 1M gratis)', 'Razorfen Downs quest (free 1H stat-stick)', 'sword_1h'),
    W(9684, 'Potencia del hipogrifo', 'Force of the Hippogryph', '42', 'Ambas', 'wp_hippogryph_axe', 'Misión Feralas (hacha 1M de Agilidad temprana)', 'Feralas quest (early Agility 1H axe)', 'axe_1h'),
    W(2815, 'Destripador de hoja curva', 'Curve-bladed Ripper', '40', 'Ambas', 'wp_curve_bladed_ripper', 'Subasta · hacha 1M BoE económica para la espalda', 'AH BoE blue · budget 1H axe stat-stick', 'axe_1h', false, { boe: true })
  ],
  b45: [
    W(9684, 'Potencia del hipogrifo', 'Force of the Hippogryph', '42', 'Ambas', 'wp_hippogryph_axe', 'Misión Feralas (buena pareja con hacha de Agilidad)', 'Feralas quest (great early Agility 1H axe)', 'axe_1h'),
    W(18737, 'Hachuela cortahuesos', 'Bone Slicing Hatchet', '57', 'Ambas', 'wp_bone_slicing_hatchet', 'Stratholme (ideal llevar 2 con +15 Agilidad cada una)', 'Stratholme (equip two with +15 Agility each)', 'axe_1h'),
    W(13036, 'Hoja de asesinato', 'Assassination Blade', '52', 'Ambas', 'wp_assassination_blade', 'Subasta · espada 1M BoE (+1 % crítico para disparos)', 'AH BoE blue · 1H sword (+1% crit works on ranged)', 'sword_1h', false, { boe: true })
  ],
  b60: [
    W(18737, 'Hachuela cortahuesos (×2)', 'Bone Slicing Hatchet (×2)', '57', 'Ambas', 'wp_bone_slicing_hatchet', 'Stratholme (dos hachas = +30 Agilidad por encantamiento)', 'Stratholme (two hatchets = +30 Agility from enchants)', 'axe_1h'),
    W(12940, 'Carga sagrada de Dal\'Rend', 'Dal\'Rend\'s Sacred Charge', '58', 'Ambas', 'wp_dalrend_sacred', 'Cumbre de Roca Negra Sup. (set con Guardián tribal)', 'UBRS Rend (pair with Tribal Guardian)', 'sword_1h'),
    W(13036, 'Hoja de asesinato', 'Assassination Blade', '52', 'Ambas', 'wp_assassination_blade', 'Subasta · espada 1M BoE (+1 % crítico para disparos)', 'AH BoE blue · 1H sword (+1% crit works on ranged)', 'sword_1h', false, { boe: true })
  ]
};

// === Pícaro: Combate (Espadas/Mazas) vs Asesinato (Dagas rápidas/venenos) vs Sutileza (Dagas lentas/Emboscada) ===
const ROGUE_SWORDS_W = {
  b18: [
    W(5191, 'Púa cruel', 'Cruel Barb', '19', 'Ambas', 'wp_cruel_barb', 'Minas de la Muerte (Edwin VanCleef · dura hasta Nv. 33)', 'The Deadmines (VanCleef · lasts to Lvl 33)', 'sword_1h'),
    W(6504, 'Espada de ala', 'Wingblade', '18', 'Horda', 'wp_wingblade', 'Misión Cuevas de los Lamentos (dura hasta Nv. 33)', 'Wailing Caverns quest (lasts to Lvl 33)', 'sword_1h'),
    W(1482, 'Colmillo sombrío', 'Shadowfang', '19', 'Ambas', 'wp_shadowfang', 'Subasta · espada azul BoE Nv. 19 mítica (Castillo Colmillo)', 'AH BoE blue · legendary Lvl 19 sword (SFK)', 'sword_1h', false, { boe: true }),
    W(8226, 'El Carnicero', 'The Butcher', '26', 'Ambas', 'wp_the_butcher', 'Subasta · espada azul BoE Nv. 26 (buen daño y fuerza)', 'AH BoE blue · strong Lvl 26 1H sword', 'sword_1h', false, { boe: true })
  ],
  b30: [
    W(6802, 'Espada del Augurio', 'Sword of Omen', '33', 'Horda', 'wp_sword_of_omen', 'Misión Monasterio Escarlata (Horda · dura hasta Nv. 45)', 'Scarlet Monastery quest (Horde · lasts to Lvl 45)', 'sword_1h'),
    W(6829, 'Espada de serenidad', 'Sword of Serenity', '34', 'Alianza', 'wp_sword_of_serenity', 'Misión Monasterio Escarlata (Alianza · dura hasta Nv. 45)', 'Scarlet Monastery quest (Alliance · lasts to Lvl 45)', 'sword_1h'),
    W(10823, 'Espada del Vencedor', 'Vanquisher\'s Sword', '37', 'Ambas', 'wp_vanquishers_sword', 'Misión Zahúrda Rajacieno (dupla clásica)', 'Razorfen Downs quest (classic dual-wield pair)', 'sword_1h'),
    W(869, 'Espada larga deslumbrante', 'Dazzling Longsword', '36', 'Ambas', 'wp_dazzling_longsword', 'Subasta · espada 1M BoE épica Nv. 36', 'AH BoE epic · Lvl 36 1H sword', 'sword_1h', true, { boe: true })
  ],
  b45: [
    W(17705, 'Zumbaespada', 'Thrash Blade', '45', 'Ambas', 'wp_thrash_blade', 'Misión Maraudon (te lleva casi hasta Nv. 60)', 'Maraudon quest (carries straight to Lvl 60)', 'sword_1h'),
    W(15806, 'Canción de Mirah', 'Mirah\'s Song', '51', 'Ambas', 'wp_mirahs_song', 'Misión Scholomance (mano izquierda clásica)', 'Scholomance quest (classic off-hand)', 'sword_1h'),
    W(809, 'Filosangre', 'Bloodrazor', '45', 'Ambas', 'wp_bloodrazor', 'Subasta · espada 1M BoE épica Nv. 45', 'AH BoE epic · Lvl 45 1H sword', 'sword_1h', true, { boe: true }),
    W(2244, 'Hoja de Krol', 'Krol Blade', '51', 'Ambas', 'wp_krol_blade', 'Subasta · espada 1M BoE épica Pre-BiS (+1 % crít.)', 'AH BoE epic · classic Pre-BiS MH sword (+1% crit)', 'sword_1h', true, { boe: true })
  ],
  b60: [
    W(12940, 'Carga sagrada de Dal\'Rend', 'Dal\'Rend\'s Sacred Charge', '58', 'Ambas', 'wp_dalrend_sacred', 'Cumbre de Roca Negra Sup. (mano principal Pre-BiS)', 'UBRS Rend (Pre-raid MH BiS)', 'sword_1h'),
    W(2244, 'Hoja de Krol', 'Krol Blade', '51', 'Ambas', 'wp_krol_blade', 'Subasta · Pre-BiS comprable directo en AH', 'AH BoE epic · buyable Pre-BiS MH sword', 'sword_1h', true, { boe: true }),
    W(279259, 'Hoja de madera férrea', 'Ironwood Blade', '60', 'Ambas', 'wp_ironwood_blade', 'Subasta · espada 1M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 1H sword (ilvl 65)', 'sword_1h', true, { boe: true })
  ]
};

// Guerrero Doble Arma (incluye hachas 1M óptimas para Orco Guerrero)
const WARRIOR_DW_W = {
  b18: [
    W(5196, 'Atracador de acometida', 'Smite\'s Reaver', '18', 'Ambas', 'wp_smites_reaver', 'Minas de la Muerte (hacha 1M azul · ideal Orco)', 'Deadmines (blue 1H axe · great for Orc)', 'axe_1h'),
    W(5191, 'Púa cruel', 'Cruel Barb', '19', 'Ambas', 'wp_cruel_barb', 'Minas de la Muerte (Edwin VanCleef · ideal Humano)', 'The Deadmines (VanCleef · great for Human)', 'sword_1h'),
    W(7786, 'Partecráneos', 'Headsplitter', '25', 'Ambas', 'wp_headsplitter', 'Subasta · hacha 1M azul BoE Nv. 25 (ideal Orco)', 'AH BoE blue · Lvl 25 1H axe (great for Orc)', 'axe_1h', false, { boe: true }),
    W(8226, 'El Carnicero', 'The Butcher', '26', 'Ambas', 'wp_the_butcher', 'Subasta · espada 1M azul BoE Nv. 26 (ideal Humano)', 'AH BoE blue · Lvl 26 1H sword (great for Human)', 'sword_1h', false, { boe: true })
  ],
  b30: ROGUE_SWORDS_W.b30,
  b45: [
    W(17705, 'Zumbaespada', 'Thrash Blade', '45', 'Ambas', 'wp_thrash_blade', 'Misión Maraudon (te lleva casi hasta Nv. 60)', 'Maraudon quest (carries straight to Lvl 60)', 'sword_1h'),
    W(809, 'Filosangre', 'Bloodrazor', '45', 'Ambas', 'wp_bloodrazor', 'Subasta · espada 1M BoE épica Nv. 45', 'AH BoE epic · Lvl 45 1H sword', 'sword_1h', true, { boe: true }),
    W(811, 'Hacha del Bosque Profundo', 'Axe of the Deep Woods', '52', 'Ambas', 'wp_axe_deep_woods', 'Subasta · hacha 1M BoE épica Pre-BiS (rey Orco)', 'AH BoE epic · Pre-BiS Orc 1H axe', 'axe_1h', true, { boe: true })
  ],
  b60: [
    W(12940, 'Carga sagrada de Dal\'Rend', 'Dal\'Rend\'s Sacred Charge', '58', 'Ambas', 'wp_dalrend_sacred', 'Cumbre de Roca Negra Sup. (mano principal Pre-BiS)', 'UBRS Rend (Pre-raid MH BiS)', 'sword_1h'),
    W(811, 'Hacha del Bosque Profundo', 'Axe of the Deep Woods', '52', 'Ambas', 'wp_axe_deep_woods', 'Subasta · hacha 1M BoE épica Pre-BiS (ideal Orco)', 'AH BoE epic · Pre-BiS Orc 1H axe', 'axe_1h', true, { boe: true }),
    W(279259, 'Hoja de madera férrea', 'Ironwood Blade', '60', 'Ambas', 'wp_ironwood_blade', 'Subasta · espada 1M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 1H sword (ilvl 65)', 'sword_1h', true, { boe: true })
  ]
};

// Asesinato: dagas rápidas de venenos + Puñalada
const ROGUE_ASSASSIN_DAGGERS_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga azul rápida Nv. 16)', 'Deadmines (fast blue starter dagger Nv. 16)', 'dagger'),
    W(2236, 'Colmillo negro', 'Blackfang', '20', 'Ambas', 'wp_blackfang', 'Subasta · daga azul rápida y barata Nv. 20 (venenos)', 'AH BoE blue · fast budget Lvl 20 poison dagger', 'dagger', false, { boe: true }),
    W(776, 'Vendetta', 'Vendetta', '26', 'Ambas', 'wp_vendetta', 'Subasta · daga azul BoE Nv. 26 (excelente para Asesinato)', 'AH BoE blue · strong Lvl 26 Assassination dagger', 'dagger', false, { boe: true })
  ],
  b30: [
    W(10761, 'Daga de ira fría', 'Coldrage Dagger', '39', 'Ambas', 'wp_coldrage_dagger', 'Zahúrda Rajacieno (rápida + proc de Escarcha)', 'Razorfen Downs (fast + Frost proc)', 'dagger'),
    W(8006, 'El Ziggler', 'The Ziggler', '34', 'Ambas', 'wp_the_ziggler', 'Subasta · daga azul BoE Nv. 34 muy económica', 'AH BoE blue · affordable Lvl 34 dagger', 'dagger', false, { boe: true }),
    W(2164, 'Destripador', 'Gut Ripper', '40', 'Ambas', 'wp_gut_ripper', 'Subasta · daga BoE épica Nv. 40 (Puñalada brutal)', 'AH BoE epic · Lvl 40 Backstab dagger', 'dagger', true, { boe: true })
  ],
  b45: [
    W(17710, 'Puñal de piedra carbonizada', 'Charstone Dirk', '49', 'Ambas', 'wp_charstone_dirk', 'Maraudon (daga rápida ideal para venenos)', 'Maraudon (fast dagger ideal for poisons)', 'dagger'),
    W(12791, 'Cortapalos de barman', 'Barman Shanker', '50', 'Ambas', 'wp_barman_shanker', 'PRN (Plugger · top para Puñalada y venenos)', 'BRD (Plugger · great Backstab dagger)', 'dagger'),
    W(2163, 'Hoja de las Sombras', 'Shadowblade', '48', 'Ambas', 'wp_shadowblade', 'Subasta · daga BoE épica rápida con proc de Sombras', 'AH BoE epic · fast Shadow-proc dagger', 'dagger', true, { boe: true })
  ],
  b60: [
    W(12791, 'Cortapalos de barman', 'Barman Shanker', '50', 'Ambas', 'wp_barman_shanker', 'PRN (Plugger · Pre-BiS de Puñalada y venenos)', 'BRD (Plugger · Pre-BiS Backstab dagger)', 'dagger'),
    W(14555, 'Navaja solar de Alcor', 'Alcor\'s Sunrazor', '58', 'Ambas', 'wp_alcors_sunrazor', 'Subasta · daga BoE épica ultra rápida Pre-BiS (venenos)', 'AH BoE epic · blazing fast Pre-BiS poison dagger', 'dagger', true, { boe: true }),
    W(18805, 'Diente de can del Núcleo', 'Core Hound Tooth', '60', 'Ambas', 'wp_core_hound_tooth', 'Núcleo de Magma (BiS mano izquierda Asesinato)', 'Molten Core (Assassination OH BiS)', 'dagger', true, { isRaid: true })
  ]
};

// Sutileza: dagas lentas de golpe máximo para Emboscada desde sigilo
const ROGUE_SUBTLETY_DAGGERS_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga azul inicial)', 'Deadmines (starter blue dagger)', 'dagger'),
    W(1935, 'Hoja de asesino', 'Assassin\'s Blade', '19', 'Ambas', 'wp_assassins_blade', 'Subasta · daga lenta Nv. 19 (rey de Emboscada temprana)', 'AH BoE blue · slow Lvl 19 Ambush king', 'dagger', false, { boe: true }),
    W(776, 'Vendetta', 'Vendetta', '26', 'Ambas', 'wp_vendetta', 'Subasta · daga azul BoE Nv. 26 (buen daño máximo)', 'AH BoE blue · Lvl 26 high top-end dagger', 'dagger', false, { boe: true })
  ],
  b30: [
    W(7682, 'Atizador de tortura', 'Torturing Poker', '29', 'Ambas', 'wp_torturing_poker', 'Monasterio Escarlata (buen golpe base para Emboscada)', 'Scarlet Monastery (solid Ambush opener)', 'dagger'),
    W(8006, 'El Ziggler', 'The Ziggler', '34', 'Ambas', 'wp_the_ziggler', 'Subasta · daga azul BoE Nv. 34 económica', 'AH BoE blue · affordable Lvl 34 dagger', 'dagger', false, { boe: true }),
    W(10761, 'Daga de ira fría', 'Coldrage Dagger', '39', 'Ambas', 'wp_coldrage_dagger', 'Zahúrda Rajacieno (excelente mejora antes de PRN)', 'Razorfen Downs (strong upgrade before BRD)', 'dagger'),
    W(2164, 'Destripador', 'Gut Ripper', '40', 'Ambas', 'wp_gut_ripper', 'Subasta · daga BoE épica lenta (Emboscada brutal)', 'AH BoE epic · huge Ambush/Backstab dagger', 'dagger', true, { boe: true })
  ],
  b45: [
    W(17710, 'Puñal de piedra carbonizada', 'Charstone Dirk', '49', 'Ambas', 'wp_charstone_dirk', 'Maraudon (buena daga de mano izquierda)', 'Maraudon (solid off-hand dagger)', 'dagger'),
    W(12791, 'Cortapalos de barman', 'Barman Shanker', '50', 'Ambas', 'wp_barman_shanker', 'PRN (Plugger · 2.0 s, la reina de Emboscada Pre-BiS)', 'BRD (Plugger · 2.0s Ambush Pre-BiS queen)', 'dagger'),
    W(2163, 'Hoja de las Sombras', 'Shadowblade', '48', 'Ambas', 'wp_shadowblade', 'Subasta · daga BoE épica Nv. 48 con proc de Sombras', 'AH BoE epic · Lvl 48 Shadow-proc dagger', 'dagger', true, { boe: true })
  ],
  b60: [
    W(12791, 'Cortapalos de barman', 'Barman Shanker', '50', 'Ambas', 'wp_barman_shanker', 'PRN (Plugger · Pre-BiS accesible Emboscada 2.0 s)', 'BRD (Plugger · accessible 2.0s Ambush Pre-BiS)', 'dagger'),
    W(12783, 'Buscacorazones', 'Heartseeker', '58', 'Ambas', 'wp_heartseeker', 'Subasta / Herrería · daga Pre-BiS BoE (+1 % crítico)', 'AH / Blacksmithing · Pre-BiS BoE dagger (+1% crit)', 'dagger', false, { boe: true }),
    W(18816, 'Hoja de Perdición', 'Perdition\'s Blade', '60', 'Ambas', 'wp_perditions_blade', 'Núcleo de Magma (Ragnaros · BiS absoluto Emboscada)', 'Molten Core (Ragnaros · Ambush MH BiS)', 'dagger', true, { isRaid: true })
  ]
};

// === Guerrero / Paladín / Chamán / Druida Feral ===
const WARRIOR_2H_W = {
  b18: [
    W(279895, 'Gran martillo de Forjaz', 'Ironforge Greathammer', '13–18', 'Alianza', 'wp_ironforge_greathammer', 'Nueva mazmorra Forever: Salón de los Feudales', 'New Forever dungeon: Hall of Thanes', 'mace_2h'),
    W(251533, 'Gran hacha de los Renegados', 'Forsaken Greataxe', '15–20', 'Horda', 'wp_forsaken_greataxe', 'Nueva mazmorra Forever: Ruinas de Lordaeron', 'New Forever dungeon: Ruins of Lordaeron', 'axe_2h'),
    W(9486, 'Hacha de batalla sobrecargada', 'Supercharger Battle Axe', '23', 'Ambas', 'wp_supercharger_axe', 'Subasta · hacha 2M azul BoE Nv. 23 (muy buena)', 'AH BoE blue · strong Lvl 23 2H axe', 'axe_2h', false, { boe: true }),
    W(7753, 'Derramasangre', 'Bloodspiller', '27', 'Ambas', 'wp_bloodspiller', 'Subasta · hacha 2M BoE barata (gran salto al 27)', 'AH BoE blue · affordable Lvl 27 2H axe', 'axe_2h', false, { boe: true })
  ],
  b30: [
    W(6975, 'Hacha Torbellino', 'Whirlwind Axe', '30', 'Ambas', 'wp_whirlwind_axe', 'Misión de Guerrero Nv. 30 (dura hasta Nv. 44+)', 'Lvl 30 Warrior class quest (lasts past 44)', 'axe_2h'),
    W(7717, 'Devastadora', 'Ravager', '37', 'Ambas', 'wp_ravager', 'Monasterio Escarlata · Armería (proc AoE)', 'Scarlet Monastery Armory (spin AoE proc)', 'axe_2h'),
    W(870, 'Hacha de guerra ígnea', 'Fiery War Axe', '35', 'Ambas', 'wp_fiery_war_axe', 'Subasta · hacha 2M BoE épica Nv. 35 (proc Fuego)', 'AH BoE epic · Lvl 35 2H axe (Fire proc)', 'axe_2h', true, { boe: true })
  ],
  b45: [
    W(2291, 'Kang el Decapitador', 'Kang the Decapitator', '44', 'Ambas', 'wp_kang_decapitator', 'Subasta · hacha 2M BoE épica Nv. 44 (dura hasta 56)', 'AH BoE epic · Lvl 44 2H axe (lasts to 56)', 'axe_2h', true, { boe: true }),
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (Rey Gordok · Pre-BiS 2M)', 'Dire Maul North (Pre-BiS 2H)', 'sword_2h')
  ],
  b60: [
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (Rey Gordok · Pre-BiS 2M)', 'Dire Maul North (Pre-BiS 2H)', 'sword_2h'),
    W(12784, 'Segadora de arcanita', 'Arcanite Reaper', '58', 'Ambas', 'wp_arcanite_reaper', 'Subasta / Herrería (Pre-BiS BoE icónica)', 'AH / Blacksmithing (iconic Pre-BiS 2H)', 'axe_2h', false, { boe: true }),
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(279260, 'Hacha del defensor del bosque', 'Forest Defender\'s Axe', '60', 'Ambas', 'wp_forest_defenders_axe', 'Subasta · hacha 2M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 2H axe (ilvl 65)', 'axe_2h', true, { boe: true })
  ]
};

const PALA_2H_W = {
  b18: [
    W(6953, 'Puño de Verigan', 'Verigan\'s Fist', '20', 'Alianza', 'wp_verigans_fist', 'Misión de Paladín Nv. 20 (Alianza · dura hasta Nv. 35)', 'Lvl 20 Paladin quest (Alliance · lasts to 35)', 'mace_2h'),
    W(251533, 'Gran hacha de los Renegados', 'Forsaken Greataxe', '15–20', 'Horda', 'wp_forsaken_greataxe', 'Nueva mazmorra Forever: Ruinas de Lordaeron (Horda)', 'New Forever dungeon: Ruins of Lordaeron (Horde)', 'axe_2h'),
    W(9486, 'Hacha de batalla sobrecargada', 'Supercharger Battle Axe', '23', 'Ambas', 'wp_supercharger_axe', 'Subasta · hacha 2M azul BoE Nv. 23', 'AH BoE blue · strong Lvl 23 2H axe', 'axe_2h', false, { boe: true }),
    W(7753, 'Derramasangre', 'Bloodspiller', '27', 'Ambas', 'wp_bloodspiller', 'Subasta · hacha 2M BoE barata (gran salto al 27)', 'AH BoE blue · affordable Lvl 27 2H axe', 'axe_2h', false, { boe: true })
  ],
  b30: [
    W(6687, 'Hacedora de cadáveres', 'Corpsemaker', '29', 'Ambas', 'wp_corpsemaker', 'Horado Rajacieno (gran hacha lenta 3.8)', 'Razorfen Kraul (slow heavy swing 3.8)', 'axe_2h'),
    W(6830, 'Muerdehuesos', 'Bonebiter', '34', 'Alianza', 'wp_bonebiter', 'Misión Monasterio Escarlata (Alianza)', 'Scarlet Monastery quest (Alliance)', 'axe_2h'),
    W(7717, 'Devastadora', 'Ravager', '37', 'Ambas', 'wp_ravager', 'Monasterio Escarlata · Armería (proc AoE brutal)', 'Scarlet Monastery Armory (spin AoE proc)', 'axe_2h'),
    W(870, 'Hacha de guerra ígnea', 'Fiery War Axe', '35', 'Ambas', 'wp_fiery_war_axe', 'Subasta · hacha 2M BoE épica con proc de Fuego', 'AH BoE epic · 2H axe with Fire proc', 'axe_2h', true, { boe: true })
  ],
  b45: [
    W(2291, 'Kang el Decapitador', 'Kang the Decapitator', '44', 'Ambas', 'wp_kang_decapitator', 'Subasta · hacha 2M BoE épica Nv. 44 (gran Sello)', 'AH BoE epic · Lvl 44 2H axe (great Seal hits)', 'axe_2h', true, { boe: true }),
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (espada 2M Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS 2H sword)', 'sword_2h')
  ],
  b60: [
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(18520, 'Hoja bárbara', 'Barbarous Blade', '56', 'Ambas', 'wp_barbarous_blade', 'La Masacre Norte (espada 2M Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS 2H sword)', 'sword_2h'),
    W(12784, 'Segadora de arcanita', 'Arcanite Reaper', '58', 'Ambas', 'wp_arcanite_reaper', 'Subasta / Herrería (Pre-BiS BoE icónica)', 'AH / Blacksmithing (iconic Pre-BiS 2H)', 'axe_2h', false, { boe: true }),
    W(279260, 'Hacha del defensor del bosque', 'Forest Defender\'s Axe', '60', 'Ambas', 'wp_forest_defenders_axe', 'Subasta · hacha 2M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 2H axe (ilvl 65)', 'axe_2h', true, { boe: true })
  ]
};

const PALA_RET_1H_W = {
  b18: [
    W(5191, 'Púa cruel', 'Cruel Barb', '19', 'Ambas', 'wp_cruel_barb', 'Minas de la Muerte (buena espada 1M inicial)', 'Deadmines (strong starter 1H sword)', 'sword_1h'),
    W(12974, 'El Caballero Negro', 'The Black Knight', '26', 'Ambas', 'wp_the_black_knight', 'Subasta · espada 1M azul BoE Nv. 26', 'AH BoE blue · Lvl 26 1H sword', 'sword_1h', false, { boe: true }),
    W(6630, 'Rodela de nube de semillas', 'Seedcloud Buckler', '19', 'Ambas', 'wp_seedcloud_buckler', 'Cuevas de los Lamentos (escudo inicial)', 'Wailing Caverns (starter shield)', 'shield')
  ],
  b30: [
    W(10823, 'Espada del Vencedor', 'Vanquisher\'s Sword', '37', 'Ambas', 'wp_vanquishers_sword', 'Misión Zahúrda Rajacieno (gran velocidad para Sello)', 'Razorfen Downs quest (strong with Seal of Righteousness)', 'sword_1h'),
    W(868, 'Custodio ardiente', 'Ardent Custodian', '38', 'Ambas', 'wp_ardent_custodian', 'Subasta · maza 1M BoE épica (+100 Armadura)', 'AH BoE epic · Lvl 38 1H mace (+100 Armor)', 'mace_1h', true, { boe: true }),
    W(7726, 'Égida del Comandante Escarlata', 'Aegis of the Scarlet Commander', '39', 'Ambas', 'wp_aegis_scarlet', 'Monasterio Escarlata · Catedral (escudo estrella)', 'SM Cathedral (iconic leveling shield)', 'shield')
  ],
  b45: [
    W(17705, 'Zumbaespada', 'Thrash Blade', '45', 'Ambas', 'wp_thrash_blade', 'Maraudon (gran 1M con Sello de rectitud)', 'Maraudon (strong with Seal of Righteousness)', 'sword_1h'),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield'),
    W(1168, 'Escudo de llama craneal', 'Skullflame Shield', '54', 'Ambas', 'wp_skullflame_shield', 'Subasta · escudo BoE épico Pre-BiS mítico en AoE', 'AH BoE epic · iconic Pre-BiS AoE shield', 'shield', true, { boe: true })
  ],
  b60: [
    W(11684, 'Hierronemigo', 'Ironfoe', '55', 'Ambas', 'wp_ironfoe', 'PRN (Emperador Thaurissan · procs extra brutales)', 'BRD Emperor (insane extra swing proc)', 'mace_1h', true),
    W(279259, 'Hoja de madera férrea', 'Ironwood Blade', '60', 'Ambas', 'wp_ironwood_blade', 'Subasta · espada 1M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 1H sword (ilvl 65)', 'sword_1h', true, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield')
  ]
};

const TANK_1H_W = {
  b18: [
    W(5191, 'Púa cruel', 'Cruel Barb', '19', 'Ambas', 'wp_cruel_barb', 'Minas de la Muerte (buena espada 1M inicial)', 'Deadmines (strong starter 1H sword)', 'sword_1h'),
    W(12974, 'El Caballero Negro', 'The Black Knight', '26', 'Ambas', 'wp_the_black_knight', 'Subasta · espada 1M azul BoE Nv. 26', 'AH BoE blue · Lvl 26 1H tank sword', 'sword_1h', false, { boe: true }),
    W(6630, 'Rodela de nube de semillas', 'Seedcloud Buckler', '19', 'Ambas', 'wp_seedcloud_buckler', 'Cuevas de los Lamentos (escudo inicial)', 'Wailing Caverns (starter tank shield)', 'shield')
  ],
  b30: [
    W(10823, 'Espada del Vencedor', 'Vanquisher\'s Sword', '37', 'Ambas', 'wp_vanquishers_sword', 'Misión Zahúrda Rajacieno (gran espada 1M tanque)', 'Razorfen Downs quest (strong 1H tank sword)', 'sword_1h'),
    W(868, 'Custodio ardiente', 'Ardent Custodian', '38', 'Ambas', 'wp_ardent_custodian', 'Subasta · maza 1M BoE épica (+100 Armadura)', 'AH BoE epic · Lvl 38 tank mace (+100 Armor)', 'mace_1h', true, { boe: true }),
    W(7726, 'Égida del Comandante Escarlata', 'Aegis of the Scarlet Commander', '39', 'Ambas', 'wp_aegis_scarlet', 'Monasterio Escarlata · Catedral (pon Punta de mitril)', 'SM Cathedral (put Mithril Spike here)', 'shield')
  ],
  b45: [
    W(17705, 'Zumbaespada', 'Thrash Blade', '45', 'Ambas', 'wp_thrash_blade', 'Misión Maraudon (1M amenaza brutal con Cruzado)', 'Maraudon quest (huge threat with Crusader)', 'sword_1h'),
    W(810, 'Martillo del Viento del Norte', 'Hammer of the Northern Wind', '49', 'Ambas', 'wp_hammer_northern_wind', 'Subasta · maza 1M BoE épica Nv. 49 (buena amenaza)', 'AH BoE epic · Lvl 49 1H mace', 'mace_1h', true, { boe: true }),
    W(1168, 'Escudo de llama craneal', 'Skullflame Shield', '54', 'Ambas', 'wp_skullflame_shield', 'Subasta · escudo BoE épico Pre-BiS mítico en AoE', 'AH BoE epic · iconic Pre-BiS AoE tank shield', 'shield', true, { boe: true })
  ],
  b60: [
    W(11684, 'Hierronemigo', 'Ironfoe', '55', 'Ambas', 'wp_ironfoe', 'PRN (Emperador Thaurissan · amenaza brutal)', 'BRD Emperor (insane threat proc)', 'mace_1h', true),
    W(18348, 'Quel\'Serrar', 'Quel\'Serrar', '60', 'Ambas', 'wp_quel_serrar', 'Subasta (Compendio de Foror) + Onyxia (espada tanque mítica)', 'AH (Foror\'s Compendium) + Onyxia (iconic tank blade)', 'sword_1h', true, { boe: true, ahId: 18401, ahNoteEs: 'Libro Foror AH', ahNoteEn: 'Foror book AH' }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield')
  ]
};

const TANK_PALA_60_W = [
  W(11684, 'Hierronemigo', 'Ironfoe', '55', 'Ambas', 'wp_ironfoe', 'PRN (Emperador Thaurissan · amenaza en AoE/jefes)', 'BRD Emperor (strong threat proc)', 'mace_1h', true),
  W(18348, 'Quel\'Serrar', 'Quel\'Serrar', '60', 'Ambas', 'wp_quel_serrar', 'Subasta (Compendio de Foror) + Onyxia (espada tanque mítica)', 'AH (Foror\'s Compendium) + Onyxia (iconic tank blade)', 'sword_1h', true, { boe: true, ahId: 18401, ahNoteEs: 'Libro Foror AH', ahNoteEn: 'Foror book AH' }),
  W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield')
];

const SHAMAN_2H_W = {
  b18: [
    W(15424, 'Hacha de Orgrimmar', 'Axe of Orgrimmar', '15–18', 'Horda', 'wp_axe_of_orgrimmar', 'Misión Sima Ígnea / Ruinas (Horda · hacha 2M)', 'RFC / early Horde quest 2H axe', 'axe_2h'),
    W(279895, 'Gran martillo de Forjaz', 'Ironforge Greathammer', '13–18', 'Alianza', 'wp_ironforge_greathammer', 'Salón de los Feudales (Alianza · maza 2M)', 'Hall of Thanes (Alliance · 2H mace)', 'mace_2h'),
    W(9486, 'Hacha de batalla sobrecargada', 'Supercharger Battle Axe', '23', 'Ambas', 'wp_supercharger_axe', 'Subasta · hacha 2M azul BoE Nv. 23', 'AH BoE blue · strong Lvl 23 2H axe', 'axe_2h', false, { boe: true }),
    W(7753, 'Derramasangre', 'Bloodspiller', '27', 'Ambas', 'wp_bloodspiller', 'Subasta · hacha 2M BoE barata (brutal con Viento Furioso)', 'AH BoE blue · affordable Lvl 27 2H axe', 'axe_2h', false, { boe: true })
  ],
  b30: [
    W(6687, 'Hacedora de cadáveres', 'Corpsemaker', '29', 'Ambas', 'wp_corpsemaker', 'Horado Rajacieno (devastadora con Viento Furioso)', 'Razorfen Kraul (insane with Windfury)', 'axe_2h'),
    W(7717, 'Devastadora', 'Ravager', '37', 'Ambas', 'wp_ravager', 'Monasterio Escarlata (proc AoE con Viento Furioso)', 'Scarlet Monastery Armory (huge AoE fun)', 'axe_2h'),
    W(870, 'Hacha de guerra ígnea', 'Fiery War Axe', '35', 'Ambas', 'wp_fiery_war_axe', 'Subasta · hacha 2M BoE épica con proc de Fuego', 'AH BoE epic · 2H axe with Fire proc', 'axe_2h', true, { boe: true })
  ],
  b45: [
    W(2291, 'Kang el Decapitador', 'Kang the Decapitator', '44', 'Ambas', 'wp_kang_decapitator', 'Subasta · hacha 2M BoE épica Nv. 44 (Viento Furioso)', 'AH BoE epic · Lvl 44 2H axe (Windfury)', 'axe_2h', true, { boe: true }),
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(12784, 'Segadora de arcanita', 'Arcanite Reaper', '58', 'Ambas', 'wp_arcanite_reaper', 'Subasta / Herrería (hacha 2M icónica para Viento Furioso)', 'AH / Blacksmithing (iconic 2H axe for Windfury)', 'axe_2h', false, { boe: true })
  ],
  b60: [
    W(19323, 'El Imparable', 'The Unstoppable Force', '55', 'Ambas', 'wp_unstoppable_force', 'Valle de Alterac (Exaltado · vendedor ~80o)', 'Alterac Valley (Exalted · vendor ~80g)', 'mace_2h', true, { vendorCopper: 800000 }),
    W(12784, 'Segadora de arcanita', 'Arcanite Reaper', '58', 'Ambas', 'wp_arcanite_reaper', 'Subasta / Herrería (hacha 2M icónica para Viento Furioso)', 'AH / Blacksmithing (iconic 2H axe for Windfury)', 'axe_2h', false, { boe: true }),
    W(279260, 'Hacha del defensor del bosque', 'Forest Defender\'s Axe', '60', 'Ambas', 'wp_forest_defenders_axe', 'Subasta · hacha 2M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 2H axe (ilvl 65)', 'axe_2h', true, { boe: true })
  ]
};

// Chamán 1M + Escudo (CERO espadas)
const SHAMAN_1H_W = {
  b18: [
    W(5196, 'Atracador de acometida', 'Smite\'s Reaver', '18', 'Ambas', 'wp_smites_reaver', 'Minas de la Muerte (hacha 1M sin espadas)', 'Deadmines (legal 1H Shaman axe)', 'axe_1h'),
    W(13048, 'Mazo amenazante', 'Looming Gavel', '26', 'Ambas', 'wp_looming_gavel', 'Subasta · maza 1M lenta Nv. 26 (Viento Furioso)', 'AH BoE blue · slow Lvl 26 1H mace', 'mace_1h', false, { boe: true }),
    W(6630, 'Rodela de nube de semillas', 'Seedcloud Buckler', '19', 'Ambas', 'wp_seedcloud_buckler', 'Cuevas de los Lamentos (escudo inicial)', 'Wailing Caverns (starter shield)', 'shield')
  ],
  b30: [
    W(9684, 'Potencia del hipogrifo', 'Force of the Hippogryph', '42', 'Ambas', 'wp_hippogryph_axe', 'Misión Feralas (hacha 1M de Agilidad y Fuerza)', 'Feralas quest (strong 1H Shaman axe)', 'axe_1h'),
    W(868, 'Custodio ardiente', 'Ardent Custodian', '38', 'Ambas', 'wp_ardent_custodian', 'Subasta · maza 1M BoE épica Nv. 38 (+100 Armadura)', 'AH BoE epic · Lvl 38 1H mace (+100 Armor)', 'mace_1h', true, { boe: true }),
    W(7726, 'Égida del Comandante Escarlata', 'Aegis of the Scarlet Commander', '39', 'Ambas', 'wp_aegis_scarlet', 'Monasterio Escarlata · Catedral (escudo estrella)', 'SM Cathedral (iconic shield)', 'shield')
  ],
  b45: [
    W(9684, 'Potencia del hipogrifo', 'Force of the Hippogryph', '42', 'Ambas', 'wp_hippogryph_axe', 'Misión Feralas (hacha 1M de Agilidad y Fuerza)', 'Feralas quest (strong 1H Shaman axe)', 'axe_1h'),
    W(810, 'Martillo del Viento del Norte', 'Hammer of the Northern Wind', '49', 'Ambas', 'wp_hammer_northern_wind', 'Subasta · maza 1M BoE épica económica', 'AH BoE epic · affordable 1H mace', 'mace_1h', true, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield')
  ],
  b60: [
    W(18376, 'Maza desgastada por el tiempo', 'Timeworn Mace', '57', 'Ambas', 'wp_timeworn_mace', 'La Masacre Oeste (maza 1M rápida de stats)', 'Dire Maul West (great 1H Enhancement mace)', 'mace_1h'),
    W(279261, 'Martillo verde', 'Greenhammer', '60', 'Ambas', 'wp_greenhammer', 'Subasta · maza 1M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 1H mace (ilvl 65)', 'mace_1h', true, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield')
  ]
};

// Druida Feral 2M (separado Gato DPS vs Oso Tanque) — CERO hachas, espadas ni escudos
const FERAL_CAT_2H_W = {
  b18: [
    W(6505, 'Bastón de la Media Luna', 'Crescent Staff', '18', 'Horda', 'wp_crescent_staff', 'Misión Cuevas de los Lamentos (alto DPS + stats en forma)', 'Wailing Caverns (strong early DPS + stats in form)', 'staff'),
    W(2042, 'Bastón de Páramos de Poniente', 'Staff of Westfall', '18', 'Alianza', 'wp_staff_of_westfall', 'Misión Minas de la Muerte (Alianza · gran bastón Feral)', 'Deadmines quest (Alliance · strong Feral staff)', 'staff'),
    W(9449, 'Demoledor manual de masas', 'Manual Crowd Pummeler', '29', 'Ambas', 'wp_manual_crowd_pummeler', 'Gnomeregan (meta Nv. 29 · arma mítica Gato/Oso)', 'Gnomeregan (Lvl 29 goal · iconic Cat/Bear mace)', 'mace_2h'),
    W(3203, 'Maza triangular densa', 'Dense Triangle Mace', '23', 'Ambas', 'wp_dense_triangle_mace', 'Subasta · maza 2M azul BoE Nv. 23 antes de Gnomeregan', 'AH BoE blue · solid 2H mace before Gnomeregan', 'mace_2h', false, { boe: true })
  ],
  b30: [
    W(9449, 'Demoledor manual de masas', 'Manual Crowd Pummeler', '29', 'Ambas', 'wp_manual_crowd_pummeler', 'Gnomeregan (maza 2M reina de DPS Gato en Forever)', 'Gnomeregan (iconic Feral Cat 2H mace)', 'mace_2h'),
    W(1722, 'Almádena de piedra de espino', 'Thornstone Sledgehammer', '37', 'Ambas', 'wp_thornstone_sledgehammer', 'Subasta · maza 2M azul BoE Nv. 37 (gran daño en forma)', 'AH BoE blue · Lvl 37 2H mace for Cat DPS', 'mace_2h', false, { boe: true }),
    W(943, 'Bastón del Guardián', 'Warden Staff', '43', 'Ambas', 'wp_warden_staff', 'Subasta · BoE épico (muy sólido hasta Pre-BiS 57)', 'AH BoE epic (solid Feral staff until 57)', 'staff', true, { boe: true })
  ],
  b45: [
    W(943, 'Bastón del Guardián', 'Warden Staff', '43', 'Ambas', 'wp_warden_staff', 'Subasta · BoE épico (muy sólido hasta Pre-BiS 57)', 'AH BoE epic (solid Feral staff until 57)', 'staff', true, { boe: true }),
    W(13047, 'Rama del Árbol del Mundo', 'Twig of the World Tree', '53', 'Ambas', 'wp_twig_world_tree', 'Subasta · maza 2M BoE azul Pre-BiS económica', 'AH BoE blue · budget Pre-BiS Cat 2H mace', 'mace_2h', false, { boe: true }),
    W(18420, 'Triturahuesos', 'Bonecrusher', '57', 'Ambas', 'wp_bonecrusher', 'La Masacre Oeste (excelente para DPS Gato con Cruzado)', 'Dire Maul West (great Cat DPS maul with Crusader)', 'mace_2h')
  ],
  b60: [
    W(18420, 'Triturahuesos', 'Bonecrusher', '57', 'Ambas', 'wp_bonecrusher', 'La Masacre Oeste (Pre-BiS Gato con Cruzado)', 'Dire Maul West (Pre-BiS Cat maul with Crusader)', 'mace_2h'),
    W(18531, 'Maza inflexible', 'Unyielding Maul', '57', 'Ambas', 'wp_unyielding_maul', 'La Masacre Norte (Pre-BiS Oso / Feral accesible)', 'Dire Maul North (accessible Pre-BiS maul)', 'mace_2h'),
    W(13047, 'Rama del Árbol del Mundo', 'Twig of the World Tree', '53', 'Ambas', 'wp_twig_world_tree', 'Subasta · maza 2M BoE azul Pre-BiS económica', 'AH BoE blue · budget Pre-BiS Cat 2H mace', 'mace_2h', false, { boe: true })
  ]
};

const FERAL_BEAR_2H_W = {
  b18: FERAL_CAT_2H_W.b18,
  b30: [
    W(9449, 'Demoledor manual de masas', 'Manual Crowd Pummeler', '29', 'Ambas', 'wp_manual_crowd_pummeler', 'Gnomeregan (amenaza brutal en Oso en Forever)', 'Gnomeregan (insane Bear threat mace)', 'mace_2h'),
    W(1722, 'Almádena de piedra de espino', 'Thornstone Sledgehammer', '37', 'Ambas', 'wp_thornstone_sledgehammer', 'Subasta · maza 2M azul BoE Nv. 37 antes de Guardián', 'AH BoE blue · Lvl 37 2H mace before Warden', 'mace_2h', false, { boe: true }),
    W(943, 'Bastón del Guardián', 'Warden Staff', '43', 'Ambas', 'wp_warden_staff', 'Subasta · BoE épico (armadura masiva en Oso hasta 60)', 'AH BoE epic (massive Bear armor through 60)', 'staff', true, { boe: true })
  ],
  b45: [
    W(943, 'Bastón del Guardián', 'Warden Staff', '43', 'Ambas', 'wp_warden_staff', 'Subasta · BoE épico (armadura y defensa enormes en Oso)', 'AH BoE epic (massive Bear armor through 60)', 'staff', true, { boe: true }),
    W(13047, 'Rama del Árbol del Mundo', 'Twig of the World Tree', '53', 'Ambas', 'wp_twig_world_tree', 'Subasta · maza 2M BoE azul Pre-BiS económica', 'AH BoE blue · budget Pre-BiS 2H mace', 'mace_2h', false, { boe: true }),
    W(18531, 'Maza inflexible', 'Unyielding Maul', '57', 'Ambas', 'wp_unyielding_maul', 'La Masacre Norte (Pre-BiS Oso accesible)', 'Dire Maul North (Pre-BiS Bear maul)', 'mace_2h')
  ],
  b60: [
    W(18531, 'Maza inflexible', 'Unyielding Maul', '57', 'Ambas', 'wp_unyielding_maul', 'La Masacre Norte (Pre-BiS Oso · +25 Agi o Cruzado)', 'Dire Maul North (Pre-BiS Bear maul · +25 Agi or Crusader)', 'mace_2h'),
    W(18420, 'Triturahuesos', 'Bonecrusher', '57', 'Ambas', 'wp_bonecrusher', 'La Masacre Oeste (alternativa amenaza / DPS con Cruzado)', 'Dire Maul West (threat / DPS alternative)', 'mace_2h'),
    W(943, 'Bastón del Guardián', 'Warden Staff', '43', 'Ambas', 'wp_warden_staff', 'Subasta · Pre-BiS Oso por armadura masiva', 'AH BoE epic · Pre-BiS Bear armor staff', 'staff', true, { boe: true })
  ]
};

const FERAL_1H_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga 1M legal para Druida)', 'Deadmines (legal 1H Druid dagger)', 'dagger'),
    W(2236, 'Colmillo negro', 'Blackfang', '20', 'Ambas', 'wp_blackfang', 'Subasta · daga azul BoE Nv. 20 económica', 'AH BoE blue · budget Lvl 20 1H dagger', 'dagger', false, { boe: true }),
    W(13048, 'Mazo amenazante', 'Looming Gavel', '26', 'Ambas', 'wp_looming_gavel', 'Subasta · maza 1M azul BoE Nv. 26', 'AH BoE blue · solid Lvl 26 1H mace', 'mace_1h', false, { boe: true })
  ],
  b30: [
    W(7682, 'Atizador de tortura', 'Torturing Poker', '29', 'Ambas', 'wp_torturing_poker', 'Monasterio Escarlata (daga 1M temprana)', 'Scarlet Monastery (early 1H dagger)', 'dagger'),
    W(10761, 'Daga de ira fría', 'Coldrage Dagger', '39', 'Ambas', 'wp_coldrage_dagger', 'Zahúrda Rajacieno (daga 1M con buen proc)', 'Razorfen Downs (solid 1H dagger)', 'dagger'),
    W(868, 'Custodio ardiente', 'Ardent Custodian', '38', 'Ambas', 'wp_ardent_custodian', 'Subasta · maza 1M BoE épica Nv. 38 (+100 Armadura Oso)', 'AH BoE epic · Lvl 38 mace (+100 Bear armor)', 'mace_1h', true, { boe: true })
  ],
  b45: [
    W(17710, 'Puñal de piedra carbonizada', 'Charstone Dirk', '49', 'Ambas', 'wp_charstone_dirk', 'Maraudon (daga 1M para combinar con orbe/tomo)', 'Maraudon (1H dagger paired with off-hand)', 'dagger'),
    W(18376, 'Maza desgastada por el tiempo', 'Timeworn Mace', '57', 'Ambas', 'wp_timeworn_mace', 'La Masacre Oeste (excelente maza 1M Feral)', 'Dire Maul West (great 1H Feral mace)', 'mace_1h'),
    W(810, 'Martillo del Viento del Norte', 'Hammer of the Northern Wind', '49', 'Ambas', 'wp_hammer_northern_wind', 'Subasta · maza 1M BoE épica Nv. 49', 'AH BoE epic · Lvl 49 1H mace', 'mace_1h', true, { boe: true })
  ],
  b60: [
    W(18376, 'Maza desgastada por el tiempo', 'Timeworn Mace', '57', 'Ambas', 'wp_timeworn_mace', 'La Masacre Oeste (maza 1M ideal para Oso con +15 Agi)', 'Dire Maul West (top Bear 1H mace with +15 Agi)', 'mace_1h'),
    W(279261, 'Martillo verde', 'Greenhammer', '60', 'Ambas', 'wp_greenhammer', 'Subasta · maza 1M BoE épica Pre-BiS Forever (ilvl 65)', 'AH BoE epic · Forever Pre-BiS 1H mace (ilvl 65)', 'mace_1h', true, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (mano izquierda de stats)', 'Dire Maul North (off-hand stat frill)', 'offhand')
  ]
};

// === Casters y Sanadores: Bastón 2M ONLY vs Arma 1M + Mano izq./Escudo ONLY ===
const STAFF_W = {
  b18: [
    W(6505, 'Bastón de la Media Luna', 'Crescent Staff', '18', 'Horda', 'wp_crescent_staff', 'Misión Cuevas de los Lamentos (Horda · dura hasta Nv. 34)', 'Wailing Caverns quest (Horde · lasts to Lvl 34)', 'staff'),
    W(2042, 'Bastón de Páramos de Poniente', 'Staff of Westfall', '18', 'Alianza', 'wp_staff_of_westfall', 'Misión Minas de la Muerte (Alianza · dura hasta Nv. 34)', 'Deadmines quest (Alliance · lasts to Lvl 34)', 'staff'),
    W(890, 'Bastón de cantor retorcido', 'Twisted Chanter\'s Staff', '19', 'Ambas', 'wp_twisted_chanters_staff', 'Subasta · bastón azul BoE Nv. 19 muy barato', 'AH BoE blue · cheap Lvl 19 caster staff', 'staff', false, { boe: true }),
    W(791, 'Bastón de fresno nudoso', 'Gnarled Ash Staff', '26', 'Ambas', 'wp_gnarled_ash_staff', 'Subasta · bastón azul BoE barato Nv. 26', 'AH BoE blue · budget Lvl 26 caster staff', 'staff', false, { boe: true })
  ],
  b30: [
    W(7713, 'Vara ilusoria', 'Illusionary Rod', '34', 'Ambas', 'wp_illusionary_rod', 'Monasterio Escarlata · Biblioteca (dura 15 niveles)', 'SM Library (lasts 15 levels)', 'staff'),
    W(937, 'Bastón oscuro de Bosque del Ocaso', 'Black Duskwood Staff', '33', 'Ambas', 'wp_black_duskwood_staff', 'Subasta · bastón BoE barato al salir de Nv. 29', 'AH BoE blue · cheap staff stepping into 30s', 'staff', false, { boe: true }),
    W(873, 'Bastón de Jordán', 'Staff of Jordan', '35', 'Ambas', 'wp_staff_of_jordan', 'Subasta · bastón BoE épico (+26 Poder con hechizos)', 'AH BoE epic · +26 Spell Power leveling king', 'staff', true, { boe: true })
  ],
  b45: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (bastón brutal para +55 SP / +100 San.)', 'Dire Maul North (prime staff for +55 SP / +100 Heal)', 'staff'),
    W(812, 'Bastón de madera brillante', 'Glowing Brightwood Staff', '49', 'Ambas', 'wp_glowing_brightwood', 'Subasta · bastón BoE épico Pre-BiS (+29 Esp / +15 Int)', 'AH BoE epic · Pre-BiS Spirit/Int staff', 'staff', true, { boe: true }),
    W(944, 'Bastón de mago elemental', 'Elemental Mage Staff', '56', 'Ambas', 'wp_elemental_mage_staff', 'Subasta · bastón BoE épico Pre-BiS (+36 Fuego/Escarcha)', 'AH BoE epic · Pre-BiS +36 Fire/Frost staff', 'staff', true, { boe: true })
  ],
  b60_elem_fire_frost: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS staff)', 'staff'),
    W(944, 'Bastón de mago elemental', 'Elemental Mage Staff', '56', 'Ambas', 'wp_elemental_mage_staff', 'Subasta · bastón BoE épico Pre-BiS (+36 Fuego/Escarcha)', 'AH BoE epic · Pre-BiS +36 Fire/Frost staff', 'staff', true, { boe: true }),
    W(18842, 'Bastón de dominancia', 'Staff of Dominance', '60', 'Ambas', 'wp_staff_dominance', 'Núcleo de Magma (Golemagg · bastón +55 SP 2M BiS)', 'Molten Core (Golemagg · +55 SP 2H staff BiS)', 'staff', true, { isRaid: true })
  ],
  b60_arcane: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS staff)', 'staff'),
    W(13000, 'Bastón de fuego mágico sano', 'Staff of Hale Magefire', '57', 'Ambas', 'wp_staff_hale_magefire', 'Subasta · bastón azul BoE Pre-BiS barato (+Int/+SP)', 'AH BoE blue · budget Pre-BiS caster staff', 'staff', false, { boe: true }),
    W(18842, 'Bastón de dominancia', 'Staff of Dominance', '60', 'Ambas', 'wp_staff_dominance', 'Núcleo de Magma (Golemagg · bastón +55 SP 2M BiS)', 'Molten Core (Golemagg · +55 SP 2H staff BiS)', 'staff', true, { isRaid: true })
  ],
  b60_shadow: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS staff)', 'staff'),
    W(812, 'Bastón de madera brillante', 'Glowing Brightwood Staff', '49', 'Ambas', 'wp_glowing_brightwood', 'Subasta · bastón BoE épico Pre-BiS (+29 Esp / +15 Int)', 'AH BoE epic · Pre-BiS Spirit/Int staff', 'staff', true, { boe: true }),
    W(18609, 'Anatema', 'Anathema', '60', 'Ambas', 'wp_anathema', 'Cadena épica Sacerdote (Núcleo de Magma · +55 SP)', 'Priest epic quest (Molten Core · +55 SP)', 'staff', true, { isRaid: true })
  ],
  b60_priest_heal: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS staff)', 'staff'),
    W(812, 'Bastón de madera brillante', 'Glowing Brightwood Staff', '49', 'Ambas', 'wp_glowing_brightwood', 'Subasta · bastón BoE épico Pre-BiS (+29 Esp / +15 Int)', 'AH BoE epic · Pre-BiS Spirit/Int staff', 'staff', true, { boe: true }),
    W(18608, 'Bendición', 'Benediction', '60', 'Ambas', 'wp_benediction', 'Cadena épica Sacerdote (Núcleo de Magma · +100 San.)', 'Priest epic quest (Molten Core · +100 Heal)', 'staff', true, { isRaid: true })
  ],
  b60_hybrid_heal: [
    W(18534, 'Vara de los ogros magos', 'Rod of the Ogre Magi', '58', 'Ambas', 'wp_rod_ogre_magi', 'La Masacre Norte (Pre-BiS accesible)', 'Dire Maul North (accessible Pre-BiS staff)', 'staff'),
    W(812, 'Bastón de madera brillante', 'Glowing Brightwood Staff', '49', 'Ambas', 'wp_glowing_brightwood', 'Subasta · bastón BoE épico Pre-BiS (+29 Esp / +15 Int)', 'AH BoE epic · Pre-BiS Spirit/Int staff', 'staff', true, { boe: true }),
    W(18842, 'Bastón de dominancia', 'Staff of Dominance', '60', 'Ambas', 'wp_staff_dominance', 'Núcleo de Magma (bastón 2M para +100 Sanación)', 'Molten Core (2H staff for +100 Healing)', 'staff', true, { isRaid: true })
  ]
};

// Mago / Brujo 1M (Espada / Daga 1M + Mano izq. — CERO mazas)
const MAGE_LOCK_1H_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga 1M azul inicial)', 'Deadmines (starter blue 1H dagger)', 'dagger'),
    W(6504, 'Espada de ala', 'Wingblade', '18', 'Horda', 'wp_wingblade', 'Cuevas de los Lamentos (espada 1M Horda)', 'Wailing Caverns (Horde 1H sword)', 'sword_1h'),
    W(2567, 'Hoja de evocador', 'Evocator\'s Blade', '18', 'Ambas', 'wp_evocators_blade', 'Subasta · daga azul BoE de caster Nv. 18 (+Int)', 'AH BoE blue · Lvl 18 caster dagger (+Int)', 'dagger', false, { boe: true }),
    W(2236, 'Colmillo negro', 'Blackfang', '20', 'Ambas', 'wp_blackfang', 'Subasta · daga 1M azul BoE barata Nv. 20 (alternativa económica)', 'AH BoE blue · budget Lvl 20 1H dagger', 'dagger', false, { boe: true })
  ],
  b30: [
    W(7714, 'Daga hipnótica', 'Hypnotic Blade', '34', 'Ambas', 'wp_hypnotic_blade', 'Monasterio Escarlata · Biblioteca (+ orbe mano izq.)', 'SM Library (pair with off-hand orb)', 'dagger'),
    W(10823, 'Espada del Vencedor', 'Vanquisher\'s Sword', '37', 'Ambas', 'wp_vanquishers_sword', 'Misión Zahúrda Rajacieno (espada 1M alternativa)', 'Razorfen Downs quest (alt 1H sword)', 'sword_1h'),
    W(8006, 'El Ziggler', 'The Ziggler', '34', 'Ambas', 'wp_the_ziggler', 'Subasta · daga 1M azul BoE económica Nv. 34', 'AH BoE blue · affordable Lvl 34 1H dagger', 'dagger', false, { boe: true })
  ],
  b45: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga Pre-BiS de lanzador)', 'Scholomance (classic caster Pre-BiS dagger)', 'dagger'),
    W(6660, 'Daga de Julie', 'Julie\'s Dagger', '50', 'Ambas', 'wp_julies_dagger', 'Subasta · daga 1M azul BoE Nv. 50 económica', 'AH BoE blue · affordable Lvl 50 1H dagger', 'dagger', false, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (mano izquierda ideal con Sabiduría)', 'Dire Maul North (prime off-hand for Wisdom)', 'offhand')
  ],
  b60: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga Pre-BiS accesible)', 'Scholomance (accessible Pre-BiS dagger)', 'dagger'),
    W(22383, 'Hoja de sabio', 'Sageblade', '59', 'Ambas', 'wp_sageblade', 'Subasta / Herrería · espada 1M BoE épica Pre-BiS (+20 SP)', 'AH / Blacksmithing · Pre-BiS BoE epic 1H sword (+20 SP)', 'sword_1h', true, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (lleva Sabiduría Forever)', 'Dire Maul North (add Forever Wisdom enchant)', 'offhand'),
    W(17103, 'Hoja mágica de cantoazur', 'Azuresong Mageblade', '60', 'Ambas', 'wp_azuresong_mageblade', 'Núcleo de Magma (espada 1M BiS Mago/Brujo)', 'Molten Core (1H sword BiS Mage/Lock)', 'sword_1h', true, { isRaid: true })
  ]
};

// Druida Equilibrio / Sacerdote Sombras 1M (Daga / Maza 1M + Mano izq. — CERO espadas)
const HYBRID_CASTER_1H_OH_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga 1M inicial)', 'Deadmines (starter 1H dagger)', 'dagger'),
    W(2567, 'Hoja de evocador', 'Evocator\'s Blade', '18', 'Ambas', 'wp_evocators_blade', 'Subasta · daga azul BoE de caster Nv. 18 (+Int)', 'AH BoE blue · Lvl 18 caster dagger (+Int)', 'dagger', false, { boe: true }),
    W(13048, 'Mazo amenazante', 'Looming Gavel', '26', 'Ambas', 'wp_looming_gavel', 'Subasta · maza 1M azul BoE Nv. 26', 'AH BoE blue · Lvl 26 1H mace', 'mace_1h', false, { boe: true })
  ],
  b30: [
    W(7714, 'Daga hipnótica', 'Hypnotic Blade', '34', 'Ambas', 'wp_hypnotic_blade', 'Monasterio Escarlata · Biblioteca (+ orbe mano izq.)', 'SM Library (pair with off-hand orb)', 'dagger'),
    W(8006, 'El Ziggler', 'The Ziggler', '34', 'Ambas', 'wp_the_ziggler', 'Subasta · daga 1M azul BoE económica Nv. 34', 'AH BoE blue · affordable Lvl 34 1H dagger', 'dagger', false, { boe: true }),
    W(9359, 'Lámpara de los Mares del Sur', 'Southsea Lamp', '40', 'Ambas', 'wp_southsea_lamp', 'Subasta · maza 1M azul BoE Nv. 40 (+Int / +Esp)', 'AH BoE blue · Lvl 40 1H mace (+Int/+Spi)', 'mace_1h', false, { boe: true })
  ],
  b45: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga Pre-BiS + orbe)', 'Scholomance (Pre-BiS caster dagger)', 'dagger'),
    W(6660, 'Daga de Julie', 'Julie\'s Dagger', '50', 'Ambas', 'wp_julies_dagger', 'Subasta · daga 1M azul BoE Nv. 50 económica', 'AH BoE blue · affordable Lvl 50 1H dagger', 'dagger', false, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (mano izquierda de poder)', 'Dire Maul North (top off-hand frill)', 'offhand')
  ],
  b60: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga 1M Pre-BiS +30 SP)', 'Scholomance (Pre-BiS 1H dagger +30 SP)', 'dagger'),
    W(2243, 'Mano de Eduardo el Raro', 'Hand of Edward the Odd', '57', 'Ambas', 'wp_edward_the_odd', 'Subasta · maza 1M BoE épica Pre-BiS (casteo instantáneo)', 'AH BoE epic · iconic Pre-BiS 1H caster/healer mace', 'mace_1h', true, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (añade Sabiduría Forever)', 'Dire Maul North (add Forever Wisdom)', 'offhand')
  ]
};

// Chamán Elemental 1M + Escudo (Daga / Maza 1M + Escudo — CERO espadas)
const SHAMAN_ELE_1H_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (daga 1M inicial)', 'Deadmines (starter 1H dagger)', 'dagger'),
    W(2567, 'Hoja de evocador', 'Evocator\'s Blade', '18', 'Ambas', 'wp_evocators_blade', 'Subasta · daga azul BoE de caster Nv. 18 (+Int)', 'AH BoE blue · Lvl 18 caster dagger (+Int)', 'dagger', false, { boe: true }),
    W(6630, 'Rodela de nube de semillas', 'Seedcloud Buckler', '19', 'Ambas', 'wp_seedcloud_buckler', 'Cuevas de los Lamentos (escudo inicial)', 'Wailing Caverns (starter shield)', 'shield')
  ],
  b30: [
    W(7714, 'Daga hipnótica', 'Hypnotic Blade', '34', 'Ambas', 'wp_hypnotic_blade', 'Monasterio Escarlata · Biblioteca (+ escudo)', 'SM Library (pair with shield)', 'dagger'),
    W(8006, 'El Ziggler', 'The Ziggler', '34', 'Ambas', 'wp_the_ziggler', 'Subasta · daga 1M azul BoE económica Nv. 34', 'AH BoE blue · affordable Lvl 34 1H dagger', 'dagger', false, { boe: true }),
    W(7726, 'Égida del Comandante Escarlata', 'Aegis of the Scarlet Commander', '39', 'Ambas', 'wp_aegis_scarlet', 'Monasterio Escarlata · Catedral', 'SM Cathedral (solid mid shield)', 'shield')
  ],
  b45: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga 1M Pre-BiS +30 SP)', 'Scholomance (Pre-BiS 1H dagger +30 SP)', 'dagger'),
    W(6660, 'Daga de Julie', 'Julie\'s Dagger', '50', 'Ambas', 'wp_julies_dagger', 'Subasta · daga 1M azul BoE Nv. 50 económica', 'AH BoE blue · affordable Lvl 50 1H dagger', 'dagger', false, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo sólido)', 'UBRS (solid shield option)', 'shield')
  ],
  b60: [
    W(13964, 'Hoja de bruja', 'Witchblade', '57', 'Ambas', 'wp_witchblade', 'Scholomance (daga 1M Pre-BiS +30 SP)', 'Scholomance (Pre-BiS 1H dagger +30 SP)', 'dagger'),
    W(2243, 'Mano de Eduardo el Raro', 'Hand of Edward the Odd', '57', 'Ambas', 'wp_edward_the_odd', 'Subasta · maza 1M BoE épica Pre-BiS (casteo instantáneo)', 'AH BoE epic · iconic Pre-BiS 1H caster/healer mace', 'mace_1h', true, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (pon +9 Aguante)', 'UBRS (add +9 Stamina)', 'shield')
  ]
};

// Sanadores 1M + Mano izq. (Sacerdote / Druida) vs 1M + Escudo (Chamán / Paladín)
const HEALER_1H_OH_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (1M inicial antes de Nv. 39)', 'Deadmines (starter 1H before Lvl 39)', 'dagger'),
    W(2567, 'Hoja de evocador', 'Evocator\'s Blade', '18', 'Ambas', 'wp_evocators_blade', 'Subasta · daga azul BoE Nv. 18 (+Intelecto)', 'AH BoE blue · Lvl 18 dagger (+Intellect)', 'dagger', false, { boe: true }),
    W(13048, 'Mazo amenazante', 'Looming Gavel', '26', 'Ambas', 'wp_looming_gavel', 'Subasta · maza 1M azul BoE Nv. 26', 'AH BoE blue · solid Lvl 26 1H mace', 'mace_1h', false, { boe: true })
  ],
  b30: [
    W(7714, 'Daga hipnótica', 'Hypnotic Blade', '34', 'Ambas', 'wp_hypnotic_blade', 'Monasterio Escarlata · Biblioteca (alternativa Int/Esp)', 'SM Library (Int/Spi alternative)', 'dagger'),
    W(7721, 'Mano de rectitud', 'Hand of Righteousness', '39', 'Ambas', 'wp_hand_righteousness', 'Monasterio Escarlata · Catedral (maza 1M sanador)', 'SM Cathedral (great 1H healer mace)', 'mace_1h'),
    W(9359, 'Lámpara de los Mares del Sur', 'Southsea Lamp', '40', 'Ambas', 'wp_southsea_lamp', 'Subasta · maza 1M azul BoE Nv. 40 (+Int / +Esp)', 'AH BoE blue · Lvl 40 healer mace (+Int/+Spi)', 'mace_1h', false, { boe: true })
  ],
  b45: [
    W(11923, 'El Martillo de Gracia', 'The Hammer of Grace', '52', 'Ambas', 'wp_hammer_of_grace', 'PRN (Cofre de los Siete · Pre-BiS sanador 1M)', 'BRD Vault (BiS Pre-raid 1H healer mace)', 'mace_1h'),
    W(9359, 'Lámpara de los Mares del Sur', 'Southsea Lamp', '40', 'Ambas', 'wp_southsea_lamp', 'Subasta · maza 1M azul BoE barata si no vas a PRN', 'AH BoE blue · budget healer mace until BRD', 'mace_1h', false, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (mano izquierda de sanación)', 'Dire Maul North (great healer off-hand)', 'offhand')
  ],
  b60: [
    W(11923, 'El Martillo de Gracia', 'The Hammer of Grace', '52', 'Ambas', 'wp_hammer_of_grace', 'PRN (Pre-BiS accesible)', 'BRD (accessible Pre-BiS)', 'mace_1h'),
    W(2243, 'Mano de Eduardo el Raro', 'Hand of Edward the Odd', '57', 'Ambas', 'wp_edward_the_odd', 'Subasta · maza 1M BoE épica Pre-BiS (casteo instantáneo)', 'AH BoE epic · iconic Pre-BiS 1H caster/healer mace', 'mace_1h', true, { boe: true }),
    W(18523, 'Piedra brillantemente resplandeciente', 'Brightly Glowing Stone', '58', 'Ambas', 'wp_brightly_stone', 'La Masacre Norte (añade Espíritu excelente Forever)', 'Dire Maul North (add Forever Excellent Spirit)', 'offhand'),
    W(17105, 'Martillo de piedra áurea', 'Aurastone Hammer', '60', 'Ambas', 'wp_aurastone_hammer', 'Núcleo de Magma (Garr · maza 1M sanador BiS)', 'Molten Core (Garr · epic 1H healer mace)', 'mace_1h', true, { isRaid: true })
  ]
};

const HEALER_1H_SHIELD_W = {
  b18: [
    W(2169, 'Hoja timbre', 'Buzzer Blade', '16', 'Ambas', 'wp_buzzer_blade', 'Minas de la Muerte (1M inicial antes de Nv. 39)', 'Deadmines (starter 1H before Lvl 39)', 'dagger'),
    W(13048, 'Mazo amenazante', 'Looming Gavel', '26', 'Ambas', 'wp_looming_gavel', 'Subasta · maza 1M azul BoE Nv. 26', 'AH BoE blue · solid Lvl 26 1H mace', 'mace_1h', false, { boe: true }),
    W(6630, 'Rodela de nube de semillas', 'Seedcloud Buckler', '19', 'Ambas', 'wp_seedcloud_buckler', 'Cuevas de los Lamentos (escudo inicial)', 'Wailing Caverns (starter shield)', 'shield')
  ],
  b30: [
    W(7721, 'Mano de rectitud', 'Hand of Righteousness', '39', 'Ambas', 'wp_hand_righteousness', 'Monasterio Escarlata · Catedral (maza 1M sanador)', 'SM Cathedral (great 1H healer mace)', 'mace_1h'),
    W(9359, 'Lámpara de los Mares del Sur', 'Southsea Lamp', '40', 'Ambas', 'wp_southsea_lamp', 'Subasta · maza 1M azul BoE Nv. 40 (+Int / +Esp)', 'AH BoE blue · Lvl 40 healer mace (+Int/+Spi)', 'mace_1h', false, { boe: true }),
    W(7726, 'Égida del Comandante Escarlata', 'Aegis of the Scarlet Commander', '39', 'Ambas', 'wp_aegis_scarlet', 'Monasterio Escarlata · Catedral (escudo estrella)', 'SM Cathedral (great shield for Stamina +9)', 'shield')
  ],
  b45: [
    W(11923, 'El Martillo de Gracia', 'The Hammer of Grace', '52', 'Ambas', 'wp_hammer_of_grace', 'PRN (Cofre de los Siete · Pre-BiS sanador 1M)', 'BRD Vault (BiS Pre-raid 1H healer mace)', 'mace_1h'),
    W(9359, 'Lámpara de los Mares del Sur', 'Southsea Lamp', '40', 'Ambas', 'wp_southsea_lamp', 'Subasta · maza 1M azul BoE barata si no vas a PRN', 'AH BoE blue · budget healer mace until BRD', 'mace_1h', false, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo sólido)', 'UBRS (solid shield)', 'shield')
  ],
  b60: [
    W(11923, 'El Martillo de Gracia', 'The Hammer of Grace', '52', 'Ambas', 'wp_hammer_of_grace', 'PRN (Pre-BiS accesible)', 'BRD (accessible Pre-BiS)', 'mace_1h'),
    W(2243, 'Mano de Eduardo el Raro', 'Hand of Edward the Odd', '57', 'Ambas', 'wp_edward_the_odd', 'Subasta · maza 1M BoE épica Pre-BiS (casteo instantáneo)', 'AH BoE epic · iconic Pre-BiS 1H caster/healer mace', 'mace_1h', true, { boe: true }),
    W(12602, 'Deflector dracónico', 'Draconian Deflector', '58', 'Ambas', 'wp_draconian_deflector', 'Cumbre de Roca Negra Sup. (escudo Pre-BiS)', 'UBRS (classic Pre-BiS shield)', 'shield'),
    W(17105, 'Martillo de piedra áurea', 'Aurastone Hammer', '60', 'Ambas', 'wp_aurastone_hammer', 'Núcleo de Magma (Garr · maza 1M sanador BiS)', 'Molten Core (Garr · epic 1H healer mace)', 'mace_1h', true, { isRaid: true })
  ]
};

function mkBrackets(items) {
  return items.map(b => ({
    id: b.id,
    min: b.min,
    max: b.max,
    rangeLabelEs: b.rangeEs,
    rangeLabelEn: b.rangeEn,
    titleEs: b.titleEs,
    titleEn: b.titleEn,
    whyEs: b.whyEs,
    whyEn: b.whyEn,
    isSweetSpot: Boolean(b.sweet),
    weapons: b.weapons,
    eco: b.eco || null,
    best: b.best || null,
    maxEnch: b.maxEnch || null
  }));
}

const mkMode = (key, badgeEs, badgeEn, labelEs, labelEn, hintEs, hintEn, rule, bonusKeys, brackets) => ({
  key, badgeEs, badgeEn, labelEs, labelEn, hintEs, hintEn, rule, bonusKeys, brackets
});

const MELEE_STACK_NOTE = {
  es: 'Convive al 100 % con Piedras de afilar, Contrapesos y Venenos de Pícaro. El encantamiento permanente ocupa un hueco distinto al temporal: puedes llevar Arma ígnea + Veneno instantáneo (o Piedra de afilar) a la vez.',
  en: '100% stacks with Sharpening Stones, Weightstones and Rogue Poisons. Permanent weapon enchants use a separate slot from temporary coatings, so Fiery + Instant Poison (or Stones) stack freely.'
};

const CASTER_STAFF_RULE = {
  es: 'Modo Bastón de 2 manos: convive con Aceite de zahorí/maná e Imbuir escarcha. Ojo: las VARITAS no se pueden encantar. Aquí sí puedes aplicar fórmulas exclusivas 2M (+55 Poder con hechizos / +100 Sanación).',
  en: '2H Staff mode: stacks with Wizard/Mana Oils and Imbue Frost. Note: WANDS cannot be enchanted. This setup unlocks Forever 2H-only enchants (+55 Spell Power / +100 Healing).'
};

const CASTER_1H_RULE = {
  es: 'Modo Arma de 1 mano + Mano izq./Escudo: aquí SOLO muestro fórmulas compatibles con armas de 1 mano (NO compres recetas «2M:», un encantador no puede ponerlas en una daga, maza o espada 1M).',
  en: '1H Weapon + Off-Hand/Shield mode: ONLY 1H-compatible enchants are shown here (do NOT buy "2H:" mats, enchanters cannot apply them to daggers, maces or 1H swords).'
};

// === Builders reutilizables por ranura ===
const hunterRangedBrackets = () => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Arcos y rifles iniciales + Mira de Ingeniería', titleEn: 'Early bows & guns + Engineering Scope',
    whyEs: 'Un arco, rifle o ballesta SOLO acepta Miras de Ingeniería (te la compras hecha en Subasta y la aplicas tú mismo). Cero encantamientos melé aquí.',
    whyEn: 'Bows, guns and crossbows ONLY accept Engineering Scopes (buy finished on AH and self-apply). Zero melee enchants here.',
    weapons: HUNTER_RANGED_W.b18,
    eco: 'scope_crude', best: 'scope_standard', maxEnch: 'scope_accurate'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Arco de buscaverdades + Mira mortal (+5)', titleEn: '★ Sweet Spot · Truthseeker\'s Bow + Deadly Scope (+5)',
    whyEs: 'Estas armas duran 12 a 15 niveles. Mira precisa (+3) sirve desde arma Nv. 20+ y Mira mortal (+5) exige arma Nv. 30+: retorno de oro brutal.',
    whyEn: 'These ranged weapons last 12–15 levels. Accurate (+3) needs weapon Lvl 20+ and Deadly (+5) needs weapon Lvl 30+: massive gold value.',
    weapons: HUNTER_RANGED_W.b30,
    eco: 'scope_standard', best: 'scope_accurate', maxEnch: 'scope_deadly'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Buscasangre / Cuervo Negro + Mira de francotirador (+7)', titleEn: 'Bloodseeker / Blackcrow + Sniper Scope (+7)',
    whyEs: 'Buscasangre (misión Valle de Alterac al 51) te dura semanas. Ponle Mira mortal (+5) para ahorrar o Mira de francotirador (+7) directo.',
    whyEn: 'Bloodseeker (Lvl 51 AV quest) lasts weeks. Run Deadly (+5) on a budget or Sniper Scope (+7) right away.',
    weapons: HUNTER_RANGED_W.b45,
    eco: 'scope_accurate', best: 'scope_deadly', maxEnch: 'scope_sniper'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Endgame · Rhok\'delar + Accurascope (+3 % golpe)', titleEn: 'Endgame · Rhok\'delar + Biznicks (+3% Hit)',
    whyEs: 'En bandas Nv. 60, Accurascope de Biznicks (+3 % golpe a distancia) es el estándar definitivo sobre Rhok\'delar o Marca de artillero.',
    whyEn: 'At Lvl 60 raids, Biznicks 247x128 (+3% ranged Hit) is the undisputed BiS scope for Rhok\'delar or Striker\'s Mark.',
    weapons: HUNTER_RANGED_W.b60,
    eco: 'scope_deadly', best: 'scope_sniper', maxEnch: 'scope_biznicks'
  }
]);

const hunterStat2hBrackets = () => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Back Stat-Stick 2M · Ahorra antes de Nv. 30', titleEn: '2H Back Stat-Stick · Save before Lvl 30',
    whyEs: 'Este arma va colgada en tu espalda mientras disparas. Solo le sirve Agilidad fija (NO daño ni procs melé). Mejor pon primero Mira en tu arco y Botas +8 %.',
    whyEn: 'This weapon sits on your back while you shoot. Only flat Agility helps ranged shots (NO melee procs or damage). Prioritize your bow Scope and Boots +8% first.',
    weapons: HUNTER_STAT2H_W.b18,
    eco: 'save_gold_statstick', best: 'lesser_agility_2h', maxEnch: 'agility_2h'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · 2M: Agilidad inferior (+15) barato', titleEn: '★ Sweet Spot · Cheap 2H Lesser Agility (+15)',
    whyEs: 'En WoW Forever, 2M: Agilidad inferior (+15 Agilidad) cuesta muy poco oro y suma +30 poder de ataque a distancia y crítico en todos tus disparos.',
    whyEn: 'In WoW Forever, 2H Lesser Agility (+15 Agility) is super affordable and gives +30 ranged AP plus crit on every shot.',
    weapons: HUNTER_STAT2H_W.b30,
    eco: 'save_gold_statstick', best: 'lesser_agility_2h', maxEnch: 'agility_2h'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pacificadora / Hoja bárbara · +15 o +25 Agilidad', titleEn: 'Peacemaker / Barbarous Blade · +15 or +25 Agility',
    whyEs: 'Cuando consigas lanza o espada 2M que te dure hasta bandas, salta de +15 Agilidad inferior a +25 Agilidad de Fauces de Madera.',
    whyEn: 'Once you grab a polearm or 2H sword lasting into raids, step up from +15 Lesser Agility to +25 Agility.',
    weapons: HUNTER_STAT2H_W.b45,
    eco: 'save_gold_statstick', best: 'lesser_agility_2h', maxEnch: 'agility_2h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Endgame 2M · +25 Agilidad en Lok\'delar / Hoja bárbara', titleEn: 'Endgame 2H · +25 Agility on Lok\'delar / Barbarous Blade',
    whyEs: 'Solo existen dos encantamientos de Agilidad útiles para 2M en Forever: +15 (económico) y +25 (máximo poder 2M). Si buscas +30 total, cambia a Doble Arma 1M arriba.',
    whyEn: 'Only two Agility enchants exist for 2H weapons in Forever: +15 (budget) and +25 (max 2H). For +30 total, switch to Dual-Wield 1H above.',
    weapons: HUNTER_STAT2H_W.b60,
    eco: 'lesser_agility_2h', best: 'agility_2h'
  }
]);

const hunterStatDwBrackets = () => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Doble Arma 1M · Ahorra oro (usa 2M +15 si quieres algo barato)', titleEn: 'Dual 1H · Save gold (use 2H +15 for cheap stats)',
    whyEs: 'Encantar dos armas 1M con +15 Agilidad sale carísimo antes de Nv. 50. Si ya llevas dos armas en la espalda, espera al menos a armas azules de Nv. 55+.',
    whyEn: 'Enchanting two 1H weapons with +15 Agility is very expensive before Lvl 50. Wait for Lvl 55+ blue stat-sticks first.',
    weapons: HUNTER_STATDW_W.b18,
    eco: 'save_gold_statstick', best: 'agility_1h', maxEnch: 'agility_1h_dual'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Consejo de oro · 2M (+15) rinde más antes del 50', titleEn: '★ Gold Tip · 2H (+15) beats DW cost before 50',
    whyEs: 'Las hachas/espadas 1M cambian rápido. Solo pon +15 Agilidad en 1M si ya llevas un arma muy duradera como Potencia del hipogrifo.',
    whyEn: 'Mid-level 1H weapons swap often. Only apply 1H +15 Agility to long-lasting keepers like Force of the Hippogryph.',
    weapons: HUNTER_STATDW_W.b30,
    eco: 'save_gold_statstick', best: 'agility_1h', maxEnch: 'agility_1h_dual'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Hachuela cortahuesos · Rumbo a +30 Agilidad', titleEn: 'Bone Slicing Hatchet · Road to +30 Agility',
    whyEs: 'Empieza encantando tu primera Hachuela cortahuesos con +15 Agilidad, y añade la segunda en Nv. 57+ para alcanzar +30 total.',
    whyEn: 'Enchant your first Bone Slicing Hatchet with +15 Agility, then add the second at 57+ for +30 total.',
    weapons: HUNTER_STATDW_W.b45,
    eco: 'save_gold_statstick', best: 'agility_1h', maxEnch: 'agility_1h_dual'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Endgame · Doble +15 Agilidad (+30 total pasivo)', titleEn: 'Endgame · Dual +15 Agility (+30 passive total)',
    whyEs: 'Techo máximo para Cazador a distancia: dos armas de 1 mano con +15 Agilidad cada una (+30 Agilidad = +60 AP a distancia y crítico, supera al +25 de 2M).',
    whyEn: 'Absolute stat-stick ceiling for Hunters: two 1H weapons with +15 Agility each (+30 Agi = +60 ranged AP & crit, beating 2H +25).',
    weapons: HUNTER_STATDW_W.b60,
    eco: 'agility_1h', best: 'agility_1h_dual'
  }
]);

const makeHunterModes = (specNoteEs, specNoteEn) => ({
  defaultMode: 'ranged',
  modes: {
    ranged: mkMode(
      'ranged',
      '🎯 ARMA PRINCIPAL', '🎯 MAIN WEAPON',
      'Arco / Rifle / Ballesta', 'Bow / Gun / Crossbow',
      'Solo Miras de Ingeniería (cero encantamientos melé)', 'Engineering Scopes only (zero melee enchants)',
      { es: specNoteEs, en: specNoteEn },
      ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
      hunterRangedBrackets()
    ),
    stat_2h: mkMode(
      'stat_2h',
      '🪓 ESPALDA · 2M', '🪓 BACK · 2H',
      'Arma 2M en la espalda', '2H Back Stat-Stick',
      'Bastón / Lanza / Espada 2M (+Agilidad pasiva al disparar)', 'Staff / Polearm / 2H Sword (+passive Agility while shooting)',
      {
        es: '¿Qué es un Stat-Stick? Es el arma 2M que llevas colgada en la espalda MIENTRAS disparas tu arco. Sus estadísticas fijas (+15 o +25 Agilidad) SÍ suben el daño y crítico de tus flechas, pero Golpeo, Arma ígnea o Cruzado NO hacen nada a distancia.',
        en: 'What is a Stat-Stick? It is the 2H weapon worn on your back WHILE you shoot your bow. Flat stats (+15 / +25 Agility) DO buff your bow damage and crit, whereas Striking, Fiery or Crusader add zero ranged damage.'
      },
      ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
      hunterStat2hBrackets()
    ),
    stat_dw: mkMode(
      'stat_dw',
      '🗡🗡 ESPALDA · 2× 1M', '🗡🗡 BACK · DUAL 1H',
      'Doble Arma 1M en la espalda', 'Dual-Wield 1H Stat-Sticks',
      '2 Hachas / Espadas / Dagas (hasta +30 Agilidad pasiva)', '2 Axes / Swords / Daggers (up to +30 passive Agility)',
      {
        es: 'Doble Arma 1M en la espalda (Nv. 55–60): es el máximo techo del Cazador porque puedes poner +15 Agilidad en cada arma (+30 Agilidad total vs +25 de una 2M). Jamás pongas procs melé aquí.',
        en: 'Dual-Wield 1H back sticks (Lvl 55–60): highest stat ceiling for Hunters because two +15 Agility enchants total +30 Agility (beating 2H +25). Skip all melee procs.'
      },
      ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
      hunterStatDwBrackets()
    )
  }
});

const melee1hBrackets = (wSet, isDaggers = false) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: isDaggers ? 'Dagas iniciales · Solo en azules que duren' : 'Opcional · Solo en armas azules que duren',
    titleEn: isDaggers ? 'Starter daggers · Blue keepers only' : 'Optional · Only on long-lasting blues',
    whyEs: 'No gastes oro en verdes que cambias en 2 niveles. Solo encanta joyas duraderas (Hoja de asesino, Púa cruel o Espada de ala).',
    whyEn: 'Skip green weapons replaced in 2 levels. Only enchant long-lasting blues like Assassin\'s Blade, Cruel Barb or Wingblade.',
    weapons: wSet.b18,
    eco: 'lesser_striking', best: 'fiery_weapon', maxEnch: 'lifestealing'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Aquí SÍ compensa encantar', titleEn: '★ Sweet Spot · Prime time to enchant',
    whyEs: 'Las armas azules del 30 al 44 duran 10 a 15 niveles. Arma ígnea pide la mitad de fragmentos en Forever y vuela tu daño por segundo.',
    whyEn: 'Lvl 30–44 blues last 10–15 levels. Fiery Weapon halves shard cost in Forever and shreds mobs.',
    weapons: wSet.b30,
    eco: 'striking', best: 'fiery_weapon', maxEnch: 'crusader'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: isDaggers ? 'Cortapalos de barman · +5 daño plano o Cruzado' : 'Inversión seria · Zumbaespada y Pre-60',
    titleEn: isDaggers ? 'Barman Shanker · +5 flat dmg or Crusader' : 'Big Investment · Thrash Blade & Pre-60',
    whyEs: isDaggers
      ? 'En dagas para Puñalada/Emboscada, Golpeo excelente (+5 daño plano) multiplica el daño directo de tu golpe en mano derecha, con +15 Agilidad en mano izquierda.'
      : 'Zumbaespada (Maraudon) te acompaña casi hasta Nv. 60. Cruzado en mano principal y +15 Agilidad en mano izquierda.',
    whyEn: isDaggers
      ? 'On Backstab/Ambush daggers, Superior Striking (+5 flat dmg) scales your opener multiplier on MH, paired with +15 Agility on OH.'
      : 'Thrash Blade (Maraudon) lasts into Lvl 60. Crusader on main-hand and +15 Agility on off-hand.',
    weapons: wSet.b45,
    eco: isDaggers ? 'superior_striking' : 'fiery_weapon', best: 'crusader', maxEnch: 'agility_1h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: isDaggers ? 'Bandas Nv. 60 · Dagas (+5 plano / Cruzado / +15 Agi)' : 'Pre-BiS y Bandas · Rendimiento definitivo',
    titleEn: isDaggers ? 'Lvl 60 Raids · Daggers (+5 flat / Crusader / +15 Agi)' : 'Pre-BiS & Raids · Endgame setup',
    whyEs: isDaggers
      ? 'Hoja de Perdición con +5 daño plano (Golpeo excelente) o Cruzado, y Diente de can del Núcleo con +15 Agilidad fija.'
      : 'Mano principal con Cruzado (+100 Fuerza) y mano secundaria con +15 Agilidad fija (o doble Cruzado en Guerrero Furia).',
    whyEn: isDaggers
      ? 'Perdition\'s Blade with +5 flat (Superior Striking) or Crusader, and Core Hound Tooth with +15 flat Agility.'
      : 'Main-hand Crusader (+100 Strength proc) paired with +15 Agility off-hand (or double Crusader on Fury Warrior).',
    weapons: wSet.b60,
    eco: isDaggers ? 'superior_striking' : 'fiery_weapon', best: 'crusader', maxEnch: 'agility_1h'
  }
]);

const melee2hBrackets = (wSet) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Armas de 2 manos iniciales (Nv. 13–20)', titleEn: 'Starter 2H milestones (Lvl 13–20)',
    whyEs: 'Si consigues una 2M azul de las nuevas mazmorras o misión de clase, Golpeo inferior barato o Arma ígnea te disparan hasta el Nv. 30.',
    whyEn: 'On a long-lasting starter 2H blue, cheap Lesser Striking or Fiery Weapon carries you smoothly to Lvl 30.',
    weapons: wSet.b18,
    eco: 'lesser_striking', best: 'fiery_weapon', maxEnch: 'lifestealing'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Armas 2M que duran 12–15 niveles', titleEn: '★ Sweet Spot · 2H weapons lasting 12–15 levels',
    whyEs: 'Buen momento para invertir en tu hacha o maza lenta. 2M: Fuerza inferior (+15) es ganga de Forever, Arma ígnea es calidad-precio rey y Cruzado el techo.',
    whyEn: 'Prime bracket to invest in a slow 2H axe or mace. 2H Lesser Strength (+15) is a Forever bargain, Fiery is top value and Crusader is peak power.',
    weapons: wSet.b30,
    eco: 'lesser_strength_2h', best: 'fiery_weapon', maxEnch: 'crusader'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Transición a Nv. 60 · Golpe pesado 2M', titleEn: 'Transition to 60 · Heavy 2H',
    whyEs: '2M: Fuerza inferior (+15) es la ganga real si todavía ahorras oro, o salta directo a Cruzado en tu arma de nivel 55+.',
    whyEn: '2H Lesser Strength (+15) is the true bargain while saving gold, or jump straight to Crusader on your Lvl 55+ weapon.',
    weapons: wSet.b45,
    eco: 'lesser_strength_2h', best: 'crusader', maxEnch: 'agility_2h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Pre-BiS y Bandas · 2 Manos definitivo', titleEn: 'Pre-BiS & Raids · Endgame 2H',
    whyEs: 'Cruzado (+100 Fuerza y cura) es el rey absoluto en 2 manos (+25 Agilidad como alternativa fija de crítico).',
    whyEn: 'Crusader (+100 Strength & heal) is undisputed BiS on 2H melee weapons (+25 Agility as flat crit option).',
    weapons: wSet.b60,
    eco: 'lesser_strength_2h', best: 'crusader', maxEnch: 'agility_2h'
  }
]);

const tank1hBrackets = (w60) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Opcional · Recuperación para aguante frontal', titleEn: 'Optional · Recovery for frontline sustain',
    whyEs: 'Tanqueando recibes esquivas y paradas de frente todo el rato: aquí Recuperación SÍ brilla para curarte 5 % HP.',
    whyEn: 'Tanking face-to-face triggers constant dodges and parries, making Recovery shine with 5% max HP heals.',
    weapons: TANK_1H_W.b18,
    eco: 'lesser_striking', best: 'recovery', maxEnch: 'fiery_weapon'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Amenaza y curación en mazmorras', titleEn: '★ Sweet Spot · Dungeon threat & sustain',
    whyEs: 'Recuperación (exclusivo de Forever para tanques) cura 5 % HP cuando te esquivan o paran de frente. Arma ígnea suma amenaza inicial enorme.',
    whyEn: 'Recovery (Forever tank sustain) heals 5% max HP on every front dodge/parry. Fiery Weapon gives huge snap threat.',
    weapons: TANK_1H_W.b30,
    eco: 'striking', best: 'recovery', maxEnch: 'fiery_weapon'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Transición a bandas · Zumbaespada 1M', titleEn: 'Pre-raid climb · Thrash Blade 1H',
    whyEs: 'Zumbaespada con Cruzado genera ira/amenaza enorme y te cura durante cada pelea.',
    whyEn: 'Thrash Blade with Crusader fuels massive threat and steady self-healing across every boss.',
    weapons: TANK_1H_W.b45,
    eco: 'greater_striking', best: 'crusader', maxEnch: 'lifestealing'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Tanque Endgame · 1M + Escudo definitivo', titleEn: 'Endgame Tank · BiS 1H + Shield',
    whyEs: 'Cruzado en tu espada/maza 1M para amenaza. En escudo: Aguante superior (+9) para jefes o Punta de torio para pulls grandes.',
    whyEn: 'Crusader on your 1H tank weapon for threat. Shield: Greater Stamina (+9) for bosses or Thorium Spike for AoE pulls.',
    weapons: w60,
    eco: 'fiery_weapon', best: 'crusader', maxEnch: 'agility_1h'
  }
]);

const feral2hBrackets = (wSet = FERAL_CAT_2H_W) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Gato / Oso · Bastón inicial + Contrapeso', titleEn: 'Cat / Bear · Starter Staff + Counterweight',
    whyEs: 'En WoW Forever las formas de Gato y Oso SÍ aprovechan el DPS de arma, los stats y los procs. Contrapeso de hierro (+3 % vel.) vale monedas.',
    whyEn: 'In WoW Forever, Cat and Bear forms DO benefit from weapon DPS, stats and procs. Iron Counterweight (+3% haste) is dirt cheap.',
    weapons: wSet.b18,
    eco: 'lesser_striking', best: 'iron_counterweight', maxEnch: 'fiery_weapon'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Contrapeso / +15 Agi / Arma ígnea', titleEn: '★ Sweet Spot · Counterweight / +15 Agi / Fiery',
    whyEs: 'Demoledor manual de masas (Gnomeregan) con Contrapeso (+3 % vel.) o 2M: Agilidad inferior (+15) te vuela el DPS.',
    whyEn: 'Manual Crowd Pummeler (Gnomeregan) with Counterweight (+3% haste) or 2H Lesser Agility (+15) shreds mobs.',
    weapons: wSet.b30,
    eco: 'iron_counterweight', best: 'lesser_agility_2h', maxEnch: 'fiery_weapon'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: wSet === FERAL_BEAR_2H_W ? 'Oso Tanque · Bastón del Guardián / Maza inflexible' : 'Gato DPS · Rama del Árbol / Triturahuesos',
    titleEn: wSet === FERAL_BEAR_2H_W ? 'Bear Tank · Warden Staff / Unyielding Maul' : 'Cat DPS · Twig of the World Tree / Bonecrusher',
    whyEs: 'En Oso o Gato en Forever, Cruzado (+100 Fuerza y cura) ya funciona transformado y compite directo con +25 Agilidad.',
    whyEn: 'In WoW Forever, Crusader (+100 Str + heal) works while shapeshifted and outscales flat stats for DPS.',
    weapons: wSet.b45,
    eco: 'iron_counterweight', best: 'agility_2h', maxEnch: 'crusader'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: wSet === FERAL_BEAR_2H_W ? 'Pre-BiS Oso · Mitigación y amenaza 2M' : 'Pre-BiS Gato · Máximo daño en forma 2M',
    titleEn: wSet === FERAL_BEAR_2H_W ? 'Pre-BiS Bear · 2H Mitigation & Threat' : 'Pre-BiS Cat · 2H Max Form DPS',
    whyEs: 'Al funcionar los procs en forma animal en Forever, Cruzado (+100 Fuerza) es el máximo poder para Gato y Oso amenaza, con +25 Agilidad como opción fija.',
    whyEn: 'Because procs function in animal forms on Forever, Crusader (+100 Str) is peak BiS for Cat DPS and Bear threat, with +25 Agility for mitigation.',
    weapons: wSet.b60,
    eco: 'iron_counterweight', best: 'crusader', maxEnch: 'agility_2h'
  }
]);

const feral1hBrackets = () => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Maza o daga 1M (sin Contrapeso 2M)', titleEn: '1H mace or dagger (no 2H Counterweight)',
    whyEs: 'El Contrapeso de hierro (+3 %) solo va en armas de 2 manos. Con maza o daga 1M usa Golpeo inferior o Arma ígnea.',
    whyEn: 'Iron Counterweight (+3%) only fits 2H weapons. On a 1H mace or dagger use Lesser Striking or Fiery Weapon.',
    weapons: FERAL_1H_W.b18,
    eco: 'lesser_striking', best: 'fiery_weapon', maxEnch: 'lifestealing'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Arma ígnea o Cruzado en 1M', titleEn: '★ Sweet Spot · Fiery or Crusader on 1H',
    whyEs: 'Mazo amenazante o Daga de ira fría aprovechan Arma ígnea y Cruzado en forma animal (regla verificada de WoW Forever).',
    whyEn: 'Looming Gavel or Coldrage Dagger benefit from Fiery Weapon and Crusader in animal forms (verified WoW Forever rule).',
    weapons: FERAL_1H_W.b30,
    eco: 'striking', best: 'fiery_weapon', maxEnch: 'crusader'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Puñal / Maza desgastada · +15 Agi o Cruzado', titleEn: 'Dirk / Timeworn Mace · +15 Agi or Crusader',
    whyEs: 'Combina tu maza 1M con mano izquierda de aguante/armadura. Usa +15 Agilidad para Oso o Cruzado para Gato.',
    whyEn: 'Pair your 1H mace with a mitigation off-hand. Run +15 Agility for Bear or Crusader for Cat.',
    weapons: FERAL_1H_W.b45,
    eco: 'greater_striking', best: 'agility_1h', maxEnch: 'crusader'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Endgame 1M · Cruzado o +15 Agilidad', titleEn: 'Endgame 1H · Crusader or +15 Agility',
    whyEs: 'Cruzado (+100 Fuerza) para amenaza/daño explosivo, +15 Agilidad fija para esquiva y armadura en Oso.',
    whyEn: 'Crusader (+100 Strength) for burst threat/DPS, flat +15 Agility for Bear dodge and armor.',
    weapons: FERAL_1H_W.b60,
    eco: 'agility_1h', best: 'crusader', maxEnch: 'strength_1h'
  }
]);

const casterDirectStaffBrackets = (w60, isFrost = false) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Bastón inicial · Intelecto o Revelación', titleEn: 'Starter staff · Intellect or Revelation',
    whyEs: 'En bastón 2M puedes empezar con Intelecto inferior (+3) baratísimo, o saltar a Revelación si ya tienes Media Luna o Páramos de Poniente.',
    whyEn: 'On a 2H staff start with dirt-cheap Lesser Intellect (+3), or grab Revelation on Crescent Staff / Staff of Westfall.',
    weapons: STAFF_W.b18,
    eco: 'lesser_intellect_2h', best: 'revelation', maxEnch: 'spell_power'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Vara ilusoria + Revelación', titleEn: '★ Sweet Spot · Illusionary Rod + Revelation',
    whyEs: 'Vara ilusoria (Monasterio Escarlata) dura 15 niveles. Revelación (exclusivo de Forever) te regala críticos del 100 % gratis.',
    whyEn: 'Illusionary Rod (SM Library) lasts 15 levels. Forever\'s Revelation grants free guaranteed 100% crit procs.',
    weapons: STAFF_W.b30,
    eco: isFrost ? 'winters_might' : 'lesser_intellect_2h', best: 'revelation', maxEnch: 'spell_power'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pre-BiS Bastón · Rumbo a +55 Poder con hechizos', titleEn: 'Pre-BiS Staff · Road to +55 Spell Power',
    whyEs: 'Aquí sí desbloqueas la ventaja real del bastón de 2 manos en Forever: 2M: Poder con hechizos (+55 daño).',
    whyEn: 'This is where 2H staves shine in Forever: Mighty Spell Power (+55 SP) dominates 1H enchants.',
    weapons: STAFF_W.b45,
    eco: 'revelation', best: 'spell_power', maxEnch: 'mighty_spell_power_2h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Bandas Nv. 60 · 2M: Poder con hechizos (+55)', titleEn: 'Lvl 60 Raids · 2H: Mighty Spell Power (+55)',
    whyEs: 'En bastón 2M, 2M: Poder con hechizos (+55) es el máximo techo absoluto de DPS en WoW Forever.',
    whyEn: 'On a 2H staff, Mighty Spell Power (+55 SP) is the undisputed caster DPS ceiling in WoW Forever.',
    weapons: w60,
    eco: 'revelation', best: 'spell_power', maxEnch: 'mighty_spell_power_2h'
  }
]);

const casterDirect1hBrackets = (wSet, isFrost = false) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Arma 1M inicial · Solo fórmulas compatibles con 1M', titleEn: 'Early 1H · Strictly 1H-compatible enchants',
    whyEs: 'Intelecto inferior (+3) es SOLO de bastón 2M. En 1M ahorra oro para Botas +8 % o salta directo a Revelación.',
    whyEn: 'Lesser Intellect (+3) is 2H-staff only. On 1H save gold for Boots +8% or jump straight to Revelation.',
    weapons: wSet.b18,
    eco: 'save_gold_1h_caster', best: 'revelation', maxEnch: isFrost ? 'winters_might' : 'spell_power'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Daga hipnótica + Revelación (1M)', titleEn: '★ Sweet Spot · Hypnotic Blade + Revelation (1H)',
    whyEs: 'Daga hipnótica (Monasterio Escarlata) lleva Revelación sin problema y dura 15 niveles junto a un buen orbe o escudo.',
    whyEn: 'Hypnotic Blade (SM Library) runs Revelation cleanly for 15 levels paired with a strong off-hand or shield.',
    weapons: wSet.b30,
    eco: isFrost ? 'winters_might' : 'save_gold_1h_caster', best: 'revelation', maxEnch: 'spell_power'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pre-BiS 1M · Poder con hechizos (+30)', titleEn: 'Pre-BiS 1H · Spell Power (+30)',
    whyEs: 'En armas 1M el máximo es +30 Poder con hechizos (NO compres la receta «2M: +55 SP» porque no cabe en 1M).',
    whyEn: 'The 1H ceiling is +30 Spell Power (do NOT buy "2H: +55 SP" mats for a 1H dagger, sword or mace).',
    weapons: wSet.b45,
    eco: 'revelation', best: 'spell_power', maxEnch: 'mighty_intellect'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Bandas Nv. 60 · +30 Poder con hechizos (1M)', titleEn: 'Lvl 60 Raids · +30 Spell Power (1H)',
    whyEs: 'Poder con hechizos (+30) es el BiS en 1M. Combínalo con Sabiduría en tu objeto de mano izquierda (si usas orbe/tomo).',
    whyEn: 'Spell Power (+30) is 1H BiS. Pair with Wisdom on your off-hand item (if using an orb/tome).',
    weapons: wSet.b60,
    eco: 'revelation', best: 'spell_power', maxEnch: 'mighty_intellect'
  }
]);

const casterDotStaffBrackets = (w60) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Bastón inicial · Cero paradas con Espíritu', titleEn: 'Starter staff · Zero-downtime Spirit',
    whyEs: 'Los DoTs periódicos NO activan Revelación, pero tu Transfusión (de vida o de espíritu) SÍ escala con Espíritu. Perspicacia te llena el maná.',
    whyEn: 'Periodic DoTs DO NOT trigger Revelation, while Life Tap / Spirit Tap scale hard with Spirit. Insight keeps mana full while leveling.',
    weapons: STAFF_W.b18,
    eco: 'lesser_intellect_2h', best: 'insight', maxEnch: 'spell_power'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Vara ilusoria + Perspicacia', titleEn: '★ Sweet Spot · Illusionary Rod + Insight',
    whyEs: 'Perspicacia (+100 % Espíritu 10 s) brilla mientras encadenas DoTs sin beber agua. Al 50+ pasarás a Poder con hechizos.',
    whyEn: 'Insight (+100% Spirit for 10s) shines while chain-pulling with DoTs and zero drinking. Transition to Spell Power at 50+.',
    weapons: STAFF_W.b30,
    eco: 'lesser_intellect_2h', best: 'insight', maxEnch: 'spell_power'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pre-BiS Bastón · Salto a +55 Poder con hechizos (2M)', titleEn: 'Pre-BiS Staff · Move to +55 Spell Power (2H)',
    whyEs: 'En bastón 2M, 2M: Poder con hechizos (+55) supera por muchísimo al +30 de 1M.',
    whyEn: 'On a 2H staff, Mighty Spell Power (+55 SP) vastly beats 1H +30 SP.',
    weapons: STAFF_W.b45,
    eco: 'insight', best: 'spell_power', maxEnch: 'mighty_spell_power_2h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Bandas Nv. 60 · 2M: Poder con hechizos (+55)', titleEn: 'Lvl 60 Raids · 2H: Mighty Spell Power (+55)',
    whyEs: 'En Anatema o Bastón de dominancia, 2M: Poder con hechizos (+55) es el máximo poder indiscutible en WoW Forever.',
    whyEn: 'On Anathema or Staff of Dominance, Mighty Spell Power (+55 SP) is the undisputed Forever ceiling.',
    weapons: w60,
    eco: 'insight', best: 'spell_power', maxEnch: 'mighty_spell_power_2h'
  }
]);

const casterDot1hBrackets = (wSet) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Arma 1M inicial · Solo fórmulas de 1M', titleEn: 'Early 1H · Strictly 1H-compatible',
    whyEs: 'Perspicacia SÍ funciona en armas 1M (Intelecto inferior +3 es solo de bastón). Si aún ahorras, prioriza Botas +8 %.',
    whyEn: 'Insight works cleanly on 1H weapons (Lesser Intellect +3 is staff-only). If saving, prioritize Boots +8% first.',
    weapons: wSet.b18,
    eco: 'save_gold_1h_caster', best: 'insight', maxEnch: 'spell_power'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Daga hipnótica + Perspicacia (1M)', titleEn: '★ Sweet Spot · Hypnotic Blade + Insight (1H)',
    whyEs: 'Perspicacia (+100 % Espíritu) mantiene tu maná infinito encadenando DoTs con Transfusión.',
    whyEn: 'Insight (+100% Spirit) gives near-infinite mana chaining DoTs with Life/Spirit Tap.',
    weapons: wSet.b30,
    eco: 'save_gold_1h_caster', best: 'insight', maxEnch: 'spell_power'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pre-BiS 1M · +30 Poder con hechizos', titleEn: 'Pre-BiS 1H · +30 Spell Power',
    whyEs: 'En armas 1M el techo de daño es +30 Poder con hechizos (NO compres recetas «2M: +55 SP»).',
    whyEn: 'On 1H weapons the DPS ceiling is +30 Spell Power (skip "2H: +55 SP").',
    weapons: wSet.b45,
    eco: 'insight', best: 'spell_power', maxEnch: 'mighty_intellect'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Bandas Nv. 60 · +30 Poder con hechizos (1M)', titleEn: 'Lvl 60 Raids · +30 Spell Power (1H)',
    whyEs: 'Hoja mágica o Hoja de bruja con +30 SP + Sabiduría en tu mano izquierda.',
    whyEn: 'Mageblade or Witchblade with +30 SP + Wisdom on your off-hand.',
    weapons: wSet.b60,
    eco: 'insight', best: 'spell_power', maxEnch: 'mighty_intellect'
  }
]);

const healerStaffBrackets = (w60) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: 'Bastón inicial · Intelecto o Perspicacia', titleEn: 'Starter staff · Intellect or Insight',
    whyEs: 'Prioriza Botas (+8 %) y buena varita. En bastón usa Intelecto inferior (+3) o Perspicacia para mazmorras.',
    whyEn: 'Prioritize Boots (+8%) and a strong wand. On a blue staff grab Lesser Intellect (+3) or Insight.',
    weapons: STAFF_W.b18,
    eco: 'lesser_intellect_2h', best: 'insight', maxEnch: 'mighty_spirit'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Perspicacia (+100 % Espíritu)', titleEn: '★ Sweet Spot · Insight (+100% Spirit)',
    whyEs: 'Perspicacia duplica tu Espíritu 10 s y convierte Vara ilusoria en una batería de maná en mazmorras.',
    whyEn: 'Insight doubles your Spirit for 10s, turning Illusionary Rod into a dungeon mana battery.',
    weapons: STAFF_W.b30,
    eco: 'lesser_intellect_2h', best: 'insight', maxEnch: 'mighty_spirit'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'Pre-BiS Bastón · Rumbo a +100 Sanación (2M)', titleEn: 'Pre-BiS Staff · Road to +100 Healing (2H)',
    whyEs: 'Con Vara de los ogros magos (2M), el techo de Forever es 2M: Sanación poderosa (+100 san.).',
    whyEn: 'On Rod of the Ogre Magi (2H), Forever\'s ceiling is Mighty Healing (+100 heal).',
    weapons: STAFF_W.b45,
    eco: 'insight', best: 'healing_power', maxEnch: 'mighty_healing_power_2h'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: 'Endgame Bastón · 2M: Sanación poderosa (+100)', titleEn: 'Endgame Staff · 2H: Mighty Healing (+100)',
    whyEs: 'Sobre Bendición o Bastón de dominancia, 2M: Sanación poderosa (+100 san. / +34 daño) es el techo máximo en Forever.',
    whyEn: 'On Benediction or Staff of Dominance, Mighty Healing (+100 heal / +34 dmg) is the absolute Forever ceiling.',
    weapons: w60,
    eco: 'mighty_spirit', best: 'healing_power', maxEnch: 'mighty_healing_power_2h'
  }
]);

const healer1hBrackets = (wSet, isShield = false) => mkBrackets([
  {
    id: '18-29', min: 18, max: 29, rangeEs: 'Nv. 18–29', rangeEn: 'Lvl 18–29',
    titleEs: isShield ? '1M + Escudo · Ahorra hasta Monasterio' : '1M + Mano izq. · Ahorra hasta Monasterio',
    titleEn: isShield ? '1H + Shield · Save until Scarlet Monastery' : '1H + Off-Hand · Save until Scarlet Monastery',
    whyEs: 'Ahorra oro hasta sacar Mano de rectitud en Monasterio Escarlata, o pon Perspicacia si vas a usar la maza muchos niveles.',
    whyEn: 'Save gold until grabbing Hand of Righteousness in SM, or run Insight on a long-lasting blue.',
    weapons: wSet.b18,
    eco: 'save_gold_1h_caster', best: 'insight', maxEnch: 'mighty_spirit'
  },
  {
    id: '30-44', min: 30, max: 44, rangeEs: 'Nv. 30–44', rangeEn: 'Lvl 30–44', sweet: true,
    titleEs: '★ Punto dulce · Mano de rectitud + Perspicacia (1M)', titleEn: '★ Sweet Spot · Hand of Righteousness + Insight (1H)',
    whyEs: 'Perspicacia (+100 % Espíritu) corta casi por completo las paradas a beber agua. +22 Espíritu es el puente hacia bandas.',
    whyEn: 'Insight (+100% Spirit) slashes drinking downtime. +22 Spirit bridges straight to raiding.',
    weapons: wSet.b30,
    eco: 'save_gold_1h_caster', best: 'insight', maxEnch: 'mighty_spirit'
  },
  {
    id: '45-54', min: 45, max: 54, rangeEs: 'Nv. 45–54', rangeEn: 'Lvl 45–54',
    titleEs: 'El Martillo de Gracia · +55 Sanación (1M)', titleEn: 'The Hammer of Grace · +55 Healing (1H)',
    whyEs: 'Martillo de Gracia (PRN) te acompaña hasta bandas. En 1M el máximo de curación es +55 Sanación (NO compres «2M: +100»).',
    whyEn: 'Hammer of Grace (BRD) lasts right into raids. On 1H the ceiling is +55 Healing (skip "2H: +100").',
    weapons: wSet.b45,
    eco: 'insight', best: 'mighty_spirit', maxEnch: 'healing_power'
  },
  {
    id: '55-60', min: 55, max: 60, rangeEs: 'Nv. 55–60', rangeEn: 'Lvl 55–60',
    titleEs: isShield ? 'Bandas Nv. 60 · +55 Sanación (1M) + Escudo' : 'Bandas Nv. 60 · +55 Sanación (1M) + Orbe',
    titleEn: isShield ? 'Lvl 60 Raids · +55 Healing (1H) + Shield' : 'Lvl 60 Raids · +55 Healing (1H) + Off-Hand',
    whyEs: isShield
      ? 'Martillo de piedra áurea con +55 Poder de sanación más +9 Aguante en tu escudo.'
      : 'Martillo de piedra áurea con +55 Poder de sanación más Espíritu excelente (+12) en tu mano izquierda.',
    whyEn: isShield
      ? 'Aurastone Hammer with +55 Healing Power plus +9 Stamina on your shield.'
      : 'Aurastone Hammer with +55 Healing Power plus Excellent Spirit (+12) on your off-hand.',
    weapons: wSet.b60,
    eco: 'mighty_spirit', best: 'healing_power', maxEnch: 'mighty_intellect'
  }
]);

const makeCasterModes = (defaultMode, isDot, w60Staff, w1hSet, shieldMode = false, isFrost = false) => ({
  defaultMode,
  modes: {
    caster_staff: mkMode(
      'caster_staff',
      '🪄 2 MANOS', '🪄 2-HANDED',
      'Bastón de 2 manos', '2H Staff',
      'Desbloquea 2M: Poder con hechizos (+55)', 'Unlocks 2H: Mighty Spell Power (+55)',
      CASTER_STAFF_RULE,
      ['boots_minor_speed', 'neck_sp'],
      isDot ? casterDotStaffBrackets(w60Staff) : casterDirectStaffBrackets(w60Staff, isFrost)
    ),
    [shieldMode ? 'caster_1h_shield' : 'caster_1h_oh']: mkMode(
      shieldMode ? 'caster_1h_shield' : 'caster_1h_oh',
      shieldMode ? '🛡 1M + ESCUDO' : '🗡 1M + ORBE',
      shieldMode ? '🛡 1H + SHIELD' : '🗡 1H + OFF-HAND',
      shieldMode ? 'Daga / Maza 1M + Escudo' : (w1hSet === MAGE_LOCK_1H_W ? 'Espada / Daga 1M + Mano izq.' : 'Daga / Maza 1M + Mano izq.'),
      shieldMode ? '1H Dagger / Mace + Shield' : (w1hSet === MAGE_LOCK_1H_W ? '1H Sword / Dagger + Off-Hand' : '1H Dagger / Mace + Off-Hand'),
      'Solo encantamientos 1M (hasta +30 SP)', '1H enchants only (up to +30 SP)',
      CASTER_1H_RULE,
      shieldMode ? ['boots_minor_speed', 'neck_sp', 'shield_greater_stamina'] : ['boots_minor_speed', 'neck_sp', 'offhand_wisdom'],
      isDot ? casterDot1hBrackets(w1hSet) : casterDirect1hBrackets(w1hSet, isFrost)
    )
  }
});

const makeHealerModes = (defaultMode, w60Staff, shieldMode = false) => ({
  defaultMode,
  modes: {
    [shieldMode ? 'healer_1h_shield' : 'healer_1h_oh']: mkMode(
      shieldMode ? 'healer_1h_shield' : 'healer_1h_oh',
      shieldMode ? '🛡 1M + ESCUDO' : '🔨 1M + ORBE',
      shieldMode ? '🛡 1H + SHIELD' : '🔨 1H + OFF-HAND',
      shieldMode ? 'Maza 1M + Escudo' : 'Maza 1M + Mano izquierda',
      shieldMode ? '1H Mace + Shield' : '1H Mace + Off-Hand',
      'Solo encantamientos 1M (hasta +55 San.)', '1H enchants only (up to +55 Heal)',
      CASTER_1H_RULE,
      shieldMode ? ['boots_minor_speed', 'neck_sp', 'shield_greater_stamina'] : ['boots_minor_speed', 'neck_sp', 'offhand_spirit'],
      healer1hBrackets(shieldMode ? HEALER_1H_SHIELD_W : HEALER_1H_OH_W, shieldMode)
    ),
    healer_staff: mkMode(
      'healer_staff',
      '🪄 2 MANOS', '🪄 2-HANDED',
      'Bastón de 2 manos', '2H Staff',
      'Desbloquea 2M: Sanación poderosa (+100)', 'Unlocks 2H: Mighty Healing (+100)',
      CASTER_STAFF_RULE,
      ['boots_minor_speed', 'neck_sp'],
      healerStaffBrackets(w60Staff)
    )
  }
});

// === Plan maestro por clase y especialización ===
export const CLASS_WEAPON_ENCHANT_PLANS = {
  Cazador: {
    'Dominio de Bestias': makeHunterModes(
      'Regla clave de Cazador: tu ARCO, RIFLE o BALLESTA solo lleva Miras de Ingeniería (+1, +2, +3, +5, +7 o +3 % Golpe). Jamás compres encantamientos 2M/1M para el arco. Si quieres ver qué ponerle al arma que llevas en la espalda (stat-stick), cambia la opción en el Paso 04.',
      'Core Hunter rule: your BOW, GUN or CROSSBOW ONLY takes Engineering Scopes (+1, +2, +3, +5, +7 or +3% Hit). Never buy 2H/1H enchants for a bow. To check your back stat-stick enchant, switch the option in Step 04.'
    ),
    Puntería: makeHunterModes(
      'Puntería vive del daño plano del arma a distancia: mantén al día tu Mira de Ingeniería en el arco/rifle. Si llevas bastón o doble arma en la espalda (Paso 04), ponle únicamente Agilidad pasiva.',
      'Marksmanship thrives on flat ranged weapon damage: keep your Engineering Scope updated on your bow/gun. Switch Step 04 above to view pure Agility enchants for your back stat-stick.'
    ),
    Supervivencia: makeHunterModes(
      'Igual que las demás ramas: Mira de Ingeniería en tu arma principal a distancia y pura Agilidad en el arma secundaria de la espalda (cambia el modo en el Paso 04).',
      'Same core rule: Engineering Scope on your ranged main weapon and pure Agility on your back stat-stick (switch mode in Step 04).'
    )
  },

  Pícaro: {
    Combate: {
      defaultMode: 'swords_maces',
      modes: {
        swords_maces: mkMode(
          'swords_maces',
          '⚔ 1M · ESPADAS', '⚔ 1H · SWORDS',
          'Espadas / Mazas / Puños 1M', '1H Swords / Maces / Fists',
          'Cruzado en derecha + +15 Agilidad en izquierda', 'Crusader MH + +15 Agility OH',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_SWORDS_W, false)
        ),
        daggers: mkMode(
          'daggers',
          '🗡 1M · DAGAS', '🗡 1H · DAGGERS',
          'Dagas 1M (Venenos / Puñalada)', '1H Daggers (Poisons / Backstab)',
          'Dagas rápidas + +5 daño plano MH', 'Fast daggers + +5 flat dmg MH',
          {
            es: 'Los venenos de Pícaro se SUMAN al encantamiento permanente. En Combate con dagas usa Arma ígnea al subir y +5 daño plano o Cruzado en Nv. 50–60.',
            en: 'Rogue poisons 100% STACK with permanent enchants. Run Fiery while leveling, then +5 flat dmg or Crusader at Lvl 50–60.'
          },
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_ASSASSIN_DAGGERS_W, true)
        )
      }
    },
    Asesinato: {
      defaultMode: 'daggers',
      modes: {
        daggers: mkMode(
          'daggers',
          '🗡 1M · DAGAS', '🗡 1H · DAGGERS',
          'Dagas 1M (Venenos / Puñalada)', '1H Daggers (Poisons / Backstab)',
          'Velocidad para venenos + +5 daño plano MH', 'Fast venom procs + +5 flat dmg MH',
          {
            es: 'Los venenos de Pícaro se SUMAN al encantamiento permanente. En Asesinato prioriza dagas rápidas con venenos, Arma ígnea al subir y +5 daño plano o Cruzado en Nv. 50–60.',
            en: 'Rogue poisons 100% STACK with permanent enchants. In Assassination run fast poison daggers, Fiery while leveling, then +5 flat dmg or Crusader at Lvl 50–60.'
          },
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_ASSASSIN_DAGGERS_W, true)
        ),
        swords_maces: mkMode(
          'swords_maces',
          '⚔ 1M · ESPADAS', '⚔ 1H · SWORDS',
          'Espadas / Mazas 1M (Subida)', '1H Swords / Maces (Leveling)',
          'Si todavía no tienes dagas buenas', 'When leveling without strong daggers',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_SWORDS_W, false)
        )
      }
    },
    Sutileza: {
      defaultMode: 'daggers',
      modes: {
        daggers: mkMode(
          'daggers',
          '🗡 1M · DAGAS', '🗡 1H · DAGGERS',
          'Dagas 1M (Emboscada / Sigilo)', '1H Daggers (Ambush / Stealth)',
          'Golpe máximo lento (1.8–2.0 s) desde sigilo', 'Slow high top-end (1.8–2.0s) stealth burst',
          {
            es: 'Los venenos conviven al 100 % con encantamientos permanentes. En Sutileza prioriza dagas lentas (Hoja de asesino, Cortapalos de barman, Buscacorazones) con +5 daño plano en mano derecha para Emboscadas brutales.',
            en: 'Poisons stack 100% with permanent enchants. In Subtlety run slow hard-hitting daggers (Assassin\'s Blade, Barman Shanker, Heartseeker) with +5 flat damage on MH for massive Ambush openers.'
          },
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_SUBTLETY_DAGGERS_W, true)
        ),
        swords_maces: mkMode(
          'swords_maces',
          '⚔ 1M · ESPADAS', '⚔ 1H · SWORDS',
          'Espadas / Mazas 1M (Hemo / Combate)', '1H Swords / Maces (Hemo / Leveling)',
          'Ideal para builds de Hemorragia', 'Great for Hemorrhage builds',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          melee1hBrackets(ROGUE_SWORDS_W, false)
        )
      }
    }
  },

  Guerrero: {
    Armas: {
      defaultMode: 'melee_2h',
      modes: {
        melee_2h: mkMode(
          'melee_2h',
          '🪓 2 MANOS', '🪓 2-HANDED',
          'Arma de 2 manos', '2H Weapon',
          'Hacha Torbellino, Hoja bárbara, El Imparable', 'Whirlwind Axe, Barbarous Blade, Unstoppable Force',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee2hBrackets(WARRIOR_2H_W)
        ),
        melee_dw: mkMode(
          'melee_dw',
          '⚔ 2× 1M', '⚔ DUAL 1H',
          'Doble Arma 1M (Hachas / Espadas)', 'Dual-Wield 1H (Axes / Swords)',
          'Solo encantamientos compatibles con 1M', '1H-compatible enchants only',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee1hBrackets(WARRIOR_DW_W, false)
        )
      }
    },
    Furia: {
      defaultMode: 'melee_dw',
      modes: {
        melee_dw: mkMode(
          'melee_dw',
          '⚔ 2× 1M', '⚔ DUAL 1H',
          'Doble Arma 1M (Hachas / Espadas)', 'Dual-Wield 1H (Axes / Swords)',
          'Dal\'Rend / Hacha Bosque + doble Cruzado', 'Dal\'Rend / Deep Woods + dual Crusader',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee1hBrackets(WARRIOR_DW_W, false)
        ),
        melee_2h: mkMode(
          'melee_2h',
          '🪓 2 MANOS', '🪓 2-HANDED',
          'Arma de 2 manos (Subida)', '2H Weapon (Leveling)',
          'Subiendo antes del índice de golpe de Nv. 60', 'Leveling before Lvl 60 hit cap',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee2hBrackets(WARRIOR_2H_W)
        )
      }
    },
    Protección: {
      defaultMode: 'tank_1h_shield',
      modes: {
        tank_1h_shield: mkMode(
          'tank_1h_shield',
          '🛡 1M + ESCUDO', '🛡 1H + SHIELD',
          'Arma 1M + Escudo (Tanque)', '1H Weapon + Shield (Tank)',
          'Recuperación 18–44 · Cruzado 45+ · Punta de escudo', 'Recovery 18–44 · Crusader 45+ · Shield Spike',
          {
            es: 'Convive con Piedras de afilar. Como tanque pegas de frente (Recuperación SÍ rinde en Nv. 18–44). Además, el ESCUDO lleva Punta de escudo de mitril/torio (amenaza) o Aguante superior (+9 = 135 HP en Forever).',
            en: 'Stacks with Sharpening Stones. Frontline tanking procs Recovery reliably at Lvl 18–44. Also upgrade your SHIELD with Mithril/Thorium Spike (threat) or Greater Stamina (+9 = 135 HP).'
          },
          ['boots_minor_speed', 'shield_spike_mithril', 'neck_def'],
          tank1hBrackets(TANK_1H_W.b60)
        )
      }
    }
  },

  Paladín: {
    Retribución: {
      defaultMode: 'melee_2h',
      modes: {
        melee_2h: mkMode(
          'melee_2h',
          '🔨 2 MANOS', '🔨 2-HANDED',
          'Arma de 2 manos', '2H Weapon',
          'Puño de Verigan, Segadora, El Imparable', 'Verigan\'s Fist, Reaper, Unstoppable Force',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee2hBrackets(PALA_2H_W)
        ),
        melee_1h_shield: mkMode(
          'melee_1h_shield',
          '🛡 1M + ESCUDO', '🛡 1H + SHIELD',
          'Arma 1M + Escudo (Sello de rectitud)', '1H Weapon + Shield (Seal of Righteousness)',
          'Solo encantamientos 1M (cero fórmulas 2M)', '1H enchants only (zero 2H formulas)',
          MELEE_STACK_NOTE,
          ['boots_minor_speed', 'shield_spike_mithril', 'neck_str'],
          melee1hBrackets(PALA_RET_1H_W, false)
        )
      }
    },
    Protección: {
      defaultMode: 'tank_1h_shield',
      modes: {
        tank_1h_shield: mkMode(
          'tank_1h_shield',
          '🛡 1M + ESCUDO', '🛡 1H + SHIELD',
          'Arma 1M + Escudo (Tanque)', '1H Weapon + Shield (Tank)',
          'Punta de escudo multiplica tu amenaza en AoE', 'Shield Spike multiplies AoE threat',
          {
            es: 'En Paladín Tanque tu ESCUDO es oro puro: Punta de escudo de mitril/torio devuelve daño en cada bloqueo y multiplica tu amenaza en packs. En arma 1M rinde Recuperación (18–44) y Cruzado (45+).',
            en: 'For Prot Paladin, your SHIELD is huge: Mithril/Thorium Shield Spike deals damage on every block and multiplies AoE threat. On 1H weapon run Recovery (18–44) and Crusader (45+).'
          },
          ['boots_minor_speed', 'shield_spike_thorium', 'neck_def'],
          tank1hBrackets(TANK_PALA_60_W)
        )
      }
    },
    Sagrado: {
      defaultMode: 'healer_1h_shield',
      modes: {
        healer_1h_shield: mkMode(
          'healer_1h_shield',
          '🛡 1M + ESCUDO', '🛡 1H + SHIELD',
          'Maza / Espada 1M + Escudo', '1H Mace / Sword + Shield',
          'Sin bastones · +22 Int o +55 Sanación (1M)', 'No staves · +22 Int or +55 Healing (1H)',
          {
            es: 'Paladín Sagrado lleva maza o espada 1M + ESCUDO (no bastones). Usa Perspicacia al subir para maná, +22 Intelecto (más crítico sagrado) o +55 Sanación en bandas, y +9 Aguante en el escudo.',
            en: 'Holy Paladin uses 1H mace/sword + SHIELD (no staves). Use Insight while leveling for mana, +22 Intellect (Holy crit) or +55 Healing in raids, plus +9 Stamina on shield.'
          },
          ['boots_minor_speed', 'shield_greater_stamina', 'neck_sp'],
          healer1hBrackets(HEALER_1H_SHIELD_W, true)
        )
      }
    }
  },

  Chamán: {
    Mejora: {
      defaultMode: 'melee_2h',
      modes: {
        melee_2h: mkMode(
          'melee_2h',
          '🪓 2 MANOS', '🪓 2-HANDED',
          'Hacha / Maza de 2 manos', '2H Axe / Mace',
          'Sin espadas · Máximo burst con Viento Furioso', 'No swords · Huge Windfury burst',
          {
            es: 'Las imbuiciones de Chamán (Viento Furioso, Muerdepiedras, Lengua de Fuego) se SUMAN al encantamiento permanente. Ojo: Chamán NO usa espadas, solo hachas y mazas.',
            en: 'Shaman weapon imbues (Windfury, Rockbiter, Flametongue) 100% STACK with permanent enchants. Note: Shamans use axes and maces ONLY (no swords).'
          },
          ['boots_minor_speed', 'neck_str', 'bracer_agility_forever'],
          melee2hBrackets(SHAMAN_2H_W)
        ),
        melee_1h_shield: mkMode(
          'melee_1h_shield',
          '🛡 1M + ESCUDO', '🛡 1H + SHIELD',
          'Hacha / Maza 1M + Escudo', '1H Axe / Mace + Shield',
          'Sin espadas · Solo encantamientos 1M', 'No swords · 1H enchants only',
          {
            es: 'Las imbuiciones de Chamán conviven con Arma ígnea o Cruzado en tu hacha/maza 1M. En escudo pon Punta de mitril (daño al bloquear) o Aguante superior (+9).',
            en: 'Shaman imbues stack with Fiery or Crusader on your 1H axe/mace. Put Mithril Spike or +9 Stamina on your shield.'
          },
          ['boots_minor_speed', 'shield_spike_mithril', 'neck_str'],
          melee1hBrackets(SHAMAN_1H_W, false)
        )
      }
    },
    Elemental: makeCasterModes('caster_staff', false, STAFF_W.b60_elem_fire_frost, SHAMAN_ELE_1H_W, true, false),
    Restauración: makeHealerModes('healer_1h_shield', STAFF_W.b60_hybrid_heal, true)
  },

  Druida: {
    'Feral (Gato / DPS)': {
      defaultMode: 'feral_2h',
      modes: {
        feral_2h: mkMode(
          'feral_2h',
          '🔨 2 MANOS', '🔨 2-HANDED',
          'Maza o Bastón de 2 manos', '2H Mace or Staff',
          'Contrapeso +3 %, +15/+25 Agi o Cruzado (sí salta)', 'Counterweight +3%, +15/+25 Agi or Crusader (works)',
          {
            es: 'ACTUALIZACIÓN WoW FOREVER: en forma de Gato y Oso SÍ funcionan el DPS de arma, los stats (+15/+25 Agilidad), el Contrapeso (+3 % vel.) y los procs (Arma ígnea y Cruzado +100 Fuerza). Sin hachas ni espadas.',
            en: 'WOW FOREVER UPDATE: weapon DPS, flat stats (+15/+25 Agi), Counterweight (+3% haste) AND procs (Fiery & Crusader +100 Str) ALL WORK in Cat and Bear forms. No axes/swords.'
          },
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          feral2hBrackets(FERAL_CAT_2H_W)
        ),
        feral_1h: mkMode(
          'feral_1h',
          '🐾 1M + ORBE', '🐾 1H + OFF-HAND',
          'Maza / Daga 1M + Mano izquierda', '1H Mace / Dagger + Off-Hand',
          'Sin Contrapeso 2M · Arma ígnea, +15 Agi o Cruzado', 'No 2H Counterweight · Fiery, +15 Agi or Crusader',
          {
            es: 'Modo 1M para Druida (NO admite Contrapeso de hierro ni fórmulas 2M). En Forever tanto Arma ígnea como Cruzado SÍ saltan en Gato y Oso.',
            en: '1H Druid mode (NO Iron Counterweight or 2H formulas). In Forever both Fiery Weapon and Crusader DO proc in Cat and Bear.'
          },
          ['boots_minor_speed', 'bracer_agility_forever', 'neck_agi'],
          feral1hBrackets()
        )
      }
    },
    'Feral (Oso / Tanque)': {
      defaultMode: 'feral_2h',
      modes: {
        feral_2h: mkMode(
          'feral_2h',
          '🔨 2 MANOS', '🔨 2-HANDED',
          'Maza o Bastón de 2 manos', '2H Mace or Staff',
          'Bastón del Guardián, Maza inflexible, Pummeler', 'Warden Staff, Unyielding Maul, Pummeler',
          {
            es: 'En WoW Forever, Cruzado (+100 Fuerza y cura) y +25 Agilidad SÍ funcionan en forma de Oso (y Contrapeso +3 % vel. en Manual Crowd Pummeler). Cero Intelecto ni hachas.',
            en: 'In WoW Forever, Crusader (+100 Str & heal) and +25 Agility DO WORK in Bear form (plus Counterweight +3% haste on Manual Crowd Pummeler). Zero Intellect or axes.'
          },
          ['boots_minor_speed', 'neck_def', 'neck_str'],
          feral2hBrackets(FERAL_BEAR_2H_W)
        ),
        feral_1h: mkMode(
          'feral_1h',
          '🐾 1M + ORBE', '🐾 1H + OFF-HAND',
          'Maza / Daga 1M + Mano izquierda', '1H Mace / Dagger + Off-Hand',
          'Solo encantamientos 1M (esquiva y amenaza)', '1H enchants only (dodge & threat)',
          {
            es: 'Modo 1M para Oso Tanque: prioriza +15 Agilidad (esquiva y armadura) o Cruzado (+100 Fuerza para amenaza).',
            en: '1H Bear Tank mode: prioritize +15 Agility (dodge & armor) or Crusader (+100 Str threat).'
          },
          ['boots_minor_speed', 'neck_def', 'neck_str'],
          feral1hBrackets()
        )
      }
    },
    Restauración: makeHealerModes('healer_staff', STAFF_W.b60_hybrid_heal, false),
    Equilibrio: makeCasterModes('caster_staff', false, STAFF_W.b60_arcane, HYBRID_CASTER_1H_OH_W, false, false)
  },

  Sacerdote: {
    Disciplina: makeHealerModes('healer_staff', STAFF_W.b60_priest_heal, false),
    Sagrado: makeHealerModes('healer_staff', STAFF_W.b60_priest_heal, false),
    Sombras: makeCasterModes('caster_staff', true, STAFF_W.b60_shadow, HYBRID_CASTER_1H_OH_W, false, false)
  },

  Mago: {
    'Escarcha AoE': makeCasterModes('caster_staff', false, STAFF_W.b60_elem_fire_frost, MAGE_LOCK_1H_W, false, true),
    Escarcha: makeCasterModes('caster_staff', false, STAFF_W.b60_elem_fire_frost, MAGE_LOCK_1H_W, false, true),
    Fuego: makeCasterModes('caster_staff', false, STAFF_W.b60_elem_fire_frost, MAGE_LOCK_1H_W, false, false),
    Arcano: makeCasterModes('caster_staff', false, STAFF_W.b60_arcane, MAGE_LOCK_1H_W, false, false)
  },

  Brujo: {
    Aflicción: makeCasterModes('caster_staff', true, STAFF_W.b60_arcane, MAGE_LOCK_1H_W, false, false),
    Demonología: makeCasterModes('caster_staff', false, STAFF_W.b60_arcane, MAGE_LOCK_1H_W, false, false),
    Destrucción: makeCasterModes('caster_staff', false, STAFF_W.b60_arcane, MAGE_LOCK_1H_W, false, false)
  }
};

function readUnitPrice(prices, fallbackPrices, id) {
  const k = String(id);
  const hit = prices?.[k];
  if (Array.isArray(hit) && hit[0] > 0) return { price: hit[0], fromFallback: false };
  const fb = fallbackPrices?.[k];
  if (Array.isArray(fb) && fb[0] > 0) return { price: fb[0], fromFallback: true };
  return { price: 0, fromFallback: false };
}

export function hydrateEnchant(key, prices, fallbackPrices) {
  const enc = ENCHANTS_CATALOG[key];
  if (!enc) return null;
  if (enc.isAdviceOnly) {
    return { ...enc, mats: [], totalCopper: 0, usedFallback: false, anyMissing: false };
  }
  let total = 0;
  let usedFallback = false;
  let anyMissing = false;
  const mats = enc.reagents.map(r => {
    const meta = ENCHANT_REAGENTS[r.id];
    const { price, fromFallback } = readUnitPriceAndStock(prices, fallbackPrices, r.id);
    if (fromFallback) usedFallback = true;
    if (price <= 0) anyMissing = true;
    const subtotal = price * r.qty;
    total += subtotal;
    return {
      id: r.id,
      qty: r.qty,
      n: meta?.n || `Objeto ${r.id}`,
      en: meta?.en || `Item ${r.id}`,
      ic: meta?.ic || I('enc_trade_scroll'),
      unitPrice: price,
      subtotal,
      fromFallback
    };
  });
  return { ...enc, mats, totalCopper: total, usedFallback, anyMissing };
}

export function getEnchantVerdictForLevel(level) {
  if (level <= 17) {
    return {
      tone: 'skip',
      ic: '🛑',
      titleEs: `Nivel ${level}: NO gastes oro en encantamientos de arma todavía`,
      titleEn: `Level ${level}: Skip weapon enchants for now`,
      descEs: 'A este nivel cambias de arma verde cada 2 a 4 niveles. Guarda tu oro para bolsas, habilidades y montura. Solo los Cazadores ganan con una Mira rudimentaria barata (+1).',
      descEn: 'You replace green weapons every 2–4 levels here. Save gold for bags, training and your mount. Only Hunters benefit from a cheap Crude Scope (+1).'
    };
  }
  if (level <= 29) {
    return {
      tone: 'optional',
      ic: '🟡',
      titleEs: `Nivel ${level}: Solo si tienes un arma azul duradera (prioriza Botas +8 %)`,
      titleEn: `Level ${level}: Optional — blue weapons only (Boots +8% first)`,
      descEs: 'Tu mejor inversión global ahora son las Botas: Velocidad menor (+8 % de velocidad). En armas solo encanta joyas duraderas como Púa cruel, Puño de Verigan, Bastón de la Media Luna o tu arco con Mira estándar/precisa.',
      descEn: 'Your #1 leveling value right now is Boots: Minor Speed (+8% movement). Only enchant long-lasting blues like Cruel Barb, Verigan\'s Fist, Crescent Staff or your bow with Standard/Accurate Scope.'
    };
  }
  if (level <= 44) {
    return {
      tone: 'sweet',
      ic: '★',
      titleEs: `Nivel ${level}: ¡PUNTO DULCE! Ahora SÍ compensa encantar tu arma`,
      titleEn: `Level ${level}: SWEET SPOT! Prime bracket to enchant`,
      descEs: 'Tenía razón tu amigo: aquí llegan las armas azules de misión y mazmorra que duran 10 a 15 niveles (Hacha Torbellino, Espada del Augurio/Vencedor, Vara ilusoria, Manual Crowd Pummeler, Arco de buscaverdades). El retorno por cada moneda es brutal.',
      descEn: 'This is where iconic blue quest and dungeon weapons last 10–15 levels (Whirlwind Axe, Sword of Omen/Vanquisher, Illusionary Rod, Manual Crowd Pummeler, Truthseeker\'s Bow). Every coin pays off huge.'
    };
  }
  if (level <= 54) {
    return {
      tone: 'high',
      ic: '🔷',
      titleEs: `Nivel ${level}: Tramo de armas de largo recorrido hacia 60`,
      titleEn: `Level ${level}: High-value climb to 60`,
      descEs: 'Armas como Zumbaespada (Maraudon), Buscasangre (Alterac) o Martillo de Gracia (PRN) te acompañan hasta el nivel 60. Vale la pena poner Cruzado, +25 Agilidad, Mira de francotirador o ir preparando +30/+55 SP o +55/+100 Sanación.',
      descEn: 'Weapons like Thrash Blade (Maraudon), Bloodseeker (AV) or Hammer of Grace (BRD) carry you into 60. Crusader, +25 Agility, Sniper Scope and prepping raid enchants shine here.'
    };
  }
  return {
    tone: 'endgame',
    ic: '🟣',
    titleEs: `Nivel ${level}: Pre-BiS y Bandas — Invierte en lo definitivo`,
    titleEn: `Level ${level}: Pre-BiS & Raids — Go endgame BiS`,
    descEs: 'Ya conservas tus armas semanas o meses. Prioriza Cruzado, +15/+25 Agilidad (o doble +15), +30/+55 Poder con hechizos o +55/+100 Sanación, más los nuevos encantamientos de Collar y Mano izquierda de Forever.',
    descEn: 'You keep these weapons for weeks or months. Invest in Crusader, +15/+25 Agility (or dual +15), +30/+55 Spell Power or +55/+100 Healing, plus Forever\'s new Necklace and Off-Hand enchants.'
  };
}

function readUnitPriceAndStock(prices, fallbackPrices, id) {
  const k = String(id);
  const hit = prices?.[k];
  if (Array.isArray(hit) && hit[0] > 0) return { price: hit[0], stock: Math.max(1, Number(hit[1]) || 1), fromFallback: false };
  const fb = fallbackPrices?.[k];
  if (Array.isArray(fb) && fb[0] > 0) return { price: fb[0], stock: Math.max(1, Number(fb[1]) || 1), fromFallback: true };
  return { price: 0, stock: 0, fromFallback: false };
}

function inferWeaponAcquisition(w) {
  const s = `${w.howEs || ''} ${w.howEn || ''}`.toLowerCase();
  if (/misi[oó]n|quest|cadena [eé]pica/.test(s)) return { acqEs: 'Misión', acqEn: 'Quest' };
  if (/n[uú]cleo de magma|molten core|onyxia|hyjal|barrow/.test(s)) return { acqEs: 'Banda', acqEn: 'Raid' };
  if (/valle de alterac|alterac valley/.test(s)) return { acqEs: 'PvP / Alterac', acqEn: 'PvP / AV' };
  return { acqEs: 'Mazmorra', acqEn: 'Dungeon' };
}

function hydrateWeapon(w, cards, bonusCards, prices, fallbackPrices) {
  let matchedEnch = null;
  if (w.kind === 'shield') {
    matchedEnch = bonusCards.find(e => e && e.slot === 'shield' && !e.isAdviceOnly) || null;
  } else if (w.kind === 'offhand') {
    matchedEnch = bonusCards.find(e => e && e.slot === 'offhand' && !e.isAdviceOnly) || null;
  } else {
    matchedEnch = cards.find(c => c.role === 'best' && c.data && !c.data.isAdviceOnly)?.data
      || cards.find(c => c.data && !c.data.isAdviceOnly)?.data
      || null;
  }

  let weaponCopper = 0;
  let stock = 0;
  let fromFallback = false;
  if (w.boe) {
    const ahLookup = readUnitPriceAndStock(prices, fallbackPrices, w.ahId || w.id);
    weaponCopper = ahLookup.price;
    stock = ahLookup.stock;
    fromFallback = ahLookup.fromFallback;
  }
  const enchCopper = matchedEnch?.totalCopper || 0;
  const enchAnyMissing = Boolean(matchedEnch?.anyMissing);
  const baseWeaponCost = w.boe ? weaponCopper : (w.vendorCopper || 0);
  const comboCopper = baseWeaponCost + enchCopper;
  const acq = inferWeaponAcquisition(w);
  return {
    ...w,
    acqEs: w.acqEs || acq.acqEs,
    acqEn: w.acqEn || acq.acqEn,
    weaponCopper,
    stock,
    fromFallback,
    enchCopper,
    enchAnyMissing,
    enchNameEs: matchedEnch?.n || '',
    enchNameEn: matchedEnch?.en || '',
    comboCopper
  };
}

export function getAllTrackedEnchantAndWeaponIds() {
  const ids = new Set(Object.keys(ENCHANT_REAGENTS).map(Number).filter(n => n > 0));
  const seenW = new Set();
  const walk = node => {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (typeof node === 'object') {
      if (node.boe && node.id && !seenW.has(node.id)) {
        seenW.add(node.id);
        ids.add(Number(node.ahId || node.id));
        if (node.ahId) ids.add(Number(node.id));
      }
      if (Array.isArray(node.brackets)) walk(node.brackets);
      if (Array.isArray(node.weapons)) walk(node.weapons);
      if (node.modes) Object.values(node.modes).forEach(walk);
    }
  };
  Object.values(CLASS_WEAPON_ENCHANT_PLANS).forEach(cls => Object.values(cls).forEach(walk));
  return [...ids].sort((a, b) => a - b);
}

function isSecondaryWeapon(w) {
  return w && (w.kind === 'shield' || w.kind === 'offhand');
}

function weaponMatchesFaction(w, activeFaction) {
  if (!w) return false;
  if (!w.fac || w.fac === 'Ambas' || !activeFaction || activeFaction === 'Ambas') return true;
  return w.fac === activeFaction;
}

function scoreWeaponCandidate(w, prefKinds, level, isForAh = false) {
  const prefBonus = prefKinds.includes(w.kind) ? 28 : 0;
  const epicBonus = w.epic ? (level >= 45 ? 18 : 12) : 0;
  const stockBonus = isForAh ? (w.weaponCopper > 0 ? 8 : -50) : 0;
  return (w.minLvl * 10) + prefBonus + epicBonus + stockBonus;
}

function findNextUpgrade(w, allWeapons, prefKinds) {
  const isSec = isSecondaryWeapon(w);
  const sameCat = allWeapons.filter(x => isSecondaryWeapon(x) === isSec && x.id !== w.id);
  // Para armas gratis (Mazmorra/Misión), comparar contra la siguiente de Mazmorra/Misión (no un BoE de 20o–400o).
  // Para armas de Subasta, comparar contra la siguiente mejora de nivel superior (BoE o Mazmorra).
  const preferredPool = !w.boe ? sameCat.filter(x => !x.boe) : sameCat.filter(x => x.boe);
  const nonRaidHigher = preferredPool.filter(x => !x.isRaid && x.minLvl > w.minLvl);
  if (nonRaidHigher.length) {
    nonRaidHigher.sort((a, b) => (a.minLvl - b.minLvl) || (scoreWeaponCandidate(b, prefKinds, b.minLvl, Boolean(w.boe)) - scoreWeaponCandidate(a, prefKinds, a.minLvl, Boolean(w.boe))));
    return nonRaidHigher[0];
  }
  const anyNonRaidHigher = sameCat.filter(x => !x.isRaid && x.minLvl > w.minLvl && (w.boe || !x.boe));
  if (anyNonRaidHigher.length) {
    anyNonRaidHigher.sort((a, b) => (a.minLvl - b.minLvl) || (scoreWeaponCandidate(b, prefKinds, b.minLvl) - scoreWeaponCandidate(a, prefKinds, a.minLvl)));
    return anyNonRaidHigher[0];
  }
  const raidHigher = sameCat.filter(x => x.isRaid && x.minLvl >= w.minLvl);
  if (raidHigher.length) {
    raidHigher.sort((a, b) => a.minLvl - b.minLvl);
    return raidHigher[0];
  }
  return null;
}

function buildWeaponEnchantAdvice(w, next, refLevel) {
  if (w.isRaid) {
    return {
      worthTone: 'yes',
      enchantAdviceEs: '★ Arma definitiva de Banda Nv. 60 — vale 100 % ponerle tu mejor encantamiento.',
      enchantAdviceEn: '★ Endgame Lvl 60 Raid weapon — 100% worth your best enchant.'
    };
  }
  if (w.minLvl >= 54 || (next && next.isRaid)) {
    const nextTxtEs = next
      ? (next.isRaid
        ? ` (dura hasta ${next.n} en Banda Nv. 60)`
        : ` · Siguiente mejora: ${next.n} (Nv. ${next.minLvl})`)
      : ' (te lleva a Bandas Nv. 60)';
    const nextTxtEn = next
      ? (next.isRaid
        ? ` (lasts until ${next.en} in Lvl 60 Raids)`
        : ` · Next upgrade: ${next.en} (Lvl ${next.minLvl})`)
      : ' (carries into Lvl 60 Raids)';
    return {
      worthTone: 'yes',
      enchantAdviceEs: `★ Vale 100 % encantarla (Pre-BiS)${nextTxtEs}.`,
      enchantAdviceEn: `★ 100% worth enchanting (Pre-BiS)${nextTxtEn}.`
    };
  }
  if (next) {
    const gap = Math.max(0, next.minLvl - Math.max(refLevel, w.minLvl));
    if (gap >= 6) {
      return {
        worthTone: 'yes',
        enchantAdviceEs: `★ Sí vale encantarla (~${gap} nv. de vida) · Siguiente mejora: ${next.n} (Nv. ${next.minLvl}).`,
        enchantAdviceEn: `★ Worth enchanting (~${gap} lvl lifespan) · Next upgrade: ${next.en} (Lvl ${next.minLvl}).`
      };
    }
    if (gap >= 4) {
      return {
        worthTone: 'optional',
        enchantAdviceEs: `💡 Encantamiento económico (~${gap} nv.) · Siguiente mejora: ${next.n} (Nv. ${next.minLvl}).`,
        enchantAdviceEn: `💡 Budget enchant (~${gap} lvls) · Next upgrade: ${next.en} (Lvl ${next.minLvl}).`
      };
    }
    return {
      worthTone: 'wait',
      enchantAdviceEs: `⚠ Ahorra el encantamiento: en ${gap === 0 ? 'muy poco' : `${gap} nv.`} desbloqueas ${next.n} (Nv. ${next.minLvl}).`,
      enchantAdviceEn: `⚠ Save your enchant: in ${gap === 0 ? 'a moment' : `${gap} lvls`} you unlock ${next.en} (Lvl ${next.minLvl}).`
    };
  }
  return {
    worthTone: 'yes',
    enchantAdviceEs: '★ Buena pieza duradera: vale la pena encantarla.',
    enchantAdviceEn: '★ Long-lasting upgrade: worth enchanting.'
  };
}

function attachNextUpgradeMeta(w, allWeapons, prefKinds, refLevel) {
  const next = findNextUpgrade(w, allWeapons, prefKinds);
  const advice = buildWeaponEnchantAdvice(w, next, refLevel);
  return {
    ...w,
    nextUpgrade: next ? { id: next.id, n: next.n, en: next.en, minLvl: next.minLvl, isRaid: Boolean(next.isRaid) } : null,
    ...advice
  };
}

function dedupeWeaponsById(list) {
  const seen = new Set();
  const out = [];
  for (const w of list) {
    if (!w || seen.has(w.id)) continue;
    seen.add(w.id);
    out.push(w);
  }
  return out;
}

function tagWeaponRole(w) {
  if (w.isRaid) {
    return { ...w, recRole: 'raid', recLabelEs: '🔥 Banda Nv. 60', recLabelEn: '🔥 Lvl 60 Raid' };
  }
  if (isSecondaryWeapon(w)) {
    return {
      ...w,
      recRole: 'secondary',
      recLabelEs: w.boe ? '💰 Escudo / Off-Hand AH' : '🛡 Escudo / Mano izq.',
      recLabelEn: w.boe ? '💰 Shield / Off-Hand AH' : '🛡 Shield / Off-Hand'
    };
  }
  if (w.boe) {
    return { ...w, recRole: 'ah', recLabelEs: '💰 Subasta', recLabelEn: '💰 Auction House' };
  }
  if (w.vendorCopper > 0) {
    return { ...w, recRole: 'dungeon', recLabelEs: '⚔ Alterac', recLabelEn: '⚔ Alterac Valley' };
  }
  return {
    ...w,
    recRole: 'dungeon',
    recLabelEs: w.acqEs === 'Misión' ? '★ Misión · Gratis' : '★ Mazmorra · Gratis',
    recLabelEn: w.acqEn === 'Quest' ? '★ Quest · Free' : '★ Dungeon · Free'
  };
}

function selectCompactBracketWeapons(weapons, prefKinds, activeFaction) {
  const filtered = dedupeWeaponsById(weapons.filter(w => weaponMatchesFaction(w, activeFaction)));
  const pool = filtered.length ? filtered : dedupeWeaponsById(weapons);
  const mainFree = pool.filter(w => !isSecondaryWeapon(w) && !w.boe && !w.isRaid);
  const mainRaid = pool.filter(w => !isSecondaryWeapon(w) && !w.boe && w.isRaid);
  const mainAh = pool.filter(w => !isSecondaryWeapon(w) && w.boe);
  const secAll = pool.filter(w => isSecondaryWeapon(w));

  const picked = [];
  const pushBest = (arr, isAh = false) => {
    if (!arr.length || picked.length >= 4) return;
    const avail = arr.filter(x => !picked.some(p => p.id === x.id));
    if (!avail.length) return;
    avail.sort((a, b) => scoreWeaponCandidate(b, prefKinds, b.minLvl, isAh) - scoreWeaponCandidate(a, prefKinds, a.minLvl, isAh));
    picked.push(avail[0]);
  };

  pushBest(mainFree, false);
  pushBest(mainAh, true);
  pushBest(mainFree, false);
  pushBest(mainAh, true);
  if (picked.length < 4) pushBest(secAll, false);
  if (picked.length < 4) pushBest(mainRaid, false);
  while (picked.length < 3 && picked.length < pool.length) {
    const before = picked.length;
    pushBest(pool, false);
    if (picked.length === before) break;
  }
  const groupRank = w => (w.isRaid ? 3 : isSecondaryWeapon(w) ? 2 : w.boe ? 1 : 0);
  picked.sort((a, b) => (groupRank(a) - groupRank(b)) || (a.minLvl - b.minLvl));
  return picked.slice(0, 4);
}

function buildExactLevelRecommendation({ level, activeFaction, prefKinds, hydratedAll }) {
  // La caja destacada superior es EXCLUSIVA para Pre-BiS (Nv. 55–60, cero armas de Banda MC/Onyxia).
  const showTopPreBis = level >= 55;
  const nonRaidAll = hydratedAll.filter(w => !w.isRaid);
  const preBisMain = nonRaidAll.filter(w => !isSecondaryWeapon(w) && w.minLvl >= 43);
  const preBisSec = nonRaidAll.filter(w => isSecondaryWeapon(w) && w.minLvl >= 43);
  const mainPool = preBisMain.length ? preBisMain : nonRaidAll.filter(w => !isSecondaryWeapon(w));
  const secPool = preBisSec.length ? preBisSec : nonRaidAll.filter(w => isSecondaryWeapon(w));

  const pickBest = (arr, isAh, role, labelEs, labelEn) => {
    if (!arr.length) return null;
    const preferred = arr.filter(w => w.minLvl >= 50);
    const source = preferred.length ? preferred : arr;
    const sorted = [...source].sort((a, b) => scoreWeaponCandidate(b, prefKinds, 60, isAh) - scoreWeaponCandidate(a, prefKinds, 60, isAh));
    return { ...sorted[0], recRole: role, recLabelEs: labelEs, recLabelEn: labelEn, isUpcoming: false };
  };

  const results = [];
  if (showTopPreBis) {
    const dun = pickBest(
      mainPool.filter(w => !w.boe),
      false,
      'dungeon',
      '★ Pre-BiS Mazmorra / Misión',
      '★ Pre-BiS Dungeon / Quest'
    );
    const ah = pickBest(
      mainPool.filter(w => w.boe),
      true,
      'ah',
      '💰 Pre-BiS en Subasta',
      '💰 Pre-BiS on AH'
    );
    if (dun) results.push(dun);
    if (ah) results.push(ah);
    if (secPool.length && results.length < 3) {
      const sec = pickBest(secPool, false, 'secondary', '🛡 Escudo / Mano izq. Pre-BiS', '🛡 Pre-BiS Shield / Off-Hand');
      if (sec && !results.some(r => r.id === sec.id)) results.push(sec);
    }
  }

  const finalWeapons = results.slice(0, 3).map(w => ({
    ...w,
    ...buildWeaponEnchantAdvice(w, w.nextUpgrade, Math.max(level, 55))
  }));

  return {
    level,
    showTopPreBis,
    isPreBlue: false,
    isPreBisView: showTopPreBis,
    minEquipableBlueLvl: 16,
    activeFaction,
    weapons: finalWeapons
  };
}

export function buildEnchantPlan({ level, clase, spec, weaponMode, raza = null, faction = null, prices, fallbackPrices }) {
  const clsEntry = CLASS_WEAPON_ENCHANT_PLANS[clase] || CLASS_WEAPON_ENCHANT_PLANS.Pícaro;
  const specName = clsEntry[spec] ? spec : Object.keys(clsEntry)[0];
  const specObj = clsEntry[specName];
  const availableModes = Object.values(specObj.modes);
  const resolvedModeKey = (weaponMode && specObj.modes[weaponMode]) ? weaponMode : specObj.defaultMode;
  const activeMode = specObj.modes[resolvedModeKey];

  const raceMeta = (raza && FOREVER_RACES[raza]) ? FOREVER_RACES[raza] : null;
  const activeFaction = raceMeta
    ? raceMeta.faction
    : (faction === 'A' || faction === 'Alianza')
      ? 'Alianza'
      : (faction === 'H' || faction === 'Horda')
        ? 'Horda'
        : 'Ambas';
  const prefKinds = raceMeta?.prefKinds || [];

  const bonusCards = (activeMode.bonusKeys || [])
    .map(k => hydrateEnchant(k, prices, fallbackPrices))
    .filter(Boolean);

  // Construir primero los 4 tramos con sus encantamientos hidratados y armas filtradas por facción
  const baseBrackets = activeMode.brackets.map(b => {
    const isCurrent = (level >= b.min && level <= b.max) || (level < 18 && b.id === '18-29');
    const cards = [
      b.eco ? { role: 'eco', data: hydrateEnchant(b.eco, prices, fallbackPrices) } : null,
      b.best ? { role: 'best', data: hydrateEnchant(b.best, prices, fallbackPrices) } : null,
      b.maxEnch ? { role: 'max', data: hydrateEnchant(b.maxEnch, prices, fallbackPrices) } : null
    ].filter(c => Boolean(c && c.data));
    const filteredRaw = dedupeWeaponsById((b.weapons || []).filter(w => weaponMatchesFaction(w, activeFaction)));
    const hydratedPool = filteredRaw.map(w => hydrateWeapon(w, cards, bonusCards, prices, fallbackPrices));
    return { ...b, isCurrent, cards, hydratedPool };
  });

  // Pool global del modo (filtrado por facción) para calcular «Siguiente mejora» real entre tramos
  const allHydratedRaw = dedupeWeaponsById(baseBrackets.flatMap(b => b.hydratedPool));
  const hydratedAll = allHydratedRaw.map(w => attachNextUpgradeMeta(w, allHydratedRaw, prefKinds, w.minLvl));
  const byId = new Map(hydratedAll.map(w => [w.id, w]));

  const brackets = baseBrackets.map(b => {
    const compact = selectCompactBracketWeapons(b.hydratedPool, prefKinds, activeFaction)
      .map(w => tagWeaponRole(byId.get(w.id) || w));
    const { hydratedPool, ...rest } = b;
    return { ...rest, weapons: compact };
  });

  const exactLevelRec = buildExactLevelRecommendation({
    level,
    activeFaction,
    prefKinds,
    hydratedAll
  });

  return {
    level,
    clase,
    specName,
    raza: raceMeta?.id || 'all',
    raceMeta,
    activeFaction,
    weaponMode: resolvedModeKey,
    availableModes,
    activeModeMeta: activeMode,
    verdict: getEnchantVerdictForLevel(level),
    rule: activeMode.rule,
    exactLevelRec,
    brackets,
    bonusCards
  };
}

export function buildTradeMessage(enc) {
  if (!enc || enc.isAdviceOnly) return '';
  // /2 Trade siempre en inglés (idioma real del chat del servidor), sin importar el idioma de la web
  if (enc.slot === 'ranged_scope' || (enc.slot === 'shield' && enc.key.includes('spike')) || enc.key === 'iron_counterweight') {
    return `/2 WTB [${enc.chatEn}] — paying AH price or crafting tip!`;
  }
  return `/2 LF Enchanter for [${enc.chatEn}], have mats + tip!`;
}
