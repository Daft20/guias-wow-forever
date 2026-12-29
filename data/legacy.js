// Calculadora y Ruta Maestra del Sistema de Legado (Ventana Y) — WoW Forever 1.60.1 / 1.60.2
// 21 ventajas oficiales en 3 ramas (Aventura, Oficios, Ingenio), tope 16 puntos activos por personaje,
// 65 desafios de cuenta y Senda del Oso Espectral (15 / 25 / 40 / 55 puntos en Tabernero Wiley, Trinquete).

export const LEGACY_MAX_ACTIVE = 16;
export const LEGACY_TOTAL_CHALLENGES = 65;

export const LEGACY_TREES = [
  {
    id: 'adventure',
    nameEs: 'Aventura',
    nameEn: 'Adventure',
    subEs: 'Subida 1–60, viaje, hoguera y supervivencia en mundo abierto',
    subEn: '1–60 leveling, travel, camping & open-world survival',
    accent: '#56ccf2',
    perks: [
      {
        id: 'well_rested',
        row: 1,
        maxRanks: 5,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/adv_well_rested.jpg',
        nameEs: 'Bien descansado',
        nameEn: 'Well Rested',
        values: ['+4 %', '+8 %', '+12 %', '+16 %', '+20 %'],
        descEs: (v) => `Acumulas experiencia descansada un ${v} más rápido y aumenta tu tope máximo de descanso un ${v}.`,
        descEn: (v) => `Rested XP accumulates ${v} faster and your maximum rested XP cap increases by ${v}.`,
        shortEs: (v) => `${v} velocidad y tope de XP descansada`,
        shortEn: (v) => `${v} rested XP rate & maximum cap`,
        tipEs: 'Base obligatoria para desbloquear Talentoso y exprimir posadas o tiendas de campaña.'
      },
      {
        id: 'thrill_of_adventure',
        row: 1,
        maxRanks: 5,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/adv_thrill.jpg',
        nameEs: 'Emoción de la aventura',
        nameEn: 'Thrill of Adventure',
        values: ['1 %', '2 %', '3 %', '4 %', '5 %'],
        descEs: (v) => `Recuperas un ${v} de tu salud y maná máximos durante 10 s tras dar el golpe de gracia a un enemigo que dé XP/honor (no aplica en mazmorras, bandas ni BGs).`,
        descEn: (v) => `Restores ${v} of max Health and Mana over 10s on killing blows against non-trivial foes (inactive in dungeons, raids, and BGs).`,
        shortEs: (v) => `+${v} Salud y Maná en 10 s al matar (mundo)`,
        shortEn: (v) => `+${v} HP & Mana over 10s on kill (world)`,
        tipEs: 'Brutal en Guerrero, Pícaro y modo Hardcore para encadenar enemigos sin sentarte a comer.'
      },
      {
        id: 'talented',
        row: 2,
        maxRanks: 5,
        reqTreePts: 5,
        reqParent: { id: 'well_rested', ranks: 5 },
        icon: 'assets/iconos/legado/adv_talented.jpg',
        nameEs: 'Talentoso',
        nameEn: 'Talented',
        values: ['Nv. 9', 'Nv. 8', 'Nv. 7', 'Nv. 6', 'Nv. 5'],
        valuesEn: ['Lvl 9', 'Lvl 8', 'Lvl 7', 'Lvl 6', 'Lvl 5'],
        descEs: (v) => `Empiezas a ganar tus puntos de talento de clase antes (desde ${v} en vez de Nv. 10; el máximo total sigue siendo 51 puntos).`,
        descEn: (v) => `Start earning class talent points earlier (starting at ${v} instead of Lvl 10; 51 total cap unchanged).`,
        shortEs: (v) => `Desbloqueas talentos desde ${v} (tope 51)`,
        shortEn: (v) => `Earn class talents starting at ${v} (51 cap)`,
        tipEs: 'Tener 5 talentos extras entre nivel 5 y 40 acelera cualquier alt mucho más de lo que parece.'
      },
      {
        id: 'field_guide',
        row: 2,
        maxRanks: 3,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/adv_field_guide.jpg',
        nameEs: 'Guía de campo',
        nameEn: 'Field Guide',
        values: ['-8 %', '-17 %', '-25 %'],
        descEs: (v) => `Reduce un ${v} el tiempo de reutilización al colocar o añadir mejoras a tu campamento.`,
        descEn: (v) => `Reduces the cooldown on placing and adding campsite features by ${v}.`,
        shortEs: (v) => `${v} enfriamiento de mejoras de hoguera`,
        shortEn: (v) => `${v} campsite feature placement cooldown`,
        tipEs: 'Puente directo para desbloquear Viajero frecuente (-50 % costo y +20 % velocidad de vuelo).'
      },
      {
        id: 'field_medicine',
        row: 2,
        maxRanks: 2,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/adv_field_medicine.jpg',
        nameEs: 'Medicina de campo',
        nameEn: 'Field Medicine',
        values: ['-5 s', '-10 s'],
        descEs: (v) => `Reduce ${v} la duración de Recién vendado al usar Primeros auxilios en mundo abierto (no aplica en instancias ni BGs).`,
        descEn: (v) => `Reduces Recently Bandaged duration by ${v} in the open world (inactive in instances and BGs).`,
        shortEs: (v) => `${v} debuff Recién vendado en mundo`,
        shortEn: (v) => `${v} Recently Bandaged debuff (world)`,
        tipEs: 'Seguro de vida económico en Hardcore y clases cuerpo a cuerpo sin curación propia.'
      },
      {
        id: 'high_alert',
        row: 2,
        maxRanks: 2,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/adv_high_alert.jpg',
        nameEs: 'Alerta máxima',
        nameEn: 'High Alert',
        values: ['+1 nivel', '+2 niveles'],
        valuesEn: ['+1 level', '+2 levels'],
        descEs: (v) => `Aumenta tu detección de sigilo contra enemigos cercanos como si tuvieras ${v} más (no aplica en campos de batalla).`,
        descEn: (v) => `Increases stealth detection range as if your character were ${v} higher (inactive in BGs).`,
        shortEs: (v) => `Detección de sigilo equivalente a ${v}`,
        shortEn: (v) => `Stealth detection boosted by ${v}`,
        tipEs: 'Evita emboscadas de felinos invisibles en Tuercespina y pícaros en servidores PvP.'
      },
      {
        id: 'frequent_flier',
        row: 3,
        maxRanks: 1,
        reqTreePts: 10,
        reqParent: { id: 'field_guide', ranks: 3 },
        icon: 'assets/iconos/legado/adv_frequent_flier.jpg',
        nameEs: 'Viajero frecuente',
        nameEn: 'Frequent Flier',
        values: ['-50 % oro · +20 % vel.'],
        descEs: () => 'Todas las rutas de vuelo cuestan un 50 % menos de oro y tu montura de vuelo viaja un 20 % más rápido.',
        descEn: () => '50% gold discount on all flight paths and flight path mounts fly 20% faster.',
        shortEs: () => 'Vuelos -50 % de oro y +20 % más rápidos',
        shortEn: () => 'Flights cost -50% gold & fly +20% faster',
        tipEs: 'Una de las mejores ventajas de calidad de vida para cruzar Kalimdor y Reinos del Este.'
      }
    ]
  },
  {
    id: 'professions',
    nameEs: 'Oficios',
    nameEn: 'Professions',
    subEs: 'Recolección doble de raros, subida de oficios, descuentos y esencias diarias',
    subEn: 'Rare gathering yields, crafting skill-ups, vendor discounts & daily essences',
    accent: '#f5b942',
    perks: [
      {
        id: 'working_overtime',
        row: 1,
        maxRanks: 5,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/prof_overtime.jpg',
        nameEs: 'Horas extra',
        nameEn: 'Working Overtime',
        values: ['+4 %', '+8 %', '+12 %', '+16 %', '+20 %'],
        descEs: (v) => `Aumenta un ${v} la probabilidad de ganar un punto de habilidad en profesiones primarias, secundarias y de clase (como Ganzúa).`,
        descEn: (v) => `Increases chance to gain a skill point from primary, secondary, and class tradeskills (like Lockpicking) by ${v}.`,
        shortEs: (v) => `${v} prob. de subir puntos de oficio y Ganzúa`,
        shortEn: (v) => `${v} skill-up chance on all tradeskills`,
        tipEs: 'Ahorra docenas de materiales caros en el tramo naranja/amarillo 240–300.'
      },
      {
        id: 'bountiful_harvest',
        row: 1,
        maxRanks: 5,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/prof_bountiful.jpg',
        nameEs: 'Cosecha abundante',
        nameEn: 'Bountiful Harvest',
        values: ['+20 %', '+40 %', '+60 %', '+80 %', '+100 %'],
        descEs: (v) => `Obtienes un ${v} más de materiales escasos/raros en Minería, Herboristería y Desuello (Cristales arcanos, Loto negro, gemas raras).`,
        descEn: (v) => `Increases discovery of scarce materials from Mining, Herbalism, and Skinning by ${v}.`,
        shortEs: (v) => `${v} materiales raros (Loto, Cristales, Pieles)`,
        shortEn: (v) => `${v} scarce drops (Black Lotus, Arcane Crystal)`,
        tipEs: 'Obligatoria 5/5 en cualquier personaje recolector: se suma al buff de nodos del servidor.'
      },
      {
        id: 'bartering',
        row: 2,
        maxRanks: 2,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/prof_bartering.jpg',
        nameEs: 'Regateo',
        nameEn: 'Bartering',
        values: ['-5 %', '-10 %'],
        descEs: (v) => `Reduce un ${v} el precio en oro de todos los objetos comprados a vendedores (se acumula con el descuento de reputación).`,
        descEn: (v) => `Reduces the gold price of items purchased from all vendors by ${v} (stacks with reputation discounts).`,
        shortEs: (v) => `${v} precio en todos los vendedores NPC`,
        shortEn: (v) => `${v} gold cost at all NPC vendors`,
        tipEs: 'Póntelo antes de comprar la montura épica o lotes grandes de viales e hilos rúnicos.'
      },
      {
        id: 'performance_bonus',
        row: 2,
        maxRanks: 3,
        reqTreePts: 5,
        reqParent: { id: 'bountiful_harvest', ranks: 5 },
        icon: 'assets/iconos/legado/prof_perf_bonus.jpg',
        nameEs: 'Bono de rendimiento',
        nameEn: 'Performance Bonus',
        values: ['5 %', '10 %', '15 %'],
        descEs: (v) => `${v} de probabilidad de recibir +100 % de Favor de Mercader al entregar cajas de suministros de Comercio/Logística.`,
        descEn: (v) => `${v} chance to earn +100% additional Merchant's Favor when turning in supply crates.`,
        shortEs: (v) => `${v} prob. de doble Favor en cajas de comercio`,
        shortEn: (v) => `${v} chance for +100% Favor on supply crates`,
        tipEs: 'Solo vale la pena si estás subiendo reputación comercial con cajas.'
      },
      {
        id: 'master_chef',
        row: 2,
        maxRanks: 5,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/prof_master_chef.jpg',
        nameEs: 'Maestro chef',
        nameEn: 'Master Chef',
        values: ['10 %', '20 %', '30 %', '40 %', '50 %'],
        descEs: (v) => `Tus recetas de Cocina tienen un ${v} de probabilidad de fabricar una ración adicional gratis.`,
        descEn: (v) => `Cooking recipes have a ${v} chance to create an additional extra result.`,
        shortEs: (v) => `${v} prob. de fabricar comida doble en Cocina`,
        shortEn: (v) => `${v} chance to craft extra Cooking portions`,
        tipEs: 'Convierte ingredientes baratos de comida de nivel 60 en ganancia neta en subasta.'
      },
      {
        id: 'luremaster',
        row: 2,
        maxRanks: 2,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/prof_luremaster.jpg',
        nameEs: 'Maestro del señuelo',
        nameEn: 'Luremaster',
        values: ['25 %', '50 %'],
        descEs: (v) => `Mientras tengas un señuelo de pesca activo, tienes un ${v} de probabilidad de pescar un pez extra.`,
        descEn: (v) => `While a fishing lure is active, grants a ${v} chance to catch an extra fish.`,
        shortEs: (v) => `${v} prob. de pescar pez doble con señuelo`,
        shortEn: (v) => `${v} chance to catch extra fish with lure`,
        tipEs: 'Excelente junto a Maestro chef si farmeas Anguilas escama pétrea o Pargos.'
      },
      {
        id: 'dedicated_study',
        row: 3,
        maxRanks: 1,
        reqTreePts: 10,
        reqParent: { id: 'bartering', ranks: 2 },
        icon: 'assets/iconos/legado/prof_dedicated_study.jpg',
        nameEs: 'Estudio dedicado',
        nameEn: 'Dedicated Study',
        values: ['+1 oficio / 2–4 Esencias'],
        descEs: () => 'Cada 23 h sube +1 tu oficio primario o secundario más bajo. Si ya tienes TODOS tus oficios al 300, te entrega de 2 a 4 Esencias Elementales aleatorias gratis.',
        descEn: () => 'Every 23h grants +1 skill to your lowest primary/secondary profession. If all are 300, awards 2–4 random Elemental Essences instead.',
        shortEs: () => 'Cada 23 h: +1 oficio o 2–4 Esencias si eres 300',
        shortEn: () => 'Every 23h: +1 skill or 2–4 Essences if all 300',
        tipEs: 'Truco de oro pasivo: si subes Cocina, Pesca, Primeros auxilios y tus 2 primarias a 300, imprime Esencias cada día.'
      }
    ]
  },
  {
    id: 'resourcefulness',
    nameEs: 'Ingenio',
    nameEn: 'Resourcefulness',
    subEs: 'Ahorro de reparaciones, doble duración de buffs, PvP y reputación',
    subEn: 'Repair savings, double buff durations, free reagents, PvP & reputation',
    accent: '#34d399',
    perks: [
      {
        id: 'gourmand',
        row: 1,
        maxRanks: 3,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/res_gourmand.jpg',
        nameEs: 'Gourmet',
        nameEn: 'Gourmand',
        values: ['+33 %', '+67 %', '+100 %'],
        descEs: (v) => `Aumenta un ${v} la duración de los beneficios obtenidos al comer.`,
        descEn: (v) => `Increases the duration of beneficial food buffs by ${v}.`,
        shortEs: (v) => `${v} duración de beneficios de comida`,
        shortEn: (v) => `${v} duration on all food buffs`,
        tipEs: 'A 3/3 tu comida de banda dura el doble y desbloquea Permanencia debajo.'
      },
      {
        id: 'reinforce',
        row: 1,
        maxRanks: 5,
        reqTreePts: 0,
        reqParent: null,
        icon: 'assets/iconos/legado/res_reinforce.jpg',
        nameEs: 'Reforzar',
        nameEn: 'Reinforce',
        values: ['-8 %', '-16 %', '-24 %', '-32 %', '-40 %'],
        descEs: (v) => `Reduce un ${v} la pérdida de durabilidad de tu equipo cuando mueres.`,
        descEn: (v) => `Reduces gear durability loss upon death by ${v}.`,
        shortEs: (v) => `${v} pérdida de durabilidad al morir`,
        shortEn: (v) => `${v} gear durability loss upon death`,
        tipEs: 'Te ahorra decenas de monedas de oro al mes en progresión de bandas y farmeos difíciles.'
      },
      {
        id: 'quick_and_dead',
        row: 2,
        maxRanks: 2,
        reqTreePts: 0,
        reqParent: { id: 'reinforce', ranks: 2 },
        icon: 'assets/iconos/legado/res_quick_dead.jpg',
        nameEs: 'Rápido y muerto',
        nameEn: 'The Quick and the Dead',
        values: ['+5 % fantasma · 1 min', '+10 % fantasma · 2 min'],
        valuesEn: ['+5% ghost · 1 min', '+10% ghost · 2 min'],
        descEs: (v) => `Corres más rápido muerto (${v.split(' · ')[0]}) y tus habilidades/buffs aliados o formas cuestan 0 recursos durante ${v.split(' · ')[1]} al resucitar (o hasta entrar en combate).`,
        descEn: (v) => `Faster ghost speed (${v.split(' · ')[0]}) and helpful spells/forms cost 0 resources for ${v.split(' · ')[1]} after resurrecting.`,
        shortEs: (v) => `${v.split(' · ')[0]} y buffs gratis ${v.split(' · ')[1]} al revivir`,
        shortEn: (v) => `${v.split(' · ')[0]} & free rebuffs for ${v.split(' · ')[1]}`,
        tipEs: 'Joya oculta en bandas y BGs: revives y tiras Entereza, Intelecto o Bendiciones sin vaciar tu barra de maná.'
      },
      {
        id: 'permanence',
        row: 2,
        maxRanks: 2,
        reqTreePts: 5,
        reqParent: { id: 'gourmand', ranks: 3 },
        icon: 'assets/iconos/legado/res_permanence.jpg',
        nameEs: 'Permanencia',
        nameEn: 'Permanence',
        values: ['+50 %', '+100 %'],
        descEs: (v) => `Mantiene activos un ${v} más de tiempo tus beneficios de grupo, buffs de banda y descanso de campamento.`,
        descEn: (v) => `Extends group buffs, raid class buffs, and campsite resting benefits by ${v}.`,
        shortEs: (v) => `${v} duración de buffs de clase, banda y hoguera`,
        shortEn: (v) => `${v} group, raid & campsite buff duration`,
        tipEs: 'Bendiciones de Paladín, Entereza, Intelecto y Marca de lo Salvaje durando el doble en toda la raid.'
      },
      {
        id: 'diplomat',
        row: 2,
        maxRanks: 5,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/res_diplomat.jpg',
        nameEs: 'Diplomático',
        nameEn: 'Diplomat',
        values: ['+2 %', '+4 %', '+6 %', '+8 %', '+10 %'],
        descEs: (v) => `Aumenta un ${v} todas tus ganancias de reputación con facciones.`,
        descEn: (v) => `Increases all faction reputation gains by ${v}.`,
        shortEs: (v) => `${v} ganancia de reputación con facciones`,
        shortEn: (v) => `${v} reputation gained with all factions`,
        tipEs: 'Recorta horas enteras camino a Exaltado en Alba Argenta, Hidraxianos o facciones de BG.'
      },
      {
        id: 'for_great_honor',
        row: 2,
        maxRanks: 5,
        reqTreePts: 5,
        reqParent: null,
        icon: 'assets/iconos/legado/res_great_honor.jpg',
        nameEs: 'Por gran honor',
        nameEn: 'For Great Honor',
        values: ['+2 %', '+4 %', '+6 %', '+8 %', '+10 %'],
        descEs: (v) => `Aumenta un ${v} los Puntos de Honor obtenidos en PvP.`,
        descEn: (v) => `Increases Honor Points gained from PvP by ${v}.`,
        shortEs: (v) => `${v} Puntos de Honor ganados en PvP`,
        shortEn: (v) => `${v} Honor Points earned in PvP`,
        tipEs: 'Obligatorio 5/5 si estás subiendo hacia Rango 10–14 en Campos de Batalla.'
      },
      {
        id: 'reagent_economy',
        row: 3,
        maxRanks: 1,
        reqTreePts: 10,
        reqParent: { id: 'quick_and_dead', ranks: 2 },
        icon: 'assets/iconos/legado/res_reagent_eco.jpg',
        nameEs: 'Economía de componentes',
        nameEn: 'Reagent Economy',
        values: ['0 componentes de vendedor'],
        descEs: () => 'Tus habilidades de clase ya no consumen componentes comprados en vendedor (velas, polvos, símbolos, ankhs) y mejoras de hoguera Tier 1 gratis.',
        descEn: () => 'Class abilities no longer require vendor-bought reagents, and Tier 1 camp features cost zero reagents.',
        shortEs: () => '0 velas/polvos/símbolos en buffs de clase y hoguera',
        shortEn: () => 'Zero vendor reagents for class buffs & Tier 1 camp',
        tipEs: 'Sacerdotes, Paladines, Magos, Druidas y Chamanes dejan de gastar oro y huecos de bolsa en componentes para siempre.'
      }
    ]
  }
];

export const LEGACY_PRESETS = [
  {
    id: 'leveo-alts',
    icon: 'assets/iconos/legado/adv_frequent_flier.jpg',
    badgeEs: '1–60 · Más usada',
    badgeEn: '1–60 · Most popular',
    nameEs: 'Subir 1–60 y Alts Turbo',
    nameEn: '1–60 & Fast Alt Leveling',
    summaryEs: 'Talentos desde nivel 5, +20 % descanso, vuelos a mitad de precio (+20 % rápidos) y -16 % reparación.',
    summaryEn: 'Talents starting at Lvl 5, +20% rested XP, half-price (+20% faster) flights, and -16% repairs.',
    points: {
      well_rested: 5,
      talented: 5,
      field_guide: 3,
      frequent_flier: 1,
      reinforce: 2
    }
  },
  {
    id: 'farmeo-oro',
    icon: 'assets/iconos/legado/prof_bountiful.jpg',
    badgeEs: 'Economía · #oro60',
    badgeEn: 'Gold · #oro60',
    nameEs: 'Farmeo de Oro y Recolección',
    nameEn: 'Gold Farming & Gathering',
    summaryEs: '+100 % materiales raros (Loto/Cristales), -10 % en vendedores, Esencias diarias gratis al 300 y -40 % desgaste al morir.',
    summaryEn: '+100% scarce materials, -10% vendor prices, free daily Elemental Essences at 300, and -40% death durability.',
    points: {
      bountiful_harvest: 5,
      working_overtime: 3,
      bartering: 2,
      dedicated_study: 1,
      reinforce: 5
    }
  },
  {
    id: 'raids-60',
    icon: 'assets/iconos/legado/res_permanence.jpg',
    badgeEs: 'Bandas · Nv. 60',
    badgeEn: 'Raids · Lvl 60',
    nameEs: 'Raids y Mazmorras Nv. 60',
    nameEn: 'Lvl 60 Raids & Dungeons',
    summaryEs: 'Comida y buffs de banda al doble de duración (+100 %), 0 gasto en velas/polvos, re-buffeo gratis tras wipe y -40 % reparación.',
    summaryEn: 'Double food & raid buff duration (+100%), zero vendor reagents, free post-wipe rebuffs, and -40% wipe repair cost.',
    points: {
      gourmand: 3,
      reinforce: 5,
      quick_and_dead: 2,
      permanence: 2,
      reagent_economy: 1,
      diplomat: 3
    }
  },
  {
    id: 'pvp-honor',
    icon: 'assets/iconos/legado/res_great_honor.jpg',
    badgeEs: 'Rango 14 · BGs',
    badgeEn: 'Rank 14 · BGs',
    nameEs: 'PvP y Campos de Batalla',
    nameEn: 'PvP & Honor Grind',
    summaryEs: '+10 % Honor ganado, +8 % reputación de BGs y resurrección rápida en cementerio con 2 min de buffs sin gastar maná.',
    summaryEn: '+10% Honor gained, +8% BG reputation, faster ghost run, and 2 min zero-mana rebuffs at the graveyard.',
    points: {
      reinforce: 4,
      gourmand: 1,
      quick_and_dead: 2,
      for_great_honor: 5,
      diplomat: 4
    }
  },
  {
    id: 'hardcore',
    icon: 'assets/iconos/legado/adv_thrill.jpg',
    badgeEs: '4 Feb · Cero Muertes',
    badgeEn: 'Feb 4 · Zero Deaths',
    nameEs: 'Hardcore · Supervivencia',
    nameEn: 'Hardcore · Survival',
    summaryEs: 'Cero puntos desperdiciados en morir: +5 % vida/maná al matar, vendas cada 50 s, +2 niveles anti-sigilo y comida +67 %.',
    summaryEn: 'Zero points wasted on death perks: +5% HP/Mana on kill, -10s bandage CD, +2 stealth detection, and +67% food.',
    points: {
      thrill_of_adventure: 5,
      well_rested: 5,
      field_medicine: 2,
      high_alert: 2,
      gourmand: 2
    }
  }
];

// Ruta matematica mas rapida para desbloquear tus primeros 16 puntos sin raidear ni subir Rango 14
export const LEGACY_FAST_STEPS = [
  {
    id: 'step_main_60',
    pts: 3,
    tagEs: 'Paso 1 · Tu personaje principal',
    tagEn: 'Step 1 · Your main character',
    titleEs: 'Tu primera clase al Nv. 25, 45 y 60',
    titleEn: 'Your first class to Lvl 25, 45 & 60',
    descEs: 'Cada una de las 9 clases da 1 punto al llegar por primera vez a 25, otro al 45 y otro al 60 (3 puntos automáticos en tu main).',
    descEn: 'Each of the 9 base classes awards 1 point the first time you hit Lvl 25, 45, and 60 (3 automatic points on your main).'
  },
  {
    id: 'step_2_crafts_main',
    pts: 6,
    tagEs: 'Paso 2 · Ojo a la trampa #1',
    tagEn: 'Step 2 · Watch Trap #1',
    titleEs: '2 Profesiones de Fabricación a 150, 225 y 300',
    titleEn: '2 Crafting Professions to 150, 225 & 300',
    descEs: 'Minería, Herboristería y Desuello NO dan puntos de Legado. Solo cuentan las 6 de creación (Alquimia, Herrería, Encantamiento, Ingeniería, Peletería y Sastrería): 3 puntos cada una = +6 puntos.',
    descEn: 'Mining, Herbalism, and Skinning award ZERO Legacy Points. Only the 6 crafting tradeskills count (Alchemy, Blacksmithing, Enchanting, Engineering, Leatherworking, Tailoring): 3 pts each = +6 pts.'
  },
  {
    id: 'step_explore_dng',
    pts: 3,
    tagEs: 'Paso 3 · Sin crear alters todavía',
    tagEn: 'Step 3 · Still on your main',
    titleEs: 'Exploración de mapas y hitos de Mazmorras / Aventura',
    titleEn: 'Map Exploration & Dungeon / Adventure milestones',
    descEs: 'Mientras subes al 60 y haces tus mazmorras base completas de golpe entre 2 y 3 desafíos de la pestaña Aventura/Mazmorras (ya vas en 12 puntos).',
    descEn: 'While leveling to 60 and clearing core dungeons you naturally complete 2–3 Adventure/Dungeon challenges (bringing you to 12 points).'
  },
  {
    id: 'step_2_alts_25',
    pts: 4,
    tagEs: 'Paso 4 · El acelerador final a 16/16',
    tagEn: 'Step 4 · Final push to 16/16',
    titleEs: '2 alters rápidos al Nv. 25 + Sastrería / Peletería a 150',
    titleEn: '2 quick Lvl 25 alts + Tailoring / Leatherworking to 150',
    descEs: 'Subir una clase distinta a Nv. 25 con Bien descansado toma pocas horas (+1 pt por clase) y llevar Sastrería o Peletería barata solo hasta 150 te da +1 pt instantáneo por oficio hasta cerrar tus 16/16.',
    descEn: 'Leveling a new class to 25 with Well Rested takes just a few hours (+1 pt per class), and pushing cheap Tailoring/Leatherworking to 150 adds +1 instant pt each to hit 16/16.'
  }
];

export const LEGACY_CHALLENGE_GROUPS = [
  {
    id: 'classes_27',
    maxPts: 27,
    nameEs: '9 Clases (Nv. 25 / 45 / 60)',
    nameEn: '9 Classes (Lvl 25 / 45 / 60)',
    noteEs: '3 puntos por cada clase única (no repite si subes dos Magos).',
    noteEn: '3 points per unique class (leveling duplicate classes does not repeat).'
  },
  {
    id: 'crafts_18',
    maxPts: 18,
    nameEs: '6 Oficios de Creación (150 / 225 / 300)',
    nameEn: '6 Crafting Professions (150 / 225 / 300)',
    noteEs: 'Alquimia, Herrería, Encantamiento, Ingeniería, Peletería y Sastrería (Recolección = 0 pts).',
    noteEn: 'Alchemy, Blacksmithing, Enchanting, Engineering, Leatherworking & Tailoring (Gathering = 0 pts).'
  },
  {
    id: 'pvp_12',
    maxPts: 12,
    nameEs: 'PvP y Facciones de BG (Rangos 3–14 y Exaltado)',
    nameEn: 'PvP & BG Factions (Ranks 3–14 & Exalted)',
    noteEs: 'Rangos 3, 7, 10, 13, 14 + Exaltado en las 4 BGs + objetivos de Campo de Honor.',
    noteEn: 'Ranks 3, 7, 10, 13, 14 + Exalted with all 4 BGs + Field of Honor objectives.'
  },
  {
    id: 'adv_raids_8',
    maxPts: 8,
    nameEs: 'Exploración, Mazmorras y Bandas',
    nameEn: 'Exploration, Dungeons & Raids',
    noteEs: 'Descubrir regiones, cadenas clásicas y limpiar jefes de mazmorras y bandas.',
    noteEn: 'Map exploration, classic questlines, and milestone dungeon/raid bosses.'
  }
];

export const LEGACY_REWARD_TRACK = [
  {
    pts: 15,
    icon: 'assets/iconos/legado/rew_15_rifle.jpg',
    nameEs: 'Rifle de aire réplica de Forjaz',
    nameEn: 'Holstered Replica Ironforge Air Rifle',
    typeEs: 'Juguete cosmético de cuenta',
    typeEn: 'Account cosmetic toy'
  },
  {
    pts: 25,
    icon: 'assets/iconos/legado/rew_25_cub.jpg',
    nameEs: 'Osezno espectral',
    nameEn: 'Spectral Bear Cub',
    typeEs: 'Mascota acompañante',
    typeEn: 'Companion pet'
  },
  {
    pts: 40,
    icon: 'assets/iconos/legado/rew_40_tabard.jpg',
    nameEs: 'Tabardo del Oso Espectral',
    nameEn: 'Spectral Bear Tabard',
    typeEs: 'Tabardo exclusivo de cuenta',
    typeEn: 'Account-wide tabard'
  },
  {
    pts: 55,
    icon: 'assets/iconos/legado/rew_55_bear.jpg',
    nameEs: 'Riendas del Oso Espectral',
    nameEn: 'Reins of the Spectral Bear',
    typeEs: 'Montura épica Nv. 60 (puedes saltarte 10 de los 65 desafíos)',
    typeEn: 'Epic Lvl 60 Mount (you can skip 10 of the 65 challenges)'
  }
];
