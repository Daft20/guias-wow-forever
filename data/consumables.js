// Motor de Consumibles 1-60 y Planificador de Acampada para WoW Forever 1.60.1
// Base completa de 239 consumibles, 30 pociones situacionales y 9 muebles de acampada.
// Nombres oficiales ES/EN e iconos locales verificados desde Wowhead Forever XML.

export const MIN_AH_STOCK = 3;

export const ROLE_WEIGHTS = {
  str: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, str: 2, agi: 1, ap: 1, map: 1, wdmg: 4, pdmg: 4, crit: 25, hit: 20, haste: 15, prec: 12 },
  agi: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, str: 1, agi: 2, ap: 1, map: 1, wdmg: 5, pdmg: 5, crit: 25, hit: 20, haste: 15, prec: 12 },
  hunter: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, agi: 2, ap: 1, crit: 25, hit: 20, haste: 15, mp5: 0.7, int: 0.35 },
  enh: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, str: 2, agi: 1.5, ap: 1, map: 1, wdmg: 4, pdmg: 4, crit: 25, sp: 0.6, school: 0.6, hit: 20, haste: 15, prec: 12 },
  feral: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, str: 2, agi: 2, ap: 1, map: 1, wdmg: 3, pdmg: 3, crit: 25, hit: 20, haste: 15, prec: 12 },
  tank: { sta: 2, health: 0.2, armor: 0.08, hp5: 1, str: 1.5, agi: 1, ap: 0.7, map: 0.7, wdmg: 3, pdmg: 3, crit: 15, hit: 10, haste: 8, prec: 10 },
  caster: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, sp: 1, school: 1, int: 0.4, mp5: 0.8, scrit: 12, mana: 0.03 },
  healer: { sta: 0.5, health: 0.05, armor: 0.03, hp5: 0.6, heal: 1, int: 0.6, spi: 0.5, mp5: 2, scrit: 6, mana: 0.04 }
};

const SPEC_BONUS = {
  'Paladín:Retribución': { school: 0.8, sp: 0.5, mp5: 0.6 },
  'Paladín:Protección': { school: 0.8, sp: 0.5, mp5: 0.6 },
  'Sacerdote:Sombras': { spi: 0.2 },
  'Druida:Equilibrio': { spi: 0.2 }
};

const LUXURY_BONUS = {
  'Paladín:Retribución': { sp: 0.6, int: 0.3 },
  'Paladín:Protección': { int: 0.3 },
  'Chamán:Mejora': { int: 0.5 },
  'Cazador:Dominio de Bestias': { int: 0.2 },
  'Cazador:Puntería': { int: 0.2 },
  'Cazador:Supervivencia': { int: 0.2 }
};

const DEFENSIVE_STATS = ['armor', 'health', 'hp5', 'sta'];

export const DEFAULT_SELF_BUFFS = {
  Mago: ['int'],
  Sacerdote: ['fort'],
  Druida: ['motw'],
  Chamán: ['sof']
};

export const CLASS_BUFF_OPTIONS = [
  { id: 'might', label: 'Bendición de poderío', labelEn: 'Blessing of Might', statHint: 'Paladín / Magnetita', statHintEn: 'Paladin / Lodestone', conflictsCamp: [279960], conflictsStat: [] },
  { id: 'sof', label: 'Tótem Fuerza de la tierra', labelEn: 'Strength of Earth Totem', statHint: 'Chamán / Rueda de afilar', statHintEn: 'Shaman / Sharpening Wheel', conflictsCamp: [279944], conflictsStat: [] },
  { id: 'int', label: 'Intelecto Arcano', labelEn: 'Arcane Intellect', statHint: 'Mago / Vela de incienso', statHintEn: 'Mage / Incense Candle', conflictsCamp: [279962], conflictsStat: ['int'] },
  { id: 'fort', label: 'Palabra de poder: entereza', labelEn: 'Power Word: Fortitude', statHint: 'Sacerdote / Botiquín', statHintEn: 'Priest / First Aid Kit', conflictsCamp: [279968], conflictsStat: [] },
  { id: 'spi', label: 'Espíritu divino', labelEn: 'Divine Spirit', statHint: 'Sacerdote / Estandarte', statHintEn: 'Priest / Faction Banner', conflictsCamp: [279973, 279972], conflictsStat: [] },
  { id: 'wis', label: 'Bendición de sabiduría', labelEn: 'Blessing of Wisdom', statHint: 'Paladín / Pozo de maná', statHintEn: 'Paladin / Mana Well', conflictsCamp: [279956], conflictsStat: [] },
  { id: 'motw', label: 'Marca de lo Salvaje', labelEn: 'Mark of the Wild', statHint: 'Druida / Laúd encantado', statHintEn: 'Druid / Enchanted Lute', conflictsCamp: [279976], conflictsStat: [] },
  { id: 'kings', label: 'Bendición de los Reyes', labelEn: 'Blessing of Kings', statHint: 'Paladín / Pecera', statHintEn: 'Paladin / Fish Bowl', conflictsCamp: [279967], conflictsStat: [] },
  { id: 'crit_aura', label: 'Aura de lechúcico / Manada', labelEn: 'Moonkin / Leader of the Pack', statHint: 'Druida / Silla', statHintEn: 'Druid / Camp Chair', conflictsCamp: [279979], conflictsStat: [] }
];

export const CONSUMABLE_SPECS = {
  Guerrero: {
    Armas: { role: 'dps', wRole: 'str', roleEs: 'DPS Melee', roleEn: 'Melee DPS', kinds: ['filo', 'contundente'], school: null, note: 'Prioriza comidas de Poder de ataque o Fuerza, piedras de afilar y elixires de Fuerza y Agilidad.', noteEn: 'Prioritize Attack Power or Strength food, sharpening stones and Strength/Agility elixirs.' },
    Furia: { role: 'dps', wRole: 'str', roleEs: 'DPS Doble Arma', roleEn: 'Dual-Wield DPS', kinds: ['filo', 'contundente'], school: null, note: 'Con doble arma necesitas dos piedras de afilar o dos contrapesos.', noteEn: 'Dual-wield needs two sharpening stones or two weightstones.' },
    Protección: { role: 'tank', wRole: 'tank', roleEs: 'Tanque', roleEn: 'Tank', kinds: ['filo', 'contundente'], school: null, note: 'Tanque prioriza Aguante, vida, armadura y Fuerza para mitigar golpes y sostener amenaza.', noteEn: 'Tank prioritizes Stamina, health, armor and Strength for mitigation and threat.' }
  },
  Paladín: {
    Retribución: { role: 'dps', wRole: 'str', roleEs: 'DPS Híbrido', roleEn: 'Hybrid DPS', kinds: ['filo', 'contundente'], school: 'holy', note: 'Retribución aprovecha daño Sagrado (Elixir de Poder Sagrado Nv. 40) encima de Fuerza y Agilidad.', noteEn: 'Retribution scales with Holy damage (Elixir of Holy Power Lvl 40) on top of Strength and Agility.' },
    Protección: { role: 'tank', wRole: 'tank', roleEs: 'Tanque', roleEn: 'Tank', kinds: ['filo', 'contundente'], school: 'holy', note: 'Consagración y Sello de rectitud escalan con daño Sagrado junto a Aguante y armadura.', noteEn: 'Consecration and Seal of Righteousness scale with Holy damage alongside Stamina and armor.' },
    Sagrado: { role: 'heal', wRole: 'healer', roleEs: 'Sanador', roleEn: 'Healer', kinds: ['caster', 'oil_sp', 'oil_mana'], school: null, note: 'Prioriza poder de sanación, MP5, aceite de maná y los nuevos tés de sanación de Forever.', noteEn: 'Prioritize Healing Power, MP5, Mana Oil and Forever healing teas.' }
  },
  Pícaro: {
    Combate: { role: 'dps', wRole: 'agi', roleEs: 'DPS Melee', roleEn: 'Melee DPS', kinds: ['filo', 'contundente'], school: null, note: 'Los venenos se apilan ENCIMA de las piedras de afilar en WoW Forever, así que usa ambos. Con dos armas o dagas lleva dos piedras.', noteEn: 'Poisons stack ON TOP of sharpening stones in WoW Forever, so use both. Two weapons or daggers need two stones.' },
    Asesinato: { role: 'dps', wRole: 'agi', roleEs: 'DPS Dagas', roleEn: 'Dagger DPS', kinds: ['filo', 'contundente'], school: null, note: 'Con dagas prioriza comidas de Poder de ataque, Agilidad o Crítico, piedras de afilar en ambas dagas y venenos propios.', noteEn: 'With daggers prioritize Attack Power, Agility or Crit food, sharpening stones on both daggers and poisons.' },
    Sutileza: { role: 'dps', wRole: 'agi', roleEs: 'DPS Sigilo', roleEn: 'Stealth DPS', kinds: ['filo', 'contundente'], school: null, note: 'Agilidad, daño de arma, Poder de ataque y crítico maximizan tus remates desde sigilo.', noteEn: 'Agility, weapon damage, Attack Power and crit maximize your stealth openers.' }
  },
  Cazador: {
    'Dominio de Bestias': { role: 'dps', wRole: 'hunter', roleEs: 'DPS a Distancia', roleEn: 'Ranged DPS', kinds: ['oil_mana', 'filo', 'contundente'], school: null, note: 'Las piedras de afilar no afectan disparos a distancia, pero desde Nv. 20 puedes aplicar Aceite de maná en tu arma cuerpo a cuerpo para regenerar maná gratis mientras disparas. Prioriza Agilidad, Poder de ataque y MP5.', noteEn: 'Sharpening stones do not affect ranged shots, but at Lvl 20+ you can apply Mana Oil to your melee stat-stick for free mana regen while shooting. Prioritize Agility, Attack Power and MP5.' },
    Puntería: { role: 'dps', wRole: 'hunter', roleEs: 'DPS a Distancia', roleEn: 'Ranged DPS', kinds: ['oil_mana', 'filo', 'contundente'], school: null, note: 'Agilidad, Poder de ataque y crítico son tus estadísticas reinas. Desde Nv. 20 suma Aceite de maná en tu arma cuerpo a cuerpo para no parar a beber.', noteEn: 'Agility, Attack Power and crit rule Marksmanship. At Lvl 20+ add Mana Oil to your melee weapon to cut down drinking downtime.' },
    Supervivencia: { role: 'dps', wRole: 'hunter', roleEs: 'DPS a Distancia', roleEn: 'Ranged DPS', kinds: ['oil_mana', 'filo', 'contundente'], school: null, note: 'Prioriza comidas de Poder de ataque y Agilidad, elixires de Agilidad/MP5 y Aceite de maná desde Nv. 20 en tu arma cuerpo a cuerpo.', noteEn: 'Prioritize Attack Power and Agility food, Agility/MP5 elixirs and Mana Oil at Lvl 20+ on your melee weapon.' }
  },
  Chamán: {
    Mejora: { role: 'dps', wRole: 'enh', roleEs: 'DPS Melee', roleEn: 'Melee DPS', kinds: ['contundente', 'filo'], school: 'nature', note: 'Mejora escala con Fuerza, Agilidad y también daño con hechizos de Naturaleza en Máximo y Lujo.', noteEn: 'Enhancement scales with Strength, Agility and Nature spell damage in Max and Luxury sets.' },
    Elemental: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'nature', note: 'Prioriza daño con hechizos, daño de Naturaleza (Nv. 55) y Aceite de zahorí.', noteEn: 'Prioritize Spell Damage, Nature Power (Lvl 55) and Wizard Oil.' },
    Restauración: { role: 'heal', wRole: 'healer', roleEs: 'Sanador', roleEn: 'Healer', kinds: ['caster', 'oil_sp', 'oil_mana'], school: null, note: 'Tés de sanación, MP5 y Aceite de maná sostienen tus curaciones sin quedarte seco.', noteEn: 'Healing teas, MP5 and Mana Oil keep your heals rolling through long fights.' }
  },
  Druida: {
    'Feral (Gato / DPS)': { role: 'dps', wRole: 'feral', roleEs: 'DPS Melee', roleEn: 'Melee DPS', kinds: ['contundente', 'filo', 'oil_mana'], school: null, note: 'En forma de gato prioriza Agilidad, Fuerza, Poder de ataque y Crítico. Aplica el contrapeso antes de transformarte.', noteEn: 'In Cat Form prioritize Agility, Strength, Attack Power and Crit. Apply the weightstone before shifting.' },
    'Feral (Oso / Tanque)': { role: 'tank', wRole: 'tank', roleEs: 'Tanque', roleEn: 'Tank', kinds: ['contundente', 'filo', 'oil_mana'], school: null, note: 'En forma de oso prioriza Aguante, vida, armadura y Fuerza. Aplica el contrapeso antes de transformarte.', noteEn: 'In Bear Form prioritize Stamina, health, armor and Strength. Apply the weightstone before shifting.' },
    Restauración: { role: 'heal', wRole: 'healer', roleEs: 'Sanador', roleEn: 'Healer', kinds: ['caster', 'oil_sp', 'oil_mana'], school: null, note: 'Poder de sanación, MP5 y Espíritu te permiten encadenar pulls en mazmorra sin parar a beber.', noteEn: 'Healing Power, MP5 and Spirit keep dungeon pulls nonstop.' },
    Equilibrio: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'nature', note: 'Prioriza daño con hechizos, Aceite de zahorí y crítico con hechizos.', noteEn: 'Prioritize Spell Damage, Wizard Oil and spell crit.' }
  },
  Sacerdote: {
    Disciplina: { role: 'heal', wRole: 'healer', roleEs: 'Sanador / Escudos', roleEn: 'Healer / Shields', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'holy', note: 'Tés de sanación, MP5, Espíritu e Intelecto sostienen tus escudos y curaciones.', noteEn: 'Healing teas, MP5, Spirit and Intellect fuel shields and heals.' },
    Sagrado: { role: 'heal', wRole: 'healer', roleEs: 'Sanador', roleEn: 'Healer', kinds: ['caster', 'oil_sp', 'oil_mana'], school: null, note: 'Prioriza poder de sanación, MP5 y Espíritu con Aceite de maná brillante.', noteEn: 'Prioritize Healing Power, MP5 and Spirit with Brilliant Mana Oil.' },
    Sombras: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'shadow', note: 'Daño con hechizos y Elixir de poder de las Sombras se apilan juntos desde el 40.', noteEn: 'Spell Damage and Elixir of Shadow Power stack together at level 40+.' }
  },
  Mago: {
    'Escarcha AoE': { role: 'dps', wRole: 'caster', roleEs: 'DPS AoE', roleEn: 'AoE DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'frost', note: 'Elixires y pergaminos de Intelecto se omiten porque no se apilan con tu propio Intelecto Arcano.', noteEn: 'Intellect elixirs and scrolls are skipped because they do not stack with Arcane Intellect.' },
    Escarcha: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'frost', note: 'Combina Aceite de zahorí, comida de daño con hechizos, Elixir Arcano y Poder de Escarcha.', noteEn: 'Stack Wizard Oil, Spell Damage food, Arcane Elixir and Frost Power.' },
    Fuego: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'fire', note: 'Fuego escala fortísimo con crítico, Elixir Arcano y Poder de Fuego.', noteEn: 'Fire scales hard with crit, Arcane Elixir and Firepower.' },
    Arcano: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: null, note: 'Omite Intelecto duplicado y apila daño con hechizos, MP5 y Aceite de zahorí.', noteEn: 'Skips duplicate Intellect and stacks Spell Damage, MP5 and Wizard Oil.' }
  },
  Brujo: {
    Aflicción: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'shadow', note: 'Tu Piedra de fuego o Piedra de hechizo se apila con el Aceite de zahorí. Combina Sombras y Arcano.', noteEn: 'Your Firestone or Spellstone stacks with Wizard Oil. Stack Shadow and Arcane elixirs.' },
    Demonología: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'shadow', note: 'Daño con hechizos, Sombras y comida de pescado/hechizos disparan tu velocidad.', noteEn: 'Spell Damage, Shadow Power and caster food push your pace way up.' },
    Destrucción: { role: 'dps', wRole: 'caster', roleEs: 'DPS Caster', roleEn: 'Caster DPS', kinds: ['caster', 'oil_sp', 'oil_mana'], school: 'shadow', note: 'Elixir de poder de las Sombras, Arcano y crítico con hechizos multiplican tus descargas.', noteEn: 'Shadow Power, Arcane Elixir and spell crit multiply your nukes.' }
  }
};

export const CONSUMABLE_ITEMS = [{"id":787,"n":"Caballa de piel escurridiza","en":"Slitherskin Mackerel","lvl":1,"slot":"food","g":["food"],"s":{"ap":6},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_24.jpg","fxEn":"6 Attack Power","fx":"6 Poder de ataque"},{"id":2680,"n":"Carne de lobo especiada","en":"Spiced Wolf Meat","lvl":1,"slot":"food","g":["food"],"s":{"agi":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_65.jpg","fxEn":"1 Agility","fx":"1 Agilidad"},{"id":2681,"n":"Carne de jabalí asado","en":"Roasted Boar Meat","lvl":1,"slot":"food","g":["food"],"s":{"str":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_18.jpg","fxEn":"1 Strength","fx":"1 Fuerza"},{"id":2682,"n":"Pinza de cangrejo cocida","en":"Cooked Crab Claw","lvl":1,"slot":"food","g":["food"],"s":{"int":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_birdbeck_02.jpg","fxEn":"1 Intellect","fx":"1 Intelecto"},{"id":2888,"n":"Costillas de jabalí a la cerveza","en":"Beer Basted Boar Ribs","lvl":1,"slot":"food","g":["food"],"s":{"str":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_48.jpg","fxEn":"1 Strength","fx":"1 Fuerza"},{"id":3663,"n":"Sopa de aleta de múrloc","en":"Murloc Fin Soup","lvl":1,"slot":"food","g":["food"],"s":{"sta":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"3 Stamina","fx":"3 Aguante"},{"id":5472,"n":"Kebab de araña Kaldorei","en":"Kaldorei Spider Kabob","lvl":1,"slot":"food","g":["food"],"s":{"sta":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_68.jpg","fxEn":"1 Stamina","fx":"1 Aguante"},{"id":5474,"n":"Carne de kodo asado","en":"Roasted Kodo Meat","lvl":1,"slot":"food","g":["food"],"s":{"sta":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_60.jpg","fxEn":"1 Stamina","fx":"1 Aguante"},{"id":5477,"n":"Estofado de zancudo","en":"Strider Stew","lvl":1,"slot":"food","g":["food"],"s":{"int":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"1 Intellect","fx":"1 Intelecto"},{"id":5525,"n":"Almejas hervidas","en":"Boiled Clams","lvl":1,"slot":"food","g":["food"],"s":{"sta":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_shell_02.jpg","fxEn":"1 Stamina","fx":"1 Aguante"},{"id":6290,"n":"Pececito luminoso","en":"Brilliant Smallfish","lvl":1,"slot":"food","g":["food"],"s":{"ap":2},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_07.jpg","fxEn":"2 Attack Power","fx":"2 Poder de ataque"},{"id":6888,"n":"Huevo cocido con hierbas","en":"Herb Baked Egg","lvl":1,"slot":"food","g":["food"],"s":{"sta":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_egg_03.jpg","fxEn":"1 Stamina","fx":"1 Aguante"},{"id":6890,"n":"Carne de oso ahumado","en":"Smoked Bear Meat","lvl":1,"slot":"food","g":["food"],"s":{"str":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_13.jpg","fxEn":"1 Strength","fx":"1 Fuerza"},{"id":12224,"n":"Ala de murciélago crujiente","en":"Crispy Bat Wing","lvl":1,"slot":"food","g":["food"],"s":{"int":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_46.jpg","fxEn":"1 Intellect","fx":"1 Intelecto"},{"id":249865,"n":"Té de paz","en":"Peace Tea","lvl":1,"slot":"food","g":["food"],"s":{"heal":2},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"2 Healing Power","fx":"2 Poder de sanación"},{"id":249871,"n":"Batido venenoso","en":"Venomous Smoothie","lvl":1,"slot":"food","g":["food"],"s":{"spi":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_21.jpg","fxEn":"1 Spirit","fx":"1 Espíritu"},{"id":250079,"n":"Pinchitos de raptor sabrosos","en":"Tasty Raptor Bites","lvl":1,"slot":"food","g":["food"],"s":{"int":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_68.jpg","fxEn":"1 Intellect","fx":"1 Intelecto"},{"id":724,"n":"Pastel de hígado de Dentosangre","en":"Goretusk Liver Pie","lvl":5,"slot":"food","g":["food"],"s":{"str":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_10.jpg","fxEn":"3 Strength","fx":"3 Fuerza"},{"id":733,"n":"Estofado de Páramos de Poniente","en":"Westfall Stew","lvl":5,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"15% movement speed while in Westfall","fx":"15% velocidad en Páramos de Poniente"},{"id":1082,"n":"Estofado Crestagrana","en":"Redridge Goulash","lvl":5,"slot":"food","g":["food"],"s":{"int":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"3 Intellect","fx":"3 Intelecto"},{"id":2683,"n":"Pastel de cangrejo","en":"Crab Cake","lvl":5,"slot":"food","g":["food"],"s":{"int":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_08.jpg","fxEn":"3 Intellect","fx":"3 Intelecto"},{"id":2684,"n":"Filete de coyote","en":"Coyote Steak","lvl":5,"slot":"food","g":["food"],"s":{"agi":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_65.jpg","fxEn":"3 Agility","fx":"3 Agilidad"},{"id":2687,"n":"Costillas de cerdo secas","en":"Dry Pork Ribs","lvl":5,"slot":"food","g":["food"],"s":{"str":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_48.jpg","fxEn":"3 Strength","fx":"3 Fuerza"},{"id":3220,"n":"Morcilla","en":"Blood Sausage","lvl":5,"slot":"food","g":["food"],"s":{"str":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_49.jpg","fxEn":"3 Strength","fx":"3 Fuerza"},{"id":3662,"n":"Chuleta de crocolisco","en":"Crocolisk Steak","lvl":5,"slot":"food","g":["food"],"s":{"agi":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"3 Agility","fx":"3 Agilidad"},{"id":3726,"n":"Chuleta de oso grande","en":"Big Bear Steak","lvl":5,"slot":"food","g":["food"],"s":{"str":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"3 Strength","fx":"3 Fuerza"},{"id":4592,"n":"Pargo de lodo boquilargo","en":"Longjaw Mud Snapper","lvl":5,"slot":"food","g":["food"],"s":{"ap":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_32.jpg","fxEn":"10 Attack Power","fx":"10 Poder de ataque"},{"id":5095,"n":"Atún blanco arco iris","en":"Rainbow Fin Albacore","lvl":5,"slot":"food","g":["food"],"s":{"sp":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_27.jpg","fxEn":"1 Spell Damage","fx":"1 Daño con hechizos"},{"id":5476,"n":"Filete de pez furia","en":"Fillet of Frenzy","lvl":5,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_05.jpg","fxEn":"5 Fishing Skill","fx":"5 Pesca"},{"id":5479,"n":"Cola de lagarto crujiente","en":"Crispy Lizard Tail","lvl":5,"slot":"food","g":["food"],"s":{"sta":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_17.jpg","fxEn":"3 Stamina","fx":"3 Aguante"},{"id":5526,"n":"Sopa de almejas","en":"Clam Chowder","lvl":5,"slot":"food","g":["food"],"s":{"sta":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_potion_01.jpg","fxEn":"3 Stamina","fx":"3 Aguante"},{"id":6316,"n":"Delicia de furia de Loch Modan","en":"Loch Frenzy Delight","lvl":5,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_potion_01.jpg","fxEn":"3 Fishing Skill","fx":"3 Pesca"},{"id":12213,"n":"Sorpresa de carroñero","en":"Carrion Surprise","lvl":5,"slot":"food","g":["food"],"s":{"sta":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_49.jpg","fxEn":"3 Stamina","fx":"3 Aguante"},{"id":249866,"n":"Té regio","en":"Royal Tea","lvl":5,"slot":"food","g":["food"],"s":{"heal":7},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"7 Healing Power","fx":"7 Poder de sanación"},{"id":249872,"n":"Batido baboso","en":"Slimy Smoothie","lvl":5,"slot":"food","g":["food"],"s":{"spi":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15_color03.jpg","fxEn":"3 Spirit","fx":"3 Espíritu"},{"id":250077,"n":"Filete de raptor con dos especias","en":"Twice-Spiced Raptor Slice","lvl":5,"slot":"food","g":["food"],"s":{"int":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_legion_saltpeppershank.jpg","fxEn":"3 Intellect","fx":"3 Intelecto"},{"id":250080,"n":"Tortilla de desayuno","en":"Breakfast Omelette","lvl":5,"slot":"food","g":["food"],"s":{"sta":3},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_cooked_fishcake.jpg","fxEn":"3 Stamina","fx":"3 Aguante"},{"id":263509,"n":"Suflé del Muro Celeste","en":"Skywall Souffle","lvl":5,"slot":"food","g":["food"],"s":{"sta":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_cooked_fishcake.jpg","fxEn":"1 Stamina","fx":"1 Aguante"},{"id":263512,"n":"Pinchitos de cangrejo","en":"Pincer Bites","lvl":5,"slot":"food","g":["food"],"s":{"int":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_claw_deepcrab_purple.jpg","fxEn":"1 Intellect","fx":"1 Intelecto"},{"id":21072,"n":"Sabiola ahumada","en":"Smoked Sagefish","lvl":10,"slot":"food","g":["food"],"s":{"sp":4},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_20.jpg","fxEn":"4 Spell Damage","fx":"4 Daño con hechizos"},{"id":1017,"n":"Kebab de lobo salpimentado","en":"Seasoned Wolf Kabob","lvl":15,"slot":"food","g":["food"],"s":{"agi":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_16.jpg","fxEn":"5 Agility","fx":"5 Agilidad"},{"id":2685,"n":"Costillas de cerdo suculentas","en":"Succulent Pork Ribs","lvl":15,"slot":"food","g":["food"],"s":{"str":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_16.jpg","fxEn":"5 Strength","fx":"5 Fuerza"},{"id":3664,"n":"Potaje de crocolisco","en":"Crocolisk Gumbo","lvl":15,"slot":"food","g":["food"],"s":{"agi":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"5 Agility","fx":"5 Agilidad"},{"id":3665,"n":"Tortilla con un sabor curioso","en":"Curiously Tasty Omelet","lvl":15,"slot":"food","g":["food"],"s":{"sta":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_egg_04.jpg","fxEn":"5 Stamina","fx":"5 Aguante"},{"id":3666,"n":"Pastel de araña babosa","en":"Gooey Spider Cake","lvl":15,"slot":"food","g":["food"],"s":{"sta":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_10.jpg","fxEn":"5 Stamina","fx":"5 Aguante"},{"id":3727,"n":"Chuletillas de león picantes","en":"Hot Lion Chops","lvl":15,"slot":"food","g":["food"],"s":{"agi":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_18.jpg","fxEn":"5 Agility","fx":"5 Agilidad"},{"id":3729,"n":"Sopa de tortuga reconfortante","en":"Soothing Turtle Bisque","lvl":15,"slot":"food","g":["food"],"s":{"sta":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"5 Stamina","fx":"5 Aguante"},{"id":4593,"n":"Siluro mostacherizo","en":"Bristle Whisker Catfish","lvl":15,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_30.jpg","fxEn":"8 Fishing Skill","fx":"8 Pesca"},{"id":5480,"n":"Venado magro","en":"Lean Venison","lvl":15,"slot":"food","g":["food"],"s":{"str":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_72.jpg","fxEn":"5 Strength","fx":"5 Fuerza"},{"id":5527,"n":"Almejas picantes a la goblin","en":"Goblin Deviled Clams","lvl":15,"slot":"food","g":["food"],"s":{"sta":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_shell_01.jpg","fxEn":"5 Stamina","fx":"5 Aguante"},{"id":12209,"n":"Chuleta de lobo magro","en":"Lean Wolf Steak","lvl":15,"slot":"food","g":["food"],"s":{"agi":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"5 Agility","fx":"5 Agilidad"},{"id":12210,"n":"Raptor asado","en":"Roast Raptor","lvl":15,"slot":"food","g":["food"],"s":{"int":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_50.jpg","fxEn":"5 Intellect","fx":"5 Intelecto"},{"id":12214,"n":"Estofado misterioso","en":"Mystery Stew","lvl":15,"slot":"food","g":["food"],"s":{"sta":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_19.jpg","fxEn":"5 Stamina","fx":"5 Aguante"},{"id":249867,"n":"Té de raíz","en":"Root Tea","lvl":15,"slot":"food","g":["food"],"s":{"heal":11},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"11 Healing Power","fx":"11 Poder de sanación"},{"id":249873,"n":"Mrrgltido","en":"Mrrggl Smrrthle","lvl":15,"slot":"food","g":["food"],"s":{"spi":5},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_21_color01.jpg","fxEn":"5 Spirit","fx":"5 Espíritu"},{"id":3728,"n":"Filete de león sabroso","en":"Tasty Lion Steak","lvl":25,"slot":"food","g":["food"],"s":{"agi":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_14.jpg","fxEn":"10 Agility","fx":"10 Agilidad"},{"id":4457,"n":"Ala de águila ratonera a la parrilla","en":"Barbecued Buzzard Wing","lvl":25,"slot":"food","g":["food"],"s":{"int":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_18.jpg","fxEn":"10 Intellect","fx":"10 Intelecto"},{"id":4594,"n":"Bacalao Piedrescama","en":"Rockscale Cod","lvl":25,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_04.jpg","fxEn":"12 Fishing Skill","fx":"12 Pesca"},{"id":6038,"n":"Almeja gigante chamuscada","en":"Giant Clam Scorcho","lvl":25,"slot":"food","g":["food"],"s":{"sta":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_ammo_firetar.jpg","fxEn":"10 Stamina","fx":"10 Aguante"},{"id":8364,"n":"Trucha de cabeza de mitril","en":"Mithril Head Trout","lvl":25,"slot":"food","g":["food"],"s":{"ap":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_02.jpg","fxEn":"20 Attack Power","fx":"20 Poder de ataque"},{"id":10841,"n":"Té de espina de oro","en":"Goldthorn Tea","lvl":25,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"15 Herbalism skill","fx":"15 Herboristería"},{"id":12215,"n":"Estofado de kodo pesado","en":"Heavy Kodo Stew","lvl":25,"slot":"food","g":["food"],"s":{"sta":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_19.jpg","fxEn":"10 Stamina","fx":"10 Aguante"},{"id":12216,"n":"Chili de cangrejo especiado","en":"Spiced Chili Crab","lvl":25,"slot":"food","g":["food"],"s":{"int":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_48.jpg","fxEn":"10 Intellect","fx":"10 Intelecto"},{"id":13851,"n":"Costillas de lobo picantes","en":"Hot Wolf Ribs","lvl":25,"slot":"food","g":["food"],"s":{"agi":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_48.jpg","fxEn":"10 Agility","fx":"10 Agilidad"},{"id":20074,"n":"Estofado de crocolisco pesado","en":"Heavy Crocolisk Stew","lvl":25,"slot":"food","g":["food"],"s":{"agi":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_64.jpg","fxEn":"10 Agility","fx":"10 Agilidad"},{"id":249868,"n":"Té reconstituyente","en":"Triage Tea","lvl":25,"slot":"food","g":["food"],"s":{"heal":22},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"22 Healing Power","fx":"22 Poder de sanación"},{"id":249874,"n":"Batido calcificado","en":"Calcified Smoothie","lvl":25,"slot":"food","g":["food"],"s":{"spi":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15_color01.jpg","fxEn":"10 Spirit","fx":"10 Espíritu"},{"id":250073,"n":"Costillas de raptor picantes","en":"Raging Raptor Ribs","lvl":25,"slot":"food","g":["food"],"s":{"int":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_legion_spicedribroast.jpg","fxEn":"10 Intellect","fx":"10 Intelecto"},{"id":250074,"n":"Costilla de oso","en":"Bear Brisket","lvl":25,"slot":"food","g":["food"],"s":{"str":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"10 Strength","fx":"10 Fuerza"},{"id":250078,"n":"Huevos gigantes revueltos","en":"Giant Scrambled Eggs","lvl":25,"slot":"food","g":["food"],"s":{"sta":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"10 Stamina","fx":"10 Aguante"},{"id":274971,"n":"Estofado de marisco salobre","en":"Briny Seafood Stew","lvl":25,"slot":"food","g":["food"],"s":{"sp":14},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_154_fish_77green.jpg","fxEn":"14 Spell Damage","fx":"14 Daño con hechizos"},{"id":274976,"n":"Colmillopálido sencillo","en":"Plain Ol' Paletusk","lvl":25,"slot":"food","g":["food"],"s":{"str":10},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_16.jpg","fxEn":"10 Strength","fx":"10 Fuerza"},{"id":21217,"n":"Delicia de sabiolas","en":"Sagefish Delight","lvl":30,"slot":"food","g":["food"],"s":{"sp":7},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_21.jpg","fxEn":"7 Spell Damage","fx":"7 Daño con hechizos"},{"id":6887,"n":"Serviola moteada","en":"Spotted Yellowtail","lvl":35,"slot":"food","g":["food"],"s":{"sp":22},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_01.jpg","fxEn":"22 Spell Damage","fx":"22 Daño con hechizos"},{"id":12212,"n":"Estofado de la selva","en":"Jungle Stew","lvl":35,"slot":"food","g":["food"],"s":{"agi":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_17.jpg","fxEn":"15 Agility","fx":"15 Agilidad"},{"id":12218,"n":"Tortilla de monstruo","en":"Monster Omelet","lvl":35,"slot":"food","g":["food"],"s":{"sta":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_06.jpg","fxEn":"15 Stamina","fx":"15 Aguante"},{"id":13927,"n":"Vigorpez lustroso cocido","en":"Cooked Glossy Mightfish","lvl":35,"slot":"food","g":["food"],"s":{"ap":30},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_monsterhead_03.jpg","fxEn":"30 Attack Power","fx":"30 Poder de ataque"},{"id":13928,"n":"Calamar a la parrilla","en":"Grilled Squid","lvl":35,"slot":"food","g":["food"],"s":{"crit":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_13.jpg","fxEn":"1% Critical Strike chance","fx":"1% de crítico"},{"id":13929,"n":"Lubina ahumada caliente","en":"Hot Smoked Bass","lvl":35,"slot":"food","g":["food"],"s":{"crit":1},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_03.jpg","fxEn":"1% Critical Strike chance","fx":"1% de crítico"},{"id":13930,"n":"Filete de branquirrojo","en":"Filet of Redgill","lvl":35,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_06.jpg","fxEn":"18 Fishing Skill","fx":"18 Pesca"},{"id":13931,"n":"Sopa de pargo nocturno","en":"Nightfin Soup","lvl":35,"slot":"food","g":["food"],"s":{"sp":22},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_17.jpg","fxEn":"22 Spell Damage","fx":"22 Daño con hechizos"},{"id":13932,"n":"Salmón escama de sol pochado","en":"Poached Sunscale Salmon","lvl":35,"slot":"food","g":["food"],"s":{"ap":40},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_19.jpg","fxEn":"40 Attack Power","fx":"40 Poder de ataque"},{"id":16766,"n":"Sopa de almejas de Villabajo","en":"Undermine Clam Chowder","lvl":35,"slot":"food","g":["food"],"s":{"sta":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_17.jpg","fxEn":"15 Stamina","fx":"15 Aguante"},{"id":17222,"n":"Salchicha de araña","en":"Spider Sausage","lvl":35,"slot":"food","g":["food"],"s":{"sta":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_66.jpg","fxEn":"15 Stamina","fx":"15 Aguante"},{"id":18045,"n":"Chuleta de lobo tierno","en":"Tender Wolf Steak","lvl":35,"slot":"food","g":["food"],"s":{"agi":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"15 Agility","fx":"15 Agilidad"},{"id":18254,"n":"Sorpresa de tubérculo runtún","en":"Runn Tum Tuber Surprise","lvl":35,"slot":"food","g":["food"],"s":{"int":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_63.jpg","fxEn":"15 Intellect","fx":"15 Intelecto"},{"id":249869,"n":"Té soleado","en":"Sunny Tea","lvl":35,"slot":"food","g":["food"],"s":{"heal":33},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"33 Healing Power","fx":"33 Poder de sanación"},{"id":249875,"n":"Batido picante","en":"Spicy Smoothie","lvl":35,"slot":"food","g":["food"],"s":{"spi":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_21_color04.jpg","fxEn":"15 Spirit","fx":"15 Espíritu"},{"id":250065,"n":"Minihamburguesas de venado sabrosas","en":"Savory Stag Sliders","lvl":35,"slot":"food","g":["food"],"s":{"str":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_122_steak.jpg","fxEn":"15 Strength","fx":"15 Fuerza"},{"id":250076,"n":"Rollo de carne de raptor","en":"Raptor Rouladen","lvl":35,"slot":"food","g":["food"],"s":{"int":15},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_meat_cooked_07.jpg","fxEn":"15 Intellect","fx":"15 Intelecto"},{"id":286152,"n":"Pez coraza de placas","en":"Plated Armorfish","lvl":35,"slot":"food","g":["food"],"s":{"armor":150},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_04.jpg","fxEn":"150 Armor","fx":"150 Armadura"},{"id":8957,"n":"Mero espinoso","en":"Spinefin Halibut","lvl":45,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_22.jpg","fxEn":"18 Fishing Skill","fx":"18 Pesca"},{"id":13933,"n":"Estofado de langosta","en":"Lobster Stew","lvl":45,"slot":"food","g":["food"],"s":{"sp":28},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_17.jpg","fxEn":"28 Spell Damage","fx":"28 Daño con hechizos"},{"id":13934,"n":"Filete de vigorpez","en":"Mightfish Steak","lvl":45,"slot":"food","g":["food"],"s":{"ap":40},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_47.jpg","fxEn":"40 Attack Power","fx":"40 Poder de ataque"},{"id":13935,"n":"Salmón al horno","en":"Baked Salmon","lvl":45,"slot":"food","g":["food"],"s":{"sp":28},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_fish_20.jpg","fxEn":"28 Spell Damage","fx":"28 Daño con hechizos"},{"id":20452,"n":"Bolas de masa del desierto ahumadas","en":"Smoked Desert Dumplings","lvl":45,"slot":"food","g":["food"],"s":{"str":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_64.jpg","fxEn":"20 Strength","fx":"20 Fuerza"},{"id":249870,"n":"Té de salvia","en":"Sage's Tea","lvl":45,"slot":"food","g":["food"],"s":{"heal":44},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15.jpg","fxEn":"44 Healing Power","fx":"44 Poder de sanación"},{"id":249876,"n":"Batido perverso","en":"Wicked Smoothie","lvl":45,"slot":"food","g":["food"],"s":{"spi":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_drink_15_color04.jpg","fxEn":"20 Spirit","fx":"20 Espíritu"},{"id":250066,"n":"Pamplona rasante","en":"Soaring Pamplona","lvl":45,"slot":"food","g":["food"],"s":{"int":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_meat_cooked_05.jpg","fxEn":"20 Intellect","fx":"20 Intelecto"},{"id":250067,"n":"Hachee de murciélago","en":"Bat Hachee","lvl":45,"slot":"food","g":["food"],"s":{"int":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_115_condorsoup.jpg","fxEn":"20 Intellect","fx":"20 Intelecto"},{"id":250068,"n":"Estofado de tortuga sabroso","en":"Savory Turtle Stew","lvl":45,"slot":"food","g":["food"],"s":{"sta":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_cooked_braisedturtle.jpg","fxEn":"20 Stamina","fx":"20 Aguante"},{"id":250069,"n":"Carne de falda au Poivre","en":"Flank au Poivre","lvl":45,"slot":"food","g":["food"],"s":{"agi":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_meat_cooked_06.jpg","fxEn":"20 Agility","fx":"20 Agilidad"},{"id":250070,"n":"Bruscitti de oso","en":"Bear Bruscitti","lvl":45,"slot":"food","g":["food"],"s":{"str":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_legion_fighterchow.jpg","fxEn":"20 Strength","fx":"20 Fuerza"},{"id":250071,"n":"Filete de venado humeante","en":"Steaming Stag Steak","lvl":45,"slot":"food","g":["food"],"s":{"str":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_meat_cooked_01.jpg","fxEn":"20 Strength","fx":"20 Fuerza"},{"id":250072,"n":"Filete Golpeveloz","en":"Swiftstrike Steak","lvl":45,"slot":"food","g":["food"],"s":{"agi":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_49.jpg","fxEn":"20 Agility","fx":"20 Agilidad"},{"id":250075,"n":"Carne mechada de raptor prehistórico","en":"Prehistoric Pulled Raptor","lvl":45,"slot":"food","g":["food"],"s":{"int":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_food_124_skewer.jpg","fxEn":"20 Intellect","fx":"20 Intelecto"},{"id":250081,"n":"Linguini de almejas","en":"Clam Linguine","lvl":45,"slot":"food","g":["food"],"s":{"sta":20},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"20 Stamina","fx":"20 Aguante"},{"id":267341,"n":"Mermelada patadulce","en":"Sweetpaw Jam","lvl":55,"slot":"food","g":["food"],"s":{},"dur":900,"ic":"assets/iconos/consumibles/forever/inv_misc_bowl_01.jpg","fxEn":"15% movement speed while in Hyjal","fx":"15% velocidad en Hyjal"},{"id":2862,"n":"Piedra de afilar férrea","en":"Rough Sharpening Stone","lvl":1,"slot":"weapon","g":["weapon"],"s":{"wdmg":2},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_sharpeningstone_01.jpg","kind":"edged"},{"id":3239,"n":"Contrapeso férreo","en":"Rough Weightstone","lvl":1,"slot":"weapon","g":["weapon"],"s":{"wdmg":2},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_weightstone_01.jpg","kind":"blunt"},{"id":2863,"n":"Piedra de afilar burda","en":"Coarse Sharpening Stone","lvl":5,"slot":"weapon","g":["weapon"],"s":{"wdmg":3},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_sharpeningstone_02.jpg","kind":"edged"},{"id":3240,"n":"Contrapeso burdo","en":"Coarse Weightstone","lvl":5,"slot":"weapon","g":["weapon"],"s":{"wdmg":3},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_weightstone_02.jpg","kind":"blunt"},{"id":20744,"n":"Aceite de zahorí menor","en":"Minor Wizard Oil","lvl":5,"slot":"weapon","g":["weapon"],"s":{"heal":8,"sp":8},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_poison_mindnumbing.jpg","kind":"oil","uses":5},{"id":2871,"n":"Piedra de afilar pesada","en":"Heavy Sharpening Stone","lvl":15,"slot":"weapon","g":["weapon"],"s":{"wdmg":4},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_sharpeningstone_03.jpg","kind":"edged"},{"id":3241,"n":"Piedrafuerte pesada","en":"Heavy Weightstone","lvl":15,"slot":"weapon","g":["weapon"],"s":{"wdmg":4},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_weightstone_03.jpg","kind":"blunt"},{"id":20745,"n":"Aceite de maná menor","en":"Minor Mana Oil","lvl":20,"slot":"weapon","g":["weapon"],"s":{"heal":10,"mp5":5},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_98.jpg","kind":"oil","uses":5},{"id":7964,"n":"Piedra de afilar sólida","en":"Solid Sharpening Stone","lvl":25,"slot":"weapon","g":["weapon"],"s":{"wdmg":6},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_sharpeningstone_04.jpg","kind":"edged"},{"id":7965,"n":"Piedrafuerte sólida","en":"Solid Weightstone","lvl":25,"slot":"weapon","g":["weapon"],"s":{"wdmg":6},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_weightstone_04.jpg","kind":"blunt"},{"id":20746,"n":"Aceite de zahorí inferior","en":"Lesser Wizard Oil","lvl":30,"slot":"weapon","g":["weapon"],"s":{"heal":16,"sp":16},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_103.jpg","kind":"oil","uses":5},{"id":12404,"n":"Piedra de afilar densa","en":"Dense Sharpening Stone","lvl":35,"slot":"weapon","g":["weapon"],"s":{"wdmg":8},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_sharpeningstone_05.jpg","kind":"edged"},{"id":12643,"n":"Piedrafuerte densa","en":"Dense Weightstone","lvl":35,"slot":"weapon","g":["weapon"],"s":{"wdmg":8},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_weightstone_05.jpg","kind":"blunt"},{"id":20747,"n":"Aceite de maná inferior","en":"Lesser Mana Oil","lvl":40,"slot":"weapon","g":["weapon"],"s":{"heal":20,"mp5":10},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_99.jpg","kind":"oil","uses":5},{"id":20750,"n":"Aceite de zahorí","en":"Wizard Oil","lvl":40,"slot":"weapon","g":["weapon"],"s":{"heal":24,"sp":24},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_104.jpg","kind":"oil","uses":5},{"id":20748,"n":"Aceite de maná luminoso","en":"Brilliant Mana Oil","lvl":45,"slot":"weapon","g":["weapon"],"s":{"heal":30,"mp5":15},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_100.jpg","kind":"oil","uses":5},{"id":20749,"n":"Aceite de zahorí luminoso","en":"Brilliant Wizard Oil","lvl":45,"slot":"weapon","g":["weapon"],"s":{"heal":36,"sp":36,"scrit":1},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_105.jpg","kind":"oil","uses":5},{"id":18262,"n":"Piedra de afilar elemental","en":"Elemental Sharpening Stone","lvl":50,"slot":"weapon","g":["weapon"],"s":{"crit":2},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_stone_02.jpg","kind":"any"},{"id":2454,"n":"Elixir de fuerza menor","en":"Elixir of Minor Strength","lvl":1,"slot":"elixir","g":["str"],"s":{"str":4},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_56.jpg"},{"id":3382,"n":"Elixir de sangre de trol menor","en":"Minor Troll's Blood Elixir","lvl":1,"slot":"elixir","g":["hp5"],"s":{"hp5":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_78.jpg"},{"id":5997,"n":"Elixir de defensa menor","en":"Elixir of Minor Defense","lvl":1,"slot":"elixir","g":["armor"],"s":{"armor":50},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_63.jpg"},{"id":247754,"n":"Elixir Arcano menor","en":"Minor Arcane Elixir","lvl":1,"slot":"elixir","g":["sp"],"s":{"sp":5},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_106.jpg"},{"id":247755,"n":"Elixir de ímpetu menor","en":"Elixir of Minor Force","lvl":1,"slot":"elixir","g":["pdmg"],"s":{"pdmg":1},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_77.jpg"},{"id":2457,"n":"Elixir de agilidad menor","en":"Elixir of Minor Agility","lvl":2,"slot":"elixir","g":["agi"],"s":{"agi":4},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_91.jpg"},{"id":2458,"n":"Elixir de entereza menor","en":"Elixir of Minor Fortitude","lvl":2,"slot":"elixir","g":["health"],"s":{"health":27},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_42.jpg"},{"id":250330,"n":"Elixir de clérigo menor","en":"Minor Cleric's Elixir","lvl":5,"slot":"elixir","g":["heal"],"s":{"heal":10},"dur":3600,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_a17.jpg"},{"id":250339,"n":"Elixir de sangre de mago menor","en":"Minor Mageblood Elixir","lvl":5,"slot":"elixir","g":["mp5"],"s":{"mp5":3},"dur":3600,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_a12.jpg"},{"id":250344,"n":"Elixir de espíritu menor","en":"Elixir of Minor Spirit","lvl":5,"slot":"elixir","g":["spi"],"s":{"spi":3},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_113.jpg"},{"id":3383,"n":"Elixir de sabiduría","en":"Elixir of Wisdom","lvl":10,"slot":"elixir","g":["int"],"s":{"int":3},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_06.jpg"},{"id":3388,"n":"Elixir de sangre de trol inferior","en":"Lesser Troll's Blood Elixir","lvl":15,"slot":"elixir","g":["hp5"],"s":{"hp5":6},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_79.jpg"},{"id":3389,"n":"Elixir de defensa inferior","en":"Elixir of Lesser Defense","lvl":16,"slot":"elixir","g":["armor"],"s":{"armor":150},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_64.jpg"},{"id":3390,"n":"Elixir de agilidad inferior","en":"Elixir of Lesser Agility","lvl":18,"slot":"elixir","g":["agi"],"s":{"agi":8},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_92.jpg"},{"id":6373,"n":"Elixir de poder de Fuego","en":"Elixir of Fire Power","lvl":18,"slot":"elixir","g":["school"],"s":{"school":["fire",10]},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_55.jpg"},{"id":3391,"n":"Elixir de fuerza de ogro","en":"Elixir of Ogre Strength","lvl":20,"slot":"elixir","g":["str"],"s":{"str":8},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_57.jpg"},{"id":3825,"n":"Elixir de entereza inferior","en":"Elixir of Lesser Fortitude","lvl":25,"slot":"elixir","g":["health"],"s":{"health":120},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_43.jpg"},{"id":250331,"n":"Elixir de clérigo inferior","en":"Lesser Cleric's Elixir","lvl":25,"slot":"elixir","g":["heal"],"s":{"heal":20},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_128.jpg"},{"id":250340,"n":"Elixir de sangre de mago inferior","en":"Lesser Mageblood Elixir","lvl":25,"slot":"elixir","g":["mp5"],"s":{"mp5":6},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_126.jpg"},{"id":250342,"n":"Elixir Arcano inferior","en":"Lesser Arcane Elixir","lvl":25,"slot":"elixir","g":["sp"],"s":{"sp":15},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_107.jpg"},{"id":250345,"n":"Elixir de espíritu inferior","en":"Elixir of Lesser Spirit","lvl":25,"slot":"elixir","g":["spi"],"s":{"spi":6},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_114.jpg"},{"id":250353,"n":"Elixir de intelecto inferior","en":"Elixir of Lesser Intellect","lvl":25,"slot":"elixir","g":["int"],"s":{"int":6},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_43.jpg"},{"id":3826,"n":"Elixir de sangre de trol","en":"Troll's Blood Elixir","lvl":26,"slot":"elixir","g":["hp5"],"s":{"hp5":12},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_80.jpg"},{"id":8949,"n":"Elixir de agilidad","en":"Elixir of Agility","lvl":27,"slot":"elixir","g":["agi"],"s":{"agi":15},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_93.jpg"},{"id":17708,"n":"Elixir de poder de Escarcha","en":"Elixir of Frost Power","lvl":28,"slot":"elixir","g":["school"],"s":{"school":["frost",15]},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_76.jpg"},{"id":8951,"n":"Elixir de defensa","en":"Elixir of Defense","lvl":29,"slot":"elixir","g":["armor"],"s":{"armor":250},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_65.jpg"},{"id":9155,"n":"Elixir Arcano","en":"Arcane Elixir","lvl":37,"slot":"elixir","g":["sp"],"s":{"sp":20},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_30.jpg"},{"id":9179,"n":"Elixir de intelecto superior","en":"Elixir of Greater Intellect","lvl":37,"slot":"elixir","g":["int"],"s":{"int":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_10.jpg"},{"id":9187,"n":"Elixir de agilidad superior","en":"Elixir of Greater Agility","lvl":38,"slot":"elixir","g":["agi"],"s":{"agi":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_94.jpg"},{"id":13447,"n":"Elixir de los sabios","en":"Elixir of the Sages","lvl":38,"slot":"elixir","g":["int","spi"],"s":{"spi":18,"int":18},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_29.jpg"},{"id":9264,"n":"Elixir de poder de las Sombras","en":"Elixir of Shadow Power","lvl":40,"slot":"elixir","g":["school"],"s":{"school":["shadow",40]},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_48.jpg"},{"id":20007,"n":"Elixir de sangre de mago","en":"Mageblood Elixir","lvl":40,"slot":"elixir","g":["mp5"],"s":{"mp5":12},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_137.jpg"},{"id":21546,"n":"Elixir de poder Sagrado","en":"Elixir of Holy Power","lvl":40,"slot":"elixir","g":["school"],"s":{"school":["holy",40]},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_62.jpg"},{"id":13445,"n":"Elixir de defensa superior","en":"Elixir of Greater Defense","lvl":43,"slot":"elixir","g":["armor"],"s":{"armor":450},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_66.jpg"},{"id":12820,"n":"Piroagua de los Nevada","en":"Winterfall Firewater","lvl":45,"slot":"elixir","g":["ap"],"s":{"map":35},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_92.jpg"},{"id":13453,"n":"Elixir de potencia bruta","en":"Elixir of Brute Force","lvl":45,"slot":"elixir","g":["str"],"s":{"str":18,"sta":18},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_40.jpg"},{"id":246948,"n":"Piroagua destilada","en":"Distilled Firewater","lvl":45,"slot":"elixir","g":["ap"],"s":{"map":35},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_potion_92.jpg"},{"id":250332,"n":"Elixir de clérigo","en":"Cleric's Elixir","lvl":45,"slot":"elixir","g":["heal"],"s":{"heal":30},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_139.jpg"},{"id":250334,"n":"Elixir de entereza","en":"Elixir of Fortitude","lvl":45,"slot":"elixir","g":["health"],"s":{"health":200},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_44.jpg"},{"id":250346,"n":"Elixir de espíritu","en":"Elixir of Spirit","lvl":45,"slot":"elixir","g":["spi"],"s":{"spi":10},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_115.jpg"},{"id":250349,"n":"Elixir de fuerza","en":"Elixir of Strength","lvl":45,"slot":"elixir","g":["str"],"s":{"str":10},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_58.jpg"},{"id":250354,"n":"Elixir de intelecto","en":"Elixir of Intellect","lvl":45,"slot":"elixir","g":["int"],"s":{"int":10},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_44.jpg"},{"id":13452,"n":"Elixir de la mangosta","en":"Elixir of the Mongoose","lvl":46,"slot":"elixir","g":["agi","crit"],"s":{"agi":25,"crit":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_32.jpg"},{"id":13454,"n":"Elixir superior arcano","en":"Greater Arcane Elixir","lvl":47,"slot":"elixir","g":["sp"],"s":{"sp":35},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_109.jpg"},{"id":9206,"n":"Elixir de fuerza superior","en":"Elixir of Greater Strength","lvl":48,"slot":"elixir","g":["str"],"s":{"str":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_59.jpg"},{"id":20004,"n":"Elixir de sangre de trol sublime","en":"Major Troll's Blood Elixir","lvl":53,"slot":"elixir","g":["hp5"],"s":{"hp5":20},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_82.jpg"},{"id":250328,"n":"Elixir de astucia","en":"Elixir of Cunning","lvl":55,"slot":"elixir","g":["agi","int"],"s":{"agi":25,"int":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_166.jpg"},{"id":250329,"n":"Elixir de la falange","en":"Elixir of the Phalanx","lvl":55,"slot":"elixir","g":["health","armor"],"s":{"armor":500,"health":400},"dur":3600,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_a25.jpg"},{"id":250333,"n":"Elixir de clérigo superior","en":"Greater Cleric's Elixir","lvl":55,"slot":"elixir","g":["heal"],"s":{"heal":40},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_150.jpg"},{"id":250335,"n":"Elixir de entereza superior","en":"Elixir of Greater Fortitude","lvl":55,"slot":"elixir","g":["health"],"s":{"health":400},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_45.jpg"},{"id":250336,"n":"Elixir de regeneración perversa","en":"Elixir of Wicked Regeneration","lvl":55,"slot":"elixir","g":["mp5","hp5"],"s":{"mp5":10,"hp5":9},"dur":3600,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_a22.jpg"},{"id":250337,"n":"Elixir del búho","en":"Elixir of the Owl","lvl":55,"slot":"elixir","g":["int","crit"],"s":{"int":25,"crit":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_164.jpg"},{"id":250338,"n":"Elixir de sabios superior","en":"Elixir of Sages","lvl":55,"slot":"elixir","g":["spi","crit"],"s":{"spi":25,"crit":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_165.jpg"},{"id":250341,"n":"Elixir de sangre de mago superior","en":"Greater Mageblood Elixir","lvl":55,"slot":"elixir","g":["mp5"],"s":{"mp5":20},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_168.jpg"},{"id":250343,"n":"Elixir de poder de la Naturaleza","en":"Elixir of Nature Power","lvl":55,"slot":"elixir","g":["school"],"s":{"school":["nature",40]},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_97.jpg"},{"id":250347,"n":"Elixir de espíritu superior","en":"Elixir of Greater Spirit","lvl":55,"slot":"elixir","g":["spi"],"s":{"spi":18},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_116.jpg"},{"id":250348,"n":"Elixir de la ballena","en":"Elixir of the Whale","lvl":55,"slot":"elixir","g":["spi","crit"],"s":{"spi":25,"crit":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_163.jpg"},{"id":250350,"n":"Elixir de ferocidad","en":"Elixir of Ferocity","lvl":55,"slot":"elixir","g":["str","agi"],"s":{"str":18,"agi":18},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_161.jpg"},{"id":250351,"n":"Elixir de los pardos","en":"Elixir of the Grizzly","lvl":55,"slot":"elixir","g":["str","crit"],"s":{"str":25,"crit":2},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_160.jpg"},{"id":1181,"n":"Pergamino de Espíritu","en":"Scroll of Spirit","lvl":1,"slot":"scroll","g":["spi"],"s":{"spi":3},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":3013,"n":"Pergamino de Protección","en":"Scroll of Protection","lvl":1,"slot":"scroll","g":["armor"],"s":{"armor":60},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":955,"n":"Pergamino de Intelecto","en":"Scroll of Intellect","lvl":5,"slot":"scroll","g":["int"],"s":{"int":4},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":1180,"n":"Pergamino de Aguante","en":"Scroll of Stamina","lvl":5,"slot":"scroll","g":["sta"],"s":{"sta":4},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":954,"n":"Pergamino de Fuerza","en":"Scroll of Strength","lvl":10,"slot":"scroll","g":["str"],"s":{"str":5},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":3012,"n":"Pergamino de Agilidad","en":"Scroll of Agility","lvl":10,"slot":"scroll","g":["agi"],"s":{"agi":5},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":1478,"n":"Pergamino de Protección II","en":"Scroll of Protection II","lvl":15,"slot":"scroll","g":["armor"],"s":{"armor":120},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":1712,"n":"Pergamino de Espíritu II","en":"Scroll of Spirit II","lvl":15,"slot":"scroll","g":["spi"],"s":{"spi":7},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":1711,"n":"Pergamino de Aguante II","en":"Scroll of Stamina II","lvl":20,"slot":"scroll","g":["sta"],"s":{"sta":8},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":2290,"n":"Pergamino de Intelecto II","en":"Scroll of Intellect II","lvl":20,"slot":"scroll","g":["int"],"s":{"int":8},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":1477,"n":"Pergamino de Agilidad II","en":"Scroll of Agility II","lvl":25,"slot":"scroll","g":["agi"],"s":{"agi":9},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":2289,"n":"Pergamino de Fuerza II","en":"Scroll of Strength II","lvl":25,"slot":"scroll","g":["str"],"s":{"str":9},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":4421,"n":"Pergamino de Protección III","en":"Scroll of Protection III","lvl":30,"slot":"scroll","g":["armor"],"s":{"armor":180},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":4424,"n":"Pergamino de Espíritu III","en":"Scroll of Spirit III","lvl":30,"slot":"scroll","g":["spi"],"s":{"spi":11},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":4419,"n":"Pergamino de Intelecto III","en":"Scroll of Intellect III","lvl":35,"slot":"scroll","g":["int"],"s":{"int":12},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":4422,"n":"Pergamino de Aguante III","en":"Scroll of Stamina III","lvl":35,"slot":"scroll","g":["sta"],"s":{"sta":12},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":4425,"n":"Pergamino de Agilidad III","en":"Scroll of Agility III","lvl":40,"slot":"scroll","g":["agi"],"s":{"agi":13},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":4426,"n":"Pergamino de Fuerza III","en":"Scroll of Strength III","lvl":40,"slot":"scroll","g":["str"],"s":{"str":13},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":10305,"n":"Pergamino de Protección IV","en":"Scroll of Protection IV","lvl":45,"slot":"scroll","g":["armor"],"s":{"armor":240},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":10306,"n":"Pergamino de Espíritu IV","en":"Scroll of Spirit IV","lvl":45,"slot":"scroll","g":["spi"],"s":{"spi":15},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":10307,"n":"Pergamino de Aguante IV","en":"Scroll of Stamina IV","lvl":50,"slot":"scroll","g":["sta"],"s":{"sta":16},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_07.jpg"},{"id":10308,"n":"Pergamino de Intelecto IV","en":"Scroll of Intellect IV","lvl":50,"slot":"scroll","g":["int"],"s":{"int":16},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_01.jpg"},{"id":10309,"n":"Pergamino de Agilidad IV","en":"Scroll of Agility IV","lvl":55,"slot":"scroll","g":["agi"],"s":{"agi":17},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":10310,"n":"Pergamino de Fuerza IV","en":"Scroll of Strength IV","lvl":55,"slot":"scroll","g":["str"],"s":{"str":17},"dur":1800,"ic":"assets/iconos/consumibles/forever/inv_scroll_02.jpg"},{"id":13510,"n":"Frasco de los Titanes","en":"Flask of the Titans","lvl":50,"slot":"flask","g":["flask"],"s":{"health":1200},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potion_62.jpg"},{"id":13511,"n":"Frasco de sabiduría destilada","en":"Flask of Distilled Wisdom","lvl":50,"slot":"flask","g":["flask"],"s":{"mana":2000},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potion_97.jpg"},{"id":13512,"n":"Frasco de poder supremo","en":"Flask of Supreme Power","lvl":50,"slot":"flask","g":["flask"],"s":{"sp":150},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potion_41.jpg"},{"id":274273,"n":"Frasco de acierto natural","en":"Flask of Natural Accuracy","lvl":55,"slot":"flask","g":["flask"],"s":{"sta":30},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potionc_5.jpg","xEn":"+2% hit chance in the Hyjal raids only","x":"+2% golpe solo en bandas de Hyjal","hy":{"hit":2}},{"id":274274,"n":"Frasco de agresividad natural","en":"Flask of Natural Aggression","lvl":55,"slot":"flask","g":["flask"],"s":{"sta":30},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potionc_1.jpg","xEn":"+2% critical strike chance in the Hyjal raids only","x":"+2% crítico solo en bandas de Hyjal","hy":{"crit":2,"scrit":2}},{"id":274275,"n":"Frasco de precisión natural","en":"Flask of Natural Precision","lvl":55,"slot":"flask","g":["flask"],"s":{"sta":30},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potionc_3.jpg","xEn":"+2% reduced chance to be dodged or parried in the Hyjal raids only","x":"+2% menos probabilidad de esquive o parada in the Hyjal raids only","hy":{"prec":2}},{"id":274276,"n":"Frasco de presteza natural","en":"Flask of Natural Swiftness","lvl":55,"slot":"flask","g":["flask"],"s":{"sta":30},"dur":7200,"ic":"assets/iconos/consumibles/forever/inv_potionc_4.jpg","xEn":"+2% haste in the Hyjal raids only","x":"+2% celeridad solo en bandas de Hyjal","hy":{"haste":2}},{"id":250932,"n":"Poción de explosión de hechizos menor","en":"Minor Spellblasting Potion","lvl":5,"slot":"burst","g":["burst"],"s":{"sp":7},"dur":30,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_d14.jpg"},{"id":250938,"n":"Poción de frenesí menor","en":"Minor Frenzy Potion","lvl":5,"slot":"burst","g":["burst"],"s":{"ap":12},"dur":30,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_d12.jpg"},{"id":250944,"n":"Poción de ensalmador menor","en":"Minor Mender's Potion","lvl":5,"slot":"burst","g":["burst"],"s":{"heal":13},"dur":30,"ic":"assets/iconos/consumibles/forever/trade_alchemy_dpotion_d13.jpg"},{"id":250933,"n":"Poción de explosión de hechizos inferior","en":"Lesser Spellblasting Potion","lvl":15,"slot":"burst","g":["burst"],"s":{"sp":11},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potionsetc.jpg"},{"id":250939,"n":"Poción de frenesí inferior","en":"Lesser Frenzy Potion","lvl":15,"slot":"burst","g":["burst"],"s":{"ap":18},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potionsetf.jpg"},{"id":250945,"n":"Poción de ensalmador inferior","en":"Lesser Mender's Potion","lvl":15,"slot":"burst","g":["burst"],"s":{"heal":20},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potionsete.jpg"},{"id":250934,"n":"Poción de explosión de hechizos","en":"Spellblasting Potion","lvl":25,"slot":"burst","g":["burst"],"s":{"sp":16},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potiond_2.jpg"},{"id":250940,"n":"Poción de frenesí","en":"Frenzy Potion","lvl":25,"slot":"burst","g":["burst"],"s":{"ap":28},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potiond_3.jpg"},{"id":250946,"n":"Poción de ensalmador","en":"Mender's Potion","lvl":25,"slot":"burst","g":["burst"],"s":{"heal":31},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potiond_6.jpg"},{"id":250935,"n":"Poción de explosión de hechizos superior","en":"Greater Spellblasting Potion","lvl":35,"slot":"burst","g":["burst"],"s":{"sp":23},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potionf_4.jpg"},{"id":250941,"n":"Poción de frenesí superior","en":"Greater Frenzy Potion","lvl":35,"slot":"burst","g":["burst"],"s":{"ap":40},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potionf_1.jpg"},{"id":250947,"n":"Poción de ensalmador superior","en":"Greater Mender's Potion","lvl":35,"slot":"burst","g":["burst"],"s":{"heal":44},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potionf_3.jpg"},{"id":250936,"n":"Poción de explosión de hechizos excelente","en":"Superior Spellblasting Potion","lvl":45,"slot":"burst","g":["burst"],"s":{"sp":33},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potiona2.jpg"},{"id":250942,"n":"Poción de frenesí excelente","en":"Superior Frenzy Potion","lvl":45,"slot":"burst","g":["burst"],"s":{"ap":56},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potiona6.jpg"},{"id":250948,"n":"Poción de ensalmador excelente","en":"Superior Mender's Potion","lvl":45,"slot":"burst","g":["burst"],"s":{"heal":62},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_misc_potiona3.jpg"},{"id":250937,"n":"Poción de explosión de hechizos sublime","en":"Major Spellblasting Potion","lvl":55,"slot":"burst","g":["burst"],"s":{"sp":47},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potione_4.jpg"},{"id":250943,"n":"Poción de frenesí sublime","en":"Major Frenzy Potion","lvl":55,"slot":"burst","g":["burst"],"s":{"ap":80},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potione_6.jpg"},{"id":250949,"n":"Poción de ensalmador sublime","en":"Major Mender's Potion","lvl":55,"slot":"burst","g":["burst"],"s":{"heal":88},"dur":30,"ic":"assets/iconos/consumibles/forever/inv_potione_2.jpg"},{"id":8410,"n":"R.O.I.D.S.","en":"R.O.I.D.S.","lvl":45,"slot":"extra","g":["blasted"],"s":{"str":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_stone_15.jpg","bop":1,"noteEn":"Blasted Lands quest reward. Stacks on top of an elixir of the same stat.","note":"Premio de Tierras Devastadas. Se apila encima de un elixir."},{"id":8411,"n":"Cóctel de zumo de pulmón","en":"Lung Juice Cocktail","lvl":45,"slot":"extra","g":["blasted"],"s":{"sta":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_drink_12.jpg","bop":1,"noteEn":"Blasted Lands quest reward. Stacks on top of an elixir of the same stat.","note":"Premio de Tierras Devastadas. Se apila encima de un elixir."},{"id":8412,"n":"Polvo de scorpok","en":"Ground Scorpok Assay","lvl":45,"slot":"extra","g":["blasted"],"s":{"agi":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_misc_dust_02.jpg","bop":1,"noteEn":"Blasted Lands quest reward. Stacks on top of an elixir of the same stat.","note":"Premio de Tierras Devastadas. Se apila encima de un elixir."},{"id":8423,"n":"Compuesto de córtex cerebral","en":"Cerebral Cortex Compound","lvl":45,"slot":"extra","g":["blasted"],"s":{"int":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_potion_32.jpg","bop":1,"noteEn":"Blasted Lands quest reward. Stacks on top of an elixir of the same stat.","note":"Premio de Tierras Devastadas. Se apila encima de un elixir."},{"id":8424,"n":"Chicle de mollejas","en":"Gizzard Gum","lvl":45,"slot":"extra","g":["blasted"],"s":{"spi":25},"dur":3600,"ic":"assets/iconos/consumibles/forever/inv_misc_food_30.jpg","bop":1,"noteEn":"Blasted Lands quest reward. Stacks on top of an elixir of the same stat.","note":"Premio de Tierras Devastadas. Se apila encima de un elixir."}];

export const SITUATIONAL_ITEMS = [{"id":118,"n":"Poción de curación menor","en":"Minor Healing Potion","lvl":1,"line":"heal","fx":"Restaura 88 a 113 vida.","fxEn":"Restores 88 to 113 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_49.jpg"},{"id":858,"n":"Poción de Curación inferior","en":"Lesser Healing Potion","lvl":3,"line":"heal","fx":"Restaura 175 a 225 vida.","fxEn":"Restores 175 to 225 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_50.jpg"},{"id":929,"n":"Poción de curación","en":"Healing Potion","lvl":12,"line":"heal","fx":"Restaura 350 a 450 vida.","fxEn":"Restores 350 to 450 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_51.jpg"},{"id":1710,"n":"Poción de curación superior","en":"Greater Healing Potion","lvl":21,"line":"heal","fx":"Restaura 569 a 731 vida.","fxEn":"Restores 569 to 731 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_52.jpg"},{"id":3928,"n":"Poción de curación excelente","en":"Superior Healing Potion","lvl":35,"line":"heal","fx":"Restaura 875 a 1125 vida.","fxEn":"Restores 875 to 1125 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_53.jpg"},{"id":13446,"n":"Poción de curación sublime","en":"Major Healing Potion","lvl":45,"line":"heal","fx":"Restaura 1313 a 2188 vida.","fxEn":"Restores 1313 to 2188 health.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares one 2 minute cooldown with every other potion.","ic":"assets/iconos/consumibles/forever/inv_potion_54.jpg"},{"id":247239,"n":"Poción de sanación descolorida inferior","en":"Lesser Discolored Healing Potion","lvl":3,"line":"disc","fx":"Restaura 375 a 425 vida al instante, luego recibes el 75 % como daño en el tiempo.","fxEn":"Restores 375 to 425 health instantly, then you take 75% of it back as damage over time.","note":"Cura más que la poción normal, pero te devuelve el 75 % como daño en el tiempo. Úsala solo para salvarte.","noteEn":"A bigger heal than the normal potion, but most of it comes back as damage over time. For when you would die otherwise.","ic":"assets/iconos/consumibles/forever/inv_potion_36.jpg"},{"id":247240,"n":"Poción de sanación descolorida","en":"Discolored Healing Potion","lvl":12,"line":"disc","fx":"Restaura 750 a 850 vida al instante, luego recibes el 75 % como daño en el tiempo.","fxEn":"Restores 750 to 850 health instantly, then you take 75% of it back as damage over time.","note":"Cura más que la poción normal, pero te devuelve el 75 % como daño en el tiempo. Úsala solo para salvarte.","noteEn":"A bigger heal than the normal potion, but most of it comes back as damage over time. For when you would die otherwise.","ic":"assets/iconos/consumibles/forever/inv_potion_37.jpg"},{"id":247241,"n":"Poción de sanación descolorida superior","en":"Greater Discolored Healing Potion","lvl":21,"line":"disc","fx":"Restaura 1219 a 1381 vida al instante, luego recibes el 75 % como daño en el tiempo.","fxEn":"Restores 1219 to 1381 health instantly, then you take 75% of it back as damage over time.","note":"Cura más que la poción normal, pero te devuelve el 75 % como daño en el tiempo. Úsala solo para salvarte.","noteEn":"A bigger heal than the normal potion, but most of it comes back as damage over time. For when you would die otherwise.","ic":"assets/iconos/consumibles/forever/inv_potion_38.jpg"},{"id":247242,"n":"Poción de sanación descolorida excelente","en":"Superior Discolored Healing Potion","lvl":35,"line":"disc","fx":"Restaura 1875 a 2125 vida al instante, luego recibes el 75 % como daño en el tiempo.","fxEn":"Restores 1875 to 2125 health instantly, then you take 75% of it back as damage over time.","note":"Cura más que la poción normal, pero te devuelve el 75 % como daño en el tiempo. Úsala solo para salvarte.","noteEn":"A bigger heal than the normal potion, but most of it comes back as damage over time. For when you would die otherwise.","ic":"assets/iconos/consumibles/forever/inv_potion_39.jpg"},{"id":241650,"n":"Poción de sanación descolorida sublime","en":"Major Discolored Healing Potion","lvl":60,"line":"disc","fx":"Restaura 3281 a 3719 vida al instante, luego recibes el 75 % como daño en el tiempo.","fxEn":"Restores 3281 to 3719 health instantly, then you take 75% of it back as damage over time.","note":"Cura más que la poción normal, pero te devuelve el 75 % como daño en el tiempo. Úsala solo para salvarte.","noteEn":"A bigger heal than the normal potion, but most of it comes back as damage over time. For when you would die otherwise.","ic":"assets/iconos/consumibles/forever/inv_potion_40.jpg"},{"id":2455,"n":"Poción de maná menor","en":"Minor Mana Potion","lvl":5,"line":"mana","fx":"Restaura 140 a 180 maná.","fxEn":"Restores 140 to 180 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_70.jpg","notCls":["Guerrero","Pícaro"]},{"id":3385,"n":"Poción de maná inferior","en":"Lesser Mana Potion","lvl":14,"line":"mana","fx":"Restaura 280 a 360 maná.","fxEn":"Restores 280 to 360 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_71.jpg","notCls":["Guerrero","Pícaro"]},{"id":3827,"n":"Poción de maná","en":"Mana Potion","lvl":22,"line":"mana","fx":"Restaura 455 a 585 maná.","fxEn":"Restores 455 to 585 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_72.jpg","notCls":["Guerrero","Pícaro"]},{"id":6149,"n":"Poción de maná superior","en":"Greater Mana Potion","lvl":31,"line":"mana","fx":"Restaura 700 a 900 maná.","fxEn":"Restores 700 to 900 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_73.jpg","notCls":["Guerrero","Pícaro"]},{"id":13443,"n":"Poción de maná excelente","en":"Superior Mana Potion","lvl":41,"line":"mana","fx":"Restaura 900 a 1500 maná.","fxEn":"Restores 900 to 1500 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_74.jpg","notCls":["Guerrero","Pícaro"]},{"id":13444,"n":"Poción de maná sublime","en":"Major Mana Potion","lvl":49,"line":"mana","fx":"Restaura 1350 a 2250 maná.","fxEn":"Restores 1350 to 2250 mana.","note":"Comparte 2 min de reutilización con el resto de pociones.","noteEn":"Shares the potion cooldown.","ic":"assets/iconos/consumibles/forever/inv_potion_76.jpg","notCls":["Guerrero","Pícaro"]},{"id":2459,"n":"Poción de velocidad","en":"Swiftness Potion","lvl":5,"line":"swift","fx":"+50 % velocidad de movimiento durante 15 s.","fxEn":"Increases run speed by 50% for 15 sec.","note":"Ideal para escapar de un mal pull o rematar un enemigo que huye.","noteEn":"Run from a bad pull or catch a runner.","ic":"assets/iconos/consumibles/forever/inv_potion_95.jpg"},{"id":5634,"n":"Poción de acción libre","en":"Free Action Potion","lvl":20,"line":"fap","fx":"Inmunidad a aturdimientos y frenados durante 30 s (no limpia los ya activos).","fxEn":"Makes you immune to Stun and Movement Impairing effects for the next 30 sec. Does not remove effects already on the imbiber.","note":"Clave contra enemigos que aturden, enraízan o frenan.","noteEn":"For mobs that stun, root or slow.","ic":"assets/iconos/consumibles/forever/inv_potion_04.jpg"},{"id":5631,"n":"Poción de ira","en":"Rage Potion","lvl":4,"line":"rage","fx":"Genera 20 a 40 de ira.","fxEn":"Increases Rage by 20 to 40.","note":"Ira instantánea para abrir una pelea o jefe.","noteEn":"Rage to open a fight with.","ic":"assets/iconos/consumibles/forever/inv_potion_24.jpg","cls":["Guerrero","Druida"],"roles":["str","tank","feral"]},{"id":5633,"n":"Gran poción de ira","en":"Great Rage Potion","lvl":25,"line":"rage","fx":"Genera 30 a 60 de ira.","fxEn":"Increases Rage by 30 to 60.","note":"Ira instantánea para abrir una pelea o jefe.","noteEn":"Rage to open a fight with.","ic":"assets/iconos/consumibles/forever/inv_potion_21.jpg","cls":["Guerrero","Druida"],"roles":["str","tank","feral"]},{"id":13442,"n":"Poción de ira poderosa","en":"Mighty Rage Potion","lvl":46,"line":"rage","fx":"Genera 45 a 75 de ira y +60 Fuerza durante 20 s.","fxEn":"Increases Rage by 45 to 75 and increases Strength by 60 for 20 sec.","note":"Ira instantánea para abrir una pelea o jefe.","noteEn":"Rage to open a fight with.","ic":"assets/iconos/consumibles/forever/inv_potion_41.jpg","cls":["Guerrero","Druida"],"roles":["str","tank","feral"]},{"id":7676,"n":"Té de cardo","en":"Thistle Tea","lvl":5,"line":"tea","fx":"Restaura 100 de energía al instante.","fxEn":"Instantly restores 100 energy.","note":"Una segunda barra de energía en mitad del combate.","noteEn":"A second energy bar in the middle of a fight.","ic":"assets/iconos/consumibles/forever/inv_drink_milk_05.jpg","cls":["Pícaro"]},{"id":4623,"n":"Poción de escudo de piedra inferior","en":"Lesser Stoneshield Potion","lvl":33,"line":"stone","fx":"+1000 armadura durante 1,5 min.","fxEn":"Increases armor by 1000 for 1.5 min.","note":"Para aguantar un pull pesado o un élite.","noteEn":"For tanking a hard pull or an elite.","ic":"assets/iconos/consumibles/forever/inv_potion_67.jpg","roles":["str","tank","feral"]},{"id":13455,"n":"Poción de escudo de piedra superior","en":"Greater Stoneshield Potion","lvl":46,"line":"stone","fx":"+2000 armadura durante 2 min.","fxEn":"Increases armor by 2000 for 2 min.","note":"Para aguantar un pull pesado o un élite.","noteEn":"For tanking a hard pull or an elite.","ic":"assets/iconos/consumibles/forever/inv_potion_69.jpg","roles":["str","tank","feral"]},{"id":3387,"n":"Poción de invulnerabilidad limitada","en":"Limited Invulnerability Potion","lvl":45,"line":"lip","fx":"Inmunidad a ataques físicos durante 6 s.","fxEn":"Imbiber is immune to physical attacks for the next 6 sec.","note":"Seis segundos inmune a golpes cuerpo a cuerpo.","noteEn":"Six seconds where melee mobs cannot hurt you.","ic":"assets/iconos/consumibles/forever/inv_potion_62.jpg"},{"id":250955,"n":"Poción de matanza de bestias","en":"Potion of Beast Slaying","lvl":40,"line":"beast","fx":"+Poder de ataque 180 contra Bestias durante 5 min.","fxEn":"Increases Attack Power by 180 against Beasts. Lasts 5 min.","note":"Solo contra bestias, muy frecuentes mientras subes.","noteEn":"Only against beasts, which is a lot of what you kill while leveling.","ic":"assets/iconos/consumibles/forever/inv_alchemy_80_potion02yellow.jpg","roles":["str","tank","agi","hunter","enh","feral"]},{"id":250954,"n":"Poción de purga elemental","en":"Potion of Elemental Purging","lvl":40,"line":"elem","fx":"+Daño con hechizos 105 contra Elementales durante 5 min.","fxEn":"Increases Spell Damage by 105 against Elementals. Lasts 5 min.","note":"Solo contra elementales.","noteEn":"Only against elementals.","ic":"assets/iconos/consumibles/forever/inv_alchemy_80_potion02blue.jpg","roles":["caster"]},{"id":12217,"n":"Ají aliento de dragón","en":"Dragonbreath Chili","lvl":25,"line":"chili","fx":"Lanza llamaradas al golpear cuerpo a cuerpo durante 10 min.","fxEn":"Occasionally belch flame at enemies struck in melee for the next 10 min.","note":"Daño de fuego extra al pegar cuerpo a cuerpo.","noteEn":"Extra fire damage on melee hits.","ic":"assets/iconos/consumibles/forever/inv_drink_17.jpg","roles":["str","tank","agi","enh","feral"]},{"id":21151,"n":"Ron Rumsey etiqueta negra","en":"Rumsey Rum Black Label","lvl":1,"line":"rum","fx":"+15 Aguante durante 15 min (bebida, apila con comida).","fxEn":"Increases Stamina by 15 for 15 min and gets you drunk to boot!","note":"Bebida aparte. Revisa si apila con tu otro buff de Aguante.","noteEn":"Not confirmed to stack with other Stamina buffs in WoW Forever.","ic":"assets/iconos/consumibles/forever/inv_drink_04.jpg"}];

export const CAMPFIRE_TENT = {"id":279978,"n":"Tienda de campamento","en":"Camp Tent","prof":"Peletería","profEn":"Leatherworking","ex":"XP descansado (+5 % / hora)","exEn":"Rested XP (+5% / hour)","ic":"assets/iconos/consumibles/forever/inv_misc_leatherscrap_01.jpg"};

export const CAMPFIRE_OBJECTS = [{"id":279960,"n":"Magnetita","en":"Lodestone","prof":"Minería","profEn":"Mining","ex":"Bendición de poderío","exEn":"Blessing of Might","buffId":"might","s":{"map":[[1,12],[12,20],[22,32],[32,49],[42,67],[52,90]]},"ic":"assets/iconos/consumibles/forever/inv_misc_rune_06.jpg"},{"id":279944,"n":"Rueda de afilar","en":"Sharpening Wheel","prof":"Herrería","profEn":"Blacksmithing","ex":"Tótem Fuerza de la tierra","exEn":"Strength of Earth Totem","buffId":"sof","s":{"str":[[1,6],[24,11],[38,20],[52,34]]},"ic":"assets/iconos/consumibles/forever/inv_stone_grindingstone_01.jpg","skip":["Shaman"]},{"id":279962,"n":"Vela de incienso","en":"Incense Candle","prof":"Herboristería","profEn":"Herbalism","ex":"Intelecto Arcano","exEn":"Arcane Intellect","buffId":"int","s":{"int":[[1,2],[14,6],[28,12],[42,18],[56,25]]},"ic":"assets/iconos/consumibles/forever/inv_misc_candle_02.jpg","skip":["Mage"]},{"id":279968,"n":"Equipo de primeros auxilios","en":"First Aid Kit","prof":"Primeros auxilios","profEn":"First Aid","ex":"Palabra de poder: entereza","exEn":"Power Word: Fortitude","buffId":"fort","s":{"sta":[[1,3],[12,8],[24,21],[36,34],[48,45],[60,56]]},"ic":"assets/iconos/consumibles/forever/inv_misc_bandage_11.jpg","skip":["Priest"]},{"id":279973,"n":"Estandarte de facción","en":"Faction Banner","prof":"Sastrería","profEn":"Tailoring","ex":"Espíritu divino","exEn":"Divine Spirit","buffId":"spi","s":{"spi":[[1,14],[40,19],[50,27],[60,32]]},"ic":"assets/iconos/consumibles/forever/inv_banner_03.jpg","ids":{"A":279973,"H":279972}},{"id":279956,"n":"Pozo de maná","en":"Mana Well","prof":"Alquimia","profEn":"Alchemy","ex":"Bendición de sabiduría","exEn":"Blessing of Wisdom","buffId":"wis","s":{"mp5":[[1,10],[24,15],[34,20],[44,24],[54,29]]},"ic":"assets/iconos/consumibles/forever/spell_arcane_manatap.jpg"},{"id":279976,"n":"Laúd encantado","en":"Enchanted Lute","prof":"Encantamiento","profEn":"Enchanting","ex":"Marca de lo Salvaje","exEn":"Mark of the Wild","buffId":"motw","s":{"armor":[[1,28],[10,71],[20,114],[30,163],[40,211],[50,260],[60,308]],"all":[[10,2],[20,4],[30,7],[40,9],[50,12],[60,13]]},"ic":"assets/iconos/consumibles/forever/inv_10_enchanting2_magicswirl_bronze.jpg","skip":["Druid"]},{"id":279967,"n":"Cuenco con pescado","en":"Fish Bowl","prof":"Pesca","profEn":"Fishing","ex":"Bendición de los Reyes","exEn":"Blessing of Kings","buffId":"kings","s":{"pct":8},"ic":"assets/iconos/consumibles/forever/inv_magicalfishpet.jpg"},{"id":279979,"n":"Silla de campamento","en":"Camp Chair","prof":"Desuello","profEn":"Skinning","ex":"Aura de lechúcico / Manada","exEn":"Moonkin Aura","buffId":"crit_aura","s":{"crit":2,"scrit":2},"ic":"assets/iconos/consumibles/forever/inv_crate_01.jpg"}];

export const CAMPFIRE_BLUEPRINTS = [
  { name: 'Hoguera de oficial (5 huecos)', nameEn: 'Journeyman Campfire (5 slots)', req: 'Cocina 90', reqEn: 'Cooking 90', drop: 'Lord Serpentis · Cuevas de los Lamentos (Nv. 15–25)', dropEn: 'Lord Serpentis · Wailing Caverns (Lvl 15–25)' },
  { name: 'Hoguera experta (10 huecos)', nameEn: 'Expert Campfire (10 slots)', req: 'Cocina 200', reqEn: 'Cooking 200', drop: 'Machacaesclavos Grox · Bastión Krol’dok (Nv. 40–50)', dropEn: 'Slavemaster Grox · Krol’dok Stronghold (Lvl 40–50)' },
  { name: 'Saco de dormir acogedor (+3 % XP)', nameEn: 'Cozy Sleeping Bag (+3% XP)', req: 'Cadena de misiones Forever', reqEn: 'Forever quest chain', drop: 'Independiente de la hoguera · úsalo siempre al subir', dropEn: 'Independent from campfire · always use while leveling' },
  { name: 'Tienda de cuero / reforzada', nameEn: 'Leather / Reinforced Tent', req: 'Peletería', reqEn: 'Leatherworking', drop: 'Jefes de mazmorra y botín de mundo (Nv. 20+)', dropEn: 'Dungeon bosses and world drops (Lvl 20+)' },
  { name: 'Laúd encantado mejorado', nameEn: 'Upgraded Enchanted Lute', req: 'Encantamiento', reqEn: 'Enchanting', drop: 'Ruinas de Lordaeron / Monasterio Escarlata', dropEn: 'Ruins of Lordaeron / Scarlet Monastery' },
  { name: 'Pozo de maná y Vela superior', nameEn: 'Upgraded Mana Well & Candle', req: 'Alquimia / Herboristería', reqEn: 'Alchemy / Herbalism', drop: 'Sima Ígnea / Zul’Farrak / Templo Sumergido', dropEn: 'Ragefire Chasm / Zul’Farrak / Sunken Temple' },
  { name: 'Magnetita / Rueda mejorada', nameEn: 'Upgraded Lodestone / Wheel', req: 'Minería / Herrería', reqEn: 'Mining / Blacksmithing', drop: 'Minas de la Muerte / Profundidades de Roca Negra', dropEn: 'Deadmines / Blackrock Depths' },
  { name: 'Pecera y Silla de lujo', nameEn: 'Upgraded Fish Bowl & Chair', req: 'Pesca / Desuello', reqEn: 'Fishing / Skinning', drop: 'Salón de los Feudales / Stratholme', dropEn: 'Hall of Thanes / Stratholme' }
];

export const FOREVER_ADDONS = [
  { name: 'Auctionator', purpose: 'Escanea toda la casa de subastas y guarda Auctionator.lua para cargarlo directo en mi calculadora.', purposeEn: 'Scans the entire Auction House and saves Auctionator.lua so you can load it right into this tool.' },
  { name: 'Camping Kit', purpose: 'Te recuerda qué muebles llevas y avisa cuándo se termina la hora del buff o el saco de dormir.', purposeEn: 'Tracks your camp objects and alerts you when your 1-hour camp buff or sleeping bag expires.' },
  { name: 'Cheap Upgrades', purpose: 'Marca mejoras baratas de equipo mientras subes del 1 al 60 para gastar oro donde rinde.', purposeEn: 'Highlights cheap gear upgrades from 1 to 60 so you spend gold where it counts.' },
  { name: 'LFG Forever', purpose: 'Ordena los anuncios de mazmorras por nivel para completar antes las 34 instancias.', purposeEn: 'Organizes dungeon listings by level so you clear all 34 instances faster.' }
];

const STAT_ES = {
  sta: 'Aguante', str: 'Fuerza', agi: 'Agilidad', int: 'Intelecto', spi: 'Espíritu',
  ap: 'Poder de ataque', map: 'Poder de ataque cuerpo a cuerpo', wdmg: 'daño de arma',
  pdmg: 'daño físico', crit: '% crítico', scrit: '% crítico hechizos', hit: '% golpe',
  haste: '% celeridad', prec: '% menos esquive/parada', sp: 'poder con hechizos',
  heal: 'sanación', mp5: 'maná/5 s', hp5: 'vida/5 s', armor: 'armadura',
  health: 'vida', mana: 'maná'
};
const STAT_EN = {
  sta: 'Stamina', str: 'Strength', agi: 'Agility', int: 'Intellect', spi: 'Spirit',
  ap: 'Attack Power', map: 'Melee Attack Power', wdmg: 'weapon damage',
  pdmg: 'physical damage', crit: '% crit', scrit: '% spell crit', hit: '% hit',
  haste: '% haste', prec: '% less dodged/parried', sp: 'spell power',
  heal: 'healing', mp5: 'mana/5s', hp5: 'health/5s', armor: 'armor',
  health: 'health', mana: 'mana'
};
const SCHOOL_ES = { fire: 'Fuego', frost: 'Escarcha', shadow: 'Sombras', holy: 'Sagrado', nature: 'Naturaleza' };
const SCHOOL_EN = { fire: 'Fire', frost: 'Frost', shadow: 'Shadow', holy: 'Holy', nature: 'Nature' };

export function formatItemEffect(it, lang = 'es') {
  const isEn = lang === 'en';
  const names = isEn ? STAT_EN : STAT_ES;
  const schools = isEn ? SCHOOL_EN : SCHOOL_ES;
  const parts = [];
  const s = it.s || {};
  for (const k of Object.keys(s)) {
    if (k === 'school') {
      parts.push(`+${s.school[1]} ${isEn ? schools[s.school[0]] + ' spell damage' : 'daño ' + schools[s.school[0]]}`);
    } else if (k === 'pct') {
      parts.push(`+${s.pct}% ${isEn ? 'all stats' : 'todas las estadísticas'}`);
    } else if (k === 'hit' || k === 'haste' || k === 'crit' || k === 'scrit') {
      parts.push(`+${s[k]}${names[k]}`);
    } else if (k === 'prec') {
      parts.push(`+${s[k]}${names[k]}`);
    } else if (k === 'scrit' && s.crit === s.scrit) {
      continue;
    } else if (k === 'heal' && s.sp === s.heal) {
      continue;
    } else if (k === 'sp' && s.heal === s.sp) {
      parts.push(`+${s.sp} ${isEn ? 'spell damage and healing' : 'daño y sanación'}`);
    } else {
      parts.push(`+${s[k]} ${names[k] || k}`);
    }
  }
  if (it.x) parts.push(isEn ? (it.xEn || it.x) : it.x);
  if (it.slot === 'food') {
    if (!parts.length && it.fx) parts.push(`+${isEn ? (it.fxEn || it.fx) : it.fx}`);
    parts.push(isEn ? '+5% XP from kills' : '+5 % XP por muertes');
  }
  return parts.join(', ');
}

export function formatDuration(durSec, lang = 'es') {
  if (durSec >= 3600) return `${durSec / 3600} ${lang === 'en' ? 'h' : 'h'}`;
  if (durSec >= 60) return `${Math.round(durSec / 60)} min`;
  return `${durSec} s`;
}

function itemPoints(it, w, school, skip, level) {
  let p = 0;
  const lv = level || 60;
  const s = it.s || {};
  for (const k of Object.keys(s)) {
    if (skip && skip.includes(k)) continue;
    if (k === 'school') {
      if (s.school[0] === school) p += (w.school || 0) * s.school[1];
    } else if (k === 'crit' || k === 'scrit') {
      p += (w[k] || 0) * s[k] * (lv / 60);
    } else if (k === 'pct') {
      p += (s.pct / 100) * (20 + 2.5 * lv) * (Math.max(w.str || 0, w.agi || 0, w.int || 0, w.spi || 0) + (w.sta || 0));
    } else {
      p += (w[k] || 0) * s[k];
    }
  }
  return p;
}

function bandAt(v, level) {
  if (typeof v === 'number') return v;
  let x = 0;
  for (const b of v) if (b[0] <= level) x = b[1];
  return x;
}

function fitsSpec(profile, clase, weaponKind, it, blockedStatLines) {
  if (it.slot === 'weapon') {
    if (!profile.kinds.length) return false;
    const want = profile.kinds.includes(weaponKind) ? weaponKind : profile.kinds[0];
    if (want === 'caster') return it.kind === 'oil';
    if (want === 'oil_sp') return it.kind === 'oil' && (it.s?.sp || 0) > 0;
    if (want === 'oil_mana') return it.kind === 'oil' && (it.s?.mp5 || 0) > 0;
    const mapped = want === 'filo' ? 'edged' : 'blunt';
    return it.kind === 'any' || it.kind === mapped;
  }
  if (it.slot === 'elixir' || it.slot === 'scroll') {
    return !it.g.some(g => blockedStatLines.has(g));
  }
  return it.slot === 'food' || it.slot === 'flask';
}

function packSet(cands, rate, maxElixirs, minElixirs = 0) {
  const net = c => (rate === Infinity ? c.value : c.value - c.cph / rate);
  const eff = c => (c.cph > 0 ? c.core / c.cph : c.core);
  const priced = cands.filter(c => c.priced);
  const ok = priced.filter(c => net(c) > 0)
    .sort((a, b) => net(b) - net(a) || a.cph - b.cph || a.it.id - b.it.id);
  const lines = [];

  const topFoodCore = Math.max(0, ...priced.filter(x => x.it.slot === 'food' && x.core > 0).map(x => x.core));
  const foodMinCore = topFoodCore * (rate === Infinity ? 0.5 : 0.2);

  for (const slot of ['food', 'weapon']) {
    let pick = null;
    if (slot === 'food') {
      const foodOk = ok.filter(x => x.it.slot === 'food' && x.core >= foodMinCore);
      pick = foodOk[0] || null;
      if (!pick) {
        const fallbackPool = priced
          .filter(x => x.it.slot === 'food' && x.core >= foodMinCore)
          .sort((a, b) => (rate === Infinity
            ? (b.core - a.core || a.cph - b.cph)
            : ((b.core / Math.max(1, b.cph)) - (a.core / Math.max(1, a.cph))) || a.cph - b.cph));
        pick = fallbackPool[0] || null;
      }
      if (!pick) {
        const anyCoreFood = cands
          .filter(x => x.it.slot === 'food' && x.core > 0)
          .sort((a, b) => b.core - a.core || a.cph - b.cph);
        pick = anyCoreFood[0] || null;
      }
    } else {
      pick = ok.find(x => x.it.slot === 'weapon' && x.core > 0) || null;
      if (!pick) {
        const fallbackPool = priced
          .filter(x => x.it.slot === 'weapon' && x.core > 0)
          .sort((a, b) => (rate === Infinity
            ? (b.core - a.core || a.cph - b.cph)
            : ((b.core / Math.max(1, b.cph)) - (a.core / Math.max(1, a.cph))) || a.cph - b.cph));
        pick = fallbackPool[0] || null;
      }
    }
    if (pick) lines.push(pick);
  }

  const allEl = priced.filter(c => (c.it.slot === 'elixir' || c.it.slot === 'scroll') && c.core > 0);
  const top = Math.max(0, ...allEl.map(c => c.core));
  const minFloor = top * 0.08;
  const el = ok.filter(c => (c.it.slot === 'elixir' || c.it.slot === 'scroll') && c.core > 0 && c.core >= minFloor);
  const taken = new Set();
  const pickedIds = new Set();
  let count = 0;

  for (const c of el) {
    if (count >= maxElixirs) break;
    if (c.it.g.some(g => taken.has(g))) continue;
    c.it.g.forEach(g => taken.add(g));
    pickedIds.add(c.it.id);
    lines.push(c);
    count++;
  }

  // Relleno garantizado si net>0 dejo menos de minElixirs buffs utiles disponibles
  if (count < minElixirs) {
    const refill = allEl
      .filter(c => c.core > 0 && c.core >= minFloor && !pickedIds.has(c.it.id))
      .sort((a, b) => (rate === Infinity
        ? (b.core - a.core || a.cph - b.cph || a.it.id - b.it.id)
        : (eff(b) - eff(a) || a.cph - b.cph || a.it.id - b.it.id)));
    for (const c of refill) {
      if (count >= minElixirs) break;
      if (c.it.g.some(g => taken.has(g))) continue;
      c.it.g.forEach(g => taken.add(g));
      pickedIds.add(c.it.id);
      lines.push(c);
      count++;
    }
  }

  // Combinacion mas barata que iguale el mismo puntaje total
  const mine = lines.filter(c => c.it.slot === 'elixir' || c.it.slot === 'scroll');
  if (mine.length > 1 && cands.some(c => c.price > 0)) {
    const pool = el.filter(c => c.core >= minFloor && (c.clean || mine.includes(c))).slice(0, 18);
    const valSum = ls => ls.reduce((t, c) => t + c.value, 0);
    const costSum = ls => ls.reduce((t, c) => t + c.cph, 0);
    let best = mine;
    let bestCost = costSum(mine);
    const want = valSum(mine) - 1e-6;
    const walk = (from, picked, groups) => {
      if (picked.length && valSum(picked) >= want && costSum(picked) < bestCost - 1e-6) {
        best = picked.slice();
        bestCost = costSum(picked);
      }
      if (picked.length >= maxElixirs) return;
      for (let i = from; i < pool.length; i++) {
        const c = pool[i];
        if (c.it.g.some(g => groups.has(g))) continue;
        c.it.g.forEach(g => groups.add(g));
        picked.push(c);
        walk(i + 1, picked, groups);
        picked.pop();
        c.it.g.forEach(g => groups.delete(g));
      }
    };
    walk(0, [], new Set());
    if (best !== mine) {
      const keep = lines.filter(c => !mine.includes(c));
      lines.length = 0;
      lines.push(...keep, ...best.sort((a, b) => net(b) - net(a) || a.cph - b.cph || a.it.id - b.it.id));
    }
  }
  return {
    lines,
    once: lines.reduce((t, c) => t + c.price, 0),
    hour: lines.reduce((t, c) => t + c.cph, 0),
    points: lines.reduce((t, c) => t + c.pts, 0)
  };
}

function findCheapAdds(cands, valueSet) {
  const taken = new Set(valueSet.lines.flatMap(c => c.it.g));
  const cap = Math.max(500, valueSet.hour * 0.3);
  const floor = Math.max(3, 0.08 * Math.max(0, ...valueSet.lines.filter(c => c.it.slot === 'elixir' || c.it.slot === 'scroll').map(c => c.core)));
  const ok = cands
    .filter(c => (c.it.slot === 'elixir' || c.it.slot === 'scroll') && c.priced && c.luxCore >= floor && c.cph <= cap && !valueSet.lines.includes(c))
    .sort((a, b) => b.luxCore - a.luxCore || a.cph - b.cph || a.it.id - b.it.id);
  const out = [];
  for (const c of ok) {
    if (out.length >= 4 || c.it.g.some(g => taken.has(g))) continue;
    c.it.g.forEach(g => taken.add(g));
    out.push(c);
  }
  return out;
}

function buildLuxurySet(cands, maxSet) {
  const taken = new Set(maxSet.lines.flatMap(c => c.it.g));
  const add = [];
  const ok = cands.filter(c => c.priced && c.lux > 0 && !maxSet.lines.includes(c))
    .sort((a, b) => b.lux - a.lux || a.cph - b.cph || a.it.id - b.it.id);
  const flask = ok.find(c => c.it.slot === 'flask');
  if (flask) add.push(flask);
  for (const c of ok) {
    if ((c.it.slot !== 'elixir' && c.it.slot !== 'scroll') || c.it.g.some(g => taken.has(g))) continue;
    if (c.luxCore <= 0 && !c.it.g.every(g => DEFENSIVE_STATS.includes(g))) continue;
    c.it.g.forEach(g => taken.add(g));
    add.push(c);
  }
  const lines = maxSet.lines.concat(add);
  return {
    lines,
    add,
    once: lines.reduce((t, c) => t + c.price, 0),
    hour: lines.reduce((t, c) => t + c.cph, 0),
    points: lines.reduce((t, c) => t + c.lux, 0)
  };
}

function findUnlistedStronger(cands, pickedLines) {
  const best = new Map();
  for (const c of cands) {
    if (c.priced || c.core <= 0) continue;
    const key = c.it.slot === 'food' || c.it.slot === 'weapon' ? c.it.slot : c.it.g[0];
    const ref = pickedLines.find(x => (x.it.slot === 'food' || x.it.slot === 'weapon' ? x.it.slot : x.it.g[0]) === key);
    if (!ref || c.value <= ref.value + 0.1) continue;
    const prev = best.get(ref.it.id);
    if (!prev || c.value > prev.value) best.set(ref.it.id, c);
  }
  return best;
}

export function buildConsumablePlan({
  level = 20,
  clase = 'Pícaro',
  spec = 'Combate',
  weaponType = null,
  campSlots = 3,
  ownedClassBuffs = [],
  prices = null,
  inHyjal = false
}) {
  const lv = Math.max(1, Math.min(60, Number(level) || 1));
  const classEntry = CONSUMABLE_SPECS[clase] || CONSUMABLE_SPECS.Guerrero;
  const specName = classEntry[spec] ? spec : Object.keys(classEntry)[0];
  const profile = classEntry[specName];
  const wType = weaponType && profile.kinds.includes(weaponType)
    ? weaponType
    : (profile.kinds[0] || 'none');

  const w = Object.assign({}, ROLE_WEIGHTS[profile.wRole], SPEC_BONUS[`${clase}:${specName}`] || {});
  const luxExtra = LUXURY_BONUS[`${clase}:${specName}`] || null;
  const wl = luxExtra ? Object.assign({}, w, luxExtra) : w;
  const wWeapon = Object.assign({}, w);
  if ((wType === 'filo' || wType === 'contundente') && !(wWeapon.wdmg > 0)) {
    wWeapon.wdmg = 2.5;
    wWeapon.pdmg = Math.max(wWeapon.pdmg || 0, 2.5);
  } else if (wType === 'oil_mana' && !(wWeapon.mp5 > 0)) {
    wWeapon.mp5 = 0.8;
  } else if (wType === 'oil_sp' && !(wWeapon.sp > 0)) {
    wWeapon.sp = 0.8;
  }
  const wlWeapon = luxExtra ? Object.assign({}, wWeapon, luxExtra) : wWeapon;
  const skipDef = profile.role === 'tank' ? [] : DEFENSIVE_STATS;
  const xpPoints = lv >= 60 ? 0 : 30 + lv;
  const rate = Math.round(140 + 8 * lv + 0.35 * lv * lv);

  const blockedStats = new Set();
  const blockedCampIds = new Set();
  for (const buffId of ownedClassBuffs) {
    const found = CLASS_BUFF_OPTIONS.find(b => b.id === buffId);
    if (!found) continue;
    found.conflictsStat.forEach(s => blockedStats.add(s));
    found.conflictsCamp.forEach(cid => blockedCampIds.add(cid));
  }

  const cands = [];
  let hasWeaponCand = false;
  let weaponFallbackOil = false;
  const pushCand = (rawIt) => {
    const it = inHyjal && rawIt.hy ? Object.assign({}, rawIt, { s: Object.assign({}, rawIt.s, rawIt.hy), x: '', xEn: '' }) : rawIt;
    const isWp = it.slot === 'weapon';
    const wUse = isWp ? wWeapon : w;
    const wlUse = isWp ? wlWeapon : wl;
    const pts = itemPoints(it, wUse, profile.school, null, lv);
    const lux = itemPoints(it, wlUse, profile.school, null, lv);
    const core = itemPoints(it, wUse, profile.school, skipDef, lv);
    const luxCore = itemPoints(it, wlUse, profile.school, skipDef, lv);
    if (it.slot === 'food' && core <= 0) return;
    const value = pts + (it.slot === 'food' ? xpPoints : 0);
    if (value <= 0 && lux <= 0) return;
    if (isWp) hasWeaponCand = true;
    const p = prices ? prices[String(it.id)] : null;
    const price = p ? Number(p[0] || 0) : 0;
    const stock = p ? Number(p[1] || 0) : 0;
    const priced = prices ? (price > 0 && stock >= MIN_AH_STOCK) : true;
    const uses = it.uses || 1;
    const cph = (price * 3600) / (it.dur * uses);
    const clean = Object.keys(it.s || {}).every(k => (k === 'school' ? (wUse.school || 0) > 0 && it.s.school[0] === profile.school : (wUse[k] || 0) > 0));
    cands.push({
      it, pts, lux, value, core, luxCore,
      clean, price, stock, priced, cph
    });
  };
  for (let rawIt of CONSUMABLE_ITEMS) {
    if (rawIt.lvl > lv || !fitsSpec(profile, clase, wType, rawIt, blockedStats)) continue;
    pushCand(rawIt);
  }
  if (!hasWeaponCand && wType === 'oil_mana' && profile.kinds.includes('oil_sp')) {
    const fallbackOil = CONSUMABLE_ITEMS.find(it => it.slot === 'weapon' && it.kind === 'oil' && it.lvl <= lv && (it.s?.sp || 0) > 0);
    if (fallbackOil) {
      pushCand(fallbackOil);
      weaponFallbackOil = true;
    }
  }

  let ecoSet = packSet(cands, rate * 0.35, 1, 1);
  let valSet = packSet(cands, rate, 3, 2);
  let maxSet = packSet(cands, Infinity, 4, 4);
  if (valSet.hour > maxSet.hour && prices) {
    maxSet = valSet;
  }
  if (ecoSet.hour > valSet.hour && prices) {
    const keepFoodWp = ecoSet.lines.filter(c => c.it.slot === 'food' || c.it.slot === 'weapon');
    const cheapestEl = cands
      .filter(c => c.priced && (c.it.slot === 'elixir' || c.it.slot === 'scroll') && c.core > 0)
      .sort((a, b) => a.cph - b.cph || b.core - a.core)[0];
    const nextEco = [...keepFoodWp, ...(cheapestEl ? [cheapestEl] : [])];
    const ecoHour = nextEco.reduce((t, c) => t + c.cph, 0);
    if (ecoHour <= valSet.hour) {
      ecoSet = {
        lines: nextEco,
        once: nextEco.reduce((t, c) => t + c.price, 0),
        hour: ecoHour,
        points: nextEco.reduce((t, c) => t + c.pts, 0)
      };
    } else {
      const cheapestFood = cands.filter(c => c.priced && c.it.slot === 'food').sort((a, b) => a.cph - b.cph)[0];
      const cheapestWp = cands.filter(c => c.priced && c.it.slot === 'weapon' && c.core > 0).sort((a, b) => a.cph - b.cph)[0];
      const fallback = [cheapestFood, cheapestWp, cheapestEl].filter(Boolean);
      ecoSet = {
        lines: fallback,
        once: fallback.reduce((t, c) => t + c.price, 0),
        hour: fallback.reduce((t, c) => t + c.cph, 0),
        points: fallback.reduce((t, c) => t + c.pts, 0)
      };
    }
  }
  const luxSet = buildLuxurySet(cands, maxSet);
  const cheapAdds = prices ? findCheapAdds(cands, valSet) : [];
  const better = prices ? findUnlistedStronger(cands, maxSet.lines.concat(luxSet.add)) : new Map();

  const sets = [
    {
      id: 'eco',
      title: 'Económico', titleEn: 'Budget',
      badge: 'Máximo ahorro', badgeEn: 'Low cost',
      desc: 'Prioriza gangas de subasta: comida +5 % XP, mejora de arma y 1 elixir barato que rinda por cobre.',
      descEn: 'Picks AH bargains: +5% XP food, weapon buff and 1 cheap high-efficiency elixir.',
      ...ecoSet
    },
    {
      id: 'value',
      title: 'Calidad / Precio', titleEn: 'Best Value',
      badge: '★ MEJOR OPCIÓN', badgeEn: '★ BEST PICK',
      featured: true,
      desc: 'Mejor ganancia neta por cada plata/hora gastada (hasta 3 elixires sin pisar estadísticas).',
      descEn: 'Highest net stat gain per silver/hour spent (up to 3 non-overlapping elixirs).',
      ...valSet,
      cheapAdds
    },
    {
      id: 'max',
      title: 'Máximo Rendimiento', titleEn: 'Max Output',
      badge: 'Sin tope de oro', badgeEn: 'No gold cap',
      desc: 'Las estadísticas más fuertes de tu nivel (hasta 4 elixires). Si empatan, elige la opción más barata.',
      descEn: 'Strongest stats at your level (up to 4 elixirs). Ties go to the cheaper AH pick.',
      ...maxSet
    },
    {
      id: 'raid',
      title: lv >= 50 ? 'Lujo / Bandas (Nv. 50+)' : 'Lujo / Todo apilado',
      titleEn: lv >= 50 ? 'Raid Luxury (Lvl 50+)' : 'Luxury / Full Stack',
      badge: lv >= 50 ? 'Frasco incluido' : 'Extra defensivos',
      badgeEn: lv >= 50 ? 'Flask included' : 'Extra defensives',
      desc: lv >= 50
        ? 'Suma el mejor Frasco (incluye Naturales en Hyjal) más defensivos y secundarios libres.'
        : 'Toma Máximo y añade vida, armadura, regeneración o estadísticas secundarias que queden libres.',
      descEn: lv >= 50
        ? 'Adds the best Flask (including Hyjal Natural Flasks) plus any remaining defensive/secondary buffs.'
        : 'Takes Max Output and stacks any open health, armor, regen or secondary buffs.',
      ...luxSet
    }
  ];

  // Pociones situacionales (mejor rango por linea)
  const sitByLine = new Map();
  for (const u of SITUATIONAL_ITEMS) {
    if (u.lvl > lv) continue;
    if (u.cls && !u.cls.includes(clase)) continue;
    if (u.notCls && u.notCls.includes(clase)) continue;
    if (u.roles && !u.roles.includes(profile.wRole)) continue;
    const prev = sitByLine.get(u.line);
    if (!prev || u.lvl > prev.lvl) sitByLine.set(u.line, u);
  }
  const situational = [...sitByLine.values()].map(u => {
    const p = prices ? prices[String(u.id)] : null;
    return { ...u, price: p ? Number(p[0] || 0) : 0, stock: p ? Number(p[1] || 0) : 0 };
  });

  // Extras: rafaga 30 s + Tierras Devastadas
  const extras = [];
  for (const slot of ['burst', 'extra']) {
    const best = CONSUMABLE_ITEMS
      .filter(it => it.slot === slot && it.lvl <= lv)
      .map(it => ({ it, pts: itemPoints(it, w, profile.school, skipDef, lv) }))
      .filter(x => x.pts > 0)
      .sort((a, b) => b.pts - a.pts || b.it.lvl - a.it.lvl)[0];
    if (best) {
      const p = prices ? prices[String(best.it.id)] : null;
      extras.push({ ...best.it, price: p ? Number(p[0] || 0) : 0, stock: p ? Number(p[1] || 0) : 0 });
    }
  }

  // Proximos desbloqueos (+5 a +10 niveles)
  const curBestByKey = {};
  const slotKey = it => (it.slot === 'food' || it.slot === 'weapon' ? it.slot : it.g[0]);
  for (const c of cands) curBestByKey[slotKey(c.it)] = Math.max(curBestByKey[slotKey(c.it)] || 0, c.core);
  const upcoming = [];
  for (const it of CONSUMABLE_ITEMS) {
    if (it.lvl <= lv || it.lvl > Math.min(60, lv + 10) || !fitsSpec(profile, clase, wType, it, blockedStats)) continue;
    const pts = itemPoints(it, it.slot === 'weapon' ? wWeapon : w, profile.school, skipDef, lv);
    if (pts > (curBestByKey[slotKey(it)] || 0)) {
      curBestByKey[slotKey(it)] = pts;
      upcoming.push({ it, pts });
    }
  }
  upcoming.sort((a, b) => a.it.lvl - b.it.lvl || b.pts - a.pts);

  // Acampada Forever rankeada con valores exactos a este nivel
  const slotCount = [3, 5, 10].includes(Number(campSlots)) ? Number(campSlots) : 3;
  const campRanked = [];
  for (const f of CAMPFIRE_OBJECTS) {
    if (blockedCampIds.has(f.id)) continue;
    const s = {};
    for (const [k, v] of Object.entries(f.s || {})) {
      const val = bandAt(v, lv);
      if (!val) continue;
      if (k === 'all') {
        for (const a of ['str', 'agi', 'sta', 'int', 'spi']) s[a] = val;
      } else {
        s[k] = val;
      }
    }
    const pts = itemPoints({ s }, w, profile.school, null, lv);
    const corePts = itemPoints({ s }, w, profile.school, skipDef, lv);
    if (pts <= 0) continue;
    const p = prices ? prices[String(f.id)] : null;
    const fx = f.s.all
      ? `+${s.armor} armadura${s.str ? `, +${s.str} todas las estadísticas` : ''}`
      : formatItemEffect({ s, slot: 'camp' }, 'es');
    const fxEn = f.s.all
      ? `+${s.armor} armor${s.str ? `, +${s.str} all stats` : ''}`
      : formatItemEffect({ s, slot: 'camp' }, 'en');
    campRanked.push({ ...f, pts, corePts, fx, fxEn, price: p ? Number(p[0] || 0) : 0 });
  }
  campRanked.sort((a, b) => b.corePts - a.corePts || b.pts - a.pts || a.id - b.id);
  const tentPrice = prices && prices[String(CAMPFIRE_TENT.id)] ? Number(prices[String(CAMPFIRE_TENT.id)][0] || 0) : 0;
  const campfire = [
    { ...CAMPFIRE_TENT, fx: 'Recarga hasta +5 % XP descansado / hora', fxEn: 'Restores up to +5% rested XP / hour', price: tentPrice },
    ...campRanked
  ].slice(0, slotCount);

  return {
    level: lv,
    clase,
    specName,
    role: profile.role,
    wRole: profile.wRole,
    roleEs: profile.roleEs,
    roleEn: profile.roleEn,
    kinds: profile.kinds,
    weaponType: wType,
    weaponFallbackOil,
    specNote: profile.note,
    specNoteEn: profile.noteEn,
    rate,
    cands,
    sets,
    better,
    situational,
    extras,
    upcoming: upcoming.slice(0, 6).map(x => x.it),
    campfire,
    campSlots: slotCount,
    skippedBuffNotes: ownedClassBuffs.map(id => CLASS_BUFF_OPTIONS.find(b => b.id === id)).filter(Boolean).map(b => b.label),
    hasPrices: Boolean(prices && Object.keys(prices).length > 0)
  };
}
