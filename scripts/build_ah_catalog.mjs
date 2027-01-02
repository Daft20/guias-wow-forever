// Generador del catalogo bilingue (461/461) para #subasta ("Casa de Subastas · WoW Forever")
// Extrae nombres ES/EN, rareza, categoria, iconos verificados y tendencia real 8d desde ah-history-8d.json.

import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const WEB = path.resolve('C:/Users/user/Desktop/Daft/Web Guias WoW Forever');
const ICONS_DIR = path.join(WEB, 'assets', 'iconos');
const SUBASTA_ICON_DIR = path.join(ICONS_DIR, 'subasta');

const loadMod = (rel) => import(pathToFileURL(path.join(WEB, rel)).href);

const consumablesMod = await loadMod('data/consumables.js');
const enchantsMod = await loadMod('data/enchants.js');
const professionsMod = await loadMod('data/professions.js');
const goldMod = await loadMod('data/gold-farms.js');
const ruta60Mod = await loadMod('data/ruta60.js');

const ahLive = JSON.parse(fs.readFileSync(path.join(WEB, 'data/ah-live.json'), 'utf8'));
const ahHistory = JSON.parse(fs.readFileSync(path.join(WEB, 'data/ah-history-8d.json'), 'utf8'));

const allIds = [...new Set(
  Object.values(ahLive.markets || {}).flatMap(m => Object.keys(m.prices || {}).map(Number))
)].filter(n => n > 0).sort((a, b) => a - b);

function cleanQtyPrefix(s) {
  if (!s || typeof s !== 'string') return '';
  return s.replace(/^\d+\s*[x×]\s*/i, '').trim();
}

// Mapa de archivos locales existentes por nombre base (ej. inv_misc_herb_11.jpg)
const localByBase = new Map();
function scanIcons(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) scanIcons(full);
    else if (ent.isFile() && /\.(jpg|jpeg|png)$/i.test(ent.name)) {
      const rel = path.relative(WEB, full).replace(/\\/g, '/');
      localByBase.set(ent.name.toLowerCase(), rel);
    }
  }
}
scanIcons(ICONS_DIR);

// Diccionario verificado con Wowhead Classic/Forever + nombres exactos de Forever
const VERIFIED_OVERRIDES = {
  3820: { es: 'Alga estranguladora', en: 'Stranglekelp', slug: 'inv_misc_herb_11', q: 'common', cat: 'materials' },
  3860: { es: 'Barra de mitril', en: 'Mithril Bar', slug: 'inv_ingot_06', q: 'common', cat: 'materials', al: 'Lingote de mitril' },
  4361: { es: 'Tubo de cobre', en: 'Copper Tube', slug: 'inv_gizmo_pipe_02', q: 'common', cat: 'professions' },
  4390: { es: 'Granada de hierro', en: 'Iron Grenade', slug: 'inv_misc_bomb_08', q: 'common', cat: 'professions' },
  6037: { es: 'Barra de veraplata', en: 'Truesilver Bar', slug: 'inv_ingot_08', q: 'uncommon', cat: 'materials', al: 'Lingote de veraplata' },
  6370: { es: 'Aceite de bocanegra', en: 'Blackmouth Oil', slug: 'inv_drink_12', q: 'common', cat: 'professions' },
  7067: { es: 'Elemental de tierra', en: 'Elemental Earth', slug: 'inv_ore_iron_01', q: 'common', cat: 'materials', al: 'Tierra elemental' },
  7069: { es: 'Elemental de aire', en: 'Elemental Air', slug: 'spell_nature_tranquility', q: 'common', cat: 'materials', al: 'Aire elemental' },
  8150: { es: 'Sal de roca profunda', en: 'Deeprock Salt', slug: 'inv_misc_dust_02', q: 'common', cat: 'materials', al: 'Sal roca profunda' },
  8170: { es: 'Cuero basto', en: 'Rugged Leather', slug: 'inv_misc_leatherscrap_02', q: 'common', cat: 'materials' },
  8172: { es: 'Pellejo basto', en: 'Cured Thick Hide', slug: 'inv_misc_pelt_bear_01', q: 'common', cat: 'materials', al: 'Pellejo grueso curado Thick Hide' },
  8838: { es: 'Solea', en: 'Sungrass', slug: 'inv_misc_herb_18', q: 'common', cat: 'materials' },
  8839: { es: 'Carolina', en: 'Blindweed', slug: 'inv_misc_herb_14', q: 'common', cat: 'materials' },
  8845: { es: 'Champiñón fantasma', en: 'Ghost Mushroom', slug: 'inv_mushroom_08', q: 'common', cat: 'materials' },
  8846: { es: 'Gromsanguina', en: 'Gromsblood', slug: 'inv_misc_herb_16', q: 'common', cat: 'materials' },
  8925: { es: 'Vial de cristal', en: 'Crystal Vial', slug: 'inv_drink_06', q: 'common', cat: 'materials', al: 'Vial cristal' },
  10620: { es: 'Mena de torio', en: 'Thorium Ore', slug: 'inv_ore_thorium_02', q: 'common', cat: 'materials', al: 'Torio' },
  12359: { es: 'Barra de torio', en: 'Thorium Bar', slug: 'inv_ingot_07', q: 'common', cat: 'materials', al: 'Lingote de torio' },
  12360: { es: 'Barra de arcanita', en: 'Arcanite Bar', q: 'uncommon', cat: 'professions', al: 'Transmutar arcanita' },
  12365: { es: 'Piedra densa', en: 'Dense Stone', slug: 'inv_misc_stonetablet_07', q: 'common', cat: 'materials' },
  12644: { es: 'Piedra de pulir densa', en: 'Dense Grinding Stone', slug: 'inv_stone_grindingstone_05', q: 'common', cat: 'professions', al: 'Feria Luna Negra' },
  12809: { es: 'Piedra guardián', en: 'Guardian Stone', slug: 'inv_stone_02', q: 'uncommon', cat: 'materials' },
  13423: { es: 'Aceite de escama pétrea', en: 'Stonescale Oil', cat: 'professions', al: 'Aceite de piedrascama Stonescale Snapper' },
  13464: { es: 'Sansam dorado', en: 'Golden Sansam', slug: 'inv_misc_herb_sansamroot', q: 'common', cat: 'materials' },
  13466: { es: 'Flor de peste', en: 'Plaguebloom', slug: 'inv_misc_herb_plaguebloom', q: 'common', cat: 'materials' },
  13467: { es: 'Setelo', en: 'Icecap', slug: 'inv_misc_herb_icecap', q: 'common', cat: 'materials' },
  13506: { es: 'Frasco de petrificación', en: 'Flask of Petrification', slug: 'inv_potion_26', q: 'common', cat: 'consumables' },
  13759: { es: 'Pargo nocturno crudo', en: 'Raw Nightfin Snapper', slug: 'inv_misc_fish_23', q: 'common', cat: 'materials', al: 'Pargo crudo Pesca' },
  13931: { es: 'Sopa de aleta nocturna', en: 'Nightfin Soup', cat: 'consumables', al: 'Sopa de pargo nocturno' },
  14047: { es: 'Paño rúnico', en: 'Runecloth', slug: 'inv_fabric_purplefire_01', q: 'common', cat: 'materials', al: 'Mano de Tyr' },
  14155: { es: 'Bolsa de tela lunar', en: 'Mooncloth Bag', slug: 'inv_misc_bag_14', q: 'uncommon', cat: 'professions' },
  14156: { es: 'Bolsa sin fondo', en: 'Bottomless Bag', slug: 'inv_misc_bag_13', q: 'rare', cat: 'professions' },
  14227: { es: 'Seda de araña Tejehierro', en: 'Ironweb Spider Silk', slug: 'spell_nature_web', q: 'common', cat: 'materials' },
  14256: { es: 'Tela vil', en: 'Felcloth', slug: 'inv_fabric_felrag', q: 'common', cat: 'materials', al: 'Tela de inferi' },
  14341: { es: 'Hilo rúnico', en: 'Rune Thread', slug: 'spell_shadow_antimagicshell', q: 'common', cat: 'materials' },
  14342: { es: 'Tela lunar', en: 'Mooncloth', q: 'uncommon', cat: 'professions', al: 'Sastrería Cooldown' },
  15062: { es: 'Leotardos de demosaurio', en: 'Devilsaur Leggings', slug: 'inv_pants_wolf', q: 'rare', cat: 'gear60' },
  15083: { es: 'Guanteletes de cuero maligno', en: 'Wicked Leather Gauntlets', slug: 'inv_gauntlets_31', q: 'uncommon', cat: 'gear60' },
  15407: { es: 'Pellejo basto curado', en: 'Cured Rugged Hide', q: 'common', cat: 'professions', al: 'Peletería Salero' },
  15409: { es: 'Sal refinada', en: 'Refined Deeprock Salt', q: 'common', cat: 'professions', al: 'Peletería 250 Salero' },
  15417: { es: 'Cuero de demosaurio', en: 'Devilsaur Leather', slug: 'inv_misc_pelt_03', q: 'common', cat: 'materials' },
  15846: { es: 'Salero', en: 'Salt Shaker', slug: 'inv_egg_05', q: 'common', cat: 'professions' },
  15992: { es: 'Pólvora densa', en: 'Dense Blasting Powder', slug: 'inv_misc_ammo_gunpowder_01', q: 'common', cat: 'professions' },
  15993: { es: 'Granada de torio', en: 'Thorium Grenade', slug: 'inv_misc_bomb_08', q: 'common', cat: 'professions' },
  15994: { es: 'Artilugio de torio', en: 'Thorium Widget', slug: 'inv_gizmo_04', q: 'common', cat: 'professions', al: 'Trastos de torio Trastos wow de torio Feria DMN' },
  15997: { es: 'Proyectiles de torio', en: 'Thorium Shells', slug: 'inv_ammo_bullet_03', q: 'uncommon', cat: 'consumables' },
  17056: { es: 'Pluma ligera', en: 'Light Feather', slug: 'inv_feather_04', q: 'common', cat: 'materials' },
  18232: { es: 'Robot de reparación de campo 74A', en: 'Field Repair Bot 74A', slug: 'inv_egg_05', q: 'common', cat: 'professions' },
  18401: { es: 'Compendio de matar dragones de Foror', en: "Nostro's Compendium of Dragon Slaying", slug: 'inv_misc_book_11', q: 'epic', cat: 'gear60', al: "Quel'Serrar Dire Maul Tribute La Masacre" },
  20452: { es: 'Bolas de masa del desierto ahumadas', en: 'Smoked Desert Dumplings', slug: 'inv_misc_food_64', q: 'common', cat: 'consumables' },
  249427: { es: 'Cuero prístino', en: 'Pristine Leather', slug: 'item_pristinehide', q: 'uncommon', cat: 'materials' },
  249428: { es: 'Pellejo prístino', en: 'Pristine Hide', slug: 'inv_leatherworking_90_leatherhide', q: 'uncommon', cat: 'materials' },
  249870: { es: 'Té de salvia', en: "Sage's Tea", slug: 'inv_drink_15', q: 'common', cat: 'consumables' },
  252486: { es: 'Leotardos Plumahierro', en: 'Ironfeather Leggings', slug: 'inv_pants_leather_26', q: 'epic', cat: 'gear60' },
  254079: { es: 'Bolsa de componentes de paño rúnico', en: 'Runecloth Reagent Bag', slug: 'inv_misc_bag_01', q: 'common', cat: 'professions' }
};

const VALID_Q = new Set(['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary']);
const map = new Map();

function upsert(id, { es, en, icon, cat, q, al }) {
  id = Number(id);
  if (!id || !allIds.includes(id)) return;
  const cur = map.get(id) || { id, es: '', en: '', ic: '', cat: cat || 'materials', q: 'common', al: '' };
  const cleanEs = cleanQtyPrefix(es);
  const cleanEn = cleanQtyPrefix(en);
  if (cleanEs && (!cur.es || cur.es.length > cleanEs.length + 14)) cur.es = cleanEs;
  if (cleanEn && (!cur.en || cur.en.length > cleanEn.length + 14)) cur.en = cleanEn;
  if (icon && !cur.ic) {
    const abs = path.join(WEB, icon);
    if (fs.existsSync(abs)) cur.ic = icon.replace(/\\/g, '/');
  }
  if (cat && cur.cat === 'materials') cur.cat = cat;
  if (q && VALID_Q.has(String(q).toLowerCase())) cur.q = String(q).toLowerCase();
  if (al) cur.al = [cur.al, al].filter(Boolean).join(' ');
  map.set(id, cur);
}

// 1. Consumibles y acampada (alta calidad de nombres ES/EN + iconos)
for (const it of [
  ...(consumablesMod.CONSUMABLE_ITEMS || []),
  ...(consumablesMod.SITUATIONAL_ITEMS || []),
  consumablesMod.CAMPFIRE_TENT,
  ...(consumablesMod.CAMPFIRE_OBJECTS || [])
]) {
  if (!it?.id) continue;
  upsert(it.id, { es: it.n || it.nameEs, en: it.en || it.nameEn, icon: it.ic || it.icon, cat: 'consumables', q: it.q || 'common' });
}

// 2. Reactivos de Encantamiento + Armamento
for (const it of Object.values(enchantsMod.ENCHANT_REAGENTS || {})) {
  upsert(it.id, { es: it.n, en: it.en, icon: it.ic, cat: 'enchants', q: 'uncommon' });
}

function walkModule(obj, cat) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    obj.forEach(x => walkModule(x, cat));
    return;
  }
  const id = obj.id || obj.ahId || obj.itemId || obj.outputId;
  if (id) {
    const es = obj.nameEs || obj.n || obj.labelEs;
    const en = obj.nameEn || obj.en || obj.labelEn;
    let q = obj.quality || obj.rarity || '';
    if (!q && (cat === 'gear60' || cat === 'weapons')) {
      q = obj.epic ? 'epic' : 'rare';
    }
    const useCat = (cat === 'weapons') ? 'gear60' : cat;
    upsert(id, { es, en, icon: obj.icon || obj.ic, cat: useCat, q });
  }
  for (const v of Object.values(obj)) walkModule(v, cat);
}

walkModule(enchantsMod.CLASS_WEAPON_ENCHANT_PLANS, 'gear60');
walkModule(enchantsMod.ENCHANTS_CATALOG, 'enchants');
walkModule(professionsMod.PROFESSION_COOLDOWNS, 'professions');
walkModule(professionsMod.PROFESSIONS_CATALOG, 'professions');
walkModule(goldMod.GOLD_FARM_CLASSES, 'materials');
walkModule(goldMod.CLASSIC_MYTHS, 'materials');
walkModule(goldMod.LOCKOUT_FILLERS, 'materials');
walkModule(ruta60Mod.RUTA60_CLASSES, 'gear60');
walkModule(ruta60Mod.RUTA60_T05_STAGES, 'gear60');
walkModule(ruta60Mod.RUTA60_ONYXIA_BRIDGE, 'gear60');

// 3. Aplicar overrides verificados y resolver slugs de iconos
const slugDownloads = [];
for (const id of allIds) {
  const ov = VERIFIED_OVERRIDES[id];
  if (ov) {
    const cur = map.get(id) || { id, es: '', en: '', ic: '', cat: ov.cat || 'materials', q: 'common', al: '' };
    cur.es = ov.es || cur.es;
    cur.en = ov.en || cur.en;
    if (ov.cat) cur.cat = ov.cat;
    if (ov.q) cur.q = ov.q;
    if (ov.al) cur.al = [cur.al, ov.al].filter(Boolean).join(' ');
    if (ov.slug && !cur.ic) {
      const localMatch = localByBase.get(`${ov.slug.toLowerCase()}.jpg`);
      if (localMatch) {
        cur.ic = localMatch;
      } else {
        const destRel = `assets/iconos/subasta/${ov.slug}.jpg`;
        const destAbs = path.join(WEB, destRel);
        if (fs.existsSync(destAbs)) cur.ic = destRel;
        else slugDownloads.push({ id, slug: ov.slug, destRel, destAbs });
      }
    }
    map.set(id, cur);
  }
}

// Descargar unicamente los slugs faltantes desde zamimg CDN oficial de Wowhead
if (slugDownloads.length) {
  fs.mkdirSync(SUBASTA_ICON_DIR, { recursive: true });
  for (const job of slugDownloads) {
    const urls = [
      `https://wow.zamimg.com/images/wow/icons/large/${job.slug}.jpg`,
      `https://wow.zamimg.com/images/wow/icons/medium/${job.slug}.jpg`
    ];
    let saved = false;
    for (const u of urls) {
      try {
        const resp = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (resp.ok) {
          const buf = Buffer.from(await resp.arrayBuffer());
          if (buf.length > 400) {
            fs.writeFileSync(job.destAbs, buf);
            map.get(job.id).ic = job.destRel;
            saved = true;
            break;
          }
        }
      } catch {}
    }
    if (!saved) {
      // Fallback seguro si un icono custom de Forever no existe en CDN publico
      map.get(job.id).ic = 'assets/iconos/ruta60/icon_ah_gavel.jpg';
    }
  }
}

// Fallbacks finales y categorias limpias
const HERB_ORE_KW_RE = /\b(?:lotus|loto|herb|sansam|gromsblood|gromsanguina|plaguebloom|icecap|setelo|stranglekelp|alga|kelp|sungrass|solea|blindweed|carolina|ghost mushroom|champinon|thorium ore|mena de torio|mithril|mitril|obsidian|leather|cuero|hide|pellejo|silk|seda|cloth|pano|dense stone|solid stone|heavy stone|rough stone|coarse stone|piedra densa|piedra solida|crystal vial|vial de cristal|elemental (?:earth|fire|water|air)|essence of|esencia de|dust|polvo|shard|fragmento|arcane crystal|cristal arcano|mana thistle|felweed)\b/;
const KEEP_CRAFT_OR_GEAR_RE = /\b(?:potion|pocion|elixir|flask|frasco|oil|aceite|soup|sopa|bag|bolsa|grenade|granada|bomb|bomba|shells|proyectiles|widget|artilugio|mooncloth|tela lunar|arcanite bar|barra de arcanita|cured|curado|sal refinada|refined.*salt|recipe|formula|plans|pattern|schematic|gauntlets|guanteletes|axe|hacha|helm|yelmo|leggings|leotardos|cape|capa|belt|cinturon|ring|anillo)\b/;

function normKw(str) {
  return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const catalog = [];
for (const id of allIds) {
  const cur = map.get(id) || { id, es: `Objeto #${id}`, en: `Item #${id}`, ic: 'assets/iconos/ruta60/icon_ah_gavel.jpg', cat: 'materials', q: 'common', al: '' };
  if (!cur.ic || !fs.existsSync(path.join(WEB, cur.ic))) {
    cur.ic = 'assets/iconos/ruta60/icon_ah_gavel.jpg';
  }
  const low = normKw(`${cur.es} ${cur.en}`);
  let cat = cur.cat;
  if ((cat === 'gear60' || cat === 'consumables' || cat === 'enchants' || cat === 'professions') && !KEEP_CRAFT_OR_GEAR_RE.test(low)) {
    // Reclasificar materiales puros si vienen de professions/enchants sin pisar pociones, bolsas, armas o recetas
    if (HERB_ORE_KW_RE.test(low)) {
      cat = 'materials';
    }
  }
  const entry = { id: cur.id, es: cur.es, en: cur.en, cat, q: cur.q, ic: cur.ic };
  if (cur.al) entry.al = [...new Set(cur.al.split(/\s+/))].join(' ');
  catalog.push(entry);
}

// Orden predeterminado: primero rarezas/items conocidos, luego alfabetico ES
catalog.sort((a, b) => a.es.localeCompare(b.es, 'es'));

// Calcular tendencia real 8d desde snapshots de ah-history-8d.json
function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
}

const snapshots = (ahHistory.snapshots || []).slice(-8);
const trend8d = {};
for (const id of allIds) {
  const sid = String(id);
  const pts = [];
  for (const snap of snapshots) {
    const mkts = snap.m || {};
    const vals = [];
    for (const mPrices of Object.values(mkts)) {
      const hit = mPrices?.[sid];
      const price = Array.isArray(hit) ? Number(hit[0]) : Number(hit || 0);
      if (price > 0) vals.push(price);
    }
    if (vals.length) pts.push(median(vals));
  }
  if (pts.length >= 2 && pts[0] > 0) {
    const pct = Number((((pts[pts.length - 1] - pts[0]) / pts[0]) * 100).toFixed(1));
    trend8d[sid] = { pts, pct };
  }
}

const missingIcons = catalog.filter(c => !fs.existsSync(path.join(WEB, c.ic)));
const missingNames = catalog.filter(c => !c.es || !c.en || c.es.startsWith('Objeto #'));

const outJs = `// Catalogo bilingue completo (ES / EN) de ${catalog.length} objetos en Casa de Subastas · WoW Forever 1.60.1
// Generado automaticamente desde ah-live.json, ah-history-8d.json y modulos verificados de DaftPlay.

export const AH_CATEGORIES = [
  { id: 'all', es: 'Todo (${catalog.length})', en: 'All (${catalog.length})' },
  { id: 'consumables', es: 'Consumibles', en: 'Consumables' },
  { id: 'professions', es: 'Profesiones y CDs', en: 'Professions & CDs' },
  { id: 'materials', es: 'Materiales y Hierbas', en: 'Materials & Herbs' },
  { id: 'enchants', es: 'Encantamientos', en: 'Enchants' },
  { id: 'gear60', es: 'Equipo 60 y BoE', en: 'Lv. 60 Gear & BoEs' }
];

export const AH_PRESETS = [
  { id: 'cd_top', es: 'Enfriamientos Top', en: 'Top Cooldowns', ids: [14342, 14256, 12360, 12363, 12359, 15407, 15409, 15846, 8172, 7076, 7078, 7080, 7082, 16203] },
  { id: 'dmf', es: 'Feria Luna Negra', en: 'Darkmoon Faire', ids: [15994, 12359, 14047, 12644, 12365, 15407, 8170, 12643, 3860, 15992] },
  { id: 'pesca_tyr', es: 'Pesca & Mano de Tyr', en: "Fishing & Tyr's Hand", ids: [13759, 13931, 13423, 13932, 14047, 13468, 6370, 13928, 13926, 20452, 249870] },
  { id: 'caso_servio', es: 'Caso Cazador / Peletería', en: 'Hunter DMN / LW', ids: [15409, 15407, 15846, 8172, 8170, 15994, 17708, 18401, 4390, 15993, 15992] },
  { id: 'enchants_key', es: 'Encantamientos Clave', en: 'Key Enchants', ids: [16204, 16203, 14344, 20725, 11176, 11175, 11178, 12803, 12808, 12809, 7078, 7076] }
];

export const AH_CATALOG = ${JSON.stringify(catalog)};

export const AH_TREND_8D = ${JSON.stringify(trend8d)};
`;

fs.writeFileSync(path.join(WEB, 'data/ah-catalog.js'), outJs, 'utf8');
console.log(JSON.stringify({
  totalIds: allIds.length,
  catalogLen: catalog.length,
  downloadedIcons: slugDownloads.length,
  missingIcons: missingIcons.length,
  missingNames: missingNames.map(x => x.id),
  trendItems: Object.keys(trend8d).length,
  fileSizeKB: Math.round(fs.statSync(path.join(WEB, 'data/ah-catalog.js')).size / 1024)
}));
