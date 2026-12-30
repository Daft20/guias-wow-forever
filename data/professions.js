// Radar y Ranking de Profesiones en Vivo — WoW Forever 1.60.1 / 1.60.2 (Auditado 30 dic 2026)
// Todos los calculos usan: (PrecioVentaAH_unitario * outputQty * 0.95) - CosteMateriales - CosteNPC
// Iconos 100 % oficiales de Blizzard unicos en assets/iconos/profesiones/

export const PROFESSION_ORDER = [
  'Sastrería',
  'Alquimia',
  'Ingeniería',
  'Encantamiento',
  'Minería',
  'Herboristería',
  'Peletería',
  'Herrería',
  'Desuello',
  'Cocina'
];

// Radar "Oro por 1 Clic" (enfriamientos reales del cliente WoW Forever 1.60.1: −1 h sobre Vanilla)
export const PROFESSION_COOLDOWNS = [
  {
    id: 'cd-mooncloth',
    prof: 'Sastrería',
    nameEs: 'Tela lunar',
    nameEn: 'Mooncloth',
    cdHours: 95,
    cdLabelEs: 'CD 95 h',
    cdLabelEn: '95h CD',
    icon: 'assets/iconos/profesiones/mat_mooncloth.jpg',
    outputId: 14342,
    outputQty: 1,
    mats: [{ id: 14256, qty: 2, nameEs: 'Tela vil', nameEn: 'Felcloth', fallback: 13000 }],
    vendorCopper: 0,
    fallbackSale: 350000,
    noteEs: 'Sastrería 230 (patrón BoP en Vista Eterna). Rey absoluto por 1 clic.',
    noteEn: 'Tailoring 230 (BoP pattern in Everlook). #1 passive 1-click gold.'
  },
  {
    id: 'cd-legionite',
    prof: 'Alquimia',
    nameEs: 'Barra de legionita',
    nameEn: 'Legionite Bar',
    cdHours: 47,
    cdLabelEs: 'CD 47 h · Comp.',
    cdLabelEn: '47h CD · Shared',
    icon: 'assets/iconos/profesiones/mat_legionite_bar.jpg',
    outputId: 251290,
    outputQty: 1,
    mats: [
      { id: 251291, qty: 1, nameEs: 'Torio pesado', nameEn: 'Heavy Thorium', fallback: 4670 },
      { id: 248819, qty: 1, nameEs: 'Cristal vil', nameEn: 'Fel Crystal', fallback: 220000 }
    ],
    vendorCopper: 0,
    fallbackSale: 333300,
    noteEs: 'Nueva transmutación 275 (comparte reloj con Arcanita y Esencias).',
    noteEn: 'New 275 transmute (shares timer with Arcanite & Essences).'
  },
  {
    id: 'cd-arcanite',
    prof: 'Alquimia',
    nameEs: 'Barra de arcanita',
    nameEn: 'Arcanite Bar',
    cdHours: 47,
    cdLabelEs: 'CD 47 h · Comp.',
    cdLabelEn: '47h CD · Shared',
    icon: 'assets/iconos/profesiones/mat_arcanite_bar.jpg',
    outputId: 12360,
    outputQty: 1,
    mats: [
      { id: 12363, qty: 1, nameEs: 'Cristal arcano', nameEn: 'Arcane Crystal', fallback: 149360 },
      { id: 12359, qty: 1, nameEs: 'Barra de torio', nameEn: 'Thorium Bar', fallback: 2121 }
    ],
    vendorCopper: 0,
    fallbackSale: 245000,
    noteEs: 'Fuerte en PvP. En PvE compite mano a mano con Legionita y Tierra → Vida.',
    noteEn: 'Strong on PvP. On PvE competes directly with Legionite & Earth → Life.'
  },
  {
    id: 'cd-transmute-life',
    prof: 'Alquimia',
    nameEs: 'Tierra → Vida',
    nameEn: 'Earth → Life',
    cdHours: 23,
    cdLabelEs: 'CD 23 h · Comp.',
    cdLabelEn: '23h CD · Shared',
    icon: 'assets/iconos/profesiones/mat_living_essence.jpg',
    outputId: 12803,
    outputQty: 1,
    mats: [{ id: 7076, qty: 1, nameEs: 'Esencia tierra', nameEn: 'Essence Earth', fallback: 14458 }],
    vendorCopper: 0,
    fallbackSale: 60000,
    noteEs: 'Cada 23 h. En PvE suele empatar o superar a Arcanita por día con menos capital.',
    noteEn: 'Every 23h. On PvE rivals or beats Arcanite/day with far lower capital.'
  },
  {
    id: 'cd-refined-salt',
    prof: 'Peletería',
    nameEs: 'Salero → Sal refinada',
    nameEn: 'Salt Shaker',
    cdHours: 71,
    cdLabelEs: 'CD 71 h',
    cdLabelEn: '71h CD',
    icon: 'assets/iconos/profesiones/mat_refined_salt.jpg',
    outputId: 15409,
    outputQty: 1,
    mats: [{ id: 8150, qty: 1, nameEs: 'Sal roca profunda', nameEn: 'Deeprock Salt', fallback: 320 }],
    vendorCopper: 0,
    fallbackSale: 115000,
    noteEs: 'Peletería 250. En Forever 1 sal fabrica 2× Pellejo basto curado sin CD.',
    noteEn: 'LW 250. In Forever 1 salt crafts 2× Cured Rugged Hide with no CD.'
  },
  {
    id: 'cd-legacy-study',
    prof: 'Legado',
    nameEs: 'Estudio dedicado',
    nameEn: 'Dedicated Study',
    cdHours: 23,
    cdLabelEs: 'CD 23 h',
    cdLabelEn: '23h CD',
    icon: 'assets/iconos/legado/prof_dedicated_study.jpg',
    isEssenceAvg: true,
    essenceIds: [7076, 7078, 7080, 7082, 12803, 12808],
    noteEs: 'Bono Tecla Y (5 oficios al 300): 2 a 4 Esencias gratis cada 23 h.',
    noteEn: 'Legacy Y-perk (5 skills at 300): 2–4 free Essences every 23h.'
  }
];

// IDs extras obligatorios para que sync_forever_ah.py cubra el 100 % en los 8 reinos
export const PROFESSION_EXTRA_AH_IDS = [
  12363, 12359, 12360, 14256, 14342, 8170, 8172, 15409, 15407, 8150, 15846,
  13468, 13465, 13466, 13467, 13463, 13464, 8838, 8846, 8839, 8845, 6370, 3820,
  10620, 11370, 12365, 12809, 3860, 6037, 12644, 14047, 14046, 14155, 14156, 14227, 14341,
  15417, 15062, 15083, 15993, 15994, 15992, 15997, 4390, 4361, 18232,
  13759, 13931, 13928, 20452, 249870,
  13506, 13510, 13511, 13512, 13452, 13454, 13443, 13444, 13446, 18253, 13423, 8925,
  5634, 3387, 12645, 12643, 18262, 16204, 16203, 14344, 20725,
  7067, 7069, 17056, 7076, 7078, 7080, 7082, 12803, 12808,
  251290, 251291, 248819, 248820, 248821, 248822, 248823, 248825,
  249409, 249410, 249427, 249428, 249429, 249430, 249431, 249432,
  274030, 274273, 274274, 274275, 274276, 274387, 274388,
  279246, 279249, 279258, 279265, 279271, 279272, 254079, 252486, 273936, 273943
];

export const PROFESSIONS_CATALOG = {
  'Sastrería': {
    id: 'tailoring',
    nameEs: 'Sastrería',
    nameEn: 'Tailoring',
    tier: 'S',
    tierLabelEs: 'Tier S · Pasivo',
    tierLabelEn: 'S-Tier · Passive',
    modeEs: 'Pasivo 95 h',
    modeEn: '95h Passive',
    icon: 'assets/iconos/profesiones/prof_tailoring.jpg',
    bestPairEs: 'Alquimia o Encantamiento',
    bestPairEn: 'Alchemy or Enchanting',
    campEs: 'Estandarte de facción · Rueca · Telar (Nv. 300)',
    campEn: 'Faction Banner · Spinning Wheel · Loom (300)',
    verdictEs: 'La reina pasiva de WoW Forever: convierte 2 Telas viles baratas en Tela lunar cada 95 h (receta BoP en Vista Eterna) y encima escala con Bolsa de 16 casillas, Faltriquera sangrevil, Bolsa sin fondo y 16 piezas Tier 1 BoE.',
    verdictEn: 'Best passive gold in WoW Forever: turns 2 Felcloth into Mooncloth every 95h (BoP Everlook pattern), scaling into 16-slot bags, Felblood Soul Bag, Bottomless Bag and 16 BoE Tier 1 crafts.',
    profitable: [
      {
        nameEs: 'Tela lunar (CD 95 h)',
        nameEn: 'Mooncloth (95h CD)',
        icon: 'assets/iconos/profesiones/mat_mooncloth.jpg',
        outputId: 14342,
        outputQty: 1,
        mats: [{ id: 14256, qty: 2, labelEs: '2× Tela vil', labelEn: '2× Felcloth', fallback: 13000 }],
        vendorCopper: 0,
        fallbackSale: 350000,
        tagEs: '1 clic / 95 h',
        tagEn: '1 click / 95h',
        noteEs: 'Margen limpio enorme en los 8 reinos. Prioridad #1 para alters de enfriamiento.',
        noteEn: 'Massive net margin across all 8 realms. #1 cooldown alt priority.'
      },
      {
        nameEs: 'Bolsa de tela lunar (16 casillas)',
        nameEn: 'Mooncloth Bag (16-slot)',
        icon: 'assets/iconos/profesiones/mat_mooncloth_bag.jpg',
        outputId: 14155,
        outputQty: 1,
        mats: [
          { id: 14342, qty: 1, labelEs: '1× Tela lunar', labelEn: '1× Mooncloth', fallback: 350000 },
          { id: 14047, qty: 20, labelEs: '20× Paño rúnico', labelEn: '20× Runecloth', fallback: 500 },
          { id: 14341, qty: 1, labelEs: '1× Hilo rúnico', labelEn: '1× Rune Thread', fallback: 4400 }
        ],
        vendorCopper: 0,
        fallbackSale: 475000,
        tagEs: 'Doble piso',
        tagEn: 'Double margin',
        noteEs: 'Convierte tu Tela lunar propia en bolsa para sumar oro extra encima del enfriamiento.',
        noteEn: 'Turn your Mooncloth into a 16-slot bag to stack bonus profit.'
      },
      {
        nameEs: 'Faltriquera sangrevil (Forever)',
        nameEn: 'Felblood Soul Bag (Forever)',
        icon: 'assets/iconos/profesiones/mat_felblood_bag.jpg',
        outputId: 279271,
        outputQty: 1,
        mats: [
          { id: 14256, qty: 8, labelEs: '8× Tela vil', labelEn: '8× Felcloth', fallback: 13000 },
          { id: 14047, qty: 30, labelEs: '30× Paño rúnico', labelEn: '30× Runecloth', fallback: 500 }
        ],
        vendorCopper: 0,
        fallbackSale: 199800,
        tagEs: 'Receta 1.60',
        tagEn: '1.60 Recipe',
        noteEs: 'Nueva bolsa de almas de brujo muy demandada y sin enfriamiento.',
        noteEn: 'New high-demand warlock soul bag with no cooldown.'
      },
      {
        nameEs: 'Bolsa sin fondo (alta gama)',
        nameEn: 'Bottomless Bag (endgame)',
        icon: 'assets/iconos/profesiones/mat_bottomless_bag.jpg',
        outputId: 14156,
        outputQty: 1,
        customNetTextEs: '+100o a +121o',
        customNetTextEn: '+100g to +121g',
        customSubEs: '12× Tela lunar + 40× Paño rúnico + 2× Fragmento brillante + Escamas prístinas.',
        customSubEn: '12× Mooncloth + 40× Runecloth + 2× Large Brilliant Shard + Pristine Scales.',
        noteEs: 'Si juntas capital o telas de varios alters, es una de las mayores ganancias unitarias.',
        noteEn: 'One of the highest single-craft bag profits when batching cooldown cloth.'
      },
      {
        nameEs: 'Tier 1 de tela BoE (16 recetas)',
        nameEn: 'BoE Tier 1 Cloth (16 recipes)',
        icon: 'assets/iconos/profesiones/mat_demonheart_t1.jpg',
        outputId: 273943,
        outputQty: 1,
        customNetTextEs: '+79o a +226o',
        customNetTextEn: '+79g to +226g',
        customSubEs: 'Sets Demonheart, Manaflare y Conviction (usan Esencia maleable de la naturaleza).',
        customSubEn: 'Demonheart, Manaflare & Conviction sets (use Malleable Essence of Nature).',
        noteEs: 'Requieren capital alto pero dejan márgenes enormes al vender en Subasta.',
        noteEn: 'High crafting capital, massive auction house margins per sale.'
      }
    ],
    traps: [
      {
        nameEs: 'Bolsa de paño rúnico (14 casillas)',
        nameEn: 'Runecloth Bag (14-slot)',
        icon: 'assets/iconos/profesiones/mat_runecloth_bag.jpg',
        outputId: 14046,
        outputQty: 1,
        mats: [
          { id: 14047, qty: 25, labelEs: '25× Paño rúnico', labelEn: '25× Runecloth', fallback: 500 },
          { id: 8170, qty: 2, labelEs: '2× Cuero basto', labelEn: '2× Rugged Leather', fallback: 1150 },
          { id: 14341, qty: 1, labelEs: '1× Hilo rúnico', labelEn: '1× Rune Thread', fallback: 4400 }
        ],
        vendorCopper: 0,
        fallbackSale: 20300,
        noteEs: 'Saturada por gente subiendo Sastrería. Tras el 5 % suele empatar o perder oro.',
        noteEn: 'Flooded by leveling tailors. Often breaks even or loses gold after the 5% cut.'
      },
      {
        nameEs: 'Cajas de suministros caras (Favor ≠ Rep)',
        nameEn: 'High-Tier Supply Crates (Favor ≠ Rep)',
        icon: 'assets/iconos/profesiones/mat_supply_crate.jpg',
        customNetTextEs: '−2o a −6o / caja',
        customNetTextEn: '−2g to −6g / crate',
        customSubEs: 'Las Cajas dan Favor (0 reputación). El Favor barato sale con cajas de Aprendiz (~3p/Favor).',
        customSubEn: 'Crates give Favor only (0 rep). Cheapest Favor is Apprentice Parts (~3s/Favor).',
        noteEs: 'Para reputación usa Encargos (Craftsman Writs) y Plumas de falsificador si sale uno caro.',
        noteEn: 'Use Craftsman Writs for reputation and Forger Quills to reroll expensive writs.'
      }
    ]
  },

  'Alquimia': {
    id: 'alchemy',
    nameEs: 'Alquimia',
    nameEn: 'Alchemy',
    tier: 'S',
    tierLabelEs: 'Tier S · CD Comp.',
    tierLabelEn: 'S-Tier · Shared CD',
    modeEs: 'Reloj 23 / 47 h',
    modeEn: '23 / 47h Clock',
    icon: 'assets/iconos/profesiones/prof_alchemy.jpg',
    bestPairEs: 'Sastrería o Herboristería',
    bestPairEn: 'Tailoring or Herbalism',
    campEs: 'Pozo de maná · Fermentador · Laboratorio de alquimia (Nv. 300)',
    campEn: 'Mana Well · Fermenter · Alchemy Laboratory (300)',
    verdictEs: 'TODAS sus transmutaciones comparten un solo reloj (47 h Legionita/Arcanita, 23 h Esencias). Los frascos clásicos bajaron 33 % sus hierbas el 11 dic y vuelven a ganar justo, pero el dinero real vive en Legionita, Tierra → Vida, Frascos naturales de Hyjal y Tintes.',
    verdictEn: 'ALL transmutes share ONE timer (47h Legionite/Arcanite, 23h Essences). Classic flasks had herbs cut ~33% on Dec 11, while real profit lives in Legionite, Earth → Life, Hyjal Natural Flasks & Dyes.',
    profitable: [
      {
        nameEs: 'Transmutar: Legionita (CD 47 h)',
        nameEn: 'Transmute: Legionite (47h CD)',
        icon: 'assets/iconos/profesiones/mat_legionite_bar.jpg',
        outputId: 251290,
        outputQty: 1,
        mats: [
          { id: 251291, qty: 1, labelEs: '1× Torio pesado', labelEn: '1× Heavy Thorium', fallback: 4670 },
          { id: 248819, qty: 1, labelEs: '1× Cristal vil', labelEn: '1× Fel Crystal', fallback: 220000 }
        ],
        vendorCopper: 0,
        fallbackSale: 333300,
        tagEs: 'Nueva 1.60',
        tagEn: 'New 1.60',
        noteEs: 'Alimenta 22 recetas nuevas de Herrería e Ingeniería. Comparte reloj con Arcanita.',
        noteEn: 'Feeds 22 new BS & Engineering recipes. Shares timer with Arcanite.'
      },
      {
        nameEs: 'Transmutar: Tierra → Vida (CD 23 h)',
        nameEn: 'Transmute: Earth → Life (23h CD)',
        icon: 'assets/iconos/profesiones/mat_living_essence.jpg',
        outputId: 12803,
        outputQty: 1,
        mats: [{ id: 7076, qty: 1, labelEs: '1× Esencia tierra', labelEn: '1× Essence Earth', fallback: 14458 }],
        vendorCopper: 0,
        fallbackSale: 60000,
        tagEs: 'Reina PvE',
        tagEn: 'PvE King',
        noteEs: 'En PvE suele superar a Arcanita por día con capital mínimo. No-muerte → Agua también rinde.',
        noteEn: 'Often beats Arcanite/day on PvE realms with low capital. Undeath → Water also strong.'
      },
      {
        nameEs: 'Transmutar: Arcanita (CD 47 h)',
        nameEn: 'Transmute: Arcanite (47h CD)',
        icon: 'assets/iconos/profesiones/mat_arcanite_bar.jpg',
        outputId: 12360,
        outputQty: 1,
        mats: [
          { id: 12363, qty: 1, labelEs: '1× Cristal arcano', labelEn: '1× Arcane Crystal', fallback: 149360 },
          { id: 12359, qty: 1, labelEs: '1× Barra torio', labelEn: '1× Thorium Bar', fallback: 2121 }
        ],
        vendorCopper: 0,
        fallbackSale: 245000,
        tagEs: 'Reina PvP',
        tagEn: 'PvP King',
        noteEs: 'Más fuerte en reinos PvP donde el Cristal arcano cuesta ~10o en lugar de 15–16o.',
        noteEn: 'Strongest on PvP realms where Arcane Crystals sit around ~10g.'
      },
      {
        nameEs: 'Frasco de exactitud natural (Hyjal)',
        nameEn: 'Flask of Natural Accuracy (Hyjal)',
        icon: 'assets/iconos/profesiones/mat_natural_flask.jpg',
        outputId: 274273,
        outputQty: 1,
        mats: [
          { id: 248822, qty: 1, labelEs: '1× Loto mortal', labelEn: '1× Death Lotus', fallback: 3700 },
          { id: 248821, qty: 12, labelEs: '12× Salvia demoníaca', labelEn: '12× Demonsage', fallback: 18500 },
          { id: 13464, qty: 9, labelEs: '9× Sansam dorado', labelEn: '9× Golden Sansam', fallback: 1100 }
        ],
        vendorCopper: 6000,
        fallbackSale: 295000,
        tagEs: 'Banda Hyjal',
        tagEn: 'Hyjal Raid',
        noteEs: 'Los 4 nuevos Frascos Naturales (Exactitud, Precisión, Agresión, Presteza) ganan +0,9o a +2,7o.',
        noteEn: 'All 4 new Natural Flasks clear +0.9g to +2.7g profit per craft.'
      },
      {
        nameEs: 'Frasco de los Titanes (Receta 11 dic)',
        nameEn: 'Flask of the Titans (Dec 11 recipe)',
        icon: 'assets/iconos/profesiones/mat_flask_titans.jpg',
        outputId: 13510,
        outputQty: 1,
        mats: [
          { id: 8846, qty: 20, labelEs: '20× Gromsanguina', labelEn: '20× Gromsblood', fallback: 3526 },
          { id: 13423, qty: 6, labelEs: '6× Aceite escama pétrea', labelEn: '6× Stonescale Oil', fallback: 160 },
          { id: 13468, qty: 1, labelEs: '1× Loto negro', labelEn: '1× Black Lotus', fallback: 81049 },
          { id: 8925, qty: 1, labelEs: '1× Vial cristal', labelEn: '1× Crystal Vial', fallback: 458 }
        ],
        vendorCopper: 0,
        fallbackSale: 168400,
        tagEs: 'Ajuste 11 dic',
        tagEn: 'Dec 11 fix',
        noteEs: 'Ya NO pide 30 hierbas: con 20 Gromsanguina vuelve a dejar margen verde ajustado.',
        noteEn: 'No longer takes 30 herbs: at 20 Gromsblood it flips slightly green again.'
      },
      {
        nameEs: 'Tintes y Ácido sulfúrico (200 recetas)',
        nameEn: 'Dyes & Sulfuric Acid (~200 recipes)',
        icon: 'assets/iconos/profesiones/mat_viridian_dye.jpg',
        outputId: 249431,
        outputQty: 1,
        customNetTextEs: 'Alta demanda',
        customNetTextEn: 'High demand',
        customSubEs: 'Cerúleo, Magenta, Viridiano y Ácido sulfúrico sostienen casi 200 recetas nuevas.',
        customSubEn: 'Cerulean, Magenta, Viridian dyes & Sulfuric Acid supply ~200 new recipes.',
        noteEs: 'Rápida rotación diaria mientras subes y farmear para otros oficios.',
        noteEn: 'Fast daily turnover supplying Tailoring, BS, Engineering & Enchanting.'
      }
    ],
    traps: [
      {
        nameEs: 'Transmutar: Vida → Tierra (Inversa)',
        nameEn: 'Transmute: Life → Earth (Reverse)',
        icon: 'assets/iconos/profesiones/mat_transmute_reverse.jpg',
        outputId: 7076,
        outputQty: 1,
        mats: [{ id: 12803, qty: 1, labelEs: '1× Esencia viva', labelEn: '1× Living Essence', fallback: 60000 }],
        vendorCopper: 0,
        fallbackSale: 14244,
        noteEs: '¡Doble castigo! Pierdes casi 5o al instante Y bloqueas el reloj compartido de 23 h.',
        noteEn: 'Double loss! Burns ~5g instantly AND locks your shared 23h transmute timer.'
      },
      {
        nameEs: 'Poción de Maná Mayor (Receta Forever)',
        nameEn: 'Major Mana Potion (Forever)',
        icon: 'assets/iconos/profesiones/mat_major_mana.jpg',
        outputId: 13444,
        outputQty: 1,
        mats: [
          { id: 13463, qty: 2, labelEs: '2× Sueñohojas', labelEn: '2× Dreamfoil', fallback: 3905 },
          { id: 13467, qty: 1, labelEs: '1× Setelo', labelEn: '1× Icecap', fallback: 1289 },
          { id: 8925, qty: 1, labelEs: '1× Vial cristal', labelEn: '1× Crystal Vial', fallback: 458 }
        ],
        vendorCopper: 0,
        fallbackSale: 9992,
        noteEs: 'Tras duplicar el drop de pociones de maná (17 dic), fabricarlas comprando hierbas pierde oro.',
        noteEn: 'After doubled mana-potion mob drops (Dec 17), crafting them loses gold.'
      },
      {
        nameEs: 'Poción de Rejuvenecimiento Mayor',
        nameEn: 'Major Rejuvenation Potion',
        icon: 'assets/iconos/profesiones/mat_major_rejuv.jpg',
        outputId: 18253,
        outputQty: 1,
        customNetTextEs: 'En rojo AH',
        customNetTextEn: 'Negative AH',
        customSubEs: 'Suele perder ~1,3o frente a vender las hierbas sueltas. (Curación estándar pasó a 1.os Aux.).',
        customSubEn: 'Often loses ~1.3g vs raw herbs. (Standard Healing Potions moved to First Aid).',
        noteEs: 'Evítala si compras materiales en Subasta.',
        noteEn: 'Skip crafting it with Auction House herbs.'
      }
    ]
  },

  'Ingeniería': {
    id: 'engineering',
    nameEs: 'Ingeniería',
    nameEn: 'Engineering',
    tier: 'S',
    tierLabelEs: 'Tier S · #1 Vol.',
    tierLabelEn: 'S-Tier · #1 Vol.',
    modeEs: '+816K o / día',
    modeEn: '816K g / day',
    icon: 'assets/iconos/profesiones/prof_engineering.jpg',
    bestPairEs: 'Minería (ahorras Torio pesado)',
    bestPairEn: 'Mining (supply Heavy Thorium)',
    campEs: 'Robot de reactivos · Robot de reparación · Banco del anarquista (Nv. 300)',
    campEn: 'Reagent Bot · Repair Bot · Anarchist Workbench (300)',
    verdictEs: '¡Mito desmentido en 1.60.1! NO da "0 oro": es la #1 en volumen diario de oro de toda la Subasta (+816.000o/día) gracias a las nuevas Flechas pluma presto (×200), Disparo golpe presto (×200), Mira SAF-T, Transportadores y Papel de lija.',
    verdictEn: 'Myth busted in 1.60.1! Engineering is #1 in daily AH crafting gold volume (816,000g+/day) via Swiftfeather Arrow (×200), Swiftstrike Shot (×200), SAF-T Scopes, Transporters & Sandpaper.',
    profitable: [
      {
        nameEs: 'Flecha pluma presto (lote ×200)',
        nameEn: 'Swiftfeather Arrow (×200 batch)',
        icon: 'assets/iconos/profesiones/mat_swiftfeather_arrow.jpg',
        outputId: 274387,
        outputQty: 200,
        mats: [
          { id: 251291, qty: 8, labelEs: '8× Torio pesado', labelEn: '8× Heavy Thorium', fallback: 4670 },
          { id: 17056, qty: 5, labelEs: '5× Pluma ligera', labelEn: '5× Light Feather', fallback: 120 },
          { id: 7069, qty: 1, labelEs: '1× Aire elemental', labelEn: '1× Elemental Air', fallback: 17900 }
        ],
        vendorCopper: 0,
        fallbackSale: 337,
        tagEs: '399K / 24 h',
        tagEn: '399K / 24h',
        noteEs: 'La receta más vendida y rentable en volumen de todo WoW Forever.',
        noteEn: 'Top-selling profitable craft by daily volume across all of WoW Forever.'
      },
      {
        nameEs: 'Disparo golpe presto (lote ×200)',
        nameEn: 'Swiftstrike Shot (×200 batch)',
        icon: 'assets/iconos/profesiones/mat_swiftstrike_shot.jpg',
        outputId: 274388,
        outputQty: 200,
        mats: [
          { id: 251291, qty: 8, labelEs: '8× Torio pesado', labelEn: '8× Heavy Thorium', fallback: 4670 },
          { id: 12365, qty: 8, labelEs: '8× Piedra densa', labelEn: '8× Dense Stone', fallback: 524 },
          { id: 7067, qty: 1, labelEs: '1× Tierra elemental', labelEn: '1× Elemental Earth', fallback: 12065 }
        ],
        vendorCopper: 0,
        fallbackSale: 299,
        tagEs: '142K / 24 h',
        tagEn: '142K / 24h',
        noteEs: 'Mismo dominio para cazadores con armas de fuego (y Proyectiles de torio +622K/día).',
        noteEn: 'Same hunter endgame demand for guns (plus Thorium Shells 622K/day).'
      },
      {
        nameEs: 'Mira de ultraprecisión SAF-T',
        nameEn: 'SAF-T Ultra Precision Scope',
        icon: 'assets/iconos/profesiones/mat_saft_scope.jpg',
        outputId: 279272,
        outputQty: 1,
        mats: [
          { id: 251290, qty: 1, labelEs: '1× Barra legionita', labelEn: '1× Legionite Bar', fallback: 333300 },
          { id: 251291, qty: 12, labelEs: '12× Torio pesado', labelEn: '12× Heavy Thorium', fallback: 4670 }
        ],
        vendorCopper: 0,
        fallbackSale: 509999,
        tagEs: '+10o / mira',
        tagEn: '+10g / scope',
        noteEs: 'Margen limpio de ~10o con demanda real de banda (140 vendidas/24 h).',
        noteEn: 'Clean ~10g margin driven by steady raid demand (140 sold/24h).'
      },
      {
        nameEs: 'Robot de reparación 74A',
        nameEn: 'Field Repair Bot 74A',
        icon: 'assets/iconos/profesiones/mat_repair_bot.jpg',
        outputId: 18232,
        outputQty: 1,
        customNetTextEs: '+1,5o + Utilidad',
        customNetTextEn: '+1.5g + Utility',
        customSubEs: 'Vende ~148/día y además te salva raids enteras y PvP.',
        customSubEn: 'Moves ~148/day plus saves raid nights and dominates PvP.',
        noteEs: 'Suma también el Transportador de Cima Hyjal y Ripper de Vista Eterna.',
        noteEn: 'Add Mt. Hyjal Transporter & Everlook Ripper for bigger flips.'
      },
      {
        nameEs: 'Papel de lija (Forever)',
        nameEn: 'Sandpaper (Forever)',
        icon: 'assets/iconos/profesiones/mat_sandpaper.jpg',
        outputId: 249432,
        outputQty: 1,
        customNetTextEs: '3.400 / 24 h',
        customNetTextEn: '3,400 / 24h',
        customSubEs: 'Requerido en 25 recetas nuevas de Herrería. Rotación rapidísima.',
        customSubEn: 'Required by 25 new Blacksmithing recipes. Fast turnover.',
        noteEs: 'De los mejores reactivos intermedios nuevos del parche.',
        noteEn: 'One of the steadiest new intermediate reagents in 1.60.1.'
      }
    ],
    traps: [
      {
        nameEs: 'Granada de hierro (lote ×3)',
        nameEn: 'Iron Grenade (×3 batch)',
        icon: 'assets/iconos/profesiones/mat_iron_grenade.jpg',
        outputId: 4390,
        outputQty: 3,
        customNetTextEs: '−87c / lote ×3',
        customNetTextEn: '−87c / ×3 batch',
        customSubEs: 'Inundada por gente subiendo Ingeniería entre 175 y 205.',
        customSubEn: 'Oversupplied by players leveling Engineering through 175–205.',
        noteEs: 'Fabricarla para ti es genial; venderla en Subasta pierde monedas.',
        noteEn: 'Great for personal use; loses copper selling on AH.'
      },
      {
        nameEs: 'Tubo de cobre (saturación baja)',
        nameEn: 'Copper Tube (low-tier flood)',
        icon: 'assets/iconos/profesiones/mat_copper_tube.jpg',
        outputId: 4361,
        outputQty: 1,
        customNetTextEs: '−1,3p / ud.',
        customNetTextEn: '−1.3s / unit',
        customSubEs: '2× Barra de cobre + Fundente cuestan más que el tubo terminado en AH.',
        customSubEn: '2× Copper Bar + Flux cost more than the finished tube sells for.',
        noteEs: 'Usa tus propios tubos para subir o compra los baratos de la Subasta.',
        noteEn: 'Buy cheap AH tubes to level rather than listing your own.'
      }
    ]
  },

  'Encantamiento': {
    id: 'enchanting',
    nameEs: 'Encantamiento',
    nameEn: 'Enchanting',
    tier: 'S',
    tierLabelEs: 'Tier S · Monopolio',
    tierLabelEn: 'S-Tier · Monopoly',
    modeEs: '0 % /2 + Bandas',
    modeEn: '0% /2 + Raids',
    icon: 'assets/iconos/profesiones/prof_enchanting.jpg',
    bestPairEs: 'Sastrería o Alquimia',
    bestPairEn: 'Tailoring or Alchemy',
    campEs: 'Laúd encantado · Desguazador arcano · Forja arcana (Nv. 300)',
    campEn: 'Enchanted Lute · Arcane Salvager · Arcane Forge (300)',
    verdictEs: 'Triple ventaja en 1.60.1: cobra 0 % de comisión en /2 Comercio, fabrica Reliquias/Bastones BoE (+70o a +92o) y tiene el monopolio exclusivo de Esencia maleable de la naturaleza (~74o c/u), pedida en 97 recetas Tier 1 BoE.',
    verdictEn: 'Triple edge in 1.60.1: 0% cut via /2 Trade, crafts BoE Relics/Staves (+70g to +92g), and holds the exclusive monopoly on Malleable Essence of Nature (~74g each, needed by 97 BoE Tier 1 crafts).',
    profitable: [
      {
        nameEs: 'Esencia maleable de la naturaleza (Monopolio)',
        nameEn: 'Malleable Essence of Nature (Monopoly)',
        icon: 'assets/iconos/profesiones/mat_malleable_nature.jpg',
        outputId: 274030,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 739800,
        tagEs: '97 recetas T1',
        tagEn: '97 T1 recipes',
        noteEs: 'Cualquiera desencanta equipo normal con 0 puntos, pero SOLO un Encantador saca esto del botín de Hyjal y Barrow Deeps.',
        noteEn: 'Anyone DEs normal BoP with 0 skill, but ONLY Enchanters get this from Hyjal/Barrow Deeps raid loot.'
      },
      {
        nameEs: 'Antorcha de Luz (Bastón BoE)',
        nameEn: 'Torch of Light (BoE Staff)',
        icon: 'assets/iconos/profesiones/mat_torch_of_light.jpg',
        outputId: 279246,
        outputQty: 1,
        customNetTextEs: '+91o margen',
        customNetTextEn: '+91g margin',
        customSubEs: 'Nuevo craft de Encantamiento vendible en Subasta.',
        customSubEn: 'New Enchanting craft sellable on Auction House.',
        noteEs: 'Escala junto con las nuevas varitas, orbes y encantamientos por /2 Comercio.',
        noteEn: 'Stacks cleanly on top of 0%-cut /2 Trade enchanting tips.'
      },
      {
        nameEs: 'Tótem de urgencia (Reliquia BoE)',
        nameEn: 'Totem of Urgency (BoE Relic)',
        icon: 'assets/iconos/profesiones/mat_totem_urgency.jpg',
        outputId: 279249,
        outputQty: 1,
        customNetTextEs: '+92o margen',
        customNetTextEn: '+92g margin',
        customSubEs: 'También Idol of the Ursine Twins (+79o) y Libram of Infusion (+69o).',
        customSubEn: 'Also Idol of the Ursine Twins (+79g) & Libram of Infusion (+69g).',
        noteEs: 'Pide inversión alta pero mueve márgenes altísimos sin competencia masiva.',
        noteEn: 'High ticket relic slot with fat profit margins.'
      },
      {
        nameEs: 'Esencia eterna superior (DE)',
        nameEn: 'Greater Eternal Essence (DE)',
        icon: 'assets/iconos/profesiones/mat_eternal_essence.jpg',
        outputId: 16203,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 32300,
        tagEs: 'Demanda raid',
        tagEn: 'Raid demand',
        noteEs: 'Sube cada reset de banda cuando los jugadores cambian armas.',
        noteEn: 'Spikes every reset when raiders upgrade weapons.'
      },
      {
        nameEs: 'Fragmento brillante grande (DE Azules)',
        nameEn: 'Large Brilliant Shard (Blue DE)',
        icon: 'assets/iconos/profesiones/mat_brilliant_shard.jpg',
        outputId: 14344,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 22700,
        tagEs: 'Mazmorras 55+',
        tagEn: '55+ Dungeons',
        noteEs: 'Sólido en botín sobrante de mazmorras y armas azules.',
        noteEn: 'Reliable payout on spare dungeon blues.'
      }
    ],
    traps: [
      {
        nameEs: 'Comprar verdes caros a ciegas en AH',
        nameEn: 'Blindly buying AH greens to DE',
        icon: 'assets/iconos/profesiones/mat_illusion_dust.jpg',
        customNetTextEs: 'Margen negativo',
        customNetTextEn: 'Negative margin',
        customSubEs: 'Los addons ya ajustan verdes al valor del Polvo de ilusión −5 %.',
        customSubEn: 'AH addons already floor greens to Illusion Dust value.',
        noteEs: 'Desencanta tu botín propio o gangas verificadas bajo coste.',
        noteEn: 'Only DE your own drops or verified underpriced snipes.'
      }
    ]
  },

  'Minería': {
    id: 'mining',
    nameEs: 'Minería',
    nameEn: 'Mining',
    tier: 'S',
    tierLabelEs: 'Tier S · Activo',
    tierLabelEn: 'S-Tier · Active',
    modeEs: 'Activo / Hora',
    modeEn: 'Active / Hour',
    icon: 'assets/iconos/profesiones/prof_mining.jpg',
    bestPairEs: 'Herboristería (Doble recolección)',
    bestPairEn: 'Herbalism (Double gather)',
    campEs: 'Torio pesado (Hyjal) + Cosecha abundante 5/5 (+100 % raros)',
    campEn: 'Heavy Thorium (Hyjal) + Bountiful Harvest 5/5 (+100% rares)',
    verdictEs: 'La mejor recolección pura por golpe de pico: suma el nuevo Cristal vil (~22o en Cima Hyjal) al Cristal arcano (10o–16o), y Cosecha abundante 5/5 duplica todos los hallazgos raros.',
    verdictEn: 'Top steady ore gatherer: adds new Fel Crystal (~22g in Hyjal) alongside Arcane Crystal (10g–16g), both doubled by Bountiful Harvest 5/5.',
    profitable: [
      {
        nameEs: 'Cristal vil (Torio pesado · Hyjal)',
        nameEn: 'Fel Crystal (Heavy Thorium · Hyjal)',
        icon: 'assets/iconos/profesiones/mat_fel_crystal.jpg',
        outputId: 248819,
        outputQty: 1,
        legacyFactor: 2.0,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 220000,
        tagEs: 'Nuevo 1.60',
        tagEn: 'New 1.60',
        noteEs: 'Requerido en Transmutar: Legionita y encantamientos altos. Multiplicado ×2 con Legado.',
        noteEn: 'Used in Transmute: Legionite & high-end enchants. Doubled with Legacy perk.'
      },
      {
        nameEs: 'Cristal arcano (Torio rico)',
        nameEn: 'Arcane Crystal (Rich Thorium)',
        icon: 'assets/iconos/profesiones/mat_arcane_crystal.jpg',
        outputId: 12363,
        outputQty: 1,
        legacyFactor: 2.0,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 149360,
        tagEs: 'Raro ×2 Legado',
        tagEn: '2× Rare Legacy',
        noteEs: 'Mantiene un suelo altísimo en reinos PvE (15o+) y sólido en PvP (~10o).',
        noteEn: 'Strong floor on PvE realms (15g+) and steady on PvP (~10g).'
      },
      {
        nameEs: 'Mena de hierro negro (demanda alta)',
        nameEn: 'Dark Iron Ore (high demand)',
        icon: 'assets/iconos/profesiones/mat_dark_iron_ore.jpg',
        outputId: 11370,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 6000,
        tagEs: '11K o / día',
        tagEn: '11K g / day',
        noteEs: 'Se vende rapidísimo para reflectores de Ingeniería y equipo de resistencia.',
        noteEn: 'Sells quickly for Engineering reflectors and resistance crafts.'
      }
    ],
    traps: [
      {
        nameEs: 'Subir Minería por Puntos de Legado',
        nameEn: 'Leveling Mining for Legacy Pts',
        icon: 'assets/iconos/profesiones/mat_legacy_mining_trap.jpg',
        customNetTextEs: '0 Puntos Legado',
        customNetTextEn: '0 Legacy Pts',
        customSubEs: 'Las 3 profesiones de recolección dan 0 puntos en la Ventana Y.',
        customSubEn: 'All 3 gathering professions grant 0 Legacy Points in Window Y.',
        noteEs: 'Súbela por oro puro o materiales, nunca buscando los 18 puntos de oficio.',
        noteEn: 'Level it purely for gold or mats, not tradeskill Legacy points.'
      }
    ]
  },

  'Herboristería': {
    id: 'herbalism',
    nameEs: 'Herboristería',
    nameEn: 'Herbalism',
    tier: 'A',
    tierLabelEs: 'Tier A · Hyjal',
    tierLabelEn: 'A-Tier · Hyjal',
    modeEs: 'Activo / Hora',
    modeEn: 'Active / Hour',
    icon: 'assets/iconos/profesiones/prof_herbalism.jpg',
    bestPairEs: 'Minería o Alquimia',
    bestPairEn: 'Mining or Alchemy',
    campEs: 'Hyjal (Salvia demoníaca / Yeguahoja) + 1–3 % Loto negro extra',
    campEn: 'Hyjal (Demonsage / Marefoil) + 1–3% extra Black Lotus',
    verdictEs: 'Tras el doble nodo del 17 dic, la Salvia argenta se hundió. Pero en 1.60.1 las nuevas hierbas de Hyjal — Salvia demoníaca (~1,9o) y Yeguahoja (~1,7o) — junto a Sueñohojas y el bonus de Loto negro mueven más de 134.000o/día.',
    verdictEn: 'Dec 17 doubled nodes crashed Silversage, yet Hyjal herbs Demonsage (~1.9g) & Marefoil (~1.7g) plus Dreamfoil and bonus Black Lotus move 134,000g+/day.',
    profitable: [
      {
        nameEs: 'Loto negro (1–3 % bonus en nodos altos)',
        nameEn: 'Black Lotus (1–3% high-node bonus)',
        icon: 'assets/iconos/profesiones/mat_black_lotus.jpg',
        outputId: 13468,
        outputQty: 1,
        legacyFactor: 2.0,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 81049,
        tagEs: '24K o / día',
        tagEn: '24K g / day',
        noteEs: 'Cualquier hierba alta puede darte un Loto extra; Cosecha abundante 5/5 duplica la lotería.',
        noteEn: 'High-level herbs can drop bonus Lotus; Bountiful Harvest 5/5 doubles procs.'
      },
      {
        nameEs: 'Salvia demoníaca (Hyjal)',
        nameEn: 'Demonsage (Hyjal)',
        icon: 'assets/iconos/profesiones/mat_demonsage.jpg',
        outputId: 248821,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 18500,
        tagEs: '20K o / día',
        tagEn: '20K g / day',
        noteEs: 'La hierba nueva más rentable: pedida en masa para los Frascos Naturales.',
        noteEn: 'Top new Forever herb feeding Hyjal Natural Flasks.'
      },
      {
        nameEs: 'Yeguahoja (Hyjal)',
        nameEn: 'Marefoil (Hyjal)',
        icon: 'assets/iconos/profesiones/mat_marefoil.jpg',
        outputId: 248823,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 17300,
        tagEs: '9K o / día',
        tagEn: '9K g / day',
        noteEs: 'Alimenta Precisión y Presteza natural; precio estable cerca de 1,7o c/u.',
        noteEn: 'Feeds Natural Precision & Swiftness flasks around ~1.7g each.'
      },
      {
        nameEs: 'Sueñohojas (la clásica más firme)',
        nameEn: 'Dreamfoil (top classic herb)',
        icon: 'assets/iconos/profesiones/mat_dreamfoil.jpg',
        outputId: 13463,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 3905,
        tagEs: '56K uds / 24 h',
        tagEn: '56K sold / 24h',
        noteEs: 'Liquidez inmediata: mejor venderla cruda que en Pociones de Maná.',
        noteEn: 'Instant liquidity: better sold raw than crafted into Mana Potions.'
      }
    ],
    traps: [
      {
        nameEs: 'Salvia argenta (sobreoferta)',
        nameEn: 'Mountain Silversage (oversupply)',
        icon: 'assets/iconos/profesiones/mat_silversage.jpg',
        outputId: 13465,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 400,
        customNetTextEs: 'Precio desplomado',
        customNetTextEn: 'Crashed price',
        customSubEs: 'El doble rendimiento del 17 dic inundó por completo su stock en Subasta.',
        customSubEn: 'The Dec 17 doubled node yield flooded AH supply.',
        noteEs: 'Ignora rutas centradas en Salvia argenta; prioriza Hyjal, Sueñohojas y Gromsanguina.',
        noteEn: 'Skip Silversage loops; focus on Hyjal herbs, Dreamfoil & Gromsblood.'
      }
    ]
  },

  'Peletería': {
    id: 'leatherworking',
    nameEs: 'Peletería',
    nameEn: 'Leatherworking',
    tier: 'A',
    tierLabelEs: 'Tier A · 1.60 Real',
    tierLabelEn: 'A-Tier · Real 1.60',
    modeEs: 'Sal ×2 + DE 0',
    modeEn: 'Salt ×2 + DE 0',
    icon: 'assets/iconos/profesiones/prof_leatherworking.jpg',
    bestPairEs: 'Desuello (subida) o Alter de Salero',
    bestPairEn: 'Skinning (leveling) or Salt alt',
    campEs: 'Tienda de campaña · Bastidor de curtido · Máquina de coser (Nv. 300)',
    campEn: 'Camp Tent · Tanning Rack · Sewing Machine (300)',
    verdictEs: '¡Ojo con mitos viejos de 2019! En Forever 1.60.1 una Sal refinada fabrica 2× Pellejo basto curado sin CD (y alimenta 52 recetas nuevas). Brilla con Salero (71 h), Refuerzo de cuero salvaje, Shuffle BoP → Cristal de nexo (0 Encantamiento) y 36 piezas Tier 1 BoE.',
    verdictEn: 'Ignore 2019 myths! In Forever 1.60.1, 1 Refined Salt crafts 2× Cured Rugged Hide with no CD (feeding 52 recipes). Shines via Salt Shaker (71h), Wild Leather Kit, 0-skill DE → Nexus Crystal & 36 BoE Tier 1 crafts.',
    profitable: [
      {
        nameEs: 'Salero → Sal refinada (CD 71 h)',
        nameEn: 'Salt Shaker → Refined Salt (71h CD)',
        icon: 'assets/iconos/profesiones/mat_salt_shaker.jpg',
        outputId: 15409,
        outputQty: 1,
        mats: [{ id: 8150, qty: 1, labelEs: '1× Sal roca profunda', labelEn: '1× Deeprock Salt', fallback: 320 }],
        vendorCopper: 0,
        fallbackSale: 115000,
        tagEs: '1 clic / 71 h',
        tagEn: '1 click / 71h',
        noteEs: 'Peletería 250. Deja ~8o a 11o limpios cada 3 días con coste mínimo.',
        noteEn: 'LW 250. Clears ~8g–11g profit every 3 days with minimal input cost.'
      },
      {
        nameEs: 'Pellejo basto curado (Forever hace ×2)',
        nameEn: 'Cured Rugged Hide (crafts ×2)',
        icon: 'assets/iconos/profesiones/mat_cured_hide.jpg',
        outputId: 15407,
        outputQty: 2,
        mats: [
          { id: 15409, qty: 1, labelEs: '1× Sal refinada', labelEn: '1× Refined Salt', fallback: 115000 },
          { id: 8172, qty: 1, labelEs: '1× Pellejo basto', labelEn: '1× Rugged Hide', fallback: 500 }
        ],
        vendorCopper: 0,
        fallbackSale: 62000,
        tagEs: '×2 por clic',
        tagEn: '×2 per click',
        noteEs: '¡NO pierde 5o! Al fabricar 2 unidades sin CD suele empatar o sumar ganancia extra y abastece 52 recetas.',
        noteEn: 'Does NOT lose 5g! Making 2 per craft with no CD breaks even or profits and feeds 52 recipes.'
      },
      {
        nameEs: 'Refuerzo de armadura salvaje',
        nameEn: 'Wild Leather Armor Kit',
        icon: 'assets/iconos/profesiones/mat_wild_armor_kit.jpg',
        outputId: 279258,
        outputQty: 1,
        mats: [
          { id: 248825, qty: 22, labelEs: '22× Cuero vil', labelEn: '22× Fel Leather', fallback: 2630 },
          { id: 14341, qty: 3, labelEs: '3× Hilo rúnico', labelEn: '3× Rune Thread', fallback: 4400 }
        ],
        vendorCopper: 0,
        fallbackSale: 95060,
        tagEs: '1.562 / 24 h',
        tagEn: '1,562 / 24h',
        noteEs: 'Mejor venta diaria constante de Peletería en 1.60.1 (~1,8o limpios por kit).',
        noteEn: 'Steadiest daily LW craft in 1.60.1 (~1.8g profit per kit).'
      },
      {
        nameEs: 'Yelmo oso de guerra → DE Nexo (0 Encant.)',
        nameEn: 'Warbear Helm → Nexus DE (0 Ench.)',
        icon: 'assets/iconos/profesiones/mat_warbear_helm.jpg',
        outputId: 20725,
        outputQty: 1,
        customNetTextEs: '+18o a +20o',
        customNetTextEn: '+18g to +20g',
        customSubEs: 'En Forever cualquiera desencanta BoP con 0 habilidad (1–2× Cristal de nexo).',
        customSubEn: 'In Forever anyone DEs BoP crafts with 0 Enchanting skill (1–2× Nexus Crystal).',
        noteEs: 'También aplica a Leotardos pluma de hierro (~18,3o medios por pieza).',
        noteEn: 'Also works with Ironfeather Leggings (~18.3g avg profit).'
      },
      {
        nameEs: 'Tier 1 cuero/malla BoE (36 recetas)',
        nameEn: 'BoE Tier 1 Leather/Mail (36 recipes)',
        icon: 'assets/iconos/profesiones/mat_spiritcaller_t1.jpg',
        outputId: 273936,
        outputQty: 1,
        customNetTextEs: '+114o a +546o',
        customNetTextEn: '+114g to +546g',
        customSubEs: 'Sets Spiritcaller, Grovekeeper, Grimstitch y Wildstalker.',
        customSubEn: 'Spiritcaller, Grovekeeper, Grimstitch & Wildstalker sets.',
        noteEs: 'Demosaurio también cambió receta (14 cueros + 1 pellejo) y ronda +1,6o.',
        noteEn: 'Devilsaur also changed reagents (14 leather + 1 hide) and clears ~+1.6g.'
      }
    ],
    traps: [
      {
        nameEs: 'Cinta de cuero maligno (saturada)',
        nameEn: 'Wicked Leather Headband (flood)',
        icon: 'assets/iconos/profesiones/mat_wicked_headband.jpg',
        outputId: 15083,
        outputQty: 1,
        mats: [{ id: 8170, qty: 12, labelEs: '12× Cuero basto', labelEn: '12× Rugged Leather', fallback: 1150 }],
        vendorCopper: 5000,
        fallbackSale: 10500,
        noteEs: 'El cuero basto y los hilos cuestan más que la pieza terminada en la subasta.',
        noteEn: 'Raw leather plus thread costs more than the finished item sells for.'
      },
      {
        nameEs: 'Patrones de equipo con Favor (son BoP)',
        nameEn: 'Favor Gear Patterns (BoP trap)',
        icon: 'assets/iconos/profesiones/mat_bop_pattern_trap.jpg',
        customNetTextEs: 'NO vendible',
        customNetTextEn: 'NOT sellable',
        customSubEs: 'Casi todos los patrones de 30–90 Favor crean piezas ligadas al recoger.',
        customSubEn: 'Most 30–90 Favor gear patterns craft Bind-on-Pickup items.',
        noteEs: 'No gastes tu Favor esperando revender esas piezas en Subasta.',
        noteEn: 'Do not spend Favor expecting to resell crafted leveling gear on AH.'
      }
    ]
  },

  'Herrería': {
    id: 'blacksmithing',
    nameEs: 'Herrería',
    nameEn: 'Blacksmithing',
    tier: 'B',
    tierLabelEs: 'Tier B · Cara/T1',
    tierLabelEn: 'B-Tier · Costly/T1',
    modeEs: 'Nicho / Tier 1',
    modeEn: 'Niche / Tier 1',
    icon: 'assets/iconos/profesiones/prof_blacksmithing.jpg',
    bestPairEs: 'Minería',
    bestPairEn: 'Mining',
    campEs: 'Rueda de afilar · Yunque portátil · Forja maestra (Nv. 300)',
    campEn: 'Sharpening Wheel · Anvil · Master Forge (300)',
    verdictEs: 'La 2.ª más cara de subir (~350o y 185 recetas grises 25 puntos antes). Consumibles bajos como Piedra de peso densa pierden oro, pero a 300 paga con Piedra de afilar elemental, Espolón de torio y Placas Tier 1 BoE (+156o a +202o).',
    verdictEn: '2nd priciest to level (~350g, 185 recipes turn gray 25 pts early). Low consumables lose gold, yet 300 shines with Elemental Sharpening Stone, Shield Spikes & BoE Tier 1 Plate (+156g to +202g).',
    profitable: [
      {
        nameEs: 'Piedra de afilar elemental',
        nameEn: 'Elemental Sharpening Stone',
        icon: 'assets/iconos/profesiones/mat_elem_stone.jpg',
        outputId: 18262,
        outputQty: 1,
        customNetTextEs: '+0,94o · 4,4K/d',
        customNetTextEn: '+0.94g · 4.4K/d',
        customSubEs: 'Demanda permanente de Guerreros y Pícaros en banda.',
        customSubEn: 'Constant raid demand from Warriors & Rogues.',
        noteEs: 'Mueve más de 4.100o/día solo en beneficio neto.',
        noteEn: 'Clears 4,100g+/day in profit on high-pop realms.'
      },
      {
        nameEs: 'Espolón para escudo de torio',
        nameEn: 'Thorium Shield Spike',
        icon: 'assets/iconos/profesiones/mat_shield_spike.jpg',
        outputId: 12645,
        outputQty: 1,
        mats: [
          { id: 12359, qty: 4, labelEs: '4× Barra torio', labelEn: '4× Thorium Bar', fallback: 2121 },
          { id: 12365, qty: 16, labelEs: '16× Piedra densa', labelEn: '16× Dense Stone', fallback: 524 },
          { id: 7076, qty: 2, labelEs: '2× Esencia tierra', labelEn: '2× Essence Earth', fallback: 14458 }
        ],
        vendorCopper: 0,
        fallbackSale: 61555,
        tagEs: 'Tanques / PvP',
        tagEn: 'Tanks / PvP',
        noteEs: 'Margen limpio sostenido gracias a tanques subiendo y equipándose.',
        noteEn: 'Steady net margin from tank shield upgrades.'
      },
      {
        nameEs: 'Placas Tier 1 BoE / Musleras azerotio',
        nameEn: 'BoE Tier 1 Plate / Azerothium Legs',
        icon: 'assets/iconos/profesiones/mat_boe_t1_plate.jpg',
        outputId: 279265,
        outputQty: 1,
        customNetTextEs: '+156o a +202o',
        customNetTextEn: '+156g to +202g',
        customSubEs: 'Sets Gloria (Guerrero) y Justicia (Paladín) con Esencia maleable.',
        customSubEn: 'Glory (Warrior) & Justice (Paladin) BoE sets via Malleable Essence.',
        noteEs: '20 recetas BoE Tier 1 sostienen el endgame de Herrería.',
        noteEn: '20 BoE Tier 1 patterns carry endgame Blacksmithing profit.'
      }
    ],
    traps: [
      {
        nameEs: 'Piedra de peso densa',
        nameEn: 'Dense Weightstone',
        icon: 'assets/iconos/profesiones/mat_weightstone.jpg',
        outputId: 12643,
        outputQty: 1,
        mats: [
          { id: 12365, qty: 1, labelEs: '1× Piedra densa', labelEn: '1× Dense Stone', fallback: 524 },
          { id: 14047, qty: 1, labelEs: '1× Paño rúnico', labelEn: '1× Runecloth', fallback: 500 }
        ],
        vendorCopper: 0,
        fallbackSale: 806,
        noteEs: 'Margen negativo constante: vende la Piedra densa y el Paño rúnico sueltos.',
        noteEn: 'Consistently negative: sell Dense Stone and Runecloth raw.'
      }
    ]
  },

  'Desuello': {
    id: 'skinning',
    nameEs: 'Desuello',
    nameEn: 'Skinning',
    tier: 'B',
    tierLabelEs: 'Tier B · Hyjal',
    tierLabelEn: 'B-Tier · Hyjal',
    modeEs: 'Cero Inversión',
    modeEn: 'Zero Cost',
    icon: 'assets/iconos/profesiones/prof_skinning.jpg',
    bestPairEs: 'Minería o Herboristería',
    bestPairEn: 'Mining or Herbalism',
    campEs: 'Escama prístina + Cuero vil (Cima Hyjal) + Cosecha abundante 5/5',
    campEn: 'Pristine Scale + Fel Leather (Mt. Hyjal) + Bountiful Harvest 5/5',
    verdictEs: 'Sólida subiendo 1–60 con cero inversión. Al 60 olvida el mito del Cuero de demosaurio (< 1o): hoy el oro real sale de la nueva Escama prístina (~1,9o c/u) y el Cuero vil en Cima Hyjal.',
    verdictEn: 'Zero-cost leveling gold 1–60. At 60 skip Devilsaur (< 1g): real money comes from new Pristine Scale (~1.9g each) and Mount Hyjal Fel Leather.',
    profitable: [
      {
        nameEs: 'Escama prístina (Forever)',
        nameEn: 'Pristine Scale (Forever)',
        icon: 'assets/iconos/profesiones/mat_pristine_scale.jpg',
        outputId: 249429,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 19076,
        tagEs: '7K o / día',
        tagEn: '7K g / day',
        noteEs: 'Requerida en Bolsa sin fondo, armaduras 60 y equipo de resistencia.',
        noteEn: 'Needed for Bottomless Bag, level 60 armor & raid crafts.'
      },
      {
        nameEs: 'Cuero basto (flujo constante)',
        nameEn: 'Rugged Leather (steady flow)',
        icon: 'assets/iconos/profesiones/mat_rugged_leather.jpg',
        outputId: 8170,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 1147,
        tagEs: 'Rápido 1–60',
        tagEn: 'Fast 1–60',
        noteEs: 'Liquidez inmediata vendiendo pilas grandes a peleteros y sastres.',
        noteEn: 'Fast bulk turnover to leveling crafters.'
      }
    ],
    traps: [
      {
        nameEs: 'Cuero de demosaurio (mito 2019)',
        nameEn: 'Devilsaur Leather (2019 myth)',
        icon: 'assets/iconos/profesiones/mat_devilsaur_leather.jpg',
        outputId: 15417,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 9700,
        customNetTextEs: '< 1o c/u hoy',
        customNetTextEn: '< 1g each today',
        customSubEs: 'Muchísima competencia y receta reducida a solo 14 cueros.',
        customSubEn: 'High competition and updated recipe requiring fewer leathers.',
        noteEs: 'Muy lejos de los 10–15o que muchos recuerdan de Classic 2019.',
        noteEn: 'Far below the 10–15g players remember from 2019 Classic.'
      }
    ]
  },

  'Cocina': {
    id: 'cooking',
    nameEs: 'Cocina, Pesca y 1.os Aux.',
    nameEn: 'Cooking, Fishing & FA',
    tier: 'A',
    tierLabelEs: 'Tier A · Secundarias',
    tierLabelEn: 'A-Tier · Secondary',
    modeEs: '3 a 300 = 23 h',
    modeEn: '3 at 300 = 23h',
    icon: 'assets/iconos/profesiones/prof_cooking.jpg',
    bestPairEs: 'Obligatorias para Estudio dedicado (23 h)',
    bestPairEn: 'Mandatory for Dedicated Study (23h)',
    campEs: 'Chef Maestro 3/3 (+50 %) · 35 comidas +5 % XP · Pociones en 1.os Aux.',
    campEn: 'Master Chef 3/3 (+50%) · 35 +5% XP foods · First Aid potions',
    verdictEs: 'En Forever las 3 secundarias importan: Cocina añade 35 recetas con +5 % XP y Chef Maestro (+50 % platos gratis), Primeros auxilios ahora fabrica las 6 Pociones de curación estándar, y subir las 3 a 300 desbloquea Estudio dedicado (2–4 Esencias cada 23 h).',
    verdictEn: 'All 3 secondary skills matter in Forever: Cooking adds 35 +5% XP foods & Master Chef (+50% extra dishes), First Aid now crafts all 6 standard Healing Potions, and maxing all 3 unlocks Dedicated Study (2–4 Essences / 23h).',
    profitable: [
      {
        nameEs: 'Sopa de pargo nocturno (Chef 3/3 → ×1.5)',
        nameEn: 'Nightfin Soup (Chef 3/3 → ×1.5)',
        icon: 'assets/iconos/profesiones/mat_nightfin_soup.jpg',
        outputId: 13931,
        outputQty: 1,
        legacyFactor: 1.5,
        mats: [{ id: 13759, qty: 1, labelEs: '1× Pargo crudo', labelEn: '1× Raw Nightfin', fallback: 150 }],
        vendorCopper: 200,
        fallbackSale: 250,
        tagEs: 'Chef 3/3',
        tagEn: 'Chef 3/3',
        noteEs: 'Enciende el botón Legado arriba para ver cómo el +50 % da la vuelta al margen.',
        noteEn: 'Toggle Legacy Perks above to see how +50% yield flips profit green.'
      },
      {
        nameEs: 'Poción de curación mayor (Primeros auxilios)',
        nameEn: 'Major Healing Potion (First Aid)',
        icon: 'assets/iconos/profesiones/mat_major_healing_fa.jpg',
        outputId: 13446,
        outputQty: 1,
        customNetTextEs: '+5p / poción',
        customNetTextEn: '+5s / potion',
        customSubEs: 'Movida desde Alquimia a Primeros auxilios en WoW Forever 1.60.',
        customSubEn: 'Moved from Alchemy to First Aid in WoW Forever 1.60.',
        noteEs: 'De las pocas pociones de consumo masivo que aún ganan en Subasta.',
        noteEn: 'One of the few mass-market potions profitable on AH.'
      },
      {
        nameEs: 'Estudio dedicado (las 3 secundarias a 300)',
        nameEn: 'Dedicated Study (all 3 at 300)',
        icon: 'assets/iconos/legado/prof_dedicated_study.jpg',
        customNetTextEs: '2–4 Esencias / 23 h',
        customNetTextEn: '2–4 Essences / 23h',
        customSubEs: 'Completar Cocina, Pesca y Primeros auxilios + 2 primarias al 300.',
        customSubEn: 'Max Cooking, Fishing & First Aid + 2 primary skills to 300.',
        tagEs: 'Sinergia #1',
        tagEn: '#1 Synergy',
        noteEs: 'El verdadero cajero diario de las profesiones secundarias.',
        noteEn: 'The real passive payoff for maxing secondary skills.'
      }
    ],
    traps: [
      {
        nameEs: 'Cocinar sin Chef Maestro 3/3',
        nameEn: 'Cooking without Master Chef 3/3',
        icon: 'assets/iconos/profesiones/prof_fishing.jpg',
        outputId: 13931,
        outputQty: 1,
        mats: [{ id: 13759, qty: 1, labelEs: '1× Pargo crudo', labelEn: '1× Raw Nightfin', fallback: 150 }],
        vendorCopper: 200,
        fallbackSale: 250,
        noteEs: 'Sin el bono de Legado, comprar pescado para cocinar pierde frente al 5 % de comisión.',
        noteEn: 'Without Legacy Perks, cooking bought fish loses to the 5% AH cut.'
      }
    ]
  }
};
