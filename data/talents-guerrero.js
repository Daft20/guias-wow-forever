// Datos del árbol de talentos del Guerrero (WoW Forever), sacados de la calculadora
// de Wowhead Forever en español (17 nov 2026). [fila, col, rangoMax, nombre, icono]
// Las flechas son [fila, col, filasDeLargo, dirección].
export const GUERRERO = {
  clase: "Guerrero",
  arboles: [
    {
      id: "armas", nombre: "Armas", fondo: "assets/talentos/fondo_armas.png", icono: "assets/talentos/ability_warrior_savageblow.png",
      tal: [[6,1,1,"Golpe mortal","ability_warrior_savageblow"],[5,2,3,"Seccionar mejorado","ability_shockwave"],[4,2,5,"Maestro de armas","garrison_weaponupgrade"],[4,1,1,"Golpes de barrido","ability_rogue_slicedice"],[3,2,2,"Clavar","ability_searingarrow"],[3,1,3,"Especialización en armas de dos manos","inv_axe_09"],[3,0,1,"Lanzazo","inv_spear_01"],[2,2,3,"Heridas profundas","ability_backstab"],[2,1,1,"Control de furia","spell_holy_blessingofstamina"],[1,3,2,"Abrumar mejorado","inv_sword_05"],[1,1,3,"Maestría táctica mejorada","spell_nature_enchantarmor"],[1,0,2,"Embestir mejorado","ability_warrior_charge"],[0,2,3,"Desgarrar mejorado","ability_gouge"],[0,1,5,"Desvío","ability_parry"],[0,0,3,"Golpe heroico mejorado","ability_rogue_ambush"],[4,0,2,"Fragor de la sangre","inv_sword_01"],[5,0,2,"Embate mejorado","ability_warrior_decisivestrike"]],
      ar: [[4,1,2,"down"],[2,2,1,"down"],[0,2,2,"down"],[1,1,1,"down"]],
    },
    {
      id: "furia", nombre: "Furia", fondo: "assets/talentos/fondo_furia.png", icono: "assets/talentos/spell_nature_bloodlust.png",
      tal: [[4,3,2,"Intercepción mejorada","ability_rogue_sprint"],[4,1,1,"Deseo de la Muerte","spell_shadow_deathpact"],[5,2,3,"Aluvión","ability_ghoulfrenzy"],[6,1,1,"Sed de sangre","spell_nature_bloodlust"],[2,3,5,"Enfurecer","spell_shadow_unholyfrenzy"],[3,3,2,"Ejecutar mejorado","inv_sword_48"],[3,0,5,"Especialización en doble empuñadura","ability_dualwield"],[2,2,3,"Manía sangrienta","spell_shadow_summonimp"],[2,1,1,"Aullido penetrante","spell_shadow_deathscream"],[1,2,5,"Cólera desbocada","spell_nature_stoneclawtotem"],[0,1,5,"Voz retumbante","spell_nature_purge"],[0,2,5,"Crueldad","ability_rogue_eviscerate"],[2,0,3,"Precisión furiosa","ability_warrior_incite"],[5,0,2,"Torbellino mejorado","ability_whirlwind"],[4,0,2,"Ira rabiosa mejorada","spell_nature_ancestralguardian"],[1,1,5,"Ira persistente","ability_warrior_secondwind"],[4,2,2,"Bebedor de entrañas","racial_troll_berserk"],[3,1,1,"Golpes temerarios","ability_warrior_bloodfrenzy"]],
      ar: [[4,1,2,"down"],[2,2,2,"down"]],
    },
    {
      id: "proteccion", nombre: "Protección", fondo: "assets/talentos/fondo_proteccion.png", icono: "assets/talentos/ability_warrior_defensivestance.png",
      tal: [[6,1,1,"Embate con escudo","inv_shield_05"],[4,2,3,"Ira enfocada","ability_warrior_focusedrage"],[5,2,5,"Bastión","inv_shield_04"],[3,2,2,"Azote de escudo mejorado","ability_warrior_shieldbash"],[4,0,2,"Muro de escudo mejorado","ability_warrior_shieldwall"],[4,1,1,"Golpe de concusión","ability_thunderbolt"],[3,1,1,"Vanguardia","ability_warrior_shieldcharge"],[2,2,3,"Desarmar mejorado","ability_warrior_disarm"],[3,0,3,"Hender armadura mejorado","ability_warrior_sunder"],[1,2,3,"Revancha mejorada","ability_warrior_revenge"],[2,0,1,"Última posición","spell_holy_ashestoashes"],[2,1,2,"Maestro de defensa","ability_warrior_shieldguard"],[1,3,3,"Trueno mejorado","ability_thunderclap"],[0,0,2,"Sanguinario mejorado","ability_racial_bloodrage"],[1,0,5,"Anticipación","spell_nature_mirrorimage"],[0,1,5,"Especialización en escudos","inv_shield_06"],[2,3,3,"Desafío","ability_warrior_innerrage"],[0,2,5,"Voluntad férrea","spell_magic_magearmor"]],
      ar: [[4,1,2,"down"],[0,1,2,"down"]],
    },
  ],
};

// Orden de la guía (sección 7): [árbol, fila, col, puntos, nivel en que termina el tramo]
// Nivel 10 = primer punto. Cada punto = 1 nivel.
export const ORDEN_GUERRERO_PROT = [
  [0,0,2,3,12],  // Desgarrar mejorado 3/3 (10-12)
  [2,0,1,5,17],  // Especialización en escudos 5/5 (13-17)
  [2,1,2,3,20],  // Revancha mejorada 3/3 (18-20)
  [2,1,3,2,22],  // Trueno mejorado 2/3 (21-22)
  [2,2,1,2,24],  // Maestro de defensa 2/2 (23-24)
  [2,1,3,1,25],  // Trueno mejorado 3/3 (25)
  [2,0,0,2,27],  // Sanguinario mejorado 2/2 (26-27)
  [2,3,1,1,28],  // Vanguardia (28)
  [2,3,2,2,30],  // Azote de escudo mejorado 2/2 (29-30)
  [2,2,0,1,31],  // Última posición (31)
  [2,3,0,1,32],  // Hender armadura mejorado 1/3 (32)
  [2,4,1,1,33],  // Golpe de concusión (33)
  [2,4,2,3,36],  // Ira enfocada 3/3 (34-36)
  [2,3,0,2,38],  // Hender armadura mejorado 3/3 (37-38)
  [2,5,2,4,42],  // Bastión 4/5 (39-42)
  [2,6,1,1,43],  // Embate con escudo (43)
  [2,5,2,1,44],  // Bastión 5/5 (44)
  [2,1,0,5,49],  // Anticipación 5/5 (45-49)
  [2,2,3,3,52],  // Desafío 3/3 (50-52)
  [2,4,0,2,54],  // Muro de escudo mejorado 2/2 (53-54)
  [1,0,2,5,59],  // Crueldad 5/5 (55-59)
  [2,0,2,1,60],  // Voluntad férrea 1/5 (60)
];

// Fichas (texto de la guía) para los talentos que nombra la voz.
export const FICHAS_GUERRERO = {
  "Desgarrar mejorado": { nivel: "10–12", txt: "Más daño de sangrado de Desgarrar: tu mejor daño del 10 al 15." },
  "Especialización en escudos": { nivel: "13–17", txt: "Más bloqueo y 5 de ira cada vez que bloqueas." },
  "Revancha mejorada": { nivel: "18–20", txt: "+60 % de daño de Revancha: pasa a ser tu golpe principal." },
  "Maestro de defensa": { nivel: "23–24", txt: "5 de ira cuando esquivas o paras con escudo." },
  "Vanguardia": { nivel: "28", corto: "Embestir sin salir de Actitud defensiva.", txt: "Embestir en Actitud defensiva: ya no cambias de actitud para abrir y conservas la ira entre peleas." },
  "Última posición": { nivel: "31", txt: "+30 % de vida máxima durante 20 s. Tu botón de emergencia." },
  "Ira enfocada": { nivel: "34–36", txt: "−3 de ira en Revancha, Hender, Golpe heroico y Embate con escudo." },
  "Bastión": { nivel: "39–44", txt: "Hasta +10 % de todo tu daño mientras llevas escudo (5/5)." },
  "Embate con escudo": { nivel: "43", corto: "Escala con tu valor de bloqueo. Úsalo antes que todo.", txt: "Golpe con el escudo que escala con tu valor de bloqueo y disipa 1 efecto mágico (50 %). 6 s de reutilización." },
};

// Armas 2 Manos Subida 1-60 (31/20/0) — validado 1.60.1 post-15 dic
export const ORDEN_GUERRERO_ARMAS_2H = [
  [0,0,2,3,12],  // Desgarrar mejorado 3/3
  [0,0,1,2,14],  // Desvío 2/5
  [0,1,0,2,16],  // Embestir mejorado 2/2
  [0,1,1,3,19],  // Maestría táctica mejorada 3/3
  [0,2,1,1,20],  // Control de furia 1/1
  [0,2,2,3,23],  // Heridas profundas 3/3
  [0,1,3,1,24],  // Abrumar mejorado 1/2
  [0,3,0,1,25],  // Lanzazo 1/1 (+15 ira)
  [0,3,2,2,27],  // Clavar 2/2
  [0,3,1,2,29],  // Esp. armas dos manos 2/3
  [0,4,1,1,30],  // Golpes de barrido 1/1
  [0,4,2,5,35],  // Maestro de armas 5/5
  [0,4,0,2,37],  // Fragor de la sangre 2/2
  [0,5,0,2,39],  // Embate mejorado 2/2
  [0,6,1,1,40],  // Golpe mortal 1/1 (150% arma)
  [1,0,2,5,45],  // Crueldad 5/5
  [1,1,2,5,50],  // Cólera desbocada 5/5
  [1,2,1,1,51],  // Aullido penetrante 1/1
  [1,2,2,3,54],  // Manía sangrienta 3/3
  [1,2,3,5,59],  // Enfurecer 5/5 (post-15 dic)
  [1,3,1,1,60],  // Golpes temerarios 1/1
];

// Furia Doble Arma Nivel 60 (17/34/0) — validado 1.60.1 post-15 dic
export const ORDEN_GUERRERO_FURIA_DW = [
  [1,0,2,5,14],  // Crueldad 5/5
  [1,1,2,5,19],  // Cólera desbocada 5/5
  [1,2,0,3,22],  // Precisión furiosa 3/3
  [1,2,2,3,25],  // Manía sangrienta 3/3
  [1,2,3,5,30],  // Enfurecer 5/5
  [1,3,0,4,34],  // Esp. doble empuñadura 4/5
  [1,4,1,1,35],  // Deseo de la Muerte 1/1
  [1,4,2,2,37],  // Bebedor de entrañas 2/2
  [1,5,0,2,39],  // Torbellino mejorado 2/2
  [1,5,2,3,42],  // Aluvión 3/3
  [1,6,1,1,43],  // Sed de sangre 1/1
  [0,0,2,3,46],  // Desgarrar mejorado 3/3
  [0,0,0,3,49],  // Golpe heroico mejorado 3/3
  [0,1,1,3,52],  // Maestría táctica mejorada 3/3
  [0,1,3,2,54],  // Abrumar mejorado 2/2
  [0,2,1,1,55],  // Control de furia 1/1
  [0,2,2,3,58],  // Heridas profundas 3/3
  [0,3,0,1,59],  // Lanzazo 1/1
  [0,3,2,1,60],  // Clavar 1/2
];
