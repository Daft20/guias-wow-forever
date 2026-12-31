// Tablero Visual Interactivo "Ruta Sesenta" v3 (WoW Forever 1.60.1)
// Incluye: Set 0 completo (8/8 piezas: 5 BoP de mazmorra + 3 BoE de Subasta),
// carrusel con flechas (<- / ->), prioridad dorada estilo Consumibles,
// precios reales de Subasta (ah-prices.js + Auctionator.lua) y puente a Onyxia.

export const RUTA60_REALS_CAP = 165;
export const RUTA60_REALS_KEY = 'daft_ruta60_reals_v1';
export const RUTA60_STEPS_KEY = 'daft_ruta60_steps_v1';
export const RUTA60_T05_KEY = 'daft_ruta60_t05_v1';

export const RUTA60_QUICK_OPENERS = [
  {
    id: 'op_legacy',
    icon: 'assets/iconos/legado/prof_bartering.jpg',
    tagEs: 'Primeros 30 s · Tecla Y',
    tagEn: 'First 30s · Y Key',
    titleEs: 'Reajusta tu Legado antes de gastar oro',
    titleEn: 'Respec Legacy before spending gold',
    descEs: 'Quita Bien descansado y Talentoso. Activa Regateo 2/2 (-10 % NPC, ahorra ~100o en montura) y luego Reforzar 5/5 + Gourmet 3/3 + Permanencia 2/2.',
    descEn: 'Drop Well Rested and Talented. Grab Bartering 2/2 (-10% NPC, saves ~100g on mount), then Reinforce 5/5 + Gourmand 3/3 + Permanence 2/2.',
    ctaLabelEs: 'Abrir Legado (Y)',
    ctaLabelEn: 'Open Legacy (Y)',
    ctaAction: 'legacy'
  },
  {
    id: 'op_quests',
    icon: 'assets/iconos/farmeo/coin_gold.jpg',
    tagEs: 'Mito roto · Forever 1.60.1',
    tagEn: 'Myth busted · Forever 1.60.1',
    titleEs: 'No guardes misiones al 58: bárrelas al 60',
    titleEn: 'Skip hoarding at 58: sweep 48+ zones at 60',
    descEs: 'La XP extra al 60 ya NO se convierte en oro en Forever. Sube limpio y barre zonas 48+ intactas por su oro base mejorado (+150 a +250o).',
    descEn: 'Excess XP at 60 no longer converts to gold in Forever. Level cleanly and sweep untouched 48+ zones for boosted base gold (+150 to +250g).',
    ctaLabelEs: 'Ver Oro por Clase',
    ctaLabelEn: 'View Class Gold',
    ctaAction: 'gold'
  }
];

export const RUTA60_ONYXIA_BRIDGE = {
  icon: 'assets/iconos/ruta60/raid_drakefire.jpg',
  headIcon: 'assets/iconos/ruta60/raid_onyxia_head.jpg',
  dungeonId: '28-cumbre-de-roca-negra-superior',
  tagEs: 'Justo al cerrar tus azules · Antes de farmear oro',
  tagEn: 'Right after your blues · Before gold farming',
  titleEs: 'Deja listo tu acceso a Onyxia (Amuleto Pirodraco)',
  titleEn: 'Finish your Onyxia attunement (Drakefire Amulet)',
  descEs: 'Aprovecha que ya vas a Roca Negra (BRD / LBRS / UBRS) por tu Pecho Set 0 y llaves para matar al General Drakkisath con la cadena de Onyxia activa. Así te la quitas de encima y pasas a farmear tus 500–600o tranquilo.',
  descEn: 'Since you are already running Blackrock (BRD / LBRS / UBRS) for your Set 0 Chest and keys, finish General Drakkisath with the Onyxia chain active so you can farm your 500–600g stress-free.'
};

export const RUTA60_DAILY_REALS_DUNGEONS = [
  {
    id: 'brd_high',
    dungeonId: '25-profundidades-de-roca-negra',
    nameEs: 'Profundidades de Roca Negra',
    nameEn: 'Blackrock Depths (Upper)',
    lvl: '52–60',
    realsEst: 7,
    keyEs: 'Llave Sombratiniebla (atajo)',
    keyEn: 'Shadowforge Key (shortcut)',
    icon: 'assets/iconos/ruta60/key_shadowforge.jpg'
  },
  {
    id: 'lbrs',
    dungeonId: '26-cumbre-de-roca-negra-inferior',
    nameEs: 'Cumbre Inferior (LBRS)',
    nameEn: 'Lower Blackrock Spire',
    lvl: '55–60',
    realsEst: 8,
    keyEs: '3 gemas → Sello de Ascensión',
    keyEn: '3 gems → Seal of Ascension',
    icon: 'assets/iconos/ruta60/key_ascension.jpg'
  },
  {
    id: 'blackmaw',
    dungeonId: '27-bastion-faucenegra',
    nameEs: 'Bastión Faucenegra',
    nameEn: 'Blackmaw Hold (New)',
    lvl: '55–60',
    realsEst: 6,
    keyEs: 'Nueva · Neutral Fauces de Madera',
    keyEn: 'New · Timbermaw Neutral',
    icon: 'assets/iconos/ruta60/key_timbermaw.jpg'
  },
  {
    id: 'ubrs',
    dungeonId: '28-cumbre-de-roca-negra-superior',
    nameEs: 'Cumbre Superior (UBRS)',
    nameEn: 'Upper Blackrock Spire',
    lvl: '58–60',
    realsEst: 8,
    keyEs: 'Sello de Ascensión (oblig.)',
    keyEn: 'Seal of Ascension (req.)',
    icon: 'assets/iconos/ruta60/key_ascension.jpg'
  },
  {
    id: 'shapers',
    dungeonId: '29-el-bancal-del-creador',
    nameEs: 'El Bancal del Creador',
    nameEn: "Shaper's Terrace (New)",
    lvl: '58–60',
    realsEst: 6,
    keyEs: 'Nueva · Sin llave',
    keyEn: 'New · No key required',
    icon: 'assets/iconos/ruta60/key_shapers.jpg'
  },
  {
    id: 'dm_east',
    dungeonId: '30-la-masacre-este',
    nameEs: 'La Masacre: Este',
    nameEn: 'Dire Maul: East',
    lvl: '58–60',
    realsEst: 6,
    keyEs: 'Pusillín → Llave creciente',
    keyEn: 'Pusillin → Crescent Key',
    icon: 'assets/iconos/ruta60/key_crescent.jpg'
  },
  {
    id: 'dm_west',
    dungeonId: '31-la-masacre-oeste',
    nameEs: 'La Masacre: Oeste',
    nameEn: 'Dire Maul: West',
    lvl: '58–60',
    realsEst: 7,
    keyEs: 'Llave creciente / Ganzúa 300',
    keyEn: 'Crescent Key / Lockpick 300',
    icon: 'assets/iconos/ruta60/key_crescent.jpg'
  },
  {
    id: 'dm_north',
    dungeonId: '32-la-masacre-norte',
    nameEs: 'La Masacre: Norte (Tributo)',
    nameEn: 'Dire Maul: North (Tribute)',
    lvl: '58–60',
    realsEst: 7,
    keyEs: 'Llave creciente / Traje ogro',
    keyEn: 'Crescent Key / Ogre Suit',
    icon: 'assets/iconos/ruta60/key_gordok.jpg'
  },
  {
    id: 'scholo',
    dungeonId: '33-scholomance',
    nameEs: 'Scholomance',
    nameEn: 'Scholomance',
    lvl: '58–60',
    realsEst: 9,
    keyEs: 'Llave esqueleto / Ganzúa',
    keyEn: 'Skeleton Key / Lockpick',
    icon: 'assets/iconos/ruta60/key_skeleton.jpg'
  },
  {
    id: 'strat_live',
    dungeonId: '34-stratholme',
    nameEs: 'Stratholme (Lado Vivo)',
    nameEn: 'Stratholme (Live Side)',
    lvl: '58–60',
    realsEst: 7,
    keyEs: 'Llave Escarlata / Ganzúa 275',
    keyEn: 'Scarlet Key / Lockpick 275',
    icon: 'assets/iconos/ruta60/key_scarlet.jpg'
  },
  {
    id: 'strat_ud',
    dungeonId: '34-stratholme',
    nameEs: 'Stratholme (Lado No-Muerto)',
    nameEn: 'Stratholme (Undead Side)',
    lvl: '58–60',
    realsEst: 8,
    keyEs: 'Llave de la ciudad / Ganzúa 275',
    keyEn: 'Key to the City / Lockpick 275',
    icon: 'assets/iconos/ruta60/key_city.jpg'
  }
];

export const RUTA60_PIX_PRICES = [
  { cost: 5, labelEs: 'Caja de materiales', labelEn: 'Supply Crate', icon: 'assets/iconos/ruta60/real_crate.jpg', rarity: 'mat' },
  { cost: 50, labelEs: 'Reliquia (Ídolo / Tratado / Tótem)', labelEn: 'Relic (Idol / Libram / Totem)', icon: 'assets/iconos/ruta60/pal_libram.jpg', rarity: 'rare' },
  { cost: 75, labelEs: 'Anillo o Capa Pre-BiS', labelEn: 'Pre-BiS Ring or Cloak', icon: 'assets/iconos/ruta60/mage_cloak_pix.jpg', rarity: 'rare' },
  { cost: 100, labelEs: 'Cinturón épico de clase', labelEn: 'Class Epic Belt', icon: 'assets/iconos/ruta60/mage_belt_pix.jpg', rarity: 'epic' },
  { cost: 125, labelEs: 'Abalorio iLvl 65 (máx. 1)', labelEn: 'iLvl 65 Trinket (max 1)', icon: 'assets/iconos/ruta60/hun_blackhand_breadth.jpg', rarity: 'epic' }
];

// 4 etapas oficiales de Set 0.5 (Deliana en Forjaz / Mokvar en Orgrimmar)
// npcGold suma exactamente 223o en cuotas y componentes fijos de vendedor;
// los materiales usan sus iconos oficiales exactos y cruzan precios con la Subasta activa.
export const RUTA60_T05_STAGES = [
  {
    id: 't05_s1',
    stage: 1,
    slotIcon: 'assets/iconos/ruta60/slot_bracers.jpg',
    piecesEs: 'Brazales (T0 → T0.5)',
    piecesEn: 'Bracers (T0 → T0.5)',
    noteEs: '15 muestras de sangre o veneno (Cuna del Invierno / Silithus) + cuota fija.',
    noteEn: '15 blood or venom samples (Winterspring / Silithus) + fixed NPC fee.',
    npcGold: 20,
    mats: [
      { id: 0, qty: 15, nameEs: 'Muestras de sangre / veneno (campo)', nameEn: 'Blood / venom samples (farmed)', fallbackCopper: 0, freeFarm: true, icon: 'assets/iconos/ruta60/mat_blood_sample.jpg' }
    ]
  },
  {
    id: 't05_s2',
    stage: 2,
    slotIcon: 'assets/iconos/ruta60/slot_belt_gloves.jpg',
    piecesEs: 'Cinturón y Guantes',
    piecesEn: 'Belt & Gloves',
    noteEs: 'Destilador ectoplásmico + Vara elemental de Vi\'el (36o) + cuota NPC (40o).',
    noteEn: 'Ectoplasmic Distiller + Vi\'el\'s Fel Rod (36g) + NPC fee (40g).',
    npcGold: 76,
    mats: [
      { id: 16006, fallbackId: 12360, qty: 1, nameEs: 'Conversor de arcanita delicado', nameEn: 'Delicate Arcanite Converter', fallbackCopper: 260000, icon: 'assets/iconos/ruta60/mat_delicate_arcanite.jpg' },
      { id: 16203, qty: 4, nameEs: 'Esencia eterna superior', nameEn: 'Greater Eternal Essence', fallbackCopper: 34000, icon: 'assets/iconos/ruta60/mat_greater_eternal.jpg' },
      { id: 13423, qty: 10, nameEs: 'Aceite de escama pétrea', nameEn: 'Stonescale Oil', fallbackCopper: 18000, icon: 'assets/iconos/ruta60/mat_stonescale_oil.jpg' }
    ]
  },
  {
    id: 't05_s3',
    stage: 3,
    slotIcon: 'assets/iconos/ruta60/slot_boots_legs.jpg',
    piecesEs: 'Botas, Pantalones y Hombreras',
    piecesEn: 'Boots, Legs & Shoulders',
    noteEs: 'Cadena de Anthion Harmon + materiales de oficios y mazmorras.',
    noteEn: 'Anthion Harmon chain + crafting & dungeon materials.',
    npcGold: 0,
    mats: [
      { id: 11371, qty: 3, nameEs: 'Barra de hierro negro', nameEn: 'Dark Iron Bar', fallbackCopper: 40000, icon: 'assets/iconos/ruta60/mat_dark_iron_bar.jpg' },
      { id: 12810, qty: 20, nameEs: 'Cuero encantado', nameEn: 'Enchanted Leather', fallbackCopper: 24000, icon: 'assets/iconos/ruta60/mat_enchanted_leather.jpg' },
      { id: 14342, qty: 3, nameEs: 'Tela lunar', nameEn: 'Mooncloth', fallbackCopper: 420000, icon: 'assets/iconos/ruta60/mat_mooncloth.jpg' },
      { id: 15407, qty: 4, nameEs: 'Pellejo basto curado', nameEn: 'Cured Rugged Hide', fallbackCopper: 70000, icon: 'assets/iconos/ruta60/mat_cured_rugged.jpg' },
      { id: 20520, qty: 4, nameEs: 'Runa oscura', nameEn: 'Dark Rune', fallbackCopper: 55000, icon: 'assets/iconos/ruta60/mat_dark_rune.jpg' },
      { id: 14344, qty: 8, nameEs: 'Fragmento brillante grande', nameEn: 'Large Brilliant Shard', fallbackCopper: 22500, icon: 'assets/iconos/ruta60/mat_brilliant_shard.jpg' }
    ]
  },
  {
    id: 't05_s4',
    stage: 4,
    slotIcon: 'assets/iconos/ruta60/slot_helm_chest.jpg',
    piecesEs: 'Casco y Pechera (Lord Valthalak)',
    piecesEn: 'Helm & Chest (Lord Valthalak)',
    noteEs: 'Blandón sagrado (127o de vendedor) + invocación de espíritus y Valthalak en UBRS.',
    noteEn: 'Hallowed Brazier (127g vendor mats) + spirit summons & Valthalak in UBRS.',
    npcGold: 127,
    mats: [
      { id: 13512, qty: 1, nameEs: 'Frasco de poder supremo', nameEn: 'Flask of Supreme Power', fallbackCopper: 230000, icon: 'assets/iconos/ruta60/mat_flask_supreme.jpg' }
    ]
  }
];

export const RUTA60_GOLD_ENGINES = [
  {
    id: 'ge_dng',
    icon: 'assets/iconos/ruta60/real_coin.jpg',
    statEs: '+100–200o',
    statEn: '+100–200g',
    titleEs: 'Botín natural en mazmorras',
    titleEn: 'Natural dungeon loot',
    descEs: 'Mientras completas tus azules y Reales diarios (Días 1–3) acumulas oro en plata, grises y drops vendibles.',
    descEn: 'Collected passively while finishing your Pre-BiS blues and daily Reals (Days 1–3).'
  },
  {
    id: 'ge_de',
    icon: 'assets/iconos/ruta60/mat_nexus_crystal.jpg',
    statEs: '0 Encant.',
    statEn: '0 Ench.',
    titleEs: 'Desencanta BoP viejos',
    titleEn: 'Disenchant old BoP drops',
    descEs: 'En Forever puedes desencantar con nivel 0 de Encantamiento: Fragmento brillante (~2,2o) o Cristal de nexo (~48o) vs 3o NPC.',
    descEn: 'You can disenchant at Enchanting level 0: Large Brilliant Shard (~2.2g) or Nexus Crystal (~48g) vs 3g vendor.'
  },
  {
    id: 'ge_quests',
    icon: 'assets/iconos/mision.jpg',
    statEs: '+150–250o',
    statEn: '+150–250g',
    titleEs: 'Barre zonas Nv. 48+ intactas',
    titleEn: 'Sweep untouched 48+ zones',
    descEs: 'Cuna del Invierno, Tierras de la Peste, Estepas Ardientes y Silithus rinden oro base mejorado directo al 60.',
    descEn: 'Winterspring, Plaguelands, Burning Steppes and Silithus pay boosted base gold directly at 60.'
  },
  {
    id: 'ge_study',
    icon: 'assets/iconos/legado/prof_dedicated_study.jpg',
    statEs: 'Cada 23 h',
    statEn: 'Every 23h',
    titleEs: 'Estudio dedicado + Ruta de clase',
    titleEn: 'Dedicated Study + Class Farm',
    descEs: 'Combina los enfriamientos diarios de oficios con la mejor mazmorra u oro/h neto de tu clase.',
    descEn: 'Pair daily profession cooldowns with your class top net gold/hour farm.'
  }
];

export const RUTA60_CLASSES = {
  Mago: {
    set0Es: 'Galas de Magister', set0En: "Magister's Regalia",
    set05Es: 'Galas de Hechicero', set05En: "Sorcerer's Regalia",
    roleEs: 'Lanzador de hechizos (DPS)', roleEn: 'Spellcaster DPS',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/mage_t0_helm.jpg', nameEs: 'Corona de Magíster', nameEn: "Magister's Crown" },
        { icon: 'assets/iconos/ruta60/mage_t0_robe.jpg', nameEs: 'Toga de Magíster', nameEn: "Magister's Robes" }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/mage_t05_helm.jpg', nameEs: 'Corona de Hechicero', nameEn: "Sorcerer's Crown" },
        { icon: 'assets/iconos/ruta60/mage_t05_robe.jpg', nameEs: 'Toga de Hechicero', nameEn: "Sorcerer's Robes" }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Corona de Magíster', nameEn: "Magister's Crown", whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/mage_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Manto de Magíster', nameEn: "Magister's Mantle", whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/mage_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Toga de Magíster', nameEn: "Magister's Robes", whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/mage_t0_robe.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Ataduras de Magíster', nameEn: "Magister's Bindings", whereEs: 'Subasta / UBRS', whereEn: 'AH / UBRS', isBoe: true, icon: 'assets/iconos/ruta60/mage_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guantes de Magíster', nameEn: "Magister's Gloves", whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/mage_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón de Magíster', nameEn: "Magister's Belt", whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/mage_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Leotardos de Magíster', nameEn: "Magister's Leggings", whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/mage_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas de Magíster', nameEn: "Magister's Boots", whereEs: 'Stratholme (Vivo)', whereEn: 'Stratholme (Live)', isBoe: false, icon: 'assets/iconos/ruta60/mage_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme',
        labelEn: 'Stratholme',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/mage_t0_legs.jpg', rarity: 'rare', nameEs: 'Leotardos de Magíster', nameEn: "Magister's Leggings", slotEs: 'Piernas Set 0 · Barón', slotEn: 'Set 0 Legs · Baron' },
          { icon: 'assets/iconos/ruta60/mage_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas de Magíster', nameEn: "Magister's Boots", slotEs: 'Pies Set 0 · Vivo', slotEn: 'Set 0 Boots · Live' },
          { icon: 'assets/iconos/ruta60/mage_crimson_hat.jpg', rarity: 'rare', nameEs: 'Gorro carmesí de fieltro', nameEn: 'Crimson Felt Hat', slotEs: 'Pre-BiS · Magistrado', slotEn: 'Pre-BiS · Magistrate' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '33-scholomance',
        banner: 'assets/mazmorras/map_33_wpl.jpg',
        lvl: '58–60',
        labelEs: 'Scholomance',
        labelEn: 'Scholomance',
        tagEs: 'Prioridad #2 · Set 0 y arma',
        tagEn: 'Priority #2 · Set 0 & weapon',
        loot: [
          { icon: 'assets/iconos/ruta60/mage_t0_helm.jpg', rarity: 'rare', nameEs: 'Corona de Magíster', nameEn: "Magister's Crown", slotEs: 'Casco Set 0 · Gandling', slotEn: 'Set 0 Helm · Gandling' },
          { icon: 'assets/iconos/ruta60/mage_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Manto de Magíster', nameEn: "Magister's Mantle", slotEs: 'Hombros Set 0 · Ras', slotEn: 'Set 0 Shoulders · Ras' },
          { icon: 'assets/iconos/ruta60/mage_witchblade.jpg', rarity: 'rare', nameEs: 'Hoja de bruja / Estilo', nameEn: 'Witchblade / Stylus', slotEs: 'Daga y Varita Pre-BiS', slotEn: 'Pre-BiS Dagger & Wand' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip dungeon RNG',
        loot: [
          { ahId: 16683, fallbackCopper: 180000, icon: 'assets/iconos/ruta60/mage_t0_bracers.jpg', rarity: 'rare', nameEs: 'Ataduras de Magíster', nameEn: "Magister's Bindings", slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16684, fallbackCopper: 220000, icon: 'assets/iconos/ruta60/mage_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes de Magíster', nameEn: "Magister's Gloves", slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16685, fallbackCopper: 250000, icon: 'assets/iconos/ruta60/mage_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón de Magíster', nameEn: "Magister's Belt", slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 14136, fallbackCopper: 950000, icon: 'assets/iconos/ruta60/mage_ah_winter_robe.jpg', rarity: 'rare', nameEs: 'Toga noche de invierno', nameEn: 'Robe of Winter Night', slotEs: 'Pre-BiS BoE · Escarcha', slotEn: 'Pre-BiS BoE · Frost' }
        ]
      },
      {
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Pecho Set 0 + Onyxia',
        tagEn: 'Set 0 Chest + Onyxia',
        loot: [
          { icon: 'assets/iconos/ruta60/mage_t0_robe.jpg', rarity: 'rare', nameEs: 'Toga de Magíster', nameEn: "Magister's Robes", slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/raid_drakefire.jpg', rarity: 'rare', nameEs: 'Amuleto Pirodraco', nameEn: 'Drakefire Amulet', slotEs: 'Acceso Onyxia 40J', slotEn: 'Onyxia 40m Attune' },
          { icon: 'assets/iconos/ruta60/mage_trinket_reed.jpg', rarity: 'rare', nameEs: 'Caña de brezal', nameEn: 'Briarwood Reed', slotEs: 'Abalorio · Jed', slotEn: 'Trinket · Jed' }
        ]
      },
      {
        dungeonId: '29-el-bancal-del-creador',
        banner: 'assets/mazmorras/ref_29_bancal_creador.jpg',
        lvl: '58–60',
        isNew: true,
        labelEs: 'El Bancal del Creador',
        labelEn: "Shaper's Terrace",
        tagEs: 'Nueva · Sin llave',
        tagEn: 'New · No key',
        loot: [
          { icon: 'assets/iconos/ruta60/mage_star_mystaria.jpg', rarity: 'rare', nameEs: 'Azules altos Forever', nameEn: 'High-ilvl Forever Blues', slotEs: 'Hechizos', slotEn: 'Caster' },
          { icon: 'assets/iconos/ruta60/real_coin.jpg', rarity: 'epic', nameEs: '+6 Reales diarios', nameEn: '+6 Daily Reals', slotEs: 'Sin llave', slotEn: 'No key' }
        ]
      }
    ],
    pix: [
      { cost: 75, icon: 'assets/iconos/ruta60/mage_cloak_pix.jpg', rarity: 'rare', itemEs: 'Capa de tejido arcano', itemEn: 'Arcanoweave Cloak', slotEs: 'Compra real de Daft', slotEn: "Daft's real pick" },
      { cost: 100, icon: 'assets/iconos/ruta60/mage_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón del mago', itemEn: "Magician's Cord", slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 125, icon: 'assets/iconos/ruta60/mage_trinket_reed.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 (daño)', itemEn: 'iLvl 65 DPS Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Poder hechizos (+6)', labelEn: 'Neck: Spell Power (+6)', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_sp.jpg' },
      { labelEs: 'Arma firme: Poder hechizos / Revelación', labelEn: 'Weapon: Spell Power / Revelation', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_spell_power.jpg' }
    ]
  },
  Guerrero: {
    set0Es: 'Armadura de Valor', set0En: 'Battlegear of Valor',
    set05Es: 'Armadura de Heroísmo', set05En: 'Battlegear of Heroism',
    roleEs: 'DPS cuerpo a cuerpo / Tanque', roleEn: 'Melee DPS / Tank',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/war_t0_helm.jpg', nameEs: 'Yelmo de Valor', nameEn: 'Helm of Valor' },
        { icon: 'assets/iconos/ruta60/war_t0_chest.jpg', nameEs: 'Coraza de Valor', nameEn: 'Breastplate of Valor' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/war_t05_helm.jpg', nameEs: 'Yelmo de Heroísmo', nameEn: 'Helm of Heroism' },
        { icon: 'assets/iconos/ruta60/war_t05_chest.jpg', nameEs: 'Coraza de Heroísmo', nameEn: 'Breastplate of Heroism' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Yelmo de Valor', nameEn: 'Helm of Valor', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/war_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Hombreras de Valor', nameEn: 'Spaulders of Valor', whereEs: 'UBRS (Rend)', whereEn: 'UBRS (Rend)', isBoe: false, icon: 'assets/iconos/ruta60/war_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Coraza de Valor', nameEn: 'Breastplate of Valor', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/war_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales de Valor', nameEn: 'Bracers of Valor', whereEs: 'Subasta / BRD', whereEn: 'AH / BRD', isBoe: true, icon: 'assets/iconos/ruta60/war_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guanteletes de Valor', nameEn: 'Gauntlets of Valor', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/war_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón de Valor', nameEn: 'Belt of Valor', whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/war_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Musleras de Valor', nameEn: 'Legplates of Valor', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/war_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas de Valor', nameEn: 'Boots of Valor', whereEs: 'Scholomance (Kirtonos)', whereEn: 'Scholomance (Kirtonos)', isBoe: false, icon: 'assets/iconos/ruta60/war_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #1 · Pecho y arma',
        tagEn: 'Priority #1 · Chest & sword',
        loot: [
          { icon: 'assets/iconos/ruta60/war_t0_chest.jpg', rarity: 'rare', nameEs: 'Coraza de Valor', nameEn: 'Breastplate of Valor', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/war_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Hombreras de Valor', nameEn: 'Spaulders of Valor', slotEs: 'Hombros Set 0 · Rend', slotEn: 'Set 0 Shoulders · Rend' },
          { icon: 'assets/iconos/ruta60/war_dalrend_mh.jpg', rarity: 'rare', nameEs: "Carga sagrada de Dal'Rend", nameEn: "Dal'Rend's Sacred Charge", slotEs: 'Espada 1M + Escudo', slotEn: '1H Sword & Shield' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '25-profundidades-de-roca-negra',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '52–60',
        labelEs: 'Profundidades (BRD)',
        labelEn: 'Blackrock Depths (BRD)',
        tagEs: 'Prioridad #2 · Piezas clave',
        tagEn: 'Priority #2 · Key BiS',
        loot: [
          { icon: 'assets/iconos/ruta60/war_savage_chain.jpg', rarity: 'epic', nameEs: 'Malla gladiador salvaje', nameEn: 'Savage Gladiator Chain', slotEs: 'Pechera · Arena', slotEn: 'Chest · Arena' },
          { icon: 'assets/iconos/ruta60/war_hoj.jpg', rarity: 'rare', nameEs: 'Mano de la Justicia', nameEn: 'Hand of Justice', slotEs: 'Abalorio (1.60.1)', slotEn: 'Trinket (1.60.1)' },
          { icon: 'assets/iconos/ruta60/war_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales de Valor', nameEn: 'Bracers of Valor', slotEs: 'Muñecas Set 0', slotEn: 'Set 0 Bracers' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Ahorra vueltas en placas',
        tagEn: 'Skip plate RNG',
        loot: [
          { ahId: 16735, fallbackCopper: 220000, icon: 'assets/iconos/ruta60/war_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales de Valor', nameEn: 'Bracers of Valor', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16736, fallbackCopper: 240000, icon: 'assets/iconos/ruta60/war_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón de Valor', nameEn: 'Belt of Valor', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 16737, fallbackCopper: 260000, icon: 'assets/iconos/ruta60/war_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guanteletes de Valor', nameEn: 'Gauntlets of Valor', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 15062, fallbackCopper: 2420000, icon: 'assets/iconos/ruta60/war_ah_devilsaur_l.jpg', rarity: 'rare', nameEs: 'Leotardos de demosaurio', nameEn: 'Devilsaur Leggings', slotEs: 'Pre-BiS BoE · +2 % crítico', slotEn: 'Pre-BiS BoE · +2% crit' }
        ]
      },
      {
        dungeonId: '33-scholomance',
        banner: 'assets/mazmorras/map_33_wpl.jpg',
        lvl: '58–60',
        labelEs: 'Scholomance y Stratholme',
        labelEn: 'Scholomance & Stratholme',
        tagEs: 'Casco, Botas y Piernas',
        tagEn: 'Helm, Boots & Legs',
        loot: [
          { icon: 'assets/iconos/ruta60/war_t0_helm.jpg', rarity: 'rare', nameEs: 'Yelmo de Valor', nameEn: 'Helm of Valor', slotEs: 'Casco Set 0 · Gandling', slotEn: 'Set 0 Helm · Gandling' },
          { icon: 'assets/iconos/ruta60/war_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas de Valor', nameEn: 'Boots of Valor', slotEs: 'Pies Set 0 · Kirtonos', slotEn: 'Set 0 Boots · Kirtonos' },
          { icon: 'assets/iconos/ruta60/war_t0_legs.jpg', rarity: 'rare', nameEs: 'Musleras de Valor (Strat)', nameEn: 'Legplates of Valor (Strat)', slotEs: 'Piernas Set 0 · Barón', slotEn: 'Set 0 Legs · Baron' }
        ]
      },
      {
        dungeonId: '27-bastion-faucenegra',
        banner: 'assets/mazmorras/ref_27_bastion_faucenegra.jpg',
        lvl: '55–60',
        isNew: true,
        labelEs: 'Bastión Faucenegra',
        labelEn: 'Blackmaw Hold',
        tagEs: 'Nueva · Placas',
        tagEn: 'New · Plates',
        loot: [
          { icon: 'assets/iconos/ruta60/war_brigam_girdle.jpg', rarity: 'rare', nameEs: 'Placas + Relicario de Tyr', nameEn: 'Plates + Reliquary of Tyr', slotEs: 'Misión grupal', slotEn: 'Group quest' },
          { icon: 'assets/iconos/ruta60/real_coin.jpg', rarity: 'epic', nameEs: '+6 Reales diarios', nameEn: '+6 Daily Reals', slotEs: 'Neutral', slotEn: 'Neutral' }
        ]
      }
    ],
    pix: [
      { cost: 75, icon: 'assets/iconos/ruta60/war_cloak_stoneskin.jpg', rarity: 'rare', itemEs: 'Capa o anillo de fuerza / golpe', itemEn: 'Str / Hit Cloak or Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/war_brigam_girdle.jpg', rarity: 'epic', itemEs: 'Cinturón épico de placas', itemEn: 'Epic Plate Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 125, icon: 'assets/iconos/ruta60/hun_blackhand_breadth.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 combate / def.', itemEn: 'iLvl 65 Combat / Def Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: +5 Defensa / +5 Fuerza', labelEn: 'Neck: +5 Def / +5 Str', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_def.jpg' },
      { labelEs: 'Arma: Cruzado / Recuperación', labelEn: 'Weapon: Crusader / Recovery', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_crusader.jpg' }
    ]
  },
  Pícaro: {
    set0Es: 'Armadura Sombría', set0En: 'Shadowcraft Armor',
    set05Es: 'Armadura de Mantoscuro', set05En: 'Darkmantle Armor',
    roleEs: 'DPS cuerpo a cuerpo', roleEn: 'Melee DPS',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/rog_t0_helm.jpg', nameEs: 'Gorro Arte Sombría', nameEn: 'Shadowcraft Cap' },
        { icon: 'assets/iconos/ruta60/rog_t0_chest.jpg', nameEs: 'Guerrera Arte Sombría', nameEn: 'Shadowcraft Tunic' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/rog_t05_helm.jpg', nameEs: 'Gorro Mantoscuro', nameEn: 'Darkmantle Cap' },
        { icon: 'assets/iconos/ruta60/rog_t05_chest.jpg', nameEs: 'Guerrera Mantoscuro', nameEn: 'Darkmantle Tunic' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Gorro Arte Sombría', nameEn: 'Shadowcraft Cap', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/rog_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Bufas Arte Sombría', nameEn: 'Shadowcraft Spaulders', whereEs: 'Stratholme (Vivo)', whereEn: 'Stratholme (Live)', isBoe: false, icon: 'assets/iconos/ruta60/rog_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Guerrera Arte Sombría', nameEn: 'Shadowcraft Tunic', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/rog_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales Arte Sombría', nameEn: 'Shadowcraft Bracers', whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/rog_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guantes Arte Sombría', nameEn: 'Shadowcraft Gloves', whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/rog_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón Arte Sombría', nameEn: 'Shadowcraft Belt', whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/rog_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Pantalones Arte Sombría', nameEn: 'Shadowcraft Pants', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/rog_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas Arte Sombría', nameEn: 'Shadowcraft Boots', whereEs: 'Scholomance (Rattlegore)', whereEn: 'Scholomance (Rattlegore)', isBoe: false, icon: 'assets/iconos/ruta60/rog_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #1 · Pecho y espadas',
        tagEn: 'Priority #1 · Chest & swords',
        loot: [
          { icon: 'assets/iconos/ruta60/rog_t0_chest.jpg', rarity: 'rare', nameEs: 'Guerrera Arte Sombría', nameEn: 'Shadowcraft Tunic', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/war_dalrend_mh.jpg', rarity: 'rare', nameEs: "Espadas gemelas Dal'Rend", nameEn: "Dal'Rend Twin Swords", slotEs: 'Mano izq. + der.', slotEn: 'MH + OH Swords' },
          { icon: 'assets/iconos/ruta60/war_truestrike.jpg', rarity: 'rare', nameEs: 'Hombreras Golpe Certero', nameEn: 'Truestrike Shoulders', slotEs: 'Pre-BiS · Rend', slotEn: 'Pre-BiS · Rend' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '26-cumbre-de-roca-negra-inferior',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '55–60',
        labelEs: 'Cumbre Inferior (LBRS)',
        labelEn: 'Lower Blackrock Spire',
        tagEs: 'Prioridad #2 · Llave y manos',
        tagEn: 'Priority #2 · Key & gloves',
        loot: [
          { icon: 'assets/iconos/ruta60/rog_blackcrow.jpg', rarity: 'rare', nameEs: 'Cuervo Negro (ballesta)', nameEn: 'Blackcrow', slotEs: 'A distancia', slotEn: 'Ranged' },
          { icon: 'assets/iconos/ruta60/rog_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes Arte Sombría', nameEn: 'Shadowcraft Gloves', slotEs: 'Manos Set 0 · Vosh\'gajin', slotEn: 'Set 0 Gloves · Vosh' },
          { icon: 'assets/iconos/ruta60/key_ascension.jpg', rarity: 'rare', nameEs: '3 gemas Sello Ascensión', nameEn: '3 Seal of Ascension gems', slotEs: 'Llave UBRS', slotEn: 'UBRS key' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip leather RNG',
        loot: [
          { ahId: 16710, fallbackCopper: 210000, icon: 'assets/iconos/ruta60/rog_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales Arte Sombría', nameEn: 'Shadowcraft Bracers', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16712, fallbackCopper: 230000, icon: 'assets/iconos/ruta60/rog_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes Arte Sombría', nameEn: 'Shadowcraft Gloves', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16713, fallbackCopper: 245000, icon: 'assets/iconos/ruta60/rog_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón Arte Sombría', nameEn: 'Shadowcraft Belt', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 2244, fallbackCopper: 9800000, icon: 'assets/iconos/ruta60/rog_ah_krol.jpg', rarity: 'epic', nameEs: 'Hoja de Krol', nameEn: 'Krol Blade', slotEs: 'Espada épica BoE', slotEn: 'Epic BoE Sword' }
        ]
      },
      {
        dungeonId: '33-scholomance',
        banner: 'assets/mazmorras/map_33_wpl.jpg',
        lvl: '58–60',
        labelEs: 'Scholomance y Stratholme',
        labelEn: 'Scholomance & Stratholme',
        tagEs: 'Casco, Botas y Piernas',
        tagEn: 'Helm, Boots & Legs',
        loot: [
          { icon: 'assets/iconos/ruta60/rog_t0_helm.jpg', rarity: 'rare', nameEs: 'Gorro Arte Sombría', nameEn: 'Shadowcraft Cap', slotEs: 'Casco Set 0 · Gandling', slotEn: 'Set 0 Helm · Gandling' },
          { icon: 'assets/iconos/ruta60/rog_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas Arte Sombría', nameEn: 'Shadowcraft Boots', slotEs: 'Pies Set 0 · Rattlegore', slotEn: 'Set 0 Boots · Scholo' },
          { icon: 'assets/iconos/ruta60/rog_t0_legs.jpg', rarity: 'rare', nameEs: 'Pantalones / Bufas (Strat)', nameEn: 'Pants / Spaulders (Strat)', slotEs: 'Piernas y Hombros', slotEn: 'Legs & Shoulders' }
        ]
      },
      {
        dungeonId: '32-la-masacre-norte',
        banner: 'assets/mazmorras/map_30_feralas.jpg',
        lvl: '58–60',
        labelEs: 'La Masacre Norte',
        labelEn: 'Dire Maul North',
        tagEs: 'Tributo Gordok',
        tagEn: 'Tribute chest',
        loot: [
          { icon: 'assets/iconos/ruta60/rog_tarnished_ring.jpg', rarity: 'rare', nameEs: 'Anillo élfico deslustrado', nameEn: 'Tarnished Elven Ring', slotEs: 'Anillo Pre-BiS', slotEn: 'Pre-BiS Ring' },
          { icon: 'assets/iconos/ruta60/rog_cadaverous.jpg', rarity: 'rare', nameEs: 'Armadura cadavérica', nameEn: 'Cadaverous Armor', slotEs: 'Cuero · Scholo', slotEn: 'Leather · Scholo' }
        ]
      }
    ],
    pix: [
      { cost: 100, icon: 'assets/iconos/ruta60/rog_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón de asesino', itemEn: "Assassin's Waistguard", slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 75, icon: 'assets/iconos/ruta60/rog_cape_blackbaron.jpg', rarity: 'rare', itemEs: 'Capa / Anillo de agilidad', itemEn: 'Agility & Hit Cloak / Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 125, icon: 'assets/iconos/ruta60/hun_blackhand_breadth.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 combate', itemEn: 'iLvl 65 Combat Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Agilidad (+5)', labelEn: 'Neck: Agility (+5)', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_agi.jpg' },
      { labelEs: 'Armas: Cruzado + Agilidad 1M', labelEn: 'Weapons: Crusader + 1H Agi', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_agility_1h.jpg' }
    ]
  },
  Sacerdote: {
    set0Es: 'Vestiduras de Devoto', set0En: 'Vestments of the Devout',
    set05Es: 'Vestiduras de Virtuoso', set05En: 'Vestments of the Virtuous',
    roleEs: 'Sanador / Sombras DPS', roleEn: 'Healer / Shadow DPS',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/pri_t0_helm.jpg', nameEs: 'Corona de Devoto', nameEn: 'Devout Crown' },
        { icon: 'assets/iconos/ruta60/pri_t0_robe.jpg', nameEs: 'Toga de Devoto', nameEn: 'Devout Robe' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/pri_t05_helm.jpg', nameEs: 'Corona de Virtuoso', nameEn: 'Virtuous Crown' },
        { icon: 'assets/iconos/ruta60/pri_t05_robe.jpg', nameEs: 'Toga de Virtuoso', nameEn: 'Virtuous Robe' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Corona de Devoto', nameEn: 'Devout Crown', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/pri_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Manto de Devoto', nameEn: 'Devout Mantle', whereEs: 'UBRS (Solakar)', whereEn: 'UBRS (Solakar)', isBoe: false, icon: 'assets/iconos/ruta60/pri_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Toga de Devoto', nameEn: 'Devout Robe', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/pri_t0_robe.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales de Devoto', nameEn: 'Devout Bracers', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/pri_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guantes de Devoto', nameEn: 'Devout Gloves', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/pri_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón de Devoto', nameEn: 'Devout Belt', whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/pri_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Falda de Devoto', nameEn: 'Devout Skirt', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/pri_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Sandalias de Devoto', nameEn: 'Devout Sandals', whereEs: 'Stratholme (Maleki)', whereEn: 'Stratholme (Maleki)', isBoe: false, icon: 'assets/iconos/ruta60/pri_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme',
        labelEn: 'Stratholme',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/pri_t0_legs.jpg', rarity: 'rare', nameEs: 'Falda de Devoto', nameEn: 'Devout Skirt', slotEs: 'Piernas Set 0 · Barón', slotEn: 'Set 0 Legs · Baron' },
          { icon: 'assets/iconos/ruta60/pri_t0_boots.jpg', rarity: 'rare', nameEs: 'Sandalias de Devoto', nameEn: 'Devout Sandals', slotEs: 'Pies Set 0 · Maleki', slotEn: 'Set 0 Boots · Maleki' },
          { icon: 'assets/iconos/ruta60/pri_robes_exalted.jpg', rarity: 'rare', nameEs: 'Toga de los Exaltados', nameEn: 'Robes of the Exalted', slotEs: 'Pecho Pre-BiS · Sanación', slotEn: 'Pre-BiS Healing Chest' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #2 · Pecho y Hombros',
        tagEn: 'Priority #2 · Chest & Mantle',
        loot: [
          { icon: 'assets/iconos/ruta60/pri_t0_robe.jpg', rarity: 'rare', nameEs: 'Toga de Devoto', nameEn: 'Devout Robe', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/pri_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Manto de Devoto', nameEn: 'Devout Mantle', slotEs: 'Hombros Set 0 · Solakar', slotEn: 'Set 0 Mantle · Solakar' },
          { icon: 'assets/iconos/ruta60/raid_drakefire.jpg', rarity: 'rare', nameEs: 'Amuleto Pirodraco', nameEn: 'Drakefire Amulet', slotEs: 'Acceso Onyxia 40J', slotEn: 'Onyxia 40m Attune' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip cloth RNG',
        loot: [
          { ahId: 16697, fallbackCopper: 150000, icon: 'assets/iconos/ruta60/pri_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales de Devoto', nameEn: 'Devout Bracers', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16692, fallbackCopper: 185000, icon: 'assets/iconos/ruta60/pri_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes de Devoto', nameEn: 'Devout Gloves', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16696, fallbackCopper: 195000, icon: 'assets/iconos/ruta60/pri_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón de Devoto', nameEn: 'Devout Belt', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 13102, fallbackCopper: 420000, icon: 'assets/iconos/ruta60/pri_ah_cassandra.jpg', rarity: 'rare', nameEs: 'Gracia de Cassandra', nameEn: "Cassandra's Grace", slotEs: 'Casco Pre-BiS BoE', slotEn: 'Pre-BiS BoE Helm' }
        ]
      },
      {
        dungeonId: '25-profundidades-de-roca-negra',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '52–60',
        labelEs: 'Profundidades (BRD)',
        labelEn: 'Blackrock Depths (BRD)',
        tagEs: 'Maza y abalorio',
        tagEn: 'Mace & trinket',
        loot: [
          { icon: 'assets/iconos/ruta60/pri_hammer_grace.jpg', rarity: 'rare', nameEs: 'El Martillo de Gracia', nameEn: 'The Hammer of Grace', slotEs: 'Maza 1M', slotEn: '1H Mace' },
          { icon: 'assets/iconos/ruta60/pri_second_wind.jpg', rarity: 'rare', nameEs: 'Segundo Aliento', nameEn: 'Second Wind', slotEs: 'Abalorio', slotEn: 'Trinket' }
        ]
      },
      {
        dungeonId: '31-la-masacre-oeste',
        banner: 'assets/mazmorras/map_30_feralas.jpg',
        lvl: '58–60',
        labelEs: 'La Masacre Oeste / Scholo',
        labelEn: 'Dire Maul West / Scholo',
        tagEs: 'Casco y MP5',
        tagEn: 'Helm & MP5',
        loot: [
          { icon: 'assets/iconos/ruta60/pri_t0_helm.jpg', rarity: 'rare', nameEs: 'Corona de Devoto (Scholo)', nameEn: 'Devout Crown (Scholo)', slotEs: 'Casco Set 0', slotEn: 'Set 0 Helm' },
          { icon: 'assets/iconos/ruta60/pri_padre_trousers.jpg', rarity: 'rare', nameEs: 'Pantalones del Padre', nameEn: "Padre's Trousers", slotEs: 'Piernas Pre-BiS', slotEn: 'Pre-BiS Legs' }
        ]
      }
    ],
    pix: [
      { cost: 75, icon: 'assets/iconos/ruta60/mage_cloak_pix.jpg', rarity: 'rare', itemEs: 'Capa / Anillo sanación o sombras', itemEn: 'Heal / Shadow Cloak or Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/pri_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón del penitente', itemEn: "Penitent's Cinch", slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 125, icon: 'assets/iconos/ruta60/pri_second_wind.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 espíritu', itemEn: 'iLvl 65 Spirit Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Sanación / Hechizos (+6)', labelEn: 'Neck: Heal / Spell Power (+6)', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_heal.jpg' },
      { labelEs: 'Arma: Perspicacia / Sanación', labelEn: 'Weapon: Insight / Healing', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_insight.jpg' }
    ]
  },
  Paladín: {
    set0Es: 'Armadura Forjaluz', set0En: 'Lightforge Armor',
    set05Es: 'Armadura Forja del Alma', set05En: 'Soulforge Armor',
    roleEs: 'Tanque / Sanador / Retribución', roleEn: 'Tank / Healer / Retribution',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/pal_t0_helm.jpg', nameEs: 'Yelmo Forjaluz', nameEn: 'Lightforge Helm' },
        { icon: 'assets/iconos/ruta60/pal_t0_chest.jpg', nameEs: 'Coraza Forjaluz', nameEn: 'Lightforge Breastplate' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/pal_t05_helm.jpg', nameEs: 'Yelmo Forja del Alma', nameEn: 'Soulforge Helm' },
        { icon: 'assets/iconos/ruta60/pal_t05_chest.jpg', nameEs: 'Coraza Forja del Alma', nameEn: 'Soulforge Breastplate' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Yelmo Forjaluz', nameEn: 'Lightforge Helm', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/pal_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Espaldares Forjaluz', nameEn: 'Lightforge Spaulders', whereEs: 'UBRS (La Bestia)', whereEn: 'UBRS (The Beast)', isBoe: false, icon: 'assets/iconos/ruta60/pal_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Coraza Forjaluz', nameEn: 'Lightforge Breastplate', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/pal_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales Forjaluz', nameEn: 'Lightforge Bracers', whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/pal_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guanteletes Forjaluz', nameEn: 'Lightforge Gauntlets', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/pal_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón Forjaluz', nameEn: 'Lightforge Belt', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/pal_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Musleras Forjaluz', nameEn: 'Lightforge Legplates', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/pal_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas Forjaluz', nameEn: 'Lightforge Boots', whereEs: 'Stratholme (Balnazzar)', whereEn: 'Stratholme (Live)', isBoe: false, icon: 'assets/iconos/ruta60/pal_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme Vivo / No-Muerto',
        labelEn: 'Stratholme Live / UD',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/pal_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas Forjaluz', nameEn: 'Lightforge Boots', slotEs: 'Pies Set 0 · Balnazzar', slotEn: 'Set 0 Boots · Live' },
          { icon: 'assets/iconos/ruta60/pal_t0_legs.jpg', rarity: 'rare', nameEs: 'Musleras Forjaluz', nameEn: 'Lightforge Legplates', slotEs: 'Piernas Set 0 · Barón', slotEn: 'Set 0 Legs · Baron' },
          { icon: 'assets/iconos/ruta60/pal_crest_retrib.jpg', rarity: 'rare', nameEs: 'Cresta de Retribución', nameEn: 'Crest of Retribution', slotEs: 'Escudo Pre-BiS', slotEn: 'Pre-BiS Shield' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #2 · Pecho y Hombros',
        tagEn: 'Priority #2 · Chest & Shoulders',
        loot: [
          { icon: 'assets/iconos/ruta60/pal_t0_chest.jpg', rarity: 'rare', nameEs: 'Coraza Forjaluz', nameEn: 'Lightforge Breastplate', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/pal_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Espaldares Forjaluz', nameEn: 'Lightforge Spaulders', slotEs: 'Hombros Set 0 · La Bestia', slotEn: 'Set 0 Shoulders · Beast' },
          { icon: 'assets/iconos/ruta60/raid_drakefire.jpg', rarity: 'rare', nameEs: 'Amuleto Pirodraco', nameEn: 'Drakefire Amulet', slotEs: 'Acceso Onyxia 40J', slotEn: 'Onyxia 40m Attune' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip plate RNG',
        loot: [
          { ahId: 16722, fallbackCopper: 185000, icon: 'assets/iconos/ruta60/pal_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales Forjaluz', nameEn: 'Lightforge Bracers', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16724, fallbackCopper: 215000, icon: 'assets/iconos/ruta60/pal_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guanteletes Forjaluz', nameEn: 'Lightforge Gauntlets', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16723, fallbackCopper: 225000, icon: 'assets/iconos/ruta60/pal_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón Forjaluz', nameEn: 'Lightforge Belt', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 1168, fallbackCopper: 50500000, icon: 'assets/iconos/ruta60/pal_ah_skullflame.jpg', rarity: 'epic', nameEs: 'Escudo Llama Calavera', nameEn: 'Skullflame Shield', slotEs: 'Escudo épico BoE', slotEn: 'Epic BoE Shield' }
        ]
      },
      {
        dungeonId: '33-scholomance',
        banner: 'assets/mazmorras/map_33_wpl.jpg',
        lvl: '58–60',
        labelEs: 'Scholomance',
        labelEn: 'Scholomance',
        tagEs: 'Casco y tanque',
        tagEn: 'Helm & tank',
        loot: [
          { icon: 'assets/iconos/ruta60/pal_t0_helm.jpg', rarity: 'rare', nameEs: 'Yelmo Forjaluz', nameEn: 'Lightforge Helm', slotEs: 'Casco Set 0 · Gandling', slotEn: 'Set 0 Helm · Gandling' },
          { icon: 'assets/iconos/ruta60/pal_deathbone_chest.jpg', rarity: 'rare', nameEs: 'Coraza Huesomuerte', nameEn: 'Deathbone Chestplate', slotEs: 'Defensa Pre-BiS', slotEn: 'Pre-BiS Tank' }
        ]
      },
      {
        dungeonId: '25-profundidades-de-roca-negra',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '52–60',
        labelEs: 'Profundidades (BRD)',
        labelEn: 'Blackrock Depths (BRD)',
        tagEs: 'Sagrado y abalorio',
        tagEn: 'Holy & trinket',
        loot: [
          { icon: 'assets/iconos/ruta60/pri_hammer_grace.jpg', rarity: 'rare', nameEs: 'El Martillo de Gracia', nameEn: 'The Hammer of Grace', slotEs: 'Sagrado 1M', slotEn: 'Holy 1H Mace' },
          { icon: 'assets/iconos/ruta60/pri_second_wind.jpg', rarity: 'rare', nameEs: 'Segundo Aliento', nameEn: 'Second Wind', slotEs: 'Abalorio', slotEn: 'Trinket' }
        ]
      }
    ],
    pix: [
      { cost: 50, icon: 'assets/iconos/ruta60/pal_libram.jpg', rarity: 'rare', itemEs: 'Tratado de Ley / Economía', itemEn: 'Libram of Law / Economy', slotEs: 'Reliquia', slotEn: 'Relic' },
      { cost: 75, icon: 'assets/iconos/ruta60/war_cloak_stoneskin.jpg', rarity: 'rare', itemEs: 'Capa o anillo Sagr. / Prot.', itemEn: 'Holy / Prot Cloak or Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/pal_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón épico de clase', itemEn: 'Epic Class Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: +5 Defensa / Sanación', labelEn: 'Neck: +5 Def / Healing', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_def.jpg' },
      { labelEs: 'Arma: Recuperación / Cruzado', labelEn: 'Weapon: Recovery / Crusader', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_recovery.jpg' }
    ]
  },
  Cazador: {
    set0Es: 'Armadura de Bestia', set0En: 'Beaststalker Armor',
    set05Es: 'Armadura Señor de Bestias', set05En: 'Beastmaster Armor',
    roleEs: 'DPS a distancia / Supervivencia', roleEn: 'Ranged DPS / Survival',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/hun_t0_helm.jpg', nameEs: 'Gorro Acechabestias', nameEn: "Beaststalker's Cap" },
        { icon: 'assets/iconos/ruta60/hun_t0_chest.jpg', nameEs: 'Guerrera Acechabestias', nameEn: "Beaststalker's Tunic" }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/hun_t05_helm.jpg', nameEs: 'Gorro Señor de Bestias', nameEn: "Beastmaster's Cap" },
        { icon: 'assets/iconos/ruta60/hun_t05_chest.jpg', nameEs: 'Guerrera Señor de Bestias', nameEn: "Beastmaster's Tunic" }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Gorro Acechabestias', nameEn: "Beaststalker's Cap", whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/hun_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Manto Acechabestias', nameEn: "Beaststalker's Mantle", whereEs: 'LBRS (Wyrmthalak)', whereEn: 'LBRS (Wyrmthalak)', isBoe: false, icon: 'assets/iconos/ruta60/hun_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Guerrera Acechabestias', nameEn: "Beaststalker's Tunic", whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/hun_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Ataduras Acechabestias', nameEn: "Beaststalker's Bindings", whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/hun_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guantes Acechabestias', nameEn: "Beaststalker's Gloves", whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/hun_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón Acechabestias', nameEn: "Beaststalker's Belt", whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/hun_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Pantalones Acechabestias', nameEn: "Beaststalker's Pants", whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/hun_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas Acechabestias', nameEn: "Beaststalker's Boots", whereEs: 'Stratholme (Nerub)', whereEn: 'Stratholme (UD)', isBoe: false, icon: 'assets/iconos/ruta60/hun_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '26-cumbre-de-roca-negra-inferior',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '55–60',
        labelEs: 'Cumbre Inferior (LBRS)',
        labelEn: 'Lower Blackrock Spire',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/hun_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Manto Acechabestias', nameEn: "Beaststalker's Mantle", slotEs: 'Hombros Set 0 · Wyrmthalak', slotEn: 'Set 0 Shoulders' },
          { icon: 'assets/iconos/ruta60/hun_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes Acechabestias', nameEn: "Beaststalker's Gloves", slotEs: 'Manos Set 0 · Voone', slotEn: 'Set 0 Gloves · Voone' },
          { icon: 'assets/iconos/ruta60/hun_carapace_spine.jpg', rarity: 'rare', nameEs: 'Ballesta espina caparazón', nameEn: 'Carapace Spine Crossbow', slotEs: 'A distancia', slotEn: 'Crossbow' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #2 · Pecho y abalorio',
        tagEn: 'Priority #2 · Chest & BiS',
        loot: [
          { icon: 'assets/iconos/ruta60/hun_t0_chest.jpg', rarity: 'rare', nameEs: 'Guerrera Acechabestias', nameEn: "Beaststalker's Tunic", slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/hun_blackhand_breadth.jpg', rarity: 'rare', nameEs: 'Amplitud de Puño Negro', nameEn: "Blackhand's Breadth", slotEs: 'Abalorio BiS', slotEn: 'BiS Trinket' },
          { icon: 'assets/iconos/ruta60/war_truestrike.jpg', rarity: 'rare', nameEs: 'Hombreras Golpe Certero', nameEn: 'Truestrike Shoulders', slotEs: 'Pre-BiS · Rend', slotEn: 'Pre-BiS · Rend' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip mail RNG',
        loot: [
          { ahId: 16681, fallbackCopper: 175000, icon: 'assets/iconos/ruta60/hun_t0_bracers.jpg', rarity: 'rare', nameEs: 'Ataduras Acechabestias', nameEn: "Beaststalker's Bindings", slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16676, fallbackCopper: 205000, icon: 'assets/iconos/ruta60/hun_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes Acechabestias', nameEn: "Beaststalker's Gloves", slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16680, fallbackCopper: 215000, icon: 'assets/iconos/ruta60/hun_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón Acechabestias', nameEn: "Beaststalker's Belt", slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 2099, fallbackCopper: 6495000, icon: 'assets/iconos/ruta60/hun_ah_dwarven_hc.jpg', rarity: 'epic', nameEs: 'Cañón de mano enano', nameEn: 'Dwarven Hand Cannon', slotEs: 'Arma épica BoE', slotEn: 'Epic BoE Gun' }
        ]
      },
      {
        dungeonId: '32-la-masacre-norte',
        banner: 'assets/mazmorras/map_30_feralas.jpg',
        lvl: '58–60',
        labelEs: 'La Masacre Norte (Tributo)',
        labelEn: 'Dire Maul North (Tribute)',
        tagEs: 'Espada 2M y anillos',
        tagEn: '2H Sword & rings',
        loot: [
          { icon: 'assets/iconos/ruta60/hun_barbarous_blade.jpg', rarity: 'rare', nameEs: 'Hoja bárbara (2M)', nameEn: 'Barbarous Blade', slotEs: 'Espada 2M', slotEn: '2H Sword' },
          { icon: 'assets/iconos/ruta60/rog_tarnished_ring.jpg', rarity: 'rare', nameEs: 'Anillo élfico deslustrado', nameEn: 'Tarnished Elven Ring', slotEs: 'Anillo Pre-BiS', slotEn: 'Pre-BiS Ring' }
        ]
      },
      {
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme y Scholo',
        labelEn: 'Stratholme & Scholo',
        tagEs: 'Casco, Piernas y Botas',
        tagEn: 'Helm, Legs & Boots',
        loot: [
          { icon: 'assets/iconos/ruta60/hun_t0_helm.jpg', rarity: 'rare', nameEs: 'Gorro Acechabestias (Scholo)', nameEn: "Beaststalker's Cap", slotEs: 'Casco Set 0', slotEn: 'Set 0 Helm' },
          { icon: 'assets/iconos/ruta60/hun_t0_legs.jpg', rarity: 'rare', nameEs: 'Pantalones y Botas (Strat)', nameEn: 'Pants & Boots (Strat)', slotEs: 'Set 0 No-Muerto', slotEn: 'Set 0 Undead' }
        ]
      }
    ],
    pix: [
      { cost: 75, icon: 'assets/iconos/ruta60/rog_cape_blackbaron.jpg', rarity: 'rare', itemEs: 'Capa o anillo de agilidad', itemEn: 'Agility / Hit Cloak or Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/hun_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón épico de malla', itemEn: 'Epic Mail Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 125, icon: 'assets/iconos/ruta60/hun_blackhand_breadth.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 crítico / PA', itemEn: 'iLvl 65 Crit / AP Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Agilidad (+5)', labelEn: 'Neck: Agility (+5)', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_agi.jpg' },
      { labelEs: 'Arma 2M: +25 Agilidad + Mira', labelEn: '2H Weapon: +25 Agi + Scope', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_agility_2h.jpg' }
    ]
  },
  Druida: {
    set0Es: 'Vestiduras Corazón Salvaje', set0En: 'Wildheart Raiment',
    set05Es: 'Vestiduras Corazón Feral', set05En: 'Feralheart Raiment',
    roleEs: 'Feral / Equilibrio / Restauración', roleEn: 'Feral / Balance / Resto',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/dru_t0_helm.jpg', nameEs: 'Caperuza Corazón Salvaje', nameEn: 'Wildheart Cowl' },
        { icon: 'assets/iconos/ruta60/dru_t0_chest.jpg', nameEs: 'Jubón Corazón Salvaje', nameEn: 'Wildheart Vest' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/dru_t05_helm.jpg', nameEs: 'Caperuza Corazón Feral', nameEn: 'Feralheart Cowl' },
        { icon: 'assets/iconos/ruta60/dru_t05_chest.jpg', nameEs: 'Jubón Corazón Feral', nameEn: 'Feralheart Vest' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Caperuza Corazón Salvaje', nameEn: 'Wildheart Cowl', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/dru_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Espaldares Corazón Salvaje', nameEn: 'Wildheart Spaulders', whereEs: 'LBRS (Gizrul)', whereEn: 'LBRS (Gizrul)', isBoe: false, icon: 'assets/iconos/ruta60/dru_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Jubón Corazón Salvaje', nameEn: 'Wildheart Vest', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/dru_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales Corazón Salvaje', nameEn: 'Wildheart Bracers', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/dru_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guantes Corazón Salvaje', nameEn: 'Wildheart Gloves', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/dru_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón Corazón Salvaje', nameEn: 'Wildheart Belt', whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/dru_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Falda Corazón Salvaje', nameEn: 'Wildheart Kilt', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/dru_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas Corazón Salvaje', nameEn: 'Wildheart Boots', whereEs: 'LBRS (Smolderweb)', whereEn: 'LBRS (Smolderweb)', isBoe: false, icon: 'assets/iconos/ruta60/dru_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '26-cumbre-de-roca-negra-inferior',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '55–60',
        labelEs: 'Cumbre Inferior (LBRS)',
        labelEn: 'Lower Blackrock Spire',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/dru_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Espaldares Corazón Salvaje', nameEn: 'Wildheart Spaulders', slotEs: 'Hombros Set 0 · Gizrul', slotEn: 'Set 0 Shoulders' },
          { icon: 'assets/iconos/ruta60/dru_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas Corazón Salvaje', nameEn: 'Wildheart Boots', slotEs: 'Pies Set 0 · Smolderweb', slotEn: 'Set 0 Boots' },
          { icon: 'assets/iconos/ruta60/key_ascension.jpg', rarity: 'rare', nameEs: '3 gemas Sello Ascensión', nameEn: '3 Seal of Ascension gems', slotEs: 'Llave UBRS', slotEn: 'UBRS key' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '32-la-masacre-norte',
        banner: 'assets/mazmorras/map_30_feralas.jpg',
        lvl: '58–60',
        labelEs: 'La Masacre Norte',
        labelEn: 'Dire Maul North',
        tagEs: 'Prioridad #2 · Feral y Resto',
        tagEn: 'Priority #2 · Feral & Resto',
        loot: [
          { icon: 'assets/iconos/ruta60/dru_unyielding_maul.jpg', rarity: 'rare', nameEs: 'Maza inflexible (Oso)', nameEn: 'Unyielding Maul (Bear)', slotEs: 'Maza 2M Pre-BiS', slotEn: 'Pre-BiS 2H Mace' },
          { icon: 'assets/iconos/ruta60/rog_tarnished_ring.jpg', rarity: 'rare', nameEs: 'Anillo élfico deslustrado', nameEn: 'Tarnished Elven Ring', slotEs: 'Feral DPS', slotEn: 'Feral DPS' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip leather RNG',
        loot: [
          { ahId: 16714, fallbackCopper: 165000, icon: 'assets/iconos/ruta60/dru_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales Corazón Salvaje', nameEn: 'Wildheart Bracers', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16717, fallbackCopper: 195000, icon: 'assets/iconos/ruta60/dru_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guantes Corazón Salvaje', nameEn: 'Wildheart Gloves', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16716, fallbackCopper: 205000, icon: 'assets/iconos/ruta60/dru_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón Corazón Salvaje', nameEn: 'Wildheart Belt', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 943, fallbackCopper: 2850000, icon: 'assets/iconos/ruta60/dru_ah_warden.jpg', rarity: 'epic', nameEs: 'Bastón del Celador', nameEn: 'Warden Staff', slotEs: 'Bastón épico BoE (Oso)', slotEn: 'Epic BoE Bear Staff' }
        ]
      },
      {
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Pecho Set 0 + Onyxia',
        tagEn: 'Set 0 Chest + Onyxia',
        loot: [
          { icon: 'assets/iconos/ruta60/dru_t0_chest.jpg', rarity: 'rare', nameEs: 'Jubón Corazón Salvaje', nameEn: 'Wildheart Vest', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/raid_drakefire.jpg', rarity: 'rare', nameEs: 'Amuleto Pirodraco', nameEn: 'Drakefire Amulet', slotEs: 'Acceso Onyxia 40J', slotEn: 'Onyxia 40m Attune' }
        ]
      },
      {
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme y Scholo',
        labelEn: 'Stratholme & Scholo',
        tagEs: 'Casco, Piernas y Resto',
        tagEn: 'Helm, Legs & Resto',
        loot: [
          { icon: 'assets/iconos/ruta60/dru_t0_helm.jpg', rarity: 'rare', nameEs: 'Caperuza (Scholomance)', nameEn: 'Wildheart Cowl (Scholo)', slotEs: 'Casco Set 0', slotEn: 'Set 0 Helm' },
          { icon: 'assets/iconos/ruta60/dru_t0_legs.jpg', rarity: 'rare', nameEs: 'Falda (Stratholme Barón)', nameEn: 'Wildheart Kilt (Strat)', slotEs: 'Piernas Set 0', slotEn: 'Set 0 Legs' }
        ]
      }
    ],
    pix: [
      { cost: 50, icon: 'assets/iconos/ruta60/dru_idol.jpg', rarity: 'rare', itemEs: 'Ídolo de tu rama', itemEn: 'Spec Idol (Enraged / Synth.)', slotEs: 'Reliquia', slotEn: 'Relic' },
      { cost: 75, icon: 'assets/iconos/ruta60/dru_hide_wild.jpg', rarity: 'rare', itemEs: 'Capa o anillo de tu spec', itemEn: 'Spec Ring or Cloak', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/dru_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón épico de cuero', itemEn: 'Epic Leather Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Agilidad / Def. / Sanación', labelEn: 'Neck: Agi / Def / Healing', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_agi.jpg' },
      { labelEs: 'Arma: Cruzado (¡procea en Feral!)', labelEn: 'Weapon: Crusader (procs Feral!)', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_crusader.jpg' }
    ]
  },
  Chamán: {
    set0Es: 'Los Elementos', set0En: 'The Elements',
    set05Es: 'Las Cinco Tempestades', set05En: 'The Five Thunders',
    roleEs: 'Mejora / Elemental / Restauración', roleEn: 'Enhance / Elemental / Resto',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/sha_t0_helm.jpg', nameEs: 'Cofia de los Elementos', nameEn: 'Coif of Elements' },
        { icon: 'assets/iconos/ruta60/sha_t0_chest.jpg', nameEs: 'Jubón de los Elementos', nameEn: 'Vest of Elements' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/sha_t05_helm.jpg', nameEs: 'Cofia Cinco Tempestades', nameEn: 'Coif of Five Thunders' },
        { icon: 'assets/iconos/ruta60/sha_t05_chest.jpg', nameEs: 'Jubón Cinco Tempestades', nameEn: 'Vest of Five Thunders' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Cofia de los Elementos', nameEn: 'Coif of Elements', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/sha_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Espaldares Elementos', nameEn: 'Pauldrons of Elements', whereEs: 'UBRS (Gyth)', whereEn: 'UBRS (Gyth)', isBoe: false, icon: 'assets/iconos/ruta60/sha_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Jubón de los Elementos', nameEn: 'Vest of Elements', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/sha_t0_chest.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Ataduras Elementos', nameEn: 'Bindings of Elements', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/sha_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Guanteletes Elementos', nameEn: 'Gauntlets of Elements', whereEs: 'Subasta / UBRS', whereEn: 'AH / UBRS', isBoe: true, icon: 'assets/iconos/ruta60/sha_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cordón Elementos', nameEn: 'Cord of Elements', whereEs: 'Subasta / LBRS', whereEn: 'AH / LBRS', isBoe: true, icon: 'assets/iconos/ruta60/sha_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Falda Elementos', nameEn: 'Kilt of Elements', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/sha_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Botas Elementos', nameEn: 'Boots of Elements', whereEs: 'LBRS (Halycon)', whereEn: 'LBRS (Halycon)', isBoe: false, icon: 'assets/iconos/ruta60/sha_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Prioridad #1 · 3 piezas Set 0',
        tagEn: 'Priority #1 · 3 Set 0 drops',
        loot: [
          { icon: 'assets/iconos/ruta60/sha_t0_chest.jpg', rarity: 'rare', nameEs: 'Jubón de los Elementos', nameEn: 'Vest of Elements', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/sha_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Espaldares Elementos', nameEn: 'Pauldrons of Elements', slotEs: 'Hombros Set 0 · Gyth', slotEn: 'Set 0 Shoulders · Gyth' },
          { icon: 'assets/iconos/ruta60/sha_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guanteletes Elementos', nameEn: 'Gauntlets of Elements', slotEs: 'Manos Set 0 · Emberseer', slotEn: 'Set 0 Gloves · Emberseer' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '26-cumbre-de-roca-negra-inferior',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '55–60',
        labelEs: 'Cumbre Inferior (LBRS)',
        labelEn: 'Lower Blackrock Spire',
        tagEs: 'Prioridad #2 · Botas y llave',
        tagEn: 'Priority #2 · Boots & key',
        loot: [
          { icon: 'assets/iconos/ruta60/sha_t0_boots.jpg', rarity: 'rare', nameEs: 'Botas de los Elementos', nameEn: 'Boots of Elements', slotEs: 'Pies Set 0 · Halycon', slotEn: 'Set 0 Boots · Halycon' },
          { icon: 'assets/iconos/ruta60/key_ascension.jpg', rarity: 'rare', nameEs: '3 gemas Sello Ascensión', nameEn: '3 Seal of Ascension gems', slotEs: 'Llave UBRS', slotEn: 'UBRS key' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip mail RNG',
        loot: [
          { ahId: 16671, fallbackCopper: 160000, icon: 'assets/iconos/ruta60/sha_t0_bracers.jpg', rarity: 'rare', nameEs: 'Ataduras Elementos', nameEn: 'Bindings of Elements', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16672, fallbackCopper: 190000, icon: 'assets/iconos/ruta60/sha_t0_gloves.jpg', rarity: 'rare', nameEs: 'Guanteletes Elementos', nameEn: 'Gauntlets of Elements', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16673, fallbackCopper: 210000, icon: 'assets/iconos/ruta60/sha_t0_belt.jpg', rarity: 'rare', nameEs: 'Cordón Elementos', nameEn: 'Cord of Elements', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' }
        ]
      },
      {
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme y Scholo',
        labelEn: 'Stratholme & Scholo',
        tagEs: 'Casco, Falda y Resto',
        tagEn: 'Helm, Kilt & Resto',
        loot: [
          { icon: 'assets/iconos/ruta60/sha_t0_helm.jpg', rarity: 'rare', nameEs: 'Cofia (Scholomance)', nameEn: 'Coif of Elements (Scholo)', slotEs: 'Casco Set 0', slotEn: 'Set 0 Helm' },
          { icon: 'assets/iconos/ruta60/sha_t0_legs.jpg', rarity: 'rare', nameEs: 'Falda (Stratholme Barón)', nameEn: 'Kilt of Elements (Strat)', slotEs: 'Piernas Set 0', slotEn: 'Set 0 Legs' }
        ]
      },
      {
        dungeonId: '25-profundidades-de-roca-negra',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '52–60',
        labelEs: 'BRD / La Masacre Oeste',
        labelEn: 'BRD / Dire Maul West',
        tagEs: 'Escudo y abalorio',
        tagEn: 'Shield & trinket',
        loot: [
          { icon: 'assets/iconos/ruta60/sha_gizlock_shield.jpg', rarity: 'rare', nameEs: 'Broquel / Escudo Elemental', nameEn: 'Caster Buckler / Shield', slotEs: 'Escudo', slotEn: 'Shield' },
          { icon: 'assets/iconos/ruta60/sha_mindtap.jpg', rarity: 'rare', nameEs: 'Talismán Robamente', nameEn: 'Mindtap Talisman', slotEs: 'Abalorio MP5', slotEn: 'MP5 Trinket' }
        ]
      }
    ],
    pix: [
      { cost: 50, icon: 'assets/iconos/ruta60/sha_totem.jpg', rarity: 'rare', itemEs: 'Tótem de tu rama', itemEn: 'Totem (Tidal / Maelstrom)', slotEs: 'Reliquia', slotEn: 'Relic' },
      { cost: 75, icon: 'assets/iconos/ruta60/mage_cloak_pix.jpg', rarity: 'rare', itemEs: 'Capa o anillo de tu rama', itemEn: 'Spec Ring or Cloak', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/sha_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón épico de malla', itemEn: 'Epic Mail Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: +6 Hechizos / +5 Fuerza', labelEn: 'Neck: +6 SP / +5 Str', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_sp.jpg' },
      { labelEs: 'Arma: Poder hechizos / Sanación', labelEn: 'Weapon: SP / Healing', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_healing_power.jpg' }
    ]
  },
  Brujo: {
    set0Es: 'Vestiduras de Brumamiedo', set0En: 'Dreadmist Raiment',
    set05Es: 'Vestiduras Corazón Mortal', set05En: 'Deathmist Raiment',
    roleEs: 'Sombras / Fuego (DPS)', roleEn: 'Shadow / Fire Caster DPS',
    setPreview: {
      t0: [
        { icon: 'assets/iconos/ruta60/wlk_t0_helm.jpg', nameEs: 'Máscara Brumamiedo', nameEn: 'Dreadmist Mask' },
        { icon: 'assets/iconos/ruta60/wlk_t0_robe.jpg', nameEs: 'Toga Brumamiedo', nameEn: 'Dreadmist Robe' }
      ],
      t05: [
        { icon: 'assets/iconos/ruta60/wlk_t05_helm.jpg', nameEs: 'Máscara Corazón Mortal', nameEn: 'Deathmist Mask' },
        { icon: 'assets/iconos/ruta60/wlk_t05_robe.jpg', nameEs: 'Toga Corazón Mortal', nameEn: 'Deathmist Robe' }
      ]
    },
    set8: [
      { slotEs: 'Casco', slotEn: 'Helm', nameEs: 'Máscara Brumamiedo', nameEn: 'Dreadmist Mask', whereEs: 'Scholomance', whereEn: 'Scholomance', isBoe: false, icon: 'assets/iconos/ruta60/wlk_t0_helm.jpg' },
      { slotEs: 'Hombros', slotEn: 'Shoulders', nameEs: 'Manto Brumamiedo', nameEn: 'Dreadmist Mantle', whereEs: 'Scholomance (Jandice)', whereEn: 'Scholomance (Jandice)', isBoe: false, icon: 'assets/iconos/ruta60/wlk_t0_shoulders.jpg' },
      { slotEs: 'Pecho', slotEn: 'Chest', nameEs: 'Toga Brumamiedo', nameEn: 'Dreadmist Robe', whereEs: 'UBRS (Drakkisath)', whereEn: 'UBRS (Drakkisath)', isBoe: false, icon: 'assets/iconos/ruta60/wlk_t0_robe.jpg' },
      { slotEs: 'Muñecas', slotEn: 'Bracers', nameEs: 'Brazales Brumamiedo', nameEn: 'Dreadmist Bracers', whereEs: 'Subasta / BRD', whereEn: 'AH / BRD', isBoe: true, icon: 'assets/iconos/ruta60/wlk_t0_bracers.jpg' },
      { slotEs: 'Manos', slotEn: 'Gloves', nameEs: 'Envolturas Brumamiedo', nameEn: 'Dreadmist Wraps', whereEs: 'Subasta / Scholo', whereEn: 'AH / Scholo', isBoe: true, icon: 'assets/iconos/ruta60/wlk_t0_gloves.jpg' },
      { slotEs: 'Cintura', slotEn: 'Belt', nameEs: 'Cinturón Brumamiedo', nameEn: 'Dreadmist Belt', whereEs: 'Subasta / Strat', whereEn: 'AH / Strat', isBoe: true, icon: 'assets/iconos/ruta60/wlk_t0_belt.jpg' },
      { slotEs: 'Piernas', slotEn: 'Legs', nameEs: 'Leotardos Brumamiedo', nameEn: 'Dreadmist Leggings', whereEs: 'Stratholme (Barón)', whereEn: 'Stratholme (Baron)', isBoe: false, icon: 'assets/iconos/ruta60/wlk_t0_legs.jpg' },
      { slotEs: 'Pies', slotEn: 'Boots', nameEs: 'Sandalias Brumamiedo', nameEn: 'Dreadmist Sandals', whereEs: 'Stratholme (Anastari)', whereEn: 'Stratholme (UD)', isBoe: false, icon: 'assets/iconos/ruta60/wlk_t0_boots.jpg' }
    ],
    sources: [
      {
        priorityRank: 1,
        dungeonId: '33-scholomance',
        banner: 'assets/mazmorras/map_33_wpl.jpg',
        lvl: '58–60',
        labelEs: 'Scholomance',
        labelEn: 'Scholomance',
        tagEs: 'Prioridad #1 · Hogar',
        tagEn: 'Priority #1 · Primary Hub',
        loot: [
          { icon: 'assets/iconos/ruta60/wlk_t0_helm.jpg', rarity: 'rare', nameEs: 'Máscara Brumamiedo', nameEn: 'Dreadmist Mask', slotEs: 'Casco Set 0 · Gandling', slotEn: 'Set 0 Helm · Gandling' },
          { icon: 'assets/iconos/ruta60/wlk_t0_shoulders.jpg', rarity: 'rare', nameEs: 'Manto Brumamiedo', nameEn: 'Dreadmist Mantle', slotEs: 'Hombros Set 0 · Jandice', slotEn: 'Set 0 Mantle · Jandice' },
          { icon: 'assets/iconos/ruta60/mage_witchblade.jpg', rarity: 'rare', nameEs: 'Hoja de bruja', nameEn: 'Witchblade', slotEs: 'Daga 1M · Gandling', slotEn: '1H Dagger · Gandling' }
        ]
      },
      {
        priorityRank: 2,
        dungeonId: '34-stratholme',
        banner: 'assets/mazmorras/map_34_epl.jpg',
        lvl: '58–60',
        labelEs: 'Stratholme (No-Muerto)',
        labelEn: 'Stratholme (Undead)',
        tagEs: 'Prioridad #2 · Piernas y Pies',
        tagEn: 'Priority #2 · Legs & Boots',
        loot: [
          { icon: 'assets/iconos/ruta60/wlk_t0_legs.jpg', rarity: 'rare', nameEs: 'Leotardos Brumamiedo', nameEn: 'Dreadmist Leggings', slotEs: 'Piernas Set 0 · Barón', slotEn: 'Set 0 Legs · Baron' },
          { icon: 'assets/iconos/ruta60/wlk_t0_boots.jpg', rarity: 'rare', nameEs: 'Sandalias Brumamiedo', nameEn: 'Dreadmist Sandals', slotEs: 'Pies Set 0 · Anastari', slotEn: 'Set 0 Boots · Anastari' }
        ]
      },
      {
        isAuction: true,
        banner: 'assets/arte/masthead.jpg',
        lvl: 'BoE',
        labelEs: 'Subasta (BoE sin RNG)',
        labelEn: 'Auction House (BoE)',
        tagEs: 'Completa 3 piezas rápido',
        tagEn: 'Skip cloth RNG',
        loot: [
          { ahId: 16703, fallbackCopper: 155000, icon: 'assets/iconos/ruta60/wlk_t0_bracers.jpg', rarity: 'rare', nameEs: 'Brazales Brumamiedo', nameEn: 'Dreadmist Bracers', slotEs: 'Muñecas Set 0 · BoE', slotEn: 'Set 0 Bracers · BoE' },
          { ahId: 16705, fallbackCopper: 175000, icon: 'assets/iconos/ruta60/wlk_t0_gloves.jpg', rarity: 'rare', nameEs: 'Envolturas Brumamiedo', nameEn: 'Dreadmist Wraps', slotEs: 'Manos Set 0 · BoE', slotEn: 'Set 0 Gloves · BoE' },
          { ahId: 16702, fallbackCopper: 190000, icon: 'assets/iconos/ruta60/wlk_t0_belt.jpg', rarity: 'rare', nameEs: 'Cinturón Brumamiedo', nameEn: 'Dreadmist Belt', slotEs: 'Cintura Set 0 · BoE', slotEn: 'Set 0 Belt · BoE' },
          { ahId: 18407, fallbackCopper: 680000, icon: 'assets/iconos/ruta60/wlk_ah_felcloth_g.jpg', rarity: 'rare', nameEs: 'Guantes de tela vil', nameEn: 'Felcloth Gloves', slotEs: 'Pre-BiS BoE · Sombras', slotEn: 'Pre-BiS BoE · Shadow' }
        ]
      },
      {
        dungeonId: '28-cumbre-de-roca-negra-superior',
        banner: 'assets/mazmorras/map_26_burning_steppes.jpg',
        lvl: '58–60',
        labelEs: 'Cumbre Superior (UBRS)',
        labelEn: 'Upper Blackrock Spire',
        tagEs: 'Pecho Set 0 + Onyxia',
        tagEn: 'Set 0 Chest + Onyxia',
        loot: [
          { icon: 'assets/iconos/ruta60/wlk_t0_robe.jpg', rarity: 'rare', nameEs: 'Toga Brumamiedo', nameEn: 'Dreadmist Robe', slotEs: 'Pecho Set 0 · Drakkisath', slotEn: 'Set 0 Chest · Drakkisath' },
          { icon: 'assets/iconos/ruta60/raid_drakefire.jpg', rarity: 'rare', nameEs: 'Amuleto Pirodraco', nameEn: 'Drakefire Amulet', slotEs: 'Acceso Onyxia 40J', slotEn: 'Onyxia 40m Attune' }
        ]
      },
      {
        dungeonId: '25-profundidades-de-roca-negra',
        banner: 'assets/mazmorras/map_25_searing_gorge.jpg',
        lvl: '52–60',
        labelEs: 'BRD / El Bancal',
        labelEn: "BRD / Shaper's Terrace",
        tagEs: 'Fajín y Reales',
        tagEn: 'Sash & Reals',
        loot: [
          { icon: 'assets/iconos/ruta60/wlk_banthok_sash.jpg', rarity: 'rare', nameEs: "Fajín de Ban'thok (BRD)", nameEn: "Ban'thok Sash (BRD)", slotEs: 'Cintura Pre-BiS', slotEn: 'Pre-BiS Waist' },
          { icon: 'assets/iconos/ruta60/real_coin.jpg', rarity: 'epic', nameEs: '+6 Reales en Bancal', nameEn: '+6 Reals in Terrace', slotEs: 'Sin llave', slotEn: 'No key' }
        ]
      }
    ],
    pix: [
      { cost: 75, icon: 'assets/iconos/ruta60/wlk_cloak_pix.jpg', rarity: 'rare', itemEs: 'Capa / Anillo sombras y golpe', itemEn: 'Shadow & Hit Cloak / Ring', slotEs: 'Pre-BiS', slotEn: 'Pre-BiS' },
      { cost: 100, icon: 'assets/iconos/ruta60/mage_belt_pix.jpg', rarity: 'epic', itemEs: 'Cinturón épico de tela', itemEn: 'Epic Cloth Waistguard', slotEs: 'Cintura épica', slotEn: 'Epic waist' },
      { cost: 125, icon: 'assets/iconos/ruta60/mage_trinket_reed.jpg', rarity: 'epic', itemEs: 'Abalorio iLvl 65 hechizos', itemEn: 'iLvl 65 Caster Trinket', slotEs: 'Máx. 1 equipado', slotEn: 'Max 1 equipped' }
    ],
    enchants: [
      { labelEs: 'Botas: Velocidad menor (+8 %)', labelEn: 'Boots: Minor Speed (+8%)', slotEs: 'Primero', slotEn: 'First', icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg' },
      { labelEs: 'Collar: Poder hechizos (+6)', labelEn: 'Neck: Spell Power (+6)', slotEs: 'Forever', slotEn: 'Forever', icon: 'assets/iconos/encantamientos/enc_neck_sp.jpg' },
      { labelEs: 'Arma: Poder hechizos / Revelación', labelEn: 'Weapon: Spell Power / Revelation', slotEs: 'En 0.5 / azul', slotEn: 'On solid 60', icon: 'assets/iconos/encantamientos/enc_revelation.jpg' }
    ]
  }
};

export const RUTA60_PHASE1_RAIDS = [
  {
    nameEs: 'Las Profundidades del Túmulo',
    nameEn: 'The Barrow Deeps',
    icon: 'assets/iconos/ruta60/raid_barrow.jpg',
    keyIcon: null,
    sizeEs: '10 jugadores · 8 jefes',
    sizeEn: '10 players · 8 bosses',
    badgeEs: 'SIN CADENA DE ACCESO',
    badgeEn: 'NO ATTUNEMENT',
    tone: 'green',
    noteEs: 'Rebajada 10–30 % en vida y daño (18 dic). El espíritu Fallen Warden en Cuna del Invierno te teletransporta en fantasma directo al portal.',
    noteEn: 'HP & damage tuned down 10–30% (Dec 18). Fallen Warden spirit in Winterspring teleports dead players straight to the portal.'
  },
  {
    nameEs: 'La Cima Hyjal',
    nameEn: 'Hyjal Summit',
    icon: 'assets/iconos/ruta60/raid_hyjal.jpg',
    keyIcon: null,
    sizeEs: '20 jugadores · 13 jefes',
    sizeEn: '20 players · 13 bosses',
    badgeEs: 'SIN CADENA DE ACCESO',
    badgeEn: 'NO ATTUNEMENT',
    tone: 'green',
    noteEs: 'Activa los 4 Frascos Naturales (+30 Aguante + 2 % extra). Recuerda: ningún beneficio de mundo funciona dentro.',
    noteEn: 'Activates the 4 Natural Flasks (+30 Stam + 2% bonus). Remember: World Buffs are wiped inside every raid.'
  },
  {
    nameEs: 'Guarida de Onyxia',
    nameEn: "Onyxia's Lair",
    icon: 'assets/iconos/ruta60/raid_onyxia_head.jpg',
    keyIcon: 'assets/iconos/ruta60/raid_drakefire.jpg',
    sizeEs: '40 jugadores · 1 jefe',
    sizeEn: '40 players · 1 boss',
    badgeEs: 'PIDE AMULETO PIRODRACO',
    badgeEn: 'DRAKEFIRE AMULET REQ.',
    tone: 'gold',
    noteEs: 'Única banda Fase 1 con cadena obligatoria. Reginald Windsor quedó blindado contra Porrazo. Usa Frascos clásicos.',
    noteEn: 'Only Phase 1 raid requiring an attunement. Reginald Windsor is protected from Sap. Bring classic Flasks here.'
  }
];

export const RUTA60_RAID_RULES = [
  {
    icon: 'assets/iconos/profesiones/mat_natural_flask.jpg',
    badgeEs: 'CONSUMIBLES FASE 1',
    badgeEn: 'PHASE 1 CONSUMABLES',
    titleEs: 'World Buffs borrados · Frasco + Elixires se apilan',
    titleEn: 'World Buffs wiped · Flask + Elixirs stack',
    descEs: 'Al cruzar cualquier portal de banda se eliminan los beneficios de mundo. Lleva Frasco Natural (+30 Aguante / +2 % en Hyjal y Túmulo) sumado a tus Elixires.',
    descEn: 'Entering any raid removes World Buffs. Bring a Natural Flask (+30 Stam / +2% inside Hyjal & Barrow Deeps) stacked with Elixirs.',
    ctaLabelEs: 'Ver Profesiones / Frascos',
    ctaLabelEn: 'Open Professions / Flasks',
    ctaAction: 'professions'
  },
  {
    icon: 'assets/iconos/ruta60/pvp_honor.jpg',
    badgeEs: 'SEMANAL EXTRA',
    badgeEn: 'WEEKLY BONUS',
    titleEs: 'Campo de Honor (Wizzik Dustfizz)',
    titleEn: 'Field of Honor (Wizzik Dustfizz)',
    descEs: 'Mientras armas tu banda semanal, recoge la misión PvP de Wizzik Dustfizz para sumar equipo y progresión sin quemar resets de mazmorras.',
    descEn: 'While forming your weekly raid roster, pick up Wizzik Dustfizz PvP weekly for steady extra progress between lockouts.',
    ctaLabelEs: 'Abrir Encantamientos',
    ctaLabelEn: 'Open Enchants',
    ctaAction: 'enchants'
  }
];

export function getAllRuta60AhIds() {
  const ids = new Set();
  for (const st of RUTA60_T05_STAGES) {
    for (const m of st.mats) {
      if (m.id > 0) ids.add(Number(m.id));
      if (m.fallbackId > 0) ids.add(Number(m.fallbackId));
    }
  }
  for (const cls of Object.values(RUTA60_CLASSES)) {
    for (const src of cls.sources || []) {
      if (!src.isAuction) continue;
      for (const it of src.loot || []) {
        if (it.ahId > 0) ids.add(Number(it.ahId));
      }
    }
  }
  return [...ids];
}
