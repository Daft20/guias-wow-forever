// Radar y Ranking de Profesiones en Vivo — WoW Forever 1.60.1 / 1.60.2
// Todos los calculos usan: (PrecioVentaAH * 0.95) - CosteMateriales - CosteNPC
// Iconos 100 % oficiales de Blizzard unicos en assets/iconos/profesiones/

export const PROFESSION_ORDER = [
  'Sastrería',
  'Alquimia',
  'Minería',
  'Herboristería',
  'Encantamiento',
  'Peletería',
  'Herrería',
  'Ingeniería',
  'Desuello',
  'Cocina'
];

// Radar "Oro por 1 Clic" (enfriamientos reales + bono Estudio dedicado 23h)
export const PROFESSION_COOLDOWNS = [
  {
    id: 'cd-mooncloth',
    prof: 'Sastrería',
    nameEs: 'Tela lunar',
    nameEn: 'Mooncloth',
    cdHours: 96,
    cdLabelEs: 'CD 96 h',
    cdLabelEn: '96h CD',
    icon: 'assets/iconos/profesiones/mat_mooncloth.jpg',
    outputId: 14342,
    outputQty: 1,
    mats: [{ id: 14256, qty: 2, nameEs: 'Tela vil', nameEn: 'Felcloth', fallback: 7700 }],
    vendorCopper: 0,
    fallbackSale: 343800,
    noteEs: '2× Tela vil → 1× Tela lunar. Rey absoluto por 1 clic.',
    noteEn: '2× Felcloth → 1× Mooncloth. Undisputed 1-click king.'
  },
  {
    id: 'cd-transmute-life',
    prof: 'Alquimia',
    nameEs: 'Tierra → Vida',
    nameEn: 'Earth → Life',
    cdHours: 24,
    cdLabelEs: 'CD 24 h',
    cdLabelEn: '24h CD',
    icon: 'assets/iconos/profesiones/mat_living_essence.jpg',
    iconFallback: 'assets/iconos/profesiones/prof_alchemy.jpg',
    outputId: 12803,
    outputQty: 1,
    mats: [{ id: 7076, qty: 1, nameEs: 'Esencia de tierra', nameEn: 'Essence of Earth', fallback: 12400 }],
    vendorCopper: 0,
    fallbackSale: 59800,
    noteEs: '1× Esencia de tierra → Esencia viva cada 24 h. Supera a Arcanita/día en PvE.',
    noteEn: '1× Essence of Earth → Living Essence every 24h. Beats Arcanite/day on PvE.'
  },
  {
    id: 'cd-arcanite',
    prof: 'Alquimia',
    nameEs: 'Barra de arcanita',
    nameEn: 'Arcanite Bar',
    cdHours: 48,
    cdLabelEs: 'CD 48 h',
    cdLabelEn: '48h CD',
    icon: 'assets/iconos/profesiones/mat_arcanite_bar.jpg',
    outputId: 12360,
    outputQty: 1,
    mats: [
      { id: 12363, qty: 1, nameEs: 'Cristal arcano', nameEn: 'Arcane Crystal', fallback: 100600 },
      { id: 12359, qty: 1, nameEs: 'Barra de torio', nameEn: 'Thorium Bar', fallback: 1400 }
    ],
    vendorCopper: 0,
    fallbackSale: 229300,
    noteEs: '1× Cristal arcano + 1× Barra de torio cada 48 h.',
    noteEn: '1× Arcane Crystal + 1× Thorium Bar every 48h.'
  },
  {
    id: 'cd-refined-salt',
    prof: 'Peletería',
    nameEs: 'Sal refinada CRUDA',
    nameEn: 'RAW Refined Salt',
    cdHours: 72,
    cdLabelEs: 'CD 72 h',
    cdLabelEn: '72h CD',
    icon: 'assets/iconos/profesiones/mat_refined_salt.jpg',
    outputId: 15409,
    outputQty: 1,
    mats: [],
    vendorCopper: 500,
    fallbackSale: 93200,
    trapCompareId: 15407,
    trapCompareNameEs: 'Pellejo curado',
    trapCompareNameEn: 'Cured Hide',
    fallbackTrapSale: 55500,
    noteEs: 'Véndela CRUDA. Si la conviertes en Pellejo curado pierdes oro al instante.',
    noteEn: 'Sell it RAW. Turning it into Cured Rugged Hide loses gold instantly.'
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

// IDs extras obligatorios para que sync_forever_ah.py y el boton Actualizar AH cubran el 100 %
export const PROFESSION_EXTRA_AH_IDS = [
  12363, 12359, 12360, 14256, 14342, 8170, 8172, 15409, 15407,
  13468, 13465, 13466, 13467, 13463, 8846, 8839, 8845, 6370, 3820,
  10620, 12365, 3860, 6037, 12644, 14047, 14046, 14155, 15417, 15062,
  15083, 15993, 15994, 15992, 13759, 13931, 13928, 20452, 249870,
  13510, 13511, 13512, 13452, 13454, 13444, 5634, 3387, 12645, 12643,
  18262, 16204, 16203, 14344, 7076, 7078, 7080, 7082, 12803, 12808
];

export const PROFESSIONS_CATALOG = {
  'Sastrería': {
    id: 'tailoring',
    nameEs: 'Sastrería',
    nameEn: 'Tailoring',
    tier: 'S',
    tierLabelEs: 'Tier S · Pasivo',
    tierLabelEn: 'S-Tier · Passive',
    modeEs: 'Pasivo 1 Clic',
    modeEn: '1-Click Passive',
    icon: 'assets/iconos/profesiones/prof_tailoring.jpg',
    bestPairEs: 'Alquimia o Encantamiento',
    bestPairEn: 'Alchemy or Enchanting',
    campEs: 'Estandarte de facción · Rueca · Telar (Nv. 300)',
    campEn: 'Faction Banner · Spinning Wheel · Loom (300)',
    verdictEs: 'La mejor profesión pasiva del juego hoy: convierte 2 Telas viles baratas en Tela lunar cada 96 h y encima puedes escalar el margen fabricando Bolsas de 16 casillas.',
    verdictEn: 'Best passive gold profession right now: turns 2 cheap Felcloth into Mooncloth every 96h, plus extra profit upgrading it into 16-slot bags.',
    profitable: [
      {
        nameEs: 'Tela lunar (CD 96 h)',
        nameEn: 'Mooncloth (96h CD)',
        icon: 'assets/iconos/profesiones/mat_mooncloth.jpg',
        outputId: 14342,
        outputQty: 1,
        mats: [{ id: 14256, qty: 2, labelEs: '2× Tela vil', labelEn: '2× Felcloth', fallback: 7700 }],
        vendorCopper: 0,
        fallbackSale: 343800,
        tagEs: '1 clic / 4 días',
        tagEn: '1 click / 4 days',
        noteEs: 'Margen limpio gigante en los 8 reinos. Prioridad #1 para alters de enfriamiento.',
        noteEn: 'Massive net margin across all 8 realms. #1 cooldown alt priority.'
      },
      {
        nameEs: 'Bolsa de tela lunar (16 casillas)',
        nameEn: 'Mooncloth Bag (16-slot)',
        icon: 'assets/iconos/profesiones/mat_mooncloth_bag.jpg',
        outputId: 14155,
        outputQty: 1,
        mats: [
          { id: 14342, qty: 1, labelEs: '1× Tela lunar', labelEn: '1× Mooncloth', fallback: 343800 },
          { id: 14047, qty: 20, labelEs: '20× Paño rúnico', labelEn: '20× Runecloth', fallback: 400 }
        ],
        vendorCopper: 4500,
        fallbackSale: 475000,
        tagEs: 'Doble piso',
        tagEn: 'Double margin',
        noteEs: 'Si ya tienes la Tela lunar, convertirla en bolsa suma oro extra por encima del cooldown.',
        noteEn: 'Turning your Mooncloth into a 16-slot bag stacks bonus gold on top of the cooldown.'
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
          { id: 14047, qty: 25, labelEs: '25× Paño rúnico', labelEn: '25× Runecloth', fallback: 400 },
          { id: 8170, qty: 2, labelEs: '2× Cuero basto', labelEn: '2× Rugged Leather', fallback: 1500 }
        ],
        vendorCopper: 4500,
        fallbackSale: 20300,
        noteEs: 'Saturada por gente subiendo Sastrería. Tras descontar el 5 % de subasta casi siempre queda en cero o pérdidas.',
        noteEn: 'Flooded by players leveling Tailoring. After the 5% AH cut it breaks even or loses gold.'
      },
      {
        nameEs: 'Rellenar Cajas de suministros caras (Favor de Mercader)',
        nameEn: 'Filling High-Tier Supply Crates via AH',
        icon: 'assets/iconos/profesiones/mat_supply_crate.jpg',
        customNetTextEs: '−2o a −6o / caja',
        customNetTextEn: '−2g to −6g / crate',
        customSubEs: 'Comprar piezas de Experto/Artesano en Subasta cuesta el triple de lo que devuelve la caja.',
        customSubEn: 'Buying Expert/Artisan crate items off AH costs 3× what the crate pays back.',
        noteEs: 'Trampa exclusiva de Forever: entrega solo cajas baratas de Aprendiz/Oficial con sobras propias y descarta las caras.',
        noteEn: 'Forever-exclusive trap: only fill cheap low-tier crates with spare mats; skip pricey AH crates.'
      }
    ]
  },

  'Alquimia': {
    id: 'alchemy',
    nameEs: 'Alquimia',
    nameEn: 'Alchemy',
    tier: 'S',
    tierLabelEs: 'Tier S · CD Diario',
    tierLabelEn: 'S-Tier · Daily CD',
    modeEs: 'Pasivo 24 h',
    modeEn: '24h Passive',
    icon: 'assets/iconos/profesiones/prof_alchemy.jpg',
    bestPairEs: 'Sastrería o Herboristería',
    bestPairEn: 'Tailoring or Herbalism',
    campEs: 'Pozo de maná · Fermentador · Laboratorio de alquimia (Nv. 300)',
    campEn: 'Mana Well · Fermenter · Alchemy Laboratory (300)',
    verdictEs: 'La mayor trampa mental del servidor tras el parche del 17 dic: casi todos los Frascos y Pociones dan PÉRDIDAS comprando hierbas, pero sus Transmutaciones de 24 h y 48 h imprimen oro gratis.',
    verdictEn: 'Biggest mental trap after the Dec 17 patch: most Flasks and Potions LOSE gold buying herbs, while 24h & 48h Transmutes print free gold.',
    profitable: [
      {
        nameEs: 'Transmutar: Tierra → Vida (CD 24 h)',
        nameEn: 'Transmute: Earth → Life (24h CD)',
        icon: 'assets/iconos/profesiones/mat_living_essence.jpg',
        outputId: 12803,
        outputQty: 1,
        mats: [{ id: 7076, qty: 1, labelEs: '1× Esencia tierra', labelEn: '1× Essence Earth', fallback: 12400 }],
        vendorCopper: 0,
        fallbackSale: 59800,
        tagEs: 'Cada 24 h',
        tagEn: 'Every 24h',
        noteEs: 'En reinos PvE donde el Cristal arcano sube a 15o, esta transmutación diaria gana más por día que Arcanita.',
        noteEn: 'On PvE realms where Arcane Crystals spike to 15g, this daily transmute beats Arcanite per day.'
      },
      {
        nameEs: 'Transmutar: Arcanita (CD 48 h)',
        nameEn: 'Transmute: Arcanite (48h CD)',
        icon: 'assets/iconos/profesiones/mat_arcanite_bar.jpg',
        outputId: 12360,
        outputQty: 1,
        mats: [
          { id: 12363, qty: 1, labelEs: '1× Cristal arcano', labelEn: '1× Arcane Crystal', fallback: 100600 },
          { id: 12359, qty: 1, labelEs: '1× Barra torio', labelEn: '1× Thorium Bar', fallback: 1400 }
        ],
        vendorCopper: 0,
        fallbackSale: 229300,
        tagEs: 'Cada 48 h',
        tagEn: 'Every 48h',
        noteEs: 'Rentable sobre todo en reinos PvP. Comprueba siempre aquí abajo antes de pulsar transmutar.',
        noteEn: 'Strongest on PvP realms. Always check the live margin here before clicking transmute.'
      },
      {
        nameEs: 'Elixir de la Mangosta',
        nameEn: 'Elixir of the Mongoose',
        icon: 'assets/iconos/consumibles/forever/inv_potion_32.jpg',
        outputId: 13452,
        outputQty: 1,
        mats: [
          { id: 13465, qty: 2, labelEs: '2× Salvia argenta', labelEn: '2× Mtn. Silversage', fallback: 600 },
          { id: 13466, qty: 2, labelEs: '2× Flor peste', labelEn: '2× Plaguebloom', fallback: 1400 }
        ],
        vendorCopper: 400,
        fallbackSale: 5600,
        tagEs: 'Alta rotación',
        tagEn: 'High volume',
        noteEs: 'De los pocos elixires masivos que sobreviven en verde en todos los reinos.',
        noteEn: 'One of the few mass-market elixirs still positive across every realm.'
      }
    ],
    traps: [
      {
        nameEs: 'Frasco de los Titanes',
        nameEn: 'Flask of the Titans',
        icon: 'assets/iconos/profesiones/mat_flask_titans.jpg',
        outputId: 13510,
        outputQty: 1,
        mats: [
          { id: 8846, qty: 30, labelEs: '30× Gromsanguina', labelEn: '30× Gromsblood', fallback: 3900 },
          { id: 13466, qty: 10, labelEs: '10× Flor peste', labelEn: '10× Plaguebloom', fallback: 1400 },
          { id: 13468, qty: 1, labelEs: '1× Loto negro', labelEn: '1× Black Lotus', fallback: 56500 }
        ],
        vendorCopper: 400,
        fallbackSale: 151700,
        noteEs: 'Comprando las hierbas pierdes entre 3,8o y 4,5o por frasco frente a vender las hierbas sueltas.',
        noteEn: 'Buying herbs loses 3.8g to 4.5g per flask vs selling the raw herbs directly.'
      },
      {
        nameEs: 'Frasco de Poder Supremo',
        nameEn: 'Flask of Supreme Power',
        icon: 'assets/iconos/profesiones/mat_flask_supreme.jpg',
        outputId: 13512,
        outputQty: 1,
        mats: [
          { id: 13463, qty: 30, labelEs: '30× Sueñohojas', labelEn: '30× Dreamfoil', fallback: 3700 },
          { id: 13465, qty: 10, labelEs: '10× Salvia argenta', labelEn: '10× Mtn. Silversage', fallback: 600 },
          { id: 13468, qty: 1, labelEs: '1× Loto negro', labelEn: '1× Black Lotus', fallback: 56500 }
        ],
        vendorCopper: 400,
        fallbackSale: 155800,
        noteEs: 'Número rojo en los 8 reinos. Si tienes Sueñohojas y Loto, véndelos sueltos.',
        noteEn: 'Red numbers across all 8 realms. Sell Dreamfoil and Black Lotus raw instead.'
      },
      {
        nameEs: 'Poción de Maná Mayor',
        nameEn: 'Major Mana Potion',
        icon: 'assets/iconos/consumibles/forever/inv_potion_76.jpg',
        outputId: 13444,
        outputQty: 1,
        mats: [
          { id: 13463, qty: 3, labelEs: '3× Sueñohojas', labelEn: '3× Dreamfoil', fallback: 3700 },
          { id: 13467, qty: 2, labelEs: '2× Setelo', labelEn: '2× Icecap', fallback: 1000 }
        ],
        vendorCopper: 400,
        fallbackSale: 11800,
        noteEs: 'El hotfix del 17 dic duplicó el drop de pociones de maná en enemigos: hoy fabricarlas da pérdidas.',
        noteEn: 'Dec 17 hotfix doubled mana potion mob drops: crafting them now loses gold.'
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
    campEs: 'Vetas de torio rico + Cosecha abundante 5/5 (+100 % raros)',
    campEn: 'Rich Thorium Veins + Bountiful Harvest 5/5 (+100% rares)',
    verdictEs: 'La reina activa en mundo abierto: no sufrió el doble nodo de hierbas, así que el Cristal arcano se sostiene entre 10o y 15o por unidad y se multiplica con Cosecha abundante 5/5.',
    verdictEn: 'Active open-world king: Arcane Crystals hold strong at 10g–15g each and double-proc with Bountiful Harvest 5/5.',
    profitable: [
      {
        nameEs: 'Cristal arcano (Torio rico)',
        nameEn: 'Arcane Crystal (Rich Thorium)',
        icon: 'assets/iconos/profesiones/mat_arcane_crystal.jpg',
        outputId: 12363,
        outputQty: 1,
        legacyFactor: 2.0,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 100600,
        tagEs: 'Raro ×2 Legado',
        tagEn: '2× Rare Legacy',
        noteEs: 'Precio real por cada cristal. Con Cosecha abundante 5/5 duplicas hallazgos raros.',
        noteEn: 'Real price per crystal. Bountiful Harvest 5/5 doubles rare node discoveries.'
      },
      {
        nameEs: 'Mena de torio → Barra (Comparativa)',
        nameEn: 'Thorium Ore → Bar (Check)',
        icon: 'assets/iconos/profesiones/mat_thorium_bar.jpg',
        outputId: 12359,
        outputQty: 1,
        mats: [{ id: 10620, qty: 1, labelEs: '1× Mena de torio', labelEn: '1× Thorium Ore', fallback: 1300 }],
        vendorCopper: 0,
        fallbackSale: 1400,
        tagEs: 'Mira el margen',
        tagEn: 'Check spread',
        noteEs: 'Si ves verde conviene fundir; si ves rojo vende la mena cruda directo (y evita perder el 5 %).',
        noteEn: 'Green = smelt into bars; Red = sell ore raw to keep full margin.'
      }
    ],
    traps: [
      {
        nameEs: 'Subir Minería por Puntos de Legado',
        nameEn: 'Leveling Mining for Legacy Pts',
        icon: 'assets/iconos/profesiones/mat_thorium_ore.jpg',
        customNetTextEs: '0 Puntos Legado',
        customNetTextEn: '0 Legacy Pts',
        customSubEs: 'Las 3 profesiones de recolección dan 0 puntos en la Ventana Y.',
        customSubEn: 'All 3 gathering professions grant 0 Legacy Points in Window Y.',
        noteEs: 'Súbela solo para farmear oro real o alimentar Herrería/Ingeniería, nunca buscando los 18 puntos de oficios.',
        noteEn: 'Level it purely for gold or crafting mats, never expecting the 18 tradeskill Legacy points.'
      }
    ]
  },

  'Herboristería': {
    id: 'herbalism',
    nameEs: 'Herboristería',
    nameEn: 'Herbalism',
    tier: 'A',
    tierLabelEs: 'Tier A · Post-17 Dic',
    tierLabelEn: 'A-Tier · Post-Dec 17',
    modeEs: 'Activo / Hora',
    modeEn: 'Active / Hour',
    icon: 'assets/iconos/profesiones/prof_herbalism.jpg',
    bestPairEs: 'Minería o Alquimia',
    bestPairEn: 'Mining or Alchemy',
    campEs: 'Buff 17 dic: +100 % hierbas/nodo + 1–3 % Loto negro extra',
    campEn: 'Dec 17 buff: +100% herbs/node + 1–3% extra Black Lotus',
    verdictEs: 'Tras el hotfix del 17 dic cayó el precio unitario de hierbas comunes como Salvia argenta, pero Sueñohojas, Gromsanguina y el bono de Loto negro mantienen un buen oro/hora con Cosecha abundante 5/5.',
    verdictEn: 'After Dec 17 common herb unit prices dropped, but Dreamfoil, Gromsblood and bonus Black Lotus keep gold/hour solid with Bountiful Harvest 5/5.',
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
        fallbackSale: 56500,
        tagEs: 'Hotfix 17 dic',
        tagEn: 'Dec 17 buff',
        noteEs: 'En Forever cualquier hierba alta puede darte un Loto extra; Cosecha abundante 5/5 multiplica la lotería.',
        noteEn: 'In Forever high-level herbs can drop bonus Black Lotus; Bountiful Harvest 5/5 stacks with it.'
      },
      {
        nameEs: 'Sueñohojas (la hierba común más cara)',
        nameEn: 'Dreamfoil (top common herb)',
        icon: 'assets/iconos/profesiones/mat_dreamfoil.jpg',
        outputId: 13463,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 3700,
        tagEs: 'Alta demanda',
        tagEn: 'High demand',
        noteEs: 'Gana más dinero vendiéndola cruda que convirtiéndola en Pociones de Maná o Frascos.',
        noteEn: 'Makes more gold sold raw than crafted into Mana Potions or Flasks.'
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
        fallbackSale: 600,
        customNetTextEs: 'Precio desplomado',
        customNetTextEn: 'Crashed price',
        customSubEs: 'El doble rendimiento del 17 dic saturó por completo su stock en Subasta.',
        customSubEn: 'The Dec 17 doubled node yield completely flooded AH supply.',
        noteEs: 'No pierdas rutas priorizando Salvia argenta: enfócate en Sueñohojas, Gromsanguina y nodos con proc de Loto.',
        noteEn: 'Skip dedicated Silversage loops: prioritize Dreamfoil, Gromsblood and Lotus-eligible herbs.'
      }
    ]
  },

  'Encantamiento': {
    id: 'enchanting',
    nameEs: 'Encantamiento',
    nameEn: 'Enchanting',
    tier: 'A',
    tierLabelEs: 'Tier A · 0% /2',
    tierLabelEn: 'A-Tier · 0% /2',
    modeEs: '0 % Comisión /2',
    modeEn: '0% Cut /2 Trade',
    icon: 'assets/iconos/profesiones/prof_enchanting.jpg',
    bestPairEs: 'Sastrería o Alquimia',
    bestPairEn: 'Tailoring or Alchemy',
    campEs: 'Laúd encantado · Desguazador arcano · Forja arcana (Nv. 300)',
    campEn: 'Enchanted Lute · Arcane Salvager · Arcane Forge (300)',
    verdictEs: 'El único oficio que esquiva el 5 % de comisión de la Subasta: las propinas por /2 Comercio (Collares +5 Defensa, Perspicacia, Revelación, Cruzado) y desencantar azules de mazmorra dejan oro muy limpio.',
    verdictEn: 'The only profession dodging the 5% AH cut: /2 Trade tips (Necklace +5 Def, Insight, Revelation, Crusader) and disenchanting dungeon drops yield clean gold.',
    profitable: [
      {
        nameEs: 'Esencia eterna superior (Desencantar)',
        nameEn: 'Greater Eternal Essence (DE)',
        icon: 'assets/iconos/profesiones/mat_eternal_essence.jpg',
        outputId: 16203,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 32300,
        tagEs: 'Demanda raid',
        tagEn: 'Raid demand',
        noteEs: 'Sube rápido cada vez que la gente cambia armas en Barrow Deeps o Cima Hyjal.',
        noteEn: 'Spikes every raid reset as players replace weapons in Barrow Deeps & Hyjal.'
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
        noteEs: 'Solo vale la pena con botín sobrante de mazmorras o armas azules que nadie compra.',
        noteEn: 'Great payout on spare dungeon blues when farming solo or with guild.'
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
        noteEs: 'Solo desencanta botín propio o verdes por debajo del valor exacto del polvo en tu servidor.',
        noteEn: 'Only disenchant your own drops or snipes priced strictly below dust value.'
      }
    ]
  },

  'Peletería': {
    id: 'leatherworking',
    nameEs: 'Peletería',
    nameEn: 'Leatherworking',
    tier: 'TRAMPA',
    tierLabelEs: 'Cuidado · Trampa AH',
    tierLabelEn: 'Caution · AH Trap',
    modeEs: 'Solo Sal Cruda',
    modeEn: 'RAW Salt Only',
    icon: 'assets/iconos/profesiones/prof_leatherworking.jpg',
    bestPairEs: 'Desuello (si subes) o solo 1 alter de Sal',
    bestPairEn: 'Skinning (leveling) or 1 Salt alt',
    campEs: 'Tienda de campaña · Bastidor de curtido · Máquina de coser (Nv. 300)',
    campEn: 'Camp Tent · Tanning Rack · Sewing Machine (300)',
    verdictEs: 'La trampa más cara de todo WoW Forever si juegas con mentalidad de Classic 2019: el Set de Demosaurio y el Pellejo basto curado pierden oro en los 8 reinos. Gana dinero solo vendiendo tu Sal refinada CRUDA.',
    verdictEn: 'Biggest gold trap in WoW Forever if you play with 2019 Classic habits: Devilsaur gear and Cured Rugged Hide lose gold across all 8 realms. Only sell RAW Refined Salt.',
    profitable: [
      {
        nameEs: 'Sal de roca profunda refinada CRUDA (CD 72 h)',
        nameEn: 'RAW Refined Deeprock Salt (72h CD)',
        icon: 'assets/iconos/profesiones/mat_refined_salt.jpg',
        outputId: 15409,
        outputQty: 1,
        mats: [],
        vendorCopper: 500,
        fallbackSale: 93200,
        tagEs: 'Vender sin tocar',
        tagEn: 'Sell untouched',
        noteEs: '5 platas en el NPC + 1 clic cada 3 días. Nunca la gastes en Pellejo basto curado.',
        noteEn: '5s vendor cost + 1 click every 3 days. Never spend it crafting Cured Rugged Hide.'
      }
    ],
    traps: [
      {
        nameEs: 'Convertir Sal → Pellejo basto curado',
        nameEn: 'Turning Salt → Cured Rugged Hide',
        icon: 'assets/iconos/profesiones/mat_cured_hide.jpg',
        outputId: 15407,
        outputQty: 1,
        mats: [
          { id: 15409, qty: 1, labelEs: '1× Sal refinada', labelEn: '1× Refined Salt', fallback: 93200 },
          { id: 8172, qty: 1, labelEs: '1× Pellejo basto', labelEn: '1× Rugged Hide', fallback: 2200 }
        ],
        vendorCopper: 0,
        fallbackSale: 55500,
        noteEs: 'Pierdes entre 3,7o y 5,6o en el acto por trabajar más. El crimen económico #1 del parche.',
        noteEn: 'Loses 3.7g to 5.6g instantly just for doing an extra craft. #1 economy trap.'
      },
      {
        nameEs: 'Pantalones de demosaurio (Set 2019)',
        nameEn: 'Devilsaur Leggings (2019 meta)',
        icon: 'assets/iconos/profesiones/mat_devilsaur_legs.jpg',
        outputId: 15062,
        outputQty: 1,
        mats: [
          { id: 15417, qty: 22, labelEs: '22× Cuero demosaurio', labelEn: '22× Devilsaur Lthr', fallback: 8800 },
          { id: 15407, qty: 2, labelEs: '2× Pellejo curado', labelEn: '2× Cured Hide', fallback: 55500 }
        ],
        vendorCopper: 9000,
        fallbackSale: 253000,
        noteEs: 'Entre el loot nuevo de Barrow Deeps/Hyjal y el exceso de peleteros, pierdes 5o a 10o por pantalón.',
        noteEn: 'New raid/dungeon gear crushed demand: crafting costs 5g–10g more than selling.'
      },
      {
        nameEs: 'Cinta de cuero maligno',
        nameEn: 'Wicked Leather Headband',
        icon: 'assets/iconos/profesiones/mat_wicked_headband.jpg',
        outputId: 15083,
        outputQty: 1,
        mats: [{ id: 8170, qty: 12, labelEs: '12× Cuero basto', labelEn: '12× Rugged Leather', fallback: 1500 }],
        vendorCopper: 5000,
        fallbackSale: 11100,
        noteEs: 'El cuero basto y los hilos cuestan más que la pieza terminada en la subasta.',
        noteEn: 'Raw leather plus thread costs more than the finished piece sells for.'
      }
    ]
  },

  'Herrería': {
    id: 'blacksmithing',
    nameEs: 'Herrería',
    nameEn: 'Blacksmithing',
    tier: 'B',
    tierLabelEs: 'Tier B · Nicho',
    tierLabelEn: 'B-Tier · Niche',
    modeEs: 'Nicho / Propinas',
    modeEn: 'Niche / Tips',
    icon: 'assets/iconos/profesiones/prof_blacksmithing.jpg',
    bestPairEs: 'Minería',
    bestPairEn: 'Mining',
    campEs: 'Rueda de afilar · Yunque portátil · Forja maestra (Nv. 300)',
    campEn: 'Sharpening Wheel · Anvil · Master Forge (300)',
    verdictEs: 'Mucho gasto al subir (185 recetas se ponen grises 25 puntos antes en Forever). Solo deja margen real en objetos nicho de tanques y Piedras de afilar elementales.',
    verdictEn: 'Expensive to level (185 recipes turn gray 25 pts sooner in Forever). Solid margins only in niche tank spikes and Elemental Sharpening Stones.',
    profitable: [
      {
        nameEs: 'Espolón para escudo de torio',
        nameEn: 'Thorium Shield Spike',
        icon: 'assets/iconos/profesiones/mat_shield_spike.jpg',
        outputId: 12645,
        outputQty: 1,
        mats: [
          { id: 12359, qty: 4, labelEs: '4× Barra torio', labelEn: '4× Thorium Bar', fallback: 1400 },
          { id: 12365, qty: 16, labelEs: '16× Piedra densa (→4× muela)', labelEn: '16× Dense Stone', fallback: 900 },
          { id: 7076, qty: 2, labelEs: '2× Esencia tierra', labelEn: '2× Essence Earth', fallback: 12400 }
        ],
        vendorCopper: 0,
        fallbackSale: 49900,
        tagEs: 'Tanques / PvP',
        tagEn: 'Tanks / PvP',
        noteEs: 'Margen positivo gracias a la demanda constante de escudos de tanque.',
        noteEn: 'Positive margin driven by steady tank shield upgrades.'
      },
      {
        nameEs: 'Piedra de afilar elemental (Receta rara)',
        nameEn: 'Elemental Sharpening Stone',
        icon: 'assets/iconos/profesiones/mat_elem_stone.jpg',
        outputId: 18262,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 52500,
        tagEs: 'Valor raid',
        tagEn: 'Raid BiS',
        noteEs: 'Receta cara pero demanda constante en melees de banda (Guerrero y Pícaro).',
        noteEn: 'Pricey pattern, steady endgame raid demand from Warriors and Rogues.'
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
          { id: 12365, qty: 1, labelEs: '1× Piedra densa', labelEn: '1× Dense Stone', fallback: 900 },
          { id: 14047, qty: 1, labelEs: '1× Paño rúnico', labelEn: '1× Runecloth', fallback: 400 }
        ],
        vendorCopper: 0,
        fallbackSale: 1200,
        noteEs: 'Margen negativo constante: vende la Piedra densa y el Paño rúnico por separado.',
        noteEn: 'Consistently negative: sell Dense Stone and Runecloth separately.'
      }
    ]
  },

  'Ingeniería': {
    id: 'engineering',
    nameEs: 'Ingeniería',
    nameEn: 'Engineering',
    tier: 'UTIL',
    tierLabelEs: 'Utilidad S · 0 Oro',
    tierLabelEn: 'S-Utility · 0 Gold',
    modeEs: 'PvP / Raids',
    modeEn: 'PvP / Raids',
    icon: 'assets/iconos/profesiones/prof_engineering.jpg',
    bestPairEs: 'Minería (ahorras materiales)',
    bestPairEn: 'Mining (cut crafting costs)',
    campEs: 'Robot de reactivos · Robot de reparación · Banco del anarquista (Nv. 300)',
    campEn: 'Reagent Bot · Repair Bot · Anarchist Workbench (300)',
    verdictEs: 'Es la #1 del juego para ganar peleas, hacer PvP y poner robots de reparación en bandas, pero es una trampa total si la eliges esperando hacer oro en Subasta.',
    verdictEn: '#1 profession for PvP, raid utility and portable repair bots — but a total trap if you expect Auction House gold.',
    profitable: [
      {
        nameEs: 'Ahorro real: Robot de reparación y Bombas propias',
        nameEn: 'Value: Repair Bot & Own Explosives',
        icon: 'assets/iconos/profesiones/mat_repair_bot.jpg',
        customNetTextEs: 'Utilidad S-Tier',
        customNetTextEn: 'S-Tier Utility',
        customSubEs: 'No imprime oro en AH, pero te hace imbatible en PvP y bandas.',
        customSubEn: 'Does not print AH gold, yet wins PvP fights and saves raid nights.',
        tagEs: 'Combate',
        tagEn: 'Combat',
        noteEs: 'Úsala en tu personaje principal y deja el oro pasivo para tus alters de Sastrería/Alquimia.',
        noteEn: 'Run it on your main; let Tailoring/Alchemy alts print your passive gold.'
      }
    ],
    traps: [
      {
        nameEs: 'Granada de torio (lote ×3)',
        nameEn: 'Thorium Grenade (×3 batch)',
        icon: 'assets/iconos/profesiones/mat_thorium_grenade.jpg',
        outputId: 15993,
        outputQty: 3,
        mats: [
          { id: 12359, qty: 3, labelEs: '3× Barra torio', labelEn: '3× Thorium Bar', fallback: 1400 },
          { id: 14047, qty: 3, labelEs: '3× Paño rúnico', labelEn: '3× Runecloth', fallback: 400 },
          { id: 15992, qty: 3, labelEs: '3× Polvo denso', labelEn: '3× Dense Blasting', fallback: 3200 }
        ],
        vendorCopper: 0,
        fallbackSale: 6000,
        noteEs: 'Entre el 5 % de comisión y el coste del torio/pólvora, vender bombas en AH casi siempre queda en cero o rojo.',
        noteEn: 'After the 5% AH cut and powder costs, selling grenades on AH hovers at zero or negative.'
      }
    ]
  },

  'Desuello': {
    id: 'skinning',
    nameEs: 'Desuello',
    nameEn: 'Skinning',
    tier: 'B',
    tierLabelEs: 'Tier B · Subida',
    tierLabelEn: 'B-Tier · Leveling',
    modeEs: 'Cero Inversión',
    modeEn: 'Zero Cost',
    icon: 'assets/iconos/profesiones/prof_skinning.jpg',
    bestPairEs: 'Minería o Herboristería',
    bestPairEn: 'Mining or Herbalism',
    campEs: 'Oro pasivo matando bestias + Cosecha abundante 5/5',
    campEn: 'Passive gold killing beasts + Bountiful Harvest 5/5',
    verdictEs: 'Sólida para hacer tus primeras monedas subiendo 1–60 sin gastar ni 1 cobre, pero decepcionante a nivel 60 si pensabas hacerte rico con Cuero de demosaurio.',
    verdictEn: 'Reliable starter gold while leveling 1–60 with zero investment, yet underwhelming at 60 if you expected 2019 Devilsaur Leather prices.',
    profitable: [
      {
        nameEs: 'Cuero basto (flujo constante en bestias)',
        nameEn: 'Rugged Leather (steady beast flow)',
        icon: 'assets/iconos/profesiones/mat_rugged_leather.jpg',
        outputId: 8170,
        outputQty: 1,
        mats: [],
        vendorCopper: 0,
        fallbackSale: 1500,
        tagEs: 'Rápido 1–60',
        tagEn: 'Fast 1–60',
        noteEs: 'Se vende rápido en pilas grandes a jugadores subiendo Peletería o Sastrería.',
        noteEn: 'Moves quickly in large stacks to players leveling crafting professions.'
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
        fallbackSale: 8800,
        customNetTextEs: '< 1o c/u hoy',
        customNetTextEn: '< 1g each today',
        customSubEs: 'Muchísima competencia y poca demanda tras el botín nuevo de raids.',
        customSubEn: 'High competition and weak demand after new raid loot.',
        noteEs: 'Lejos de los 10–15o que muchos recuerdan de Classic 2019.',
        noteEn: 'Far below the 10–15g many players remember from 2019 Classic.'
      }
    ]
  },

  'Cocina': {
    id: 'cooking',
    nameEs: 'Cocina y Pesca',
    nameEn: 'Cooking & Fishing',
    tier: 'A',
    tierLabelEs: 'Tier A · Secundarias',
    tierLabelEn: 'A-Tier · Secondary',
    modeEs: '+50 % Legado',
    modeEn: '+50% Legacy',
    icon: 'assets/iconos/profesiones/prof_cooking.jpg',
    bestPairEs: 'Obligatorias para Estudio dedicado (23 h)',
    bestPairEn: 'Mandatory for Dedicated Study (23h)',
    campEs: 'Chef Maestro 3/3 (+50 % platos dobles) · Maestro del señuelo 2/2',
    campEn: 'Master Chef 3/3 (+50% double food) · Luremaster 2/2',
    verdictEs: 'Sin Puntos de Legado cocinar da pérdidas. Con Chef Maestro 3/3 activo obtienes +50 % de platos extra gratis y además desbloqueas Estudio dedicado (2 a 4 Esencias cada 23 h).',
    verdictEn: 'Without Legacy Perks cooking loses gold. With Master Chef 3/3 you get +50% free extra dishes and unlock Dedicated Study (2–4 Essences every 23h).',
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
        noteEs: 'Activa el botón Legado arriba para ver cómo el +50 % de platos dobles da la vuelta al margen.',
        noteEn: 'Toggle Legacy Perks above to see how +50% double yields flip the margin.'
      },
      {
        nameEs: 'Estudio dedicado (bonus por subir secundarias a 300)',
        nameEn: 'Dedicated Study (for 300 secondary skills)',
        icon: 'assets/iconos/legado/prof_dedicated_study.jpg',
        customNetTextEs: '2–4 Esencias / 23 h',
        customNetTextEn: '2–4 Essences / 23h',
        customSubEs: 'Subir Cocina, Pesca y Primeros auxilios a 300 activa el cajero diario.',
        customSubEn: 'Maxing Cooking, Fishing & First Aid to 300 unlocks the daily ATM.',
        tagEs: 'Sinergia #1',
        tagEn: '#1 Synergy',
        noteEs: 'El verdadero tesoro de Cocina y Pesca en WoW Forever.',
        noteEn: 'The real gold payoff of Cooking & Fishing in WoW Forever.'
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
        noteEs: 'Si cocinas comprando pescado sin el bono de Legado, la comisión del 5 % se come todo.',
        noteEn: 'Crafting from bought fish without the Legacy perk loses out to the 5% AH cut.'
      }
    ]
  }
};
