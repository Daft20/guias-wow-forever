// Hub Visual de Farmeo de Oro Nivel 60 — WoW Forever 1.60.1
// Datos verificados contra all-talents.json (51/51), hotfixes.js, enchants.js, consumables.js y ah-live.json.
// Nota metodologica: el Oro Neto/h usa (Oro bruto base verificado de vendedor/materiales/cofres en max. 5 instancias/h)
// menos (Factura real en vivo de consumibles/h + desgaste medio de reparaciones/h).
// Los drops raros RNG (recetas/BoEs epicos) van aparte como bono y JAMAS inflan el promedio base.

export const GOLD_FARM_ORDER = [
  'Mago',
  'Cazador',
  'Guerrero',
  'Pícaro',
  'Brujo',
  'Sacerdote',
  'Paladín',
  'Chamán',
  'Druida'
];

export const GOLD_FARM_CLASSES = {
  Mago: {
    hasHealerSpec: false,
    defaultRoute: 'mago-bancal-creador',
    routes: [
      {
        id: 'mago-bancal-creador',
        badgeEs: 'Avanzada · Post-nerf',
        badgeEn: 'Advanced · Post-nerf',
        titleEs: 'El Bancal del Creador',
        titleEn: "Shaper's Terrace",
        dungeonId: '29-el-bancal-del-creador',
        dungeonCode: '29',
        heroImg: 'assets/mazmorras/ref_29_bancal_creador.jpg',
        zoneEs: "Cráter de Un'Goro (exclusiva de Forever)",
        zoneEn: "Un'Goro Crater (Forever exclusive)",
        effort: 3, // 1 = Facil, 2 = Medio, 3 = Alto
        effortEs: 'Alto · Exige práctica',
        effortEn: 'High · Practice required',
        effortReasonEs: 'Tras el hotfix que añadió Descarga de veneno a ciertos Azotadores, un mal salto o quedarte sin maná te mata. Pulls adaptados de 29–30 enemigos saltando los de rango.',
        effortReasonEn: 'After the hotfix adding Poison Bolt to certain Lashers, a bad jump or running OOM kills you. Adapted 29–30 mob pulls skipping ranged casters.',
        grossBaseCopper: 1000000, // 100g/h base verificado post-nerf
        grossMaxCopper: 1150000,  // 115g/h pulido / buenos drops
        repairPerHourCopper: 25000, // 2g 50s/h
        runsPerHour: 5,
        incomeNoteEs: 'Grises/verdes de pulls masivos (Tars, Guardianes, Limos y jefe), desencantamiento de verdes y botín directo.',
        incomeNoteEn: 'Greys/greens from mass pulls (Tars, Guardians, Slimes & boss), disenchanting greens, and raw coin drops.',
        bonusRngEs: 'BoEs azules/épicos de Nv. 55–60 y recetas raras (no sumados al neto base).',
        bonusRngEn: 'Lvl 55–60 blue/epic BoEs & rare recipes (excluded from base net).',
        whyThisRouteEs: 'No murió con el parche, pero ya NO sirve ir con ropa frágil de daño de raid: exige equipo de Intelecto + Espíritu para sostener Ventisca sin vaciarte.',
        whyThisRouteEn: 'It survived the nerf, but fragile raid Spell Power gear no longer works: it demands Intellect + Spirit gear to sustain Blizzard without going OOM.',
        stats: [
          { labelEs: 'Intelecto', labelEn: 'Intellect', pct: 95, noteEs: 'Pozo grande de maná para encadenar Ventisca', noteEn: 'Large mana pool for chained Blizzard' },
          { labelEs: 'Espíritu / Regen', labelEn: 'Spirit / Regen', pct: 92, noteEs: 'Vital para recuperar entre pulls y no frenar', noteEn: 'Critical regen to avoid downtime' },
          { labelEs: 'Aguante', labelEn: 'Stamina', pct: 68, noteEs: 'Colchón contra Descarga de veneno', noteEn: 'Buffer against Poison Bolt hits' },
          { labelEs: 'Velocidad', labelEn: 'Move Speed', pct: 80, noteEs: 'Botas +8 % obligatorias para kitear', noteEn: 'Mandatory +8% boots for kiting' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/robe_owl_spirit.jpg',
            tagEs: 'Ropa clave',
            tagEn: 'Core gear',
            nameEs: 'Tela «del Búho» / «del Águila» (Intelecto + Espíritu / Aguante)',
            nameEn: '"of the Owl" / "of the Eagle" cloth (Intellect + Spirit / Stamina)',
            noteEs: 'Cambia tu ropa de daño de Escarcha de raid. Prioriza piezas Magister/Necropile o verdes baratos del Búho (Int + Espíritu).',
            noteEn: 'Swap out fragile raid Frost damage pieces. Prioritize Magister/Necropile or affordable Owl pieces (Int + Spirit).'
          },
          {
            icon: 'assets/iconos/encantamientos/wp_elemental_mage_staff.jpg',
            tagEs: 'Arma ideal',
            tagEn: 'Best weapon',
            nameEs: 'Bastón alto en Intelecto + Espíritu (con +22 Espíritu)',
            nameEn: 'High Int + Spirit Staff (enchanted +22 Spirit)',
            noteEs: 'En Forever el encantamiento Espíritu poderoso da +22 Espíritu en arma (1M o 2M), multiplicando tu regeneración en combate.',
            noteEn: 'In Forever, Mighty Spirit grants +22 Spirit on 1H/2H weapons, multiplying combat regen.'
          },
          {
            icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Botas con Velocidad menor (+8 %)',
            nameEn: 'Boots with Minor Speed (+8%)',
            noteEs: 'Sin +8 % en botas te alcanzan al reagrupar packs o girar en esquinas.',
            noteEn: 'Without +8% boots packs catch up when rounding corners.'
          }
        ],
        enchants: [
          {
            key: 'insight',
            slotEs: 'EN TU ARMA',
            slotEn: 'ON YOUR WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever y baratísimo en materiales: duplica tu Espíritu al lanzar Ventisca para no vaciarte nunca (alternativa cara: Espíritu poderoso +22 fijo).',
            whyEn: 'Forever-exclusive and cheap to craft: doubles your Spirit while casting Blizzard so you never go OOM (pricey alternative: Mighty Spirit +22 flat).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Obligatorio para agrupar 29–30 enemigos y doblar esquinas sin que te toquen.',
            whyEn: 'Mandatory to group 29–30 mobs and round corners without getting hit.'
          }
        ],
        buildId: 'mago-bancal-creador',
        buildLabelEs: 'Escarcha AoE Supervivencia + Espíritu (18/0/33)',
        buildLabelEn: 'Frost AoE Sustain + Spirit (18/0/33)',
        buildNoteEs: 'Build fija de 51 pts para sostener maná y sobrevivir proyectiles: ignora daño de jefe de banda.',
        buildNoteEn: 'Locked 51-pt build for mana sustain and surviving ranged hits — skips single-target raid DPS.',
        talentOrder: [
          [2,0,0,2],[2,0,2,3],[2,1,2,2],[2,1,3,3],[2,2,0,3],[2,2,1,3],[2,2,2,1],[2,3,0,2],[2,3,1,1],[2,3,3,3],[2,4,0,3],[2,4,1,1],[2,1,0,5],[2,6,1,1],
          [0,0,0,2],[0,0,2,3],[0,1,1,2],[0,1,2,5],[0,2,0,2],[0,2,1,1],[0,3,2,3]
        ],
        keyTalents: [
          { tree: 0, row: 3, col: 2, whyEs: 'Regenera maná mientras sigues lanzando hechizos.', whyEn: 'Keeps mana regenerating while casting.' },
          { tree: 0, row: 1, col: 1, whyEs: 'Resistencias extra contra Descargas de veneno.', whyEn: 'Extra resistances against Poison Bolt.' },
          { tree: 2, row: 2, col: 1, whyEs: 'Ralentiza todo el pack con cada oleada.', whyEn: 'Slows the entire pack every wave.' },
          { tree: 2, row: 6, col: 1, whyEs: 'Escudo vital para absorber errores al juntar.', whyEn: 'Key shield to absorb pulling mistakes.' }
        ],
        consumables: [
          { id: 250340, nameEs: 'Elixir de sangre de mago inferior', nameEn: 'Lesser Mageblood Elixir', ic: 'assets/iconos/consumibles/forever/trade_alchemy_dpotion_a12.jpg', qty: 1, fallbackCopper: 700, whyEs: 'Regen de maná barata 1 h (sobra frente al superior).', whyEn: 'Cheap 1h mana regen (beats overpaying for Greater).' },
          { id: 10306, nameEs: 'Pergamino de Espíritu IV', nameEn: 'Scroll of Spirit IV', ic: 'assets/iconos/consumibles/forever/inv_scroll_01.jpg', qty: 2, fallbackCopper: 400, whyEs: 'Refuerza la regeneración con tu ropa de Espíritu.', whyEn: 'Boosts Spirit regen on your Spirit cloth set.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'MP5 económico en bastón (duración larga).', whyEn: 'Budget MP5 oil on staff.' },
          { id: 3826, nameEs: 'Elixir de sangre de trol', nameEn: "Troll's Blood Elixir", ic: 'assets/iconos/consumibles/forever/inv_potion_78.jpg', qty: 1, fallbackCopper: 550, whyEs: 'Recupera vida pasiva tras roces de veneno.', whyEn: 'Passive HP regen between poison bolts.' },
          { id: 250342, nameEs: 'Elixir Arcano inferior', nameEn: 'Lesser Arcane Elixir', ic: 'assets/iconos/consumibles/forever/inv_potion_106.jpg', qty: 1, fallbackCopper: 850, whyEs: 'Daño extra económico sin inflar el gasto.', whyEn: 'Budget spell damage boost.' },
          { id: 13444, nameEs: 'Poción de maná sublime (emergencia)', nameEn: 'Major Mana Potion (emergency)', ic: 'assets/iconos/consumibles/exact/pot_mana.jpg', qty: 1, fallbackCopper: 10600, whyEs: 'Máx. 1 por hora solo si un pull se tuerce.', whyEn: 'Max 1/hr strictly for emergency pulls.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: tragarse 10–12 Pociones de maná sublimes/h',
          nameEn: 'Trap: chugging 10–12 Major Mana Potions/hr',
          qty: 10,
          noteEs: 'Si quemas 10+ pociones para ir más rápido y chocas contra el candado de 5/h, pierdes más de 10o/h en nada.',
          noteEn: 'Burning 10+ potions just to slam into the 5/hr lockout wastes over 10g/hr for zero extra runs.'
        }
      },
      {
        id: 'mago-dm-este',
        badgeEs: 'Segura · Herbo + Encant.',
        badgeEn: 'Safe · Herb + Enchant',
        titleEs: 'La Masacre: Ala Este (Azotadores)',
        titleEn: 'Dire Maul East (Lashers)',
        dungeonId: '30-la-masacre-este',
        dungeonCode: '30',
        heroImg: 'assets/mazmorras/map_30_feralas.jpg',
        zoneEs: 'Feralas (entrada este directa)',
        zoneEn: 'Feralas (direct east wing)',
        effort: 1,
        effortEs: 'Fácil · Muy relajado',
        effortEn: 'Easy · Chill loop',
        effortReasonEs: 'Los Azotadores no son élite. Con Ventisca mejorada y Cono de frío los borras con poquísimo riesgo y casi cero reparaciones.',
        effortReasonEn: 'Lashers are non-elite mobs. Improved Blizzard + Cone of Cold wipes them safely with tiny repair costs.',
        grossBaseCopper: 700000, // 70g/h con Herbo + Encantamiento
        grossMaxCopper: 850000,  // 85g/h sumando satiros / Loto negro
        repairPerHourCopper: 10000, // 1g/h
        runsPerHour: 5,
        incomeNoteEs: 'Grises/hierbas potenciadas por el hotfix del 17 dic (+100 % hierbas/nodo y 1–3 % Loto negro extra) + desencantamiento si añades sátiros.',
        incomeNoteEn: 'Greys & Dec 17 buffed herbs (+100% herbs/node + 1–3% extra Black Lotus) + disenchanting if adding satyrs.',
        bonusRngEs: 'Loto negro extra (1–3 %) y Libros de clase en el jardín (no sumados).',
        bonusRngEn: 'Extra Black Lotus (1–3%) & Class Books (excluded).',
        whyThisRouteEs: 'La ruta más estable si acabas de subir a 60 o no quieres sufrir en El Bancal del Creador. Sin Herboristería ni Encantamiento baja de 70o/h.',
        whyThisRouteEn: 'Steadiest Mage farm right after hitting 60 without stress. Drops below 70g/h without Herbalism/Enchanting.',
        stats: [
          { labelEs: 'Intelecto', labelEn: 'Intellect', pct: 95, noteEs: 'Maná para borrar packs con Nova + Ventisca', noteEn: 'Mana to clear packs cleanly' },
          { labelEs: 'Aguante', labelEn: 'Stamina', pct: 78, noteEs: 'Aguanta golpes si te atrapan los azotadores', noteEn: 'Survive clips while gathering' },
          { labelEs: 'Espíritu', labelEn: 'Spirit', pct: 60, noteEs: 'Menos pausas con agua entre resets', noteEn: 'Less drinking downtime' },
          { labelEs: 'Profesiones', labelEn: 'Professions', pct: 90, noteEs: 'Herboristería + Encantamiento obligatorias', noteEn: 'Herbalism + Enchanting key' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/robe_eagle_mage.jpg',
            tagEs: 'Ropa accesible',
            tagEn: 'Accessible gear',
            nameEs: 'Tela «del Águila» (Intelecto + Aguante) o Pre-BiS de mazmorra',
            nameEn: '"of the Eagle" cloth (Int + Stam) or Dungeon Pre-BiS',
            noteEs: 'No necesitas equipo de banda. Con 4.500+ de maná puedes hacer 2–3 packs por vuelta.',
            noteEn: 'No raid gear needed. With 4,500+ mana you clear smoothly.'
          },
          {
            icon: 'assets/iconos/farmeo/herb_black_lotus.jpg',
            tagEs: 'Profesión 1',
            tagEn: 'Profession 1',
            nameEs: 'Herboristería (300) · Hotfix 17 dic +100 %',
            nameEn: 'Herbalism (300) · Dec 17 +100% Hotfix',
            noteEs: 'Cada nodo suelta el doble de hierbas y tiene 1–3 % de soltar un Loto negro extra.',
            noteEn: 'Nodes yield double herbs with 1–3% extra Black Lotus chance.'
          },
          {
            icon: 'assets/iconos/farmeo/enchant_disenchant.jpg',
            tagEs: 'Profesión 2',
            tagEn: 'Profession 2',
            nameEs: 'Encantamiento (para desencantar verdes de Nv. 52+)',
            nameEn: 'Enchanting (DE Lvl 52+ greens)',
            noteEs: 'Una Esencia eterna superior vale más en subasta que un Orbe justo de Stratholme.',
            noteEn: 'One Greater Eternal Essence beats a Righteous Orb on AH right now.'
          }
        ],
        enchants: [
          {
            key: 'revelation',
            slotEs: 'EN TU ARMA',
            slotEn: 'ON YOUR WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever muy económico: asegura críticos de Cono de frío / Explosión Arcana sobre los Azotadores (o +30/+55 Poder con hechizos si ya llevas arma de banda).',
            whyEn: 'Affordable Forever-exclusive proc: guarantees Cone of Cold / Arcane Explosion crits on Lashers (or +30/+55 Spell Power on raid staves).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Junta todo el jardín sin recibir golpes innecesarios.',
            whyEn: 'Gathers the whole garden cleanly without stray hits.'
          }
        ],
        buildId: 'mago-dm-este',
        buildLabelEs: 'Escarcha Jardín AoE (18/0/33)',
        buildLabelEn: 'Frost Lasher AoE (18/0/33)',
        buildNoteEs: 'Build fija centrada en control de packs y máximo daño AoE con Arcano + Barrera.',
        buildNoteEn: 'Locked AoE pack-control build with Arcane Impact + Ice Barrier.',
        talentOrder: [
          [2,0,0,2],[2,0,2,3],[2,1,0,5],[2,1,2,2],[2,1,3,3],[2,2,0,3],[2,2,1,3],[2,2,2,1],[2,3,0,2],[2,3,1,1],[2,3,3,3],[2,4,0,3],[2,4,1,1],[2,6,1,1],
          [0,0,0,2],[0,0,2,3],[0,1,2,5],[0,2,0,2],[0,2,1,3],[0,3,2,3]
        ],
        keyTalents: [
          { tree: 2, row: 2, col: 1, whyEs: 'Mantiene agrupados los azotadores bajo lluvia de hielo.', whyEn: 'Locks Lashers inside Blizzard.' },
          { tree: 2, row: 4, col: 0, whyEs: 'Remate explosivo tras Nova de Escarcha.', whyEn: 'Heavy burst finisher after Frost Nova.' },
          { tree: 0, row: 2, col: 1, whyEs: 'Más daño y crítico en Explosión Arcana.', whyEn: 'Stronger Arcane Explosion cleanup.' },
          { tree: 2, row: 6, col: 1, whyEs: 'Evita interrupciones al juntar el jardín.', whyEn: 'Prevents pushback while gathering.' }
        ],
        consumables: [
          { id: 13931, nameEs: 'Sopa de pargo nocturno', nameEn: 'Nightfin Soup', ic: 'assets/iconos/consumibles/forever/inv_drink_17.jpg', qty: 4, fallbackCopper: 200, whyEs: 'MP5 baratísimo para no beber tan seguido.', whyEn: 'Dirt-cheap MP5 food.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'Extra económico en bastón.', whyEn: 'Budget staff mana oil.' },
          { id: 250340, nameEs: 'Elixir de sangre de mago inferior', nameEn: 'Lesser Mageblood Elixir', ic: 'assets/iconos/consumibles/forever/trade_alchemy_dpotion_a12.jpg', qty: 1, fallbackCopper: 700, whyEs: 'Suficiente para 5 vueltas sin gastar de más.', whyEn: 'Plenty for 5 runs without overspending.' }
        ],
        trap: {
          id: 13454,
          nameEs: 'Trampa: Elixir superior arcano / Pociones de banda',
          nameEn: 'Trap: Greater Arcane Elixir / Raid potions',
          qty: 2,
          noteEs: 'Los azotadores mueren igual en 20 s. Terminar en 6 min te deja 6 min bloqueado afuera mirando la puerta.',
          noteEn: 'Lashers die fast anyway. Clearing in 6 min just leaves you locked outside longer.'
        }
      }
    ]
  },

  Cazador: {
    hasHealerSpec: false,
    defaultRoute: 'cazador-dm-tributo',
    routes: [
      {
        id: 'cazador-dm-tributo',
        badgeEs: 'Rey Solitario · Top 1/2',
        badgeEn: 'Solo King · Top 1/2',
        titleEs: 'La Masacre: Norte (Tributo Gordok)',
        titleEn: 'Dire Maul North (Tribute)',
        dungeonId: '32-la-masacre-norte',
        dungeonCode: '32',
        heroImg: 'assets/mazmorras/map_30_feralas.jpg',
        zoneEs: 'Feralas (Ala Norte · solo Rey Gordok)',
        zoneEn: 'Feralas (North Wing · King Gordok)',
        effort: 3,
        effortEs: 'Alto · Exige manos y mascota',
        effortEn: 'High · Pet & FD mastery',
        effortReasonEs: 'No existe el talento Fingir muerte mejorado en esta versión: cada resistencia exige reacción fría, control de mascota y timing de las cargas en la puerta.',
        effortReasonEn: 'Improved Feign Death is absent here: any resist demands calm recovery, tight pet control, and clean door charges.',
        grossBaseCopper: 900000, // 90g/h base (cofre + vendedor + libros/materiales)
        grossMaxCopper: 1100000, // 110g/h con buena mano / desencantamiento
        repairPerHourCopper: 20000, // 2g/h
        runsPerHour: 5,
        incomeNoteEs: 'El Pícaro murió aquí porque Cho\'Rush es inmune a Porrazo en Forever, pero el Cazador SIGUE soleando el Cofre de Gordok (azules de vendedor + maná/botín).',
        incomeNoteEn: "Rogues lost this farm (Cho'Rush Sap-immune in Forever), yet Hunters STILL solo the Gordok Tribute chest cleanly.",
        bonusRngEs: 'Libros de clase (Foror, etc.) y venta opcional de buffs Tributo (no sumados).',
        bonusRngEn: 'Class books & optional buff sales (excluded from base net).',
        whyThisRouteEs: 'Meter al Cazador en Zul\'Farrak (50–60o/h) como hacen los clips rápidos te hace perder casi la mitad del oro que realmente puede sacar.',
        whyThisRouteEn: "Putting Hunters in Zul'Farrak (50–60g/h) like surface clips leaves nearly half of their true gold/hr on the table.",
        stats: [
          { labelEs: 'Agilidad / Daño', labelEn: 'Agility / DPS', pct: 90, noteEs: 'Acelera la caída del Rey Gordok', noteEn: 'Speeds up King Gordok kill' },
          { labelEs: 'Intelecto / MP5', labelEn: 'Intellect / MP5', pct: 75, noteEs: 'Evita quedarte sin maná en el yo-yo', noteEn: 'Prevents going OOM on yo-yo kite' },
          { labelEs: 'Ingeniería 200+', labelEn: 'Engineering 200+', pct: 100, noteEs: 'Carga de seforio grande obligatoria para puerta', noteEn: 'Large Seaforium Charge required for door' },
          { labelEs: 'Aguante Mascota', labelEn: 'Pet Survival', pct: 80, noteEs: 'Serpiente alada / Oso con macros Stay/Attack', noteEn: 'Wind Serpent / Bear with Stay/Attack macros' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/seaforium_charge.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Ingeniería 200+ (Carga de seforio grande)',
            nameEn: 'Engineering 200+ (Large Seaforium Charge)',
            noteEs: 'Necesaria para volar la puerta interior sin matar guardias. Suma Aceite de escarcha + Artilugio de torio para la trampa de Slip\'kik.',
            noteEn: "Blasts open the inner door without killing guards. Add Frost Oil + Thorium Widget for Slip'kik's trap."
          },
          {
            icon: 'assets/iconos/encantamientos/wp_bloodseeker.jpg',
            tagEs: 'Arma accesible',
            tagEn: 'Easy weapon',
            nameEs: 'Buscasangre (misión AV) o Cuervo Negro (LBRS)',
            nameEn: 'Bloodseeker (AV quest) or Blackcrow (LBRS)',
            noteEs: 'No requiere arma de banda. Ponle Mira de francotirador (+7 daño) o Mira precisa (+3) si buscas ahorrar.',
            noteEn: 'No raid bow needed. Slot Sniper Scope (+7 dmg) or Accurate Scope (+3) to save gold.'
          },
          {
            icon: 'assets/iconos/farmeo/ogre_suit.jpg',
            tagEs: 'Llave / Truco',
            tagEn: 'Skip item',
            nameEs: 'Traje de ogro Gordok + Botas +8 % Velocidad',
            nameEn: 'Gordok Ogre Suit + Boots +8% Speed',
            noteEs: 'Permite pasar frente al Capitán Kromcrush sin combatir y ganar segundos clave.',
            noteEn: 'Skips Captain Kromcrush safely and shaves vital time.'
          }
        ],
        enchants: [
          {
            key: 'scope_sniper',
            slotEs: 'EN TU ARCO / BALLESTA',
            slotEn: 'ON YOUR BOW / CROSSBOW',
            isWeapon: true,
            whyEs: 'Te la aplicas tú mismo sin propina y recorta tiempo real en la pelea contra el Rey Gordok.',
            whyEn: 'Self-applied with zero tip; noticeably shortens the King Gordok fight.'
          },
          {
            key: 'agility_2h',
            slotEs: 'ARMA DE ESPALDA 2M',
            slotEn: '2H BACK STAT-STICK',
            isWeapon: false,
            whyEs: 'Suma crítico y poder a distancia pasivo (si aún usas arma azul temporal, prioriza antes las Botas +8 %).',
            whyEn: 'Adds passive ranged crit and AP (if still on a temporary blue, get +8% Boots first).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Margen extra clave en el kiteo yo-yo contra Gordok.',
            whyEn: 'Extra safety margin on the Gordok yo-yo kite.'
          }
        ],
        buildId: 'cazador-dm-tributo',
        buildLabelEs: 'Puntería + Supervivencia Tributo (3/31/17)',
        buildLabelEn: 'MM + Survival Tribute (3/31/17)',
        buildNoteEs: 'Build fija de 51 pts con Tácticas de supervivencia (reduce resistencias de Fingir muerte) y alcance máximo.',
        buildNoteEn: 'Locked 51-pt build with Survival Tactics (cuts Feign Death resists) and max range.',
        talentOrder: [
          [1,0,0,3],[1,0,2,5],[1,1,1,5],[1,1,2,5],[1,2,1,2],[1,3,1,1],[1,3,2,5],[1,4,3,1],[1,5,2,3],[1,6,1,1],
          [2,0,2,5],[2,1,2,5],[2,1,3,3],[2,2,0,2],[2,3,0,2],
          [0,0,2,3]
        ],
        keyTalents: [
          { tree: 2, row: 3, col: 0, whyEs: 'Imprescindible para que Fingir muerte y trampas no fallen.', whyEn: 'Crucial against Feign Death and trap resists.' },
          { tree: 1, row: 0, col: 0, whyEs: 'Más distancia de seguridad en los pulls.', whyEn: 'Extra safe pulling distance.' },
          { tree: 1, row: 4, col: 3, whyEs: 'Corta casts de emergencia si falla un skip.', whyEn: 'Emergency interrupt if a skip slips.' },
          { tree: 0, row: 0, col: 2, whyEs: 'Aguante extra para la mascota al recibir a Gordok.', whyEn: 'Extra pet HP while juggling Gordok.' }
        ],
        consumables: [
          { id: 13928, nameEs: 'Calamar a la parrilla', nameEn: 'Grilled Squid', ic: 'assets/iconos/consumibles/forever/inv_misc_fish_13.jpg', qty: 4, fallbackCopper: 300, whyEs: 'Agilidad muy barata en subasta hoy.', whyEn: 'Very cheap Agility food on AH.' },
          { id: 20745, nameEs: 'Aceite de maná menor (arma espalda)', nameEn: 'Minor Mana Oil (back weapon)', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'MP5 gratis en tu arma cuerpo a cuerpo.', whyEn: 'Free MP5 on melee stat-stick.' },
          { id: 13452, nameEs: 'Elixir de la mangosta', nameEn: 'Elixir of the Mongoose', ic: 'assets/iconos/consumibles/forever/inv_potion_32.jpg', qty: 1, fallbackCopper: 4500, whyEs: 'Barato en Forever: acelera las 5 vueltas.', whyEn: 'Cheap in Forever; speeds up all 5 runs.' },
          { id: 2459, nameEs: 'Poción de rapidez', nameEn: 'Swiftness Potion', ic: 'assets/iconos/consumibles/exact/pot_swift.jpg', qty: 2, fallbackCopper: 850, whyEs: 'Seguro de vida en escapes cerrados.', whyEn: 'Lifesaver for tight resets.' }
        ],
        trap: {
          id: 18262,
          nameEs: 'Trampa: Piedra de afilar elemental en el arma de espalda',
          nameEn: 'Trap: Elemental Sharpening Stone on melee stick',
          qty: 1,
          noteEs: 'No suma NADA a tus disparos a distancia y cuesta muchísimo más que un Aceite de maná menor.',
          noteEn: 'Adds ZERO ranged DPS and costs far more than Minor Mana Oil.'
        }
      },
      {
        id: 'cazador-zf-jefes',
        badgeEs: 'Sin Ingeniería · Fácil',
        badgeEn: 'No Engineering · Easy',
        titleEs: "Zul'Farrak (Solo Jefes con Mascota)",
        titleEn: "Zul'Farrak (Solo Boss Rush)",
        dungeonId: '20-zulfarrak',
        dungeonCode: '20',
        heroImg: 'assets/mazmorras/map_20_tanaris.jpg',
        zoneEs: 'Tanaris (con Marra opcional para Gahz\'rilla)',
        zoneEn: "Tanaris (optional Mallet for Gahz'rilla)",
        effort: 1,
        effortEs: 'Fácil · Cero estrés',
        effortEn: 'Easy · Zero stress',
        effortReasonEs: 'Tu mascota tanquea cada jefe mientras tú curas y disparas desde lejos. Ideal si no tienes Ingeniería 200.',
        effortReasonEn: 'Your pet tanks every boss while you mend and shoot from range. Great without Engineering 200.',
        grossBaseCopper: 580000, // 58g/h base real
        grossMaxCopper: 650000,
        repairPerHourCopper: 8000, // 80s/h
        runsPerHour: 5,
        incomeNoteEs: 'Botín azul de jefes vendido al NPC (saltando zombis nerfeados) + cofres.',
        incomeNoteEn: 'Boss blue vendor drops (skipping nerfed zombies) + chests.',
        bonusRngEs: 'Espada épica/recetas raras de Tanaris (no sumadas).',
        bonusRngEn: 'Rare epics/recipes (excluded).',
        whyThisRouteEs: 'Alternativa inmediata para Cazadores recién subidos al 60 sin Ingeniería mientras aprenden Tributo.',
        whyThisRouteEn: 'Instant fallback for fresh 60 Hunters without Engineering while learning Tribute.',
        stats: [
          { labelEs: 'Aguante Mascota', labelEn: 'Pet Tankiness', pct: 95, noteEs: 'Oso/Jabalí mantiene todo el agro', noteEn: 'Bear/Boar holds all aggro' },
          { labelEs: 'Agilidad', labelEn: 'Agility', pct: 80, noteEs: 'Más daño físico por flecha', noteEn: 'Faster boss kills' },
          { labelEs: 'Intelecto', labelEn: 'Intellect', pct: 55, noteEs: 'Maná para Sanar mascota sin beber', noteEn: 'Mana for Mend Pet' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/mallet_zf.jpg',
            tagEs: 'Llave extra',
            tagEn: 'Extra boss',
            nameEs: "Marra de Zul'Farrak (para Gahz'rilla)",
            nameEn: "Mallet of Zul'Farrak (summons Gahz'rilla)",
            noteEs: 'Se carga una sola vez en Tierras del Interior y suma un jefe azul extra en cada vuelta.',
            noteEn: 'One-time craft in Hinterlands adding an extra blue boss every run.'
          },
          {
            icon: 'assets/iconos/farmeo/mail_hunter_shaman.jpg',
            tagEs: 'Ropa accesible',
            tagEn: 'Accessible gear',
            nameEs: 'Malla verde/azul de Agilidad + Aguante',
            nameEn: 'Green/blue Agility + Stamina mail',
            noteEs: 'Con equipo de misiones del 55–60 ya limpias los 5 resets/h sin sufrir.',
            noteEn: 'Questing gear from 55–60 clears all 5 resets/hr effortlessly.'
          }
        ],
        enchants: [
          {
            key: 'scope_deadly',
            slotEs: 'EN TU ARCO / BALLESTA',
            slotEn: 'ON YOUR BOW / CROSSBOW',
            isWeapon: true,
            whyEs: 'Mejora directa y muy barata en cada disparo sin pagar encantador.',
            whyEn: 'Direct, cheap damage bump on every shot with zero enchanter fee.'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Acelera los saltos de muro y el recorrido entre jefes.',
            whyEn: 'Speeds up wall skips and running between bosses.'
          }
        ],
        buildId: 'cazador-zf-jefes',
        buildLabelEs: 'Dominio de Bestias Tanque (32/19/0)',
        buildLabelEn: 'BM Pet-Tank (32/19/0)',
        buildNoteEs: 'Build fija para que tu mascota aguante jefes sin gastar comida ni pociones.',
        buildNoteEn: 'Locked build so your pet face-tanks bosses with zero potion spend.',
        talentOrder: [
          [0,0,1,5],[0,0,2,5],[0,1,2,2],[0,2,1,1],[0,2,2,5],[0,3,0,2],[0,3,2,5],[0,4,1,1],[0,5,2,5],[0,6,1,1],
          [1,0,0,3],[1,0,2,5],[1,1,1,5],[1,1,2,5],[1,2,1,1]
        ],
        keyTalents: [
          { tree: 0, row: 3, col: 0, whyEs: 'Sostiene a la mascota viva contra Antu\'sul y Ukorz.', whyEn: "Keeps pet alive through Antu'sul & Ukorz." },
          { tree: 0, row: 4, col: 1, whyEs: 'Aturdimiento gratis para frenar casts.', whyEn: 'Free stun to interrupt casts.' },
          { tree: 0, row: 6, col: 1, whyEs: 'Derrite al jefe final en segundos.', whyEn: 'Melts the final boss in seconds.' },
          { tree: 1, row: 1, col: 1, whyEs: 'Ahorra maná durante toda la ruta.', whyEn: 'Saves mana throughout the whole route.' }
        ],
        consumables: [
          { id: 13928, nameEs: 'Calamar a la parrilla', nameEn: 'Grilled Squid', ic: 'assets/iconos/consumibles/forever/inv_misc_fish_13.jpg', qty: 2, fallbackCopper: 300, whyEs: 'Costo mínimo y buena velocidad.', whyEn: 'Minimal cost, solid speed.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'No paras a beber.', whyEn: 'Removes drinking downtime.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: usar consumibles de banda en ZF',
          nameEn: 'Trap: using raid consumables in ZF',
          qty: 3,
          noteEs: 'En ZF te sobran minutos del límite de 5/h; gastar de más solo reduce tu ganancia neta.',
          noteEn: 'You hit the 5/hr lockout early in ZF; extra potions only cut net gold.'
        }
      }
    ]
  },

  Guerrero: {
    hasHealerSpec: false,
    defaultRoute: 'guerrero-zf-jefes',
    routes: [
      {
        id: 'guerrero-zf-jefes',
        badgeEs: 'Recomendada · Todo equipo',
        badgeEn: 'Recommended · Any gear',
        titleEs: "Zul'Farrak (Solo Jefes)",
        titleEn: "Zul'Farrak (Solo Boss Rush)",
        dungeonId: '20-zulfarrak',
        dungeonCode: '20',
        heroImg: 'assets/mazmorras/map_20_tanaris.jpg',
        zoneEs: 'Tanaris (ignorar zombis nerfeados)',
        zoneEn: 'Tanaris (skip nerfed zombies)',
        effort: 2,
        effortEs: 'Medio · Saltos de muro',
        effortEn: 'Medium · Basic wall skips',
        effortReasonEs: 'Con Furia + Bebedor de entrañas te curas pegando. Solo exige aprender 1–2 saltos de muro para evitar grupos innecesarios y llevar vendas.',
        effortReasonEn: 'Fury + Gore Drinker heals you on swing. Just learn 1–2 wall skips and pack Runecloth bandages.',
        grossBaseCopper: 580000,
        grossMaxCopper: 700000,
        repairPerHourCopper: 20000, // 2g/h
        runsPerHour: 5,
        incomeNoteEs: 'Jefes con botín azul garantizado vendido al NPC (o desencantado si tienes Encantamiento).',
        incomeNoteEn: 'Guaranteed blue boss drops vendored (or disenchanted with Enchanting).',
        bonusRngEs: 'BoEs azules/épicos de mundo (no sumados).',
        bonusRngEn: 'Blue/epic world BoEs (excluded).',
        whyThisRouteEs: 'La opción real para el 90 % de Guerreros: Bastión Faucenegra exige un equipo Pre-BiS de bloqueo que un recién 60 todavía no tiene.',
        whyThisRouteEn: 'The realistic choice for 90% of Warriors: Blackmaw Hold demands heavy Pre-BiS block gear fresh 60s lack.',
        stats: [
          { labelEs: 'Fuerza / Poder', labelEn: 'Strength / AP', pct: 92, noteEs: 'Aumenta daño y curación de Sed de sangre', noteEn: 'Scales damage & Bloodthirst heal' },
          { labelEs: 'Aguante', labelEn: 'Stamina', pct: 80, noteEs: 'Aumenta el % curado de Bebedor de entrañas', noteEn: 'Boosts % heal from Gore Drinker' },
          { labelEs: 'Golpe / Crítico', labelEn: 'Hit / Crit', pct: 75, noteEs: 'Mantiene Aluvión y generación de ira', noteEn: 'Keeps Flurry & rage flowing' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/encantamientos/wp_thrash_blade.jpg',
            tagEs: 'Armas accesibles',
            tagEn: 'Easy weapons',
            nameEs: 'Hoja trituradora (misión Maraudon) + Mirah o hacha azul',
            nameEn: "Thrash Blade (Mara quest) + Mirah's Song",
            noteEs: 'Ambas son gratis por misión y sobran para derribar jefes. Pon Piedra de afilar densa (¡9p!), no Elemental (4o 60p).',
            noteEn: 'Both are free quest blues. Use Dense Sharpening Stone (9s), NOT Elemental (4g 60s).'
          },
          {
            icon: 'assets/iconos/farmeo/mallet_zf.jpg',
            tagEs: 'Llave extra',
            tagEn: 'Extra boss',
            nameEs: "Marra de Zul'Farrak (para invocar a Gahz'rilla)",
            nameEn: "Mallet of Zul'Farrak (summon Gahz'rilla)",
            noteEs: 'Un jefe azul más en cada una de tus 5 vueltas por hora.',
            noteEn: 'One extra blue boss every single reset.'
          },
          {
            icon: 'assets/iconos/farmeo/bandage_runecloth.jpg',
            tagEs: 'Sostenimiento',
            tagEn: 'Sustain',
            nameEs: 'Vendas de paño rúnico pesadas (Primeros auxilios)',
            nameEn: 'Heavy Runecloth Bandages (First Aid)',
            noteEs: 'Ahorran decenas de pociones entre jefes.',
            noteEn: 'Saves dozens of potions between bosses.'
          }
        ],
        enchants: [
          {
            key: 'crusader',
            slotEs: 'EN TU ARMA PRINCIPAL',
            slotEn: 'ON YOUR MAIN WEAPON',
            isWeapon: true,
            whyEs: 'En Forever sale baratísimo (pide solo 2 Orbes + 2 Fragmentos) y te cura vida gratis en cada jefe.',
            whyEn: 'Super affordable in Forever (2 Orbs + 2 Shards) and heals you free on every boss.'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Menos golpes recibidos al reposicionar y saltar muros.',
            whyEn: 'Fewer hits taken while positioning and wall-skipping.'
          }
        ],
        buildId: 'guerrero-zf-jefes',
        buildLabelEs: 'Furia Sostenimiento + Bebedor (17/34/0)',
        buildLabelEn: 'Fury Sustain + Gore Drinker (17/34/0)',
        buildNoteEs: 'Build fija que aprovecha el talento exclusivo Bebedor de entrañas + Sed de sangre de Forever.',
        buildNoteEn: "Locked build using Forever's Gore Drinker + Bloodthirst self-healing synergy.",
        talentOrder: [
          [1,0,1,5],[1,0,2,5],[1,1,2,5],[1,2,0,3],[1,2,2,3],[1,2,3,2],[1,3,0,5],[1,4,1,1],[1,4,2,2],[1,5,2,2],[1,6,1,1],
          [0,0,0,3],[0,0,1,3],[0,1,1,3],[0,1,3,2],[0,2,1,1],[0,2,2,3],[0,3,0,1],[0,3,2,1]
        ],
        keyTalents: [
          { tree: 1, row: 4, col: 2, whyEs: 'Cura % de vida máxima por golpe al enfurecerte o usar Sed de sangre.', whyEn: 'Heals % max HP per swing on Bloodthirst/Enrage.' },
          { tree: 1, row: 6, col: 1, whyEs: 'Daño alto + curación directa cada pocos segundos.', whyEn: 'Burst damage + direct self-heal.' },
          { tree: 1, row: 2, col: 2, whyEs: 'Curación pasiva continua al recibir críticos.', whyEn: 'Passive healing when crit.' },
          { tree: 0, row: 3, col: 0, whyEs: 'Genera 15 de ira (hotfix 15 dic) y rompe escudos.', whyEn: 'Generates 15 rage (Dec 15 hotfix) & breaks absorbs.' }
        ],
        consumables: [
          { id: 12404, nameEs: 'Piedra de afilar densa (x2 armas)', nameEn: 'Dense Sharpening Stone (x2)', ic: 'assets/iconos/consumibles/exact/wp_sharp_50.jpg', qty: 2, fallbackCopper: 970, whyEs: 'Cuesta 9p cada una (51× más barata que Elemental).', whyEn: 'Costs ~9s each (51x cheaper than Elemental).' },
          { id: 13445, nameEs: 'Elixir de defensa superior', nameEn: 'Elixir of Greater Defense', ic: 'assets/iconos/consumibles/exact/elx_arm_43.jpg', qty: 1, fallbackCopper: 1600, whyEs: 'Mitiga el daño físico de los jefes por centavos.', whyEn: 'Cheap physical mitigation for bosses.' },
          { id: 3826, nameEs: 'Elixir de sangre de trol', nameEn: "Troll's Blood Elixir", ic: 'assets/iconos/consumibles/forever/inv_potion_78.jpg', qty: 1, fallbackCopper: 550, whyEs: 'Regen barata entre pulls.', whyEn: 'Cheap regen between pulls.' },
          { id: 13446, nameEs: 'Poción de curación sublime', nameEn: 'Major Healing Potion', ic: 'assets/iconos/consumibles/exact/pot_heal.jpg', qty: 2, fallbackCopper: 2900, whyEs: 'Solo emergencias en Antu\'sul o Gahz\'rilla.', whyEn: "Emergencies on Antu'sul/Gahz'rilla." }
        ],
        trap: {
          id: 18262,
          nameEs: 'Trampa: Piedra de afilar elemental (x2 armas)',
          nameEn: 'Trap: Elemental Sharpening Stone (x2 weapons)',
          qty: 2,
          noteEs: 'Casi 9o/h quemados en un farmeo donde igual te sobra tiempo frente al bloqueo de 5/h.',
          noteEn: 'Nearly 9g/hr burned while still hitting the 5/hr dungeon cap.'
        }
      },
      {
        id: 'guerrero-faucenegra',
        badgeEs: 'Élite · Requiere Pre-BiS',
        badgeEn: 'Elite · Pre-BiS Required',
        titleEs: 'Bastión Faucenegra (Blackmaw Hold)',
        titleEn: 'Blackmaw Hold (Solo Tank)',
        dungeonId: '27-bastion-faucenegra',
        dungeonCode: '27',
        heroImg: 'assets/mazmorras/ref_27_bastion_faucenegra.jpg',
        zoneEs: 'Norte de Azshara (exclusiva de Forever)',
        zoneEn: 'Northern Azshara (Forever exclusive)',
        effort: 3,
        effortEs: 'Alto · Exige 100+ Bloqueo',
        effortEn: 'High · Needs 100+ Block Val',
        effortReasonEs: 'Los fúrbolgs élite Nv. 55–60 destrozan a cualquier Guerrero recién subido. Sin 100+ Valor de Bloqueo y Pre-BiS terminas perdiendo oro en reparaciones.',
        effortReasonEn: 'Lvl 55–60 elite furbolgs shred fresh 60s. Without 100+ Shield Block Value & Pre-BiS you lose gold repairing.',
        grossBaseCopper: 600000, // 60g/h base sin contar loteria RNG
        grossMaxCopper: 950000,  // 95g/h+ si cae receta/BoE caro
        repairPerHourCopper: 40000, // 4g/h
        runsPerHour: 5,
        incomeNoteEs: 'La base real de monedas/grises ronda 50–65o/h; los famosos "100–150o/h" dependen de lotería RNG.',
        incomeNoteEn: 'Honest baseline is ~50–65g/h; hyped "100–150g/h" figures rely on rare RNG lottery drops.',
        bonusRngEs: 'Patrón: Guerrera Fauces de Madera y BoEs épicos (lotería, no fijos).',
        bonusRngEn: 'Pattern: Timbermaw Tunic & epic BoEs (lottery, excluded from base).',
        whyThisRouteEs: 'Mostramos la verdad sin humo: es divertida y rentable SOLO cuando ya traes Pre-BiS de tanque y llevas la build Bebedor de entrañas.',
        whyThisRouteEn: 'No hype: genuinely lucrative ONLY once you hold tank Pre-BiS and run the Gore Drinker hybrid spec.',
        stats: [
          { labelEs: 'Valor de Bloqueo', labelEn: 'Shield Block Value', pct: 100, noteEs: 'Meta mínima obligatoria: 100+ Bloqueo', noteEn: 'Hard minimum target: 100+ Block Value' },
          { labelEs: 'Armadura / Aguante', labelEn: 'Armor / Stamina', pct: 95, noteEs: 'Obligatorio para pulls de 2–4 élites', noteEn: 'Required for 2–4 elite packs' },
          { labelEs: 'Fuerza', labelEn: 'Strength', pct: 75, noteEs: 'Suma bloqueo + curación de Sed de sangre', noteEn: 'Adds block value + Bloodthirst heal' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/shield_block.jpg',
            tagEs: 'Requisito clave',
            tagEn: 'Hard requirement',
            nameEs: 'Escudo Pre-BiS de alto bloqueo (ej. Baluarte Sangrepiel / Deflector)',
            nameEn: 'High-block Pre-BiS Shield (Bloodfur Bulwark / Draconian)',
            noteEs: 'Combinado con piezas de Fuerza/Bloqueo debes superar los 100 de Valor de Bloqueo antes de entrar.',
            noteEn: 'Stack with Block Value pieces to clear 100+ SBV before attempting solo pulls.'
          },
          {
            icon: 'assets/iconos/farmeo/plate_block_warrior.jpg',
            tagEs: 'Ropa mínima',
            tagEn: 'Minimum gear',
            nameEs: 'Placas Pre-BiS (Aguante + Fuerza + Armadura + Defensa)',
            nameEn: 'Pre-BiS Plate (Stamina + Strength + Armor + Defense)',
            noteEs: 'No entres con verdes de leveo: 3 élites a la vez te matan en 4 segundos.',
            noteEn: 'Do not enter in leveling greens — 3 elites drop you in 4 seconds.'
          },
          {
            icon: 'assets/iconos/encantamientos/bs_thorium_shield_spike.jpg',
            tagEs: 'Encant. clave',
            tagEn: 'Key enchant',
            nameEs: 'Punta de escudo de torio + Aguante superior',
            nameEn: 'Thorium Shield Spike (+20–30 dmg on block)',
            noteEs: 'Cada bloqueo devuelve daño automático gratis contra grupos de fúrbolgs.',
            noteEn: 'Every block deals free return damage against furbolg packs.'
          }
        ],
        enchants: [
          {
            key: 'recovery',
            slotEs: 'EN TU ARMA 1M',
            slotEn: 'ON YOUR 1H WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever para tanques de frente: te cura 5 % de tu vida máxima cada 10 s frente a packs de élites (alternativa ofensiva: Cruzado).',
            whyEn: 'Forever-exclusive front-tank enchant: heals 5% max HP every 10s against elite packs (offensive option: Crusader).'
          },
          {
            key: 'shield_spike_thorium',
            slotEs: 'EN TU ESCUDO',
            slotEn: 'ON YOUR SHIELD',
            isWeapon: false,
            whyEs: 'Devuelve 20–30 de daño gratis en cada bloqueo de tus 100+ Valor de Bloqueo.',
            whyEn: 'Deals 20–30 free return damage on every block at 100+ Block Value.'
          }
        ],
        buildId: 'guerrero-faucenegra',
        buildLabelEs: 'Bebedor de entrañas Furia/Prot (4/31/16)',
        buildLabelEn: 'Gore Drinker Fury/Prot (4/31/16)',
        buildNoteEs: 'Build híbrida fija 4/31/16 verificada: máxima autocuración con escudo activo.',
        buildNoteEn: 'Verified locked 4/31/16 hybrid: peak self-healing while blocking.',
        talentOrder: [
          [1,0,1,5],[1,0,2,5],[1,1,2,5],[1,2,0,3],[1,2,2,3],[1,2,3,4],[1,4,1,1],[1,4,2,2],[1,5,2,2],[1,6,1,1],
          [2,0,1,5],[2,0,2,3],[2,1,0,5],[2,2,0,1],[2,2,1,2],
          [0,0,0,3],[0,0,1,1]
        ],
        keyTalents: [
          { tree: 1, row: 4, col: 2, whyEs: 'El motor de la build: cura % HP en cada golpe tras enfurecer/Sed.', whyEn: 'Build engine: heals % HP per swing.' },
          { tree: 1, row: 6, col: 1, whyEs: 'Curación instantánea en cada cooldown.', whyEn: 'Instant heal on cooldown.' },
          { tree: 2, row: 0, col: 1, whyEs: '+5 % probabilidad de bloqueo e ira al bloquear.', whyEn: '+5% block chance & rage on block.' },
          { tree: 2, row: 2, col: 0, whyEs: 'Botón de emergencia real para pulls de 4 élites.', whyEn: 'True panic button on 4-elite pulls.' }
        ],
        consumables: [
          { id: 13445, nameEs: 'Elixir de defensa superior', nameEn: 'Elixir of Greater Defense', ic: 'assets/iconos/consumibles/exact/elx_arm_43.jpg', qty: 1, fallbackCopper: 1600, whyEs: 'Armadura extra barata (16p/h).', whyEn: 'Dirt-cheap armor boost (16s/hr).' },
          { id: 3826, nameEs: 'Elixir de sangre de trol', nameEn: "Troll's Blood Elixir", ic: 'assets/iconos/consumibles/forever/inv_potion_78.jpg', qty: 1, fallbackCopper: 550, whyEs: 'Sostenimiento continuo.', whyEn: 'Continuous regen.' },
          { id: 9206, nameEs: 'Elixir de fuerza superior', nameEn: 'Elixir of Greater Strength', ic: 'assets/iconos/consumibles/exact/elx_str_38.jpg', qty: 1, fallbackCopper: 5800, whyEs: 'Más Valor de Bloqueo + más Sed de sangre.', whyEn: 'Higher Block Value + stronger Bloodthirst.' },
          { id: 13452, nameEs: 'Elixir de la mangosta', nameEn: 'Elixir of the Mongoose', ic: 'assets/iconos/consumibles/forever/inv_potion_32.jpg', qty: 1, fallbackCopper: 4500, whyEs: 'Crítico = Aluvión + más procs de cura.', whyEn: 'Crit = Flurry + more heal procs.' },
          { id: 12404, nameEs: 'Piedra de afilar densa', nameEn: 'Dense Sharpening Stone', ic: 'assets/iconos/consumibles/exact/wp_sharp_50.jpg', qty: 1, fallbackCopper: 970, whyEs: 'Rendimiento máximo por 9p.', whyEn: 'Max value for 9s.' },
          { id: 13446, nameEs: 'Poción de curación sublime', nameEn: 'Major Healing Potion', ic: 'assets/iconos/consumibles/exact/pot_heal.jpg', qty: 2, fallbackCopper: 2900, whyEs: 'Seguridad en packs duros.', whyEn: 'Safety net on hard packs.' }
        ],
        trap: {
          id: 18262,
          nameEs: 'Trampa: entrar en verdes + Piedra elemental',
          nameEn: 'Trap: entering in greens + Elemental Stone',
          qty: 1,
          noteEs: 'En verdes mueres repetidamente y pagas reparaciones + 4o 60p de piedra = pérdidas netas.',
          noteEn: 'Greens cause deaths + repairs + 4g 60s stone = negative net gold.'
        }
      }
    ]
  },

  Pícaro: {
    hasHealerSpec: false,
    defaultRoute: 'picaro-brd-bolsillos',
    routes: [
      {
        id: 'picaro-brd-bolsillos',
        badgeEs: 'Segura · 0 Reparación',
        badgeEn: 'Safe · 0 Repairs',
        titleEs: 'Profundidades de Roca Negra (Bolsillos)',
        titleEn: 'Blackrock Depths (Pick Pocket)',
        dungeonId: '25-profundidades-de-roca-negra',
        dungeonCode: '25',
        heroImg: 'assets/mazmorras/map_25_searing_gorge.jpg',
        zoneEs: 'Garganta de Fuego (taberna Grim Guzzler)',
        zoneEn: 'Searing Gorge (Grim Guzzler vendor)',
        effort: 1,
        effortEs: 'Fácil · Cero equipo de banda',
        effortEn: 'Easy · Zero raid gear',
        effortReasonEs: 'No peleas con casi nadie: vas en sigilo con macro de Robar bolsillos (quieto 0,5 s) y vendes la basura en la misma taberna.',
        effortReasonEn: 'Barely any combat: stealth macro Pick Pocket (stand still briefly) and vendor right inside the Grim Guzzler.',
        grossBaseCopper: 550000, // 55g/h base limpio sin jefes
        grossMaxCopper: 750000,  // 75g/h sumando Loregrain/Plugger
        repairPerHourCopper: 3000, // 30s/h
        runsPerHour: 5,
        incomeNoteEs: 'Monedas, Cofres de basura pesados, gemas y venenos/pociones. Opcional: mata a Piromántico Loregrain o Plugger para subir a 70o+.',
        incomeNoteEn: 'Coins, Heavy Junkboxes, gems & vendor trash. Optional Loregrain/Plugger kills push to 70g+.',
        bonusRngEs: 'Esquemas/recetas raras de BRD (no sumadas).',
        bonusRngEn: 'Rare BRD schematics/recipes (excluded).',
        whyThisRouteEs: 'En Forever el Pícaro perdió La Masacre Norte porque Cho\'Rush es inmune a Porrazo. BRD te deja farmear desde el minuto 1 al 60 sin gastar oro.',
        whyThisRouteEn: "Rogues lost DM Tribute (Cho'Rush Sap-immune in Forever). BRD prints safe gold from minute 1 at level 60.",
        stats: [
          { labelEs: 'Sigilo / Detección', labelEn: 'Stealth Level', pct: 100, noteEs: 'Maestro de la decepción 3/3 obligatorio', noteEn: 'Master of Deception 3/3 mandatory' },
          { labelEs: 'Velocidad', labelEn: 'Move Speed', pct: 90, noteEs: 'Botas +8 % aceleran toda la vuelta', noteEn: '+8% boots speed up every lap' },
          { labelEs: 'Equipo necesario', labelEn: 'Gear Needed', pct: 20, noteEs: 'Funciona incluso con verdes recién llegado', noteEn: 'Works even in fresh-60 greens' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/pick_pocket.jpg',
            tagEs: 'Macro clave',
            tagEn: 'Key macro',
            nameEs: 'Macro de Robar bolsillos (mouseover o rueda del ratón)',
            nameEn: 'Pick Pocket macro (mouseover / scroll wheel)',
            noteEs: 'Ojo: debes estar QUIETO un instante al castear Robar bolsillos o se cancela el robo.',
            noteEn: 'Stand still for a split second when casting Pick Pocket or it cancels.'
          },
          {
            icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Botas con Velocidad menor (+8 %)',
            nameEn: 'Boots with Minor Speed (+8%)',
            noteEs: 'Menos tiempo caminando = más bolsillos robados dentro del límite.',
            noteEn: 'Faster movement = more pockets picked per hour.'
          },
          {
            icon: 'assets/iconos/farmeo/glove_pickpocket.jpg',
            tagEs: 'Tip extra',
            tagEn: 'Bonus tip',
            nameEs: 'Ganzúa 250+ (para abrir Cofres pesados)',
            nameEn: 'Lockpicking 250+ (Heavy Junkboxes)',
            noteEs: 'Los cofres suben tus ganancias y evitan depender de un tercero.',
            noteEn: 'Cracking your own boxes boosts steady profit.'
          }
        ],
        enchants: [
          {
            key: 'fiery_weapon',
            slotEs: 'EN TUS ARMAS (OPCIONAL)',
            slotEn: 'ON YOUR WEAPONS (OPTIONAL)',
            isWeapon: true,
            whyEs: 'Cuesta la mitad de fragmentos en Forever y facilita matar a Loregrain o Plugger (si solo robas bolsillos sin pelear, ahorra el oro).',
            whyEn: 'Half the shard cost in Forever and speeds up Loregrain/Plugger kills (skip it if strictly pickpocketing).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'El encantamiento obligatorio #1 para robar más bolsillos por vuelta en sigilo.',
            whyEn: '#1 mandatory enchant to pick more pockets per stealth lap.'
          }
        ],
        buildId: 'picaro-brd-bolsillos',
        buildLabelEs: 'Sutileza Sigilo y Escape (17/0/34)',
        buildLabelEn: 'Subtlety Stealth & Escape (17/0/34)',
        buildNoteEs: 'Build fija de máximo sigilo, Elusión y Preparación para doble Esfumarse.',
        buildNoteEn: 'Locked max-stealth build with Elusiveness and Preparation for double Vanish.',
        talentOrder: [
          [2,0,1,3],[2,0,2,5],[2,1,0,2],[2,1,1,3],[2,1,3,2],[2,2,0,3],[2,2,2,3],[2,3,0,2],[2,3,3,2],[2,4,0,2],[2,4,1,1],[2,5,2,5],[2,6,1,1],
          [0,0,1,2],[0,0,2,5],[0,1,0,3],[0,1,3,3],[0,2,1,1],[0,2,2,2],[0,3,1,1]
        ],
        keyTalents: [
          { tree: 2, row: 0, col: 1, whyEs: 'Reduce el rango en que te detectan los enanos élite.', whyEn: 'Shrinks enemy stealth detection range.' },
          { tree: 2, row: 1, col: 1, whyEs: 'Te mueve mucho más rápido en sigilo.', whyEn: 'Much faster stealth movement speed.' },
          { tree: 2, row: 4, col: 1, whyEs: 'Reinicia Esfumarse y Sprint si algo sale mal.', whyEn: 'Resets Vanish & Sprint on bad pulls.' },
          { tree: 2, row: 3, col: 0, whyEs: 'Menos cooldown en Ceguera y Esfumarse.', whyEn: 'Shorter Blind & Vanish cooldowns.' }
        ],
        consumables: [
          { id: 2459, nameEs: 'Poción de rapidez (emergencia)', nameEn: 'Swiftness Potion (emergency)', ic: 'assets/iconos/consumibles/exact/pot_swift.jpg', qty: 2, fallbackCopper: 850, whyEs: 'Escape limpio si un perro te detecta.', whyEn: 'Clean escape if hounds spot you.' },
          { id: 13446, nameEs: 'Poción de curación sublime', nameEn: 'Major Healing Potion', ic: 'assets/iconos/consumibles/exact/pot_heal.jpg', qty: 1, fallbackCopper: 2900, whyEs: 'Solo si matas jefes opcionales.', whyEn: 'Only if killing optional bosses.' }
        ],
        trap: {
          id: 13452,
          nameEs: 'Trampa: pagar elixires/piedras de banda solo para robar',
          nameEn: 'Trap: popping raid elixirs/stones just to pickpocket',
          qty: 2,
          noteEs: 'Si solo robas bolsillos, tu DPS no importa. Gasta cero en buffs de combate.',
          noteEn: 'DPS does not matter while pickpocketing — spend zero on combat buffs.'
        }
      },
      {
        id: 'picaro-lbrs-jefes',
        badgeEs: 'Avanzada · Aviso GDKP',
        badgeEn: 'Advanced · GDKP Warning',
        titleEs: 'Cumbre de Roca Negra Inf. (Zigris + Wyrmthalak)',
        titleEn: 'LBRS Solo (Zigris + Wyrmthalak)',
        dungeonId: '26-cumbre-de-roca-negra-inferior',
        dungeonCode: '26',
        heroImg: 'assets/mazmorras/map_26_burning_steppes.jpg',
        zoneEs: 'Estepas Ardientes (Montaña Roca Negra)',
        zoneEn: 'Burning Steppes (Blackrock Mountain)',
        effort: 3,
        effortEs: 'Alto · Exige Pre-BiS y resets',
        effortEn: 'High · Pre-BiS & resets',
        effortReasonEs: 'Solear a Wyrmthalak requiere aislar sus adds con terreno, manejar Estocada/Evasión y usar pociones. Nota: vender el abalorio a compradores fue señalado como zona gris GDKP.',
        effortReasonEn: 'Soloing Wyrmthalak demands add-splitting terrain, Riposte/Evasion timing & potions. Note: selling the trinket drop to buyers borders on prohibited GDKP.',
        grossBaseCopper: 480000, // ~48g/h limpio de botin/recetas sin venta GDKP
        grossMaxCopper: 650000,
        repairPerHourCopper: 35000, // 3g 50s/h
        runsPerHour: 5,
        incomeNoteEs: 'Calculado solo sobre oro/recetas limpias. No incluimos los 150o/h de vender «Heart of Wyrmthalak» porque Soporte de Blizzard advirtió riesgo de sanción GDKP.',
        incomeNoteEn: 'Calculated strictly on clean loot/recipes. Excludes ~150g/h "Heart of Wyrmthalak" carry sales flagged as GDKP grey-zone risk.',
        bonusRngEs: 'Recetas raras de Zigris y objetos azules de desencantamiento.',
        bonusRngEn: 'Zigris rare recipes & disenchanted blues.',
        whyThisRouteEs: 'Separamos lo seguro de lo peligroso: si vas por el abalorio para TU propio personaje es genial, pero ten cuidado vendiendo "carries" en chat.',
        whyThisRouteEn: 'Great for farming your own trinket, but stay careful selling loot carries in trade chat.',
        stats: [
          { labelEs: 'Agilidad / Esquiva', labelEn: 'Agility / Dodge', pct: 95, noteEs: 'Clave para sobrevivir mano a mano', noteEn: 'Key for surviving boss swings' },
          { labelEs: 'Golpe / Pericia', labelEn: 'Hit / Precision', pct: 90, noteEs: 'Evita fallos en Evasión/Estocada', noteEn: 'Prevents misses during Evasion' },
          { labelEs: 'Aguante', labelEn: 'Stamina', pct: 80, noteEs: 'Pre-BiS / T0 recomendado', noteEn: 'Pre-BiS / T0 recommended' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/leather_rogue_prebis.jpg',
            tagEs: 'Ropa Pre-BiS',
            tagEn: 'Pre-BiS Gear',
            nameEs: 'Cuero T0 / Pre-BiS (Agilidad + Aguante + Golpe)',
            nameEn: 'T0 / Pre-BiS Leather (Agility + Stamina + Hit)',
            noteEs: 'Necesario para aguantar al Señor Supremo Wyrmthalak sin morir.',
            noteEn: 'Needed to survive Overlord Wyrmthalak reliably.'
          },
          {
            icon: 'assets/iconos/encantamientos/wp_dalrend_sacred.jpg',
            tagEs: 'Armas + Robo',
            tagEn: 'Weapons + Sustain',
            nameEs: "Espadas rápidas Pre-BiS (Dal'Rend / Krol) + Robo de vida",
            nameEn: "Pre-BiS Swords (Dal'Rend / Krol) + Lifestealing",
            noteEs: 'El proc de Robo de vida te mantiene arriba en combates largos en solitario.',
            noteEn: 'Lifestealing procs carry long solo boss fights.'
          },
          {
            icon: 'assets/iconos/farmeo/trinket_wyrmthalak.jpg',
            tagEs: 'Aviso Oficial',
            tagEn: 'Policy Alert',
            nameEs: 'Corazón de Wyrmthalak (¡Solo uso propio o cuidado!)',
            nameEn: 'Heart of Wyrmthalak (Self-use safe; selling risky)',
            noteEs: 'Vender drops de jefe a jugadores por oro fue advertido por Soporte como posible GDKP.',
            noteEn: 'Selling boss drops to buyers for gold carries GDKP enforcement risk.'
          }
        ],
        enchants: [
          {
            key: 'crusader',
            slotEs: 'EN TUS ARMAS',
            slotEn: 'ON YOUR WEAPONS',
            isWeapon: true,
            whyEs: 'Mucho más barato que Robo de vida en Forever y te da curación + ráfaga para bajar a Wyrmthalak antes de agotar Evasión.',
            whyEn: 'Far cheaper than Lifestealing in Forever; heals + bursts Wyrmthalak before Evasion ends.'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Clave para separar los adds con terreno al iniciar al jefe.',
            whyEn: 'Key for terrain-splitting boss adds on pull.'
          }
        ],
        buildId: 'picaro-lbrs-jefes',
        buildLabelEs: 'Combate Estocada Sostenimiento (17/34/0)',
        buildLabelEn: 'Combat Riposte Sustain (17/34/0)',
        buildNoteEs: 'Build fija de alto daño sostenido + Estocada (desarme) y Subidón de adrenalina.',
        buildNoteEn: 'Locked sustained DPS build with Riposte disarm + Adrenaline Rush.',
        talentOrder: [
          [1,0,0,3],[1,0,2,5],[1,1,1,3],[1,1,2,3],[1,2,0,2],[1,2,1,1],[1,3,2,2],[1,3,3,3],[1,4,1,1],[1,4,2,5],[1,5,2,5],[1,6,1,1],
          [0,0,1,2],[0,0,2,5],[0,1,0,3],[0,1,3,3],[0,2,2,2],[0,3,1,1],[0,3,2,1]
        ],
        keyTalents: [
          { tree: 1, row: 2, col: 1, whyEs: 'Desarma a jefes humanoides como Zigris y recorta su daño.', whyEn: 'Disarms humanoid bosses like Zigris.' },
          { tree: 1, row: 6, col: 1, whyEs: 'Ventana explosiva para bajar al jefe antes de quedarte sin CDs.', whyEn: 'Burst window before cooldowns expire.' },
          { tree: 1, row: 4, col: 1, whyEs: 'Limpia rápidamente si se junta un add.', whyEn: 'Cleaves stray adds quickly.' },
          { tree: 1, row: 1, col: 1, whyEs: 'Activa Estocada constantemente.', whyEn: 'Feeds Riposte procs constantly.' }
        ],
        consumables: [
          { id: 13452, nameEs: 'Elixir de la mangosta', nameEn: 'Elixir of the Mongoose', ic: 'assets/iconos/consumibles/forever/inv_potion_32.jpg', qty: 1, fallbackCopper: 4500, whyEs: 'Agilidad + crítico muy baratos.', whyEn: 'Cheap Agi + crit.' },
          { id: 12404, nameEs: 'Piedra de afilar densa (x2)', nameEn: 'Dense Sharpening Stone (x2)', ic: 'assets/iconos/consumibles/exact/wp_sharp_50.jpg', qty: 2, fallbackCopper: 970, whyEs: 'Se apila con tus venenos en Forever.', whyEn: 'Stacks with poisons in Forever.' },
          { id: 13446, nameEs: 'Poción de curación sublime', nameEn: 'Major Healing Potion', ic: 'assets/iconos/consumibles/exact/pot_heal.jpg', qty: 3, fallbackCopper: 2900, whyEs: 'Obligatoria para sobrevivir 1v1 en jefes.', whyEn: 'Mandatory for 1v1 boss kills.' },
          { id: 2459, nameEs: 'Poción de rapidez', nameEn: 'Swiftness Potion', ic: 'assets/iconos/consumibles/exact/pot_swift.jpg', qty: 2, fallbackCopper: 850, whyEs: 'Escapar y reiniciar si fallan los adds.', whyEn: 'Reset quickly if adds glitch.' }
        ],
        trap: {
          id: 18262,
          nameEs: 'Trampa: Piedra elemental + ignorar aviso GDKP',
          nameEn: 'Trap: Elemental Stone + GDKP carry risk',
          qty: 2,
          noteEs: 'Gastar 9o/h en piedras + arriesgar tu cuenta por vender abalorios es doble pérdida.',
          noteEn: 'Burning ~9g/hr in stones + risking account bans over carry sales is a double loss.'
        }
      }
    ]
  },

  Brujo: {
    hasHealerSpec: false,
    defaultRoute: 'brujo-maraudon',
    routes: [
      {
        id: 'brujo-maraudon',
        badgeEs: 'Reina · Muy segura',
        badgeEn: 'Top Pick · Very safe',
        titleEs: 'Maraudon (4 Jefes + Herboristería)',
        titleEn: 'Maraudon (4 Bosses + Herbs)',
        dungeonId: '23-maraudon',
        dungeonCode: '23',
        heroImg: 'assets/mazmorras/map_23_desolace.jpg',
        zoneEs: 'Desolace (portal Cascadas con Cetro)',
        zoneEn: 'Desolace (Earth Song Falls portal)',
        effort: 2,
        effortEs: 'Medio · Kiteo con Botas +8 %',
        effortEn: 'Medium · +8% Boots kite',
        effortReasonEs: 'Con DoTs + Succionar vida + Abisario solo necesitas rodear la roca de la Princesa Theradras sin dejarte atrapar.',
        effortReasonEn: 'DoTs + Siphon Life + Voidwalker just kite Princess Theradras around her boulder cleanly.',
        grossBaseCopper: 560000, // 56g/h base (4 jefes + hierbas x2)
        grossMaxCopper: 680000,
        repairPerHourCopper: 10000, // 1g/h
        runsPerHour: 5,
        incomeNoteEs: 'Princesa Theradras, Escamapodrida, Manitas Gizlock y Derrumblo + Champiñón fantasma y Carolina duplicados (hotfix 17 dic).',
        incomeNoteEn: 'Princess Theradras, Rotgrip, Gizlock & Landslide + Dec 17 doubled Ghost Mushrooms/Blindweed.',
        bonusRngEs: 'Daga de la Princesa para vender/desencantar + drops de mundo.',
        bonusRngEn: 'Princess rare drops & world BoEs.',
        whyThisRouteEs: 'El Brujo convierte Maraudon en una fábrica constante de oro con gasto mínimo gracias a Transfusión de vida y al nuevo talento Arruinar de Forever.',
        whyThisRouteEn: "Warlocks print steady zero-stress gold here using Life Tap and Forever's double-speed Ruin/Ravage dots.",
        stats: [
          { labelEs: 'Poder con hechizos', labelEn: 'Spell Power', pct: 90, noteEs: 'Meta cómoda: 250+ SP para DoTs rápidos', noteEn: 'Target: 250+ SP for fast DoTs' },
          { labelEs: 'Aguante / Vida', labelEn: 'Stamina / HP', pct: 85, noteEs: 'Meta cómoda: 3.500–4.000 HP', noteEn: 'Target: 3,500–4,000 HP' },
          { labelEs: 'Velocidad', labelEn: 'Move Speed', pct: 100, noteEs: 'Botas +8 % obligatorias (evitar lentitud)', noteEn: 'Mandatory +8% boots to outrun bosses' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/scepter_celebras.jpg',
            tagEs: 'Llave obligatoria',
            tagEn: 'Mandatory key',
            nameEs: 'Cetro de Celebras (abre portal directo)',
            nameEn: 'Scepter of Celebras (direct waterfall portal)',
            noteEs: 'Sin este cetro no llegas a los 4 jefes en menos de 12 minutos.',
            noteEn: 'Without this scepter you cannot clear 4 bosses inside 12 min.'
          },
          {
            icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Botas con Velocidad menor (+8 %)',
            nameEn: 'Boots with Minor Speed (+8%)',
            noteEs: 'Sin +8 % la Princesa Theradras y Escamapodrida te alcanzan y matan.',
            noteEn: 'Without +8%, Theradras and Rotgrip catch and hit hard.'
          },
          {
            icon: 'assets/iconos/farmeo/herb_ghost_mushroom.jpg',
            tagEs: 'Bono +100 %',
            tagEn: '+100% Bonus',
            nameEs: 'Herboristería (Champiñón fantasma / Carolina)',
            nameEn: 'Herbalism (Ghost Mushroom / Blindweed)',
            noteEs: 'Suma fácil +12–18o/h tras el hotfix del 17 dic.',
            noteEn: 'Adds an easy +12–18g/hr after the Dec 17 hotfix.'
          }
        ],
        enchants: [
          {
            key: 'spell_power',
            slotEs: 'EN TU ARMA',
            slotEn: 'ON YOUR WEAPON',
            isWeapon: true,
            whyEs: 'Multiplica tus DoTs para que Theradras y Escamapodrida caigan mucho antes (en bastón 2M Pre-BiS puedes subir a +55).',
            whyEn: 'Scales every DoT so Theradras and Rotgrip fall much faster (2H Pre-BiS staves can upgrade to +55).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Innegociable para rodear la roca de Theradras sin que te alcance nunca.',
            whyEn: 'Non-negotiable to outrun Theradras around her boulder cleanly.'
          }
        ],
        buildId: 'brujo-maraudon',
        buildLabelEs: 'Aflicción Sostenimiento + Arruinar (31/20/0)',
        buildLabelEn: 'Affliction Sustain + Ruin (31/20/0)',
        buildNoteEs: 'Build fija de 51 pts: DoTs dobles con Arruinar + Succionar vida + Abisario reforzado.',
        buildNoteEn: 'Locked 51-pt build: fast DoTs with Affliction capstone + Siphon Life + sturdy Voidwalker.',
        talentOrder: [
          [0,0,0,2],[0,0,1,5],[0,0,2,5],[0,1,0,2],[0,1,2,3],[0,2,0,2],[0,2,1,3],[0,3,1,2],[0,4,1,1],[0,5,2,5],[0,6,1,1],
          [1,0,2,5],[1,0,3,5],[1,1,1,3],[1,1,2,3],[1,2,1,1],[1,2,2,2],[1,1,0,1]
        ],
        keyTalents: [
          { tree: 0, row: 4, col: 1, whyEs: 'Te cura mientras corres kiteando a Theradras.', whyEn: 'Heals passively while kiting Theradras.' },
          { tree: 0, row: 6, col: 1, whyEs: 'Acelera tus DoTs al doble durante 6 s (Forever).', whyEn: 'Doubles DoT tick rate for 6s (Forever).' },
          { tree: 0, row: 1, col: 0, whyEs: 'Más distancia segura contra lanzamientos de roca.', whyEn: 'Extra safe range against boulder throws.' },
          { tree: 1, row: 1, col: 1, whyEs: 'Abisario mucho más duro como escudo de emergencia.', whyEn: 'Much tougher Voidwalker safety tank.' }
        ],
        consumables: [
          { id: 9264, nameEs: 'Elixir de poder de las Sombras', nameEn: 'Elixir of Shadow Power', ic: 'assets/iconos/consumibles/exact/elx_shadow_40.jpg', qty: 1, fallbackCopper: 5700, whyEs: 'Dispara todos tus DoTs por 57p/h.', whyEn: 'Boosts all DoTs for ~57s/hr.' },
          { id: 20746, nameEs: 'Aceite de zahorí inferior', nameEn: 'Lesser Wizard Oil', ic: 'assets/iconos/consumibles/exact/wp_wiz_20.jpg', qty: 1, fallbackCopper: 1300, whyEs: 'Daño extra económico en bastón.', whyEn: 'Budget weapon spell power.' },
          { id: 13935, nameEs: 'Salmón al horno', nameEn: 'Baked Salmon', ic: 'assets/iconos/consumibles/forever/inv_misc_fish_20.jpg', qty: 2, fallbackCopper: 1200, whyEs: 'Vida + espíritu baratos.', whyEn: 'Cheap HP + Spirit regen.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: comprar Pociones de maná sublimes',
          nameEn: 'Trap: buying Major Mana Potions',
          qty: 5,
          noteEs: 'Tienes Transfusión de vida + Succionar vida. Pagar pociones de maná en Brujo es tirar oro.',
          noteEn: 'You have Life Tap + Siphon Life — buying mana pots is pure waste.'
        }
      }
    ]
  },

  Sacerdote: {
    hasHealerSpec: true,
    defaultRoute: 'sacerdote-maraudon',
    routes: [
      {
        id: 'sacerdote-maraudon',
        badgeEs: 'Dual Spec 50o · Segura',
        badgeEn: '50g Dual Spec · Safe',
        titleEs: 'Maraudon (4 Jefes en Sombras)',
        titleEn: 'Maraudon (4 Bosses Shadow)',
        dungeonId: '23-maraudon',
        dungeonCode: '23',
        heroImg: 'assets/mazmorras/map_23_desolace.jpg',
        zoneEs: 'Desolace (portal Cascadas con Cetro)',
        zoneEn: 'Desolace (Earth Song Falls portal)',
        effort: 2,
        effortEs: 'Medio · Kiteo con Botas +8 %',
        effortEn: 'Medium · +8% Boots kite',
        effortReasonEs: 'Con Forma de las Sombras + Unirse a vampírica rodeas las rocas como el Brujo. Si eres Sagrado/Disc, paga la Doble Especialización (50o) una vez.',
        effortReasonEn: 'Shadowform + Vampiric Embrace kites rocks like Warlock. Healers: buy 50g Dual Spec once to farm safely.',
        grossBaseCopper: 520000,
        grossMaxCopper: 630000,
        repairPerHourCopper: 10000,
        runsPerHour: 5,
        incomeNoteEs: '4 jefes azules al vendedor + Herboristería (Champiñón fantasma x2) o Encantamiento.',
        incomeNoteEn: '4 blue bosses vendored + Herbalism (2x Ghost Mushroom) or Enchanting.',
        bonusRngEs: 'Drops azules/épicos de Maraudon y recetas raras.',
        bonusRngEn: 'Rare Maraudon drops & recipes.',
        whyThisRouteEs: 'Demuestra por qué los Healers en Forever no están condenados a farmear lento: una sola hora aquí ya paga la Doble Especialización de 50o.',
        whyThisRouteEn: 'Proves Healers are never stuck farming slowly: one single hour pays off Forever\'s 50g Dual Spec.',
        stats: [
          { labelEs: 'Poder con hechizos', labelEn: 'Spell Power', pct: 90, noteEs: 'Meta: 250+ SP para sostener el ritmo', noteEn: 'Target: 250+ SP pace' },
          { labelEs: 'Intelecto / Espíritu', labelEn: 'Intellect / Spirit', pct: 85, noteEs: 'Transfusión de espíritu + Meditación', noteEn: 'Spirit Tap + Meditation synergy' },
          { labelEs: 'Velocidad', labelEn: 'Move Speed', pct: 100, noteEs: 'Botas +8 % obligatorias', noteEn: 'Mandatory +8% boots' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/scepter_celebras.jpg',
            tagEs: 'Llave obligatoria',
            tagEn: 'Mandatory key',
            nameEs: 'Cetro de Celebras (atajo a las Cascadas)',
            nameEn: 'Scepter of Celebras (falls shortcut)',
            noteEs: 'Imprescindible para hacer los 5 resets/h cómodamente.',
            noteEn: 'Essential to hit 5 resets/hr smoothly.'
          },
          {
            icon: 'assets/iconos/farmeo/chest_shadow_caster.jpg',
            tagEs: 'Ropa accesible',
            tagEn: 'Accessible gear',
            nameEs: 'Tela de Sombras / Intelecto + Aguante (Pre-BiS)',
            nameEn: 'Shadow / Int + Stam cloth (Pre-BiS)',
            noteEs: 'Usa 3.500+ HP y varita decente para rematar sin gastar maná.',
            noteEn: '3,500+ HP and a decent wand to finish bosses cheaply.'
          },
          {
            icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Botas con Velocidad menor (+8 %)',
            nameEn: 'Boots with Minor Speed (+8%)',
            noteEs: 'Evita golpes de Theradras y mordeduras de Escamapodrida.',
            noteEn: 'Keeps Theradras and Rotgrip off you.'
          }
        ],
        enchants: [
          {
            key: 'insight',
            slotEs: 'EN TU ARMA',
            slotEn: 'ON YOUR WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever muy barato: combinado con Meditación y Transfusión de espíritu evita gastar pociones de maná (alternativa daño: +30 Poder con hechizos).',
            whyEn: 'Cheap Forever-exclusive proc: pairs with Meditation + Spirit Tap to skip mana pots (DPS alternative: +30 Spell Power).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Obligatorio para kitear limpio a Theradras y Escamapodrida.',
            whyEn: 'Mandatory for smooth Theradras and Rotgrip kiting.'
          }
        ],
        buildId: 'sacerdote-maraudon',
        buildLabelEs: 'Sombras + Meditación (18/0/33)',
        buildLabelEn: 'Shadow + Meditation (18/0/33)',
        buildNoteEs: 'Build fija de 51 pts: Forma de las Sombras + Unirse a vampírica + Meditación en Disciplina.',
        buildNoteEn: 'Locked 51-pt build: Shadowform + Vampiric Embrace + Discipline Meditation.',
        talentOrder: [
          [2,0,0,5],[2,0,2,5],[2,1,0,3],[2,1,2,2],[2,1,3,2],[2,2,2,1],[2,2,3,2],[2,3,1,1],[2,3,2,3],[2,4,0,1],[2,4,2,2],[2,5,2,5],[2,6,1,1],
          [0,0,1,2],[0,0,2,5],[0,1,2,5],[0,2,0,3],[0,2,3,3]
        ],
        keyTalents: [
          { tree: 2, row: 6, col: 1, whyEs: '+15 % daño de sombras y menos daño físico recibido.', whyEn: '+15% shadow damage & reduced physical damage.' },
          { tree: 2, row: 3, col: 1, whyEs: 'Convierte tus DoTs en curación pasiva constante.', whyEn: 'Turns DoTs into steady self-healing.' },
          { tree: 2, row: 0, col: 2, whyEs: 'Recupera maná gigante al rematar cualquier enemigo.', whyEn: 'Huge mana regen after each kill.' },
          { tree: 0, row: 2, col: 3, whyEs: 'Regeneración en combate para no beber pociones caras.', whyEn: 'In-combat regen saving pricey pots.' }
        ],
        consumables: [
          { id: 9264, nameEs: 'Elixir de poder de las Sombras', nameEn: 'Elixir of Shadow Power', ic: 'assets/iconos/consumibles/exact/elx_shadow_40.jpg', qty: 1, fallbackCopper: 5700, whyEs: 'Barato en Forever y multiplica cada jefe.', whyEn: 'Cheap in Forever; speeds up all 4 bosses.' },
          { id: 13931, nameEs: 'Sopa de pargo nocturno', nameEn: 'Nightfin Soup', ic: 'assets/iconos/consumibles/forever/inv_drink_17.jpg', qty: 4, fallbackCopper: 200, whyEs: 'MP5 casi gratis.', whyEn: 'Nearly free MP5 food.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'Sostiene maná sin pociones.', whyEn: 'Sustains mana without expensive pots.' },
          { id: 13444, nameEs: 'Poción de maná sublime (emergencia)', nameEn: 'Major Mana Potion (emergency)', ic: 'assets/iconos/consumibles/exact/pot_mana.jpg', qty: 1, fallbackCopper: 10600, whyEs: 'Máx. 1/h de respaldo.', whyEn: 'Max 1/hr backup.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: beber 8 Pociones de maná sublimes/h',
          nameEn: 'Trap: drinking 8 Major Mana Potions/hr',
          qty: 8,
          noteEs: 'A ~1o 05p cada una, te comes casi 9o/h de tu ganancia neta sin poder hacer más de 5 vueltas.',
          noteEn: 'At ~1g 05s each, you eat nearly 9g/hr of profit against the 5/hr lockout.'
        }
      }
    ]
  },

  Paladín: {
    hasHealerSpec: true,
    defaultRoute: 'paladin-zf-jefes',
    routes: [
      {
        id: 'paladin-zf-jefes',
        badgeEs: 'Dual Spec 50o · Tanque AoE',
        badgeEn: '50g Dual Spec · AoE Tank',
        titleEs: "Zul'Farrak (Solo Jefes Protección)",
        titleEn: "Zul'Farrak (Solo Prot Bosses)",
        dungeonId: '20-zulfarrak',
        dungeonCode: '20',
        heroImg: 'assets/mazmorras/map_20_tanaris.jpg',
        zoneEs: 'Tanaris (Marra para Gahz\'rilla)',
        zoneEn: "Tanaris (Mallet for Gahz'rilla)",
        effort: 2,
        effortEs: 'Medio · Aguanta packs fácil',
        effortEn: 'Medium · Forgiving tanking',
        effortReasonEs: 'Con Consagración + Escudo Sagrado + Escudo divino eres casi inmortal. Cuidado con los tótems de Antu\'sul si vas recién subido al 60.',
        effortReasonEn: "Consecration + Holy Shield + Bubble makes you super safe. Watch Antu'sul's adds if fresh 60.",
        grossBaseCopper: 600000,
        grossMaxCopper: 720000,
        repairPerHourCopper: 20000,
        runsPerHour: 5,
        incomeNoteEs: 'Jefes azules al vendedor (5 vueltas/h) + saltos de muro para ahorrar basura innecesaria.',
        incomeNoteEn: 'Blue boss vendor drops (5 runs/hr) + wall skips to avoid useless trash.',
        bonusRngEs: 'BoEs azules/épicos de mundo y Encantamiento si desencantas.',
        bonusRngEn: 'World BoEs & bonus Enchanting shards.',
        whyThisRouteEs: 'Protección es la rama más cómoda del Paladín para farmear ZF (si eres Sagrado, la Dual Spec de 50o se paga en menos de 1 hora).',
        whyThisRouteEn: "Protection is Paladin's smoothest ZF farming spec (Holy players recover the 50g Dual Spec in under 1 hour).",
        stats: [
          { labelEs: 'Aguante / Armadura', labelEn: 'Stamina / Armor', pct: 92, noteEs: 'Soporta pulls grandes con escudo', noteEn: 'Soaks multi-mob packs safely' },
          { labelEs: 'Daño Sagrado / SP', labelEn: 'Holy / Spell Power', pct: 88, noteEs: 'Multiplica Consagración y Sello de rectitud', noteEn: 'Scales Consecration & Seal of Righteousness' },
          { labelEs: 'Intelecto / MP5', labelEn: 'Intellect / MP5', pct: 75, noteEs: 'Evita pausas entre jefes', noteEn: 'Cuts downtime between bosses' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/plate_pala_zf.jpg',
            tagEs: 'Ropa ideal',
            tagEn: 'Ideal gear',
            nameEs: 'Placas de Aguante + Intelecto / Poder con hechizos',
            nameEn: 'Stamina + Intellect / Spell Power Plate',
            noteEs: 'En Forever Consagración escala muy bien con Poder Sagrado; no vayas con cero maná.',
            noteEn: 'Consecration scales strongly with Holy/Spell Power in Forever.'
          },
          {
            icon: 'assets/iconos/farmeo/shield_block.jpg',
            tagEs: 'Escudo clave',
            tagEn: 'Core shield',
            nameEs: 'Escudo de placas + Punta de escudo de torio',
            nameEn: 'Plate Shield + Thorium Shield Spike',
            noteEs: 'Suma daño gratis cada vez que bloqueas con Escudo Sagrado.',
            noteEn: 'Free return damage on every Holy Shield block.'
          },
          {
            icon: 'assets/iconos/farmeo/mallet_zf.jpg',
            tagEs: 'Llave extra',
            tagEn: 'Extra boss',
            nameEs: "Marra de Zul'Farrak (para Gahz'rilla)",
            nameEn: "Mallet of Zul'Farrak (summons Gahz'rilla)",
            noteEs: 'Un azul garantizado extra en cada reset.',
            noteEn: 'One extra guaranteed blue per reset.'
          }
        ],
        enchants: [
          {
            key: 'spell_power',
            slotEs: 'EN TU ARMA 1M',
            slotEn: 'ON YOUR 1H WEAPON',
            isWeapon: true,
            whyEs: 'Escala directo con Consagración y tu daño Sagrado para derretir grupos (alternativa barata defensiva: Recuperación 5 % HP).',
            whyEn: 'Scales Consecration and Holy damage directly (budget defensive option: Recovery 5% HP).'
          },
          {
            key: 'shield_spike_thorium',
            slotEs: 'EN TU ESCUDO',
            slotEn: 'ON YOUR SHIELD',
            isWeapon: false,
            whyEs: 'Daño gratis en cada bloqueo de Escudo Sagrado (+ Botas +8 % muy recomendado).',
            whyEn: 'Free return damage on every Holy Shield block (+8% Boots strongly recommended).'
          }
        ],
        buildId: 'paladin-zf-jefes',
        buildLabelEs: 'Protección AoE Sostenimiento (10/41/0)',
        buildLabelEn: 'Protection AoE Sustain (10/41/0)',
        buildNoteEs: 'Build fija de 51 pts con Escudo Sagrado, Anticipación y Juramento de escudo.',
        buildNoteEn: 'Locked 51-pt build with Holy Shield, Anticipation & Shield Oath.',
        talentOrder: [
          [1,0,1,5],[1,0,2,5],[1,1,0,3],[1,1,1,2],[1,2,0,1],[1,2,2,2],[1,2,3,5],[1,3,1,3],[1,3,2,5],[1,4,1,1],[1,4,2,5],[1,5,2,3],[1,6,1,1],
          [0,0,1,5],[0,0,2,5]
        ],
        keyTalents: [
          { tree: 1, row: 4, col: 1, whyEs: 'Dispara bloqueos + reflejo de daño en cada pull.', whyEn: 'Triggers massive blocks & reflected damage.' },
          { tree: 1, row: 6, col: 1, whyEs: 'Pico defensivo y de daño exclusivo de Forever.', whyEn: 'Forever-exclusive shield capstone.' },
          { tree: 1, row: 0, col: 1, whyEs: 'Más maná para Consagración y curas propias.', whyEn: 'Bigger mana pool for Consecration & heals.' },
          { tree: 0, row: 0, col: 1, whyEs: 'Evita interrupciones al curarte en combate.', whyEn: 'Prevents spell pushback when self-healing.' }
        ],
        consumables: [
          { id: 21546, nameEs: 'Elixir de poder Sagrado', nameEn: 'Elixir of Holy Power', ic: 'assets/iconos/consumibles/exact/elx_holy_20.jpg', qty: 1, fallbackCopper: 5500, whyEs: 'Exclusivo y potentísimo para Consagración.', whyEn: 'Massive value boosting Consecration.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'Casi gratis para no beber entre jefes.', whyEn: 'Near-free mana oil for nonstop runs.' },
          { id: 13445, nameEs: 'Elixir de defensa superior', nameEn: 'Elixir of Greater Defense', ic: 'assets/iconos/consumibles/exact/elx_arm_43.jpg', qty: 1, fallbackCopper: 1600, whyEs: 'Mitiga barato durante 1 h.', whyEn: 'Cheap 1h armor buffer.' },
          { id: 21217, nameEs: 'Delicia de sabiolas', nameEn: 'Sagefish Delight', ic: 'assets/iconos/consumibles/forever/inv_misc_fish_21.jpg', qty: 2, fallbackCopper: 500, whyEs: 'MP5 económico.', whyEn: 'Budget MP5 food.' }
        ],
        trap: {
          id: 18262,
          nameEs: 'Trampa: Piedra elemental en arma de tanque',
          nameEn: 'Trap: Elemental Stone on Prot weapon',
          qty: 1,
          noteEs: 'Tu daño principal es Consagración + bloqueo, no el crítico físico; ahorra 4o 60p.',
          noteEn: 'Consecration & blocks deal your damage, not melee crit — save 4g 60s.'
        }
      }
    ]
  },

  Chamán: {
    hasHealerSpec: true,
    defaultRoute: 'chaman-zf-jefes',
    routes: [
      {
        id: 'chaman-zf-jefes',
        badgeEs: 'Dual Spec 50o · Elemental',
        badgeEn: '50g Dual Spec · Elemental',
        titleEs: "Zul'Farrak (Solo Jefes Elemental)",
        titleEn: "Zul'Farrak (Solo Ele Bosses)",
        dungeonId: '20-zulfarrak',
        dungeonCode: '20',
        heroImg: 'assets/mazmorras/map_20_tanaris.jpg',
        zoneEs: 'Tanaris (con Marra para Gahz\'rilla)',
        zoneEn: "Tanaris (Mallet for Gahz'rilla)",
        effort: 2,
        effortEs: 'Medio · Kiteo con tótems',
        effortEn: 'Medium · Totem kiting',
        effortReasonEs: 'Con Choque de Escarcha + Tótem Nexo Terrestre controlas distancia sin complicaciones. Restauración usa la Dual Spec de 50o.',
        effortReasonEn: 'Frost Shock + Earthbind Totem keeps safe distance easily. Resto players grab 50g Dual Spec.',
        grossBaseCopper: 540000,
        grossMaxCopper: 660000,
        repairPerHourCopper: 15000,
        runsPerHour: 5,
        incomeNoteEs: 'Botín azul garantizado de jefes + aprovechamiento del hotfix del 7 dic (Llamada del trueno -50 % costo de maná).',
        incomeNoteEn: 'Guaranteed blue boss drops boosted by Dec 7 hotfix (Call of Thunder -50% mana cost).',
        bonusRngEs: 'BoEs azules/épicos de mundo (no sumados).',
        bonusRngEn: 'World BoEs (excluded).',
        whyThisRouteEs: 'En Forever Llamada del trueno reduce al 50 % el costo de Descarga de relámpagos y Cadena de relámpagos, bajando mucho tu gasto de agua/pociones.',
        whyThisRouteEn: "In Forever Call of Thunder halves Lightning Bolt/Chain Lightning mana cost, slashing drink/potion spend.",
        stats: [
          { labelEs: 'Poder con hechizos', labelEn: 'Spell Power', pct: 90, noteEs: 'Derrite jefes antes de quedarse seco', noteEn: 'Melts bosses before OOM' },
          { labelEs: 'Intelecto / MP5', labelEn: 'Intellect / MP5', pct: 85, noteEs: 'Suma Escudo de agua de Restauración', noteEn: 'Pairs with Resto Water Shield' },
          { labelEs: 'Aguante / Escudo', labelEn: 'Stamina / Shield', pct: 70, noteEs: 'Aguanta golpes al posicionar', noteEn: 'Absorbs hits while positioning' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/mail_hunter_shaman.jpg',
            tagEs: 'Ropa accesible',
            tagEn: 'Accessible gear',
            nameEs: 'Malla de Intelecto + Poder con hechizos + Escudo',
            nameEn: 'Intellect + Spell Power Mail + Shield',
            noteEs: 'Usar escudo (en vez de bastón) reduce muchísimo las muertes y reparaciones en solitario.',
            noteEn: 'Using a shield over a staff cuts solo deaths & repairs massively.'
          },
          {
            icon: 'assets/iconos/encantamientos/enc_boots_speed.jpg',
            tagEs: 'Obligatorio',
            tagEn: 'Mandatory',
            nameEs: 'Botas con Velocidad menor (+8 %)',
            nameEn: 'Boots with Minor Speed (+8%)',
            noteEs: 'Fundamental para kitear con Tótem Nexo Terrestre.',
            noteEn: 'Key for clean Earthbind kiting.'
          },
          {
            icon: 'assets/iconos/farmeo/mallet_zf.jpg',
            tagEs: 'Llave extra',
            tagEn: 'Extra boss',
            nameEs: "Marra de Zul'Farrak (para Gahz'rilla)",
            nameEn: "Mallet of Zul'Farrak (summons Gahz'rilla)",
            noteEs: 'Suma un jefe extra rentable cada vuelta.',
            noteEn: 'Adds an extra profitable boss every lap.'
          }
        ],
        enchants: [
          {
            key: 'revelation',
            slotEs: 'EN TU ARMA 1M',
            slotEn: 'ON YOUR 1H WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever muy barato: dispara críticos de Cadena de relámpagos con Llamada del trueno (-50 % maná).',
            whyEn: 'Cheap Forever-exclusive proc: feeds Chain Lightning crits alongside Call of Thunder (-50% mana).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Indispensable para kitear jefes alrededor de Tótem Nexo Terrestre.',
            whyEn: 'Essential for kiting bosses around Earthbind Totem.'
          }
        ],
        buildId: 'chaman-zf-jefes',
        buildLabelEs: 'Elemental Ahorro + Escudo de Agua (39/0/12)',
        buildLabelEn: 'Elemental Sustain + Water Shield (39/0/12)',
        buildNoteEs: 'Build fija de 51 pts con Llamada del trueno (-50 % maná) + Escudo de agua.',
        buildNoteEn: 'Locked 51-pt build with Call of Thunder (-50% mana) + Water Shield.',
        talentOrder: [
          [0,0,1,5],[0,0,2,5],[0,1,1,5],[0,1,3,3],[0,2,0,1],[0,2,1,3],[0,3,0,2],[0,3,1,3],[0,4,0,2],[0,4,1,1],[0,4,2,3],[0,5,2,5],[0,6,1,1],
          [2,0,1,5],[2,0,2,5],[2,1,2,1],[2,2,2,1]
        ],
        keyTalents: [
          { tree: 0, row: 4, col: 1, whyEs: 'Reduce 50 % el costo de tus relámpagos (hotfix 7 dic).', whyEn: 'Halves lightning mana cost (Dec 7 hotfix).' },
          { tree: 0, row: 6, col: 1, whyEs: 'Acelera todo tu daño eléctrico.', whyEn: 'Major Lightning cast speed capstone.' },
          { tree: 2, row: 2, col: 2, whyEs: 'Regeneración pasiva brutal de maná en combate.', whyEn: 'Huge passive mana regen in combat.' },
          { tree: 0, row: 4, col: 2, whyEs: 'Descargas dobles gratis que derriten jefes.', whyEn: 'Free double lightning procs.' }
        ],
        consumables: [
          { id: 13931, nameEs: 'Sopa de pargo nocturno', nameEn: 'Nightfin Soup', ic: 'assets/iconos/consumibles/forever/inv_drink_17.jpg', qty: 4, fallbackCopper: 200, whyEs: 'MP5 baratísimo.', whyEn: 'Ultra-cheap MP5 food.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'Te mantiene tirando hechizos.', whyEn: 'Keeps spells flowing.' },
          { id: 250340, nameEs: 'Elixir de sangre de mago inferior', nameEn: 'Lesser Mageblood Elixir', ic: 'assets/iconos/consumibles/forever/trade_alchemy_dpotion_a12.jpg', qty: 1, fallbackCopper: 700, whyEs: 'Más barato que una sola poción de maná.', whyEn: 'Cheaper than a single mana pot.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: depender de Pociones de maná sublimes',
          nameEn: 'Trap: relying on Major Mana Potions',
          qty: 6,
          noteEs: 'Con Escudo de agua + Llamada del trueno (-50 %) NO necesitas quemar 6o/h en pociones.',
          noteEn: 'With Water Shield + Call of Thunder (-50%), burning 6g/hr in pots is wasted gold.'
        }
      }
    ]
  },

  Druida: {
    hasHealerSpec: true,
    defaultRoute: 'druida-zf-equilibrio',
    routes: [
      {
        id: 'druida-zf-equilibrio',
        badgeEs: 'Dual Spec 50o · Recomendada',
        badgeEn: '50g Dual Spec · Recommended',
        titleEs: "Zul'Farrak (Solo Jefes Equilibrio)",
        titleEn: "Zul'Farrak (Solo Balance Bosses)",
        dungeonId: '20-zulfarrak',
        dungeonCode: '20',
        heroImg: 'assets/mazmorras/map_20_tanaris.jpg',
        zoneEs: 'Tanaris (skip limpio sin montura)',
        zoneEn: 'Tanaris (clean wall skips)',
        effort: 1,
        effortEs: 'Fácil · Casi cero gasto',
        effortEn: 'Easy · Near-zero spend',
        effortReasonEs: 'Con Forma de lechúcico (armadura extra), Raíces, Estimular y saltos fáciles de muro, el Druida Equilibrio limpia ZF sin sudar.',
        effortReasonEn: 'Moonkin armor, Roots, Innervate, and easy wall jumps let Balance clear ZF effortlessly.',
        grossBaseCopper: 630000, // 63g/h base real
        grossMaxCopper: 760000,
        repairPerHourCopper: 9000, // 90s/h
        runsPerHour: 5,
        incomeNoteEs: 'Botín azul garantizado de 6–7 jefes al vendedor (saltando zombis nerfeados) con gasto mínimo de consumibles.',
        incomeNoteEn: '6–7 guaranteed blue bosses vendored (skipping nerfed zombies) at rock-bottom consumable cost.',
        bonusRngEs: 'BoEs azules/épicos + Encantamiento opcional.',
        bonusRngEn: 'World BoEs & optional Enchanting shards.',
        whyThisRouteEs: 'Una de las clases con MEJOR relación Esfuerzo vs. Oro Neto del juego: pocos consumibles, cero riesgo y enorme comodidad.',
        whyThisRouteEn: 'One of the highest Effort-to-Net-Gold ratios in Forever: tiny spend, zero stress, huge consistency.',
        stats: [
          { labelEs: 'Poder con hechizos', labelEn: 'Spell Power', pct: 90, noteEs: 'Aumenta Fuego estelar y Cólera', noteEn: 'Boosts Starfire & Wrath' },
          { labelEs: 'Intelecto / Espíritu', labelEn: 'Intellect / Spirit', pct: 85, noteEs: 'Potencia Estimular y Estado onírico', noteEn: 'Fuels Innervate & Dreamstate' },
          { labelEs: 'Armadura / Aguante', labelEn: 'Armor / Stamina', pct: 70, noteEs: 'Forma de lechúcico protege muy bien', noteEn: 'Moonkin Form gives strong armor' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/leather_rogue_prebis.jpg',
            tagEs: 'Ropa accesible',
            tagEn: 'Accessible gear',
            nameEs: 'Cuero/Tela de Intelecto + Poder con hechizos (Pre-BiS)',
            nameEn: 'Intellect + Spell Power Leather/Cloth (Pre-BiS)',
            noteEs: 'Con equipo normal de nivel 60 haces el recorrido completo.',
            noteEn: 'Standard lvl 60 dungeon gear handles the full loop.'
          },
          {
            icon: 'assets/iconos/farmeo/mallet_zf.jpg',
            tagEs: 'Llave extra',
            tagEn: 'Extra boss',
            nameEs: "Marra de Zul'Farrak (para Gahz'rilla)",
            nameEn: "Mallet of Zul'Farrak (summons Gahz'rilla)",
            noteEs: 'Sube el promedio por vuelta con un azul garantizado más.',
            noteEn: 'Boosts every lap with another guaranteed blue.'
          }
        ],
        enchants: [
          {
            key: 'revelation',
            slotEs: 'EN TU BASTÓN / ARMA',
            slotEn: 'ON YOUR STAFF / WEAPON',
            isWeapon: true,
            whyEs: 'Exclusivo de Forever económico que potencia Eclipse y Fuego estelar (alternativa tope en bastón Pre-BiS: 2M +55 Poder con hechizos).',
            whyEn: 'Affordable Forever-exclusive proc empowering Eclipse & Starfire (top 2H upgrade: +55 Spell Power).'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Facilita todos los saltos de muro y el posicionamiento a rango.',
            whyEn: 'Makes wall skips and ranged spacing effortless.'
          }
        ],
        buildId: 'druida-zf-equilibrio',
        buildLabelEs: 'Equilibrio Lechúcico + Eclipse (38/0/13)',
        buildLabelEn: 'Balance Moonkin + Eclipse (38/0/13)',
        buildNoteEs: 'Build fija de 51 pts con Forma de lechúcico, Eclipse y Refracción (regen en combate).',
        buildNoteEn: 'Locked 51-pt build with Moonkin Form, Eclipse & Reflection (combat regen).',
        talentOrder: [
          [0,0,1,5],[0,0,2,5],[0,1,0,3],[0,1,1,2],[0,1,2,2],[0,1,3,2],[0,2,0,3],[0,2,2,1],[0,3,0,1],[0,3,1,5],[0,4,1,1],[0,4,2,3],[0,5,1,4],[0,6,1,1],
          [2,0,1,5],[2,0,2,5],[2,1,1,3]
        ],
        keyTalents: [
          { tree: 0, row: 6, col: 1, whyEs: 'Armadura de placas + crítico para aguantar jefes físicos.', whyEn: 'Plate-like armor + crit vs physical bosses.' },
          { tree: 0, row: 5, col: 1, whyEs: 'Regeneración pasiva brutal de maná.', whyEn: 'Massive passive mana regen.' },
          { tree: 0, row: 4, col: 2, whyEs: 'Rework de Forever que dispara tu DPS gratis.', whyEn: 'Forever rework powering big free DPS.' },
          { tree: 2, row: 1, col: 1, whyEs: 'Mantiene el maná subiendo durante el combate.', whyEn: 'Keeps mana regenerating mid-fight.' }
        ],
        consumables: [
          { id: 13931, nameEs: 'Sopa de pargo nocturno', nameEn: 'Nightfin Soup', ic: 'assets/iconos/consumibles/forever/inv_drink_17.jpg', qty: 3, fallbackCopper: 200, whyEs: 'Casi gratis; junto a Estimular no paras.', whyEn: 'Virtually free alongside Innervate.' },
          { id: 20745, nameEs: 'Aceite de maná menor', nameEn: 'Minor Mana Oil', ic: 'assets/iconos/consumibles/forever/inv_potion_98.jpg', qty: 1, fallbackCopper: 520, whyEs: 'Ahorra tiempo entre jefes.', whyEn: 'Cuts pauses between bosses.' }
        ],
        trap: {
          id: 13454,
          nameEs: 'Trampa: Elixir superior arcano / Frascos',
          nameEn: 'Trap: Greater Arcane Elixir / Flasks',
          qty: 2,
          noteEs: 'Tienes el candado de 5/h muy cerca; no gastes consumibles de banda aquí.',
          noteEn: 'You sit right on the 5/hr cap — skip raid consumables.'
        }
      },
      {
        id: 'druida-maraudon-feral',
        badgeEs: 'Feral Sigilo · 0 Agua',
        badgeEn: 'Feral Stealth · 0 Water',
        titleEs: 'Maraudon Sigilo + Herboristería (Feral)',
        titleEn: 'Maraudon Stealth + Herbs (Feral)',
        dungeonId: '23-maraudon',
        dungeonCode: '23',
        heroImg: 'assets/mazmorras/map_23_desolace.jpg',
        zoneEs: 'Desolace (con Cetro de Celebras)',
        zoneEn: 'Desolace (Scepter of Celebras)',
        effort: 2,
        effortEs: 'Medio · Tanque Oso + Sigilo',
        effortEn: 'Medium · Bear Tank + Prowl',
        effortReasonEs: 'Los clips se olvidaron del Druida Feral: entras en Acechar, recoges Champiñón fantasma (x2) y bajas jefes en Forma de Oso con cero gasto de agua.',
        effortReasonEn: 'Surface clips forgot Feral Druids: Prowl past trash, grab 2x Ghost Mushrooms & Bear-tank bosses with zero water spend.',
        grossBaseCopper: 530000,
        grossMaxCopper: 660000,
        repairPerHourCopper: 10000,
        runsPerHour: 5,
        incomeNoteEs: 'Jefes interiores + Champiñón fantasma y Carolina x2 (hotfix 17 dic). También viable en BRD (Loregrain/Plugger/Bóveda).',
        incomeNoteEn: 'Inner bosses + Dec 17 2x Ghost Mushrooms/Blindweed. Also viable in BRD stealth.',
        bonusRngEs: 'Drops azules de jefe + recetas si rotas a BRD.',
        bonusRngEn: 'Boss blues & BRD schematics if rotating.',
        whyThisRouteEs: 'Si juegas Feral (Gato/Oso), NO necesitas cambiar a Equilibrio ni pagar Doble Especialización para farmear muy bien.',
        whyThisRouteEn: 'Feral players do NOT need to respec Balance or pay for Dual Spec to print steady gold.',
        stats: [
          { labelEs: 'Aguante / Armadura', labelEn: 'Stamina / Armor', pct: 92, noteEs: 'Imprescindible en Forma de Oso', noteEn: 'Key in Bear Form' },
          { labelEs: 'Agilidad / Esquiva', labelEn: 'Agility / Dodge', pct: 85, noteEs: 'Activa Reacción natural y ahorra daño', noteEn: 'Triggers Natural Reaction & avoids hits' },
          { labelEs: 'Sigilo / Velocidad', labelEn: 'Stealth / Speed', pct: 90, noteEs: 'Instinto feral + Acechar', noteEn: 'Feral Instinct + Prowl speed' }
        ],
        gearReq: [
          {
            icon: 'assets/iconos/farmeo/scepter_celebras.jpg',
            tagEs: 'Llave obligatoria',
            tagEn: 'Mandatory key',
            nameEs: 'Cetro de Celebras (acceso interior)',
            nameEn: 'Scepter of Celebras (inner shortcut)',
            noteEs: 'Salta toda la zona exterior de Maraudon.',
            noteEn: 'Skips the entire outer dungeon.'
          },
          {
            icon: 'assets/iconos/farmeo/herb_ghost_mushroom.jpg',
            tagEs: 'Bono +100 %',
            tagEn: '+100% Bonus',
            nameEs: 'Herboristería (aprovechar nodos en sigilo)',
            nameEn: 'Herbalism (stealthed node runs)',
            noteEs: 'Hotfix 17 dic duplica las hierbas por cada nodo.',
            noteEn: 'Dec 17 hotfix doubles every herb node.'
          },
          {
            icon: 'assets/iconos/encantamientos/wp_warden_staff.jpg',
            tagEs: 'Arma ideal',
            tagEn: 'Great weapon',
            nameEs: 'Bastón/Maza pesada de Aguante + Agilidad (Piedrafuerte densa)',
            nameEn: 'Heavy Stam/Agi Staff or Mace (+ Dense Weightstone)',
            noteEs: 'En Forever el DPS/stats/procs de arma SÍ funcionan transformado.',
            noteEn: 'In Forever weapon DPS/stats/procs DO work while shifted.'
          }
        ],
        enchants: [
          {
            key: 'crusader',
            slotEs: 'EN TU BASTÓN / MAZA',
            slotEn: 'ON YOUR STAFF / MACE',
            isWeapon: true,
            whyEs: 'En WoW Forever SÍ se activa transformado en Oso y Gato, dándote curación y fuerza gratis por menos de 10o.',
            whyEn: 'In WoW Forever it DOES proc in Bear and Cat form, giving free heals and Strength cheaply.'
          },
          {
            key: 'boots_minor_speed',
            slotEs: 'EN TUS BOTAS',
            slotEn: 'ON YOUR BOOTS',
            isWeapon: false,
            whyEs: 'Acelera el recorrido en sigilo entre túneles de hierbas y jefes.',
            whyEn: 'Speeds up stealth laps between herb tunnels and bosses.'
          }
        ],
        buildId: 'druida-maraudon-feral',
        buildLabelEs: 'Feral Oso/Sigilo Supervivencia (0/40/11)',
        buildLabelEn: 'Feral Bear/Stealth Sustain (0/40/11)',
        buildNoteEs: 'Build fija de 51 pts: Instinto feral, Pellejo grueso, Impacto brutal y Reacción natural.',
        buildNoteEn: 'Locked 51-pt build: Feral Instinct, Thick Hide, Brutal Impact & Natural Reaction.',
        talentOrder: [
          [1,0,1,5],[1,0,2,5],[1,1,1,3],[1,1,2,2],[1,1,3,3],[1,2,0,3],[1,2,2,1],[1,2,3,2],[1,3,0,3],[1,3,1,1],[1,4,1,1],[1,4,3,2],[1,5,3,5],[1,5,0,4],
          [2,0,1,5],[2,0,2,5],[2,1,2,1]
        ],
        keyTalents: [
          { tree: 1, row: 1, col: 1, whyEs: 'Menos detección en Acechar para esquivar packs.', whyEn: 'Safer Prowl skips past trash.' },
          { tree: 1, row: 5, col: 3, whyEs: 'Esquiva + ira gratis en Forma de Oso.', whyEn: 'Dodge + free rage in Bear Form.' },
          { tree: 1, row: 1, col: 2, whyEs: 'Corta hechizos de jefes con Azote.', whyEn: 'More frequent Bash interrupts.' },
          { tree: 1, row: 1, col: 3, whyEs: 'Armadura extra para no gastar pociones.', whyEn: 'Extra armor cutting potion spend.' }
        ],
        consumables: [
          { id: 12643, nameEs: 'Piedrafuerte densa', nameEn: 'Dense Weightstone', ic: 'assets/iconos/consumibles/exact/wp_weight_35.jpg', qty: 1, fallbackCopper: 1000, whyEs: 'Aplícala antes de transformarte (~10p).', whyEn: 'Apply before shifting (~10s).' },
          { id: 13452, nameEs: 'Elixir de la mangosta', nameEn: 'Elixir of the Mongoose', ic: 'assets/iconos/consumibles/forever/inv_potion_32.jpg', qty: 1, fallbackCopper: 4500, whyEs: 'Esquiva + crítico muy barato en Oso/Gato.', whyEn: 'Cheap dodge + crit for Bear/Cat.' },
          { id: 3826, nameEs: 'Elixir de sangre de trol', nameEn: "Troll's Blood Elixir", ic: 'assets/iconos/consumibles/forever/inv_potion_78.jpg', qty: 1, fallbackCopper: 550, whyEs: 'Regen pasiva barata.', whyEn: 'Cheap passive regen.' }
        ],
        trap: {
          id: 13444,
          nameEs: 'Trampa: comprar Pociones de maná sublimes',
          nameEn: 'Trap: buying Major Mana Potions',
          qty: 3,
          noteEs: 'En Oso/Gato apenas consumes maná; todo tu sostenimiento sale gratis.',
          noteEn: 'Bear/Cat barely spends mana — keep those gold coins.'
        }
      }
    ]
  }
};

export const CLASSIC_MYTHS = [
  {
    icon: 'assets/iconos/encantamientos/mat_righteous_orb.jpg',
    titleEs: 'Orbe de rectitud (Stratholme)',
    titleEn: 'Righteous Orb (Stratholme)',
    priceId: 12811,
    fallbackCopper: 24800,
    compareId: 16203,
    compareLabelEs: 'Esencia eterna sup.',
    compareLabelEn: 'Greater Eternal Ess.',
    compareFallbackCopper: 33198,
    textEs: 'En Classic valía 35–50o. Hoy en WoW Forever suele valer MENOS que desencantar un arma verde Nv. 52+.',
    textEn: 'Worth 35–50g in Classic — today in Forever it sells for LESS than disenchanting a Lvl 52+ green.'
  },
  {
    icon: 'assets/iconos/encantamientos/mat_essence_air.jpg',
    titleEs: 'Esencia de aire (Silithus)',
    titleEn: 'Essence of Air (Silithus)',
    priceId: 7082,
    fallbackCopper: 6486,
    compareId: 7080,
    compareLabelEs: 'Esencia de agua',
    compareLabelEn: 'Essence of Water',
    compareFallbackCopper: 37450,
    textEs: 'El Aire se desplomó a monedas. Si sales al mundo abierto durante tu bloqueo de 5/h, prioriza Elementales de Agua.',
    textEn: 'Air crashed to silvers. During your 5/hr dungeon lockout, hunt Water Elementals instead.'
  },
  {
    icon: 'assets/iconos/farmeo/lock_cap_5h.jpg',
    titleEs: 'Prisa contra el límite de 5/hora',
    titleEn: 'Rushing into the 5/hr lockout',
    priceId: 13444,
    fallbackCopper: 10575,
    compareId: 12404,
    compareLabelEs: 'Piedra densa',
    compareLabelEn: 'Dense Stone',
    compareFallbackCopper: 976,
    textEs: 'Si una vuelta dura 8 min en vez de 12 min, NO haces más vueltas: quemas pociones caras para esperar mirando la puerta.',
    textEn: 'Finishing in 8 min instead of 12 min gives ZERO extra runs — you burn pricey potions just to wait outside.'
  }
];

export const LOCKOUT_FILLERS = [
  {
    icon: 'assets/iconos/encantamientos/mat_essence_water.jpg',
    titleEs: 'Elementales de Agua (15–18 min bloqueado)',
    titleEn: 'Water Elementals (15–18 min lockout)',
    priceId: 7080,
    fallbackCopper: 37450,
    textEs: 'Aprovecha los minutos muertos del límite de 5/h en Frondavil / Tierras de la Peste del Este. Cada Esencia de agua se vende hoy muy por encima de Aire.',
    textEn: 'Spend dead lockout minutes in Felwood / EPL. Essence of Water trades far above Air right now.'
  },
  {
    icon: 'assets/iconos/farmeo/herb_black_lotus.jpg',
    titleEs: 'Herboristería abierta (Hotfix 17 dic +100 %)',
    titleEn: 'Open-World Herbalism (Dec 17 +100%)',
    priceId: 14344,
    fallbackCopper: 23037,
    textEs: 'Con el doble de hierbas por nodo y 1–3 % de Loto negro extra, dar una vuelta entre reset y reset dispara tu promedio real sin reparaciones.',
    textEn: 'Double herbs/node + 1–3% extra Black Lotus lifts your true hourly gold with zero repairs.'
  },
  {
    icon: 'assets/iconos/farmeo/dalaran_ring.jpg',
    titleEs: 'Nv. 45–60 o recién 60 en verdes (Dalaran / Mundo)',
    titleEn: 'Lvl 45–60 / Fresh 60 in greens (Dalaran)',
    priceId: 16203,
    fallbackCopper: 33198,
    textEs: 'Si aún no tienes Pre-BiS ni Profesiones al 300, prioriza BRD Bolsillos (Pícaro), Zul\'Farrak fácil o rutas de mundo abierto (30–70o/h sin equipo de banda).',
    textEn: 'No Pre-BiS or 300 professions yet? Run BRD Pickpocket, easy ZF, or open-world routes (30–70g/h with zero raid gear).'
  }
];

export function getAllGoldFarmAhIds() {
  const ids = new Set();
  for (const cls of Object.values(GOLD_FARM_CLASSES)) {
    for (const r of cls.routes) {
      for (const c of (r.consumables || [])) if (c.id) ids.add(Number(c.id));
      if (r.trap?.id) ids.add(Number(r.trap.id));
    }
  }
  for (const m of CLASSIC_MYTHS) {
    if (m.priceId) ids.add(Number(m.priceId));
    if (m.compareId) ids.add(Number(m.compareId));
  }
  for (const f of LOCKOUT_FILLERS) {
    if (f.priceId) ids.add(Number(f.priceId));
  }
  return [...ids].filter(n => n > 0);
}
