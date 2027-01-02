import { GUIDES, CLASS_COLORS, CLASS_ICONS, CLASS_LIGHT_COLORS } from './data/guides.js?v=20261226f';
import { DUNGEONS, DUNGEON_KEYS } from './data/dungeons.js?v=20261231f';
import { FOREVER_HOTFIXES } from './data/hotfixes.js?v=20261231a';
import { MAGE_TREES, ORDER_MAGO_AOE, ORDER_MAGO_ARCANO_EARLY, ORDER_MAGO_MISIONES, ORDER_MAGO_FUEGO, ORDER_MAGO_ARCANO } from './data/talents-mago.js?v=20261226f';
import { GUERRERO, ORDEN_GUERRERO_PROT, ORDEN_GUERRERO_ARMAS_2H, ORDEN_GUERRERO_FURIA_DW } from './data/talents-guerrero.js?v=20261226f';
import { SACERDOTE, ORDEN_PRINCIPAL as ORDEN_SACERDOTE, ORDEN_SACERDOTE_DISC_SUBIDA, ORDEN_SACERDOTE_DISC_BANDAS } from './data/talents-sacerdote.js?v=20261226f';
import { DRUIDA, ORDEN_PRINCIPAL as ORDEN_DRUIDA, ORDEN_DRUIDA_RESTAURACION, ORDEN_DRUIDA_EQUILIBRIO } from './data/talents-druida.js?v=20261226f';
import { EXTRA_PRESETS } from './data/talents-presets.js?v=20261226f';
import { TREE_NAME_EN, PRESET_LABEL_EN, TALENT_EN, translateGuideHeadingEn, translateTableHeaderEn } from './data/talents-en.js?v=20261226f';
import { renderTalentCalculator, renderGuideTalentRoadmapWidget } from './talent-calc.js?v=20261226f';
import { enrichSpells, dedupeInlineIcons } from './data/spell-icons.js?v=20261226f';
import { UNIVERSAL_MACROS, translateMacroToEnglish } from './data/macros-bilingual.js?v=20261226f';
import { TOP_VIDEO, RECENT_VIDEOS, WOW_SHORTS } from './data/videos.js?v=20261231a';
import {
  CONSUMABLE_SPECS,
  CONSUMABLE_ITEMS,
  SITUATIONAL_ITEMS,
  CAMPFIRE_TENT,
  CAMPFIRE_OBJECTS,
  CLASS_BUFF_OPTIONS,
  CAMPFIRE_BLUEPRINTS,
  FOREVER_ADDONS,
  DEFAULT_SELF_BUFFS,
  MIN_AH_STOCK,
  formatItemEffect,
  formatDuration,
  buildConsumablePlan
} from './data/consumables.js?v=20261226f';
import { FOREVER_RACES, buildEnchantPlan, buildTradeMessage, getAllTrackedEnchantAndWeaponIds, hydrateEnchant } from './data/enchants.js?v=20261228i';
import { GOLD_FARM_ORDER, GOLD_FARM_CLASSES, CLASSIC_MYTHS, LOCKOUT_FILLERS, getAllGoldFarmAhIds } from './data/gold-farms.js?v=20261228i';
import {
  LEGACY_MAX_ACTIVE,
  LEGACY_TOTAL_CHALLENGES,
  LEGACY_TREES,
  LEGACY_PRESETS,
  LEGACY_FAST_STEPS,
  LEGACY_CHALLENGE_GROUPS,
  LEGACY_REWARD_TRACK
} from './data/legacy.js?v=20261229a';
import {
  PROFESSION_ORDER,
  PROFESSION_COOLDOWNS,
  PROFESSION_EXTRA_AH_IDS,
  PROFESSIONS_CATALOG
} from './data/professions.js?v=20261230b';
import { AH_MARKETS, parseAuctionatorLua } from './data/ah-prices.js?v=20261231a';
import { AH_CATALOG, AH_CATEGORIES, AH_PRESETS, AH_TREND_8D } from './data/ah-catalog.js?v=20270102a';
import {
  RUTA60_REALS_CAP,
  RUTA60_REALS_KEY,
  RUTA60_STEPS_KEY,
  RUTA60_T05_KEY,
  RUTA60_QUICK_OPENERS,
  RUTA60_ONYXIA_BRIDGE,
  RUTA60_DAILY_REALS_DUNGEONS,
  RUTA60_PIX_PRICES,
  RUTA60_T05_STAGES,
  RUTA60_GOLD_ENGINES,
  RUTA60_CLASSES,
  RUTA60_PHASE1_RAIDS,
  RUTA60_RAID_RULES,
  getAllRuta60AhIds
} from './data/ruta60.js?v=20261231f';
import { tr, trClass, trRace, trSpec, trFaction } from './data/i18n.js?v=20261231a';

// Sistema vectorial monocromo propio (cero emojis genéricos de Windows/WhatsApp)
const UI_SVG = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/>',
  flask: '<path d="M10 2v7.31L4.6 18.2A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.8L14 9.31V2"/><path d="M8.5 2h7"/><path d="M7 15h10"/>',
  coins: '<circle cx="8" cy="10" r="5"/><path d="M15.2 9.2A5 5 0 1 1 11 18.8"/>',
  swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="m5 14 4 4"/><path d="m7 17-3 3"/><path d="m3 19 2 2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  shield: '<path d="M12 2 4 5v6c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5l-8-3Z"/>',
  shieldOff: '<path d="M19.7 14A6.9 6.9 0 0 0 20 11V5l-8-3-3.2 1.2"/><path d="M4.7 4.7 4 5v6c0 5.25 3.4 9.74 8 11a11.4 11.4 0 0 0 4.8-2.8"/><line x1="2" y1="2" x2="22" y2="22"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  dna: '<path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/>',
  tree: '<path d="M12 22v-7"/><path d="M12 15 6 9h12l-6 6Z"/><path d="M12 9 7 3h10l-5 6Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
  chevronsUp: '<polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/>',
  trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7Z"/><path d="M5 20h14"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'
};

function svgIc(name, size = 14) {
  const path = UI_SVG[name] || UI_SVG.spark;
  return `<svg class="ui-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const PRESETS_BY_CLASS = {
  Mago: {
    presets: {
      'mago-aoe': ORDER_MAGO_AOE,
      'mago-arcano-early': ORDER_MAGO_ARCANO_EARLY,
      'mago-misiones': ORDER_MAGO_MISIONES,
      'mago-fuego': ORDER_MAGO_FUEGO,
      'mago-arcano': ORDER_MAGO_ARCANO
    },
    labels: {
      'mago-aoe': 'Escarcha AoE Sin Ventisca (19/0/32)',
      'mago-arcano-early': 'Arcano Temprano AoE (Nv. 10–25)',
      'mago-misiones': 'Escarcha Misiones (3/0/48)',
      'mago-fuego': 'Fuego Piroexplosión y Combustión (17/31/3)',
      'mago-arcano': 'Arcano Explosión y Cólera (32/16/3)'
    },
    defaultPreset: 'mago-aoe'
  },
  Guerrero: {
    presets: {
      'guerrero-armas-2h': ORDEN_GUERRERO_ARMAS_2H,
      'guerrero-furia-dw': ORDEN_GUERRERO_FURIA_DW,
      'guerrero-prot': ORDEN_GUERRERO_PROT
    },
    labels: {
      'guerrero-armas-2h': 'Armas 2 Manos 1–60 (31/20/0)',
      'guerrero-furia-dw': 'Furia Doble Arma Nv. 60 (17/34/0)',
      'guerrero-prot': 'Protección Tanque (0/5/46)'
    },
    defaultPreset: 'guerrero-armas-2h'
  },
  Sacerdote: {
    presets: {
      'sacerdote-disc-subida': ORDEN_SACERDOTE_DISC_SUBIDA,
      'sacerdote-disc-bandas': ORDEN_SACERDOTE_DISC_BANDAS,
      'sacerdote-sombras': ORDEN_SACERDOTE
    },
    labels: {
      'sacerdote-disc-subida': 'Disciplina Subida 1–60 (32/14/5)',
      'sacerdote-disc-bandas': 'Disciplina Bandas Nv. 60 (32/19/0)',
      'sacerdote-sombras': 'Sombras (13/0/38)'
    },
    defaultPreset: 'sacerdote-disc-subida'
  },
  Druida: {
    presets: {
      'druida-feral': ORDEN_DRUIDA,
      'druida-restauracion': ORDEN_DRUIDA_RESTAURACION,
      'druida-equilibrio': ORDEN_DRUIDA_EQUILIBRIO
    },
    labels: {
      'druida-feral': 'Feral Oso y Gato (0/50/1)',
      'druida-restauracion': 'Restauración Sanador (11/0/40)',
      'druida-equilibrio': 'Equilibrio Lechúcico y Eclipse (38/0/13)'
    },
    defaultPreset: 'druida-feral'
  }
};

for (const [cls, builds] of Object.entries(EXTRA_PRESETS)) {
  const keys = Object.keys(builds);
  PRESETS_BY_CLASS[cls] = {
    presets: Object.fromEntries(keys.map(k => [k, builds[k].order])),
    labels: Object.fromEntries(keys.map(k => [k, builds[k].label])),
    defaultPreset: keys[0]
  };
}

let TREE_REGISTRY = {
  Mago: { tree: MAGE_TREES, ...PRESETS_BY_CLASS.Mago },
  Guerrero: { tree: GUERRERO, ...PRESETS_BY_CLASS.Guerrero },
  Sacerdote: { tree: SACERDOTE, ...PRESETS_BY_CLASS.Sacerdote },
  Druida: { tree: DRUIDA, ...PRESETS_BY_CLASS.Druida }
};

const TALENT_TOOLTIPS_BY_CLASS = new Map();
const TALENT_TOOLTIPS_ANY = new Map();

const SKYBORNE_CLASSES_BY_FAC = {
  A: ['Mago', 'Druida', 'Guerrero', 'Cazador', 'Pícaro'],
  H: ['Chamán', 'Druida', 'Guerrero', 'Cazador', 'Pícaro']
};

const SKYBORNE_ALL_CLASSES = ['Druida', 'Mago', 'Chamán', 'Cazador', 'Guerrero', 'Pícaro'];

const SKYBORNE_CLASS_SUB = {
  Druida: { es: 'Horda y Alianza · Formas únicas', en: 'Horde & Alliance · Unique forms' },
  Mago: { es: 'Exclusivo Alianza · Orden Eminente', en: 'Alliance only · High Order' },
  Chamán: { es: 'Exclusivo Horda · Formavientos', en: 'Horde only · Windshapers' },
  Cazador: { es: 'Horda y Alianza', en: 'Horde & Alliance' },
  Guerrero: { es: 'Horda y Alianza', en: 'Horde & Alliance' },
  Pícaro: { es: 'Horda y Alianza', en: 'Horde & Alliance' }
};

const SKYBORNE_SYNERGY_BY_CLASS = {
  Mago: {
    es: 'Bendición del viento (+2 % celeridad de casteo) acelera tus hechizos junto a comida de daño con hechizos y Aceite de zahorí. Leer línea Ley duplica tu regeneración de vida y maná durante 1 h y se apila gratis con tus elixires.',
    en: 'Wind Blessed (+2% cast haste) speeds up your spells on top of Spell Damage food and Wizard Oil. Read Ley Line doubles HP and mana regen for 1h and stacks freely with your elixirs.'
  },
  Chamán: {
    es: 'Bendición del viento (+2 % celeridad) dispara más golpes de Viento Furioso y hechizos más rápidos. Visión Cielonata (+30 % velocidad) acelera tus rutas con comida de Poder de ataque o hechizos y Aceite de maná.',
    en: 'Wind Blessed (+2% haste) triggers more Windfury swings and faster casts. Skysight (+30% run speed) speeds up routes alongside Attack Power or Spell Power food and Mana Oil.'
  },
  Druida: {
    es: 'Tus formas únicas conservan el +2 % de celeridad en Gato, Oso, Lechúcico y Restauración. Leer línea Ley (Alianza) multiplica el maná en Equilibrio y Restauración, y Visión Cielonata (Horda) mejora tu velocidad entre pulls.',
    en: 'Your unique forms keep +2% haste in Cat, Bear, Moonkin and Resto. Read Ley Line (Alliance) multiplies mana sustain for Balance/Resto, and Skysight (Horde) boosts pull-to-pull speed.'
  },
  Cazador: {
    es: 'Bendición del viento (+2 % celeridad a distancia) acelera cada disparo junto a comida de Agilidad o Poder de ataque y Aceite de maná en tu arma cuerpo a cuerpo desde Nv. 20. Visión Cielonata o Leer línea Ley reducen las pausas.',
    en: 'Wind Blessed (+2% ranged haste) speeds up every shot alongside Agility/AP food and Mana Oil on your melee weapon at Lvl 20+. Skysight or Read Ley Line cuts downtime.'
  },
  Guerrero: {
    es: 'Bendición del viento (+2 % celeridad cuerpo a cuerpo) suaviza las armas lentas de 2 manos y te genera ira antes. Caminar en el aire evita daño por caída entre zonas y se suma a piedras de afilar y elixires de Fuerza.',
    en: 'Wind Blessed (+2% melee haste) smooths heavy 2H swings and builds rage faster. Walk on Air prevents fall damage and stacks freely with sharpening stones and Strength elixirs.'
  },
  Pícaro: {
    es: 'Bendición del viento (+2 % celeridad cuerpo a cuerpo) suma golpes blancos y más procs de veneno encima de las piedras de afilar. Visión Cielonata (Horda) o Caminar en el aire agilizan cada pull y escape.',
    en: 'Wind Blessed (+2% melee haste) adds extra white swings and poison procs on top of sharpening stones. Skysight (Horde) or Walk on Air speeds up pulls and escapes.'
  }
};

function getGuideHeroBg(guide) {
  if (!guide) return 'assets/arte/masthead.jpg';
  if (guide.raza && guide.raza.startsWith('Cielonato')) return 'assets/arte/bg-cielonato.jpg';
  if (guide.clase === 'Brujo') return 'assets/arte/bg-tirisfal.jpg';
  if (guide.clase === 'Sacerdote') {
    return (guide.raza === 'No-Muerto' || String(guide.spec || '').includes('Sombras'))
      ? 'assets/arte/bg-tirisfal.jpg'
      : 'assets/arte/bg-paladin.jpg';
  }
  if (guide.raza === 'No-Muerto' && guide.clase !== 'Paladín') return 'assets/arte/bg-tirisfal.jpg';
  switch (guide.clase) {
    case 'Druida':
      return guide.raza === 'Tauren' ? 'assets/arte/bg-druida.jpg' : 'assets/arte/masthead.jpg';
    case 'Chamán':
      return guide.raza === 'Enano' ? 'assets/arte/bg-chaman.jpg' : 'assets/arte/bg-guerrero.jpg';
    case 'Paladín':
      return guide.raza === 'No-Muerto' ? 'assets/arte/bg-cazador.jpg' : 'assets/arte/bg-paladin.jpg';
    case 'Mago':
      return 'assets/arte/bg-mago.jpg';
    case 'Guerrero':
      return 'assets/arte/bg-guerrero.jpg';
    case 'Cazador':
    case 'Pícaro':
    default:
      return 'assets/arte/masthead.jpg';
  }
}

const CATALOG_FILTER_KEY = 'daft-catalog-filter';
const MAP_ASSET_VER = '20261231hd';
function mapVer(src) {
  if (!src) return '';
  return src.includes('?') ? src : `${src}?v=${MAP_ASSET_VER}`;
}

const state = {
  faction: 'all',
  playMode: 'all',
  clase: 'all',
  spec: 'all',
  raza: 'all',
  hotfixTab: '0',
  search: '',
  dungeonFilter: 'all',
  dungeonClass: 'all',
  activeTab: 'completa',
  activeGuide: null,
  activeDungeon: null,
  calcClass: 'Mago',
  calcPreset: null,
  calcSkyborne: null,
  guideTalentLevel: 20,
  pendingCalcLevel: null,
  archiveExpanded: false,
  videosExpanded: false,
  tocObserver: null,
  macroLang: 'es',
  theme: 'dark',
  lang: 'es',
  goldFarm: {
    clase: 'Mago',
    routeId: 'mago-bancal-creador'
  },
  professions: {
    selected: 'Sastrería',
    useLegacy: true
  },
  auction: {
    query: '',
    category: 'all',
    preset: '',
    mode: 'median8',
    sortBy: 'supply',
    sortDir: 'desc',
    expandedId: null,
    limit: 40
  },
  legacy: {
    presetId: 'leveo-alts',
    points: { ...LEGACY_PRESETS[0].points },
    doneSteps: {},
    acctBuckets: { classes_27: 3, crafts_18: 6, pvp_12: 0, adv_raids_8: 3 }
  },
  ruta60: {
    clase: 'Mago',
    stage: 'etapa1',
    carouselIdx: 0,
    sourceFilter: 'all',
    walletReals: 0,
    doneReals: {},
    doneSteps: {},
    doneT05: {},
    loaded: false
  },
  consumes: {
    mode: 'consumables',
    level: 20,
    raza: 'all',
    clase: 'Pícaro',
    spec: 'Combate',
    skyborneMode: 'none',
    weaponType: null,
    enchantWeaponMode: null,
    campSlots: 3,
    ownedClassBuffs: [],
    ahMarket: 'us_pvp',
    ahFaction: 'H',
    inHyjal: false,
    customAh: null,
    customAhRealm: '',
    customAhUpdated: ''
  }
};

function loadSavedCustomAh() {
  try {
    const raw = JSON.parse(localStorage.getItem('daft-custom-ah') || 'null');
    if (raw && raw.prices && typeof raw.prices === 'object') {
      state.consumes.customAh = raw.prices;
      state.consumes.customAhRealm = raw.realm || 'Auctionator';
      state.consumes.customAhUpdated = raw.updated || '';
    }
  } catch {}
}

const LIVE_AH_CACHE_KEY = 'daft-foreverah-live-v1';
const FOREVER_AH_API = 'https://forever-ah.com/v1';
const FOREVER_AH_HOUSES = {
  us_pvp_a: 2,
  us_norm_a: 3,
  us_pvp_h: 5,
  us_norm_h: 6,
  eu_pvp_a: 18,
  eu_norm_a: 19,
  eu_pvp_h: 21,
  eu_norm_h: 22
};
let liveAhBusy = false;
let liveAhStatusMsg = '';
let liveAhStatusTone = '';

function getAllTrackedAhIds() {
  const ids = new Set();
  (CONSUMABLE_ITEMS || []).forEach(it => { if (it?.id) ids.add(Number(it.id)); });
  (SITUATIONAL_ITEMS || []).forEach(it => { if (it?.id) ids.add(Number(it.id)); });
  if (CAMPFIRE_TENT?.id) ids.add(Number(CAMPFIRE_TENT.id));
  (CAMPFIRE_OBJECTS || []).forEach(it => { if (it?.id) ids.add(Number(it.id)); });
  (getAllTrackedEnchantAndWeaponIds() || []).forEach(id => { if (id) ids.add(Number(id)); });
  (getAllGoldFarmAhIds() || []).forEach(id => { if (id) ids.add(Number(id)); });
  (PROFESSION_EXTRA_AH_IDS || []).forEach(id => { if (id) ids.add(Number(id)); });
  (getAllRuta60AhIds() || []).forEach(id => { if (id) ids.add(Number(id)); });
  return [...ids].filter(n => n > 0).sort((a, b) => a - b);
}

function mergeMarketIfNewer(key, incoming) {
  if (!key || !incoming || !incoming.prices || typeof incoming.prices !== 'object') return false;
  const cur = AH_MARKETS[key];
  const inTs = Date.parse(incoming.updated || '') || 0;
  const curTs = Date.parse(cur?.updated || '') || 0;
  if (!cur || inTs > curTs || (inTs === curTs && Object.keys(incoming.prices).length > Object.keys(cur.prices || {}).length)) {
    AH_MARKETS[key] = {
      label: incoming.label || cur?.label || key,
      updated: incoming.updated || cur?.updated || new Date().toISOString(),
      prices: incoming.prices
    };
    return true;
  }
  return false;
}

function loadLiveAhCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(LIVE_AH_CACHE_KEY) || 'null');
    if (!raw || typeof raw !== 'object' || !raw.markets) return;
    const now = Date.now();
    Object.entries(raw.markets).forEach(([k, entry]) => {
      if (entry && (now - (entry.fetchedAt || 0)) <= 30 * 60 * 1000) {
        mergeMarketIfNewer(k, entry);
      }
    });
  } catch {}
}

function saveLiveAhCacheEntry(key, entry) {
  try {
    const raw = JSON.parse(localStorage.getItem(LIVE_AH_CACHE_KEY) || 'null') || { markets: {} };
    if (!raw.markets || typeof raw.markets !== 'object') raw.markets = {};
    raw.markets[key] = { ...entry, fetchedAt: Date.now() };
    localStorage.setItem(LIVE_AH_CACHE_KEY, JSON.stringify(raw));
  } catch {}
}

async function fetchStaticLiveAhJson(forceBust = false) {
  try {
    const bust = forceBust ? Date.now() : Math.floor(Date.now() / 300000);
    const resp = await fetch(`./data/ah-live.json?t=${bust}`);
    if (!resp.ok) return false;
    const data = await resp.json();
    if (!data || !data.markets) return false;
    let changed = false;
    Object.entries(data.markets).forEach(([k, entry]) => {
      if (mergeMarketIfNewer(k, entry)) changed = true;
    });
    return changed;
  } catch {
    return false;
  }
}

async function refreshActiveAhPricesLive() {
  if (liveAhBusy) return;
  const isEn = state.lang === 'en';
  const cs = state.consumes;
  if (cs.ahMarket === 'daft_local' || cs.ahMarket === 'custom') {
    cs.ahMarket = cs.ahFaction === 'A' ? 'us_pvp' : 'us_norm';
  }
  const fullKey = `${cs.ahMarket}_${cs.ahFaction.toLowerCase()}`;
  const houseKey = FOREVER_AH_HOUSES[fullKey];
  if (!houseKey) return;

  liveAhBusy = true;
  liveAhStatusTone = 'loading';
  liveAhStatusMsg = isEn ? 'Checking latest snapshot...' : 'Comprobando precios...';
  if (!el.consumesView?.classList.contains('hidden')) renderConsumesView();
  if (!el.goldFarmsView?.classList.contains('hidden')) renderGoldFarmsView();
  if (!el.professionsView?.classList.contains('hidden')) renderProfessionsView();
  if (!el.auctionView?.classList.contains('hidden')) renderAuctionView();
  if (!el.legacyView?.classList.contains('hidden')) renderLegacyView();
  if (!el.ruta60View?.classList.contains('hidden')) renderRuta60View();

  try {
    await fetchStaticLiveAhJson(true);

    // Si este mercado ya se refresco directo hace < 5 min, evitar golpear la API
    let recentHit = false;
    try {
      const raw = JSON.parse(localStorage.getItem(LIVE_AH_CACHE_KEY) || 'null');
      const cached = raw?.markets?.[fullKey];
      if (cached && (Date.now() - (cached.fetchedAt || 0)) < 5 * 60 * 1000 && Object.keys(cached.prices || {}).length > 80) {
        mergeMarketIfNewer(fullKey, cached);
        recentHit = true;
      }
    } catch {}

    if (!recentHit) {
      const allIds = getAllTrackedAhIds();
      const chunks = [];
      for (let i = 0; i < allIds.length; i += 90) chunks.push(allIds.slice(i, i + 90));
      const collected = {};
      let snapUpdated = '';
      for (let i = 0; i < chunks.length; i++) {
        liveAhStatusMsg = isEn
          ? `Updating ${i + 1}/${chunks.length}...`
          : `Actualizando ${i + 1}/${chunks.length}...`;
        if (!el.consumesView?.classList.contains('hidden')) renderConsumesView();
        if (!el.goldFarmsView?.classList.contains('hidden')) renderGoldFarmsView();
        if (!el.professionsView?.classList.contains('hidden')) renderProfessionsView();
        if (!el.auctionView?.classList.contains('hidden')) renderAuctionView();
        const url = `${FOREVER_AH_API}/houses/${houseKey}/market?ids=${chunks[i].join(',')}&limit=200`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        if (!snapUpdated) snapUpdated = json?.house?.last_snapshot || json?.as_of || new Date().toISOString();
        for (const row of (json?.rows || [])) {
          const iid = row?.item?.item_id;
          const minUnit = row?.current?.min_unit;
          const qty = row?.current?.quantity;
          if (iid && minUnit > 0) collected[String(iid)] = [Math.round(minUnit), Math.max(1, Number(qty) || 1)];
        }
        if (i < chunks.length - 1) await new Promise(r => setTimeout(r, 1150));
      }
      if (Object.keys(collected).length >= 40) {
        const entry = {
          label: AH_MARKETS[fullKey]?.label || `Forever AH · ${fullKey.toUpperCase()}`,
          updated: snapUpdated || new Date().toISOString(),
          prices: collected
        };
        AH_MARKETS[fullKey] = entry;
        saveLiveAhCacheEntry(fullKey, entry);
      }
    }
    liveAhStatusTone = 'ok';
    liveAhStatusMsg = isEn ? '✓ Prices updated!' : '✓ ¡Precios al día!';
  } catch {
    liveAhStatusTone = 'err';
    liveAhStatusMsg = isEn
      ? '▲ API busy · showing latest snapshot'
      : '▲ API ocupada · usando último corte';
  } finally {
    liveAhBusy = false;
    if (!el.consumesView?.classList.contains('hidden')) renderConsumesView();
    if (!el.goldFarmsView?.classList.contains('hidden')) renderGoldFarmsView();
    if (!el.professionsView?.classList.contains('hidden')) renderProfessionsView();
    if (!el.auctionView?.classList.contains('hidden')) renderAuctionView();
    setTimeout(() => {
      liveAhStatusMsg = '';
      liveAhStatusTone = '';
      const btn = document.getElementById('refreshLiveAhBtn');
      const gbtn = document.getElementById('goldRefreshAhBtn');
      const pbtn = document.getElementById('profRefreshAhBtn');
      const abtn = document.getElementById('ahRefreshBtn');
      if (btn && !liveAhBusy) {
        btn.classList.remove('is-ok', 'is-err', 'is-loading');
        btn.textContent = state.lang === 'en' ? '↻ Refresh prices' : '↻ Actualizar precios';
      }
      if (gbtn && !liveAhBusy) {
        gbtn.classList.remove('is-ok', 'is-err', 'is-loading');
        gbtn.textContent = state.lang === 'en' ? '↻ Refresh AH' : '↻ Actualizar AH';
      }
      if (pbtn && !liveAhBusy) {
        pbtn.classList.remove('is-ok', 'is-err', 'is-loading');
        pbtn.textContent = state.lang === 'en' ? '↻ Refresh AH' : '↻ Actualizar AH';
      }
      if (abtn && !liveAhBusy) {
        abtn.classList.remove('is-ok', 'is-err', 'is-loading');
        abtn.textContent = state.lang === 'en' ? '↻ Refresh AH' : '↻ Actualizar AH';
      }
    }, 3500);
  }
}

function getActiveAhSnapshot() {
  const cs = state.consumes;
  if (cs.ahMarket === 'custom' && cs.customAh) {
    return {
      key: 'custom',
      label: `Auctionator · ${cs.customAhRealm}`,
      updated: cs.customAhUpdated,
      prices: cs.customAh,
      count: Object.keys(cs.customAh).length,
      isOnline: false
    };
  }
  if (cs.ahMarket === 'daft_local') {
    const key = cs.ahFaction === 'A' && AH_MARKETS.daft_pvp_a ? 'daft_pvp_a' : 'daft_pve_h';
    const snap = AH_MARKETS[key] || AH_MARKETS.daft_pve_h || AH_MARKETS.daft_pvp_a || null;
    if (snap) {
      return {
        key,
        label: snap.label || (cs.ahFaction === 'A' ? 'Auctionator Daft · PvP Alianza' : 'Auctionator Daft · PvE Horda'),
        updated: snap.updated,
        prices: snap.prices,
        count: Object.keys(snap.prices || {}).length,
        isOnline: false
      };
    }
  }
  const fullKey = `${cs.ahMarket}_${cs.ahFaction.toLowerCase()}`;
  const snap = AH_MARKETS[fullKey] || AH_MARKETS.us_pvp_h || AH_MARKETS.daft_pve_h || null;
  if (!snap) return null;
  const names = state.lang === 'en'
    ? {
      us_pvp_h: 'US · PvP · Horde', us_pvp_a: 'US · PvP · Alliance',
      us_norm_h: 'US · PvE · Horde', us_norm_a: 'US · PvE · Alliance',
      eu_pvp_h: 'EU · PvP · Horde', eu_pvp_a: 'EU · PvP · Alliance',
      eu_norm_h: 'EU · PvE · Horde', eu_norm_a: 'EU · PvE · Alliance'
    }
    : {
      us_pvp_h: 'US · PvP · Horda', us_pvp_a: 'US · PvP · Alianza',
      us_norm_h: 'US · PvE · Horda', us_norm_a: 'US · PvE · Alianza',
      eu_pvp_h: 'EU · PvP · Horda', eu_pvp_a: 'EU · PvP · Alianza',
      eu_norm_h: 'EU · PvE · Horda', eu_norm_a: 'EU · PvE · Alianza'
    };
  return {
    key: fullKey,
    label: names[fullKey] || snap.label || fullKey,
    updated: snap.updated,
    prices: snap.prices,
    count: Object.keys(snap.prices || {}).length,
    isOnline: true
  };
}

function formatCoinsHtml(copper, lang = 'es') {
  const cTotal = Math.max(0, Math.round(Number(copper) || 0));
  if (cTotal <= 0) return '<span class="coin-val">—</span>';
  const g = Math.floor(cTotal / 10000);
  const s = Math.floor((cTotal % 10000) / 100);
  const c = cTotal % 100;
  const gLbl = 'g';
  const sLbl = 's';
  const parts = [];
  if (g > 0) parts.push(`<span class="coin-part">${g}${gLbl}<span class="coin-dot g"></span></span>`);
  if (s > 0 || (g > 0 && c > 0 && g < 10)) parts.push(`<span class="coin-part">${s}${sLbl}<span class="coin-dot s"></span></span>`);
  if (c > 0 && g < 10) parts.push(`<span class="coin-part">${c}c<span class="coin-dot c"></span></span>`);
  if (!parts.length) parts.push('<span class="coin-part">0c<span class="coin-dot c"></span></span>');
  return `<span class="coin-val">${parts.join('')}</span>`;
}

function getClassColor(cls) {
  if (state.theme === 'light') return CLASS_LIGHT_COLORS[cls] || '#9a6700';
  return CLASS_COLORS[cls] || '#e6b84c';
}

function classCrestHtml(cls, extraClass = 'cls-crest') {
  const src = CLASS_ICONS[cls];
  if (!src) return `<span class="cls-dot" style="background:${getClassColor(cls)}"></span>`;
  return `<img class="${extraClass}" src="${src}" alt="" />`;
}

function updateThemeToggleUi() {
  if (!el.themeToggleBtn) return;
  const isLight = state.theme === 'light';
  el.themeToggleBtn.innerHTML = isLight
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  el.themeToggleBtn.title = tr(state.lang, isLight ? 'themeToDark' : 'themeToLight');
  el.themeToggleBtn.setAttribute('aria-label', el.themeToggleBtn.title);
}

function formatGuideDate(str, lang = 'es') {
  if (!str || lang !== 'en') return str || '';
  const map = {
    ene: 'Jan', feb: 'Feb', mar: 'Mar', abr: 'Apr', may: 'May', jun: 'Jun',
    jul: 'Jul', ago: 'Aug', sep: 'Sep', sept: 'Sep', oct: 'Oct', nov: 'Nov', dic: 'Dec'
  };
  return String(str).replace(/\b(ene|feb|mar|abr|may|jun|jul|ago|sept|sep|oct|nov|dic)\b/gi, m => map[m.toLowerCase()] || m);
}

function applyLangToDom() {
  const lang = state.lang;
  document.documentElement.setAttribute('lang', lang);
  document.title = tr(lang, 'pageTitle');
  if (el.langToggleBtn) {
    el.langToggleBtn.textContent = lang === 'en' ? 'ES' : 'EN';
    el.langToggleBtn.title = lang === 'en' ? 'Cambiar a Español' : 'Switch to English';
  }
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = tr(lang, node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(node => {
    node.innerHTML = tr(lang, node.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(node => {
    node.placeholder = tr(lang, node.dataset.i18nPh);
  });
  if (el.searchInput) el.searchInput.placeholder = tr(lang, 'searchPh');
  if (el.scrollTopBtn) {
    const lbl = tr(lang, 'scrollTopLabel');
    el.scrollTopBtn.title = lbl;
    el.scrollTopBtn.setAttribute('aria-label', lbl);
  }
  if (el.detailEnchantsBtn) {
    const lbl = el.detailEnchantsBtn.querySelector('.det-ench-lbl');
    if (lbl) lbl.textContent = lang === 'en' ? 'Enchants' : 'Encantamientos';
    else el.detailEnchantsBtn.innerHTML = `${svgIc('spark', 14)}<span class="det-ench-lbl">${lang === 'en' ? 'Enchants' : 'Encantamientos'}</span>`;
  }
  updateThemeToggleUi();
  const mnavMap = { home: 'mnavHome', consumes: 'mnavConsumes', gold: 'mnavGold', auction: 'mnavAuction', ruta60: 'navRuta60', dungeons: 'mnavDungeons', calc: 'mnavCalc', support: 'mnavSupport' };
  document.querySelectorAll('.mobile-nav [data-mnav]').forEach(btn => {
    const ic = btn.querySelector('.mn-ic')?.outerHTML || '';
    const key = mnavMap[btn.dataset.mnav];
    if (key) btn.innerHTML = `${ic}${tr(lang, key)}`;
  });
}

function initLang() {
  let saved = 'es';
  try { saved = localStorage.getItem('daft-lang') || 'es'; } catch {}
  state.lang = saved === 'en' ? 'en' : 'es';
  state.macroLang = state.lang;
  applyLangToDom();
}

function toggleLang() {
  state.lang = state.lang === 'en' ? 'es' : 'en';
  state.macroLang = state.lang;
  try { localStorage.setItem('daft-lang', state.lang); } catch {}
  applyLangToDom();
  updateDynamicCounts();
  renderClassPickerGrid();
  renderClassFilters();
  renderRaceFilters();
  renderCatalog();
  renderShortsCarousel();
  renderDungeons();
  renderChangelog();
  if (el.macroLangTabs) {
    el.macroLangTabs.querySelectorAll('[data-mlang]').forEach(b => b.classList.toggle('active', b.dataset.mlang === state.macroLang));
  }
  if (!el.macrosModal?.classList.contains('hidden')) renderUniversalMacrosModal();
  if (state.activeDungeon && !el.dungeonModal?.classList.contains('hidden')) openDungeonModal(state.activeDungeon);
  if (!el.consumesView?.classList.contains('hidden')) renderConsumesView();
  if (!el.goldFarmsView?.classList.contains('hidden')) renderGoldFarmsView();
  if (!el.professionsView?.classList.contains('hidden')) renderProfessionsView();
  if (!el.auctionView?.classList.contains('hidden')) renderAuctionView();
  if (!el.legacyView?.classList.contains('hidden')) renderLegacyView();
  if (!el.ruta60View?.classList.contains('hidden')) renderRuta60View();
  if (!el.calcView?.classList.contains('hidden')) {
    const curHash = location.hash || '';
    const parsed = curHash.startsWith('#calculadora') ? parseCalcHash(curHash) : null;
    openStandaloneCalc(state.calcClass || 'Mago', parsed?.build || null, state.calcPreset, true);
  }
  if (state.activeGuide && !el.detailView?.classList.contains('hidden')) {
    const keepTab = state.activeTab || 'completa';
    openGuide(state.activeGuide, true, keepTab);
  }
}

function initTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  state.theme = attr === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeToggleUi();
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  try { localStorage.setItem('daft-theme', state.theme); } catch {}
  updateThemeToggleUi();
  renderClassPickerGrid();
  renderClassFilters();
  renderCatalog();
  if (!el.consumesView?.classList.contains('hidden')) renderConsumesView();
  if (!el.goldFarmsView?.classList.contains('hidden')) renderGoldFarmsView();
  if (!el.professionsView?.classList.contains('hidden')) renderProfessionsView();
  if (!el.auctionView?.classList.contains('hidden')) renderAuctionView();
  if (!el.legacyView?.classList.contains('hidden')) renderLegacyView();
  if (!el.ruta60View?.classList.contains('hidden')) renderRuta60View();
}

function matchConsumeSpec(clase, rawSpec = '') {
  const specs = Object.keys(CONSUMABLE_SPECS[clase] || CONSUMABLE_SPECS.Guerrero);
  const s = (rawSpec || '').toLowerCase();
  const rules = [
    ['aoe', 'Escarcha AoE'],
    ['prot', 'Protección'],
    ['tanque', 'Protección'],
    ['furia', 'Furia'],
    ['armas', 'Armas'],
    ['retri', 'Retribución'],
    ['sagr', 'Sagrado'],
    ['disc', 'Disciplina'],
    ['sombr', 'Sombras'],
    ['rest', 'Restauración'],
    ['sana', 'Restauración'],
    ['equil', 'Equilibrio'],
    ['lech', 'Equilibrio'],
    ['feral', 'Feral (Gato / DPS)'],
    ['oso', 'Feral (Oso / Tanque)'],
    ['gato', 'Feral (Gato / DPS)'],
    ['mejor', 'Mejora'],
    ['elem', 'Elemental'],
    ['fuego', 'Fuego'],
    ['arcan', 'Arcano'],
    ['escarch', 'Escarcha'],
    ['afl', 'Aflicción'],
    ['demo', 'Demonología'],
    ['dest', 'Destrucción'],
    ['punt', 'Puntería'],
    ['superv', 'Supervivencia'],
    ['best', 'Dominio de Bestias'],
    ['comb', 'Combate'],
    ['ases', 'Asesinato'],
    ['sutil', 'Sutileza']
  ];
  for (const [needle, target] of rules) {
    if (s.includes(needle) && specs.includes(target)) return target;
  }
  return specs[0];
}

const MACROS_VIDEO_ID = 'Eo1AR3ixMyc';

const el = {
  readProgress: document.getElementById('readProgress'),
  catalogView: document.getElementById('catalogView'),
  consumesView: document.getElementById('consumesView'),
  goldFarmsView: document.getElementById('goldFarmsView'),
  goldFarmsBody: document.getElementById('goldFarmsBody'),
  professionsView: document.getElementById('professionsView'),
  professionsBody: document.getElementById('professionsBody'),
  auctionView: document.getElementById('auctionView'),
  auctionBody: document.getElementById('auctionBody'),
  legacyView: document.getElementById('legacyView'),
  legacyBody: document.getElementById('legacyBody'),
  ruta60View: document.getElementById('ruta60View'),
  ruta60Body: document.getElementById('ruta60Body'),
  calcView: document.getElementById('calcView'),
  dungeonsView: document.getElementById('dungeonsView'),
  detailView: document.getElementById('detailView'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  langToggleBtn: document.getElementById('langToggleBtn'),
  navHomeBtn: document.getElementById('navHomeBtn'),
  openConsumesBtn: document.getElementById('openConsumesBtn'),
  openGoldBtn: document.getElementById('openGoldBtn'),
  closeGoldBtn: document.getElementById('closeGoldBtn'),
  openProfessionsBtn: document.getElementById('openProfessionsBtn'),
  closeProfessionsBtn: document.getElementById('closeProfessionsBtn'),
  openAuctionBtn: document.getElementById('openAuctionBtn'),
  closeAuctionBtn: document.getElementById('closeAuctionBtn'),
  switchAuctionToProfBtn: document.getElementById('switchAuctionToProfBtn'),
  switchAuctionToGoldBtn: document.getElementById('switchAuctionToGoldBtn'),
  switchGoldToProfBtn: document.getElementById('switchGoldToProfBtn'),
  switchProfToGoldBtn: document.getElementById('switchProfToGoldBtn'),
  openLegacyBtn: document.getElementById('openLegacyBtn'),
  closeLegacyBtn: document.getElementById('closeLegacyBtn'),
  openRuta60Btn: document.getElementById('openRuta60Btn'),
  closeRuta60Btn: document.getElementById('closeRuta60Btn'),
  closeConsumesBtn: document.getElementById('closeConsumesBtn'),
  consumesBody: document.getElementById('consumesBody'),
  consModeSwitch: document.getElementById('consModeSwitch'),
  detailConsumesBtn: document.getElementById('detailConsumesBtn'),
  detailEnchantsBtn: document.getElementById('detailEnchantsBtn'),
  toolConsumesBtn: document.getElementById('toolConsumesBtn'),
  toolGoldBtn: document.getElementById('toolGoldBtn'),
  toolProfessionsBtn: document.getElementById('toolProfessionsBtn'),
  toolAuctionBtn: document.getElementById('toolAuctionBtn'),
  toolLegacyBtn: document.getElementById('toolLegacyBtn'),
  toolRuta60Btn: document.getElementById('toolRuta60Btn'),
  goldTalentModal: document.getElementById('goldTalentModal'),
  goldTalentModalTitle: document.getElementById('goldTalentModalTitle'),
  goldTalentModalBody: document.getElementById('goldTalentModalBody'),
  closeGoldTalentBtn: document.getElementById('closeGoldTalentBtn'),
  toolCalcBtn: document.getElementById('toolCalcBtn'),
  toolDungeonsBtn: document.getElementById('toolDungeonsBtn'),
  toolMacrosBtn: document.getElementById('toolMacrosBtn'),
  toolHotfixBtn: document.getElementById('toolHotfixBtn'),
  classPickerGrid: document.getElementById('classPickerGrid'),
  featuredSection: document.getElementById('featuredSection'),
  newVideoPromo: document.getElementById('newVideoPromo'),
  videoGrid: document.getElementById('videoGrid'),
  videoMoreWrap: document.getElementById('videoMoreWrap'),
  videoMoreBtn: document.getElementById('videoMoreBtn'),
  shortsSection: document.getElementById('shortsSection'),
  shortsTrack: document.getElementById('shortsTrack'),
  shortsPrevBtn: document.getElementById('shortsPrevBtn'),
  shortsNextBtn: document.getElementById('shortsNextBtn'),
  skyborneBanner: document.getElementById('skyborneBanner'),
  archiveGrid: document.getElementById('archiveGrid'),
  archiveToggleWrap: document.getElementById('archiveToggleWrap'),
  archiveToggleBtn: document.getElementById('archiveToggleBtn'),
  classFilters: document.getElementById('classFilters'),
  specFilters: document.getElementById('specFilters'),
  raceFilters: document.getElementById('raceFilters'),
  factionFilters: document.getElementById('factionFilters'),
  modeFilters: document.getElementById('modeFilters'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),
  liveCountPill: document.getElementById('liveCountPill'),
  searchInput: document.getElementById('searchInput'),
  openAoeBtn: document.getElementById('openAoeBtn'),
  openDungeonsBtn: document.getElementById('openDungeonsBtn'),
  teaserDungeonsBtn: document.getElementById('teaserDungeonsBtn'),
  closeDungeonsBtn: document.getElementById('closeDungeonsBtn'),
  dungeonFilters: document.getElementById('dungeonFilters'),
  dungeonsGrid: document.getElementById('dungeonsGrid'),
  upcomingDungeonsTable: document.getElementById('upcomingDungeonsTable'),
  dungeonModal: document.getElementById('dungeonModal'),
  dungeonModalCard: document.getElementById('dungeonModalCard'),
  openHotfixBtn: document.getElementById('openHotfixBtn'),
  navHotfixBtn: document.getElementById('navHotfixBtn'),
  changelogModal: document.getElementById('changelogModal'),
  closeChangelogBtn: document.getElementById('closeChangelogBtn'),
  changelogTabs: document.getElementById('changelogTabs'),
  changelogVideo: document.getElementById('changelogVideo'),
  changelogBody: document.getElementById('changelogBody'),
  openMacrosBtn: document.getElementById('openMacrosBtn'),
  heroMacrosBtn: document.getElementById('heroMacrosBtn'),
  macrosModal: document.getElementById('macrosModal'),
  macrosModalVideoFrame: document.getElementById('macrosModalVideoFrame'),
  closeMacrosBtn: document.getElementById('closeMacrosBtn'),
  macroLangTabs: document.getElementById('macroLangTabs'),
  macrosModalBody: document.getElementById('macrosModalBody'),
  openCalcBtn: document.getElementById('openCalcBtn'),
  closeCalcBtn: document.getElementById('closeCalcBtn'),
  calcClassSwitch: document.getElementById('calcClassSwitch'),
  calcPresetSwitch: document.getElementById('calcPresetSwitch'),
  calcSkyborneBar: document.getElementById('calcSkyborneBar'),
  standaloneCalcBody: document.getElementById('standaloneCalcBody'),
  backBtn: document.getElementById('backBtn'),
  detailHero: document.getElementById('detailHero'),
  sidebarToc: document.getElementById('sidebarToc'),
  detailVideoWrap: document.getElementById('detailVideoWrap'),
  detailVideoFrame: document.getElementById('detailVideoFrame'),
  detailIframe: document.getElementById('detailIframe'),
  detailTabs: document.getElementById('detailTabs'),
  detailBody: document.getElementById('detailBody'),
  detailReportBtn: document.getElementById('detailReportBtn'),
  detailSupportBtn: document.getElementById('detailSupportBtn'),
  lightbox: document.getElementById('lightbox'),
  modalImg: document.getElementById('modalImg'),
  closeModal: document.getElementById('closeModal'),
  openReportBtn: document.getElementById('openReportBtn'),
  footerReportBtn: document.getElementById('footerReportBtn'),
  reportModal: document.getElementById('reportModal'),
  closeReportBtn: document.getElementById('closeReportBtn'),
  reportForm: document.getElementById('reportForm'),
  reportGuideInput: document.getElementById('reportGuideInput'),
  reportSubmitBtn: document.getElementById('reportSubmitBtn'),
  reportStatus: document.getElementById('reportStatus'),
  brandBtn: document.getElementById('brandBtn'),
  openSupportBtn: document.getElementById('openSupportBtn'),
  bannerSupportBtn: document.getElementById('bannerSupportBtn'),
  footerSupportBtn: document.getElementById('footerSupportBtn'),
  supportModal: document.getElementById('supportModal'),
  closeSupportBtn: document.getElementById('closeSupportBtn'),
  copyBinanceBtn: document.getElementById('copyBinanceBtn'),
  wowTooltip: document.getElementById('wowTooltip'),
  scrollTopBtn: document.getElementById('scrollTopBtn')
};

function syncNavActive(mode) {
  el.navHomeBtn?.classList.toggle('active', mode === 'home' && !hasActiveCatalogFilters());
  el.openConsumesBtn?.classList.toggle('active', mode === 'consumes');
  el.openGoldBtn?.classList.toggle('active', mode === 'gold');
  el.openProfessionsBtn?.classList.toggle('active', mode === 'professions');
  el.openAuctionBtn?.classList.toggle('active', mode === 'auction');
  el.openLegacyBtn?.classList.toggle('active', mode === 'legacy');
  el.openRuta60Btn?.classList.toggle('active', mode === 'ruta60');
  el.openDungeonsBtn?.classList.toggle('active', mode === 'dungeons');
  el.openCalcBtn?.classList.toggle('active', mode === 'calc');
  document.querySelectorAll('.mobile-nav [data-mnav]').forEach(b => {
    const key = b.dataset.mnav;
    const on = (key === 'home' && (mode === 'home' || mode === 'guide'))
      || (key === 'consumes' && mode === 'consumes')
      || (key === 'gold' && (mode === 'gold' || mode === 'professions'))
      || (key === 'auction' && mode === 'auction')
      || (key === 'legacy' && mode === 'legacy')
      || (key === 'ruta60' && mode === 'ruta60')
      || (key === 'dungeons' && mode === 'dungeons')
      || (key === 'calc' && mode === 'calc');
    b.classList.toggle('active', on);
  });
}

function hasActiveCatalogFilters() {
  return state.faction !== 'all'
    || state.playMode !== 'all'
    || state.clase !== 'all'
    || state.spec !== 'all'
    || state.raza !== 'all'
    || Boolean(state.search);
}

function buildFilterHash() {
  const params = new URLSearchParams();
  if (state.faction !== 'all') params.set('f', state.faction);
  if (state.playMode !== 'all') params.set('m', state.playMode);
  if (state.clase !== 'all') params.set('c', state.clase);
  if (state.spec !== 'all') params.set('s', state.spec);
  if (state.raza !== 'all') params.set('r', state.raza);
  if (state.search) params.set('q', state.search);
  const str = params.toString();
  return str ? `#filtro?${str}` : '';
}

function saveCatalogFilterState() {
  const active = hasActiveCatalogFilters();
  try {
    if (active) {
      sessionStorage.setItem(CATALOG_FILTER_KEY, JSON.stringify({
        faction: state.faction,
        playMode: state.playMode,
        clase: state.clase,
        spec: state.spec,
        raza: state.raza,
        search: state.search
      }));
    } else {
      sessionStorage.removeItem(CATALOG_FILTER_KEY);
    }
  } catch {}
  if (el.clearFiltersBtn) el.clearFiltersBtn.classList.toggle('hidden', !active);
  const onCatalog = el.catalogView && !el.catalogView.classList.contains('hidden');
  if (onCatalog) {
    const nextHash = buildFilterHash();
    const wantUrl = nextHash || location.pathname;
    if ((location.hash || '') !== nextHash) {
      history.replaceState(null, '', wantUrl);
    }
    syncNavActive('home');
  }
}

function restoreCatalogFilterFromHashOrSession(hashStr = location.hash) {
  let data = null;
  if (hashStr && hashStr.startsWith('#filtro')) {
    const qIdx = hashStr.indexOf('?');
    if (qIdx !== -1) {
      const p = new URLSearchParams(hashStr.slice(qIdx + 1));
      data = {
        faction: p.get('f') || 'all',
        playMode: p.get('m') || 'all',
        clase: p.get('c') || 'all',
        spec: p.get('s') || 'all',
        raza: p.get('r') || 'all',
        search: (p.get('q') || '').trim().toLowerCase()
      };
    }
  } else {
    try {
      const saved = JSON.parse(sessionStorage.getItem(CATALOG_FILTER_KEY) || 'null');
      if (saved && typeof saved === 'object') data = saved;
    } catch {}
  }
  if (!data) return false;
  state.faction = ['all', 'Horda', 'Alianza'].includes(data.faction) ? data.faction : 'all';
  state.playMode = ['all', 'pve', 'pvp'].includes(data.playMode) ? data.playMode : 'all';
  state.clase = data.clase && (data.clase === 'all' || CLASS_COLORS[data.clase]) ? data.clase : 'all';
  state.spec = data.spec || 'all';
  state.raza = data.raza || 'all';
  state.search = typeof data.search === 'string' ? data.search : '';
  if (el.searchInput) el.searchInput.value = state.search;
  return true;
}

function renderModeFilters() {
  if (!el.modeFilters) return;
  el.modeFilters.innerHTML = `
    <button class="chip ${state.playMode === 'all' ? 'active' : ''}" data-mode="all" type="button">${tr(state.lang, 'modeAll')}</button>
    <button class="chip ${state.playMode === 'pve' ? 'active' : ''}" data-mode="pve" type="button">${tr(state.lang, 'modePve')}</button>
    <button class="chip ${state.playMode === 'pvp' ? 'active' : ''}" data-mode="pvp" type="button">${tr(state.lang, 'modePvp')}</button>
  `;
}

const mobileMQ = window.matchMedia('(max-width: 720px)');
mobileMQ.addEventListener?.('change', () => renderCatalog());

let lastVideosSig = '';
let lastShortsSig = '';

function openMacrosModalView() {
  renderUniversalMacrosModal();
  if (el.macrosModalVideoFrame) {
    el.macrosModalVideoFrame.src = `https://www.youtube.com/embed/${MACROS_VIDEO_ID}`;
  }
  el.macrosModal?.classList.remove('hidden');
  trackEvent('seccion/macros', 'Abrir Macros Obligatorias');
}

function openHotfixesModalView() {
  state.hotfixTab = '0';
  renderChangelog();
  el.changelogModal?.classList.remove('hidden');
  trackEvent('seccion/hotfixes', 'Abrir Hotfixes');
}

function closeMacrosModalView() {
  if (el.macrosModalVideoFrame) {
    el.macrosModalVideoFrame.src = '';
  }
  el.macrosModal?.classList.add('hidden');
}

function closeDungeonModal() {
  state.activeDungeon = null;
  el.dungeonModalCard?.querySelectorAll('iframe').forEach(f => { f.src = ''; });
  el.dungeonModal.classList.add('hidden');
}

async function loadForeverData() {
  try {
    const [talRes, ttRes] = await Promise.all([
      fetch('data/all-talents.json?v=20261225a'),
      fetch('data/spell-tooltips.json?v=20261225a')
    ]);
    if (talRes.ok) {
      const allTrees = await talRes.json();
      const nextRegistry = {};
      for (const [cls, treeObj] of Object.entries(allTrees)) {
        const presetInfo = PRESETS_BY_CLASS[cls] || { presets: {}, defaultPreset: null };
        nextRegistry[cls] = { tree: treeObj, ...presetInfo };
        for (const arb of treeObj.arboles || []) {
          for (const t of arb.tal || []) {
            const [, , max, name, icon, desc] = t;
            const rec = {
              name,
              meta: `${cls} · ${arb.nombre} (máx. ${max} pts)`,
              icon: `assets/talentos/${icon.includes('.') ? icon : `${icon}.png`}`,
              desc
            };
            TALENT_TOOLTIPS_BY_CLASS.set(`${cls}::${name.toLowerCase()}`, rec);
            if (!TALENT_TOOLTIPS_ANY.has(name.toLowerCase())) {
              TALENT_TOOLTIPS_ANY.set(name.toLowerCase(), rec);
            }
          }
        }
      }
      TREE_REGISTRY = nextRegistry;
    }
    if (ttRes.ok) {
      const rawTt = await ttRes.json();
      for (const item of Object.values(rawTt)) {
        const key = (item.name || '').toLowerCase();
        if (!key || TALENT_TOOLTIPS_ANY.has(key)) continue;
        TALENT_TOOLTIPS_ANY.set(key, {
          name: item.name,
          meta: `${item.cls} · ${item.tree} (máx. ${item.ranks} pts)`,
          icon: item.icon,
          desc: item.desc
        });
      }
    }
  } catch {
    // Mantiene fallback de los 4 árboles locales si se abre sin servidor
  }
}

function parseCalcHash(hashStr) {
  const clean = hashStr.replace(/^#/, '');
  if (!clean.startsWith('calculadora')) return null;
  const qIdx = clean.indexOf('?');
  if (qIdx === -1) return { cls: 'Mago', build: null };
  const params = new URLSearchParams(clean.slice(qIdx + 1));
  return { cls: params.get('c') || 'Mago', build: params.get('b') || null };
}

function parseConsumesHash(hashStr) {
  const clean = hashStr.replace(/^#/, '');
  if (clean.startsWith('encantamientos')) {
    const qIdx = clean.indexOf('?');
    const params = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(clean.slice(qIdx + 1));
    return {
      mode: 'enchants',
      raza: params.get('r') || undefined,
      clase: params.get('c') || undefined,
      spec: params.get('s') || undefined,
      level: params.get('l') ? Number(params.get('l')) : undefined,
      weaponMode: params.get('wm') || undefined
    };
  }
  if (!clean.startsWith('consumibles')) return null;
  const qIdx = clean.indexOf('?');
  if (qIdx === -1) return { mode: 'consumables' };
  const params = new URLSearchParams(clean.slice(qIdx + 1));
  return {
    mode: params.get('tab') === 'encantamientos' ? 'enchants' : 'consumables',
    raza: params.get('r') || undefined,
    clase: params.get('c') || undefined,
    spec: params.get('s') || undefined,
    level: params.get('l') ? Number(params.get('l')) : undefined,
    weaponMode: params.get('wm') || undefined
  };
}

function applyRouteFromLocation() {
  const h = location.hash || '';
  if (h.startsWith('#consumibles') || h.startsWith('#encantamientos')) {
    openConsumesView(parseConsumesHash(h) || {}, true);
  } else if (h.startsWith('#oro60')) {
    const qIdx = h.indexOf('?');
    const p = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(h.slice(qIdx + 1));
    openGoldFarmsView({ clase: p.get('c') || undefined, routeId: p.get('r') || undefined }, true);
  } else if (h.startsWith('#profesiones')) {
    const qIdx = h.indexOf('?');
    const p = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(h.slice(qIdx + 1));
    openProfessionsView({ prof: p.get('p') || undefined }, true);
  } else if (h.startsWith('#subasta')) {
    const qIdx = h.indexOf('?');
    const p = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(h.slice(qIdx + 1));
    openAuctionView({
      query: p.get('q') ?? '',
      category: p.get('cat') || 'all',
      preset: p.get('p') ?? '',
      mode: p.get('m') || 'median8'
    }, true);
  } else if (h.startsWith('#legado')) {
    const qIdx = h.indexOf('?');
    const p = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(h.slice(qIdx + 1));
    openLegacyView({ presetId: p.get('p') || undefined, buildCode: p.get('b') || undefined }, true);
  } else if (h.startsWith('#ruta60')) {
    const qIdx = h.indexOf('?');
    const p = qIdx === -1 ? new URLSearchParams() : new URLSearchParams(h.slice(qIdx + 1));
    openRuta60View({ clase: p.get('c') || undefined, stage: p.get('s') || undefined }, true);
  } else if (h.startsWith('#calculadora')) {
    const { cls, build } = parseCalcHash(h);
    openStandaloneCalc(TREE_REGISTRY[cls] ? cls : 'Mago', build, null, true);
  } else if (h === '#mazmorras') {
    openDungeonsView(true);
  } else if (h.startsWith('#mazmorra=')) {
    const dId = decodeURIComponent(h.slice('#mazmorra='.length));
    openDungeonsView(true);
    const foundD = DUNGEONS.find(x => x.id === dId || x.num === dId);
    if (foundD) openDungeonModal(foundD);
  } else if (h === '#macros') {
    openMacrosModalView();
  } else if (h === '#hotfixes') {
    openHotfixesModalView();
  } else if (h.startsWith('#guia=')) {
    const found = GUIDES.find(g => g.id === h.replace('#guia=', ''));
    if (found) openGuide(found, true);
    else closeToCatalogKeepFilters(true);
  } else if (h.startsWith('#filtro')) {
    restoreCatalogFilterFromHashOrSession(h);
    closeToCatalogKeepFilters(true);
  } else {
    closeToCatalogKeepFilters(true);
  }
}

function updateDynamicCounts() {
  const total = GUIDES.length;
  const hordaCnt = GUIDES.filter(g => g.faction === 'Horda').length;
  const alianzaCnt = GUIDES.filter(g => g.faction === 'Alianza').length;
  const isEn = state.lang === 'en';
  if (el.liveCountPill) {
    el.liveCountPill.innerHTML = isEn
      ? `<span class="pulse"></span> ${total} Guides · 10 Races & 9 Classes · Patch 1.60.1`
      : `<span class="pulse"></span> ${total} Guías · 10 Razas y 9 Clases · Parche 1.60.1`;
  }
  if (el.factionFilters) {
    el.factionFilters.innerHTML = `
      <button class="chip ${state.faction === 'all' ? 'active' : ''}" data-faction="all" type="button">${trFaction(state.lang, 'all')} (${total})</button>
      <button class="chip ${state.faction === 'Horda' ? 'active' : ''}" data-faction="Horda" type="button">${trFaction(state.lang, 'Horda')} (${hordaCnt})</button>
      <button class="chip ${state.faction === 'Alianza' ? 'active' : ''}" data-faction="Alianza" type="button">${trFaction(state.lang, 'Alianza')} (${alianzaCnt})</button>
    `;
  }
  renderModeFilters();
  if (el.clearFiltersBtn) el.clearFiltersBtn.classList.toggle('hidden', !hasActiveCatalogFilters());
}

async function init() {
  initTheme();
  initLang();
  loadLiveAhCache();
  restoreCatalogFilterFromHashOrSession(location.hash);
  await loadForeverData();
  updateDynamicCounts();
  renderClassPickerGrid();
  renderClassFilters();
  renderRaceFilters();
  renderChangelog();
  bindEvents();
  bindGlobalTooltips();
  renderCatalog();
  renderDungeons();
  if (location.hash) applyRouteFromLocation();
  else saveCatalogFilterState();
  fetchStaticLiveAhJson(false).then(changed => {
    if (!changed) return;
    if (el.consumesView && !el.consumesView.classList.contains('hidden')) renderConsumesView();
    if (el.goldFarmsView && !el.goldFarmsView.classList.contains('hidden')) renderGoldFarmsView();
    if (el.professionsView && !el.professionsView.classList.contains('hidden')) renderProfessionsView();
    if (el.auctionView && !el.auctionView.classList.contains('hidden')) renderAuctionView();
  });
  window.addEventListener('popstate', applyRouteFromLocation);
  window.addEventListener('hashchange', applyRouteFromLocation);
}

function renderSpecFilters() {
  if (!el.specFilters) return;
  if (state.clase === 'all') {
    el.specFilters.classList.add('hidden');
    el.specFilters.innerHTML = '';
    return;
  }
  const subset = GUIDES.filter(g =>
    g.clase === state.clase
    && (state.faction === 'all' || g.faction === state.faction)
    && (state.raza === 'all' || g.raza === state.raza)
  );
  const specs = [...new Set(subset.map(g => g.spec).filter(Boolean))];
  if (specs.length <= 1) {
    if (state.spec !== 'all' && !specs.includes(state.spec)) state.spec = 'all';
    el.specFilters.classList.add('hidden');
    el.specFilters.innerHTML = '';
    return;
  }
  if (state.spec !== 'all' && !specs.includes(state.spec)) state.spec = 'all';
  el.specFilters.classList.remove('hidden');
  el.specFilters.innerHTML = `<span class="sub-chips-label">${tr(state.lang, 'subSpecLabel')}</span>`
    + `<button class="chip ${state.spec === 'all' ? 'active' : ''}" data-specval="all" type="button">${tr(state.lang, 'allSpecs')} (${subset.length})</button>`
    + specs.map(val => {
      const cnt = subset.filter(g => g.spec === val).length;
      return `<button class="chip ${state.spec === val ? 'active' : ''}" data-specval="${val}" type="button">${trSpec(state.lang, val)} (${cnt})</button>`;
    }).join('');
}

function renderRaceFilters() {
  if (!el.raceFilters) return;
  const subset = GUIDES.filter(g =>
    (state.faction === 'all' || g.faction === state.faction)
    && (state.clase === 'all' || g.clase === state.clase)
    && (state.spec === 'all' || g.spec === state.spec)
  );
  const races = [...new Set(subset.map(g => g.raza).filter(Boolean))];
  const skyCount = subset.filter(g => g.raza && g.raza.startsWith('Cielonato')).length;
  if (races.length <= 1) {
    if (state.raza !== 'all' && !(state.raza === 'Cielonato' && skyCount > 0) && !races.includes(state.raza)) state.raza = 'all';
    el.raceFilters.classList.add('hidden');
    el.raceFilters.innerHTML = '';
    return;
  }
  if (state.raza !== 'all' && !(state.raza === 'Cielonato' && skyCount > 0) && !races.includes(state.raza)) state.raza = 'all';
  el.raceFilters.classList.remove('hidden');
  const skyChip = skyCount > 0
    ? `<button class="chip ${state.raza === 'Cielonato' ? 'active' : ''}" data-raceval="Cielonato" type="button">✦ ${state.lang === 'en' ? 'Skyborne · New Race' : 'Cielonatos · Nueva Raza'} (${skyCount})</button>`
    : '';
  el.raceFilters.innerHTML = `<span class="sub-chips-label">${tr(state.lang, 'raceLabel')}</span>`
    + `<button class="chip ${state.raza === 'all' ? 'active' : ''}" data-raceval="all" type="button">${tr(state.lang, 'allRaces')} (${subset.length})</button>`
    + skyChip
    + races.map(val => {
      const cnt = subset.filter(g => g.raza === val).length;
      return `<button class="chip ${state.raza === val ? 'active' : ''}" data-raceval="${val}" type="button">${trRace(state.lang, val)} (${cnt})</button>`;
    }).join('');
}

function renderSkyborneBanner() {
  if (!el.skyborneBanner) return;
  const show = state.raza && state.raza.startsWith('Cielonato');
  el.skyborneBanner.classList.toggle('hidden', !show);
  if (!show) {
    el.skyborneBanner.innerHTML = '';
    return;
  }
  const isEn = state.lang === 'en';
  const classChipHtml = SKYBORNE_ALL_CLASSES.map(cls => {
    const cnt = GUIDES.filter(g => g.raza.startsWith('Cielonato') && g.clase === cls).length;
    const facTag = cls === 'Mago' ? (isEn ? ' · Alliance' : ' · Alianza') : cls === 'Chamán' ? (isEn ? ' · Horde' : ' · Horda') : '';
    return `<button class="chip ${state.clase === cls ? 'active' : ''}" data-sky-cls="${cls}" type="button">${classCrestHtml(cls)}${trClass(state.lang, cls)}${facTag} (${cnt})</button>`;
  }).join('');
  el.skyborneBanner.innerHTML = `
    <div class="skyborne-spotlight">
      <div class="skyborne-head">
        <div class="skyborne-head-copy">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <span class="badge-skyborne">✦ ${isEn ? 'Exclusive Race · WoW Forever' : 'Raza Exclusiva · WoW Forever'}</span>
            <button class="btn-glass" id="skyborneConsumesBtn" type="button" style="padding:5px 11px;font-size:11.5px">${svgIc('flask', 13)}${isEn ? 'Skyborne Consumables' : 'Ver Consumibles Cielonatos'}</button>
          </div>
          <h3>${isEn ? 'Skyborne (Zephras Isle · Levels 1–12)' : 'Cielonatos (Isla de Zephras · Niveles 1–12)'}</h3>
          <p>${isEn
            ? 'There is no 10th class in WoW Forever: Skyborne is the new playable race. Pick Horde (Windshapers) or Alliance (High Order) at creation, unlocking 5 classes per side including unique Druid forms.'
            : 'No hay una décima clase en WoW Forever: Cielonatos es la nueva raza jugable. Al crear tu personaje eliges Horda (Formavientos) o Alianza (Orden Eminente), con 5 clases por lado y formas únicas de Druida.'}</p>
          <div class="skyborne-factions-pills">
            <span class="fac-pill Horda">${isEn ? 'Horde · Windshapers (+Shaman)' : 'Horda · Formavientos (+Chamán)'}</span>
            <span class="fac-pill Alianza">${isEn ? 'Alliance · High Order (+Mage)' : 'Alianza · Orden Eminente (+Mago)'}</span>
          </div>
        </div>
        <img class="skyborne-art-thumb" src="assets/arte/bg-cielonato-grupo.jpg" alt="Cielonatos oficiales de WoW Forever" loading="lazy" />
      </div>
      <div class="skyborne-racials-grid">
        <div class="skyborne-racial-card">
          <img src="assets/talentos/spell_frost_windwalkon.png" alt="" loading="lazy" />
          <div>
            <strong>${isEn ? 'Walk on Air' : 'Caminar en el aire'}</strong>
            <span>${isEn ? 'Controlled glide for 10 s (90 s CD)' : 'Planeo controlado 10 s (90 s recarga)'}</span>
          </div>
        </div>
        <div class="skyborne-racial-card">
          <img src="assets/talentos/ability_mage_netherwindpresence.png" alt="" loading="lazy" />
          <div>
            <strong>${isEn ? 'Wind Blessed' : 'Bendición del viento'}</strong>
            <span>${isEn ? '+2% melee, ranged & spell haste' : '+2 % celeridad física y de hechizos'}</span>
          </div>
        </div>
        <div class="skyborne-racial-card">
          <img src="assets/talentos/spell_fire_windsofwoe.jpg" alt="" loading="lazy" />
          <div>
            <strong>${isEn ? 'Elemental Insight' : 'Intuición elemental'}</strong>
            <span>${isEn ? '+5% damage vs Elementals' : '+5 % daño contra Elementales'}</span>
          </div>
        </div>
        <div class="skyborne-racial-card">
          <img src="assets/talentos/spell_nature_astralrecalgroup.png" alt="" loading="lazy" />
          <div>
            <strong>${isEn ? 'Read Ley Line / Skysight' : 'Leer línea Ley / Visión Cielonata'}</strong>
            <span>${isEn ? 'Alliance: HP/Mana regen · Horde: +run speed' : 'Alianza: regen vida/maná · Horda: velocidad'}</span>
          </div>
        </div>
      </div>
      <div class="skyborne-class-chips">
        <span class="skyborne-class-chips-label">${isEn ? 'Jump to Skyborne class:' : 'Elige clase Cielonato:'}</span>
        <button class="chip ${state.clase === 'all' ? 'active' : ''}" data-sky-cls="all" type="button">${isEn ? 'All 6 (23)' : 'Todas las 6 (23)'}</button>
        ${classChipHtml}
      </div>
    </div>
  `;
  el.skyborneBanner.querySelectorAll('[data-sky-cls]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.clase = btn.dataset.skyCls;
      state.spec = 'all';
      renderClassPickerGrid();
      renderClassFilters();
      renderRaceFilters();
      saveCatalogFilterState();
      renderCatalog();
    });
  });
  el.skyborneBanner.querySelector('#skyborneConsumesBtn')?.addEventListener('click', () => {
    const mode = state.raza === 'Cielonato Formavientos' ? 'H' : 'A';
    openConsumesView({
      skyborneMode: mode,
      clase: mode === 'H' ? 'Chamán' : 'Mago'
    });
  });
}

function renderClassPickerGrid() {
  if (!el.classPickerGrid) return;
  const classes = Object.keys(CLASS_COLORS);
  const skyTotal = GUIDES.filter(g => g.raza.startsWith('Cielonato')).length;
  const skyActive = state.raza.startsWith('Cielonato');
  const isEn = state.lang === 'en';
  const resetBtn = document.getElementById('classPickerResetBtn');
  if (resetBtn) {
    const hasClassOrSky = state.clase !== 'all' || skyActive;
    resetBtn.classList.toggle('hidden', !hasClassOrSky);
    resetBtn.textContent = isEn ? `↺ All classes (${GUIDES.length})` : `↺ Ver todas (${GUIDES.length})`;
    if (!resetBtn.dataset.bound) {
      resetBtn.dataset.bound = '1';
      resetBtn.addEventListener('click', () => {
        state.clase = 'all';
        state.spec = 'all';
        if (state.raza.startsWith('Cielonato')) state.raza = 'all';
        renderClassPickerGrid();
        renderClassFilters();
        renderRaceFilters();
        saveCatalogFilterState();
        renderCatalog();
      });
    }
  }
  el.classPickerGrid.innerHTML = classes.map(c => {
    const cnt = GUIDES.filter(g => g.clase === c).length;
    const color = getClassColor(c);
    return `
      <button class="class-pick-card ${state.clase === c ? 'active' : ''}" style="--cls-color:${color}" data-pick-class="${c}" type="button">
        <img src="${CLASS_ICONS[c]}" alt="" loading="lazy" />
        <span class="class-pick-name">${trClass(state.lang, c)}</span>
        <span class="class-pick-cnt">${cnt} ${tr(state.lang, 'guidesWord')}</span>
      </button>
    `;
  }).join('') + `
    <button class="class-pick-card skyborne ${skyActive ? 'active' : ''}" style="--cls-color:#38bdf8" data-pick-race="Cielonato" type="button">
      <img src="assets/iconos/clases/cielonato.jpg" alt="Cielonatos" loading="lazy" />
      <span class="class-pick-name">✦ ${isEn ? 'Skyborne' : 'Cielonatos'}</span>
      <span class="class-pick-cnt">${skyTotal} ${isEn ? 'guides · New' : 'guías · Nueva'}</span>
    </button>
  `;
  el.classPickerGrid.querySelectorAll('[data-pick-class]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCls = btn.dataset.pickClass;
      state.clase = state.clase === targetCls ? 'all' : targetCls;
      state.spec = 'all';
      renderClassPickerGrid();
      renderClassFilters();
      renderRaceFilters();
      saveCatalogFilterState();
      renderCatalog();
      if (state.clase !== 'all') {
        document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  el.classPickerGrid.querySelectorAll('[data-pick-race]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = state.raza === 'Cielonato' ? 'all' : 'Cielonato';
      state.raza = next;
      state.clase = 'all';
      state.spec = 'all';
      renderClassPickerGrid();
      renderClassFilters();
      renderRaceFilters();
      saveCatalogFilterState();
      renderCatalog();
      if (next !== 'all') {
        document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function renderClassFilters() {
  const classes = ['all', ...Object.keys(CLASS_COLORS)];
  el.classFilters.innerHTML = classes.map(c => {
    if (c === 'all') {
      return `<button class="chip ${state.clase === 'all' ? 'active' : ''}" data-class="all" type="button">${tr(state.lang, 'allClasses')}</button>`;
    }
    return `<button class="chip ${state.clase === c ? 'active' : ''}" data-class="${c}" type="button">${classCrestHtml(c)}${trClass(state.lang, c)}</button>`;
  }).join('');
  renderSpecFilters();
}

function renderChangelog() {
  const isEn = state.lang === 'en';
  if (el.changelogTabs) {
    const tabsHtml = FOREVER_HOTFIXES.map((g, i) => `
      <button class="chip ${state.hotfixTab === String(i) ? 'active' : ''}" data-hftab="${i}" type="button">${isEn ? (g.shortLabelEn || g.dateEn || g.shortLabel || g.date) : (g.shortLabel || g.date)}</button>
    `).join('') + `<button class="chip ${state.hotfixTab === 'all' ? 'active' : ''}" data-hftab="all" type="button">${isEn ? 'All' : 'Todos'} (${FOREVER_HOTFIXES.length})</button>`;
    el.changelogTabs.innerHTML = tabsHtml;
    el.changelogTabs.querySelectorAll('[data-hftab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.hotfixTab = btn.dataset.hftab;
        renderChangelog();
      });
    });
  }

  const groupsToShow = state.hotfixTab === 'all'
    ? FOREVER_HOTFIXES
    : [FOREVER_HOTFIXES[Number(state.hotfixTab)] || FOREVER_HOTFIXES[0]];

  const renderVideoBar = (group) => {
    if (!group?.youtubeUrl && !group?.tiktokUrl) return '';
    const gDate = isEn ? (group.dateEn || group.date) : group.date;
    const ytThumb = group.thumbYoutube
      ? `<img class="chg-thumb-yt" src="${group.thumbYoutube}" alt="YouTube ${gDate}" loading="lazy" />`
      : (group.videoYoutubeId ? `<img class="chg-thumb-yt" src="https://i.ytimg.com/vi/${group.videoYoutubeId}/maxresdefault.jpg" data-yt-id="${group.videoYoutubeId}" alt="YouTube ${gDate}" loading="lazy" />` : '');
    return `
      <div class="chg-media-strip">
        ${group.youtubeUrl ? `
          <a class="chg-media-card chg-media-yt" href="${group.youtubeUrl}" target="_blank" rel="noopener">
            ${ytThumb}
            <div class="chg-media-info">
              <span class="chg-media-kicker">YouTube · 16:9</span>
              <span class="chg-media-cta">▶ ${isEn ? 'Watch on YouTube' : 'Ver video en YouTube'}</span>
            </div>
          </a>
        ` : ''}
        ${group.tiktokUrl ? `
          <a class="chg-media-card chg-media-tt" href="${group.tiktokUrl}" target="_blank" rel="noopener">
            ${group.thumbTiktok ? `<img class="chg-thumb-tt" src="${group.thumbTiktok}" alt="TikTok ${gDate}" loading="lazy" />` : ''}
            <div class="chg-media-info">
              <span class="chg-media-kicker">TikTok · 9:16</span>
              <span class="chg-media-cta">${isEn ? 'Watch on TikTok ↗' : 'Ver video en TikTok ↗'}</span>
            </div>
          </a>
        ` : ''}
      </div>
    `;
  };

  if (el.changelogVideo) {
    el.changelogVideo.innerHTML = '';
  }

  el.changelogBody.innerHTML = groupsToShow.map(group => `
    <div class="chg-group">
      <div class="chg-head">
        <span class="chg-date">${isEn ? (group.dateEn || group.date) : group.date}</span>
        <span class="chg-tag">${isEn ? (group.tagEn || group.tag) : group.tag}</span>
      </div>
      <h4>${isEn ? (group.titleEn || group.title) : group.title}</h4>
      ${renderVideoBar(group)}
      <ul class="chg-items">
        ${group.items.map(it => `
          <li>
            <div class="chg-item-main">
              ${it.icon ? `<img class="chg-icon" src="${it.icon}" alt="" loading="lazy" />` : ''}
              <div>
                ${it.badge ? `<span class="chg-badge ${it.tone || 'gold'}">${isEn ? (it.badgeEn || it.badge) : it.badge}</span>` : ''}
                <span class="chg-item-text">${isEn ? (it.textEn || it.text) : it.text}</span>
              </div>
            </div>
            ${it.guideId ? `<button class="btn-glass chg-jump" data-jump-guide="${it.guideId}" type="button">${isEn ? (it.guideLabelEn || it.guideLabel) : it.guideLabel} →</button>` : ''}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  bindYtThumbFallbacks(el.changelogBody);

  el.changelogBody.querySelectorAll('[data-jump-guide]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.jumpGuide);
      el.changelogModal.classList.add('hidden');
      if (g) openGuide(g);
    });
  });
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    el.readProgress.style.width = `${pct}%`;
    el.scrollTopBtn?.classList.toggle('hidden', window.scrollY < 500);
    hideWowTooltip();
  }, { passive: true });

  el.scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    hideWowTooltip();
    if (!el.lightbox.classList.contains('hidden')) {
      el.lightbox.classList.add('hidden');
      return;
    }
    if (!el.dungeonModal.classList.contains('hidden')) closeDungeonModal();
    el.changelogModal.classList.add('hidden');
    closeMacrosModalView();
    el.supportModal.classList.add('hidden');
    el.reportModal.classList.add('hidden');
  });

  el.factionFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.faction = btn.dataset.faction;
    el.factionFilters.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
    renderRaceFilters();
    renderSpecFilters();
    saveCatalogFilterState();
    renderCatalog();
  });

  el.modeFilters?.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.playMode = btn.dataset.mode || 'all';
    renderModeFilters();
    saveCatalogFilterState();
    renderCatalog();
  });

  el.clearFiltersBtn?.addEventListener('click', () => resetToCleanHome());
  el.navHomeBtn?.addEventListener('click', () => resetToCleanHome());

  el.classFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.clase = btn.dataset.class;
    state.spec = 'all';
    renderClassPickerGrid();
    renderClassFilters();
    renderRaceFilters();
    saveCatalogFilterState();
    renderCatalog();
  });

  el.themeToggleBtn?.addEventListener('click', toggleTheme);
  el.langToggleBtn?.addEventListener('click', toggleLang);
  el.openConsumesBtn?.addEventListener('click', () => openConsumesView(
    state.activeGuide ? {
      raza: state.activeGuide.raza,
      clase: state.activeGuide.clase,
      spec: matchConsumeSpec(state.activeGuide.clase, state.activeGuide.spec),
      skyborneMode: state.activeGuide.raza?.startsWith('Cielonato') ? (state.activeGuide.faction === 'Alianza' ? 'A' : 'H') : 'none'
    } : {}
  ));
  el.closeConsumesBtn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.detailConsumesBtn?.addEventListener('click', () => {
    const g = state.activeGuide;
    openConsumesView(g ? {
      mode: 'consumables',
      raza: g.raza,
      clase: g.clase,
      spec: matchConsumeSpec(g.clase, g.spec),
      skyborneMode: g.raza?.startsWith('Cielonato') ? (g.faction === 'Alianza' ? 'A' : 'H') : 'none'
    } : { mode: 'consumables' });
  });
  el.detailEnchantsBtn?.addEventListener('click', () => {
    const g = state.activeGuide;
    openConsumesView(g ? {
      mode: 'enchants',
      raza: g.raza,
      clase: g.clase,
      spec: matchConsumeSpec(g.clase, g.spec),
      skyborneMode: g.raza?.startsWith('Cielonato') ? (g.faction === 'Alianza' ? 'A' : 'H') : 'none'
    } : { mode: 'enchants' });
  });
  el.consModeSwitch?.addEventListener('click', e => {
    const btn = e.target.closest('[data-cmode]');
    if (!btn) return;
    state.consumes.mode = btn.dataset.cmode === 'enchants' ? 'enchants' : 'consumables';
    trackEvent(`seccion/consumibles/${state.consumes.mode}`, `Modo ${state.consumes.mode}`);
    renderConsumesView();
  });
  el.toolConsumesBtn?.addEventListener('click', () => openConsumesView({ mode: 'consumables' }));
  el.openGoldBtn?.addEventListener('click', () => openGoldFarmsView(state.activeGuide ? { clase: state.activeGuide.clase } : {}));
  el.toolGoldBtn?.addEventListener('click', () => openGoldFarmsView(state.clase !== 'all' ? { clase: state.clase } : {}));
  el.closeGoldBtn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.openProfessionsBtn?.addEventListener('click', () => openProfessionsView({}));
  el.toolProfessionsBtn?.addEventListener('click', () => openProfessionsView({}));
  el.closeProfessionsBtn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.openAuctionBtn?.addEventListener('click', () => openAuctionView({}));
  el.toolAuctionBtn?.addEventListener('click', () => openAuctionView({}));
  el.closeAuctionBtn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.switchAuctionToProfBtn?.addEventListener('click', () => openProfessionsView({}));
  el.switchAuctionToGoldBtn?.addEventListener('click', () => openGoldFarmsView(state.activeGuide ? { clase: state.activeGuide.clase } : {}));
  el.switchGoldToProfBtn?.addEventListener('click', () => openProfessionsView({}));
  el.switchProfToGoldBtn?.addEventListener('click', () => openGoldFarmsView(state.activeGuide ? { clase: state.activeGuide.clase } : {}));
  el.openLegacyBtn?.addEventListener('click', () => openLegacyView({}));
  el.toolLegacyBtn?.addEventListener('click', () => openLegacyView({}));
  el.closeLegacyBtn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.openRuta60Btn?.addEventListener('click', () => openRuta60View(state.activeGuide ? { clase: state.activeGuide.clase } : {}));
  el.toolRuta60Btn?.addEventListener('click', () => openRuta60View(state.clase !== 'all' ? { clase: state.clase } : {}));
  el.closeRuta60Btn?.addEventListener('click', () => closeToCatalogKeepFilters());
  el.closeGoldTalentBtn?.addEventListener('click', () => el.goldTalentModal?.classList.add('hidden'));
  el.goldTalentModal?.addEventListener('click', e => {
    if (e.target === el.goldTalentModal) el.goldTalentModal.classList.add('hidden');
  });
  el.toolCalcBtn?.addEventListener('click', () => openStandaloneCalc(state.clase !== 'all' ? state.clase : 'Mago'));
  el.toolDungeonsBtn?.addEventListener('click', () => openDungeonsView());
  el.toolMacrosBtn?.addEventListener('click', openMacrosModalView);
  el.toolHotfixBtn?.addEventListener('click', openHotfixesModalView);
  el.videoMoreBtn?.addEventListener('click', () => {
    state.videosExpanded = !state.videosExpanded;
    renderTopAndRecentVideos();
  });
  el.shortsPrevBtn?.addEventListener('click', () => el.shortsTrack?.scrollBy({ left: -460, behavior: 'smooth' }));
  el.shortsNextBtn?.addEventListener('click', () => el.shortsTrack?.scrollBy({ left: 460, behavior: 'smooth' }));

  el.specFilters?.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.spec = btn.dataset.specval || 'all';
    renderSpecFilters();
    renderRaceFilters();
    saveCatalogFilterState();
    renderCatalog();
  });

  el.raceFilters?.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.raza = btn.dataset.raceval || 'all';
    renderClassPickerGrid();
    renderRaceFilters();
    renderSpecFilters();
    saveCatalogFilterState();
    renderCatalog();
  });

  let searchTimer = null;
  el.searchInput.addEventListener('input', e => {
    state.search = e.target.value.trim().toLowerCase();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      saveCatalogFilterState();
      renderCatalog();
    }, 120);
  });

  el.archiveToggleBtn?.addEventListener('click', () => {
    state.archiveExpanded = !state.archiveExpanded;
    renderCatalog();
    if (!state.archiveExpanded) {
      document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  el.brandBtn.addEventListener('click', () => resetToCleanHome());
  el.openAoeBtn.addEventListener('click', () => {
    const aoe = GUIDES.find(g => g.id === 'trol-mago-aoe');
    if (aoe) openGuide(aoe);
  });
  if (el.liveCountPill) {
    el.liveCountPill.style.cursor = 'pointer';
    el.liveCountPill.addEventListener('click', () => {
      document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  const featHeading = document.querySelector('#featuredSection h2');
  if (featHeading) {
    featHeading.style.cursor = 'pointer';
    featHeading.addEventListener('click', () => {
      const aoe = GUIDES.find(g => g.id === 'trol-mago-aoe');
      if (aoe) openGuide(aoe);
    });
  }
  el.catalogView?.addEventListener('click', e => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) {
      const g = GUIDES.find(x => x.id === openBtn.dataset.open);
      if (g) openGuide(g);
      return;
    }
    const filterBtn = e.target.closest('[data-filter-class]');
    if (filterBtn) {
      state.clase = filterBtn.dataset.filterClass;
      state.spec = 'all';
      state.raza = 'all';
      renderClassPickerGrid();
      renderClassFilters();
      renderRaceFilters();
      saveCatalogFilterState();
      renderCatalog();
      document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  el.openDungeonsBtn.addEventListener('click', () => openDungeonsView());

  document.querySelectorAll('.mobile-nav [data-mnav]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.mnav;
      if (k === 'home') resetToCleanHome();
      else if (k === 'consumes') openConsumesView(state.activeGuide ? {
        raza: state.activeGuide.raza,
        clase: state.activeGuide.clase,
        spec: matchConsumeSpec(state.activeGuide.clase, state.activeGuide.spec),
        skyborneMode: state.activeGuide.raza?.startsWith('Cielonato') ? (state.activeGuide.faction === 'Alianza' ? 'A' : 'H') : 'none'
      } : {});
      else if (k === 'gold') openGoldFarmsView(state.activeGuide ? { clase: state.activeGuide.clase } : {});
      else if (k === 'auction') openAuctionView({});
      else if (k === 'legacy') openLegacyView({});
      else if (k === 'ruta60') openRuta60View(state.activeGuide ? { clase: state.activeGuide.clase } : {});
      else if (k === 'dungeons') openDungeonsView();
      else if (k === 'calc') openStandaloneCalc(state.activeGuide?.clase || 'Mago');
      else if (k === 'support') el.openSupportBtn.click();
    });
  });
  el.teaserDungeonsBtn.addEventListener('click', () => openDungeonsView());
  el.closeDungeonsBtn.addEventListener('click', () => closeToCatalogKeepFilters());
  el.dungeonFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.dungeonFilter = btn.dataset.df;
    el.dungeonFilters.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
    renderDungeons();
  });
  el.dungeonModal.addEventListener('click', e => {
    if (e.target === el.dungeonModal) closeDungeonModal();
  });

  el.openHotfixBtn.addEventListener('click', openHotfixesModalView);
  el.navHotfixBtn?.addEventListener('click', openHotfixesModalView);
  el.closeChangelogBtn.addEventListener('click', () => el.changelogModal.classList.add('hidden'));
  el.changelogModal.addEventListener('click', e => {
    if (e.target === el.changelogModal) el.changelogModal.classList.add('hidden');
  });

  el.openMacrosBtn?.addEventListener('click', openMacrosModalView);
  el.heroMacrosBtn?.addEventListener('click', openMacrosModalView);
  el.closeMacrosBtn?.addEventListener('click', closeMacrosModalView);
  el.macrosModal?.addEventListener('click', e => {
    if (e.target === el.macrosModal) closeMacrosModalView();
  });
  el.macroLangTabs?.addEventListener('click', e => {
    const btn = e.target.closest('[data-mlang]');
    if (!btn) return;
    state.macroLang = btn.dataset.mlang;
    el.macroLangTabs.querySelectorAll('[data-mlang]').forEach(b => b.classList.toggle('active', b === btn));
    renderUniversalMacrosModal();
  });

  el.openCalcBtn.addEventListener('click', () => openStandaloneCalc(state.activeGuide?.clase || 'Mago'));
  el.closeCalcBtn.addEventListener('click', () => closeToCatalogKeepFilters());

  const openSupport = () => {
    el.supportModal.classList.remove('hidden');
    trackEvent('modal/apoyar', 'Abrir modal Apoyar');
  };
  el.openSupportBtn.addEventListener('click', openSupport);
  el.bannerSupportBtn.addEventListener('click', openSupport);
  el.footerSupportBtn.addEventListener('click', openSupport);
  el.detailSupportBtn.addEventListener('click', openSupport);
  el.closeSupportBtn.addEventListener('click', () => el.supportModal.classList.add('hidden'));
  el.supportModal.addEventListener('click', e => {
    if (e.target === el.supportModal) el.supportModal.classList.add('hidden');
  });
  el.copyBinanceBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('25299180');
    trackEvent('accion/copiar-binance', 'Copiar Binance Pay ID');
    el.copyBinanceBtn.textContent = tr(state.lang, 'copyIdDone');
    setTimeout(() => (el.copyBinanceBtn.textContent = tr(state.lang, 'copyId')), 1600);
  });

  document.querySelectorAll('.mini-map').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.src));
  });

  el.backBtn.addEventListener('click', () => closeToCatalogKeepFilters());
  el.closeModal.addEventListener('click', () => el.lightbox.classList.add('hidden'));
  el.lightbox.addEventListener('click', e => {
    if (e.target === el.lightbox) el.lightbox.classList.add('hidden');
  });

  const openReport = () => {
    el.reportStatus.textContent = '';
    el.reportGuideInput.value = state.activeGuide ? state.activeGuide.title : '';
    el.reportModal.classList.remove('hidden');
    trackEvent('modal/reportar', 'Abrir modal Reportar');
  };
  el.openReportBtn.addEventListener('click', openReport);
  el.footerReportBtn.addEventListener('click', openReport);
  el.detailReportBtn.addEventListener('click', openReport);
  el.closeReportBtn.addEventListener('click', () => el.reportModal.classList.add('hidden'));
  el.reportModal.addEventListener('click', e => {
    if (e.target === el.reportModal) el.reportModal.classList.add('hidden');
  });

  el.reportForm.addEventListener('submit', async e => {
    e.preventDefault();
    const isEn = state.lang === 'en';
    el.reportSubmitBtn.disabled = true;
    el.reportStatus.textContent = isEn ? 'Sending...' : 'Enviando...';
    const data = Object.fromEntries(new FormData(el.reportForm));
    try {
      const res = await fetch('https://formsubmit.co/ajax/fabianenriqueflores20@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[WoW Forever Guías] ${data.tipo}`,
          Tipo: data.tipo,
          Guia: data.guia || 'General',
          Mensaje: data.mensaje,
          Contacto: data.contacto || 'No indicado'
        })
      });
      if (!res.ok) throw new Error('Error');
      el.reportStatus.textContent = isEn ? 'Sent! Thanks for helping improve the guides.' : '¡Enviado! Gracias por ayudar a mejorar las guías.';
      el.reportForm.reset();
    } catch {
      el.reportStatus.textContent = isEn ? 'Could not send directly. Email me at fabianenriqueflores20@gmail.com' : 'No se pudo enviar directo. Escríbeme a fabianenriqueflores20@gmail.com';
    } finally {
      el.reportSubmitBtn.disabled = false;
    }
  });
}

function hideWowTooltip() {
  if (el.wowTooltip) el.wowTooltip.classList.add('hidden');
}

function positionWowTooltip(clientX, clientY) {
  const tt = el.wowTooltip;
  if (!tt || tt.classList.contains('hidden')) return;
  const pad = 14;
  const w = tt.offsetWidth || 320;
  const h = tt.offsetHeight || 120;
  let x = clientX + pad;
  let y = clientY + pad;
  if (x + w > window.innerWidth - 10) x = Math.max(10, clientX - w - pad);
  if (y + h > window.innerHeight - 10) y = Math.max(10, clientY - h - pad);
  tt.style.left = `${x}px`;
  tt.style.top = `${y}px`;
}

function resolveTooltipData(target) {
  const explicit = target.closest('[data-tt-name]');
  if (explicit) {
    return {
      name: explicit.dataset.ttName,
      meta: explicit.dataset.ttMeta || '',
      icon: explicit.dataset.ttIcon || '',
      desc: explicit.dataset.ttDesc || ''
    };
  }
  const chip = target.closest('.spell-chip, .inline-ic');
  if (!chip) return null;
  const rawName = (chip.dataset.es || chip.textContent).trim().toLowerCase();
  if (!rawName) return null;
  const activeCls = state.activeGuide?.clase;
  const hit = (activeCls && TALENT_TOOLTIPS_BY_CLASS.has(`${activeCls}::${rawName}`))
    ? TALENT_TOOLTIPS_BY_CLASS.get(`${activeCls}::${rawName}`)
    : (TALENT_TOOLTIPS_ANY.get(rawName) || null);
  if (!hit || state.lang !== 'en') return hit;
  const talHit = (activeCls && TALENT_EN[`${activeCls}::${hit.name}`]) || TALENT_EN[hit.name];
  if (!talHit) return hit;
  const parts = String(hit.meta || '').split(' · ');
  const enMeta = parts.length >= 2
    ? `${trClass('en', parts[0])} · ${TREE_NAME_EN[parts[1].split(' (')[0]] || parts[1].split(' (')[0]}${parts[1].includes('(') ? ' (' + parts[1].split('(')[1].replace('máx.', 'max.') : ''}`
    : hit.meta;
  return { ...hit, name: talHit.name, meta: enMeta, desc: talHit.desc };
}

function bindGlobalTooltips() {
  const showTip = (info, clientX, clientY) => {
    el.wowTooltip.innerHTML = `
      <div class="wow-tt-head">
        ${info.icon ? `<img class="wow-tt-icon" src="${info.icon}" alt="" />` : ''}
        <div>
          <div class="wow-tt-name">${info.name}</div>
          ${info.meta ? `<div class="wow-tt-meta">${info.meta}</div>` : ''}
        </div>
      </div>
      <div class="wow-tt-desc">${info.desc}</div>
    `;
    el.wowTooltip.classList.remove('hidden');
    positionWowTooltip(clientX, clientY);
  };

  const isCoarsePointer = () => window.matchMedia?.('(pointer: coarse)').matches;

  document.addEventListener('mouseover', e => {
    if (isCoarsePointer() && e.target.closest('.tal-node')) return;
    const info = resolveTooltipData(e.target);
    if (info) showTip(info, e.clientX, e.clientY);
  });

  document.addEventListener('mousemove', e => {
    if (!el.wowTooltip.classList.contains('hidden')) {
      positionWowTooltip(e.clientX, e.clientY);
    }
  });

  document.addEventListener('click', e => {
    const chip = e.target.closest('.spell-chip.has-tt, .inline-ic.has-tt');
    if (chip) {
      const info = resolveTooltipData(chip);
      if (info) {
        const rect = chip.getBoundingClientRect();
        showTip(info, rect.left + rect.width / 2, rect.bottom + 8);
        return;
      }
    }
    if (!e.target.closest('.tal-node')) hideWowTooltip();
  });

  document.addEventListener('mouseout', e => {
    const trigger = e.target.closest('[data-tt-name], .spell-chip, .inline-ic');
    if (trigger && (!e.relatedTarget || !trigger.contains(e.relatedTarget))) {
      hideWowTooltip();
    }
  });
}

function openLightbox(src) {
  el.modalImg.src = mapVer(src);
  el.lightbox.classList.remove('hidden');
}

function openDungeonsView(fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  syncNavActive('dungeons');
  stopDetailVideo();
  if (!fromPop && location.hash !== '#mazmorras') {
    history.pushState(null, '', '#mazmorras');
  }
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.remove('hidden');
  renderDungeons();
  trackEvent('seccion/mazmorras', 'Abrir Mazmorras');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDungeons() {
  const isEn = state.lang === 'en';
  const r60Keys = Object.keys(RUTA60_CLASSES);
  const realsByDng = new Map();
  RUTA60_DAILY_REALS_DUNGEONS.forEach(x => {
    realsByDng.set(x.dungeonId, (realsByDng.get(x.dungeonId) || 0) + x.realsEst);
  });
  const getHomeClassesFor = (dngId) => r60Keys.filter(ck => {
    const srcs = (RUTA60_CLASSES[ck].sources || []).filter(s => !s.isAuction);
    return srcs.slice(0, 3).some(s => s.dungeonId === dngId && (s.priorityRank || srcs.indexOf(s) < 2));
  });
  const getClassSourceInfo = (ck, dngId) => {
    if (!ck || !RUTA60_CLASSES[ck]) return null;
    const srcs = (RUTA60_CLASSES[ck].sources || []).filter(s => !s.isAuction);
    return srcs.find(s => s.dungeonId === dngId) || null;
  };
  const isLvl60Dng = d => realsByDng.has(d.id) || Number(d.minLevel || 0) >= 48 || Number(d.num || 0) >= 24;

  if (el.dungeonFilters) {
    const recCnt = DUNGEONS.filter(d => d.isRecommended).length;
    const directCnt = DUNGEONS.filter(d => d.prequestTier === 'directa').length;
    const lvl60Cnt = DUNGEONS.filter(isLvl60Dng).length;
    const hordeCnt = DUNGEONS.filter(d => d.faction === 'Horda').length;
    const allianceCnt = DUNGEONS.filter(d => d.faction === 'Alianza').length;
    const newCnt = DUNGEONS.filter(d => d.isNew).length;
    const labels = {
      all: isEn ? `All (${DUNGEONS.length})` : `Todas (${DUNGEONS.length})`,
      rec: isEn ? `★ Recommended · Few prequests (${recCnt})` : `★ Recomendadas · Menos prequests (${recCnt})`,
      directa: isEn ? `● No key / Direct entry (${directCnt})` : `● Sin llave / Entrada directa (${directCnt})`,
      lvl60: isEn ? `★ Level 60 · Pre-BiS & Reals (${lvl60Cnt})` : `★ Nivel 60 · Pre-BiS y Reales (${lvl60Cnt})`,
      Horda: isEn ? `Horde (${hordeCnt})` : `Horda (${hordeCnt})`,
      Alianza: isEn ? `Alliance (${allianceCnt})` : `Alianza (${allianceCnt})`,
      new: isEn ? `★ New in Forever (${newCnt})` : `★ Nuevas en Forever (${newCnt})`
    };
    el.dungeonFilters.querySelectorAll('[data-df]').forEach(btn => {
      if (labels[btn.dataset.df]) btn.textContent = labels[btn.dataset.df];
    });
  }

  // Barra puente Nivel 60 (Mazmorras Hogar por Clase -> Tablero Ruta 60)
  let bridgeEl = document.getElementById('dungeonRuta60Bridge');
  if (!bridgeEl && el.dungeonsGrid?.parentNode) {
    bridgeEl = document.createElement('div');
    bridgeEl.id = 'dungeonRuta60Bridge';
    bridgeEl.className = 'dng-r60-bridge';
    el.dungeonsGrid.parentNode.insertBefore(bridgeEl, el.dungeonsGrid);
  }
  if (bridgeEl) {
    bridgeEl.innerHTML = `
      <div class="dng-r60-bridge-head">
        <div>
          <strong>${isEn ? 'Level 60 · Home Dungeons by Class, Set 0 (8/8) & Daily Reals' : 'Nivel 60 · Mazmorras Hogar por Clase, Set 0 (8/8) y Reales Diarios'}</strong>
          <small>${isEn ? 'Pick a class to highlight where to farm first and preview its Set 0 / Pre-BiS drops inside every dungeon.' : 'Elige tu clase para destacar dónde farmear primero y ver el botín clave de Set 0 / Pre-BiS en cada mazmorra.'}</small>
        </div>
        <button type="button" class="dng-r60-bridge-cta" id="dngOpenRuta60BridgeBtn">${isEn ? 'Open Full Ruta 60 Board (Set 0 + AH BoE + 0.5) →' : 'Abrir Tablero Ruta 60 Completo (Set 0 + Subasta BoE + Set 0.5) →'}</button>
      </div>
      <div class="dng-r60-cls-chips">
        <button type="button" class="chip ${state.dungeonClass === 'all' ? 'active' : ''}" data-dcls="all">${isEn ? 'All Classes' : 'Todas'}</button>
        ${r60Keys.map(ck => `<button type="button" class="chip ${state.dungeonClass === ck ? 'active' : ''}" data-dcls="${ck}">${trClass(state.lang, ck)}</button>`).join('')}
      </div>
    `;
    bridgeEl.querySelectorAll('[data-dcls]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.dungeonClass = btn.dataset.dcls;
        renderDungeons();
      });
    });
    bridgeEl.querySelector('#dngOpenRuta60BridgeBtn')?.addEventListener('click', () => {
      openRuta60View(state.dungeonClass !== 'all' ? { clase: state.dungeonClass } : {});
    });
  }

  let list = DUNGEONS.filter(d => {
    if (state.dungeonFilter === 'new') return d.isNew;
    if (state.dungeonFilter === 'rec') return d.isRecommended;
    if (state.dungeonFilter === 'directa') return d.prequestTier === 'directa';
    if (state.dungeonFilter === 'lvl60') return isLvl60Dng(d);
    if (state.dungeonFilter !== 'all') return d.faction === state.dungeonFilter;
    return true;
  });

  if (state.dungeonClass !== 'all') {
    list = [...list].sort((a, b) => {
      const sa = getClassSourceInfo(state.dungeonClass, a.id);
      const sb = getClassSourceInfo(state.dungeonClass, b.id);
      const ra = sa ? (sa.priorityRank || 5) : 99;
      const rb = sb ? (sb.priorityRank || 5) : 99;
      if (ra !== rb) return ra - rb;
      return Number(a.num) - Number(b.num);
    });
  }

  const tierDot = t => (t === 'directa' ? '●' : t === 'media' ? '◐' : '▲');
  el.dungeonsGrid.innerHTML = list.map(d => {
    const refImg = (d.maps || []).find(m => m.src.includes('ref_'));
    const leadMap = refImg || (d.maps && d.maps[0]) || null;
    const isPhoto = Boolean(refImg);
    const mapCnt = d.maps?.length || 0;
    const mainTitle = isEn ? (d.english || d.title) : d.title;
    const subTitle = isEn ? d.title : d.english;
    const dZone = isEn ? (d.zoneEn || d.zone) : d.zone;
    const dSummary = isEn ? (d.summaryEn || d.summary) : d.summary;
    const leadAlt = leadMap ? (isEn ? (leadMap.titleEn || leadMap.title || mainTitle) : (leadMap.title || mainTitle)) : mainTitle;
    const realsEst = realsByDng.get(d.id) || 0;
    const homeCls = getHomeClassesFor(d.id);
    const clsSrc = state.dungeonClass !== 'all' ? getClassSourceInfo(state.dungeonClass, d.id) : null;
    const clsPrio = Boolean(clsSrc && clsSrc.priorityRank);
    const clsBadgeText = clsSrc
      ? (clsPrio
          ? `★ ${isEn ? `PRIORITY #${clsSrc.priorityRank}` : `PRIORIDAD #${clsSrc.priorityRank}`} · ${trClass(state.lang, state.dungeonClass).toUpperCase()}`
          : `${isEn ? 'Set 0 / Pre-BiS' : 'Remate Set 0 / Pre-BiS'} · ${trClass(state.lang, state.dungeonClass)}`)
      : (homeCls.length ? `★ ${isEn ? 'Home:' : 'Hogar:'} ${homeCls.slice(0, 4).map(c => trClass(state.lang, c)).join(' · ')}` : '');
    const miniLoot = clsSrc && Array.isArray(clsSrc.loot) ? clsSrc.loot.slice(0, 3) : [];
    return `
    <button class="dungeon-card ${d.isRecommended ? 'best-pick' : ''} ${clsPrio ? 'is-cls-home' : ''}" style="--cls-color:${d.faction === 'Horda' ? '#ff6b6b' : '#4dabf7'}" data-dungeon="${d.id}" type="button">
      ${leadMap ? `
        <div class="dungeon-card-media ${isPhoto ? 'is-photo' : 'is-map'}">
          <div class="dungeon-card-stage">
            <img src="${mapVer(leadMap.src)}" alt="${leadAlt}" loading="lazy" />
            <div class="dungeon-hero-plate">
              <div class="dungeon-plate-kicker">
                <span class="dungeon-plate-fac ${d.faction}">#${d.num} · ${trFaction(state.lang, d.faction)}</span>
                <span class="dungeon-plate-lvl">${isEn ? 'LVL' : 'NV.'} ${d.level}</span>
              </div>
              <h3 class="dungeon-hero-title"><span class="dungeon-gem" aria-hidden="true">❖</span>${mainTitle}</h3>
              <div class="dungeon-hero-en">${subTitle}</div>
            </div>
          </div>
        </div>
      ` : ''}
      <div class="dungeon-card-body">
        <div class="dungeon-card-pills">
          ${d.prequestLabel ? `<span class="preq-pill ${d.prequestTier || 'media'}">${tierDot(d.prequestTier)} ${isEn ? (d.prequestLabelEn || d.prequestLabel) : d.prequestLabel}</span>` : ''}
          ${realsEst > 0 ? `<span class="dng-reals-pill"><img src="assets/iconos/ruta60/real_coin.jpg" alt="" />+${realsEst} ${isEn ? 'Reals/day' : 'Reales/día'}</span>` : ''}
          ${clsBadgeText ? `<span class="dng-home-cls-pill">${clsBadgeText}</span>` : ''}
          ${d.isRecommended && !clsPrio ? `<span class="best-guide-pill">★ ${isEn ? 'Best pick' : 'Mejor opción'}</span>` : ''}
          ${d.isNew ? `<span class="badge-new">✦ ${isEn ? 'New Forever' : 'Nueva Forever'}</span>` : ''}
        </div>
        <div class="dungeon-card-zone">${svgIc('pin', 13)}<span>${dZone}</span></div>
        <p class="dungeon-card-sub">${dSummary}</p>
        ${miniLoot.length ? `<div class="dng-card-loot-mini">${miniLoot.map(it => `<span class="dng-card-loot-tag"><img src="${it.icon}" alt="" />${isEn ? it.nameEn : it.nameEs}</span>`).join('')}</div>` : ''}
        ${d.isRecommended && !clsSrc && (d.recReason || d.recReasonEn) ? `<div class="best-guide-reason">${isEn ? (d.recReasonEn || d.recReason) : d.recReason}</div>` : ''}
        <div class="dungeon-card-foot">
          <span class="dungeon-card-meta">${svgIc('map', 13)}${mapCnt} ${isEn ? (mapCnt === 1 ? 'map' : 'maps') : (mapCnt === 1 ? 'mapa' : 'mapas')} · ${d.steps.length} ${isEn ? 'steps' : 'pasos'}${d.youtubeId ? ` · ▶ ${d.isShort ? 'Short' : 'Video'}` : ''}</span>
          <span class="dungeon-card-cta">${isEn ? 'Open route & maps →' : 'Ver ruta y mapas →'}</span>
        </div>
      </div>
    </button>
  `;
  }).join('');

  el.dungeonsGrid.querySelectorAll('[data-dungeon]').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = DUNGEONS.find(x => x.id === btn.dataset.dungeon);
      if (d) openDungeonModal(d);
    });
  });

  el.upcomingDungeonsTable.innerHTML = `
    <table>
      <thead>
        <tr><th>${isEn ? 'Dungeon' : 'Mazmorra'}</th><th>${isEn ? 'Key / Requirement' : 'Llave / Requisito'}</th><th>${isEn ? 'Where to get it' : 'Dónde se consigue'}</th><th>${isEn ? 'Min lvl' : 'Nivel mín.'}</th></tr>
      </thead>
      <tbody>
        ${DUNGEON_KEYS.map(u => `
          <tr>
            <td><strong>${isEn ? (u.dungeonEn || u.dungeon) : u.dungeon}</strong></td>
            <td>${isEn ? (u.keyEn || u.key) : u.key}</td>
            <td>${isEn ? (u.howEn || u.how) : u.how}</td>
            <td>${isEn ? (u.minEn || u.min) : u.min}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function openDungeonModal(d) {
  state.activeDungeon = d;
  trackEvent(`mazmorra/${d.id || d.num}`, d.title || `Mazmorra ${d.num}`);
  const isEn = state.lang === 'en';
  const mainTitle = isEn ? (d.english || d.title) : d.title;
  const subTitle = isEn ? d.title : d.english;
  const dZone = isEn ? (d.zoneEn || d.zone) : d.zone;
  const dPrereq = isEn ? (d.prereqEn || d.prereq) : d.prereq;
  const dSummary = isEn ? (d.summaryEn || d.summary) : d.summary;
  const dRewards = isEn ? (d.rewardsEn || d.rewards) : d.rewards;
  const dTip = isEn ? (d.tipEn || d.tip) : d.tip;
  const ytHref = d.youtubeId
    ? (d.isShort ? `https://www.youtube.com/shorts/${d.youtubeId}` : `https://www.youtube.com/watch?v=${d.youtubeId}`)
    : null;
  const tierDot = t => (t === 'directa' ? '●' : t === 'media' ? '◐' : '▲');
  const realEntries = RUTA60_DAILY_REALS_DUNGEONS.filter(x => x.dungeonId === d.id);
  const keyIcon = realEntries[0]?.icon || null;
  const totalRealsEst = realEntries.reduce((a, x) => a + x.realsEst, 0);
  const maxParty = (d.id === '28-cumbre-de-roca-negra-superior') ? (isEn ? '10 players · 5/h' : '10 jug. · 5/h') : (isEn ? '5 players · 5/h' : '5 jug. · 5/h');
  const activeClsKey = (!el.ruta60View?.classList.contains('hidden') && RUTA60_CLASSES[state.ruta60.clase])
    ? state.ruta60.clase
    : (RUTA60_CLASSES[state.clase] ? state.clase : null);
  const clsWithLoot = Object.keys(RUTA60_CLASSES).filter(ck =>
    (RUTA60_CLASSES[ck].sources || []).some(s => !s.isAuction && s.dungeonId === d.id)
  );
  const modalCls = clsWithLoot.length
    ? ((d._modalCls && clsWithLoot.includes(d._modalCls)) ? d._modalCls
        : (state.dungeonClass !== 'all' && clsWithLoot.includes(state.dungeonClass)) ? state.dungeonClass
        : (activeClsKey && clsWithLoot.includes(activeClsKey)) ? activeClsKey
        : (state.ruta60?.clase && clsWithLoot.includes(state.ruta60.clase)) ? state.ruta60.clase
        : clsWithLoot[0])
    : null;
  const modalSrcs = modalCls
    ? (RUTA60_CLASSES[modalCls].sources || []).filter(s => !s.isAuction && s.dungeonId === d.id)
    : [];
  const modalIsPrio = modalSrcs.some(s => Boolean(s.priorityRank));
  const clsDrops = modalSrcs.flatMap(s => s.loot || []);
  const maps = d.maps || [];
  const firstMapSrc = mapVer(maps[0]?.src || '');
  const firstMapTitle = maps[0] ? (isEn ? (maps[0].titleEn || maps[0].title) : maps[0].title) : '';

  el.dungeonModalCard.innerHTML = `
    <div class="report-head dungeon-modal-head">
      <div class="dungeon-modal-title-wrap">
        <div class="dungeon-modal-pills">
          <span class="fac-pill ${d.faction}">${isEn ? 'Guide' : 'Guía'} ${d.num} · ${trFaction(state.lang, d.faction)}</span>
          <span class="dungeon-lvl-pill">${isEn ? 'Level' : 'Nivel'} ${d.level}${d.minLevel ? ` (${isEn ? 'min.' : 'mín.'} ${d.minLevel})` : ''}</span>
          ${d.isRecommended ? `<span class="best-guide-pill">★ ${isEn ? 'Best pick · Few prequests' : 'Mejor opción · Pocas prequests'}</span>` : ''}
          ${d.isNew ? `<span class="badge-new">✦ ${isEn ? 'WoW Forever Exclusive' : 'Exclusiva de WoW Forever'}</span>` : ''}
        </div>
        <h3 class="dungeon-modal-title"><span class="dungeon-gem" aria-hidden="true">❖</span>${mainTitle} <span class="dungeon-modal-en">(${subTitle})</span></h3>
        ${d.prequestLabel ? `<div><span class="preq-pill ${d.prequestTier || 'media'}">${tierDot(d.prequestTier)} ${isEn ? (d.prequestLabelEn || d.prequestLabel) : d.prequestLabel}</span></div>` : ''}
      </div>
      <button id="closeDungeonModalBtn" class="btn-glass modal-close-pill" type="button">${isEn ? 'Close ✕' : 'Cerrar ✕'}</button>
    </div>

    <div class="dungeon-modal-body">
      ${d.isRecommended && (d.recReason || d.recReasonEn) ? `<div class="best-guide-reason dungeon-modal-reason">★ ${isEn ? (d.recReasonEn || d.recReason) : d.recReason}</div>` : ''}
      <p class="dungeon-modal-lead">${dSummary}</p>

      <div class="dng-facts-grid">
        <div class="dng-fact-card">
          <span class="dng-fact-ic">${svgIc('pin', 16)}</span>
          <div class="dng-fact-copy">
            <small>${isEn ? 'Zone & Entrance' : 'Zona y entrada'}</small>
            <strong>${dZone}</strong>
          </div>
        </div>
        <div class="dng-fact-card">
          ${keyIcon
            ? `<img src="${keyIcon}" alt="" class="dng-fact-img" />`
            : `<span class="dng-fact-ic">${svgIc('key', 16)}</span>`}
          <div class="dng-fact-copy">
            <small>${isEn ? 'Key / Access' : 'Llave / Acceso'}</small>
            <strong>${dPrereq}</strong>
          </div>
        </div>
        <div class="dng-fact-card is-blue">
          <img src="assets/iconos/ruta60/real_coin.jpg" alt="" class="dng-fact-img" />
          <div class="dng-fact-copy">
            <small>${isEn ? 'Daily Reals (52+)' : 'Reales diarios (52+)'}</small>
            <strong>${totalRealsEst > 0 ? `+${totalRealsEst} ${isEn ? 'Reals / day' : 'Reales / día'}` : (isEn ? 'Leveling dungeon' : 'Mazmorra de subida')}</strong>
          </div>
        </div>
        <div class="dng-fact-card">
          <span class="dng-fact-ic">${svgIc('shield', 16)}</span>
          <div class="dng-fact-copy">
            <small>${isEn ? 'Party & Reset Cap' : 'Grupo y límite'}</small>
            <strong>${maxParty}</strong>
          </div>
        </div>
      </div>

      ${clsDrops.length ? `
        <section class="dungeon-sec-block dng-cls-loot-box">
          <div class="dungeon-sec-head">
            <h4>${svgIc('star', 15)}${isEn ? 'Key Level 60 & Set 0 Loot in This Dungeon' : 'Botín Clave Nivel 60 y Set 0 en esta Mazmorra'}</h4>
            ${modalIsPrio ? `<span class="dng-home-cls-pill">★ ${isEn ? 'Priority Home Dungeon' : 'Mazmorra Hogar Prioritaria'}</span>` : ''}
          </div>
          ${clsWithLoot.length > 1 ? `
            <div class="dng-modal-cls-tabs">
              ${clsWithLoot.map(ck => `<button type="button" class="dng-modal-cls-tab ${ck === modalCls ? 'active' : ''}" data-dmcls="${ck}">${trClass(state.lang, ck)}</button>`).join('')}
            </div>
          ` : ''}
          <div class="dng-loot-strip">
            ${clsDrops.map(it => `
              <div class="dng-loot-pill">
                <img src="${it.icon}" alt="" class="r60-it-ic is-${it.rarity || 'rare'}" />
                <div>
                  <strong class="is-${it.rarity || 'rare'}">${isEn ? it.nameEn : it.nameEs}</strong>
                  <span>${isEn ? it.slotEn : it.slotEs}</span>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="dng-modal-r60-row">
            <span class="sub" style="font-size:12px">${isEn ? `Viewing drops for ${trClass(state.lang, modalCls)}` : `Viendo botín para ${trClass(state.lang, modalCls)}`}</span>
            <button type="button" class="dng-r60-bridge-cta" id="dngModalToRuta60Btn">${isEn ? `See all 8/8 Set 0 & AH BoE for ${trClass(state.lang, modalCls)} in Ruta 60 →` : `Ver las 8/8 piezas Set 0 y Subasta BoE de ${trClass(state.lang, modalCls)} en Ruta 60 →`}</button>
          </div>
        </section>
      ` : ''}

      ${maps.length ? `
        <section class="dungeon-sec-block">
          <div class="dungeon-sec-head">
            <h4>${svgIc('map', 16)}${isEn ? 'HD Interactive Map Viewer' : 'Visor HD de Mapas y Referencias'}</h4>
            <span>${isEn ? 'Tap map to zoom full-screen' : 'Pulsa el mapa para ampliar en pantalla completa'}</span>
          </div>
          ${maps.length > 1 ? `
            <div class="dng-map-tabs" role="tablist">
              ${maps.map((m, idx) => {
                const mT = isEn ? (m.titleEn || m.title) : m.title;
                const shortT = mT.split('·')[0].trim();
                return `<button type="button" class="dng-map-tab ${idx === 0 ? 'active' : ''}" data-dmap-idx="${idx}" data-src="${mapVer(m.src)}" data-title="${mT.replace(/"/g, '&quot;')}">
                  <span>${idx + 1}</span>${shortT}
                </button>`;
              }).join('')}
            </div>
          ` : ''}
          <button class="dungeon-map-card dng-hd-viewer" id="dngActiveMapBtn" data-src="${firstMapSrc}" type="button">
            <div class="dungeon-map-stage dng-hd-stage">
              <img id="dngActiveMapImg" src="${firstMapSrc}" alt="${firstMapTitle}" />
            </div>
            <div class="dungeon-map-caption">
              <span id="dngActiveMapCap">${firstMapTitle}</span>
              <em>${svgIc('zoom', 13)}${isEn ? 'Full screen HD' : 'Ampliar HD'}</em>
            </div>
          </button>
        </section>
      ` : ''}

      <section class="dungeon-sec-block">
        <div class="dungeon-sec-head">
          <h4>${svgIc('compass', 16)}${isEn ? `Step-by-Step Prequest Route (${d.steps.length} steps)` : `Ruta paso a paso (${d.steps.length} pasos)`}</h4>
        </div>
        <div class="dungeon-steps">
          ${d.steps.map((s, idx) => `
            <div class="d-step">
              <span class="d-step-num">${idx + 1}</span>
              <div class="d-step-body">
                <div class="d-step-pills">
                  <span class="d-loc-pill">${isEn ? (s.whereEn || s.where) : s.where}</span>
                  <span class="d-npc-pill">${isEn ? (s.npcEn || s.npc) : s.npc}</span>
                </div>
                <p>${isEn ? (s.textEn || s.text) : s.text}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      ${d.youtubeId ? `
        <section class="dungeon-sec-block">
          <div class="dungeon-sec-head">
            <h4>▶ ${isEn ? 'Quick Video Guide' : 'Video guía rápida'}</h4>
            <a class="link-btn" href="${ytHref}" target="_blank" rel="noopener">${isEn ? 'Open on YouTube ↗' : `Abrir ${d.isShort ? 'YouTube Short' : 'video'} en YouTube ↗`}</a>
          </div>
          <div class="dungeon-video-wrap">
            <div class="video-frame ${d.isShort ? 'short' : ''}">
              <iframe src="https://www.youtube.com/embed/${d.youtubeId}" title="${mainTitle}" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>
        </section>
      ` : ''}

      <div class="dungeon-info-grid">
        <div class="dungeon-info-card">
          <span class="dungeon-info-kicker">${svgIc('trophy', 13)}${isEn ? 'Notable Rewards' : 'Premios destacados'}</span>
          <p>${dRewards}</p>
        </div>
        <div class="dungeon-info-card tip">
          <span class="dungeon-info-kicker">${svgIc('spark', 13)}${isEn ? 'Quick Party Tip' : 'Consejo rápido'}</span>
          <p>${dTip}</p>
        </div>
      </div>
    </div>
  `;
  el.dungeonModalCard.querySelector('#closeDungeonModalBtn').addEventListener('click', closeDungeonModal);
  el.dungeonModalCard.querySelectorAll('[data-dmcls]').forEach(btn => {
    btn.addEventListener('click', () => {
      d._modalCls = btn.dataset.dmcls;
      openDungeonModal(d);
    });
  });
  el.dungeonModalCard.querySelector('#dngModalToRuta60Btn')?.addEventListener('click', () => {
    closeDungeonModal();
    openRuta60View({ clase: modalCls || 'Mago', stage: 'etapa1' });
  });
  el.dungeonModalCard.querySelector('#dngActiveMapBtn')?.addEventListener('click', e => {
    openLightbox(e.currentTarget.dataset.src);
  });
  el.dungeonModalCard.querySelectorAll('.dng-map-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      el.dungeonModalCard.querySelectorAll('.dng-map-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const src = tab.dataset.src;
      const ttl = tab.dataset.title;
      const img = el.dungeonModalCard.querySelector('#dngActiveMapImg');
      const cap = el.dungeonModalCard.querySelector('#dngActiveMapCap');
      const btn = el.dungeonModalCard.querySelector('#dngActiveMapBtn');
      if (img) { img.src = src; img.alt = ttl; }
      if (cap) cap.textContent = ttl;
      if (btn) btn.dataset.src = src;
    });
  });
  el.dungeonModal.classList.remove('hidden');
}

function openStandaloneCalc(selectedClass = 'Mago', initialCode = null, selectedPreset = null, fromPop = false) {
  state.calcClass = selectedClass;
  delete document.body.dataset.themeClass;
  document.body.dataset.themeClass = selectedClass;
  syncNavActive('calc');
  const hashBase = initialCode
    ? `#calculadora?c=${encodeURIComponent(selectedClass)}&b=${initialCode}`
    : `#calculadora?c=${encodeURIComponent(selectedClass)}`;
  if (!fromPop && location.hash !== hashBase) {
    history.pushState(null, '', hashBase);
  }
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.calcView.classList.remove('hidden');
  trackEvent(`seccion/calculadora/${selectedClass}`, `Calculadora ${selectedClass}`);

  const classes = Object.keys(TREE_REGISTRY);
  const skyActive = state.calcSkyborne;
  const skyAllowed = skyActive === 'Alianza' ? SKYBORNE_CLASSES_BY_FAC.A : skyActive === 'Horda' ? SKYBORNE_CLASSES_BY_FAC.H : null;
  if (skyAllowed && !skyAllowed.includes(selectedClass)) {
    selectedClass = skyAllowed[0];
    state.calcClass = selectedClass;
  }

  el.calcClassSwitch.innerHTML = classes.map(c => {
    const allowed = !skyAllowed || skyAllowed.includes(c);
    const star = skyAllowed && allowed ? '✦ ' : '';
    const disTitle = state.lang === 'en'
      ? `Skyborne ${trFaction('en', skyActive)} cannot play ${trClass('en', c)}`
      : `Cielonato ${skyActive} no puede jugar ${c}`;
    return `<button class="chip ${c === selectedClass ? 'active' : ''} ${!allowed ? 'chip-disabled' : ''}" data-calc-cls="${c}" type="button" ${!allowed ? `disabled title="${disTitle}"` : ''}>${classCrestHtml(c)}${star}${trClass(state.lang, c)}</button>`;
  }).join('');
  el.calcClassSwitch.querySelectorAll('[data-calc-cls]').forEach(btn => {
    btn.addEventListener('click', () => openStandaloneCalc(btn.dataset.calcCls, null, null));
  });

  if (el.calcSkyborneBar) {
    const isEn = state.lang === 'en';
    el.calcSkyborneBar.innerHTML = `
      <span class="sub-chips-label">${isEn ? 'Race bonus:' : 'Raciales Cielonato:'}</span>
      <button class="chip ${!skyActive ? 'active' : ''}" data-calc-sky="none" type="button">${isEn ? 'Standard (9 classes)' : 'Todas las razas (9 clases)'}</button>
      <button class="chip ${skyActive === 'Alianza' ? 'active' : ''}" data-calc-sky="Alianza" type="button">✦ ${isEn ? 'Skyborne Alliance (5)' : 'Cielonato Alianza (5)'}</button>
      <button class="chip ${skyActive === 'Horda' ? 'active' : ''}" data-calc-sky="Horda" type="button">✦ ${isEn ? 'Skyborne Horde (5)' : 'Cielonato Horda (5)'}</button>
    `;
    el.calcSkyborneBar.querySelectorAll('[data-calc-sky]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.calcSky;
        state.calcSkyborne = val === 'none' ? null : val;
        const nextCls = state.calcSkyborne && !(state.calcSkyborne === 'Alianza' ? SKYBORNE_CLASSES_BY_FAC.A : SKYBORNE_CLASSES_BY_FAC.H).includes(selectedClass)
          ? (state.calcSkyborne === 'Alianza' ? 'Mago' : 'Chamán')
          : selectedClass;
        openStandaloneCalc(nextCls, null, null);
      });
    });
  }

  const entry = TREE_REGISTRY[selectedClass] || TREE_REGISTRY.Mago;
  const presetKeys = Object.keys(entry.presets || {});
  const activePresetKey = (selectedPreset && entry.presets[selectedPreset]) ? selectedPreset : entry.defaultPreset;
  state.calcPreset = activePresetKey;

  if (presetKeys.length > 1) {
    const isEn = state.lang === 'en';
    el.calcPresetSwitch.classList.remove('hidden');
    el.calcPresetSwitch.innerHTML = presetKeys.map(pk => {
      const lbl = isEn
        ? (PRESET_LABEL_EN[pk] || (entry.labels && entry.labels[pk]) || pk)
        : ((entry.labels && entry.labels[pk]) || pk);
      return `<button class="chip ${pk === activePresetKey ? 'active' : ''}" data-calc-preset="${pk}" type="button">Build: ${lbl}</button>`;
    }).join('');
    el.calcPresetSwitch.querySelectorAll('[data-calc-preset]').forEach(btn => {
      btn.addEventListener('click', () => openStandaloneCalc(selectedClass, null, btn.dataset.calcPreset));
    });
  } else {
    el.calcPresetSwitch.classList.add('hidden');
    el.calcPresetSwitch.innerHTML = '';
  }

  const preset = activePresetKey ? entry.presets[activePresetKey] : null;
  renderTalentCalculator(el.standaloneCalcBody, entry.tree, preset, {
    className: selectedClass,
    lang: state.lang,
    skyborneFaction: skyActive,
    initialCode,
    onChange: code => {
      history.replaceState(null, '', `#calculadora?c=${encodeURIComponent(selectedClass)}&b=${code}`);
    },
    onShare: (url, hash) => {
      history.replaceState(null, '', `#${hash}`);
      navigator.clipboard.writeText(url);
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function stopDetailVideo() {
  if (el.detailIframe) el.detailIframe.src = '';
  if (el.detailVideoFrame) {
    el.detailVideoFrame.querySelectorAll('iframe').forEach(f => {
      if (f.id !== 'detailIframe') f.remove();
    });
  }
}

function closeToCatalogKeepFilters(fromPop = false) {
  state.activeGuide = null;
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  hideWowTooltip();
  stopDetailVideo();
  el.detailView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.catalogView.classList.remove('hidden');
  updateDynamicCounts();
  renderClassPickerGrid();
  renderClassFilters();
  renderRaceFilters();
  renderCatalog();
  if (!fromPop) {
    const nextHash = buildFilterHash();
    history.pushState(null, '', nextHash || location.pathname);
  }
  syncNavActive('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetToCleanHome(fromPop = false) {
  state.faction = 'all';
  state.playMode = 'all';
  state.clase = 'all';
  state.spec = 'all';
  state.raza = 'all';
  state.search = '';
  state.archiveExpanded = false;
  state.activeGuide = null;
  if (el.searchInput) el.searchInput.value = '';
  try { sessionStorage.removeItem(CATALOG_FILTER_KEY); } catch {}
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  hideWowTooltip();
  stopDetailVideo();
  el.detailView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.catalogView.classList.remove('hidden');
  if (!fromPop && location.hash) {
    history.pushState(null, '', location.pathname);
  }
  updateDynamicCounts();
  renderClassPickerGrid();
  renderClassFilters();
  renderRaceFilters();
  renderCatalog();
  syncNavActive('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeToHome(fromPop = false) {
  closeToCatalogKeepFilters(fromPop);
}

function triggerMediaAction(action) {
  if (!action) return;
  if (action.type === 'guide') {
    const g = GUIDES.find(x => x.id === action.target);
    if (g) openGuide(g);
  } else if (action.type === 'consumes') {
    openConsumesView();
  } else if (action.type === 'dungeons') {
    openDungeonsView();
  } else if (action.type === 'macros') {
    openMacrosModalView();
  } else if (action.type === 'hotfixes') {
    openHotfixesModalView();
  } else if (action.type === 'video' && action.target) {
    window.open(`https://www.youtube.com/watch?v=${action.target}`, '_blank', 'noopener');
  }
}

function bindMediaActions(root) {
  if (!root) return;
  root.querySelectorAll('[data-mact-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      triggerMediaAction({ type: btn.dataset.mactType, target: btn.dataset.mactTarget || null });
    });
  });
}

function renderTopAndRecentVideos(force = false) {
  const sig = [state.lang, state.clase, state.search, state.videosExpanded ? 1 : 0, hasActiveCatalogFilters() ? 1 : 0].join('|');
  if (!force && sig === lastVideosSig) return;
  lastVideosSig = sig;
  const isEn = state.lang === 'en';
  if (el.newVideoPromo) {
    const showTop = !hasActiveCatalogFilters() && Boolean(TOP_VIDEO);
    el.newVideoPromo.classList.toggle('hidden', !showTop);
    if (showTop) {
      const tTitle = isEn ? (TOP_VIDEO.titleEn || TOP_VIDEO.title) : TOP_VIDEO.title;
      const tPub = isEn ? (TOP_VIDEO.publishedLabelEn || TOP_VIDEO.publishedLabel) : TOP_VIDEO.publishedLabel;
      const tCat = isEn ? (TOP_VIDEO.categoryEn || TOP_VIDEO.category) : TOP_VIDEO.category;
      const tSum = isEn ? (TOP_VIDEO.summaryEn || TOP_VIDEO.summary) : TOP_VIDEO.summary;
      el.newVideoPromo.innerHTML = `
        <article class="new-video-promo">
          <div class="frame" data-yt="${TOP_VIDEO.youtubeId}">
            <span class="video-new-pill">★ ${isEn ? 'Top Video' : 'Video Top'} · ${tPub}</span>
            <img src="https://i.ytimg.com/vi/${TOP_VIDEO.youtubeId}/maxresdefault.jpg" data-yt-id="${TOP_VIDEO.youtubeId}" alt="${tTitle}" />
            <button class="play" type="button" aria-label="${isEn ? 'Play' : 'Reproducir'} ${tTitle}"><span>▶</span></button>
          </div>
          <div class="new-video-copy">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="eyebrow" style="color:var(--gold-bright)">★ #1 ${isEn ? 'Latest upload' : 'Recién subido'} · ${tCat}</span>
            </div>
            <h3>${tTitle}</h3>
            <p>${tSum}</p>
            <div class="new-video-actions">
              ${(TOP_VIDEO.actions || []).map((a, idx) => `<button class="cta ${idx > 0 ? 'ghost' : ''}" data-mact-type="${a.type}" data-mact-target="${a.target || ''}" type="button">${isEn ? (a.labelEn || a.label) : a.label}</button>`).join('')}
              <a class="link-btn" href="https://www.youtube.com/watch?v=${TOP_VIDEO.youtubeId}" target="_blank" rel="noopener">▶ ${isEn ? 'Watch on YouTube' : 'Ver en YouTube'}</a>
            </div>
          </div>
        </article>
      `;
      bindYtThumbFallbacks(el.newVideoPromo);
      bindVideoPlayButtons(el.newVideoPromo);
      bindMediaActions(el.newVideoPromo);
    } else {
      el.newVideoPromo.innerHTML = '';
    }
  }

  const list = RECENT_VIDEOS.filter(v => {
    if (state.clase !== 'all' && v.clase !== state.clase) return false;
    if (state.search) {
      const hay = `${v.title} ${v.titleEn || ''} ${v.summary} ${v.summaryEn || ''} ${v.category} ${v.clase || ''}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });

  const videoSec = document.getElementById('videoSection');
  if (videoSec) videoSec.classList.toggle('hidden', list.length === 0);

  const nonTopList = (state.clase === 'all' && state.faction === 'all' && !state.search)
    ? list.filter(v => v.youtubeId !== TOP_VIDEO.youtubeId)
    : list;
  const limit = 6;
  const canExpand = nonTopList.length > limit && state.clase === 'all' && !state.search;
  const shown = (canExpand && !state.videosExpanded) ? nonTopList.slice(0, limit) : nonTopList;

  if (el.videoMoreWrap && el.videoMoreBtn) {
    el.videoMoreWrap.classList.toggle('hidden', !canExpand);
    if (canExpand) {
      el.videoMoreBtn.textContent = state.videosExpanded
        ? (isEn ? 'Show only the 6 latest ↑' : 'Mostrar solo los 6 más recientes ↑')
        : (isEn ? `Show all ${nonTopList.length} recent videos ↓` : `Ver los ${nonTopList.length} videos recientes ↓`);
    }
  }

  el.videoGrid.innerHTML = shown.map(v => {
    const color = v.clase ? getClassColor(v.clase) : 'var(--gold-bright)';
    const vTitle = isEn ? (v.titleEn || v.title) : v.title;
    const vPub = isEn ? (v.publishedLabelEn || v.publishedLabel) : v.publishedLabel;
    const vCat = isEn ? (v.categoryEn || v.category) : v.category;
    const vSum = isEn ? (v.summaryEn || v.summary) : v.summary;
    const badgeHtml = v.clase
      ? `<span class="lib-cls-row">${classCrestHtml(v.clase)}<span class="eyebrow" style="color:${color}">${trClass(state.lang, v.clase)}</span></span>`
      : `<span class="eyebrow" style="color:${color}">${vCat}</span>`;
    const actionsHtml = (v.actions || []).slice(0, 2).map(a =>
      `<button class="btn-glass" data-mact-type="${a.type}" data-mact-target="${a.target || ''}" type="button">${isEn ? (a.labelEn || a.label) : a.label}</button>`
    ).join('');
    return `
      <article class="work-card">
        <div class="frame" data-yt="${v.youtubeId}">
          <img src="https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg" data-yt-id="${v.youtubeId}" alt="${vTitle}" loading="lazy" />
          <button class="play" type="button" aria-label="${isEn ? 'Play' : 'Reproducir'} ${vTitle}"><span>▶</span></button>
        </div>
        <div class="work-body">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap">
              ${badgeHtml}
              <span style="font-size:11.5px;color:var(--muted)">${vPub}</span>
            </div>
            <h3>${vTitle}</h3>
            <p>${vSum}</p>
          </div>
          <div class="work-foot">
            <a class="link-btn" href="https://www.youtube.com/watch?v=${v.youtubeId}" target="_blank" rel="noopener">YouTube ↗</a>
            <div class="work-multi-links">${actionsHtml}</div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindYtThumbFallbacks(el.videoGrid);
  bindVideoPlayButtons(el.videoGrid);
  bindMediaActions(el.videoGrid);
}

function renderShortsCarousel(force = false) {
  if (!el.shortsTrack) return;
  const sig = [state.lang, state.clase, state.search].join('|');
  if (!force && sig === lastShortsSig) return;
  lastShortsSig = sig;
  const isEn = state.lang === 'en';
  const filtered = WOW_SHORTS.filter(s => {
    if (state.clase !== 'all' && s.clase !== state.clase) return false;
    if (state.search) {
      const hay = `${s.title} ${s.titleEn || ''} ${s.tag || ''} ${s.tagEn || ''} ${s.clase || ''}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
  if (el.shortsSection) el.shortsSection.classList.toggle('hidden', filtered.length === 0);
  if (!filtered.length) {
    el.shortsTrack.innerHTML = '';
    return;
  }
  el.shortsTrack.innerHTML = filtered.map(s => {
    const sTitle = isEn ? (s.titleEn || s.title) : s.title;
    const sTag = isEn ? (s.tagEn || s.tag) : s.tag;
    const sActLbl = s.action ? (isEn ? (s.action.labelEn || s.action.label) : s.action.label) : '';
    return `
    <article class="short-card">
      <div class="short-frame frame" data-yt="${s.youtubeId}">
        <span class="short-tag-pill">${sTag}</span>
        <img src="https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg" data-yt-id="${s.youtubeId}" alt="${sTitle}" loading="lazy" />
        <button class="play" type="button" aria-label="${isEn ? 'Play Short:' : 'Reproducir Short:'} ${sTitle}"><span>▶</span></button>
      </div>
      <div class="short-body">
        <h3>${sTitle}</h3>
        <div class="short-foot">
          ${s.action
            ? `<button class="btn-glass" data-mact-type="${s.action.type}" data-mact-target="${s.action.target || ''}" type="button">${sActLbl}</button>`
            : `<a class="link-btn" href="https://www.youtube.com/shorts/${s.youtubeId}" target="_blank" rel="noopener">${isEn ? 'Open Short ↗' : 'Abrir Short ↗'}</a>`}
        </div>
      </div>
    </article>
  `;
  }).join('');
  bindYtThumbFallbacks(el.shortsTrack);
  bindVideoPlayButtons(el.shortsTrack);
  bindMediaActions(el.shortsTrack);
}

function lookupAhUnitCopper(itemId, fallbackCopper = 0, prices = null) {
  const k = String(itemId || '');
  if (prices && prices[k] && Array.isArray(prices[k]) && prices[k][0] > 0) {
    return { copper: Number(prices[k][0]), stock: Number(prices[k][1]) || 0, isLive: true };
  }
  return { copper: Number(fallbackCopper) || 0, stock: 0, isLive: false };
}

function calcGoldRouteEconomy(route, prices) {
  let consCopper = 0;
  const consRows = (route.consumables || []).map(it => {
    const p = lookupAhUnitCopper(it.id, it.fallbackCopper, prices);
    const total = p.copper * (it.qty || 1);
    consCopper += total;
    return { ...it, unitCopper: p.copper, totalCopper: total, isLive: p.isLive, stock: p.stock };
  });
  const repairCopper = Number(route.repairPerHourCopper) || 0;
  const netBaseCopper = Math.max(0, (route.grossBaseCopper || 0) - consCopper - repairCopper);
  const netMaxCopper = Math.max(0, (route.grossMaxCopper || 0) - consCopper - repairCopper);
  const mountHours = netBaseCopper > 0 ? (9000000 / netBaseCopper) : 0; // 900g con descuento honorable
  const trapInfo = route.trap ? (() => {
    const tp = lookupAhUnitCopper(route.trap.id, 10000, prices);
    return { ...route.trap, totalCopper: tp.copper * (route.trap.qty || 1), isLive: tp.isLive };
  })() : null;
  return { consRows, consCopper, repairCopper, netBaseCopper, netMaxCopper, mountHours, trapInfo };
}

function openProfessionsView(opts = {}, fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  if (!state.consumes.customAh) loadSavedCustomAh();
  const pick = opts.prof && PROFESSIONS_CATALOG[opts.prof]
    ? opts.prof
    : (Object.keys(PROFESSIONS_CATALOG).find(k => PROFESSIONS_CATALOG[k].id === opts.prof) || state.professions.selected || 'Sastrería');
  state.professions.selected = PROFESSIONS_CATALOG[pick] ? pick : 'Sastrería';
  document.body.dataset.themeClass = '';
  syncNavActive('professions');
  stopDetailVideo();
  const hash = `#profesiones?p=${encodeURIComponent(PROFESSIONS_CATALOG[state.professions.selected].id)}`;
  if (!fromPop && location.hash !== hash) history.pushState(null, '', hash);
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.professionsView?.classList.remove('hidden');
  renderProfessionsView();
  trackEvent(`seccion/profesiones/${PROFESSIONS_CATALOG[state.professions.selected].id}`, `Profesiones ${state.professions.selected}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getProfPrice(ahPrices, fallbackPrices, id, fallback = 0) {
  if (!id) return { copper: fallback, live: false };
  const k = String(id);
  const hit = ahPrices?.[k];
  if (Array.isArray(hit) && hit[0] > 0) return { copper: Number(hit[0]), live: true };
  if (typeof hit === 'number' && hit > 0) return { copper: Number(hit), live: true };
  const fb = fallbackPrices?.[k];
  if (Array.isArray(fb) && fb[0] > 0) return { copper: Number(fb[0]), live: false };
  return { copper: fallback, live: false };
}

function formatSignedCoins(netCopper, lang = 'es') {
  const sign = netCopper >= 0 ? '+ ' : '− ';
  return `${sign}${formatCoinsHtml(Math.abs(Math.round(netCopper)), lang)}`;
}

function renderProfessionsView() {
  if (!el.professionsBody) return;
  const isEn = state.lang === 'en';
  const lang = state.lang;
  const cs = state.consumes;
  const ah = getActiveAhSnapshot();
  const prices = ah?.prices || {};
  const fbPrices = cs.ahFaction === 'A'
    ? (AH_MARKETS.us_pvp_a?.prices || AH_MARKETS.daft_pvp_a?.prices || {})
    : (AH_MARKETS.us_pvp_h?.prices || AH_MARKETS.daft_pve_h?.prices || {});
  const useLeg = !!state.professions.useLegacy;
  const selectedKey = PROFESSIONS_CATALOG[state.professions.selected] ? state.professions.selected : 'Sastrería';
  const prof = PROFESSIONS_CATALOG[selectedKey];
  const ahUpdated = ah?.updated ? ah.updated.slice(0, 10) : '';

  // Calcular Radar "Oro por 1 Clic" en vivo
  const cdCardsData = PROFESSION_COOLDOWNS.map(cd => {
    if (cd.isEssenceAvg) {
      const vals = cd.essenceIds.map(eid => getProfPrice(prices, fbPrices, eid, 25000).copper).filter(v => v > 0);
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 30000;
      const net = avg * 3 * 0.95; // 2 a 4 -> media 3 esencias
      return { cd, net, perDay: net * (24 / cd.cdHours), cost: 0, sale: avg * 3, trapDiff: null, isDisabledLegacy: !useLeg };
    }
    const sale = getProfPrice(prices, fbPrices, cd.outputId, cd.fallbackSale || 0).copper * (cd.outputQty || 1);
    const cost = (cd.vendorCopper || 0) + (cd.mats || []).reduce((acc, m) => acc + getProfPrice(prices, fbPrices, m.id, m.fallback || 0).copper * (m.qty || 1), 0);
    const net = sale * 0.95 - cost;
    let trapDiff = null;
    if (cd.trapCompareId) {
      const trapSale = getProfPrice(prices, fbPrices, cd.trapCompareId, cd.fallbackTrapSale || 0).copper;
      trapDiff = trapSale * 0.95 - sale * 0.95;
    }
    return { cd, net, perDay: net * (24 / cd.cdHours), cost, sale, trapDiff, isDisabledLegacy: false };
  }).sort((a, b) => b.perDay - a.perDay);

  const cdHtml = cdCardsData.map((row, idx) => {
    const { cd, net, perDay, trapDiff, isDisabledLegacy } = row;
    const isBest = idx === 0 && !isDisabledLegacy;
    return `
      <div class="prof-cd-card ${isBest ? 'is-best' : ''}" style="${isDisabledLegacy ? 'opacity:0.52' : ''}">
        <div class="prof-cd-top">
          <img src="${cd.icon}" alt="" loading="lazy" />
          <div style="min-width:0">
            <div class="prof-cd-name">${isEn ? cd.nameEn : cd.nameEs}</div>
            <div class="prof-cd-meta">${isEn ? cd.cdLabelEn : cd.cdLabelEs} · ${cd.prof}</div>
          </div>
        </div>
        <div class="prof-cd-net ${net < 0 ? 'is-neg' : ''}">${isDisabledLegacy ? (isEn ? 'Legacy OFF' : 'Legado OFF') : formatSignedCoins(net, lang)}</div>
        <div class="prof-cd-day">${isDisabledLegacy ? (isEn ? 'Enable Y-perks above' : 'Activa Legado arriba') : `~${formatCoinsHtml(Math.round(perDay), lang)} / ${isEn ? 'day' : 'día'}`}</div>
        ${trapDiff !== null ? `<div class="prof-cd-trap">✕ ${isEn ? cd.trapCompareNameEn : cd.trapCompareNameEs}: ${trapDiff < 0 ? '−' : '+'}${isEn ? Math.abs(trapDiff / 10000).toFixed(1) : Math.abs(trapDiff / 10000).toFixed(1).replace('.', ',')}${isEn ? 'g' : 'o'}</div>` : ''}
        <div class="prof-cd-note">${isEn ? cd.noteEn : cd.noteEs}</div>
      </div>
    `;
  }).join('');

  const pickerHtml = PROFESSION_ORDER.map(k => {
    const p = PROFESSIONS_CATALOG[k];
    const active = k === selectedKey;
    return `
      <button class="prof-tab ${active ? 'active' : ''}" data-prof-pick="${k}" type="button" role="tab" aria-selected="${active}">
        <img src="${p.icon}" alt="" loading="lazy" />
        <span class="prof-tab-copy">
          <strong>${isEn ? p.nameEn : p.nameEs}</strong>
          <span class="prof-tier-badge t-${p.tier}">${isEn ? p.tierLabelEn : p.tierLabelEs}</span>
        </span>
      </button>
    `;
  }).join('');

  const renderRecList = (items, kind) => (items || []).map(it => {
    if (it.customNetTextEs) {
      const hasPrice = !!it.outputId;
      const sale = hasPrice ? getProfPrice(prices, fbPrices, it.outputId, it.fallbackSale || 0).copper : 0;
      return `
        <div class="prof-rec-card">
          <div class="prof-rec-top">
            <div class="prof-rec-left">
              <img src="${it.icon}" alt="" loading="lazy" />
              <div style="min-width:0">
                <div class="prof-rec-name">${isEn ? it.nameEn : it.nameEs}</div>
                <div class="prof-rec-mats">${isEn ? it.customSubEn : it.customSubEs}</div>
              </div>
            </div>
            <span class="prof-rec-net ${kind === 'bad' ? 'is-neg' : 'is-info'}">${isEn ? it.customNetTextEn : it.customNetTextEs}</span>
          </div>
          ${hasPrice ? `<div class="prof-math-strip"><span>${isEn ? 'Unit AH:' : 'Precio AH:'} <strong>${formatCoinsHtml(sale, lang)}</strong></span></div>` : ''}
          <p class="prof-rec-note">${isEn ? it.noteEn : it.noteEs}</p>
        </div>
      `;
    }
    const mult = (useLeg && it.legacyFactor) ? it.legacyFactor : 1;
    const rawSale = getProfPrice(prices, fbPrices, it.outputId, it.fallbackSale || 0).copper * (it.outputQty || 1);
    const sale = rawSale * mult;
    const matCost = (it.mats || []).reduce((acc, m) => acc + getProfPrice(prices, fbPrices, m.id, m.fallback || 0).copper * (m.qty || 1), 0);
    const totalCost = matCost + (it.vendorCopper || 0);
    const net = (it.mats && it.mats.length > 0) || (it.vendorCopper || 0) > 0
      ? (sale * 0.95 - totalCost)
      : sale * 0.95;
    const matSummary = (it.mats || []).length
      ? (it.mats || []).map(m => isEn ? m.labelEn : m.labelEs).join(' + ')
      : (isEn ? 'Direct drop / gather (0 mat cost)' : 'Recolección o desencantado directo (coste 0)');
    const negCls = net >= 0 ? 'is-pos' : 'is-neg';
    return `
      <div class="prof-rec-card">
        <div class="prof-rec-top">
          <div class="prof-rec-left">
            <img src="${it.icon}" alt="" loading="lazy" />
            <div style="min-width:0">
              <div class="prof-rec-name">${isEn ? it.nameEn : it.nameEs}</div>
              <div class="prof-rec-mats">${matSummary}</div>
            </div>
          </div>
          <span class="prof-rec-net ${negCls}">${formatSignedCoins(net, lang)}</span>
        </div>
        <div class="prof-math-strip">
          ${totalCost > 0 ? `<span>${isEn ? 'Cost:' : 'Coste:'} <strong>${formatCoinsHtml(Math.round(totalCost), lang)}</strong></span>` : ''}
          <span>${isEn ? 'Sale (−5%):' : 'Venta (−5%):'} <strong>${formatCoinsHtml(Math.round(sale * 0.95), lang)}</strong></span>
          ${useLeg && it.legacyFactor ? `<span style="color:#7dd3fc">×${it.legacyFactor} ${isEn ? 'Legacy' : 'Legado'}</span>` : ''}
        </div>
        <p class="prof-rec-note">${isEn ? it.noteEn : it.noteEs}</p>
      </div>
    `;
  }).join('');

  el.professionsBody.innerHTML = `
    <article class="prof-shell">
      <header class="prof-hero">
        <div>
          <div class="eyebrow" style="color:#34d399">${isEn ? 'Live Auction House Economy · WoW Forever 1.60.1' : 'Economía Real de Subasta · WoW Forever 1.60.1'}</div>
          <h2>${isEn ? 'Professions & Real Profit Calculator (vs Traps)' : 'Profesiones y Oro Real (Ganancias vs Trampas)'}</h2>
          <p>${isEn
            ? 'Checks real material costs against auction sale prices minus the 5% AH cut. Switch between all 8 live Server Auction Houses, Daft local Auctionator scans, or upload your own Auctionator.lua.'
            : 'Compara el coste real de materiales frente a la venta neta menos el 5 % de comisión. Cambia en 1 clic entre las 8 Casas de Subastas de los servidores en vivo, nuestro Auctionator Daft o sube tu propio Auctionator.lua.'}</p>
        </div>
        <button id="profLegacyToggleBtn" class="prof-legacy-toggle ${useLeg ? 'is-on' : ''}" type="button">
          <span class="prof-legacy-dot"></span>
          <span>${isEn ? 'Legacy Perks (Y):' : 'Legado (Tecla Y):'} ${useLeg ? 'ON' : 'OFF'}</span>
        </button>
      </header>

      <div class="prof-ah-dock">
        <div class="prof-ah-row">
          <div class="prof-ah-group">
            <button class="chip ${cs.ahMarket === 'us_pvp' ? 'active' : ''}" data-prof-mkt="us_pvp" type="button">US · PvP</button>
            <button class="chip ${cs.ahMarket === 'us_norm' ? 'active' : ''}" data-prof-mkt="us_norm" type="button">US · PvE</button>
            <button class="chip ${cs.ahMarket === 'eu_pvp' ? 'active' : ''}" data-prof-mkt="eu_pvp" type="button">EU · PvP</button>
            <button class="chip ${cs.ahMarket === 'eu_norm' ? 'active' : ''}" data-prof-mkt="eu_norm" type="button">EU · PvE</button>
            <button class="chip ${cs.ahMarket === 'daft_local' ? 'active' : ''}" data-prof-mkt="daft_local" type="button">Auctionator Daft</button>
            ${cs.customAh ? `<button class="chip ${cs.ahMarket === 'custom' ? 'active' : ''}" data-prof-mkt="custom" type="button">✓ ${escAhAttr(cs.customAhRealm)}</button>` : ''}
          </div>
          <div class="prof-ah-group">
            <button class="chip ${cs.ahFaction === 'H' ? 'active' : ''}" data-prof-fac="H" type="button">${isEn ? 'Horde' : 'Horda'}</button>
            <button class="chip ${cs.ahFaction === 'A' ? 'active' : ''}" data-prof-fac="A" type="button">${isEn ? 'Alliance' : 'Alianza'}</button>
            <button id="profRefreshAhBtn" class="ah-refresh-btn ${liveAhBusy ? 'is-loading' : ''} ${liveAhStatusTone === 'ok' ? 'is-ok' : ''} ${liveAhStatusTone === 'err' ? 'is-err' : ''}" type="button" ${liveAhBusy ? 'disabled' : ''}>${liveAhStatusMsg || (isEn ? '↻ Refresh AH' : '↻ Actualizar AH')}</button>
            <label class="ah-upload-btn">
              ${svgIc('upload', 13)}<span>${isEn ? 'Upload Auctionator.lua' : 'Subir Auctionator.lua'}</span>
              <input id="profAuctionatorInput" type="file" accept=".lua" style="display:none" />
            </label>
          </div>
        </div>
        ${ah ? `<div class="ah-info-line"><strong>${escAhAttr(ah.label)}</strong> · ${ah.count} ${isEn ? 'prices loaded' : 'precios cargados'}${ahUpdated ? ` · ${ahUpdated}` : ''} · ${isEn ? 'Formula: (Sale × 0.95) − Mats − NPC' : 'Fórmula: (Venta × 0,95) − Materiales − NPC'}</div>` : ''}
      </div>

      <section style="display:flex;flex-direction:column;gap:10px">
        <div class="prof-sec-head">
          <h3>${isEn ? '1-Click Cooldown Radar (Sorted by Gold / Day)' : 'Radar «Oro por 1 Clic» (Ordenado por Oro / Día)'}</h3>
          <span>${isEn ? 'Zero farming required · Log in, click, list' : 'Sin farmear horas · Entras, haces clic y publicas'}</span>
        </div>
        <div class="prof-cd-grid">${cdHtml}</div>
      </section>

      <section style="display:flex;flex-direction:column;gap:12px">
        <div class="prof-sec-head">
          <h3>${isEn ? 'Inspect Any Profession in 1 Click' : 'Revisa Cada Profesión en 1 Clic'}</h3>
          <span>${isEn ? 'Green = real profit · Red = classic traps losing gold today' : 'Verde = margen real · Rojo = recetas trampa que pierden oro hoy'}</span>
        </div>
        <div class="prof-picker" role="tablist">${pickerHtml}</div>

        <div class="prof-detail-head">
          <div class="prof-detail-id">
            <img src="${prof.icon}" alt="" />
            <div>
              <h3>${isEn ? prof.nameEn : prof.nameEs}</h3>
              <p>${isEn ? prof.verdictEn : prof.verdictEs}</p>
            </div>
          </div>
          <span class="prof-mode-chip">${isEn ? prof.modeEn : prof.modeEs}</span>
        </div>

        <div class="prof-compare-grid">
          <div class="prof-col is-good">
            <div class="prof-col-title">${svgIc('trendingUp', 14)}<span>${isEn ? 'What Makes Real Gold Today' : 'Lo Que Sí Da Oro Hoy'}</span></div>
            ${renderRecList(prof.profitable, 'good')}
          </div>
          <div class="prof-col is-bad">
            <div class="prof-col-title">${svgIc('alert', 14)}<span>${isEn ? 'Traps Losing Gold Right Now' : 'La Trampa Que Da Pérdidas'}</span></div>
            ${renderRecList(prof.traps, 'bad')}
          </div>
        </div>

        <div class="prof-meta-foot">
          <div class="prof-meta-box">
            <small>${isEn ? 'Best Pairing' : 'Mejor Pareja Recomendada'}</small>
            <strong>${isEn ? prof.bestPairEn : prof.bestPairEs}</strong>
          </div>
          <div class="prof-meta-box">
            <small>${isEn ? 'Forever 1.60 Camp / Bonus' : 'Campamento / Bono Forever 1.60'}</small>
            <strong>${isEn ? prof.campEn : prof.campEs}</strong>
          </div>
        </div>
      </section>
    </article>
  `;

  el.professionsBody.querySelector('#profLegacyToggleBtn')?.addEventListener('click', () => {
    state.professions.useLegacy = !state.professions.useLegacy;
    renderProfessionsView();
  });
  el.professionsBody.querySelectorAll('[data-prof-mkt]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.consumes.ahMarket = btn.dataset.profMkt;
      renderProfessionsView();
    });
  });
  el.professionsBody.querySelectorAll('[data-prof-fac]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.consumes.ahFaction = btn.dataset.profFac;
      renderProfessionsView();
    });
  });
  el.professionsBody.querySelector('#profRefreshAhBtn')?.addEventListener('click', () => {
    refreshActiveAhPricesLive();
  });
  el.professionsBody.querySelector('#profAuctionatorInput')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await applyUploadedAuctionatorFile(file, isEn);
    if (ok) renderProfessionsView();
  });
  el.professionsBody.querySelectorAll('[data-prof-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pk = btn.dataset.profPick;
      if (!PROFESSIONS_CATALOG[pk]) return;
      state.professions.selected = pk;
      history.replaceState(null, '', `#profesiones?p=${encodeURIComponent(PROFESSIONS_CATALOG[pk].id)}`);
      renderProfessionsView();
    });
  });
}

async function applyUploadedAuctionatorFile(file, isEn) {
  try {
    if (!file || file.size > 25 * 1024 * 1024) {
      alert(isEn ? 'File is too large (max 25 MB).' : 'El archivo excede 25 MB.');
      return false;
    }
    const txt = await file.text();
    const realms = parseAuctionatorLua(txt);
    const names = Object.keys(realms || {});
    if (!names.length) {
      alert(isEn ? 'Could not read prices from this Auctionator.lua file.' : 'No encontré precios dentro de ese Auctionator.lua.');
      return false;
    }
    const bestRealm = names.sort((a, b) => Object.keys(realms[b]).length - Object.keys(realms[a]).length)[0];
    const prices = realms[bestRealm];
    const updated = new Date().toISOString();
    state.consumes.customAh = prices;
    state.consumes.customAhRealm = bestRealm;
    state.consumes.customAhUpdated = updated;
    state.consumes.ahMarket = 'custom';
    try {
      localStorage.setItem('daft-custom-ah', JSON.stringify({ realm: bestRealm, updated, prices }));
    } catch {}
    return true;
  } catch {
    return false;
  }
}

const AH_REALM_META = [
  { key: 'us_pvp_a', es: 'US · PvP · Alianza', en: 'US · PvP · Alliance' },
  { key: 'us_pvp_h', es: 'US · PvP · Horda', en: 'US · PvP · Horde' },
  { key: 'us_norm_a', es: 'US · PvE · Alianza', en: 'US · PvE · Alliance' },
  { key: 'us_norm_h', es: 'US · PvE · Horda', en: 'US · PvE · Horde' },
  { key: 'eu_pvp_a', es: 'EU · PvP · Alianza', en: 'EU · PvP · Alliance' },
  { key: 'eu_pvp_h', es: 'EU · PvP · Horda', en: 'EU · PvP · Horde' },
  { key: 'eu_norm_a', es: 'EU · PvE · Alianza', en: 'EU · PvE · Alliance' },
  { key: 'eu_norm_h', es: 'EU · PvE · Horda', en: 'EU · PvE · Horde' }
];

function normAhQuery(str) {
  return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function escAhAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function calcAhMedian(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
}

function getAhSparkSvg(pts, pct) {
  if (!Array.isArray(pts) || pts.length < 2) {
    return '<svg class="ah-spark" viewBox="0 0 52 18" aria-hidden="true"><line x1="1" y1="9" x2="51" y2="9" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/></svg>';
  }
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const span = Math.max(1, max - min);
  const coords = pts.map((v, idx) => {
    const x = 2 + (idx / (pts.length - 1)) * 48;
    const y = 15 - ((v - min) / span) * 12;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const color = pct > 1.5 ? '#34d399' : (pct < -1.5 ? '#f87171' : '#94a3b8');
  return `<svg class="ah-spark" viewBox="0 0 52 18" aria-hidden="true"><polyline fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${coords}"/></svg>`;
}

function getAuctionItemMetrics(item, activeSnapPrices, isMedian8) {
  const sid = String(item.id);
  const realms = AH_REALM_META.map(rm => {
    const raw = AH_MARKETS[rm.key]?.prices?.[sid];
    const unit = Array.isArray(raw) ? Number(raw[0] || 0) : Number(raw || 0);
    const qty = Array.isArray(raw) ? Number(raw[1] || 0) : (unit > 0 ? 1 : 0);
    return { ...rm, unit, qty };
  });
  const validUnits = realms.filter(r => r.unit > 0).map(r => r.unit);
  const totalSupply = realms.reduce((acc, r) => acc + (r.qty || 0), 0);
  let unit = 0;
  let qty = 0;
  if (isMedian8) {
    unit = calcAhMedian(validUnits);
    qty = totalSupply;
  } else {
    const hit = activeSnapPrices?.[sid];
    unit = Array.isArray(hit) ? Number(hit[0] || 0) : Number(hit || 0);
    qty = Array.isArray(hit) ? Number(hit[1] || 0) : (unit > 0 ? 1 : 0);
  }
  const net = unit > 0 ? Math.round(unit * 0.95) : 0;
  const stack20 = unit > 0 ? unit * 20 : 0;
  const trend = AH_TREND_8D[sid] || null;
  const pct = trend ? Number(trend.pct || 0) : 0;
  return { item, unit, net, stack20, qty, totalSupply, pct, trend, realms };
}

function matchesAuctionItem(item, queryStr) {
  const qNorm = normAhQuery(queryStr);
  if (!qNorm) return true;
  const clauses = queryStr.split(/[,|]+/).map(normAhQuery).filter(Boolean);
  if (!clauses.length) return true;
  const haystack = normAhQuery(`${item.id} ${item.es} ${item.en} ${item.al || ''}`);
  return clauses.some(clause => {
    const words = clause.split(/\s+/).filter(Boolean);
    return words.length > 0 && words.every(w => haystack.includes(w));
  });
}

let ahSearchTimer = null;

function syncAuctionUrlHash() {
  const au = state.auction;
  const sp = new URLSearchParams();
  if (au.query.trim()) sp.set('q', au.query.trim());
  if (au.category && au.category !== 'all') sp.set('cat', au.category);
  if (au.preset) sp.set('p', au.preset);
  if (au.mode && au.mode !== 'median8') sp.set('m', au.mode);
  const qs = sp.toString();
  const hash = qs ? `#subasta?${qs}` : '#subasta';
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function openAuctionView(opts = {}, fromPop = false) {
  clearTimeout(ahSearchTimer);
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  if (!state.consumes.customAh) loadSavedCustomAh();
  if (typeof opts.query === 'string') state.auction.query = opts.query;
  if (opts.category) state.auction.category = opts.category;
  if (typeof opts.preset === 'string') state.auction.preset = opts.preset;
  if (opts.mode === 'realm' || opts.mode === 'median8') state.auction.mode = opts.mode;
  document.body.dataset.themeClass = '';
  syncNavActive('auction');
  stopDetailVideo();
  if (!fromPop) {
    history.pushState(null, '', '#subasta');
    syncAuctionUrlHash();
  }
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.auctionView?.classList.remove('hidden');
  renderAuctionView();
  trackEvent('seccion/subasta', 'Casa de Subastas ES/EN');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function buildAuctionResultsHtml() {
  const isEn = state.lang === 'en';
  const lang = state.lang;
  const au = state.auction;
  const isMedian8 = au.mode === 'median8';
  const ah = getActiveAhSnapshot();
  const activePrices = ah?.prices || {};
  const presetObj = au.preset ? AH_PRESETS.find(p => p.id === au.preset) : null;
  const presetSet = presetObj ? new Set(presetObj.ids) : null;

  const rows = AH_CATALOG
    .filter(it => (!presetSet || presetSet.has(it.id))
      && (au.category === 'all' || it.cat === au.category)
      && matchesAuctionItem(it, au.query))
    .map(it => getAuctionItemMetrics(it, activePrices, isMedian8));

  const dir = au.sortDir === 'asc' ? 1 : -1;
  rows.sort((a, b) => {
    if (au.sortBy === 'name') {
      const na = isEn ? a.item.en : a.item.es;
      const nb = isEn ? b.item.en : b.item.es;
      return na.localeCompare(nb, lang) * dir;
    }
    if (au.sortBy === 'unit') return (a.unit - b.unit) * dir;
    if (au.sortBy === 'net') return (a.net - b.net) * dir;
    if (au.sortBy === 'stack20') return (a.stack20 - b.stack20) * dir;
    if (au.sortBy === 'trend') return (a.pct - b.pct) * dir;
    return (a.qty - b.qty) * dir;
  });

  const activeLimit = (au.query.trim() || presetSet) ? Math.max(au.limit, 120) : au.limit;
  const visible = rows.slice(0, activeLimit);
  const sortIcon = col => au.sortBy === col ? (au.sortDir === 'asc' ? '↑' : '↓') : '';

  const tbodyHtml = visible.length ? visible.map(r => {
    const it = r.item;
    const mainName = escAhAttr(isEn ? it.en : it.es);
    const altName = escAhAttr(isEn ? it.es : it.en);
    const safeIcon = escAhAttr(it.ic);
    const safeQuality = escAhAttr(it.q || 'common');
    const isOpen = au.expandedId === it.id;
    const trendCls = r.pct > 1.5 ? 'is-up' : (r.pct < -1.5 ? 'is-down' : 'is-flat');
    const pctText = r.trend ? `${r.pct > 0 ? '+' : ''}${r.pct.toFixed(1)}%` : '—';
    const flood = r.qty >= 20000;

    let drawerHtml = '';
    if (isOpen) {
      const activeRealms = r.realms.filter(x => x.unit > 0);
      const minUnit = activeRealms.length ? Math.min(...activeRealms.map(x => x.unit)) : 0;
      const maxUnit = activeRealms.length ? Math.max(...activeRealms.map(x => x.unit)) : 0;
      const cards = r.realms.map(rm => {
        const isLow = minUnit > 0 && rm.unit === minUnit && minUnit !== maxUnit;
        const isHigh = maxUnit > 0 && rm.unit === maxUnit && minUnit !== maxUnit;
        const badge = isLow
          ? `<span class="ah-realm-badge low">${isEn ? 'Cheapest' : 'Más barato'}</span>`
          : (isHigh ? `<span class="ah-realm-badge high">${isEn ? 'Highest' : 'Más caro'}</span>` : '');
        return `
          <div class="ah-realm-card ${isLow ? 'is-low' : ''} ${isHigh ? 'is-high' : ''}">
            <div class="ah-realm-top"><span>${isEn ? rm.en : rm.es}</span>${badge}</div>
            <div class="ah-realm-price">${rm.unit > 0 ? formatCoinsHtml(rm.unit, lang) : '—'}</div>
            <div class="ah-realm-stock">${rm.qty > 0 ? `${rm.qty.toLocaleString(lang)} ${isEn ? 'listed' : 'en venta'}` : (isEn ? 'No stock' : 'Sin stock')}</div>
          </div>
        `;
      }).join('');
      drawerHtml = `
        <tr class="ah-realms-row">
          <td colspan="6">
            <div class="ah-realms-drawer">
              <div class="ah-drawer-head">
                <strong>${mainName} (${altName}) · ID #${it.id}</strong>
                <span>${isEn ? 'Comparison across all 8 Server Auction Houses · Total supply:' : 'Comparativa de las 8 Casas de Subastas de los servidores · Oferta combinada:'} <b>${r.totalSupply.toLocaleString(lang)}</b></span>
              </div>
              <div class="ah-realms-grid">${cards}</div>
            </div>
          </td>
        </tr>
      `;
    }

    return `
      <tr class="ah-item-row ${isOpen ? 'is-open' : ''}" data-ah-expand="${it.id}" tabindex="0" aria-expanded="${isOpen ? 'true' : 'false'}">
        <td>
          <div class="ah-item-cell">
            <img class="ah-ic-box q-${safeQuality}" src="${safeIcon}" alt="" loading="lazy" />
            <div style="min-width:0">
              <div class="ah-name-main q-${safeQuality}">${mainName}</div>
              <div class="ah-name-sub"><span>${altName}</span><span class="ah-id-badge">#${it.id}</span></div>
            </div>
          </div>
        </td>
        <td class="is-num"><span class="ah-qty-pill ${flood ? 'is-flood' : ''}">${r.qty > 0 ? r.qty.toLocaleString(lang) : '—'}</span></td>
        <td class="is-num">${formatCoinsHtml(r.unit, lang)}</td>
        <td class="is-num">${formatCoinsHtml(r.net, lang)}</td>
        <td class="is-num">${formatCoinsHtml(r.stack20, lang)}</td>
        <td class="is-num">
          <span class="ah-trend-cell">
            ${getAhSparkSvg(r.trend?.pts, r.pct)}
            <span class="ah-trend-pct ${trendCls}">${pctText}</span>
          </span>
        </td>
      </tr>
      ${drawerHtml}
    `;
  }).join('') : `
    <tr>
      <td colspan="6" style="padding:26px;text-align:center;color:var(--muted)">
        ${isEn ? 'No matching items found. Try another name in English/Spanish or clear filters.' : 'No encontré objetos con ese filtro. Prueba en español, inglés o quita el filtro arriba.'}
      </td>
    </tr>
  `;

  return `
    <div class="ah-search-hint">
      <span>${isEn ? `Showing <b>${visible.length}</b> of <b>${rows.length}</b> tracked items · Click any row to compare all 8 Server Auction Houses` : `Mostrando <b>${visible.length}</b> de <b>${rows.length}</b> ítems rastreados · Pulsa cualquier fila para ver las 8 Casas de Subastas`}</span>
      <span>${isMedian8 ? (isEn ? 'Median across all 8 Server Auction Houses' : 'Mediana de las 8 Casas de Subastas') : escAhAttr(ah?.label || '')}</span>
    </div>
    <div class="ah-table-wrap">
      <table class="ah-table">
        <thead>
          <tr>
            <th><button class="ah-sort-btn ${au.sortBy === 'name' ? 'active' : ''}" data-ah-sort="name" type="button">${isEn ? 'Item (ES / EN)' : 'Objeto (ES / EN)'} ${sortIcon('name')}</button></th>
            <th class="is-num"><button class="ah-sort-btn ${au.sortBy === 'supply' ? 'active' : ''}" data-ah-sort="supply" type="button">${isEn ? 'Supply' : 'Oferta'} ${sortIcon('supply')}</button></th>
            <th class="is-num"><button class="ah-sort-btn ${au.sortBy === 'unit' ? 'active' : ''}" data-ah-sort="unit" type="button">${isEn ? 'Unit Price' : 'Unitario'} ${sortIcon('unit')}</button></th>
            <th class="is-num"><button class="ah-sort-btn ${au.sortBy === 'net' ? 'active' : ''}" data-ah-sort="net" type="button">${isEn ? 'Net (−5%)' : 'Neto (−5 %)'} ${sortIcon('net')}</button></th>
            <th class="is-num"><button class="ah-sort-btn ${au.sortBy === 'stack20' ? 'active' : ''}" data-ah-sort="stack20" type="button">Stack ×20 ${sortIcon('stack20')}</button></th>
            <th class="is-num"><button class="ah-sort-btn ${au.sortBy === 'trend' ? 'active' : ''}" data-ah-sort="trend" type="button">${isEn ? '8d Trend' : 'Tend. 8d'} ${sortIcon('trend')}</button></th>
          </tr>
        </thead>
        <tbody>${tbodyHtml}</tbody>
      </table>
    </div>
    ${rows.length > visible.length ? `
      <div class="ah-pager">
        <span>${visible.length} / ${rows.length}</span>
        <button id="ahLoadMoreBtn" class="btn-glass" type="button">${isEn ? `Show all ${rows.length} items` : `Ver los ${rows.length} ítems`}</button>
      </div>
    ` : ''}
  `;
}

function bindAuctionResultsEvents() {
  const region = el.auctionBody?.querySelector('#ahResultsRegion');
  if (!region) return;
  region.querySelectorAll('[data-ah-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      const col = btn.dataset.ahSort;
      if (state.auction.sortBy === col) state.auction.sortDir = state.auction.sortDir === 'asc' ? 'desc' : 'asc';
      else {
        state.auction.sortBy = col;
        state.auction.sortDir = col === 'name' ? 'asc' : 'desc';
      }
      region.innerHTML = buildAuctionResultsHtml();
      bindAuctionResultsEvents();
    });
  });
  region.querySelectorAll('[data-ah-expand]').forEach(trEl => {
    const toggle = () => {
      const id = Number(trEl.dataset.ahExpand);
      state.auction.expandedId = state.auction.expandedId === id ? null : id;
      region.innerHTML = buildAuctionResultsHtml();
      bindAuctionResultsEvents();
    };
    trEl.addEventListener('click', toggle);
    trEl.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        toggle();
      }
    });
  });
  region.querySelector('#ahLoadMoreBtn')?.addEventListener('click', () => {
    state.auction.limit = 600;
    region.innerHTML = buildAuctionResultsHtml();
    bindAuctionResultsEvents();
  });
}

function renderAuctionView() {
  if (!el.auctionBody) return;
  const isEn = state.lang === 'en';
  const cs = state.consumes;
  const au = state.auction;
  const ah = getActiveAhSnapshot();
  const isMedian8 = au.mode === 'median8';
  const updatedStr = (AH_MARKETS.us_pvp_h?.updated || ah?.updated || '').slice(0, 10);

  const presetsHtml = AH_PRESETS.map(p => `
    <button class="ah-preset-btn ${au.preset === p.id ? 'active' : ''}" data-ah-preset="${p.id}" type="button">${isEn ? p.en : p.es}</button>
  `).join('');

  const catsHtml = AH_CATEGORIES.map(c => `
    <button class="chip ${au.category === c.id ? 'active' : ''}" data-ah-cat="${c.id}" type="button">${isEn ? c.en : c.es}</button>
  `).join('');

  el.auctionBody.innerHTML = `
    <article class="ah-shell">
      <header class="ah-hero">
        <div>
          <div class="eyebrow" style="color:var(--gold)">${isEn ? 'Forever Economy Mirror · Read-Only · 0 Purchases' : 'Casa de Subastas Forever · Solo Consulta · 0 Compras'}</div>
          <h2>${isEn ? 'WoW Forever Auction Houses (ES / EN · 8 Auction Houses)' : 'Casas de Subastas · WoW Forever (ES / EN)'}</h2>
          <p>${isEn
            ? 'Search any tracked material, consumable, cooldown or raid BoE in Spanish, English or by item ID. Built from live snapshots across all 8 Server Auction Houses minus the 5% AH cut.'
            : 'Busca al instante cualquier material, consumible, enfriamiento o BoE en español, inglés o por ID. Datos reales de las 8 Casas de Subastas de los servidores con cálculo neto tras el 5 % de comisión.'}</p>
        </div>
        <span class="ah-readonly-pill">${AH_CATALOG.length} ${isEn ? 'items' : 'ítems'} · ${updatedStr || '2026-12-31'}</span>
      </header>

      <div class="ah-search-panel">
        <div class="ah-search-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="ahSearchInput" class="ah-search-input" type="search" autocomplete="off"
            value="${escAhAttr(au.query)}"
            placeholder="${isEn ? 'Search ES or EN (e.g. Thorium Widget, Sal refinada, Black Lotus | 15407)...' : 'Busca en español o inglés (ej. Sal refinada, Thorium Widget, Loto negro | Tela lunar)...'}" />
          <button id="ahClearSearchBtn" class="ah-search-clear" type="button">${isEn ? 'Clear' : 'Limpiar'}</button>
        </div>
        <div class="ah-presets-strip">
          <button class="ah-preset-btn ${!au.preset ? 'active' : ''}" data-ah-preset="" type="button">${isEn ? 'All Presets' : 'Vista general'}</button>
          ${presetsHtml}
        </div>
        <div class="ah-cats-strip" role="tablist">${catsHtml}</div>
      </div>

      <div class="prof-ah-dock">
        <div class="prof-ah-row">
          <div class="prof-ah-group">
            <button class="chip ah-median-chip ${isMedian8 ? 'active' : ''}" data-ah-mode="median8" type="button">${isEn ? '★ 8 Auction Houses Median' : '★ Mediana 8 Casas de Subastas'}</button>
            <button class="chip ${!isMedian8 && cs.ahMarket === 'us_pvp' ? 'active' : ''}" data-ah-mkt="us_pvp" type="button">US · PvP</button>
            <button class="chip ${!isMedian8 && cs.ahMarket === 'us_norm' ? 'active' : ''}" data-ah-mkt="us_norm" type="button">US · PvE</button>
            <button class="chip ${!isMedian8 && cs.ahMarket === 'eu_pvp' ? 'active' : ''}" data-ah-mkt="eu_pvp" type="button">EU · PvP</button>
            <button class="chip ${!isMedian8 && cs.ahMarket === 'eu_norm' ? 'active' : ''}" data-ah-mkt="eu_norm" type="button">EU · PvE</button>
            <button class="chip ${!isMedian8 && cs.ahMarket === 'daft_local' ? 'active' : ''}" data-ah-mkt="daft_local" type="button">Auctionator Daft</button>
            ${cs.customAh ? `<button class="chip ${!isMedian8 && cs.ahMarket === 'custom' ? 'active' : ''}" data-ah-mkt="custom" type="button">✓ ${escAhAttr(cs.customAhRealm)}</button>` : ''}
          </div>
          <div class="prof-ah-group">
            <button class="chip ${!isMedian8 && cs.ahFaction === 'H' ? 'active' : ''}" data-ah-fac="H" type="button">${isEn ? 'Horde' : 'Horda'}</button>
            <button class="chip ${!isMedian8 && cs.ahFaction === 'A' ? 'active' : ''}" data-ah-fac="A" type="button">${isEn ? 'Alliance' : 'Alianza'}</button>
            <button id="ahRefreshBtn" class="ah-refresh-btn ${liveAhBusy ? 'is-loading' : ''} ${liveAhStatusTone === 'ok' ? 'is-ok' : ''} ${liveAhStatusTone === 'err' ? 'is-err' : ''}" type="button" ${liveAhBusy ? 'disabled' : ''}>${liveAhStatusMsg || (isEn ? '↻ Refresh AH' : '↻ Actualizar AH')}</button>
            <label class="ah-upload-btn">
              ${svgIc('upload', 13)}<span>${isEn ? 'Upload Auctionator.lua' : 'Subir Auctionator.lua'}</span>
              <input id="ahAuctionatorInput" type="file" accept=".lua" style="display:none" />
            </label>
          </div>
        </div>
      </div>

      <div id="ahResultsRegion" style="display:flex;flex-direction:column;gap:10px">${buildAuctionResultsHtml()}</div>
    </article>
  `;

  bindAuctionResultsEvents();

  const searchEl = el.auctionBody.querySelector('#ahSearchInput');
  const region = el.auctionBody.querySelector('#ahResultsRegion');
  clearTimeout(ahSearchTimer);
  searchEl?.addEventListener('input', e => {
    state.auction.query = e.target.value;
    state.auction.expandedId = null;
    clearTimeout(ahSearchTimer);
    ahSearchTimer = setTimeout(() => {
      if (el.auctionView?.classList.contains('hidden')) return;
      syncAuctionUrlHash();
      if (region) {
        region.innerHTML = buildAuctionResultsHtml();
        bindAuctionResultsEvents();
      }
    }, 90);
  });

  el.auctionBody.querySelector('#ahClearSearchBtn')?.addEventListener('click', () => {
    state.auction.query = '';
    state.auction.preset = '';
    state.auction.category = 'all';
    state.auction.expandedId = null;
    syncAuctionUrlHash();
    renderAuctionView();
  });

  el.auctionBody.querySelectorAll('[data-ah-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.auction.preset = btn.dataset.ahPreset || '';
      state.auction.expandedId = null;
      syncAuctionUrlHash();
      renderAuctionView();
    });
  });

  el.auctionBody.querySelectorAll('[data-ah-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.auction.category = btn.dataset.ahCat || 'all';
      state.auction.expandedId = null;
      syncAuctionUrlHash();
      renderAuctionView();
    });
  });

  el.auctionBody.querySelector('[data-ah-mode="median8"]')?.addEventListener('click', () => {
    state.auction.mode = 'median8';
    syncAuctionUrlHash();
    renderAuctionView();
  });

  el.auctionBody.querySelectorAll('[data-ah-mkt]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.auction.mode = 'realm';
      state.consumes.ahMarket = btn.dataset.ahMkt;
      syncAuctionUrlHash();
      renderAuctionView();
    });
  });

  el.auctionBody.querySelectorAll('[data-ah-fac]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.consumes.ahFaction = btn.dataset.ahFac;
      if (state.auction.mode === 'median8') state.auction.mode = 'realm';
      syncAuctionUrlHash();
      renderAuctionView();
    });
  });

  el.auctionBody.querySelector('#ahRefreshBtn')?.addEventListener('click', () => {
    refreshActiveAhPricesLive();
  });

  el.auctionBody.querySelector('#ahAuctionatorInput')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await applyUploadedAuctionatorFile(file, isEn);
    e.target.value = '';
    if (ok) {
      state.auction.mode = 'realm';
      syncAuctionUrlHash();
      renderAuctionView();
    }
  });
}

function openGoldFarmsView(opts = {}, fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  if (!state.consumes.customAh) loadSavedCustomAh();
  const nextCls = (opts.clase && GOLD_FARM_CLASSES[opts.clase]) ? opts.clase : (GOLD_FARM_CLASSES[state.goldFarm.clase] ? state.goldFarm.clase : 'Mago');
  const clsData = GOLD_FARM_CLASSES[nextCls];
  const validRoute = opts.routeId && clsData.routes.some(r => r.id === opts.routeId)
    ? opts.routeId
    : (clsData.routes.some(r => r.id === state.goldFarm.routeId) ? state.goldFarm.routeId : clsData.defaultRoute);
  state.goldFarm.clase = nextCls;
  state.goldFarm.routeId = validRoute;
  document.body.dataset.themeClass = nextCls;
  syncNavActive('gold');
  stopDetailVideo();
  const hash = `#oro60?c=${encodeURIComponent(nextCls)}&r=${encodeURIComponent(validRoute)}`;
  if (!fromPop && location.hash !== hash) {
    history.pushState(null, '', hash);
  }
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.goldFarmsView?.classList.remove('hidden');
  renderGoldFarmsView();
  trackEvent(`seccion/oro60/${nextCls}`, `Oro 60 ${nextCls}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const LEGACY_STORAGE_KEY = 'daft-legacy-progress-v1';

function loadLegacySavedProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      if (raw.doneSteps && typeof raw.doneSteps === 'object') state.legacy.doneSteps = raw.doneSteps;
      if (raw.acctBuckets && typeof raw.acctBuckets === 'object') {
        state.legacy.acctBuckets = { ...state.legacy.acctBuckets, ...raw.acctBuckets };
      }
    }
  } catch {}
}

function saveLegacyProgress() {
  try {
    localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify({
      doneSteps: state.legacy.doneSteps,
      acctBuckets: state.legacy.acctBuckets
    }));
  } catch {}
}

function encodeLegacyBuild(pointsMap) {
  return LEGACY_TREES.map(t => t.perks.map(p => Math.max(0, Math.min(p.maxRanks, Number(pointsMap[p.id]) || 0))).join('')).join('-');
}

function decodeLegacyBuild(code) {
  if (!code || typeof code !== 'string') return null;
  const parts = code.split('-');
  if (parts.length !== LEGACY_TREES.length) return null;
  const out = {};
  let total = 0;
  for (let ti = 0; ti < LEGACY_TREES.length; ti++) {
    const t = LEGACY_TREES[ti];
    const seg = parts[ti] || '';
    for (let pi = 0; pi < t.perks.length; pi++) {
      const pk = t.perks[pi];
      const v = Math.max(0, Math.min(pk.maxRanks, Number(seg[pi]) || 0));
      if (v > 0 && total + v <= LEGACY_MAX_ACTIVE) {
        out[pk.id] = v;
        total += v;
      }
    }
  }
  return out;
}

function getLegacyTreeSpent(tree, pts) {
  return tree.perks.reduce((acc, p) => acc + (Number(pts[p.id]) || 0), 0);
}

function getLegacyTotalSpent(pts) {
  return LEGACY_TREES.reduce((acc, t) => acc + getLegacyTreeSpent(t, pts), 0);
}

function canAddLegacyPoint(tree, perk, pts) {
  const cur = Number(pts[perk.id]) || 0;
  if (cur >= perk.maxRanks) return false;
  if (getLegacyTotalSpent(pts) >= LEGACY_MAX_ACTIVE) return false;
  if (getLegacyTreeSpent(tree, pts) < perk.reqTreePts) return false;
  if (perk.reqParent && (Number(pts[perk.reqParent.id]) || 0) < perk.reqParent.ranks) return false;
  return true;
}

function canRemoveLegacyPoint(tree, perk, pts) {
  const cur = Number(pts[perk.id]) || 0;
  if (cur <= 0) return false;
  const next = { ...pts, [perk.id]: cur - 1 };
  if (next[perk.id] <= 0) delete next[perk.id];
  // Verificar que ningun nodo hijo o requisito de fila quede invalido
  for (const p of tree.perks) {
    const pv = Number(next[p.id]) || 0;
    if (pv <= 0) continue;
    if (p.reqParent && p.reqParent.id === perk.id && (Number(next[perk.id]) || 0) < p.reqParent.ranks) {
      return false;
    }
    if (p.reqTreePts > 0) {
      const pointsBelowTier = tree.perks
        .filter(x => x.reqTreePts < p.reqTreePts)
        .reduce((s, x) => s + (Number(next[x.id]) || 0), 0);
      if (pointsBelowTier < p.reqTreePts) return false;
    }
  }
  return true;
}

function syncLegacyHash(replaceOnly = true) {
  const lg = state.legacy;
  const hash = lg.presetId
    ? `#legado?p=${encodeURIComponent(lg.presetId)}`
    : `#legado?b=${encodeLegacyBuild(lg.points)}`;
  if (location.hash !== hash) {
    if (replaceOnly) history.replaceState(null, '', hash);
    else history.pushState(null, '', hash);
  }
  return hash;
}

function openLegacyView(opts = {}, fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  loadLegacySavedProgress();
  delete document.body.dataset.themeClass;
  if (opts.buildCode) {
    const decoded = decodeLegacyBuild(opts.buildCode);
    if (decoded) {
      state.legacy.points = decoded;
      state.legacy.presetId = null;
    }
  } else if (opts.presetId) {
    const found = LEGACY_PRESETS.find(x => x.id === opts.presetId);
    if (found) {
      state.legacy.presetId = found.id;
      state.legacy.points = { ...found.points };
    }
  }
  syncNavActive('legacy');
  stopDetailVideo();
  if (!fromPop) syncLegacyHash(false);
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.legacyView?.classList.remove('hidden');
  renderLegacyView();
  trackEvent('seccion/legado', 'Abrir Sistema de Legado');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadRuta60Progress() {
  if (state.ruta60.loaded) return;
  try {
    const r = JSON.parse(localStorage.getItem(RUTA60_REALS_KEY) || 'null');
    if (r && typeof r === 'object') {
      state.ruta60.walletReals = Math.max(0, Math.min(RUTA60_REALS_CAP, Number(r.wallet) || 0));
      state.ruta60.doneReals = (r.done && typeof r.done === 'object') ? r.done : {};
    }
    const s = JSON.parse(localStorage.getItem(RUTA60_STEPS_KEY) || 'null');
    if (s && typeof s === 'object') state.ruta60.doneSteps = s;
    const t = JSON.parse(localStorage.getItem(RUTA60_T05_KEY) || 'null');
    if (t && typeof t === 'object') state.ruta60.doneT05 = t;
  } catch {}
  state.ruta60.loaded = true;
}

function saveRuta60Progress() {
  try {
    localStorage.setItem(RUTA60_REALS_KEY, JSON.stringify({ wallet: state.ruta60.walletReals, done: state.ruta60.doneReals }));
    localStorage.setItem(RUTA60_STEPS_KEY, JSON.stringify(state.ruta60.doneSteps));
    localStorage.setItem(RUTA60_T05_KEY, JSON.stringify(state.ruta60.doneT05));
  } catch {}
}

function openRuta60View(opts = {}, fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  loadRuta60Progress();
  if (!state.consumes.customAh) loadSavedCustomAh();
  const nextCls = opts.clase && RUTA60_CLASSES[opts.clase] ? opts.clase : (RUTA60_CLASSES[state.ruta60.clase] ? state.ruta60.clase : 'Mago');
  const validStages = ['etapa1', 'etapa2', 'etapa3'];
  const nextStage = opts.stage && validStages.includes(opts.stage)
    ? opts.stage
    : (validStages.includes(state.ruta60.stage) ? state.ruta60.stage : 'etapa1');
  state.ruta60.clase = nextCls;
  state.ruta60.stage = nextStage;
  document.body.dataset.themeClass = nextCls;
  syncNavActive('ruta60');
  stopDetailVideo();
  const hash = nextStage === 'etapa1'
    ? `#ruta60?c=${encodeURIComponent(nextCls)}`
    : `#ruta60?c=${encodeURIComponent(nextCls)}&s=${nextStage}`;
  if (!fromPop && location.hash !== hash) history.pushState(null, '', hash);
  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.ruta60View?.classList.remove('hidden');
  renderRuta60View();
  trackEvent(`seccion/ruta60/${nextCls}/${nextStage}`, `Ruta 60 ${nextCls} ${nextStage}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderRuta60View() {
  if (!el.ruta60Body) return;
  const isEn = state.lang === 'en';
  const lang = state.lang;
  const rs = state.ruta60;
  const cs = state.consumes;
  const cls = RUTA60_CLASSES[rs.clase] ? rs.clase : 'Mago';
  const clsInfo = RUTA60_CLASSES[cls];
  const activeStage = ['etapa1', 'etapa2', 'etapa3'].includes(rs.stage) ? rs.stage : 'etapa1';
  const ah = getActiveAhSnapshot();
  const prices = ah?.prices || {};
  const fbPrices = cs.ahFaction === 'A'
    ? (AH_MARKETS.us_pvp_a?.prices || AH_MARKETS.daft_pvp_a?.prices || {})
    : (AH_MARKETS.us_pvp_h?.prices || AH_MARKETS.daft_pve_h?.prices || {});

  const doneT05Count = RUTA60_T05_STAGES.filter(st => !!rs.doneT05[st.id]).length;
  const dailyDoneIds = Object.keys(rs.doneReals).filter(k => rs.doneReals[k]);
  const dailyEarnedEst = RUTA60_DAILY_REALS_DUNGEONS.reduce((acc, d) => acc + (rs.doneReals[d.id] ? d.realsEst : 0), 0);
  const walletPct = Math.min(100, Math.round((rs.walletReals / RUTA60_REALS_CAP) * 100));
  const nearCap = rs.walletReals >= 140;

  let t05NpcTotal = 0;
  let t05AhTotal = 0;
  let t05NpcRem = 0;
  let t05AhRem = 0;
  const t05Rows = RUTA60_T05_STAGES.map(st => {
    const npcC = st.npcGold * 10000;
    const matDetails = st.mats.map(m => {
      if (m.freeFarm) {
        return { ...m, unitCopper: 0, lineCopper: 0, live: false, freeFarm: true };
      }
      let pInfo = getProfPrice(prices, fbPrices, m.id, m.fallbackCopper);
      if (!pInfo.live && m.fallbackId) {
        const altInfo = getProfPrice(prices, fbPrices, m.fallbackId, m.fallbackCopper);
        if (altInfo.live || altInfo.copper !== m.fallbackCopper) pInfo = altInfo;
      }
      const lineC = pInfo.copper * m.qty;
      return { ...m, unitCopper: pInfo.copper, lineCopper: lineC, live: pInfo.live, freeFarm: false };
    });
    const matsC = matDetails.reduce((a, x) => a + x.lineCopper, 0);
    const done = !!rs.doneT05[st.id];
    t05NpcTotal += npcC;
    t05AhTotal += matsC;
    if (!done) {
      t05NpcRem += npcC;
      t05AhRem += matsC;
    }
    return { ...st, npcC, matsC, totalC: npcC + matsC, matDetails, done };
  });
  const t05Grand = t05NpcTotal + t05AhTotal;
  const t05Rem = t05NpcRem + t05AhRem;

  const t05RemG = Math.floor(t05Rem / 10000);
  const t05RemS = Math.floor((t05Rem % 10000) / 100);
  const t05RemLabel = t05Rem === 0
    ? (isEn ? '0 gold' : '0 oro')
    : `${t05RemG} ${isEn ? 'gold' : 'oro'}`;

  const classBtns = Object.keys(RUTA60_CLASSES).map(c => {
    const active = c === cls ? 'active' : '';
    return `<button class="r60-cls-btn ${active}" type="button" data-r60cls="${c}" aria-pressed="${c === cls ? 'true' : 'false'}">
      <img src="${CLASS_ICONS[c]}" alt="" />
      <span>${trClass(lang, c)}</span>
    </button>`;
  }).join('');

  const set8StripHtml = (clsInfo.set8 || []).map(piece => `
    <div class="r60-s8-slot ${piece.isBoe ? 'is-boe' : ''}" title="${isEn ? piece.nameEn : piece.nameEs} — ${isEn ? piece.whereEn : piece.whereEs}">
      <img src="${piece.icon}" alt="${isEn ? piece.nameEn : piece.nameEs}" class="r60-it-ic is-rare" />
      <div class="r60-s8-copy">
        <span class="r60-s8-slot-lbl">${isEn ? piece.slotEn : piece.slotEs}</span>
        <small class="${piece.isBoe ? 'is-ah' : ''}">${isEn ? piece.whereEn : piece.whereEs}</small>
      </div>
    </div>
  `).join('');

  const setEvoHtml = `
    <div class="r60-set-evo-wrap">
      <div class="r60-set-evo">
        <div class="r60-evo-identity">
          <img src="${CLASS_ICONS[cls]}" alt="" class="r60-evo-crest" />
          <div>
            <strong>${trClass(lang, cls)}</strong>
            <span>${isEn ? clsInfo.roleEn : clsInfo.roleEs}</span>
          </div>
        </div>
        <div class="r60-evo-sets">
          <div class="r60-set-group">
            <div class="r60-set-icons">
              ${clsInfo.setPreview.t0.map(it => `<img src="${it.icon}" alt="${isEn ? it.nameEn : it.nameEs}" title="${isEn ? it.nameEn : it.nameEs}" class="r60-it-ic is-rare" />`).join('')}
            </div>
            <div class="r60-set-meta">
              <small class="is-rare">${isEn ? 'TIER 0 · 8/8 BLUE' : 'SET 0 · 8/8 AZUL'}</small>
              <strong>${isEn ? clsInfo.set0En : clsInfo.set0Es}</strong>
            </div>
          </div>
          <span class="r60-evo-arrow" aria-hidden="true">→</span>
          <div class="r60-set-group">
            <div class="r60-set-icons">
              ${clsInfo.setPreview.t05.map(it => `<img src="${it.icon}" alt="${isEn ? it.nameEn : it.nameEs}" title="${isEn ? it.nameEn : it.nameEs}" class="r60-it-ic is-epic" />`).join('')}
            </div>
            <div class="r60-set-meta">
              <small class="is-epic">${isEn ? 'TIER 0.5 · EPIC' : 'SET 0.5 · ÉPICO'}</small>
              <strong>${isEn ? clsInfo.set05En : clsInfo.set05Es}</strong>
            </div>
          </div>
        </div>
      </div>
      <div class="r60-set8-wrap">
        <div class="r60-set8-head">
          <span class="r60-micro-lbl">${isEn ? 'Complete 8/8 Set 0 Map (5 Dungeon BoP + 3 Auction House BoE)' : 'Mapa completo 8/8 del Set 0 (5 de mazmorra BoP + 3 de Subasta BoE)'}</span>
        </div>
        <div class="r60-set8-strip">${set8StripHtml}</div>
      </div>
    </div>
  `;

  const stageTabs = [
    {
      id: 'etapa1',
      num: '1',
      titleEs: 'Azules y Reales',
      titleEn: 'Blues & Reals',
      subEs: 'Días 1–3 · Set 8/8, Subasta y Onyxia',
      subEn: 'Days 1–3 · Set 8/8, AH & Onyxia'
    },
    {
      id: 'etapa2',
      num: '2',
      titleEs: 'Set 0.5 y 500–600o',
      titleEn: 'Tier 0.5 & 500–600g',
      subEs: 'Días 4–10 · Factura real y oro',
      subEn: 'Days 4–10 · Live AH bill & gold'
    },
    {
      id: 'etapa3',
      num: '3',
      titleEs: 'Bandas Fase 1',
      titleEn: 'Phase 1 Raids',
      subEs: 'Punto dulce · 3 bandas y reglas',
      subEn: 'Sweet spot · 3 raids & rules'
    }
  ].map(t => `
    <button type="button" role="tab" aria-selected="${activeStage === t.id ? 'true' : 'false'}"
      class="r60-stage-tab ${activeStage === t.id ? 'active' : ''}" data-r60stage="${t.id}">
      <span class="r60-stage-num">${t.num}</span>
      <span class="r60-stage-copy">
        <strong>${isEn ? t.titleEn : t.titleEs}</strong>
        <small>${isEn ? t.subEn : t.subEs}</small>
      </span>
    </button>
  `).join('');

  let stageContentHtml = '';

  if (activeStage === 'etapa1') {
    const openersHtml = RUTA60_QUICK_OPENERS.map(op => `
      <div class="r60-opener-card">
        <img src="${op.icon}" alt="" class="r60-it-ic is-gold" />
        <div class="r60-opener-copy">
          <small>${isEn ? op.tagEn : op.tagEs}</small>
          <strong>${isEn ? op.titleEn : op.titleEs}</strong>
          <p>${isEn ? op.descEn : op.descEs}</p>
        </div>
        <button class="btn-glass r60-opener-btn" type="button" data-r60jump="${op.ctaAction}">${isEn ? op.ctaLabelEn : op.ctaLabelEs} ›</button>
      </div>
    `).join('');

    const allSources = clsInfo.sources || [];
    const srcFilter = ['all', 'prio', 'ah'].includes(rs.sourceFilter) ? rs.sourceFilter : 'all';
    const filteredSources = srcFilter === 'prio'
      ? allSources.filter(s => !!s.priorityRank)
      : (srcFilter === 'ah' ? allSources.filter(s => !!s.isAuction) : allSources);

    const perPage = 3;
    const maxIdx = Math.max(0, filteredSources.length - perPage);
    const carIdx = Math.max(0, Math.min(maxIdx, Number(rs.carouselIdx) || 0));
    rs.carouselIdx = carIdx;
    const visibleSources = filteredSources.slice(carIdx, carIdx + perPage);
    const rangeTxt = filteredSources.length
      ? `${carIdx + 1}–${Math.min(filteredSources.length, carIdx + perPage)} / ${filteredSources.length}`
      : '0';

    const srcFilterBtns = [
      ['all', isEn ? `Full Set (${allSources.length})` : `Todo el Set (${allSources.length})`],
      ['prio', isEn ? '★ Priority First' : '★ Prioridad primero'],
      ['ah', isEn ? 'Auction House (BoE)' : 'Subasta (BoE)']
    ].map(([k, lbl]) => `
      <button type="button" class="r60-src-pill ${srcFilter === k ? 'active' : ''}" data-r60sf="${k}">${lbl}</button>
    `).join('');

    const dngCardsHtml = visibleSources.map(d => {
      if (d.isAuction) {
        return `<article class="r60-dng-card is-auction">
          <div class="r60-dng-banner is-ah-banner" style="background-image:url('${mapVer(d.banner)}')">
            <div class="r60-dng-badges">
              <span class="r60-ah-pill">✦ ${isEn ? 'AUCTION HOUSE · BoE' : 'CASA DE SUBASTAS · BoE'}</span>
            </div>
            <div class="r60-dng-banner-title">
              <small>${isEn ? d.tagEn : d.tagEs}</small>
              <h4>${isEn ? d.labelEn : d.labelEs}</h4>
            </div>
          </div>
          <div class="r60-dng-loot">
            ${d.loot.map(it => {
              const pInfo = getProfPrice(prices, fbPrices, it.ahId, it.fallbackCopper);
              return `<div class="r60-loot-chip is-ah-chip">
                <img src="${it.icon}" alt="" class="r60-it-ic is-${it.rarity || 'rare'}" />
                <div class="r60-loot-info">
                  <strong class="is-${it.rarity || 'rare'}">${isEn ? it.nameEn : it.nameEs}</strong>
                  <span>${isEn ? it.slotEn : it.slotEs}</span>
                </div>
                <div class="r60-ah-price-col ${pInfo.live ? 'is-live' : 'is-est'}">
                  ${formatCoinsHtml(pInfo.copper, lang)}
                  <small>${pInfo.live ? (isEn ? 'Live' : 'Vivo') : (isEn ? 'Est.' : 'Est.')}</small>
                </div>
              </div>`;
            }).join('')}
          </div>
          <button class="r60-dng-cta is-ah-cta" type="button" data-r60stage="etapa2">
            <span>${isEn ? 'Compare realms in Stage 2' : 'Ver precios por reino (Etapa 2)'}</span>
            <span aria-hidden="true">→</span>
          </button>
        </article>`;
      }

      const isPrio = !!d.priorityRank;
      const prioLabel = isEn ? `★ PRIORITY #${d.priorityRank}` : `★ PRIORIDAD #${d.priorityRank}`;
      return `<article class="r60-dng-card ${isPrio ? 'is-priority' : ''}">
        <div class="r60-dng-banner" style="background-image:url('${mapVer(d.banner)}')">
          <div class="r60-dng-badges">
            ${isPrio ? `<span class="best-pick-pill r60-prio-pill">${prioLabel}</span>` : ''}
            <span class="r60-dng-lvl">${d.lvl}</span>
            ${d.isNew ? `<span class="r60-dng-new">${isEn ? 'NEW' : 'NUEVA'}</span>` : ''}
          </div>
          <div class="r60-dng-banner-title">
            <small>${isEn ? d.tagEn : d.tagEs}</small>
            <h4>${isEn ? d.labelEn : d.labelEs}</h4>
          </div>
        </div>
        <div class="r60-dng-loot">
          ${d.loot.map(it => `
            <div class="r60-loot-chip">
              <img src="${it.icon}" alt="" class="r60-it-ic is-${it.rarity || 'rare'}" />
              <div class="r60-loot-info">
                <strong class="is-${it.rarity || 'rare'}">${isEn ? it.nameEn : it.nameEs}</strong>
                <span>${isEn ? it.slotEn : it.slotEs}</span>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="r60-dng-cta" type="button" data-r60dng="${d.dungeonId}">
          <span>${isEn ? 'Open map & route (HD)' : 'Ver mapa y ruta (HD)'}</span>
          <span aria-hidden="true">→</span>
        </button>
      </article>`;
    }).join('');

    const onyBridgeHtml = `
      <div class="r60-onyxia-bridge">
        <div class="r60-ony-icons">
          <img src="${RUTA60_ONYXIA_BRIDGE.icon}" alt="" class="r60-it-ic is-gold" />
          <img src="${RUTA60_ONYXIA_BRIDGE.headIcon}" alt="" class="r60-it-ic is-epic" />
        </div>
        <div class="r60-ony-copy">
          <small>${isEn ? RUTA60_ONYXIA_BRIDGE.tagEn : RUTA60_ONYXIA_BRIDGE.tagEs}</small>
          <strong>${isEn ? RUTA60_ONYXIA_BRIDGE.titleEn : RUTA60_ONYXIA_BRIDGE.titleEs}</strong>
          <p>${isEn ? RUTA60_ONYXIA_BRIDGE.descEn : RUTA60_ONYXIA_BRIDGE.descEs}</p>
        </div>
        <button class="btn-glass r60-opener-btn" type="button" data-r60dng="${RUTA60_ONYXIA_BRIDGE.dungeonId}">${isEn ? 'Open UBRS Route' : 'Ver ruta UBRS'} →</button>
      </div>
    `;

    const pixClassHtml = clsInfo.pix.map(p => `
      <div class="r60-pix-item">
        <img src="${p.icon}" alt="" class="r60-it-ic is-${p.rarity || 'rare'}" />
        <div class="r60-pix-copy">
          <strong class="is-${p.rarity || 'rare'}">${isEn ? p.itemEn : p.itemEs}</strong>
          <span>${isEn ? p.slotEn : p.slotEs}</span>
        </div>
        <span class="r60-real-pill">
          <img src="assets/iconos/ruta60/real_coin.jpg" alt="" />
          ${p.cost}
        </span>
      </div>
    `).join('');

    const pixTiersHtml = RUTA60_PIX_PRICES.map(p => `
      <div class="r60-pix-tier">
        <img src="${p.icon}" alt="" class="r60-mini-ic is-${p.rarity || 'mat'}" />
        <span class="r60-tier-cost">${p.cost}</span>
        <span class="r60-tier-lbl">${isEn ? p.labelEn : p.labelEs}</span>
      </div>
    `).join('');

    const realsGridHtml = RUTA60_DAILY_REALS_DUNGEONS.map(d => {
      const done = !!rs.doneReals[d.id];
      return `<button type="button" class="r60-real-row ${done ? 'is-done' : ''}" data-r60real="${d.id}" data-r60est="${d.realsEst}" aria-pressed="${done ? 'true' : 'false'}">
        <span class="r60-check-pill" aria-hidden="true">${done ? '✓' : ''}</span>
        <img src="${d.icon}" alt="" class="r60-real-ic" />
        <span class="r60-real-copy">
          <strong>${isEn ? d.nameEn : d.nameEs}</strong>
          <span>${d.lvl} · ${isEn ? d.keyEn : d.keyEs}</span>
        </span>
        <span class="r60-real-badge">+${d.realsEst}</span>
      </button>`;
    }).join('');

    stageContentHtml = `
      <div class="r60-openers-grid">${openersHtml}</div>

      <section class="r60-block">
        <div class="r60-block-head">
          <div>
            <h3>${isEn ? `Where to Get Your Full Set (${trClass(lang, cls)})` : `Dónde conseguir todo tu Set (${trClass(lang, cls)})`}</h3>
            <p>${isEn ? 'Start with the gold-framed Priority dungeons first, or use the arrows to check the Auction House (BoE) and remaining pieces.' : 'Empieza primero por las mazmorras en dorado (Prioridad #1 y #2). Usa las flechas para ver Subasta (BoE) y el resto del set.'}</p>
          </div>
          <div class="r60-car-controls">
            <div class="r60-src-filters">${srcFilterBtns}</div>
            ${filteredSources.length > perPage ? `
              <div class="r60-car-nav">
                <button type="button" class="r60-car-arrow" data-r60car="-1" ${carIdx === 0 ? 'disabled' : ''} aria-label="${isEn ? 'Previous cards' : 'Anterior'}">←</button>
                <span class="r60-car-count">${rangeTxt}</span>
                <button type="button" class="r60-car-arrow" data-r60car="1" ${carIdx >= maxIdx ? 'disabled' : ''} aria-label="${isEn ? 'Next cards' : 'Siguiente'}">→</button>
              </div>
            ` : ''}
          </div>
        </div>
        <div class="r60-dng-grid">${dngCardsHtml}</div>
        ${onyBridgeHtml}
      </section>

      <div class="r60-split-grid">
        <section class="r60-panel">
          <div class="r60-panel-head">
            <img src="assets/iconos/ruta60/real_coin.jpg" alt="" class="r60-it-ic is-gold" />
            <div>
              <h3>${isEn ? 'Pix Xizzix Priorities' : 'Prioridad en Pix Xizzix'}</h3>
              <p>${isEn ? 'Booty Bay (28.4, 75.8) · Spend before hitting 165' : 'Bahía del Botín (28.4, 75.8) · Gasta antes de 165'}</p>
            </div>
          </div>
          <div class="r60-pix-list">${pixClassHtml}</div>
          <div class="r60-pix-tiers-wrap">
            <small class="r60-micro-lbl">${isEn ? 'Full vendor price tiers' : 'Escala de precios del vendedor'}</small>
            <div class="r60-pix-tiers">${pixTiersHtml}</div>
          </div>
        </section>

        <section class="r60-panel">
          <div class="r60-wallet-head">
            <div>
              <h3>${isEn ? 'Daily Reals Tracker (Lvl 52+)' : 'Rastreador diario de Reales (Nv. 52+)'}</h3>
              <p>${nearCap
                ? (isEn ? 'Near the 165 cap: spend soon in Booty Bay.' : 'Cerca del tope de 165: gasta pronto en Bahía del Botín.')
                : (isEn ? '1 per boss · 3 final boss · 0 on same-day repeats' : '1 por jefe · 3 el final · 0 si repites hoy')}</p>
            </div>
            <button class="btn-glass r60-mini-btn" type="button" id="r60ResetDailyBtn">${isEn ? 'Reset day' : 'Reiniciar día'}</button>
          </div>

          <div class="r60-wallet-box ${nearCap ? 'is-warn' : ''}">
            <div class="r60-wallet-top">
              <div class="r60-wallet-num">
                <img src="assets/iconos/ruta60/real_coin.jpg" alt="" />
                <strong>${rs.walletReals}</strong>
                <span>/ ${RUTA60_REALS_CAP}</span>
                <small>${isEn ? `Today: +${dailyEarnedEst}` : `Hoy: +${dailyEarnedEst}`}</small>
              </div>
              <div class="r60-wallet-btns">
                <button class="r60-step-btn" type="button" data-r60w="-5">−5</button>
                <button class="r60-step-btn" type="button" data-r60w="1">+1</button>
                <button class="r60-step-btn" type="button" data-r60w="5">+5</button>
                <button class="r60-step-btn" type="button" data-r60w="reset">0</button>
              </div>
            </div>
            <div class="r60-bar"><div class="r60-bar-fill" style="width:${walletPct}%"></div></div>
          </div>

          <div class="r60-reals-grid">${realsGridHtml}</div>
        </section>
      </div>
    `;
  } else if (activeStage === 'etapa2') {
    const ahLabel = escAhAttr(ah?.label || 'Auctionator Local');
    const ahMarketOptions = [
      ['daft_local', isEn ? 'Local Auctionator (Daft)' : 'Auctionator Local (Daft)'],
      ['us_pvp', 'US PvP (Forever AH)'],
      ['us_norm', 'US PvE (Forever AH)'],
      ['eu_pvp', 'EU PvP (Forever AH)'],
      ['eu_norm', 'EU PvE (Forever AH)']
    ].map(([k, lbl]) => `<option value="${k}" ${cs.ahMarket === k ? 'selected' : ''}>${lbl}</option>`).join('');

    const t05Html = t05Rows.map(st => {
      const matsHtml = st.matDetails.map(m => `
        <div class="r60-mat-row ${m.freeFarm ? 'is-farm' : (m.live ? 'is-live' : 'is-est')}">
          <img src="${m.icon}" alt="" class="r60-mini-ic is-mat" />
          <span class="r60-mat-name"><b>${m.qty}×</b> ${isEn ? m.nameEn : m.nameEs}</span>
          <strong class="r60-mat-price">${m.freeFarm ? (isEn ? 'Drop' : 'Campo') : formatCoinsHtml(m.lineCopper, lang)}</strong>
        </div>
      `).join('');

      return `<article class="r60-t05-stage ${st.done ? 'is-done' : ''}">
        <div class="r60-t05-head">
          <button type="button" class="r60-t05-toggle" data-r60t05="${st.id}" aria-pressed="${st.done ? 'true' : 'false'}">
            <span class="r60-check-pill" aria-hidden="true">${st.done ? '✓' : ''}</span>
            <img src="${st.slotIcon}" alt="" class="r60-it-ic is-epic" />
            <span class="r60-t05-copy">
              <small>${isEn ? `Stage ${st.stage}` : `Etapa ${st.stage}`}</small>
              <strong>${isEn ? st.piecesEn : st.piecesEs}</strong>
            </span>
          </button>
          <div class="r60-t05-sum">${formatCoinsHtml(st.totalC, lang)}</div>
        </div>
        <p class="r60-t05-note">${isEn ? st.noteEn : st.noteEs} ${st.npcGold > 0 ? `<span class="r60-npc-pill">NPC ${st.npcGold}${isEn ? 'g' : 'o'}</span>` : ''}</p>
        <div class="r60-t05-mats">${matsHtml}</div>
      </article>`;
    }).join('');

    const enginesHtml = RUTA60_GOLD_ENGINES.map(g => `
      <article class="r60-engine-card">
        <div class="r60-engine-top">
          <img src="${g.icon}" alt="" class="r60-it-ic is-gold" />
          <span class="r60-engine-stat">${isEn ? g.statEn : g.statEs}</span>
        </div>
        <strong>${isEn ? g.titleEn : g.titleEs}</strong>
        <p>${isEn ? g.descEn : g.descEs}</p>
        ${g.ctaAction ? `<button class="btn-glass r60-mini-btn" type="button" data-r60jump="${g.ctaAction}">${isEn ? 'Open Gold Tool →' : 'Abrir Oro 60 →'}</button>` : ''}
      </article>
    `).join('');

    const enchHtml = clsInfo.enchants.map(e => `
      <div class="r60-enc-card">
        <img src="${e.icon}" alt="" class="r60-it-ic is-rare" />
        <div class="r60-enc-copy">
          <small>${isEn ? e.slotEn : e.slotEs}</small>
          <strong>${isEn ? e.labelEn : e.labelEs}</strong>
        </div>
      </div>
    `).join('');

    stageContentHtml = `
      <section class="r60-block">
        <div class="r60-block-head">
          <div>
            <h3>${isEn ? 'Real Tier 0.5 Bill (Why It Is 500–600g, Not 223g)' : 'Factura real del Set 0.5 (por qué son 500–600o, no 223o)'}</h3>
            <p>${isEn ? `Market: ${ahLabel} · Deliana / Mokvar fees + live Auction House materials` : `Mercado: ${ahLabel} · Cuotas Deliana / Mokvar + materiales de Subasta`}</p>
          </div>
          <div class="r60-ah-switch">
            <select id="r60MarketSel" class="cons-select" aria-label="Mercado Subasta">${ahMarketOptions}</select>
            <button class="btn-glass r60-mini-btn ${cs.ahFaction === 'H' ? 'active' : ''}" type="button" data-r60fac="H">${isEn ? 'Horde' : 'Horda'}</button>
            <button class="btn-glass r60-mini-btn ${cs.ahFaction === 'A' ? 'active' : ''}" type="button" data-r60fac="A">${isEn ? 'Alliance' : 'Alianza'}</button>
          </div>
        </div>

        <div class="r60-t05-summary">
          <div class="r60-sum-card">
            <span>${isEn ? 'Fixed NPC fees' : 'Cuotas fijas NPC'}</span>
            <strong>${formatCoinsHtml(t05NpcTotal, lang)}</strong>
          </div>
          <div class="r60-sum-card">
            <span>${isEn ? 'Auction House mats' : 'Materiales Subasta'}</span>
            <strong>${formatCoinsHtml(t05AhTotal, lang)}</strong>
          </div>
          <div class="r60-sum-card is-gold">
            <span>${isEn ? 'Real Total Bill' : 'Factura Real Total'}</span>
            <strong>${formatCoinsHtml(t05Grand, lang)}</strong>
          </div>
        </div>

        <div class="r60-t05-grid">${t05Html}</div>
        <p class="r60-footnote">${isEn
          ? 'Amber rows use conservative estimates when an item is out of stock in this scan. Switching realms or uploading Auctionator.lua updates live prices immediately.'
          : 'Las filas en ámbar estiman ítems sin stock en este escaneo puntual; al cambiar de reino o subir tu Auctionator.lua se recalculan al instante.'}</p>
      </section>

      <section class="r60-block">
        <div class="r60-block-head">
          <div>
            <h3>${isEn ? '4 Gold Engines to Clear the 500–600g Wall' : 'Las 4 vías para juntar las 500–600o'}</h3>
            <p>${isEn ? '7–10 days at 8–10 h/day (2–3 weeks playing casually).' : '7–10 días jugando 8–10 h/día (2–3 semanas a ritmo normal).'}</p>
          </div>
        </div>
        <div class="r60-engines-grid">${enginesHtml}</div>
      </section>

      <section class="r60-panel">
        <div class="r60-block-head">
          <div>
            <h3>${isEn ? `Smart /2 Trade Enchants for ${trClass(lang, cls)} (0% AH Cut)` : `Encantamientos /2 Comercio para ${trClass(lang, cls)} (0 % comisión)`}</h3>
            <p>${isEn ? 'Always place gear in the "Will not be traded" slot.' : 'Usa siempre la casilla «No se comerciará» antes de pagar propina.'}</p>
          </div>
          <button class="btn-glass r60-mini-btn" type="button" data-r60jump="enchants">${isEn ? 'Open Enchants →' : 'Ver Encantamientos →'}</button>
        </div>
        <div class="r60-enc-grid">${enchHtml}</div>
      </section>
    `;
  } else {
    const raidsHtml = RUTA60_PHASE1_RAIDS.map(r => `
      <article class="r60-raid-card is-${r.tone}">
        <div class="r60-raid-head">
          <img src="${r.icon}" alt="" class="r60-it-ic ${r.tone === 'gold' ? 'is-gold' : 'is-epic'}" />
          <div class="r60-raid-title">
            <strong>${isEn ? r.nameEn : r.nameEs}</strong>
            <span>${isEn ? r.sizeEn : r.sizeEs}</span>
          </div>
        </div>
        <div class="r60-raid-badge-row">
          <span class="r60-raid-badge">${isEn ? r.badgeEn : r.badgeEs}</span>
          ${r.keyIcon ? `<img src="${r.keyIcon}" alt="" class="r60-mini-ic is-rare" title="${isEn ? 'Drakefire Amulet' : 'Amuleto Pirodraco'}" />` : ''}
        </div>
        <p>${isEn ? r.noteEn : r.noteEs}</p>
      </article>
    `).join('');

    const rulesHtml = RUTA60_RAID_RULES.map(rule => `
      <article class="r60-rule-card">
        <img src="${rule.icon}" alt="" class="r60-it-ic is-gold" />
        <div class="r60-rule-copy">
          <small>${isEn ? rule.badgeEn : rule.badgeEs}</small>
          <strong>${isEn ? rule.titleEn : rule.titleEs}</strong>
          <p>${isEn ? rule.descEn : rule.descEs}</p>
          <button class="btn-glass r60-mini-btn" type="button" data-r60jump="${rule.ctaAction}">${isEn ? rule.ctaLabelEn : rule.ctaLabelEs} →</button>
        </div>
      </article>
    `).join('');

    stageContentHtml = `
      <section class="r60-block">
        <div class="r60-block-head">
          <div>
            <h3>${isEn ? 'The 3 Real Phase 1 Raids (No Molten Core Yet)' : 'Las 3 bandas reales de Fase 1 (sin Núcleo de Magma)'}</h3>
            <p>${isEn ? 'Step into raid night once your Set 0.5 and key enchants are locked in.' : 'Entra al punto dulce cuando tengas tu ropa azul firme o Set 0.5 encantado.'}</p>
          </div>
        </div>
        <div class="r60-raids-grid">${raidsHtml}</div>
      </section>
      <div class="r60-rules-grid">${rulesHtml}</div>
    `;
  }

  el.ruta60Body.innerHTML = `
    <article class="sheet-card r60-shell">
      <header class="r60-hero">
        <div class="r60-hero-copy">
          <div class="r60-eyebrow">${isEn ? 'Interactive Level 60 Board · WoW Forever 1.60.1' : 'Tablero interactivo nivel 60 · WoW Forever 1.60.1'}</div>
          <h2>${isEn ? 'Road to 60+: What to Do First' : 'Ruta Sesenta: qué hacer primero'}</h2>
          <p>${isEn
            ? 'Built from Daft\'s real Mage climb to 60 and live Auction House prices. Pick your class and work one clean stage at a time.'
            : 'Basado en la ruta real de mi Mago al 60 y precios reales de Subasta. Elige tu clase y avanza una etapa limpia a la vez.'}</p>
        </div>
        <div class="r60-kpi-strip">
          <div class="r60-kpi">
            <span class="r60-kpi-lbl">${isEn ? 'Set 0.5 Progress' : 'Avance Set 0.5'}</span>
            <strong>${doneT05Count} / ${RUTA60_T05_STAGES.length}</strong>
            <small class="r60-kpi-sub">${isEn ? 'Quest stages done' : 'Etapas listas'}</small>
          </div>
          <div class="r60-kpi ${nearCap ? 'is-warn' : ''}">
            <span class="r60-kpi-lbl">${isEn ? 'Reals Wallet' : 'Cartera de Reales'}</span>
            <strong>${rs.walletReals} / ${RUTA60_REALS_CAP}</strong>
            <small class="r60-kpi-sub">${isEn ? 'Daily coins (52+)' : 'Monedas diarias (52+)'}</small>
          </div>
          <div class="r60-kpi is-gold">
            <span class="r60-kpi-lbl">${isEn ? 'Left for Set 0.5' : 'Falta para Set 0.5'}</span>
            <strong>${t05RemLabel}</strong>
            <small class="r60-kpi-sub">${t05Rem > 0 ? (isEn ? `+${t05RemS}s · 223g NPC + AH` : `+${t05RemS}p · 223o NPC + AH`) : (isEn ? 'All 4 stages ready' : '4/4 etapas completas')}</small>
          </div>
        </div>
      </header>

      <div class="r60-cls-bar" role="group" aria-label="${isEn ? 'Class selector' : 'Selector de clase'}">${classBtns}</div>
      ${setEvoHtml}

      <nav class="r60-stage-tabs" role="tablist" aria-label="${isEn ? 'Level 60 stages' : 'Etapas nivel 60'}">${stageTabs}</nav>

      <div class="r60-stage-body">${stageContentHtml}</div>
    </article>
  `;

  el.ruta60Body.querySelectorAll('[data-r60cls]').forEach(btn => {
    btn.addEventListener('click', () => {
      rs.clase = btn.dataset.r60cls;
      rs.carouselIdx = 0;
      document.body.dataset.themeClass = rs.clase;
      const hash = activeStage === 'etapa1'
        ? `#ruta60?c=${encodeURIComponent(rs.clase)}`
        : `#ruta60?c=${encodeURIComponent(rs.clase)}&s=${activeStage}`;
      history.replaceState(null, '', hash);
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60sf]').forEach(btn => {
    btn.addEventListener('click', () => {
      rs.sourceFilter = btn.dataset.r60sf;
      rs.carouselIdx = 0;
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60car]').forEach(btn => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.r60car) || 0;
      rs.carouselIdx = Math.max(0, (Number(rs.carouselIdx) || 0) + delta);
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60stage]').forEach(btn => {
    btn.addEventListener('click', () => {
      rs.stage = btn.dataset.r60stage;
      const hash = rs.stage === 'etapa1'
        ? `#ruta60?c=${encodeURIComponent(cls)}`
        : `#ruta60?c=${encodeURIComponent(cls)}&s=${rs.stage}`;
      history.replaceState(null, '', hash);
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.r60jump;
      if (k === 'legacy') openLegacyView({});
      else if (k === 'dungeons') openDungeonsView();
      else if (k === 'gold') openGoldFarmsView({ clase: rs.clase });
      else if (k === 'enchants') openConsumesView({ mode: 'enchants', clase: rs.clase, level: 60 });
      else if (k === 'professions') openProfessionsView({ prof: 'Alquimia' });
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60dng]').forEach(btn => {
    btn.addEventListener('click', () => {
      const foundD = DUNGEONS.find(x => x.id === btn.dataset.r60dng);
      if (foundD) openDungeonModal(foundD);
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60real]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.r60real;
      const est = Number(btn.dataset.r60est) || 0;
      const next = !rs.doneReals[id];
      rs.doneReals[id] = next;
      if (next) rs.walletReals = Math.min(RUTA60_REALS_CAP, rs.walletReals + est);
      else rs.walletReals = Math.max(0, rs.walletReals - est);
      saveRuta60Progress();
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelector('#r60ResetDailyBtn')?.addEventListener('click', () => {
    rs.doneReals = {};
    saveRuta60Progress();
    renderRuta60View();
  });
  el.ruta60Body.querySelectorAll('[data-r60w]').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.r60w;
      if (v === 'reset') rs.walletReals = 0;
      else rs.walletReals = Math.max(0, Math.min(RUTA60_REALS_CAP, rs.walletReals + Number(v)));
      saveRuta60Progress();
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelectorAll('[data-r60t05]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.r60t05;
      rs.doneT05[id] = !rs.doneT05[id];
      saveRuta60Progress();
      renderRuta60View();
    });
  });
  el.ruta60Body.querySelector('#r60MarketSel')?.addEventListener('change', e => {
    cs.ahMarket = e.target.value;
    renderRuta60View();
  });
  el.ruta60Body.querySelectorAll('[data-r60fac]').forEach(btn => {
    btn.addEventListener('click', () => {
      cs.ahFaction = btn.dataset.r60fac;
      renderRuta60View();
    });
  });
}

function renderLegacyView() {
  if (!el.legacyBody) return;
  const isEn = state.lang === 'en';
  const lg = state.legacy;
  const pts = lg.points || {};
  const totalSpent = getLegacyTotalSpent(pts);
  const activePreset = LEGACY_PRESETS.find(p => p.id === lg.presetId) || null;

  const findPerkById = (id) => {
    for (const t of LEGACY_TREES) {
      const f = t.perks.find(x => x.id === id);
      if (f) return f;
    }
    return null;
  };

  const presetsHtml = LEGACY_PRESETS.map(pr => {
    const splitChips = LEGACY_TREES.map(t => {
      const c = getLegacyTreeSpent(t, pr.points);
      const shortName = isEn ? t.nameEn.slice(0, 3) : t.nameEs.slice(0, 3);
      return `<span class="leg-split-dot ${c > 0 ? 'has-pts' : ''}" style="--dot-col:${t.accent}">${shortName} ${c}</span>`;
    }).join('');
    return `
      <button type="button" class="leg-preset-btn ${lg.presetId === pr.id ? 'active' : ''}" data-leg-preset="${pr.id}">
        <div class="leg-preset-top">
          <img class="leg-preset-ic" src="${pr.icon}" alt="" />
          <div>
            <span class="leg-preset-tag">${isEn ? pr.badgeEn : pr.badgeEs}</span>
            <span class="leg-preset-name">${isEn ? pr.nameEn : pr.nameEs}</span>
          </div>
        </div>
        <div class="leg-preset-split">${splitChips}</div>
      </button>
    `;
  }).join('');

  const treesHtml = LEGACY_TREES.map(tree => {
    const tSpent = getLegacyTreeSpent(tree, pts);
    const rows = [1, 2, 3];
    const rowsHtml = rows.map(rNum => {
      const rowPerks = tree.perks.filter(p => p.row === rNum);
      if (!rowPerks.length) return '';
      const reqT = rNum === 1 ? 0 : (rNum === 2 ? 5 : 10);
      const tierMet = tSpent >= reqT;
      const tierLabel = reqT === 0
        ? (isEn ? 'Tier 1 · Open from start' : 'Fila 1 · Abierta desde 0 pts')
        : (isEn ? `Tier ${rNum} · Requires ${reqT} pts in ${tree.nameEn}` : `Fila ${rNum} · Requiere ${reqT} pts en ${tree.nameEs}`);

      const cards = rowPerks.map(pk => {
        const cur = Number(pts[pk.id]) || 0;
        const canPlus = canAddLegacyPoint(tree, pk, pts);
        const canMinus = canRemoveLegacyPoint(tree, pk, pts);
        const isInv = cur > 0;
        const isMax = cur >= pk.maxRanks;
        const isLocked = !isInv && !canPlus;
        const valIdx = cur > 0 ? cur - 1 : 0;
        const valArr = (isEn && pk.valuesEn) ? pk.valuesEn : pk.values;
        const valStr = valArr[valIdx] || valArr[0];
        const shortFn = isEn ? (pk.shortEn || pk.descEn) : (pk.shortEs || pk.descEs);
        const descStr = shortFn(valStr);

        let chainPill = '';
        if (pk.reqParent) {
          const par = findPerkById(pk.reqParent.id);
          const parCur = Number(pts[pk.reqParent.id]) || 0;
          if (par) {
            const met = parCur >= pk.reqParent.ranks;
            const pName = isEn ? par.nameEn : par.nameEs;
            chainPill = `<span class="leg-chain-pill ${met ? 'is-ok' : ''}">↳ ${pName} ${pk.reqParent.ranks}/${par.maxRanks}</span>`;
          }
        }

        return `
          <div class="leg-perk-card ${isInv ? 'is-invested' : ''} ${isMax ? 'is-maxed' : ''} ${isLocked ? 'is-locked' : ''}"
               data-leg-perk="${pk.id}" data-leg-tree="${tree.id}">
            <div class="leg-perk-ic-wrap">
              <img class="leg-perk-ic" src="${pk.icon}" alt="" />
              <span class="leg-perk-rank">${cur}/${pk.maxRanks}</span>
            </div>
            <div class="leg-perk-info">
              <div class="leg-perk-top">
                <span class="leg-perk-name">${isEn ? pk.nameEn : pk.nameEs}</span>
                <span class="leg-perk-steppers">
                  <button type="button" class="leg-step-btn" data-leg-minus="${pk.id}" ${!canMinus ? 'disabled' : ''} aria-label="-1">−</button>
                  <button type="button" class="leg-step-btn" data-leg-plus="${pk.id}" ${!canPlus ? 'disabled' : ''} aria-label="+1">+</button>
                </span>
              </div>
              <div class="leg-perk-fx">${descStr}</div>
              ${chainPill}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div>
          <div class="leg-tier-lbl">
            <span>${tierLabel}</span>
            <span class="${tierMet ? 'is-met' : ''}">${tierMet ? '✓' : `${tSpent}/${reqT}`}</span>
          </div>
          <div class="leg-perks-stack" style="margin-top:6px">${cards}</div>
        </div>
      `;
    }).join('');

    const pctTree = Math.min(100, Math.round((tSpent / LEGACY_MAX_ACTIVE) * 100));
    return `
      <div class="leg-tree-col" style="--tree-col:${tree.accent}">
        <div class="leg-tree-head">
          <div class="leg-tree-head-top">
            <div>
              <h3>${isEn ? tree.nameEn : tree.nameEs}</h3>
              <p>${isEn ? tree.subEn : tree.subEs}</p>
            </div>
            <span class="leg-tree-pts">${tSpent} / ${LEGACY_MAX_ACTIVE}</span>
          </div>
          <div class="leg-tree-bar"><div class="leg-tree-bar-fill" style="width:${pctTree}%"></div></div>
        </div>
        <div class="leg-tree-body">${rowsHtml}</div>
      </div>
    `;
  }).join('');

  const fastTotal = LEGACY_FAST_STEPS.reduce((s, st) => s + (lg.doneSteps[st.id] ? st.pts : 0), 0);
  const fastPct = Math.min(100, Math.round((fastTotal / LEGACY_MAX_ACTIVE) * 100));
  const fastHtml = LEGACY_FAST_STEPS.map((st, idx) => {
    const done = Boolean(lg.doneSteps[st.id]);
    return `
      <div class="leg-fast-card ${done ? 'is-done' : ''}" data-leg-step="${st.id}">
        <span class="leg-fast-num">${done ? '✓' : `0${idx + 1}`}</span>
        <div style="flex:1;min-width:0">
          <div class="leg-fast-tag">${isEn ? st.tagEn : st.tagEs}</div>
          <div class="leg-fast-title">${isEn ? st.titleEn : st.titleEs}</div>
          <div class="leg-fast-desc">${isEn ? (st.descEn || st.descEs) : st.descEs}</div>
        </div>
        <span class="leg-fast-pts">+${st.pts} pts</span>
      </div>
    `;
  }).join('');

  const acctTotal = LEGACY_CHALLENGE_GROUPS.reduce((s, g) => s + Math.max(0, Math.min(g.maxPts, Number(lg.acctBuckets[g.id]) || 0)), 0);
  const bearPct = Math.min(100, Math.round((acctTotal / 55) * 100));
  const slidersHtml = LEGACY_CHALLENGE_GROUPS.map(g => {
    const val = Math.max(0, Math.min(g.maxPts, Number(lg.acctBuckets[g.id]) || 0));
    return `
      <div class="leg-acct-row">
        <div class="leg-acct-top">
          <strong>${isEn ? g.nameEn : g.nameEs}</strong>
          <span class="leg-acct-val" data-leg-bval="${g.id}">${val} / ${g.maxPts} pts</span>
        </div>
        <input type="range" class="leg-acct-range" min="0" max="${g.maxPts}" value="${val}" data-leg-bucket="${g.id}" />
        <div class="leg-acct-note">${isEn ? (g.noteEn || g.noteEs) : g.noteEs}</div>
      </div>
    `;
  }).join('');

  const rewardsHtml = LEGACY_REWARD_TRACK.map(rw => {
    const unlocked = acctTotal >= rw.pts;
    return `
      <div class="leg-rew-card ${unlocked ? 'is-unlocked' : ''}" data-leg-rew-pts="${rw.pts}">
        <img src="${rw.icon}" alt="" />
        <div>
          <div class="leg-rew-pts">${unlocked ? '✓ ' : ''}${rw.pts} ${isEn ? 'POINTS' : 'PUNTOS'}</div>
          <div class="leg-rew-name">${isEn ? rw.nameEn : rw.nameEs}</div>
          <div class="leg-rew-type">${isEn ? rw.typeEn : rw.typeEs}</div>
        </div>
      </div>
    `;
  }).join('');

  el.legacyBody.innerHTML = `
    <article class="leg-shell">
      <header class="leg-top">
        <div>
          <div class="leg-eyebrow">${isEn ? 'Interactive Planner · Hotkey Y · Patch 1.60.1 / 1.60.2' : 'Calculadora Interactiva · Tecla Y · Parche 1.60.1 / 1.60.2'}</div>
          <h2 class="leg-title">${isEn ? 'Legacy Points: Best 16-Point Builds & Fast-Track Route' : 'Puntos de Legado: Mejores Builds de 16 Puntos y Ruta Rápida'}</h2>
          <p class="leg-lead">${isEn
            ? 'Your account can earn up to 65 Legacy Points, but each character can equip at most <b>16 active points</b>. Pick your goal in 1 click below or customize node by node.'
            : 'Tu cuenta puede desbloquear hasta 65 Puntos de Legado, pero cada personaje solo puede equipar <b>16 puntos activos</b> a la vez. Elige tu objetivo en 1 clic o ajusta nodo por nodo.'}</p>
        </div>
        <div class="leg-counter-box">
          <div class="leg-counter-main">
            <span class="leg-counter-num ${totalSpent === LEGACY_MAX_ACTIVE ? 'is-full' : ''}">${totalSpent} / ${LEGACY_MAX_ACTIVE}</span>
            <span class="leg-counter-lbl">${isEn ? 'Active points' : 'Puntos activos'}</span>
          </div>
          <div class="leg-counter-actions">
            <button type="button" class="leg-act-btn is-gold" id="legCopyBuildBtn">${svgIc('copy', 13)} ${isEn ? 'Copy build link' : 'Copiar enlace'}</button>
            <button type="button" class="leg-act-btn" id="legResetTreeBtn">${svgIc('refresh', 13)} ${isEn ? 'Clear' : 'Vaciar'}</button>
          </div>
        </div>
      </header>

      <div>
        <div class="gold-subsec-head" style="margin-bottom:8px">
          <span>${isEn ? '01 · Pick an official 16/16 build in 1 click (or click any perk below to customize)' : '01 · Elige una build oficial 16/16 en 1 clic (o pulsa cualquier nodo abajo para personalizar)'}</span>
        </div>
        <div class="leg-presets-grid">${presetsHtml}</div>
      </div>

      <div class="leg-verdict-bar">
        <div>
          <strong>${activePreset ? (isEn ? activePreset.nameEn : activePreset.nameEs) : (isEn ? 'Custom Legacy Build' : 'Build de Legado Personalizada')}:</strong>
          ${activePreset
            ? (isEn ? activePreset.summaryEn : activePreset.summaryEs)
            : (isEn ? 'Left-click (or +) to invest · Right-click (or −) to refund.' : 'Clic izquierdo (o +) para sumar · Clic derecho (o −) para quitar puntos.')}
        </div>
        <span class="leg-reset-pill">${svgIc('alert', 13)} ${isEn ? 'Trainer respec: 10g → 20g (7d cooldown)' : 'Reset en instructor: 10o → 20o (baja tras 7 días)'}</span>
      </div>

      <div class="leg-trees-grid">${treesHtml}</div>

      <div class="leg-bottom-grid">
        <section class="leg-panel">
          <div class="leg-panel-head">
            <div class="gold-panel-kicker">${isEn ? 'FAST-TRACK TO 16/16 · CLICK TO CHECK OFF' : 'RUTA RÁPIDA A TUS PRIMEROS 16/16 · MARCA TU AVANCE'}</div>
            <h3>${isEn ? `Fastest 16 Legacy Points Without Raiding (${fastTotal}/16 checked)` : `Cómo sacar tus primeros 16 puntos rápido (${fastTotal}/16 marcados)`}</h3>
            <p>${isEn
              ? 'Avoid Trap #1: Mining, Herbalism, and Skinning award ZERO Legacy Points. Focus on class levels (25/45/60) and the 6 crafting professions (150/225/300).'
              : 'Evita la Trampa #1: Minería, Herboristería y Desuello dan CERO Puntos de Legado. Combina hitos de clase (25/45/60) con las 6 profesiones de fabricación (150/225/300).'}</p>
          </div>
          <div class="leg-track-rail-wrap">
            <div class="leg-track-rail-top">
              <span>${isEn ? 'Fast-track progress (click steps below)' : 'Progreso de tu ruta rápida (pulsa cada paso)'}</span>
              <strong>${fastTotal} / 16 pts</strong>
            </div>
            <div class="leg-track-rail"><div class="leg-track-rail-fill" style="width:${fastPct}%"></div></div>
          </div>
          <div class="leg-steps-list">${fastHtml}</div>
        </section>

        <section class="leg-panel">
          <div class="leg-panel-head">
            <div class="gold-panel-kicker">${isEn ? 'ACCOUNT PROGRESS (65 CHALLENGES) · SPECTRAL BEAR' : 'PROGRESO DE CUENTA (65 DESAFÍOS) · OSO ESPECTRAL'}</div>
            <h3 id="legAcctHeading">${isEn ? `Account Total: ${acctTotal} / ${LEGACY_TOTAL_CHALLENGES} Points` : `Total en tu cuenta: ${acctTotal} / ${LEGACY_TOTAL_CHALLENGES} Puntos`}</h3>
            <p>${isEn
              ? 'Spending your 16 points on perks NEVER subtracts from this reward track. Claim unlocked rewards from Innkeeper Wiley in Ratchet (The Barrens).'
              : 'Gastar tus 16 puntos en el árbol NO te resta progreso aquí. Reclama tus premios con el Tabernero Wiley en Trinquete (Los Baldíos).'}</p>
          </div>
          <div class="leg-track-rail-wrap">
            <div class="leg-track-rail-top">
              <span>${isEn ? 'Spectral Bear Mount Track (55 pts)' : 'Senda hacia el Oso Espectral (55 pts)'}</span>
              <strong id="legBearPctLbl">${Math.min(acctTotal, 55)} / 55 pts (${bearPct}%)</strong>
            </div>
            <div class="leg-track-rail"><div class="leg-track-rail-fill" id="legBearRailFill" style="width:${bearPct}%"></div></div>
          </div>
          <div class="leg-acct-sliders">${slidersHtml}</div>
          <div class="leg-rewards-grid" id="legRewardsGrid">${rewardsHtml}</div>
        </section>
      </div>
    </article>
  `;

  el.legacyBody.querySelectorAll('[data-leg-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pr = LEGACY_PRESETS.find(x => x.id === btn.dataset.legPreset);
      if (!pr) return;
      state.legacy.presetId = pr.id;
      state.legacy.points = { ...pr.points };
      syncLegacyHash(true);
      renderLegacyView();
    });
  });

  el.legacyBody.querySelector('#legResetTreeBtn')?.addEventListener('click', () => {
    state.legacy.presetId = null;
    state.legacy.points = {};
    syncLegacyHash(true);
    renderLegacyView();
  });

  el.legacyBody.querySelector('#legCopyBuildBtn')?.addEventListener('click', e => {
    const btn = e.currentTarget;
    const hash = syncLegacyHash(true);
    const fullUrl = `${location.origin}${location.pathname}${hash}`;
    navigator.clipboard?.writeText(fullUrl);
    const oldHtml = btn.innerHTML;
    btn.textContent = isEn ? '✓ Link copied!' : '✓ ¡Enlace copiado!';
    setTimeout(() => { btn.innerHTML = oldHtml; }, 1500);
  });

  const modifyPerk = (perkId, delta) => {
    let targetTree = null;
    let targetPerk = null;
    for (const t of LEGACY_TREES) {
      const p = t.perks.find(x => x.id === perkId);
      if (p) { targetTree = t; targetPerk = p; break; }
    }
    if (!targetTree || !targetPerk) return;
    if (delta > 0 && canAddLegacyPoint(targetTree, targetPerk, state.legacy.points)) {
      state.legacy.points[perkId] = (Number(state.legacy.points[perkId]) || 0) + 1;
      state.legacy.presetId = null;
      hideWowTooltip();
      syncLegacyHash(true);
      renderLegacyView();
    } else if (delta < 0 && canRemoveLegacyPoint(targetTree, targetPerk, state.legacy.points)) {
      const nxt = (Number(state.legacy.points[perkId]) || 0) - 1;
      if (nxt <= 0) delete state.legacy.points[perkId];
      else state.legacy.points[perkId] = nxt;
      state.legacy.presetId = null;
      hideWowTooltip();
      syncLegacyHash(true);
      renderLegacyView();
    }
  };

  el.legacyBody.querySelectorAll('[data-leg-plus]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      modifyPerk(btn.dataset.legPlus, 1);
    });
  });
  el.legacyBody.querySelectorAll('[data-leg-minus]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      modifyPerk(btn.dataset.legMinus, -1);
    });
  });

  el.legacyBody.querySelectorAll('[data-leg-perk]').forEach(card => {
    const perkId = card.dataset.legPerk;
    card.addEventListener('click', () => modifyPerk(perkId, 1));
    card.addEventListener('contextmenu', e => {
      e.preventDefault();
      modifyPerk(perkId, -1);
    });
    card.addEventListener('mouseenter', e => {
      const pk = findPerkById(perkId);
      if (!pk || !el.wowTooltip) return;
      const cur = Number(state.legacy.points[perkId]) || 0;
      const valArr = (isEn && pk.valuesEn) ? pk.valuesEn : pk.values;
      const curText = cur > 0
        ? (isEn ? pk.descEn(valArr[cur - 1]) : pk.descEs(valArr[cur - 1]))
        : (isEn ? 'Not invested yet (0 ranks).' : 'Sin puntos asignados todavía.');
      const nextText = cur < pk.maxRanks
        ? (isEn ? `Next rank (${cur + 1}/${pk.maxRanks}): ${pk.descEn(valArr[cur])}` : `Siguiente rango (${cur + 1}/${pk.maxRanks}): ${pk.descEs(valArr[cur])}`)
        : (isEn ? 'Maximum rank reached.' : 'Rango máximo alcanzado.');
      el.wowTooltip.innerHTML = `
        <div class="tt-head">
          <img class="tt-ic" src="${pk.icon}" alt="" />
          <div>
            <div class="tt-title">${isEn ? pk.nameEn : pk.nameEs}</div>
            <div class="tt-meta">${isEn ? 'Rank' : 'Rango'} ${cur}/${pk.maxRanks}</div>
          </div>
        </div>
        <div class="tt-desc">${curText}</div>
        ${cur < pk.maxRanks ? `<div class="tt-desc" style="margin-top:6px;color:var(--gold-bright)">${nextText}</div>` : ''}
        <div class="tt-desc" style="margin-top:6px;opacity:0.85">★ ${pk.tipEs}</div>
      `;
      el.wowTooltip.classList.remove('hidden');
      positionWowTooltip(e.clientX, e.clientY);
    });
    card.addEventListener('mousemove', e => positionWowTooltip(e.clientX, e.clientY));
    card.addEventListener('mouseleave', hideWowTooltip);
  });

  el.legacyBody.querySelectorAll('[data-leg-step]').forEach(card => {
    card.addEventListener('click', () => {
      const sid = card.dataset.legStep;
      state.legacy.doneSteps[sid] = !state.legacy.doneSteps[sid];
      saveLegacyProgress();
      renderLegacyView();
    });
  });

  el.legacyBody.querySelectorAll('[data-leg-bucket]').forEach(inp => {
    const syncSlider = () => {
      const bid = inp.dataset.legBucket;
      const g = LEGACY_CHALLENGE_GROUPS.find(x => x.id === bid);
      if (!g) return;
      const v = Math.max(0, Math.min(g.maxPts, Number(inp.value) || 0));
      state.legacy.acctBuckets[bid] = v;
      saveLegacyProgress();
      const lbl = el.legacyBody.querySelector(`[data-leg-bval="${bid}"]`);
      if (lbl) lbl.textContent = `${v} / ${g.maxPts} pts`;
      const sum = LEGACY_CHALLENGE_GROUPS.reduce((s, x) => s + Math.max(0, Math.min(x.maxPts, Number(state.legacy.acctBuckets[x.id]) || 0)), 0);
      const hd = el.legacyBody.querySelector('#legAcctHeading');
      if (hd) hd.textContent = isEn ? `Account Total: ${sum} / ${LEGACY_TOTAL_CHALLENGES} Points` : `Total en tu cuenta: ${sum} / ${LEGACY_TOTAL_CHALLENGES} Puntos`;
      const bp = Math.min(100, Math.round((sum / 55) * 100));
      const bLbl = el.legacyBody.querySelector('#legBearPctLbl');
      if (bLbl) bLbl.textContent = `${Math.min(sum, 55)} / 55 pts (${bp}%)`;
      const bFill = el.legacyBody.querySelector('#legBearRailFill');
      if (bFill) bFill.style.width = `${bp}%`;
      el.legacyBody.querySelectorAll('[data-leg-rew-pts]').forEach(rc => {
        const req = Number(rc.dataset.legRewPts) || 0;
        const ok = sum >= req;
        rc.classList.toggle('is-unlocked', ok);
        const ptEl = rc.querySelector('.leg-rew-pts');
        if (ptEl) ptEl.textContent = `${ok ? '✓ ' : ''}${req} ${isEn ? 'POINTS' : 'PUNTOS'}`;
      });
    };
    inp.addEventListener('input', syncSlider);
    inp.addEventListener('change', syncSlider);
  });
}

function openGoldTalentModal(cls, route) {
  const entry = TREE_REGISTRY[cls];
  if (!entry || !el.goldTalentModal || !el.goldTalentModalBody) return;
  const isEn = state.lang === 'en';
  if (el.goldTalentModalTitle) {
    el.goldTalentModalTitle.textContent = `⊞ ${trClass(state.lang, cls)} · ${isEn ? route.buildLabelEn : route.buildLabelEs}`;
  }
  el.goldTalentModal.classList.remove('hidden');
  renderTalentCalculator(el.goldTalentModalBody, entry.tree, route.talentOrder, {
    className: cls,
    lang: state.lang,
    initialLevel: 60,
    onShare: url => navigator.clipboard.writeText(url)
  });
}

function renderGoldFarmsView() {
  if (!el.goldFarmsBody) return;
  const isEn = state.lang === 'en';
  const lang = state.lang;
  const ah = getActiveAhSnapshot();
  const prices = ah?.prices || {};
  const fallbackPrices = AH_MARKETS.us_pvp_h?.prices || AH_MARKETS.daft_pve_h?.prices || {};

  const cls = GOLD_FARM_CLASSES[state.goldFarm.clase] ? state.goldFarm.clase : 'Mago';
  const clsData = GOLD_FARM_CLASSES[cls];
  const route = clsData.routes.find(r => r.id === state.goldFarm.routeId) || clsData.routes[0];
  const eco = calcGoldRouteEconomy(route, prices);
  const clsCol = getClassColor(cls);
  const cs = state.consumes;
  const activeSv = cs.ahMarket === 'us_norm' ? 'us_norm' : 'us_pvp';
  const activeFac = cs.ahFaction === 'A' ? 'A' : 'H';

  const fmtGInt = (copper) => `${Math.round(copper / 10000)}${isEn ? 'g' : 'o'}`;
  const effLabels = { 1: isEn ? 'Easy' : 'Fácil', 2: isEn ? 'Medium' : 'Medio', 3: isEn ? 'High' : 'Alto' };

  // Ranking rapido de todas las clases (mejor ruta de cada clase en este servidor)
  const rankingRows = GOLD_FARM_ORDER.map(cName => {
    const cd = GOLD_FARM_CLASSES[cName];
    const best = cd.routes.map(r => ({ r, eco: calcGoldRouteEconomy(r, prices) })).sort((a, b) => b.eco.netBaseCopper - a.eco.netBaseCopper)[0];
    return { cls: cName, route: best.r, eco: best.eco };
  }).sort((a, b) => b.eco.netBaseCopper - a.eco.netBaseCopper);

  const classStripHtml = GOLD_FARM_ORDER.map(cName => {
    const cd = GOLD_FARM_CLASSES[cName];
    const best = cd.routes.map(r => ({ r, eco: calcGoldRouteEconomy(r, prices) })).sort((a, b) => b.eco.netBaseCopper - a.eco.netBaseCopper)[0];
    const cColor = getClassColor(cName);
    return `
      <button class="gold-cls-btn ${cName === cls ? 'active' : ''}" data-gold-cls="${cName}" style="--cls-col:${cColor}" type="button" title="${isEn ? best.r.titleEn : best.r.titleEs}">
        <span class="gold-eff-dot e${best.r.effort}" title="${isEn ? best.r.effortEn : best.r.effortEs}"></span>
        <img src="${CLASS_ICONS[cName]}" alt="" />
        <span class="gold-cls-name">${trClass(lang, cName)}</span>
        <span class="gold-cls-gph">~${fmtGInt(best.eco.netBaseCopper)}/h</span>
      </button>
    `;
  }).join('');

  const routeTabsHtml = clsData.routes.length > 1 ? `
    <div class="gold-routes-row">
      ${clsData.routes.map(rt => {
        const re = calcGoldRouteEconomy(rt, prices);
        return `
          <button class="gold-route-tab ${rt.id === route.id ? 'active' : ''}" data-gold-rt="${rt.id}" style="--rt-bg:url('${rt.heroImg}')" type="button">
            <div class="gold-rt-inner">
              <div>
                <span class="gold-rt-badge">${isEn ? rt.badgeEn : rt.badgeEs}</span>
                <div class="gold-rt-title">${isEn ? rt.titleEn : rt.titleEs}</div>
                <span style="font-size:11.5px;color:#cbd5e1">${isEn ? rt.zoneEn : rt.zoneEs}</span>
              </div>
              <div class="gold-rt-net">
                <strong>~${fmtGInt(re.netBaseCopper)}/h</strong>
                <span>${isEn ? 'Net · ' : 'Neto · '}${effLabels[rt.effort]}</span>
              </div>
            </div>
          </button>
        `;
      }).join('')}
    </div>
  ` : '';

  const healerHtml = clsData.hasHealerSpec ? `
    <div class="gold-healer-banner">
      <img src="assets/iconos/farmeo/dual_spec.jpg" alt="" />
      <span>${isEn
        ? '<strong>Playing Healer?</strong> Dual Spec costs only <b>50g</b> in WoW Forever — buy it once, switch to this farming setup, and earn it back in under 1 hour.'
        : '<strong>¿Juegas Sanador?</strong> La Doble Especialización cuesta solo <b>50o</b> en WoW Forever: actívala una vez, farmea con esta build fija y la recuperas en menos de 1 hora.'}</span>
    </div>
  ` : '';

  const statsHtml = (route.stats || []).map((st, idx) => `
    <div class="gold-stat-chip">
      <div class="gold-stat-chip-top">
        <span class="gold-stat-rank">${idx + 1}°</span>
        <strong>${isEn ? st.labelEn : st.labelEs}</strong>
      </div>
      <span>${isEn ? st.noteEn : st.noteEs}</span>
    </div>
  `).join('');

  const gearHtml = (route.gearReq || []).map(g => `
    <div class="gold-gear-card">
      <img src="${g.icon}" alt="" />
      <div>
        <span class="gold-gear-tag">${isEn ? g.tagEn : g.tagEs}</span>
        <div class="gold-gear-name">${isEn ? g.nameEn : g.nameEs}</div>
        <div class="gold-gear-note">${isEn ? g.noteEn : g.noteEs}</div>
      </div>
    </div>
  `).join('');

  const enchantsHtml = (route.enchants || []).map(item => {
    const key = typeof item === 'string' ? item : item.key;
    const enc = hydrateEnchant(key, prices, fallbackPrices);
    if (!enc) return '';
    const tradeMsg = buildTradeMessage(enc);
    const slotTxt = typeof item === 'string' ? '' : (isEn ? item.slotEn : item.slotEs);
    const whyTxt = typeof item === 'string' ? '' : (isEn ? item.whyEn : item.whyEs);
    const isWeapon = typeof item !== 'string' && Boolean(item.isWeapon);
    const tipTxt = enc.tipRange && enc.tipRange[1] > 0
      ? `${isEn ? 'Tip' : 'Propina'}: ${isEn ? enc.tipEn : enc.tipEs}`
      : (isEn ? 'Self-applied' : 'Te lo aplicas tú');
    const matsHtml = (enc.mats || []).map(mt =>
      `<span class="gold-ench-mat" title="${isEn ? mt.en : mt.n}"><img src="${mt.ic}" alt="" /><b>${mt.qty}×</b> ${isEn ? mt.en : mt.n}</span>`
    ).join('');
    return `
      <div class="gold-ench-card ${isWeapon ? 'is-weapon' : ''}">
        <div class="gold-ench-top">
          <div class="gold-ench-badges">
            ${slotTxt ? `<span class="gold-ench-slot-pill ${isWeapon ? 'is-weapon' : ''}">${slotTxt}</span>` : ''}
            ${enc.isForeverNew ? `<span class="gold-ench-forever-pill">FOREVER</span>` : ''}
          </div>
          <div class="gold-ench-cost">
            <span class="gold-ench-mats-lbl">${isEn ? 'Mats AH:' : 'Mats AH:'} ${enc.totalCopper > 0 ? formatCoinsHtml(enc.totalCopper, lang) : '—'}</span>
            <span class="gold-ench-tip">${tipTxt}</span>
          </div>
        </div>
        <div class="gold-ench-body">
          <img class="gold-ench-ic" src="${enc.ic}" alt="" />
          <div class="gold-ench-copy">
            <strong>${isEn ? enc.en : enc.n}</strong>
            ${whyTxt ? `<p>${whyTxt}</p>` : ''}
          </div>
        </div>
        <div class="gold-ench-foot">
          <div class="gold-ench-mats">${matsHtml}</div>
          ${tradeMsg ? `<button class="gold-copy-btn" data-gold-copy="${tradeMsg.replace(/"/g, '&quot;')}" type="button">${svgIc('copy', 12)} Copy /2 Trade</button>` : ''}
        </div>
      </div>
    `;
  }).join('');

  const treeObj = TREE_REGISTRY[cls]?.tree?.arboles || [];
  const keyTalentsHtml = (route.keyTalents || []).map(kt => {
    const t = treeObj[kt.tree]?.tal?.find(x => x[0] === kt.row && x[1] === kt.col);
    const ic = t ? `assets/talentos/${t[4].includes('.') ? t[4] : `${t[4]}.png`}` : 'assets/talentos/inv_misc_questionmark.jpg';
    const tName = t ? (isEn ? (TALENT_EN[`${cls}::${t[3]}`]?.name || TALENT_EN[t[3]]?.name || t[3]) : t[3]) : 'Talent';
    return `
      <div class="gold-kt-card">
        <img src="${ic}" alt="" />
        <div>
          <strong>${tName}</strong>
          <span>${isEn ? kt.whyEn : kt.whyEs}</span>
        </div>
      </div>
    `;
  }).join('');

  const consHtml = eco.consRows.map(c => `
    <div class="gold-cons-row">
      <div class="gold-cons-left">
        <img src="${c.ic}" alt="" />
        <div>
          <strong>${isEn ? c.nameEn : c.nameEs}</strong>
          <span>${isEn ? c.whyEn : c.whyEs}</span>
        </div>
      </div>
      <div class="gold-cons-price">
        ${formatCoinsHtml(c.totalCopper, lang)}
        <span class="gold-cons-qty">×${c.qty} ${isEn ? '/ hr' : '/ h'}${c.isLive ? '' : ' (est.)'}</span>
      </div>
    </div>
  `).join('');

  const mythsHtml = CLASSIC_MYTHS.map(m => {
    const p1 = lookupAhUnitCopper(m.priceId, m.fallbackCopper, prices).copper;
    const p2 = lookupAhUnitCopper(m.compareId, m.compareFallbackCopper, prices).copper;
    return `
      <div class="gold-mini-card">
        <img src="${m.icon}" alt="" loading="lazy" />
        <div>
          <strong>${isEn ? m.titleEn : m.titleEs}</strong>
          <p>${isEn ? m.textEn : m.textEs}</p>
          <div class="gold-mini-prices">
            <span>${isEn ? 'Now:' : 'Hoy:'} ${formatCoinsHtml(p1, lang)}</span>
            <span style="color:var(--muted)">vs</span>
            <span>${isEn ? m.compareLabelEn : m.compareLabelEs}: ${formatCoinsHtml(p2, lang)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const fillersHtml = LOCKOUT_FILLERS.map(f => {
    const p1 = lookupAhUnitCopper(f.priceId, f.fallbackCopper, prices).copper;
    return `
      <div class="gold-mini-card">
        <img src="${f.icon}" alt="" loading="lazy" />
        <div>
          <strong>${isEn ? f.titleEn : f.titleEs}</strong>
          <p>${isEn ? f.textEn : f.textEs}</p>
          <div class="gold-mini-prices">
            <span>${isEn ? 'Ref. item today:' : 'Precio ref. hoy:'} ${formatCoinsHtml(p1, lang)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const rankingHtml = rankingRows.map((row, idx) => `
    <tr class="is-click ${row.cls === cls ? 'is-active' : ''}" data-gold-cls="${row.cls}">
      <td><strong>#${idx + 1}</strong></td>
      <td><div class="gold-rank-cls"><img src="${CLASS_ICONS[row.cls]}" alt="" />${trClass(lang, row.cls)}</div></td>
      <td>${isEn ? row.route.titleEn : row.route.titleEs}</td>
      <td><span class="gold-effort-pill e${row.route.effort}">${effLabels[row.route.effort]}</span></td>
      <td><strong>${formatCoinsHtml(row.eco.netBaseCopper, lang)}</strong><span style="color:var(--muted);font-size:11px"> /h</span></td>
      <td style="color:var(--fg-soft)">${row.eco.mountHours.toFixed(1)} h</td>
    </tr>
  `).join('');

  const dngObj = DUNGEONS.find(d => d.id === route.dungeonId);

  el.goldFarmsBody.innerHTML = `
    <article class="sheet-card gold-shell" style="--cls-col:${clsCol}">
      <header class="gold-hero-top">
        <div class="gold-hero-copy">
          <div class="eyebrow" style="color:var(--gold-bright)">${isEn ? '1-Click Class Hub · Live Auction House · 5/hr Cap' : 'Hub Visual en 1 Clic · Precios AH en Vivo · Límite 5/h'}</div>
          <h2>${isEn ? 'Level 60 Gold Farming — Real Net Gold by Class' : 'Farmeo de Oro Nv. 60 — Oro Neto Real por Clase'}</h2>
          <p>${isEn
            ? 'Pick your class and get the locked recommended route, required effort level, exact gear/stats, 51-pt build, and live consumable bill subtracted from gross gold. Zero menus, zero wasted gold.'
            : 'Elige tu clase y obtienes al instante su ruta fija recomendada, el nivel de esfuerzo real, la ropa y estadísticas exactas, su build de 51 pts y la factura real de consumibles restada del oro bruto.'}</p>
        </div>
        <div class="gold-server-box">
          <span class="gold-server-lbl">${isEn ? 'Live Server Prices' : 'Servidor en Vivo'} · ${escAhAttr(ah?.label || 'US')}</span>
          <div class="gold-server-row">
            <button class="gold-sv-btn ${activeSv === 'us_pvp' ? 'active' : ''}" data-gsv="us_pvp" type="button">US PvP</button>
            <button class="gold-sv-btn ${activeSv === 'us_norm' ? 'active' : ''}" data-gsv="us_norm" type="button">US PvE</button>
            <button class="gold-sv-btn is-ally ${activeFac === 'A' ? 'active' : ''}" data-gfac="A" type="button">${isEn ? 'Alliance' : 'Alianza'}</button>
            <button class="gold-sv-btn is-horde ${activeFac === 'H' ? 'active' : ''}" data-gfac="H" type="button">${isEn ? 'Horde' : 'Horda'}</button>
          </div>
          <div class="gold-server-row">
            <button id="goldRefreshAhBtn" class="ah-refresh-btn ${liveAhBusy ? 'is-loading' : ''} ${liveAhStatusTone === 'ok' ? 'is-ok' : ''} ${liveAhStatusTone === 'err' ? 'is-err' : ''}" type="button" ${liveAhBusy ? 'disabled' : ''}>${liveAhStatusMsg || (isEn ? '↻ Refresh AH' : '↻ Actualizar AH')}</button>
            <span style="font-size:10.5px;color:var(--muted)">${ah?.updated ? ah.updated.slice(0, 10) : ''}</span>
          </div>
        </div>
      </header>

      <div class="gold-class-strip" role="tablist" aria-label="Clases">${classStripHtml}</div>
      ${routeTabsHtml}
      ${healerHtml}

      <div class="gold-main-cols">
        <!-- COLUMNA IZQUIERDA: ECONOMÍA, ESFUERZO Y FACTURA REAL -->
        <section class="gold-panel is-hero">
          <div class="gold-panel-head">
            <div>
              <span class="gold-panel-kicker">${isEn ? 'Route Economy (Max 5 Runs/h)' : 'Economía de la Ruta (Máx. 5 Vueltas/h)'}</span>
              <h3>${isEn ? route.titleEn : route.titleEs}</h3>
            </div>
            <span class="gold-effort-pill e${route.effort}">${isEn ? route.effortEn : route.effortEs}</span>
          </div>

          <div class="gold-net-scoreboard">
            <div>
              <div class="gold-net-big-lbl">${isEn ? 'Base Net Gold / Hour' : 'Oro Neto Base / Hora'}</div>
              <div class="gold-net-big-val">${formatCoinsHtml(eco.netBaseCopper, lang)}</div>
              <div class="gold-net-range">${isEn ? 'Polished ceiling:' : 'Techo pulido:'} <strong>${formatCoinsHtml(eco.netMaxCopper, lang)}/h</strong></div>
            </div>
            <div class="gold-math-mini">
              <div class="gold-math-row"><span>${isEn ? 'Gross base' : 'Bruto base'}</span><strong>${formatCoinsHtml(route.grossBaseCopper, lang)}</strong></div>
              <div class="gold-math-row minus"><span>${isEn ? 'Consumables' : 'Consumibles'}</span><strong>− ${formatCoinsHtml(eco.consCopper, lang)}</strong></div>
              <div class="gold-math-row minus"><span>${isEn ? 'Repairs (est.)' : 'Reparación (est.)'}</span><strong>− ${formatCoinsHtml(eco.repairCopper, lang)}</strong></div>
            </div>
          </div>

          <div class="gold-effort-box">
            <div class="gold-effort-top">
              <strong style="font-size:12.4px;color:var(--heading)">${isEn ? 'Required Skill & Effort' : 'Nivel de Esfuerzo y Manos'}</strong>
              <div class="gold-effort-bars">
                <span class="gold-effort-bar ${route.effort >= 1 ? `on e${route.effort}` : ''}"></span>
                <span class="gold-effort-bar ${route.effort >= 2 ? `on e${route.effort}` : ''}"></span>
                <span class="gold-effort-bar ${route.effort >= 3 ? `on e${route.effort}` : ''}"></span>
              </div>
            </div>
            <p class="gold-effort-text">${isEn ? route.effortReasonEn : route.effortReasonEs}</p>
          </div>

          <div class="gold-mount-row">
            <div class="gold-mount-left">
              <img src="assets/iconos/farmeo/mount_epic.jpg" alt="" />
              <span>${isEn ? 'Hours for Epic Mount (900g Honored)' : 'Horas para Montura Épica (900o Honorable)'}</span>
            </div>
            <strong style="font-size:16px;color:var(--gold-bright)">~${eco.mountHours.toFixed(1)} h</strong>
          </div>

          <div class="gold-rng-note">
            <strong>${isEn ? 'Income source:' : 'De dónde sale:'}</strong> ${isEn ? route.incomeNoteEn : route.incomeNoteEs}<br />
            <strong>${isEn ? 'Bonus RNG (excluded):' : 'Bono RNG (no sumado):'}</strong> ${isEn ? route.bonusRngEn : route.bonusRngEs}
          </div>

          ${dngObj ? `<div class="gold-inline-acts"><button class="btn-glass" id="goldOpenDungeonBtn" type="button">${svgIc('map', 14)}${isEn ? 'Dungeon Prequests & Map' : 'Ver Prequests y Mapa'}</button></div>` : ''}

          <div class="gold-subsec-div"></div>

          <div class="gold-subsec-head">
            <span>${svgIc('flask', 14)}${isEn ? 'Live Consumables Bill' : 'Factura de Consumibles en Vivo'}</span>
            <strong>${formatCoinsHtml(eco.consCopper, lang)} <small>/ ${isEn ? 'hr' : 'h'}</small></strong>
          </div>
          <div class="gold-cons-list">${consHtml}</div>
          ${eco.trapInfo ? `
            <div class="gold-trap-box">
              <strong>✕ ${isEn ? eco.trapInfo.nameEn : eco.trapInfo.nameEs} (−${formatCoinsHtml(eco.trapInfo.totalCopper, lang)}/${isEn ? 'h' : 'h'})</strong>
              ${isEn ? eco.trapInfo.noteEn : eco.trapInfo.noteEs}
            </div>
          ` : ''}
          <div class="gold-panel-actions">
            <button class="btn-glass" id="goldOpenConsumesBtn" type="button">${svgIc('flask', 14)}${isEn ? 'Full Consumables Calc' : 'Abrir Calculadora de Consumibles'}</button>
          </div>
        </section>

        <!-- COLUMNA DERECHA: EQUIPAMIENTO EN ORDEN LÓGICO (1° ROPA/ARMA → 2° ENCANT. → 3° STATS) -->
        <section class="gold-panel gold-loadout-col">
          <div class="gold-panel-head">
            <div>
              <span class="gold-panel-kicker">${isEn ? 'Character Loadout' : 'Equipamiento del Personaje'}</span>
              <h3>${isEn ? 'What to Wear Inside This Dungeon' : 'Qué Llevar Puesto a Esta Mazmorra'}</h3>
            </div>
          </div>
          <p class="gold-effort-text" style="margin-top:-4px">${isEn ? route.whyThisRouteEn : route.whyThisRouteEs}</p>

          <div class="gold-subsec-head">
            <span><span class="gold-step-num">01</span>${isEn ? 'Required Gear, Weapon & Key' : 'Ropa, Arma y Llave Requerida'}</span>
          </div>
          <div class="gold-gear-list">${gearHtml}</div>

          <div class="gold-subsec-div"></div>

          <div class="gold-subsec-head">
            <span><span class="gold-step-num">02</span>${isEn ? 'Key Enchants (Weapon & Gear)' : 'Encantamientos Clave (Arma y Equipo)'}</span>
            <button class="gold-subsec-link" id="goldOpenEnchantsBtn" type="button">${isEn ? 'All Enchants →' : 'Ir a Encantamientos →'}</button>
          </div>
          <div class="gold-ench-list">${enchantsHtml}</div>

          <div class="gold-subsec-div"></div>

          <div class="gold-subsec-head">
            <span><span class="gold-step-num">03</span>${isEn ? 'Stat Priority' : 'Prioridad de Estadísticas'}</span>
          </div>
          <div class="gold-stats-grid">${statsHtml}</div>
        </section>
      </div>

      <!-- FRANJA HORIZONTAL ANCHA: BUILD FIJA 51/51 -->
      <section class="gold-panel gold-build-wide">
        <div class="gold-build-wide-top">
          <div>
            <span class="gold-panel-kicker">${svgIc('lock', 12)}${isEn ? 'Locked Farming Build (51/51)' : 'Build Fija para Esta Ruta (51/51)'}</span>
            <h3 style="margin:3px 0 3px;font-size:18px;font-weight:800;color:var(--heading)">${trClass(lang, cls)} · ${isEn ? route.buildLabelEn : route.buildLabelEs}</h3>
            <p class="gold-effort-text" style="margin:0">${isEn ? route.buildNoteEn : route.buildNoteEs}</p>
          </div>
          <button class="cta" id="goldOpenTalentModalBtn" type="button">⊞ ${isEn ? 'Open 51-pt Tree (N Window)' : 'Ver Árbol Completo 51/51 (Ventana N)'}</button>
        </div>
        <div class="gold-kt-grid-4">${keyTalentsHtml}</div>
      </section>

      <!-- TABLA COMPARATIVA RAPIDA (ORDENADA POR ORO NETO) -->
      <section class="gold-panel">
        <div class="gold-panel-head">
          <div>
            <span class="gold-panel-kicker">${isEn ? 'Quick Class Leaderboard' : 'Tabla Rápida · Ordenada por Oro Neto'}</span>
            <h3>${isEn ? 'Best Route per Class Right Now' : 'Mejor Ruta de Cada Clase Hoy'} (${escAhAttr(ah?.label || 'US')})</h3>
          </div>
        </div>
        <div class="table-scroll">
          <table class="gold-rank-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${isEn ? 'Class' : 'Clase'}</th>
                <th>${isEn ? 'Top Route' : 'Ruta Principal'}</th>
                <th>${isEn ? 'Effort' : 'Esfuerzo'}</th>
                <th>${isEn ? 'Net / hr' : 'Neto / h'}</th>
                <th>${isEn ? 'Epic Mount' : 'Montura 900o'}</th>
              </tr>
            </thead>
            <tbody>${rankingHtml}</tbody>
          </table>
        </div>
      </section>

      <!-- MITOS MUERTOS + QUE HACER EN EL BLOQUEO DE 5/H -->
      <div class="gold-bottom-grid">
        <section class="gold-panel">
          <div class="gold-panel-head">
            <div>
              <span class="gold-panel-kicker">${isEn ? 'Dead Classic Myths' : 'Mitos de Classic Muertos Hoy'}</span>
              <h3>${isEn ? 'Where Players Waste Time & Gold' : '3 Trampas Donde Hoy Pierdes Oro'}</h3>
            </div>
          </div>
          <div class="gold-mini-cards">${mythsHtml}</div>
        </section>
        <section class="gold-panel">
          <div class="gold-panel-head">
            <div>
              <span class="gold-panel-kicker">${isEn ? '5/hr Lockout & Fresh 60s' : 'Bloqueo 5/h y Sin Equipo'}</span>
              <h3>${isEn ? 'What to Do While Locked Out' : 'Qué Hacer en los 15 Minutos Bloqueado'}</h3>
            </div>
          </div>
          <div class="gold-mini-cards">${fillersHtml}</div>
        </section>
      </div>
    </article>
  `;

  el.goldFarmsBody.querySelectorAll('[data-gold-cls]').forEach(btn => {
    btn.addEventListener('click', () => openGoldFarmsView({ clase: btn.dataset.goldCls }));
  });
  el.goldFarmsBody.querySelectorAll('[data-gold-rt]').forEach(btn => {
    btn.addEventListener('click', () => openGoldFarmsView({ clase: cls, routeId: btn.dataset.goldRt }));
  });
  el.goldFarmsBody.querySelectorAll('[data-gsv]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.consumes.ahMarket = btn.dataset.gsv;
      renderGoldFarmsView();
    });
  });
  el.goldFarmsBody.querySelectorAll('[data-gfac]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.consumes.ahFaction = btn.dataset.gfac;
      renderGoldFarmsView();
    });
  });
  el.goldFarmsBody.querySelector('#goldRefreshAhBtn')?.addEventListener('click', () => {
    refreshActiveAhPricesLive();
  });
  el.goldFarmsBody.querySelector('#goldOpenTalentModalBtn')?.addEventListener('click', () => {
    openGoldTalentModal(cls, route);
  });
  el.goldFarmsBody.querySelector('#goldOpenDungeonBtn')?.addEventListener('click', () => {
    if (dngObj) openDungeonModal(dngObj);
  });
  el.goldFarmsBody.querySelector('#goldOpenEnchantsBtn')?.addEventListener('click', () => {
    openConsumesView({ mode: 'enchants', clase: cls, level: 60 });
  });
  el.goldFarmsBody.querySelector('#goldOpenConsumesBtn')?.addEventListener('click', () => {
    openConsumesView({ mode: 'consumables', clase: cls, level: 60 });
  });
  el.goldFarmsBody.querySelectorAll('[data-gold-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.goldCopy);
      const origHtml = btn.innerHTML;
      btn.textContent = isEn ? '✓ Copied!' : '✓ ¡Copiado!';
      setTimeout(() => { btn.innerHTML = origHtml; }, 1600);
    });
  });
}

function openConsumesView(opts = {}, fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  if (!state.consumes.customAh) loadSavedCustomAh();
  if (opts.mode === 'enchants' || opts.mode === 'consumables') {
    state.consumes.mode = opts.mode;
  }
  if (opts.raza === 'all' || (opts.raza && FOREVER_RACES[opts.raza])) {
    state.consumes.raza = opts.raza;
    if (opts.raza === 'all') {
      state.consumes.skyborneMode = 'none';
    } else {
      const rm = FOREVER_RACES[opts.raza];
      state.consumes.ahFaction = rm.ahFac;
      state.consumes.skyborneMode = rm.sky || 'none';
    }
  } else if (opts.skyborneMode === 'A' || opts.skyborneMode === 'H' || opts.skyborneMode === 'none') {
    state.consumes.skyborneMode = opts.skyborneMode;
    if (opts.skyborneMode === 'A') {
      state.consumes.ahFaction = 'A';
      state.consumes.raza = 'Cielonato Orden Eminente';
    } else if (opts.skyborneMode === 'H') {
      state.consumes.ahFaction = 'H';
      state.consumes.raza = 'Cielonato Formavientos';
    } else {
      state.consumes.raza = 'all';
    }
  }
  if (opts.clase && CONSUMABLE_SPECS[opts.clase]) {
    state.consumes.clase = opts.clase;
    state.consumes.spec = opts.spec && CONSUMABLE_SPECS[opts.clase][opts.spec]
      ? opts.spec
      : Object.keys(CONSUMABLE_SPECS[opts.clase])[0];
    state.consumes.weaponType = null;
    state.consumes.enchantWeaponMode = opts.weaponMode || null;
    state.consumes.ownedClassBuffs = [...(DEFAULT_SELF_BUFFS[opts.clase] || [])];
  } else if (opts.weaponMode) {
    state.consumes.enchantWeaponMode = opts.weaponMode;
  }
  const activeRaceMeta = FOREVER_RACES[state.consumes.raza] || null;
  if (activeRaceMeta && !activeRaceMeta.classes.includes(state.consumes.clase)) {
    const firstCls = activeRaceMeta.classes[0];
    state.consumes.clase = firstCls;
    state.consumes.spec = Object.keys(CONSUMABLE_SPECS[firstCls])[0];
    state.consumes.enchantWeaponMode = null;
    state.consumes.ownedClassBuffs = [...(DEFAULT_SELF_BUFFS[firstCls] || [])];
  }
  if (opts.level && Number.isFinite(opts.level)) {
    state.consumes.level = Math.max(1, Math.min(60, Math.round(opts.level)));
  }
  document.body.dataset.themeClass = state.consumes.clase;
  syncNavActive('consumes');
  stopDetailVideo();
  const tabParam = state.consumes.mode === 'enchants' ? 'tab=encantamientos&' : '';
  const rParam = (state.consumes.raza && state.consumes.raza !== 'all')
    ? `&r=${encodeURIComponent(state.consumes.raza)}`
    : '';
  const wmParam = (state.consumes.mode === 'enchants' && state.consumes.enchantWeaponMode)
    ? `&wm=${encodeURIComponent(state.consumes.enchantWeaponMode)}`
    : '';
  const hash = `#consumibles?${tabParam}c=${encodeURIComponent(state.consumes.clase)}&s=${encodeURIComponent(state.consumes.spec)}&l=${state.consumes.level}${rParam}${wmParam}`;
  if (!fromPop && location.hash !== hash) {
    history.pushState(null, '', hash);
  }
  el.catalogView.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.consumesView?.classList.remove('hidden');
  renderConsumesView();
  trackEvent(`seccion/consumibles/${state.consumes.mode || 'consumables'}`, `Consumibles ${state.consumes.clase}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderEnchantsPanelHtml(ah, isEn, ePlan) {
  const isRangedHunter = ePlan.clase === 'Cazador' && ePlan.weaponMode === 'ranged';
  const tierLabels = isEn
    ? {
      eco: isRangedHunter ? 'Budget Scope' : 'Budget',
      best: isRangedHunter ? '★ Best Scope' : '★ Best Pick',
      max: isRangedHunter ? 'Max Scope' : 'Max Output',
      advice: '✓ Gold Tip'
    }
    : {
      eco: isRangedHunter ? 'Mira económica' : 'Económico',
      best: isRangedHunter ? '★ Mira recomendada' : '★ Mejor opción',
      max: isRangedHunter ? 'Mira máxima' : 'Máximo poder',
      advice: '✓ Ahorro'
    };
  const matLink = m => `<a href="https://${isEn ? 'www' : 'es'}.wowhead.com/forever/item=${m.id}" target="_blank" rel="noopener">${m.qty}× ${isEn ? m.en : m.n}</a>`;
  const wpLink = w => `<a href="https://${isEn ? 'www' : 'es'}.wowhead.com/forever/item=${w.id}" target="_blank" rel="noopener">${isEn ? w.en : w.n}</a>`;

  const renderEncCard = (enc, roleKey, isBonus = false) => {
    if (enc.isAdviceOnly) {
      return `
      <article class="ench-card is-advice">
        <div class="ench-card-top">
          <div class="ench-card-badges">
            <span class="ench-tier-label advice">${tierLabels.advice}</span>
          </div>
          <div class="ench-card-head">
            <img src="${enc.ic}" alt="" />
            <div>
              <strong>${isEn ? enc.en : enc.n}</strong>
              <span class="ench-en-sub">${isEn ? enc.n : enc.en}</span>
            </div>
          </div>
          <p class="ench-effect">${isEn ? enc.effectEn : enc.effectEs}</p>
        </div>
        <div class="ench-advice-box">
          <strong>${isEn ? '✓ 0g spent on Auction House' : '✓ 0o de gasto en Subasta'}</strong>
          ${isEn ? 'Save your gold here instead of buying a weak or incompatible enchant.' : 'Guarda ese oro en lugar de comprar un encantamiento flojo o incompatible.'}
        </div>
      </article>
      `;
    }
    const shownMsg = buildTradeMessage(enc, 'en');
    const isSelf = enc.tipRange?.[1] === 0;
    const costHtml = enc.totalCopper > 0
      ? formatCoinsHtml(enc.totalCopper, state.lang)
      : `<span class="coin-val">—</span>`;
    const copyText = isEn
      ? (isSelf ? 'Copy /2 WTB' : 'Copy /2 Trade')
      : (isSelf ? 'Copiar /2 WTB (EN)' : 'Copiar /2 Trade (EN)');
    const copyHtml = `${svgIc('copy', 12)} ${copyText}`;
    return `
      <article class="ench-card ${roleKey === 'best' ? 'is-best' : ''}">
        <div class="ench-card-top">
          <div class="ench-card-badges">
            <span class="ench-tier-label ${roleKey}">${isBonus ? (isEn ? (roleKey === 'best' ? '★ Best Extra' : 'Recommended Extra') : (roleKey === 'best' ? '★ Extra clave' : 'Extra recomendado')) : (tierLabels[roleKey] || roleKey)}</span>
            ${enc.isForeverNew ? `<span class="badge-new">✦ ${isEn ? 'New Forever' : 'Nuevo Forever'}</span>` : ''}
          </div>
          <div class="ench-card-head">
            <img src="${enc.ic}" alt="" />
            <div>
              <strong>${isEn ? enc.en : enc.n}</strong>
              <span class="ench-en-sub">${isEn ? enc.n : enc.en}</span>
            </div>
          </div>
          <p class="ench-effect">${isEn ? enc.effectEn : enc.effectEs}</p>
          <div class="ench-meta-line">
            ${isEn ? 'Skill' : 'Habilidad'} ${enc.skill} · ${isEn ? enc.sourceEn : enc.sourceEs}${enc.minItemLvl ? ` · <b>${isEn ? `Weapon Lvl ${enc.minItemLvl}+` : `Arma Nv. ${enc.minItemLvl}+`}</b>` : ` · ${isEn ? 'No weapon lvl req' : 'Sin nv. mín. de arma'}`}
          </div>
          <div class="ench-mats-box">
            <div class="ench-mats-title">${isEn ? 'Materials to buy on AH' : 'Materiales para comprar en Subasta'}</div>
            ${enc.mats.map(m => `
              <div class="ench-mat-row">
                <div class="ench-mat-left">
                  <img src="${m.ic}" alt="" loading="lazy" />
                  ${matLink(m)}
                </div>
                <span class="ench-mat-price">${m.subtotal > 0 ? formatCoinsHtml(m.subtotal, state.lang) : '—'}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div style="display:grid;gap:8px">
          <div class="ench-cost-strip">
            <div>
              <span>${isEn ? 'Est. AH Cost' : 'Costo est. Subasta'}</span>
              ${costHtml}
            </div>
            <div>
              <span>${isEn ? 'Suggested Tip' : 'Propina sugerida'}</span>
              <span class="ench-tip-val">${isEn ? enc.tipEn : enc.tipEs}</span>
            </div>
          </div>
          ${enc.usedFallback ? `<div class="ench-ah-fallback-note">${isEn ? '* Some Forever mats use Daft local Auctionator snapshot.' : '* Algunos materiales Forever usan el escaneo local de Auctionator.'}</div>` : ''}
          <div class="ench-copy-row">
            <button class="ench-copy-btn" data-ench-copy="${encodeURIComponent(shownMsg)}" title="${shownMsg.replace(/"/g, '&quot;')}" type="button">${copyHtml}</button>
          </div>
        </div>
      </article>
    `;
  };

  const renderWeaponCard = (w, isExact = false) => {
    const shortEnch = (isEn ? w.enchNameEn : w.enchNameEs).split('(')[0].trim();
    const weaponPriceHtml = w.boe
      ? (w.weaponCopper > 0
        ? `${formatCoinsHtml(w.weaponCopper, state.lang)}<span class="wp-acq-sub">${w.ahNoteEs ? (isEn ? w.ahNoteEn : w.ahNoteEs) : `${w.stock} ${isEn ? 'on AH' : 'en AH'}`}</span>`
        : `<span class="wp-acq-pill muted">${isEn ? 'No AH stock' : 'Sin stock AH'}</span>`)
      : (w.vendorCopper > 0
        ? `~${formatCoinsHtml(w.vendorCopper, state.lang)}<span class="wp-acq-sub">${isEn ? 'AV Vendor' : 'Vendedor AV'}</span>`
        : `<span class="wp-acq-pill free">✓ 0o · ${isEn ? w.acqEn : w.acqEs}</span>`);
    const comboHtml = w.enchCopper > 0
      ? ((w.boe && w.weaponCopper <= 0)
        ? `+<span class="wp-ench-only">${formatCoinsHtml(w.enchCopper, state.lang)}</span><span class="wp-acq-sub">${isEn ? 'enchant only' : 'solo encant.'}</span>`
        : `${formatCoinsHtml(w.comboCopper, state.lang)}${shortEnch ? `<span class="wp-acq-sub" title="${shortEnch}">${shortEnch.slice(0, 24)}${shortEnch.length > 24 ? '…' : ''}</span>` : ''}`)
      : `<span class="wp-acq-pill muted">—</span>`;
    const rarityPill = w.epic
      ? `<span class="wp-rarity-pill epic">${isEn ? 'Epic' : 'Épica'}</span>`
      : `<span class="wp-rarity-pill rare">${isEn ? 'Blue' : 'Azul'}</span>`;
    const rolePill = w.recLabelEs
      ? `<span class="wp-rec-role ${w.recRole || 'dungeon'}">${isEn ? w.recLabelEn : w.recLabelEs}</span>`
      : '';
    const adviceTxt = isEn ? w.enchantAdviceEn : w.enchantAdviceEs;
    return `
      <div class="ench-wp-card ${w.epic ? 'is-epic' : ''} ${w.boe ? 'is-boe' : ''} ${isExact ? 'is-exact' : ''} ${w.isUpcoming ? 'is-upcoming' : ''}">
        ${rolePill ? `<div class="wp-rec-top-bar">${rolePill}${rarityPill}</div>` : ''}
        <div class="ench-wp-main-row">
          <img src="${w.ic}" alt="" loading="lazy" />
          <div class="ench-wp-copy">
            <strong>${wpLink(w)}</strong>
            <div class="ench-wp-meta">
              <span>${isEn ? `Lvl ${w.lvl}` : `Nv. ${w.lvl}`}</span>
              <span>·</span>
              <span>${w.fac === 'Ambas' ? (isEn ? 'Both' : 'Ambas') : trFaction(state.lang, w.fac)}</span>
              ${!rolePill ? rarityPill : ''}
              ${w.boe && w.recRole !== 'ah' ? `<span class="wp-boe-tag">${isEn ? 'AH / BoE' : 'Subasta'}</span>` : ''}
            </div>
            <div class="ench-wp-how">${isEn ? w.howEn : w.howEs}</div>
          </div>
        </div>
        <div class="ench-wp-price-strip">
          <div class="wp-price-col">
            <span class="wp-price-lbl">${w.boe ? (isEn ? 'AH Price' : 'Arma Subasta') : (isEn ? 'Obtained' : 'Obtención')}</span>
            <div class="wp-price-val">${weaponPriceHtml}</div>
          </div>
          <div class="wp-price-col combo">
            <span class="wp-price-lbl">${isEn ? 'With ★ Enchant' : 'Con ★ Encant.'}</span>
            <div class="wp-price-val">${comboHtml}</div>
          </div>
        </div>
        ${adviceTxt ? `<div class="ench-wp-upgrade-note ${w.worthTone || 'yes'}">${adviceTxt}</div>` : ''}
      </div>
    `;
  };

  const ex = ePlan.exactLevelRec;
  const raceLabel = ePlan.raceMeta ? (isEn ? ePlan.raceMeta.en : ePlan.raceMeta.n) : '';
  const exactHeading = isEn ? `★ Best Pre-BiS Weapons · Level ${ex.level}` : `★ Mejores armas Pre-BiS · Nivel ${ex.level}`;
  const exactSub = isEn
    ? `Curated Pre-BiS Blue/Epic picks (0 greens, no raid drops): Dungeon/Quest option + Auction House option with live price & enchant verdict.`
    : `Selección Pre-BiS Azul/Morada (0 verdes, sin banda): dónde sacarla en Mazmorra/Misión y su alternativa en Subasta con precio real y consejo de encantamiento.`;
  const activeBrackets = ePlan.brackets.filter(b => b.isCurrent);
  const shownBrackets = activeBrackets.length ? activeBrackets : ePlan.brackets.slice(0, 1);

  const verdictSvgMap = {
    skip: 'shieldOff',
    optional: 'chevronsUp',
    sweet: 'star',
    high: 'trendingUp',
    endgame: 'crown'
  };
  const vIcon = svgIc(verdictSvgMap[ePlan.verdict.ic] || verdictSvgMap[ePlan.verdict.tone] || 'star', 19);

  return `
    <div class="ench-verdict-banner ${ePlan.verdict.tone}">
      <span class="ench-verdict-badge ${ePlan.verdict.tone}" aria-hidden="true">${vIcon}</span>
      <div class="ench-verdict-copy">
        <strong>${isEn ? ePlan.verdict.titleEn : ePlan.verdict.titleEs}</strong>
        <p>${isEn ? ePlan.verdict.descEn : ePlan.verdict.descEs}</p>
      </div>
    </div>

    <div class="ench-rules-stack">
      <div class="cons-note" style="margin-bottom:0">
        <span class="ench-stack-pill">${isRangedHunter
          ? (isEn ? '✓ RANGED WEAPONS ONLY · ENGINEERING SCOPES (SELF-APPLIED)' : '✓ SOLO ARMA A DISTANCIA · MIRAS DE INGENIERÍA (TE LA PONES TÚ)')
          : (isEn ? '✓ 100% STACKS WITH POISONS, STONES, OILS & IMBUES' : '✓ CONVIVE 100 % CON VENENOS, PIEDRAS, ACEITES E IMBUIR')}</span>
        <div><strong>${raceLabel ? `${raceLabel} · ` : ''}${trClass(state.lang, ePlan.clase)} (${trSpec(state.lang, ePlan.specName)} · ${isEn ? ePlan.activeModeMeta.labelEn : ePlan.activeModeMeta.labelEs}):</strong> ${isEn ? ePlan.rule.en : ePlan.rule.es}</div>
      </div>
      ${(!ex.showTopPreBis && ePlan.raceMeta) ? `<div class="ench-race-bonus">${svgIc('dna', 13)}${isEn ? ePlan.raceMeta.bonusEn : ePlan.raceMeta.bonusEs}</div>` : ''}
    </div>

    ${ex.showTopPreBis ? `<section class="ench-exact-level-box">
      <div class="ench-exact-head">
        <div>
          <h3>${exactHeading}</h3>
          <p>${exactSub}</p>
        </div>
        <div class="ench-exact-chips">
          ${raceLabel ? `<span class="fac-pill ${ePlan.raceMeta.faction}">${raceLabel}</span>` : ''}
          <span class="best-pick-pill">${trClass(state.lang, ePlan.clase)} · ${trSpec(state.lang, ePlan.specName)}</span>
        </div>
      </div>
      ${ePlan.raceMeta ? `<div class="ench-race-bonus">${svgIc('dna', 13)}${isEn ? ePlan.raceMeta.bonusEn : ePlan.raceMeta.bonusEs}</div>` : ''}
      <div class="ench-exact-grid count-${ex.weapons.length}">
        ${ex.weapons.map(w => renderWeaponCard(w, true)).join('')}
      </div>
    </section>` : ''}

    <section class="ench-howto-box">
      <div class="ench-howto-head">
        <h3>${isEn ? 'How to get Enchanted via /2 Trade (without Enchanting)' : 'Cómo pedirlo por /2 Comercio (sin tener Encantamiento)'}</h3>
        <span>${isEn ? 'Safe 4-step workflow in any capital city' : 'Proceso seguro en 4 pasos en cualquier capital'}</span>
      </div>
      <div class="ench-howto-grid">
        <div class="ench-step-card">
          <span class="ench-step-badge">${isEn ? 'Step 1' : 'Paso 1'}</span>
          <strong>${isEn ? 'Buy the exact mats on AH' : 'Compra los materiales en Subasta'}</strong>
          <p>${isEn ? 'Grab the exact dusts, shards and essences listed on your chosen card below.' : 'Compra los polvos, fragmentos y esencias exactas que te marco en cada tarjeta.'}</p>
        </div>
        <div class="ench-step-card">
          <span class="ench-step-badge">${isEn ? 'Step 2' : 'Paso 2'}</span>
          <strong>${isEn ? 'Copy & paste in /2 Trade' : 'Pega el mensaje en /2 Trade (en inglés)'}</strong>
          <p>${isEn ? 'Hit the Copy button below in a capital city. Enchanters whisper you within seconds.' : 'Pulsa Copiar abajo en una capital: se copia directo en inglés para /2 Trade.'}</p>
        </div>
        <div class="ench-step-card is-safe-slot">
          <span class="ench-step-badge">${isEn ? 'Step 3 · SAFE' : 'Paso 3 · SEGURO'}</span>
          <strong>${isEn ? 'Use "Will Not Be Traded"' : 'Usa «No se comerciará»'}</strong>
          <p>${isEn ? 'Put mats + tip in the top slots, and your weapon in the bottom slot so soulbound items work safely.' : 'Pon materiales + propina arriba y tu arma en la casilla de abajo para no entregarla jamás.'}</p>
        </div>
        <div class="ench-step-card">
          <span class="ench-step-badge">${isEn ? 'Step 4' : 'Paso 4'}</span>
          <strong>${isEn ? 'Check green text & tip' : 'Revisa el texto verde y propina'}</strong>
          <p>${isEn ? 'Verify the green enchant name before hitting Trade: 30s–1g basic/mid, 2g–5g rare Lvl 60 drops.' : 'Comprueba el nombre verde antes de aceptar: 30p–1o básica/subida, 2o–5o receta rara Nv. 60.'}</p>
        </div>
      </div>
      <div class="ench-trade-diagram">
        <div class="etd-slot">
          <strong>${isEn ? 'Top 6 Trade Slots' : '6 casillas superiores'}</strong>
          ${isEn ? 'Enchanting materials + Tip (silver/gold)' : 'Materiales del encantamiento + Propina (plata/oro)'}
        </div>
        <div class="etd-arrow" aria-hidden="true">+</div>
        <div class="etd-slot safe">
          <strong>${svgIc('shield', 13)} ${isEn ? 'Bottom Slot: "Will Not Be Traded"' : 'Casilla inferior: «No se comerciará»'}</strong>
          ${isEn ? 'Your Weapon / Boots / Necklace stays on you!' : '¡Tu arma, botas o collar jamás sale de tu mochila!'}
        </div>
      </div>
    </section>

    <div class="ench-brackets-wrap">
      ${shownBrackets.map(b => `
        <section class="ench-bracket-card ${b.isCurrent ? 'is-current-bracket' : ''}">
          <div class="ench-bracket-head">
            <div class="ench-bracket-title-wrap">
              <div class="ench-bracket-kicker">
                <span class="ench-bracket-lvl">${isEn ? b.rangeLabelEn : b.rangeLabelEs}</span>
                ${b.isCurrent ? `<span class="best-pick-pill">★ ${isEn ? 'Your current level' : 'Tu nivel actual'}</span>` : ''}
                ${b.isSweetSpot ? `<span class="badge-new">${isEn ? 'Best Gold Value' : 'Mejor retorno de oro'}</span>` : ''}
              </div>
              <h3>${isEn ? b.titleEn : b.titleEs}</h3>
              <p>${isEn ? b.whyEn : b.whyEs}</p>
            </div>
          </div>

          <div class="ench-wp-section-head">
            <span>${svgIc('swords', 13)} ${ePlan.level < 18
              ? (isEn ? `First recommended Blue weapons (${b.rangeLabelEn}) · AH Price + ★ Best Enchant` : `Primeras armas azules recomendadas (${b.rangeLabelEs}) · Precio Subasta + ★ Mejor encantamiento`)
              : (isEn ? `Best weapons for your level (Lvl ${ePlan.level} · ${b.rangeLabelEn}) · AH Price + ★ Best Enchant` : `Mejores armas para tu nivel (Nv. ${ePlan.level} · ${b.rangeLabelEs}) · Precio Subasta + ★ Mejor encantamiento`)}</span>
          </div>
          <div class="ench-weapons-strip count-${b.weapons.length}">
            ${b.weapons.map(w => renderWeaponCard(w, false)).join('')}
          </div>

          <div class="ench-tiers-grid count-${b.cards.length}">
            ${b.cards.map(c => renderEncCard(c.data, c.role)).join('')}
          </div>
        </section>
      `).join('')}
    </div>

    <section class="cons-subsec">
      <h3>${isEn ? 'Bonus Slots: Boots +8% Speed & New Forever Enchants' : 'Extras clave: Botas +8 % Velocidad y Nuevos Encantamientos Forever'}</h3>
      <p class="sub">${isEn ? 'Minor Speed on boots saves hours from Lvl 18 to 60. Forever also introduced Necklace and Off-Hand enchants for the first time.' : 'Velocidad menor en botas te ahorra horas del 18 al 60. Forever además añade encantamientos de Collar y Mano izquierda por primera vez.'}</p>
      <div class="ench-bonus-grid">
        ${ePlan.bonusCards.map((enc, idx) => renderEncCard(enc, idx === 0 ? 'best' : 'max', true)).join('')}
      </div>
    </section>
  `;
}

function renderConsumesView() {
  if (!el.consumesBody) return;
  const isEn = state.lang === 'en';
  const cs = state.consumes;
  const isEnch = cs.mode === 'enchants';
  if (el.consModeSwitch) {
    el.consModeSwitch.querySelectorAll('[data-cmode]').forEach(btn => {
      const on = btn.dataset.cmode === cs.mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  const ah = getActiveAhSnapshot();
  const plan = buildConsumablePlan({
    level: cs.level,
    clase: cs.clase,
    spec: cs.spec,
    weaponType: cs.weaponType,
    campSlots: cs.campSlots,
    ownedClassBuffs: cs.ownedClassBuffs,
    prices: ah?.prices || null,
    inHyjal: cs.inHyjal
  });
  const fallbackSnap = cs.ahFaction === 'A'
    ? (AH_MARKETS.daft_pvp_a || AH_MARKETS.daft_pve_h)
    : (AH_MARKETS.daft_pve_h || AH_MARKETS.daft_pvp_a);
  const ePlan = isEnch ? buildEnchantPlan({
    level: cs.level,
    raza: cs.raza,
    faction: cs.ahFaction,
    clase: cs.clase,
    spec: cs.spec,
    weaponMode: cs.enchantWeaponMode,
    prices: ah?.prices || null,
    fallbackPrices: fallbackSnap?.prices || null
  }) : null;
  if (ePlan) cs.enchantWeaponMode = ePlan.weaponMode;
  const classEntry = CONSUMABLE_SPECS[cs.clase] || CONSUMABLE_SPECS.Pícaro;
  const specs = Object.keys(classEntry);
  const tabParam = isEnch ? 'tab=encantamientos&' : '';
  const rParam = (cs.raza && cs.raza !== 'all') ? `&r=${encodeURIComponent(cs.raza)}` : '';
  const wmParam = (isEnch && ePlan?.weaponMode) ? `&wm=${encodeURIComponent(ePlan.weaponMode)}` : '';
  const hash = `#consumibles?${tabParam}c=${encodeURIComponent(cs.clase)}&s=${encodeURIComponent(plan.specName)}&l=${plan.level}${rParam}${wmParam}`;
  if (location.hash.startsWith('#consumibles') || location.hash.startsWith('#encantamientos')) {
    history.replaceState(null, '', hash);
  }
  const bracketKey = plan.level < 20 ? 'consBracketEarly' : plan.level < 40 ? 'consBracketMid' : plan.level < 50 ? 'consBracketHigh' : 'consBracketRaid';
  const activeEnchBracket = (isEnch && ePlan)
    ? (ePlan.brackets.find(b => b.isCurrent) || ePlan.brackets[0] || null)
    : null;
  const enchQuickRanges = [
    { id: '18-29', lv: 20, es: 'Nv. 18–29', en: 'Lvl 18–29' },
    { id: '30-44', lv: 35, es: 'Nv. 30–44', en: 'Lvl 30–44' },
    { id: '45-54', lv: 48, es: 'Nv. 45–54', en: 'Lvl 45–54' },
    { id: '55-60', lv: 60, es: 'Nv. 55–60', en: 'Lvl 55–60' }
  ];
  const slotLabels = isEn
    ? { food: 'Food', weapon: 'Weapon', elixir: 'Elixir', scroll: 'Scroll', flask: 'Flask', burst: '30s Burst', extra: 'Extra' }
    : { food: 'Comida', weapon: 'Arma', elixir: 'Elixir', scroll: 'Pergamino', flask: 'Frasco', burst: 'Ráfaga 30 s', extra: 'Extra' };

  const itemLink = it => `<a href="https://${isEn ? 'www' : 'es'}.wowhead.com/forever/item=${it.id}" target="_blank" rel="noopener">${isEn ? it.en : it.n}</a>`;
  const renderLineRow = (c, showBetter = false) => {
    const it = c.it;
    const betterCand = showBetter && plan.better ? plan.better.get(it.id) : null;
    const usesTxt = it.uses > 1 ? ` · ${it.uses} ${isEn ? 'uses' : 'usos'}` : '';
    const priceHtml = ah && c.price > 0
      ? `<div class="cons-item-price">${formatCoinsHtml(c.price, state.lang)} <span>·</span> ${formatCoinsHtml(c.cph, state.lang)}/${isEn ? 'h' : 'h'}</div>`
      : '';
    const betterHtml = betterCand
      ? `<div class="cons-item-better">${tr(state.lang, 'consMissingStock')} ${itemLink(betterCand.it)} (${formatItemEffect(betterCand.it, state.lang)})</div>`
      : '';
    return `
      <div class="cons-item-row">
        <img src="${it.ic}" alt="" loading="lazy" />
        <div class="cons-item-copy">
          <div class="cons-item-top">
            <strong>${itemLink(it)} <span class="cons-item-en">(${isEn ? it.n : it.en})</span></strong>
            <span class="cons-dur-pill">${slotLabels[it.slot] || it.slot} · ${formatDuration(it.dur, state.lang)}${usesTxt}</span>
          </div>
          <div class="cons-item-eff">${formatItemEffect(it, state.lang)}</div>
          ${priceHtml}
          ${betterHtml}
        </div>
      </div>
    `;
  };

  const ahUpdatedStr = ah?.updated
    ? new Date(ah.updated).toLocaleString(isEn ? 'en-US' : 'es-ES', { dateStyle: 'medium', timeStyle: 'short' })
    : '';

  const wpLabels = {
    filo: tr(state.lang, 'consWpBlade'),
    contundente: tr(state.lang, 'consWpBlunt'),
    caster: tr(state.lang, 'consWpCasterAll'),
    oil_sp: tr(state.lang, 'consWpOilSp'),
    oil_mana: tr(state.lang, 'consWpOilMana')
  };
  const wpRuleNote = (() => {
    if (plan.clase === 'Cazador') {
      return isEn
        ? 'Hunters apply Mana Oil or stones to their melee stat-stick (ranged shots use a scope on the bow/gun).'
        : 'En Cazador la mejora se aplica a tu arma cuerpo a cuerpo (tu arco o arma de fuego lleva mira de Ingeniería).';
    }
    if (plan.clase === 'Druida' && plan.specName.startsWith('Feral')) {
      return isEn
        ? 'Apply your weightstone, sharpening stone or Mana Oil before shifting into Cat or Bear Form.'
        : 'Aplica el contrapeso, piedra o aceite de maná en tu arma antes de transformarte en Gato u Oso.';
    }
    if (plan.kinds.includes('oil_sp')) {
      return isEn
        ? 'Apply Wizard Oil or Mana Oil to any staff, wand-compatible weapon or dagger/mace.'
        : 'Los aceites se aplican en cualquier bastón, maza, espada o daga de lanzador.';
    }
    return isEn
      ? 'Pick the weapon type you currently carry (dual-wield needs two stones).'
      : 'Elige el tipo de arma que llevas equipada (con doble arma necesitas dos piedras o contrapesos).';
  })();
  const wpFallbackNote = plan.weaponFallbackOil
    ? (isEn
      ? ' Mana Oil unlocks at Lvl 20, showing Minor Wizard Oil meanwhile.'
      : ' El Aceite de maná se desbloquea en Nv. 20, mientras tanto te muestro Aceite de zahorí menor.')
    : '';
  const setTagHtml = c => {
    const tags = [];
    if (plan.sets[0]?.lines?.includes(c)) tags.push(`<span class="c-tag eco">${isEn ? 'Budget' : 'Eco'}</span>`);
    if (plan.sets[1]?.lines?.includes(c)) tags.push(`<span class="c-tag val">${isEn ? 'Best' : 'Mejor'}</span>`);
    if (plan.sets[2]?.lines?.includes(c)) tags.push(`<span class="c-tag max">${isEn ? 'Max' : 'Máx'}</span>`);
    if (plan.sets[3]?.add?.includes(c)) tags.push(`<span class="c-tag lux">${isEn ? 'Lux' : 'Lujo'}</span>`);
    return tags.join('');
  };

  const compareGroups = [
    [isEn ? 'Food (+5% kill XP)' : 'Comidas (+5 % XP por muertes)', ['food'], 12],
    [isEn ? 'Weapon Enhancements' : 'Mejoras de arma', ['weapon'], 8],
    [isEn ? 'Elixirs & Scrolls' : 'Elixires y pergaminos', ['elixir', 'scroll'], 22],
    [isEn ? 'Flasks (Lvl 50+)' : 'Frascos (Nv. 50+)', ['flask'], 6]
  ];
  const netScore = c => c.value - (c.priced && ah ? c.cph / plan.rate : 1e9);
  const compareRowsHtml = compareGroups.map(([title, slots, lim]) => {
    const list = plan.cands
      .filter(c => slots.includes(c.it.slot) && (c.core > 0 || c.lux > 0))
      .sort((a, b) => netScore(b) - netScore(a) || b.pts - a.pts)
      .slice(0, lim);
    if (!list.length) return '';
    return `<tr class="compare-group-row"><td colspan="5">${title}</td></tr>` + list.map(c => {
      const tags = setTagHtml(c);
      return `
      <tr>
        <td><div class="compare-item-cell"><img src="${c.it.ic}" alt="" loading="lazy" /><div>${itemLink(c.it)}${tags ? `<div class="compare-tags-row">${tags}</div>` : ''}</div></div></td>
        <td>${formatItemEffect(c.it, state.lang)} · ${formatDuration(c.it.dur, state.lang)}${c.it.uses > 1 ? ` (${c.it.uses}x)` : ''}</td>
        <td>${c.it.lvl}</td>
        <td>${!ah ? '—' : c.price > 0 ? formatCoinsHtml(c.price, state.lang) + (c.stock < MIN_AH_STOCK ? `<div style="font-size:10.5px;color:var(--muted)">${isEn ? `only ${c.stock}` : `solo ${c.stock}`}</div>` : '') : `<span style="color:var(--muted);font-size:12px">${isEn ? 'none' : 'sin stock'}</span>`}</td>
        <td>${ah && c.price > 0 ? formatCoinsHtml(c.cph, state.lang) : '—'}</td>
      </tr>
    `;
    }).join('');
  }).join('');

  el.consumesBody.innerHTML = `
    <div class="cons-controls">
      <div class="cons-row">
        <span class="cons-label"><span class="cons-step-num">AH</span>${tr(state.lang, 'consAhStep')}</span>
        <div class="ah-bar">
          <div class="ah-controls-line">
            <div class="chips">
              <button class="chip ${cs.ahMarket === 'us_pvp' ? 'active' : ''}" data-ah-mkt="us_pvp" type="button">US · PvP</button>
              <button class="chip ${cs.ahMarket === 'us_norm' ? 'active' : ''}" data-ah-mkt="us_norm" type="button">US · PvE</button>
              <button class="chip ${cs.ahMarket === 'eu_pvp' ? 'active' : ''}" data-ah-mkt="eu_pvp" type="button">EU · PvP</button>
              <button class="chip ${cs.ahMarket === 'eu_norm' ? 'active' : ''}" data-ah-mkt="eu_norm" type="button">EU · PvE</button>
              <button class="chip ${cs.ahMarket === 'daft_local' ? 'active' : ''}" data-ah-mkt="daft_local" type="button">Auctionator Daft</button>
              ${cs.customAh ? `<button class="chip ${cs.ahMarket === 'custom' ? 'active' : ''}" data-ah-mkt="custom" type="button">✓ ${escAhAttr(cs.customAhRealm)}</button>` : ''}
            </div>
            <div class="chips" style="align-items:center">
              <button class="chip ${cs.ahFaction === 'H' ? 'active' : ''}" data-ah-fac="H" type="button">${tr(state.lang, 'consAhHorde')}</button>
              <button class="chip ${cs.ahFaction === 'A' ? 'active' : ''}" data-ah-fac="A" type="button">${tr(state.lang, 'consAhAlliance')}</button>
              <button id="refreshLiveAhBtn" class="ah-refresh-btn ${liveAhBusy ? 'is-loading' : ''} ${liveAhStatusTone === 'ok' ? 'is-ok' : ''} ${liveAhStatusTone === 'err' ? 'is-err' : ''}" type="button" ${liveAhBusy ? 'disabled' : ''}>${liveAhStatusMsg || (isEn ? '↻ Refresh prices' : '↻ Actualizar precios')}</button>
              <label class="ah-upload-btn">
                ${svgIc('upload', 13)}<span>${tr(state.lang, 'consAhUploadBtn')}</span>
                <input id="auctionatorFileInput" type="file" accept=".lua" style="display:none" />
              </label>
            </div>
          </div>
          ${ah ? `<div class="ah-info-line"><strong>${escAhAttr(ah.label)}</strong> · ${ah.count} ${isEn ? 'item prices loaded' : 'precios cargados'}${ahUpdatedStr ? ` · ${ahUpdatedStr}` : ''}${ah.isOnline ? ` · <span class="ah-credit">${isEn ? 'Source: Forever AH · Blizzard Battle.net API (auto-sync every 3h)' : 'Fuente: Forever AH · Blizzard Battle.net API (auto-sync cada 3 h)'}</span>` : ''}</div>` : ''}
          <div class="ah-formula-note">${tr(state.lang, 'consAhFormula')}</div>
        </div>
      </div>

      <div class="cons-row">
        <div class="cons-label-line">
          <span class="cons-label"><span class="cons-step-num">01</span>${tr(state.lang, 'consStep1')}</span>
          <div class="chips">
            ${isEnch && activeEnchBracket
              ? enchQuickRanges.map(r => `<button class="chip ${activeEnchBracket.id === r.id ? 'active' : ''}" data-c-lv="${r.lv}" type="button">${isEn ? r.en : r.es}</button>`).join('')
              : [10, 20, 30, 40, 50, 60].map(lv => `<button class="chip ${plan.level === lv ? 'active' : ''}" data-c-lv="${lv}" type="button">${tr(state.lang, 'consLvlWord')} ${lv}</button>`).join('')}
          </div>
        </div>
        <div class="cons-level-hero">
          <div class="cons-level-badge-big">
            <span>${tr(state.lang, 'consLvlWord')}</span>
            <strong>${plan.level}</strong>
          </div>
          <div class="cons-level-wrap">
            <input id="consLevelRange" type="range" min="1" max="60" value="${plan.level}" />
            <input id="consLevelNum" class="cons-level-num" type="number" min="1" max="60" value="${plan.level}" />
          </div>
          <span class="cons-bracket-pill">${isEnch && activeEnchBracket ? (isEn ? activeEnchBracket.rangeLabelEn : activeEnchBracket.rangeLabelEs) : tr(state.lang, bracketKey)}</span>
        </div>
      </div>

      <div class="cons-row">
        <span class="cons-label"><span class="cons-step-num">02</span>${isEn ? 'Race (10) & Class (9)' : 'Raza (10) y Clase (9)'}</span>
        <div class="cons-race-filter">
          <span class="cons-race-filter-label">${isEn ? 'Race:' : 'Raza:'}</span>
          <button class="chip ${(!cs.raza || cs.raza === 'all') ? 'active' : ''}" data-c-race="all" type="button">${isEn ? 'All races (10)' : 'Todas las razas (10)'}</button>
          <span class="cons-race-fac-lbl ally">${isEn ? 'Alliance:' : 'Alianza:'}</span>
          ${Object.values(FOREVER_RACES).filter(r => r.faction === 'Alianza').map(r => `<button class="chip ${cs.raza === r.id ? 'active' : ''} ${r.sky !== 'none' ? 'sky' : ''}" data-c-race="${r.id}" type="button">${r.sky !== 'none' ? '✦ ' : ''}${isEn ? r.en : r.n}</button>`).join('')}
          <span class="cons-race-fac-lbl horde">${isEn ? 'Horde:' : 'Horda:'}</span>
          ${Object.values(FOREVER_RACES).filter(r => r.faction === 'Horda').map(r => `<button class="chip ${cs.raza === r.id ? 'active' : ''} ${r.sky !== 'none' ? 'sky' : ''}" data-c-race="${r.id}" type="button">${r.sky !== 'none' ? '✦ ' : ''}${isEn ? r.en : r.n}</button>`).join('')}
        </div>
        <div class="chips">
          ${Object.keys(CONSUMABLE_SPECS).map(c => {
            const raceMeta = FOREVER_RACES[cs.raza] || null;
            const allowed = !raceMeta || raceMeta.classes.includes(c);
            const rName = raceMeta ? (isEn ? raceMeta.en : raceMeta.n) : '';
            return `<button class="chip ${cs.clase === c ? 'active' : ''} ${!allowed ? 'chip-disabled' : ''}" data-c-cls="${c}" type="button" ${!allowed ? `disabled title="${isEn ? `${rName} cannot play ${trClass('en', c)}` : `${rName} no puede jugar ${c}`}"` : ''}>${classCrestHtml(c)}${trClass(state.lang, c)}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="cons-row">
        <span class="cons-label"><span class="cons-step-num">03</span>${tr(state.lang, 'consStep3')}</span>
        <div class="cons-spec-grid">
          ${specs.map(sp => {
            const meta = classEntry[sp];
            return `
              <button class="cons-spec-card ${plan.specName === sp ? 'active' : ''}" data-c-spec="${sp}" type="button">
                <span class="role-pill ${meta.role}">${isEn ? meta.roleEn : meta.roleEs}</span>
                <strong>${trSpec(state.lang, sp)}</strong>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      ${isEnch && ePlan ? `<div class="cons-row">
        <span class="cons-label"><span class="cons-step-num">04</span>${tr(state.lang, 'enchStep4')}</span>
        <div class="ench-wpmode-grid">
          ${ePlan.availableModes.map(m => `
            <button class="ench-wpmode-card ${ePlan.weaponMode === m.key ? 'active' : ''}" data-ench-wpmode="${m.key}" type="button">
              <span class="ench-wpmode-badge">${isEn ? m.badgeEn : m.badgeEs}</span>
              <strong>${isEn ? m.labelEn : m.labelEs}</strong>
              <span class="ench-wpmode-hint">${isEn ? m.hintEn : m.hintEs}</span>
            </button>
          `).join('')}
        </div>
      </div>` : `<div class="cons-row">
        <span class="cons-label"><span class="cons-step-num">04</span>${tr(state.lang, 'consStep4')}</span>
        <div class="cons-two-col">
          <div class="cons-subbox">
            <span class="cons-subbox-title">${isEn ? 'Weapon enhancement' : 'Mejora de arma'}</span>
            <div class="chips">
              ${plan.kinds.map(k => `<button class="chip ${plan.weaponType === k ? 'active' : ''}" data-c-wp="${k}" type="button">${wpLabels[k] || k}</button>`).join('')}
            </div>
            <span class="cons-wp-note">${wpRuleNote}${wpFallbackNote}</span>
          </div>
          <div class="cons-subbox">
            <span class="cons-subbox-title">${isEn ? 'Campfire size' : 'Tamaño de hoguera'}</span>
            <div class="chips">
              <button class="chip ${plan.campSlots === 3 ? 'active' : ''}" data-c-camp="3" type="button">${tr(state.lang, 'consCamp3')}</button>
              <button class="chip ${plan.campSlots === 5 ? 'active' : ''}" data-c-camp="5" type="button">${tr(state.lang, 'consCamp5')}</button>
              <button class="chip ${plan.campSlots === 10 ? 'active' : ''}" data-c-camp="10" type="button">${tr(state.lang, 'consCamp10')}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="cons-row">
        <div class="cons-label-line">
          <span class="cons-label"><span class="cons-step-num">05</span>${tr(state.lang, 'consStep5')}</span>
          <button id="resetSelfBuffsBtn" class="btn-glass" type="button" style="padding:5px 11px;font-size:11.5px">${tr(state.lang, 'consSelfOnlyBtn')}</button>
        </div>
        <p class="cons-buff-help">${tr(state.lang, 'consSelfBuffsHint')}</p>
        <div class="cons-buffs-grid">
          ${CLASS_BUFF_OPTIONS.map(b => `
            <label class="cons-buff-check">
              <input type="checkbox" data-c-buff="${b.id}" ${cs.ownedClassBuffs.includes(b.id) ? 'checked' : ''} />
              <span>${isEn ? b.labelEn : b.label} <em style="color:var(--muted);font-style:normal">(${isEn ? b.statHintEn : b.statHint})</em></span>
            </label>
          `).join('')}
        </div>
        ${plan.level >= 55 ? `
          <label class="cons-hyjal-check" style="margin-top:4px">
            <input id="consHyjalToggle" type="checkbox" ${cs.inHyjal ? 'checked' : ''} />
            <span>${tr(state.lang, 'consHyjalToggle')}</span>
          </label>
        ` : ''}
      </div>`}
    </div>

    ${isEnch && ePlan ? renderEnchantsPanelHtml(ah, isEn, ePlan) : `<div class="cons-note">
      <strong>${tr(state.lang, 'consNotePrefix')} ${trClass(state.lang, plan.clase)} (${trSpec(state.lang, plan.specName)} · ${tr(state.lang, 'consLvlWord')} ${plan.level}):</strong> ${isEn ? plan.specNoteEn : plan.specNote}
      ${plan.skippedBuffNotes.length ? `<br /><b>${tr(state.lang, 'consSkippedPrefix')}</b> ${plan.skippedBuffNotes.join(', ')}.` : ''}
    </div>
    ${cs.skyborneMode !== 'none' && SKYBORNE_SYNERGY_BY_CLASS[plan.clase] ? `
      <div class="cons-skyborne-synergy">
        <div><span class="badge-skyborne">✦ ${isEn ? `Skyborne ${cs.skyborneMode === 'A' ? 'High Order (Alliance)' : 'Windshaper (Horde)'} + ${trClass('en', plan.clase)}` : `Sinergia Cielonato ${cs.skyborneMode === 'A' ? 'Orden Eminente (Alianza)' : 'Formavientos (Horda)'} + ${plan.clase}`}</span></div>
        <div>${isEn ? SKYBORNE_SYNERGY_BY_CLASS[plan.clase].en : SKYBORNE_SYNERGY_BY_CLASS[plan.clase].es}</div>
      </div>
    ` : `<div class="cons-skyborne-note">✦ ${tr(state.lang, 'consSkyborneNote')}</div>`}

    <div class="cons-sets-grid">
      ${plan.sets.map(set => `
        <article class="cons-set-card ${set.featured ? 'featured' : ''}">
          <div class="cons-set-head">
            <h3>${isEn ? set.titleEn : set.title}</h3>
            <span class="${set.featured ? 'best-pick-pill' : 'cons-set-pill'}">${isEn ? set.badgeEn : set.badge}</span>
          </div>
          <p class="cons-set-desc">${isEn ? set.descEn : set.desc}</p>
          ${ah ? `
            <div class="cons-set-price-strip">
              <div><span>${tr(state.lang, 'consBuyOnce')}</span>${formatCoinsHtml(set.once, state.lang)}</div>
              <div><span>${tr(state.lang, 'consPerHour')}</span>${formatCoinsHtml(set.hour, state.lang)}</div>
            </div>
          ` : ''}
          <div class="cons-item-list">
            ${set.lines.map(c => renderLineRow(c, set.id === 'max' || set.id === 'raid')).join('')}
          </div>
          ${set.cheapAdds?.length ? `
            <div class="cons-cheap-adds">
              <div class="cons-cheap-adds-title">${tr(state.lang, 'consCheapAdds')}</div>
              ${set.cheapAdds.map(c => renderLineRow(c, false)).join('')}
            </div>
          ` : ''}
        </article>
      `).join('')}
    </div>

    ${plan.extras.length ? `
      <section class="cons-subsec">
        <h3>${tr(state.lang, 'consExtrasTitle')}</h3>
        <div class="cons-mini-grid">
          ${plan.extras.map(it => `
            <div class="cons-item-row">
              <img src="${it.ic}" alt="" loading="lazy" />
              <div class="cons-item-copy">
                <div class="cons-item-top">
                  <strong>${itemLink(it)} <span class="cons-item-en">(${isEn ? it.n : it.en})</span></strong>
                  <span class="cons-dur-pill">${slotLabels[it.slot] || it.slot} · ${formatDuration(it.dur, state.lang)}</span>
                </div>
                <div class="cons-item-eff">${formatItemEffect(it, state.lang)}</div>
                ${ah && it.price > 0 ? `<div class="cons-item-price">${formatCoinsHtml(it.price, state.lang)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <section class="cons-subsec">
      <h3>${tr(state.lang, 'consCampTitle')} (${plan.campSlots} ${tr(state.lang, 'consSlotsWord')})</h3>
      <p class="sub">${tr(state.lang, 'consCampSub')}</p>
      <div class="cons-rule-callout">${tr(state.lang, 'consCampHotfix')}</div>
      <div class="cons-camp-grid">
        ${plan.campfire.map(c => `
          <article class="camp-card">
            <img src="${c.ic}" alt="" />
            <div>
              <strong>${isEn ? c.en : c.n}</strong>
              <span class="camp-prof">${isEn ? c.profEn : c.prof} · ${isEn ? c.exEn : c.ex}</span>
              <p>${isEn ? c.fxEn : c.fx}</p>
              ${ah && c.price > 0 ? `<div class="cons-item-price">${formatCoinsHtml(c.price, state.lang)}</div>` : ''}
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="cons-subsec">
      <h3>${tr(state.lang, 'consPotTitle')}</h3>
      <p class="sub">${tr(state.lang, 'consPotSub')}</p>
      <div class="cons-mini-grid">
        ${plan.situational.map(p => `
          <div class="cons-item-row">
            <img src="${p.ic}" alt="" loading="lazy" />
            <div class="cons-item-copy">
              <div class="cons-item-top">
                <strong>${itemLink(p)} <span class="cons-item-en">(${isEn ? p.n : p.en})</span></strong>
                <span class="cons-dur-pill">${tr(state.lang, 'consLvlWord')} ${p.lvl}+</span>
              </div>
              <div class="cons-item-eff">${isEn ? p.fxEn : p.fx}</div>
              ${ah && p.price > 0 ? `<div class="cons-item-price">${formatCoinsHtml(p.price, state.lang)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    ${plan.upcoming.length ? `
      <section class="cons-subsec">
        <h3>${tr(state.lang, 'consUpTitle')} (${tr(state.lang, 'consLvlWord')} ${plan.level + 1}–${Math.min(60, plan.level + 10)})</h3>
        <p class="sub">${tr(state.lang, 'consUpSub')}</p>
        <div class="cons-mini-grid">
          ${plan.upcoming.map(it => `
            <div class="cons-item-row">
              <img src="${it.ic}" alt="" loading="lazy" />
              <div class="cons-item-copy">
                <div class="cons-item-top">
                  <strong>${itemLink(it)}</strong>
                  <span class="cons-dur-pill">${tr(state.lang, 'consLvlWord')} ${it.lvl}</span>
                </div>
                <div class="cons-item-eff">${formatItemEffect(it, state.lang)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <section class="cons-subsec">
      <h3>${tr(state.lang, 'consCompareTitle')}</h3>
      <p class="sub">${tr(state.lang, 'consCompareSub')}</p>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${tr(state.lang, 'consColItem')}</th>
              <th>${tr(state.lang, 'consColEffect')}</th>
              <th>${tr(state.lang, 'consColLvl')}</th>
              <th>${tr(state.lang, 'consColPrice')}</th>
              <th>${tr(state.lang, 'consColCph')}</th>
            </tr>
          </thead>
          <tbody>${compareRowsHtml}</tbody>
        </table>
      </div>
    </section>

    <section class="cons-subsec">
      <h3>${tr(state.lang, 'consBpTitle')}</h3>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th>${tr(state.lang, 'consBpCol1')}</th><th>${tr(state.lang, 'consBpCol2')}</th><th>${tr(state.lang, 'consBpCol3')}</th></tr>
          </thead>
          <tbody>
            ${CAMPFIRE_BLUEPRINTS.map(bp => `
              <tr>
                <td><strong>${isEn ? bp.nameEn : bp.name}</strong></td>
                <td>${isEn ? bp.reqEn : bp.req}</td>
                <td>${isEn ? bp.dropEn : bp.drop}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="cons-subsec">
      <h3>${tr(state.lang, 'consAddonsTitle')}</h3>
      <div class="addons-grid">
        ${FOREVER_ADDONS.map(ad => `
          <div class="addon-card">
            <strong>${ad.name}</strong>
            <p>${isEn ? ad.purposeEn : ad.purpose}</p>
          </div>
        `).join('')}
      </div>
    </section>`}
  `;

  const range = el.consumesBody.querySelector('#consLevelRange');
  const num = el.consumesBody.querySelector('#consLevelNum');
  const badgeStrong = el.consumesBody.querySelector('.cons-level-badge-big strong');
  let numDebounce = null;
  const applyLevel = (val, keepNumFocus = false) => {
    state.consumes.level = Math.max(1, Math.min(60, Math.round(Number(val) || 1)));
    renderConsumesView();
    if (keepNumFocus) {
      const nextNum = el.consumesBody.querySelector('#consLevelNum');
      if (nextNum) {
        nextNum.focus();
        const len = nextNum.value.length;
        try { nextNum.setSelectionRange(len, len); } catch {}
      }
    }
  };
  range?.addEventListener('change', () => applyLevel(range.value));
  range?.addEventListener('input', () => {
    if (num) num.value = range.value;
    if (badgeStrong) badgeStrong.textContent = range.value;
  });
  num?.addEventListener('focus', () => num.select());
  num?.addEventListener('input', () => {
    clearTimeout(numDebounce);
    const raw = num.value.trim();
    if (!/^\d+$/.test(raw)) return;
    const n = Number(raw);
    if (n >= 1 && n <= 60) {
      if (range) range.value = String(n);
      if (badgeStrong) badgeStrong.textContent = String(n);
      numDebounce = setTimeout(() => applyLevel(n, document.activeElement === num), 400);
    }
  });
  num?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      clearTimeout(numDebounce);
      applyLevel(num.value, false);
    }
  });
  num?.addEventListener('change', () => {
    clearTimeout(numDebounce);
    applyLevel(num.value, false);
  });

  el.consumesBody.querySelectorAll('[data-ah-mkt]').forEach(b => b.addEventListener('click', () => {
    state.consumes.ahMarket = b.dataset.ahMkt;
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-ah-fac]').forEach(b => b.addEventListener('click', () => {
    state.consumes.ahFaction = b.dataset.ahFac;
    renderConsumesView();
  }));
  el.consumesBody.querySelector('#refreshLiveAhBtn')?.addEventListener('click', () => {
    refreshActiveAhPricesLive();
  });
  el.consumesBody.querySelector('#auctionatorFileInput')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await applyUploadedAuctionatorFile(file, isEn);
    if (ok) renderConsumesView();
  });
  el.consumesBody.querySelector('#resetSelfBuffsBtn')?.addEventListener('click', () => {
    state.consumes.ownedClassBuffs = [...(DEFAULT_SELF_BUFFS[state.consumes.clase] || [])];
    renderConsumesView();
  });
  el.consumesBody.querySelector('#consHyjalToggle')?.addEventListener('change', e => {
    state.consumes.inHyjal = Boolean(e.target.checked);
    renderConsumesView();
  });

  el.consumesBody.querySelectorAll('[data-c-lv]').forEach(b => b.addEventListener('click', () => applyLevel(b.dataset.cLv)));
  el.consumesBody.querySelectorAll('[data-c-race]').forEach(b => b.addEventListener('click', () => {
    const rid = b.dataset.cRace;
    if (rid === 'all') {
      state.consumes.raza = 'all';
      state.consumes.skyborneMode = 'none';
    } else if (FOREVER_RACES[rid]) {
      const rm = FOREVER_RACES[rid];
      state.consumes.raza = rid;
      state.consumes.ahFaction = rm.ahFac;
      state.consumes.skyborneMode = rm.sky || 'none';
      if (!rm.classes.includes(state.consumes.clase)) {
        const nextCls = rm.classes[0];
        state.consumes.clase = nextCls;
        state.consumes.spec = Object.keys(CONSUMABLE_SPECS[nextCls])[0];
        state.consumes.weaponType = null;
        state.consumes.enchantWeaponMode = null;
        state.consumes.ownedClassBuffs = [...(DEFAULT_SELF_BUFFS[nextCls] || [])];
        document.body.dataset.themeClass = nextCls;
      }
    }
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-c-cls]').forEach(b => b.addEventListener('click', () => {
    if (b.disabled) return;
    const nextCls = b.dataset.cCls;
    state.consumes.clase = nextCls;
    state.consumes.spec = Object.keys(CONSUMABLE_SPECS[nextCls])[0];
    state.consumes.weaponType = null;
    state.consumes.enchantWeaponMode = null;
    state.consumes.ownedClassBuffs = [...(DEFAULT_SELF_BUFFS[nextCls] || [])];
    document.body.dataset.themeClass = nextCls;
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-c-spec]').forEach(b => b.addEventListener('click', () => {
    state.consumes.spec = b.dataset.cSpec;
    state.consumes.weaponType = null;
    state.consumes.enchantWeaponMode = null;
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-ench-wpmode]').forEach(b => b.addEventListener('click', () => {
    state.consumes.enchantWeaponMode = b.dataset.enchWpmode;
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-c-wp]').forEach(b => b.addEventListener('click', () => {
    state.consumes.weaponType = b.dataset.cWp;
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-c-camp]').forEach(b => b.addEventListener('click', () => {
    state.consumes.campSlots = Number(b.dataset.cCamp);
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-c-buff]').forEach(cb => cb.addEventListener('change', () => {
    const id = cb.dataset.cBuff;
    const set = new Set(state.consumes.ownedClassBuffs);
    if (cb.checked) set.add(id);
    else set.delete(id);
    state.consumes.ownedClassBuffs = [...set];
    renderConsumesView();
  }));
  el.consumesBody.querySelectorAll('[data-ench-copy]').forEach(btn => btn.addEventListener('click', () => {
    const msg = decodeURIComponent(btn.dataset.enchCopy || '');
    const origHtml = btn.innerHTML;
    const done = () => {
      btn.classList.add('copied');
      btn.textContent = isEn ? '✓ Copied for /2 Trade!' : '✓ ¡Copiado en inglés (/2 Trade)!';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = origHtml;
      }, 1600);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(msg).then(done).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = msg;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        done();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = msg;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      done();
    }
  }));
}

function matches(g) {
  if (state.faction !== 'all' && g.faction !== state.faction) return false;
  if (state.clase !== 'all' && g.clase !== state.clase) return false;
  if (state.spec !== 'all' && g.spec !== state.spec) return false;
  if (state.raza !== 'all') {
    if (state.raza === 'Cielonato') {
      if (!g.raza.startsWith('Cielonato')) return false;
    } else if (g.raza !== state.raza) {
      return false;
    }
  }
  if (state.clase === 'all' && state.raza === 'all') {
    if (state.playMode === 'pve' && !g.isBestPve) return false;
    if (state.playMode === 'pvp' && !g.isBestPvp) return false;
  }
  if (state.search) {
    const hay = `${g.title} ${g.titleEn || ''} ${g.clase} ${trClass('en', g.clase)} ${g.raza} ${trRace('en', g.raza)} ${g.spec || ''} ${trSpec('en', g.spec || '')} ${g.faction} ${trFaction('en', g.faction)} ${g.summary} ${g.summaryEn || ''}`.toLowerCase();
    if (!hay.includes(state.search)) return false;
  }
  return true;
}

function bindYtThumbFallbacks(root) {
  if (!root) return;
  const tiers = ['maxresdefault', 'sddefault', 'hqdefault'];
  root.querySelectorAll('img[data-yt-id]').forEach(img => {
    const id = img.dataset.ytId;
    let idx = 0;
    const tryNext = () => {
      idx += 1;
      if (idx < tiers.length) {
        img.src = `https://i.ytimg.com/vi/${id}/${tiers[idx]}.jpg`;
      }
    };
    img.addEventListener('error', tryNext);
    img.addEventListener('load', () => {
      if (img.naturalWidth > 0 && img.naturalWidth <= 120 && idx < tiers.length - 1) {
        tryNext();
      }
    });
    if (img.complete && img.naturalWidth <= 120) {
      tryNext();
    }
  });
}

function trackEvent(path, title) {
  if (window.goatcounter && typeof window.goatcounter.count === 'function') {
    window.goatcounter.count({ path, title: title || path, event: true });
  }
}

function bindVideoPlayButtons(root) {
  if (!root) return;
  root.querySelectorAll('.play').forEach(btn => {
    btn.addEventListener('click', () => {
      const frame = btn.closest('.frame');
      const yt = frame.dataset.yt;
      trackEvent(`video/${yt}`, btn.getAttribute('aria-label') || `Video ${yt}`);
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${yt}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
}

function renderCatalog() {
  const showFeatured = state.faction !== 'Alianza' && state.playMode === 'all' && (state.clase === 'all' || state.clase === 'Mago') && !state.search;
  el.featuredSection.classList.toggle('hidden', !showFeatured);
  renderTopAndRecentVideos();
  renderShortsCarousel();
  renderSkyborneBanner();

  const filtered = GUIDES.filter(matches);
  const isSkyView = state.raza && state.raza.startsWith('Cielonato');

  const renderLibCard = g => {
    const isEn = state.lang === 'en';
    const color = getClassColor(g.clase);
    const hasCalc = Boolean(TREE_REGISTRY[g.clase]);
    const isSky = g.raza.includes('Cielonato');
    const isPve = Boolean(g.isBestPve);
    const isPvp = Boolean(g.isBestPvp);
    const mode = state.playMode;
    const cardCls = (mode === 'pvp' && isPvp)
      ? 'best-pvp'
      : (mode === 'pve' && isPve)
        ? 'best-pick'
        : (isPve && isPvp)
          ? 'best-pick best-both'
          : isPve
            ? 'best-pick'
            : isPvp
              ? 'best-pvp'
              : (isSkyView && g.isSkybornePick)
                ? 'best-pick'
                : '';
    const tierPills = [];
    if (mode !== 'pvp' && isPve) tierPills.push(`<span class="lib-tier-pill pve">★ PvE</span>`);
    if (mode !== 'pve' && isPvp) tierPills.push(`<span class="lib-tier-pill pvp">PvP</span>`);
    if (!tierPills.length && isSkyView && g.isSkybornePick) {
      tierPills.push(`<span class="lib-tier-pill pve">★ Top</span>`);
    }
    const verdictRows = [];
    if (mode !== 'pvp' && isPve && (g.bestPveReason || g.bestPveReasonEn)) {
      verdictRows.push({ kind: 'pve', label: 'PvE', text: isEn ? (g.bestPveReasonEn || g.bestPveReason) : g.bestPveReason });
    }
    if (mode !== 'pve' && isPvp && (g.bestPvpReason || g.bestPvpReasonEn)) {
      verdictRows.push({ kind: 'pvp', label: 'PvP', text: isEn ? (g.bestPvpReasonEn || g.bestPvpReason) : g.bestPvpReason });
    }
    if (!verdictRows.length && isSkyView && g.isSkybornePick && (g.skyborneReason || g.skyborneReasonEn)) {
      verdictRows.push({ kind: 'pve', label: 'Top', text: isEn ? (g.skyborneReasonEn || g.skyborneReason) : g.skyborneReason });
    }
    const metaChips = [];
    if (g.youtubeId) metaChips.push(`<span class="lib-meta-tag">▶ Video</span>`);
    if (hasCalc) metaChips.push(`<span class="lib-meta-tag">${svgIc('grid', 11)}${isEn ? 'Talents' : 'Talentos'}</span>`);
    if (metaChips.length < 2) metaChips.push(`<span class="lib-date-txt">${formatGuideDate(g.updated, state.lang)}</span>`);
    const bodyHtml = verdictRows.length
      ? `<div class="lib-verdict-box">${verdictRows.map(r => `<div class="lib-verdict-row"><span class="lv-tag ${r.kind}">${r.label}</span><span class="lv-txt">${r.text}</span></div>`).join('')}</div>`
      : `<p class="lib-sub">${isEn ? (g.summaryEn || g.summary) : g.summary}</p>`;
    return `
      <button class="lib-card ${cardCls}" style="--cls-color:${color}" data-open="${g.id}" type="button">
        <div class="lib-top-zone">
          <div class="lib-head">
            <div class="lib-crest-wrap">
              <img class="lib-crest-lg" src="${CLASS_ICONS[g.clase]}" alt="" loading="lazy" />
            </div>
            <div class="lib-head-copy">
              <div class="lib-kicker-row">
                <span class="lib-kicker">
                  <span class="fac-dot ${g.faction}"></span>
                  <span class="fac-txt ${g.faction}">${trFaction(state.lang, g.faction)}</span>
                  <span class="k-sep">·</span>
                  <span class="cls-txt">${trClass(state.lang, g.clase)}</span>
                  ${isSky ? `<span class="k-sep">·</span><span class="sky-txt">✦ ${isEn ? 'Skyborne' : 'Cielonato'}</span>` : ''}
                </span>
                ${tierPills.length ? `<span class="lib-tier-group">${tierPills.join('')}</span>` : ''}
              </div>
              <h3 class="lib-title">${isEn ? (g.titleEn || g.title) : g.title}</h3>
            </div>
          </div>
          ${bodyHtml}
        </div>
        <div class="lib-foot">
          <div class="lib-meta-chips">${metaChips.join('')}</div>
          <span class="lib-cta">${isEn ? 'Open guide →' : 'Abrir guía →'}</span>
        </div>
      </button>
    `;
  };

  const sortBestFirst = list => [...list].sort((a, b) => {
    const score = g => {
      if (state.playMode === 'pvp') return (g.isBestPvp ? 4 : 0) + (g.isBestPve ? 1 : 0);
      if (state.playMode === 'pve') return (g.isBestPve ? 4 : 0) + (g.isBestPvp ? 1 : 0);
      return (g.isBestPve ? 2 : 0) + (g.isBestPvp ? 2 : 0) + (isSkyView && g.isSkybornePick ? 1 : 0);
    };
    return score(b) - score(a);
  });

  const isFiltered = hasActiveCatalogFilters();
  const PREVIEW_LIMIT = mobileMQ.matches ? 4 : 6;
  const sortedFiltered = sortBestFirst(filtered);
  const canCollapse = !isFiltered && sortedFiltered.length > PREVIEW_LIMIT;
  const visibleArchive = (canCollapse && !state.archiveExpanded) ? sortedFiltered.slice(0, PREVIEW_LIMIT) : sortedFiltered;

  if (el.archiveToggleWrap && el.archiveToggleBtn) {
    el.archiveToggleWrap.classList.toggle('hidden', !canCollapse);
    if (canCollapse) {
      el.archiveToggleBtn.textContent = state.archiveExpanded
        ? (state.lang === 'en' ? 'Show fewer guides ↑' : 'Mostrar menos guías ↑')
        : (state.lang === 'en' ? `Show all ${sortedFiltered.length} guides (${sortedFiltered.length - PREVIEW_LIMIT} more) ↓` : `Ver todas las ${sortedFiltered.length} guías (${sortedFiltered.length - PREVIEW_LIMIT} más) ↓`);
    }
  }

  if (isSkyView && state.clase === 'all' && filtered.length > 0) {
    el.archiveGrid.className = 'library-grouped';
    el.archiveGrid.innerHTML = SKYBORNE_ALL_CLASSES.map(cls => {
      const list = sortBestFirst(filtered.filter(g => g.clase === cls));
      if (!list.length) return '';
      const color = getClassColor(cls);
      const subInfo = SKYBORNE_CLASS_SUB[cls] ? (state.lang === 'en' ? SKYBORNE_CLASS_SUB[cls].en : SKYBORNE_CLASS_SUB[cls].es) : '';
      return `
        <div class="class-subsec-group" style="--cls-color:${color}">
          <div class="class-subsec-head">
            <h3>${classCrestHtml(cls)}✦ ${trClass(state.lang, cls)} · ${subInfo}</h3>
            <span>${list.length} ${state.lang === 'en' ? (list.length === 1 ? 'guide' : 'guides') : (list.length === 1 ? 'guía' : 'guías Cielonato')}</span>
          </div>
          <div class="library-grid">${list.map(renderLibCard).join('')}</div>
        </div>
      `;
    }).join('');
  } else if (state.clase !== 'all' && filtered.length > 0) {
    const bySpec = new Map();
    for (const g of sortBestFirst(filtered)) {
      const key = g.spec || 'General (1–60)';
      if (!bySpec.has(key)) bySpec.set(key, []);
      bySpec.get(key).push(g);
    }
    const color = getClassColor(state.clase);
    el.archiveGrid.className = 'library-grouped';
    el.archiveGrid.innerHTML = [...bySpec.entries()].map(([specName, list]) => `
      <div class="class-subsec-group" style="--cls-color:${color}">
        <div class="class-subsec-head">
          <h3>${classCrestHtml(state.clase)}${trClass(state.lang, state.clase)} · ${trSpec(state.lang, specName)}</h3>
          <span>${list.length} ${state.lang === 'en' ? (list.length === 1 ? 'guide' : 'guides') : (list.length === 1 ? 'guía' : 'guías separadas')}</span>
        </div>
        <div class="library-grid">${list.map(renderLibCard).join('')}</div>
      </div>
    `).join('');
  } else {
    el.archiveGrid.className = 'library-grid';
    el.archiveGrid.innerHTML = visibleArchive.map(renderLibCard).join('') || `<p class="sub">${state.lang === 'en' ? 'No guides match your search.' : 'No hay guías que coincidan con tu búsqueda.'}</p>`;
  }
}

function openGuide(guide, fromPop = false, initialTab = 'completa') {
  state.activeGuide = guide;
  state.activeTab = initialTab;
  const isEn = state.lang === 'en';
  document.body.dataset.themeClass = guide.clase;
  syncNavActive('guide');
  const nextHash = `#guia=${guide.id}`;
  if (!fromPop && location.hash !== nextHash) {
    history.pushState(null, '', nextHash);
  }

  el.catalogView.classList.add('hidden');
  el.consumesView?.classList.add('hidden');
  el.goldFarmsView?.classList.add('hidden');
  el.professionsView?.classList.add('hidden');
  el.auctionView?.classList.add('hidden');
  el.legacyView?.classList.add('hidden');
  el.ruta60View?.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.detailView.classList.remove('hidden');
  trackEvent(`guia/${guide.id}`, guide.title || guide.id);

  const gTitle = isEn ? (guide.titleEn || guide.title) : guide.title;
  const gSummary = isEn ? (guide.summaryEn || guide.summary) : guide.summary;
  const bg = getGuideHeroBg(guide);
  const sameRaceBranches = GUIDES.filter(x => x.clase === guide.clase && x.raza === guide.raza);
  const sameSpecRaces = GUIDES.filter(x => x.clase === guide.clase && x.spec === guide.spec);
  const branchBar = sameRaceBranches.length > 1
    ? `<div class="hero-sibling-bar">
        <span class="hero-sibling-label">${isEn ? `${trRace('en', guide.raza)} ${trClass('en', guide.clase)} specs:` : `Ramas de ${guide.raza} ${guide.clase}:`}</span>
        ${sameRaceBranches.map(s => `<button class="sib-pill ${s.id === guide.id ? 'active' : ''}" data-sib-open="${s.id}" type="button">${trSpec(state.lang, s.spec || '')}</button>`).join('')}
      </div>`
    : '';
  const raceBar = sameSpecRaces.length > 1
    ? `<div class="hero-sibling-bar">
        <span class="hero-sibling-label">${isEn ? `Races for ${trSpec('en', guide.spec)}:` : `Razas para ${guide.spec}:`}</span>
        ${sameSpecRaces.map(s => `<button class="sib-pill ${s.id === guide.id ? 'active' : ''}" data-sib-open="${s.id}" type="button">${trRace(state.lang, s.raza)}</button>`).join('')}
      </div>`
    : '';
  const siblingBar = branchBar + raceBar;
  el.detailHero.innerHTML = `
    <div class="guide-hero-bg" style="background-image:url('${bg}')"></div>
    <div class="guide-hero-inner">
      <div class="guide-meta-pills">
        <span class="fac-pill ${guide.faction}">${trFaction(state.lang, guide.faction)}</span>
        <span class="cls-badge">${classCrestHtml(guide.clase)}${trRace(state.lang, guide.raza)} · ${trClass(state.lang, guide.clase)}</span>
        ${guide.spec ? `<span class="pill-subtle">${trSpec(state.lang, guide.spec)}</span>` : ''}
        <span class="pill-subtle">${isEn ? 'Updated:' : 'Actualizada:'} ${formatGuideDate(guide.updated, state.lang)}</span>
      </div>
      <h2>${gTitle}</h2>
      <p>${gSummary}</p>
      ${siblingBar}
    </div>
  `;
  el.detailHero.querySelectorAll('[data-sib-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = GUIDES.find(x => x.id === btn.dataset.sibOpen);
      if (target && target.id !== guide.id) openGuide(target);
    });
  });

  if (guide.youtubeId) {
    el.detailVideoWrap.classList.remove('hidden');
    if (el.detailVideoFrame) {
      el.detailVideoFrame.dataset.yt = guide.youtubeId;
      el.detailVideoFrame.innerHTML = `
        <img src="https://i.ytimg.com/vi/${guide.youtubeId}/maxresdefault.jpg" data-yt-id="${guide.youtubeId}" alt="${gTitle}" />
        <button class="play" type="button" aria-label="${isEn ? 'Play' : 'Reproducir'} ${gTitle}"><span>▶</span></button>
      `;
      bindYtThumbFallbacks(el.detailVideoFrame);
      bindVideoPlayButtons(el.detailVideoFrame);
    }
    let kicker = document.getElementById('detailVideoKicker');
    if (!kicker) {
      kicker = document.createElement('div');
      kicker.id = 'detailVideoKicker';
      kicker.className = 'guide-video-kicker';
      el.detailVideoWrap.insertBefore(kicker, el.detailVideoWrap.firstChild);
    }
    kicker.textContent = guide.isNewVideo
      ? (isEn ? '▶ Featured video guide on my channel' : '▶ Video guía principal en mi canal')
      : (isEn ? '▶ Class video guide on my channel' : '▶ Video guía de la clase en mi canal');
    let extraBar = document.getElementById('detailVideoLinks');
    if (!extraBar) {
      extraBar = document.createElement('div');
      extraBar.id = 'detailVideoLinks';
      extraBar.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;align-items:center;';
      el.detailVideoWrap.appendChild(extraBar);
    }
    extraBar.innerHTML = [
      `<a class="link-btn" href="https://www.youtube.com/watch?v=${guide.youtubeId}" target="_blank" rel="noopener">▶ ${isEn ? 'Open on YouTube' : 'Abrir en YouTube'}</a>`,
      guide.tiktokUrl ? `<a class="link-btn" href="${guide.tiktokUrl}" target="_blank" rel="noopener">${isEn ? 'Watch on TikTok ↗' : 'Ver en TikTok ↗'}</a>` : ''
    ].filter(Boolean).join('');
  } else {
    el.detailVideoWrap.classList.add('hidden');
    stopDetailVideo();
    const extraBar = document.getElementById('detailVideoLinks');
    if (extraBar) extraBar.innerHTML = '';
  }

  renderTabs(guide);
  renderTabBody(guide);
  if (!fromPop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTabs(guide) {
  const isEn = state.lang === 'en';
  const hasCalc = Boolean(TREE_REGISTRY[guide.clase]);
  const tabs = [{ id: 'completa', label: isEn ? 'Full Master Guide' : 'Guía Maestra Completa' }];
  if (hasCalc) tabs.push({ id: 'talentos', label: isEn ? `Talent Tree (${trClass('en', guide.clase)})` : `Calculadora Ventana N (${guide.clase})` });
  if (guide.maps?.length) tabs.push({ id: 'mapas', label: isEn ? `Marked Maps (${guide.maps.length})` : `Mapas Marcados (${guide.maps.length})` });
  if (guide.macros?.length) tabs.push({ id: 'macros', label: isEn ? 'Quick Macros' : 'Macros Rápidas' });

  el.detailTabs.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${state.activeTab === t.id ? 'active' : ''}" data-tab="${t.id}" type="button">${t.label}</button>`
  ).join('');

  el.detailTabs.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderTabs(guide);
      renderTabBody(guide);
    });
  });
}

function maybeEnrich(richHtml) {
  return enrichSpells(richHtml, state.lang);
}

function getSectionIcon(title = '') {
  const t = String(title).toLowerCase();
  if (/hotfix|novedad|nuevo|parche|actualiz/.test(t)) return svgIc('bolt', 14);
  if (/veneno|ganz[uú]a|klaven|hinott/.test(t)) return svgIc('flask', 14);
  if (/racial|poderes|por qué|ventaja/.test(t)) return svgIc('dna', 14);
  if (/talento|árbol|arbol|rama/.test(t)) return svgIc('tree', 14);
  if (/rotaci|combate|pull|varios enemigos|aoe|combo|habilidad/.test(t)) return svgIc('swords', 14);
  if (/equipo|estadística|estadistica|arma|bis|objeto/.test(t)) return svgIc('shield', 14);
  if (/ahorro|oro|compr|gast/.test(t)) return svgIc('coins', 14);
  if (/consumible|profes|comida|acampada|elixir|poción/.test(t)) return svgIc('flask', 14);
  if (/macro|addon|equivalenc|nombre/.test(t)) return svgIc('terminal', 14);
  if (/ruta|zona|mazmorra|grupo|hoja de ruta|spot/.test(t)) return svgIc('map', 14);
  return svgIc('spark', 14);
}

function renderGuideQuickDeck(guide, sections) {
  const isEn = state.lang === 'en';
  const isSky = guide.raza.includes('Cielonato');
  const isPve = Boolean(guide.isBestPve);
  const isPvp = Boolean(guide.isBestPvp);
  const pvpTwin = GUIDES.find(x => x.clase === guide.clase && x.spec === guide.spec && x.faction === guide.faction && x.isBestPvp);
  const pveTwin = GUIDES.find(x => x.clase === guide.clase && x.spec === guide.spec && x.faction === guide.faction && x.isBestPve);
  const verdict = isPve
    ? (isEn ? (guide.bestPveReasonEn || guide.bestPveReason) : guide.bestPveReason)
    : isPvp
      ? (isEn ? (guide.bestPvpReasonEn || guide.bestPvpReason) : guide.bestPvpReason)
      : (isSky && guide.isSkybornePick
        ? (isEn ? (guide.skyborneReasonEn || guide.skyborneReason) : guide.skyborneReason)
        : (isSky
          ? (isEn ? 'New Skyborne race from Zephras Isle (+2% haste & gliding).' : 'Nueva raza Cielonato desde Isla de Zephras (+2 % celeridad y planeo).')
          : (isEn ? `${guide.raza} ${guide.clase} build tuned for 1–60 Forever rules.` : `Build de ${guide.raza} ${guide.clase} optimizada para reglas 1–60 de Forever.`)));
  const crossWarns = [];
  if (!isPvp && pvpTwin && pvpTwin.id !== guide.id) {
    crossWarns.push(`<button class="pve-pvp-warn pvp" data-cross-guide="${pvpTwin.id}" type="button"><span>${svgIc('swords', 13)} ${isEn ? `Playing PvP? Best ${trFaction('en', guide.faction)} PvP race is ${trRace('en', pvpTwin.raza)}` : `¿Juegas PvP? En ${guide.faction} la mejor raza PvP es ${pvpTwin.raza}`}</span><span>${isEn ? 'View →' : 'Ver guía →'}</span></button>`);
  }
  if (!isPve && pveTwin && pveTwin.id !== guide.id) {
    crossWarns.push(`<button class="pve-pvp-warn pve" data-cross-guide="${pveTwin.id}" type="button"><span>★ ${isEn ? `Playing PvE? Best ${trFaction('en', guide.faction)} PvE race is ${trRace('en', pveTwin.raza)}` : `¿Juegas PvE? En ${guide.faction} la mejor raza PvE es ${pveTwin.raza}`}</span><span>${isEn ? 'View →' : 'Ver guía →'}</span></button>`);
  }
  const jumpHtml = sections
    .map((s, i) => ({ i, rawTitle: s.title, title: isEn ? translateGuideHeadingEn(s.title) : s.title, ic: getSectionIcon(s.title) }))
    .filter(x => /veneno|talento|rotaci|racial|oro|macro|consum|ruta|novedad/i.test(x.rawTitle))
    .slice(0, 6)
    .map(x => {
      const shortT = x.title.replace(/^\d+\.\s*/, '').split(/[:(—-]/)[0].trim().slice(0, 22);
      return `<button class="quick-jump-chip" data-deck-jump="sec-${x.i}" type="button">${x.ic} ${shortT}</button>`;
    }).join('');
  return `
    <div class="guide-quick-deck">
      <div class="quick-deck-card ${(isPve || isPvp || guide.isSkybornePick) ? 'best' : ''}">
        <span class="quick-deck-label">${isEn ? 'Race & Spec Verdict (PvE / PvP)' : 'Identidad y veredicto (PvE / PvP)'}</span>
        <div class="quick-deck-head">
          ${classCrestHtml(guide.clase)}
          <strong>${trRace(state.lang, guide.raza)} · ${trSpec(state.lang, guide.spec || guide.clase)}</strong>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${isPve ? `<span class="best-guide-pill">${tr(state.lang, 'bestPveBadge')}</span>` : ''}
          ${isPvp ? `<span class="best-pvp-pill">${tr(state.lang, 'bestPvpBadge')}</span>` : ''}
          ${(!isPve && !isPvp && guide.isSkybornePick) ? `<span class="best-guide-pill">★ ${isEn ? 'Best Skyborne' : 'Recomendada Cielonato'}</span>` : ''}
          ${isSky ? `<span class="badge-skyborne">✦ ${isEn ? 'New Forever' : 'Nueva Forever'}</span>` : ''}
        </div>
        <p class="quick-deck-text">${verdict}</p>
        ${(isPve && isPvp && (guide.bestPvpReason || guide.bestPvpReasonEn)) ? `<div class="best-pvp-reason">${svgIc('swords', 12)}<b>PvP:</b> ${isEn ? (guide.bestPvpReasonEn || guide.bestPvpReason) : guide.bestPvpReason}</div>` : ''}
        ${crossWarns.join('')}
      </div>
      <div class="quick-deck-card">
        <span class="quick-deck-label">${isEn ? 'Direct Build Tools' : 'Herramientas directas'}</span>
        <div class="quick-deck-actions">
          ${TREE_REGISTRY[guide.clase] ? `<button class="btn-glass" data-deck-tab="talentos" type="button">${svgIc('grid', 13)}${isEn ? 'Open Talent Tree (N)' : 'Abrir Árbol Ventana N'}</button>` : ''}
          ${guide.macros?.length ? `<button class="btn-glass" data-deck-tab="macros" type="button">${svgIc('terminal', 13)}${isEn ? `Macros ES/EN (${guide.macros.length})` : `Ver ${guide.macros.length} Macros ES/EN`}</button>` : ''}
          <button class="btn-glass" data-deck-consumes="1" type="button">${svgIc('flask', 13)}${isEn ? `Consumables (${trClass('en', guide.clase)})` : `Consumibles 1–60 (${guide.clase})`}</button>
          <button class="btn-glass btn-ench-jump" data-deck-enchants="1" type="button">${svgIc('spark', 13)}${isEn ? `Enchants & Weapons (${trClass('en', guide.clase)})` : `Encantamientos y Armas (${guide.clase})`}</button>
        </div>
      </div>
      <div class="quick-deck-card">
        <span class="quick-deck-label">${isEn ? 'Quick Jump Route' : 'Ruta visual de lectura'}</span>
        <div class="quick-jump-chips">${jumpHtml || `<span class="quick-deck-text">${sections.length} ${isEn ? 'sections' : 'secciones'}</span>`}</div>
      </div>
    </div>
  `;
}

function fallbackIconForRow(rowText = '') {
  const t = String(rowText).toLowerCase();
  if (/mazmorra|sima|cuevas|colmillo|monasterio|hoguera|acampada|zona|baldío|durotar|elwynn|dun morogh|tirisfal/.test(t)) {
    return 'assets/iconos/consumibles/hoguera.jpg';
  }
  if (/no compres|ahorr|oro|cuesta|precio|subasta/.test(t)) {
    return 'assets/iconos/consumibles/forever/inv_alchemy_80_potion02yellow.jpg';
  }
  if (/jcj|pvp|alterac|guerra|arena|honor/.test(t)) {
    return 'assets/talentos/ability_mage_netherwindpresence.png';
  }
  return 'assets/arte/forever-emblema.png';
}

function copyMacroText(text, btn, lang = 'es') {
  const restoreHtml = `${svgIc('copy', 12)} ${lang === 'en' ? 'Copy macro' : 'Copiar macro'}`;
  const done = () => {
    btn.classList.add('copied');
    btn.textContent = lang === 'en' ? '✓ Copied!' : '✓ ¡Copiada!';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = restoreHtml;
    }, 1500);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      done();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    done();
  }
}

function renderMacroBoxHtml(title, codeEs, codeEnOpt = null, activeLang = 'es') {
  const codeEn = codeEnOpt || translateMacroToEnglish(codeEs);
  const encEs = encodeURIComponent(codeEs);
  const encEn = encodeURIComponent(codeEn);
  const shown = activeLang === 'en' ? codeEn : codeEs;
  const copyLabel = `${svgIc('copy', 12)} ${activeLang === 'en' ? 'Copy macro' : 'Copiar macro'}`;
  return `
    <div class="macro-box" data-es="${encEs}" data-en="${encEn}" data-lang="${activeLang}">
      <div class="macro-head">
        <strong>${title}</strong>
        <div class="macro-actions">
          <div class="macro-lang-switch" role="group" aria-label="Idioma del cliente">
            <button class="macro-lang-btn ${activeLang === 'es' ? 'active' : ''}" data-set-lang="es" type="button">ES</button>
            <button class="macro-lang-btn ${activeLang === 'en' ? 'active' : ''}" data-set-lang="en" type="button">EN</button>
          </div>
          <button class="btn-glass macro-copy-btn" type="button">${copyLabel}</button>
        </div>
      </div>
      <pre>${shown}</pre>
    </div>
  `;
}

function bindMacroBoxes(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('.macro-box').forEach(box => {
    const pre = box.querySelector('pre');
    const copyBtn = box.querySelector('.macro-copy-btn');
    box.querySelectorAll('[data-set-lang]').forEach(langBtn => {
      langBtn.addEventListener('click', () => {
        const lang = langBtn.dataset.setLang;
        box.dataset.lang = lang;
        box.querySelectorAll('[data-set-lang]').forEach(b => b.classList.toggle('active', b === langBtn));
        pre.textContent = decodeURIComponent(lang === 'en' ? box.dataset.en : box.dataset.es);
        if (!copyBtn.classList.contains('copied')) {
          copyBtn.innerHTML = `${svgIc('copy', 12)} ${lang === 'en' ? 'Copy macro' : 'Copiar macro'}`;
        }
      });
    });
    copyBtn?.addEventListener('click', () => {
      const lang = box.dataset.lang || 'es';
      const code = decodeURIComponent(lang === 'en' ? box.dataset.en : box.dataset.es);
      copyMacroText(code, copyBtn, lang);
    });
  });
}

function renderUniversalMacrosModal() {
  if (!el.macrosModalBody) return;
  const lang = state.macroLang || 'es';
  const isEn = lang === 'en';
  el.macrosModalBody.innerHTML = UNIVERSAL_MACROS.map(m => `
    <div class="macro-univ-card">
      <span class="macro-univ-badge">${isEn ? (m.badgeEn || m.badge) : m.badge}</span>
      <h4>${isEn ? (m.titleEn || m.title) : m.title}</h4>
      <p class="macro-univ-why">${isEn ? (m.whyEn || m.why) : m.why}</p>
      ${m.variants.map(v => renderMacroBoxHtml(isEn ? (v.labelEn || v.label) : v.label, v.es, v.en, lang)).join('')}
    </div>
  `).join('');
  bindMacroBoxes(el.macrosModalBody);
}

function renderSectionBlocks(blocks) {
  const out = [];
  let lineBuf = [];

  const flushLines = () => {
    if (!lineBuf.length) return;
    let i = 0;
    while (i < lineBuf.length) {
      const item = lineBuf[i];
      const p = item.plain.trim();
      if (!p || p === 'Icono') { i++; continue; }

      if (/^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(p)) {
        const codeLines = [];
        while (i < lineBuf.length && /^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(lineBuf[i].plain.trim())) {
          codeLines.push(lineBuf[i].plain.trim());
          i++;
        }
        const code = codeLines.join('\n');
        out.push(renderMacroBoxHtml(state.lang === 'en' ? 'Copy-ready macro' : 'Macro lista para copiar', code, null, state.lang));
        continue;
      }

      if ((item.bold && item.sz >= 9.5 && p.length < 75 && !/[.:]$/.test(p)) || /^Macro\s+\d+\s+[—-]/.test(p)) {
        out.push(`<h4>${maybeEnrich(item.rich)}</h4>`);
        i++;
        continue;
      }

      // Tira visual de prioridad cuando aparece una cadena con " > "
      if (p.includes(' > ') && p.length < 220 && p.split(' > ').length >= 3) {
        const parts = p.split(/\s*>\s*/);
        const leadMatch = parts[0].match(/^([^:]{2,28}:)\s*(.+)$/);
        const prefix = leadMatch ? `<strong style="color:var(--gold-bright);margin-right:4px">${maybeEnrich(leadMatch[1])}</strong>` : '';
        if (leadMatch) parts[0] = leadMatch[2];
        out.push(`<div class="prio-strip">${prefix}${parts.map(pt => `<span class="prio-chip">${maybeEnrich(pt.replace(/\.$/, ''))}</span>`).join('<span class="prio-sep">›</span>')}</div>`);
        i++;
        continue;
      }

      // Cajas semánticas de aviso / regla / consejo / ahorro
      if (/^(?:⚠|IMPORTANTE|Importante|Regla|REGLA|PROHIBIDO|Prohibido|Advertencia|Ojo\b|Truco|Consejo|Tip\b|Hotfix|No compres|Ahorro)/.test(p)) {
        const isWarn = /⚠|PROHIBIDO|Prohibido|Advertencia|Ojo\b|No compres/.test(p);
        const isTip = /Truco|Consejo|Tip\b/.test(p);
        const tone = isWarn ? 'warn' : isTip ? 'tip' : 'gold';
        const ic = svgIc(isWarn ? 'alert' : isTip ? 'spark' : 'star', 16);
        out.push(`<div class="guide-callout ${tone}"><span class="guide-callout-ic">${ic}</span><div class="guide-callout-body">${maybeEnrich(item.rich)}</div></div>`);
        i++;
        continue;
      }

      // Pasos numerados o tramos de nivel agrupados en tarjetas visuales
      const stepRe = /^(?:(\d{1,2})\.\s+|Paso\s+(\d{1,2})[:.\s—-]+|((?:Nivel|Nv\.?)\s*\d+\s*[–—-]\s*\d+|\b\d{1,2}\s*[–—-]\s*\d{1,2})\s*[:.—-]\s*|Del\s+(\d+\s+al\s+\d+)\s*[:.—-]\s*)/i;
      if (stepRe.test(p)) {
        const stepsHtml = [];
        while (i < lineBuf.length) {
          const sp = lineBuf[i].plain.trim();
          const sm = sp.match(stepRe);
          if (!sm) break;
          const badge = (sm[1] || sm[2] || sm[3] || sm[4] || '•').replace(/^Nivel\s+/i, 'Nv. ');
          const cleanRich = lineBuf[i].rich.replace(/^(?:<[^>]+>)*\s*(?:\d{1,2}\.\s+|Paso\s+\d{1,2}[:.\s—-]+|(?:Nivel|Nv\.?)\s*\d+\s*[–—-]\s*\d+\s*[:.—-]\s*|\d{1,2}\s*[–—-]\s*\d{1,2}\s*[:.—-]\s*|Del\s+\d+\s+al\s+\d+\s*[:.—-]\s*)/i, '');
          stepsHtml.push(`<div class="v-step-card"><span class="v-step-badge">${badge}</span><div class="v-step-content">${maybeEnrich(cleanRich || lineBuf[i].rich)}</div></div>`);
          i++;
        }
        out.push(`<div class="v-steps-list">${stepsHtml.join('')}</div>`);
        continue;
      }

      // Viñetas consecutivas convertidas en tarjetas clave-valor
      if (/^[•\-–]\s+/.test(p)) {
        const kvHtml = [];
        while (i < lineBuf.length && /^[•\-–]\s+/.test(lineBuf[i].plain.trim())) {
          const clean = lineBuf[i].rich.replace(/^[•\-–]\s+/, '');
          kvHtml.push(`<div class="v-kv-card">${maybeEnrich(clean)}</div>`);
          i++;
        }
        out.push(`<div class="v-kv-grid">${kvHtml.join('')}</div>`);
        continue;
      }

      const para = [maybeEnrich(item.rich)];
      i++;
      while (i < lineBuf.length) {
        const np = lineBuf[i].plain.trim();
        if (!np || /^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|Macro\s+\d+|[•\-–]\s+|⚠|IMPORTANTE|Importante|Regla|PROHIBIDO|Truco|Consejo|No compres)/.test(np) || stepRe.test(np) || (np.includes(' > ') && np.split(' > ').length >= 3)) break;
        if (lineBuf[i].bold && lineBuf[i].sz >= 9.5 && np.length < 75 && !/[.:]$/.test(np)) break;
        para.push(maybeEnrich(lineBuf[i].rich));
        i++;
        if (/[.:!?]$/.test(np) && para.join(' ').length > 160) break;
      }
      out.push(`<p>${dedupeInlineIcons(para.join(' '))}</p>`);
    }
    lineBuf = [];
  };

  for (const blk of blocks) {
    if (blk.type === 'table') {
      flushLines();
      const iconCols = new Set();
      blk.headers.forEach((h, idx) => {
        if (/^iconos?$/i.test(String(h || '').trim())) iconCols.add(idx);
      });
      if (blk.hasIconCol) iconCols.add(0);
      const colHasAnyImg = new Map();
      iconCols.forEach(icIdx => {
        colHasAnyImg.set(icIdx, blk.rows.some(r => r[icIdx] && String(r[icIdx]).includes('<img')));
      });
      const dropCol0 = blk.hasIconCol && iconCols.size === 1 && iconCols.has(0) && !colHasAnyImg.get(0);
      const headers = dropCol0 ? blk.headers.slice(1) : blk.headers;
      const shift = dropCol0 ? 1 : 0;
      const ths = headers.map((h, idx) => {
        const origIdx = idx + shift;
        const isIcCell = !dropCol0 && iconCols.has(origIdx) && colHasAnyImg.get(origIdx);
        return `<th class="${isIcCell ? 'td-ic' : ''}">${state.lang === 'en' ? translateTableHeaderEn(h) : h}</th>`;
      }).join('');
      const trs = blk.rows.map(r => {
        const cells = dropCol0 ? r.slice(1) : r;
        const enriched = cells.map((c, idx) => {
          const origIdx = idx + shift;
          if (!dropCol0 && iconCols.has(origIdx) && colHasAnyImg.get(origIdx)) {
            return String(c || '');
          }
          return maybeEnrich(c);
        });
        if (!dropCol0) {
          iconCols.forEach(origIdx => {
            if (!colHasAnyImg.get(origIdx)) return;
            if (origIdx < enriched.length && !enriched[origIdx].includes('<img')) {
              const restJoined = enriched.filter((_, j) => j !== origIdx).join(' ');
              const imgMatch = restJoined.match(/<img[^>]+src="([^"]+)"/);
              const pickSrc = imgMatch ? imgMatch[1] : fallbackIconForRow(restJoined);
              enriched[origIdx] = `<img class="cell-ic" src="${pickSrc}" alt="" loading="lazy" />`;
            }
          });
          for (let idx = 1; idx < enriched.length; idx++) {
            if (!iconCols.has(idx - 1) || !colHasAnyImg.get(idx - 1) || !enriched[idx - 1].includes('<img')) continue;
            const hdrPlain = String(headers[idx] || '').replace(/<[^>]+>/g, '').trim();
            if (/^(?:habilidad|talento|talentos?|poder racial|racial|hechizo(?:\s*\/\s*\S+)?|raza|objeto|consumible)/i.test(hdrPlain)) {
              enriched[idx] = enriched[idx].replace(/<img\b[^>]*>\s*/gi, '');
            } else {
              enriched[idx] = enriched[idx].replace(
                /^((?:\s*(?:<(?:b|strong|i|em)\b[^>]*>|<span class="spell-chip">)\s*)*)<img\b[^>]*>\s*/i,
                '$1'
              );
            }
          }
        }
        return `<tr>${enriched.map((c, idx) => {
          const origIdx = idx + shift;
          const isIcCell = !dropCol0 && iconCols.has(origIdx) && colHasAnyImg.get(origIdx);
          return `<td class="${isIcCell ? 'td-ic' : ''}">${c}</td>`;
        }).join('')}</tr>`;
      }).join('');
      out.push(`<div class="table-scroll"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
    } else {
      lineBuf.push(blk);
    }
  }
  flushLines();
  return out.join('');
}

function setupTocSpy() {
  if (state.tocObserver) state.tocObserver.disconnect();
  const links = Array.from(el.sidebarToc.querySelectorAll('.toc-link'));
  if (!links.length) return;
  state.tocObserver = new IntersectionObserver(entries => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.jump === ent.target.id));
        break;
      }
    }
  }, { rootMargin: '-95px 0px -68% 0px', threshold: 0 });

  el.detailBody.querySelectorAll('.full-section').forEach(sec => state.tocObserver.observe(sec));
}

function markInteractiveChips() {
  el.detailBody.querySelectorAll('.spell-chip, .inline-ic').forEach(chip => {
    if (resolveTooltipData(chip)) chip.classList.add('has-tt');
  });
}

async function renderTabBody(guide) {
  const tab = state.activeTab;
  const isEn = state.lang === 'en';
  const sidebarEl = document.querySelector('.guide-sidebar');

  if (tab === 'completa') {
    sidebarEl.classList.remove('hidden');
    el.detailBody.innerHTML = `<p style="color:var(--muted)">${isEn ? 'Loading full master guide...' : 'Cargando guía maestra completa...'}</p>`;
    try {
      let loadedEn = false;
      let res = await fetch(`data/${isEn ? 'guides-full-en' : 'guides-full'}/${guide.id}.json?v=20261225a`);
      if (res.ok && isEn) loadedEn = true;
      if (!res.ok && isEn) {
        res = await fetch(`data/guides-full/${guide.id}.json?v=20261225a`);
      }
      if (!res.ok) throw new Error('No JSON');
      const sections = await res.json();

      el.sidebarToc.innerHTML = sections.map((s, i) => {
        const sTitle = (isEn && !loadedEn) ? translateGuideHeadingEn(s.title) : s.title;
        return `<button class="toc-link ${i === 0 ? 'active' : ''}" data-jump="sec-${i}" type="button">${getSectionIcon(s.title)} ${sTitle}</button>`;
      }).join('') + (guide.maps?.length ? `<button class="toc-link" data-jump="sec-maps" type="button">${svgIc('map', 14)}${isEn ? `Marked Maps (${guide.maps.length})` : `Mapas marcados (${guide.maps.length})`}</button>` : '');

      el.sidebarToc.querySelectorAll('.toc-link').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      const entry = TREE_REGISTRY[guide.clase];
      const presetOrder = entry
        ? (entry.presets[guide.talentPreset] || (entry.defaultPreset ? entry.presets[entry.defaultPreset] : null))
        : null;
      let visualMountedCount = 0;

      const body = sections.map((s, i) => {
        const sTitle = (isEn && !loadedEn) ? translateGuideHeadingEn(s.title) : s.title;
        const isTalSec = Boolean(presetOrder && visualMountedCount === 0 && /árbol de talentos|talent tree/i.test(s.title));
        let blocksHtml = renderSectionBlocks(s.blocks || []);
        let visualSlot = '';
        if (isTalSec) {
          visualMountedCount += 1;
          visualSlot = `<div class="guide-talent-visual-slot" data-tal-sec="${i}"></div>`;
          const summaryLbl = isEn ? 'View classic text table (Levels 10–60)' : 'Ver tabla clásica en texto (Niveles 10–60)';
          blocksHtml = blocksHtml.replace(
            /(<div class="table-scroll"><table>[\s\S]*?<\/table><\/div>)/i,
            `<details class="tal-classic-details"><summary>${summaryLbl}</summary>$1</details>`
          );
        }
        return `
        <section class="full-section" id="sec-${i}">
          <h3><span class="sec-ic-badge">${getSectionIcon(s.title)}</span><span>${sTitle}</span></h3>
          ${visualSlot}
          ${blocksHtml}
        </section>
      `;
      }).join('');

      const mapsExtra = guide.maps?.length
        ? `<section class="full-section" id="sec-maps"><h3><span class="sec-ic-badge">${svgIc('map', 16)}</span><span>${isEn ? 'Marked Zone Maps (tap to zoom)' : 'Mapas de Zonas con Spots Marcados (toca para ampliar)'}</span></h3><div class="maps-grid">${guide.maps.map(m => {
          const mt = isEn ? (m.titleEn || m.title) : m.title;
          return `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${mt}" loading="lazy" /><span>${mt}</span></div>`;
        }).join('')}</div></section>`
        : '';

      el.detailBody.innerHTML = renderGuideQuickDeck(guide, sections) + body + mapsExtra;

      el.detailBody.querySelectorAll('.guide-talent-visual-slot').forEach(slot => {
        renderGuideTalentRoadmapWidget(slot, entry.tree, presetOrder, {
          className: guide.clase,
          lang: state.lang,
          initialLevel: state.guideTalentLevel || 20,
          onLevelChange: (lv) => { state.guideTalentLevel = lv; },
          onOpenTree: (lv) => {
            state.guideTalentLevel = lv;
            state.pendingCalcLevel = lv;
            state.activeTab = 'talentos';
            renderTabs(guide);
            renderTabBody(guide);
            el.detailTabs?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      });

      el.detailBody.querySelectorAll('[data-deck-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.deckJump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      el.detailBody.querySelectorAll('[data-deck-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeTab = btn.dataset.deckTab;
          renderTabs(guide);
          renderTabBody(guide);
          el.detailTabs?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
      el.detailBody.querySelectorAll('[data-deck-consumes]').forEach(btn => {
        btn.addEventListener('click', () => {
          openConsumesView({
            mode: 'consumables',
            raza: guide.raza,
            clase: guide.clase,
            spec: matchConsumeSpec(guide.clase, guide.spec),
            skyborneMode: guide.raza?.startsWith('Cielonato') ? (guide.faction === 'Alianza' ? 'A' : 'H') : 'none'
          });
        });
      });
      el.detailBody.querySelectorAll('[data-deck-enchants]').forEach(btn => {
        btn.addEventListener('click', () => {
          openConsumesView({
            mode: 'enchants',
            raza: guide.raza,
            clase: guide.clase,
            spec: matchConsumeSpec(guide.clase, guide.spec),
            skyborneMode: guide.raza?.startsWith('Cielonato') ? (guide.faction === 'Alianza' ? 'A' : 'H') : 'none'
          });
        });
      });
      el.detailBody.querySelectorAll('[data-cross-guide]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = GUIDES.find(x => x.id === btn.dataset.crossGuide);
          if (target) openGuide(target);
        });
      });
      markInteractiveChips();
      bindMacroBoxes(el.detailBody);
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
      setupTocSpy();
    } catch {
      el.detailBody.innerHTML = `<p>${enrichSpells(isEn ? (guide.summaryEn || guide.summary) : guide.summary, state.lang)}</p>`;
      markInteractiveChips();
    }
  } else {
    sidebarEl.classList.add('hidden');
    if (tab === 'talentos') {
      el.detailBody.innerHTML = `<div id="guideCalcSlot"></div>`;
      const entry = TREE_REGISTRY[guide.clase];
      if (entry) {
        const order = entry.presets[guide.talentPreset] || (entry.defaultPreset ? entry.presets[entry.defaultPreset] : null);
        const startLv = state.pendingCalcLevel || null;
        state.pendingCalcLevel = null;
        renderTalentCalculator(document.getElementById('guideCalcSlot'), entry.tree, order, {
          className: guide.clase,
          lang: state.lang,
          initialLevel: startLv,
          skyborneFaction: guide.raza?.startsWith('Cielonato') ? guide.faction : null,
          onShare: url => navigator.clipboard.writeText(url)
        });
      }
    } else if (tab === 'mapas') {
      el.detailBody.innerHTML = `
        <section class="full-section" style="padding-top:0">
          <h3>${isEn ? 'Marked Zone Maps' : 'Mapas de Zonas con Spots Marcados'}</h3>
          <div class="maps-grid">
            ${guide.maps.map(m => {
              const mt = isEn ? (m.titleEn || m.title) : m.title;
              return `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${mt}" loading="lazy" /><span>${mt}</span></div>`;
            }).join('')}
          </div>
        </section>
      `;
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
    } else if (tab === 'macros') {
      el.detailBody.innerHTML = `
        <section class="full-section" style="padding-top:0">
          <h3>${isEn ? 'Copy-Ready Macros (English / Español)' : 'Macros listas para copiar (Español / English)'}</h3>
          ${guide.macros.map(m => renderMacroBoxHtml(isEn ? (m.nameEn || m.name) : m.name, m.code, null, state.lang)).join('')}
        </section>
      `;
      bindMacroBoxes(el.detailBody);
    }
  }
}

init();
