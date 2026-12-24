export const CLASS_COLORS = {
  "Mago": "#3FC7EB",
  "Guerrero": "#C69B6D",
  "Cazador": "#AAD372",
  "Paladín": "#F48CBA",
  "Brujo": "#8788EE",
  "Chamán": "#0070DD",
  "Druida": "#FF7C0A",
  "Sacerdote": "#FFFFFF",
  "Pícaro": "#FFF468"
};

export const CLASS_LIGHT_COLORS = {
  "Mago": "#0284c7",
  "Guerrero": "#854d0e",
  "Cazador": "#3f6212",
  "Paladín": "#be185d",
  "Brujo": "#6d28d9",
  "Chamán": "#1d4ed8",
  "Druida": "#c2410c",
  "Sacerdote": "#475569",
  "Pícaro": "#b45309"
};

export const CLASS_ICONS = {
  "Mago": "assets/iconos/clases/mago.jpg",
  "Guerrero": "assets/iconos/clases/guerrero.jpg",
  "Cazador": "assets/iconos/clases/cazador.jpg",
  "Paladín": "assets/iconos/clases/paladin.jpg",
  "Brujo": "assets/iconos/clases/brujo.jpg",
  "Chamán": "assets/iconos/clases/chaman.jpg",
  "Druida": "assets/iconos/clases/druida.jpg",
  "Sacerdote": "assets/iconos/clases/sacerdote.jpg",
  "Pícaro": "assets/iconos/clases/picaro.jpg"
};

export const GUIDES = [
  {
    "id": "orco-guerrero-armas",
    "isBestPick": true,
    "bestReason": "Furia sangrienta potencia todo tu daño físico en ventanas de Ejecución y jefes.",
    "bestReasonEn": "Blood Fury surges physical damage during boss bursts and Execute phases.",
    "title": "Orco Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Orco",
    "spec": "Armas / Furia (DPS)",
    "faction": "Horda",
    "updated": "22 dic 2026",
    "isNewVideo": true,
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía DPS sin escudo tras el 15–18 dic: por qué Furia doble arma falla del 10 al 39, Lanzazo generando +15 ira y rompiendo escudos, Golpe mortal al 150 %, combo 1v2 con Golpes de barrido + Torbellino, árbol Armas 31/20/0 y transición a Furia 17/34/0 al 60.",
    "macros": [
      {
        "name": "Embestir + Ataque automático",
        "code": "#showtooltip Embestir\n/startattack\n/cast Embestir",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Ráfaga Orca (Furia sangrienta + Golpes de barrido)",
        "code": "#showtooltip Golpes de barrido\n/cast Furia sangrienta\n/cast Golpes de barrido",
        "nameEn": "Orc Burst (Blood Fury + Sweeping Strikes)"
      },
      {
        "name": "Lanzazo rápido (+15 ira)",
        "code": "#showtooltip Lanzazo\n/startattack\n/cast Lanzazo",
        "nameEn": "Quick Spear Strike (+15 rage)"
      },
      {
        "name": "Golpe mortal + Ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike + Auto Attack"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Furia sangrienta potencia todo tu daño físico en ventanas de Ejecución y jefes.",
    "bestPveReasonEn": "Blood Fury surges physical damage during boss bursts and Execute phases.",
    "bestPvpReason": "Reciedumbre (−20 % duración de aturdimientos) te mantiene pegando sobre Pícaros y Paladines.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) keeps you swinging against Rogues and Paladins.",
    "titleEn": "Orc Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Shieldless DPS guide after Dec 15–18: why dual-wield Fury falls short from 10–39, Spear Strike generating +15 rage and breaking shields, 150% Mortal Strike, 1v2 Sweeping Strikes + Whirlwind combo, 31/20/0 Arms tree, and the level 60 17/34/0 Fury transition."
  },
  {
    "id": "humano-guerrero-armas",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) sube tu daño constante y Voluntad de sobrevivir te limpia aturdimientos.",
    "bestReasonEn": "Ruthless (+1% crit) boosts sustained DPS while Will to Survive clears stuns.",
    "title": "Humano Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Humano",
    "spec": "Armas / Furia (DPS)",
    "faction": "Alianza",
    "updated": "22 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Versión Alianza DPS sin escudo con Despiadado (+1 % crítico universal) y Voluntad de sobrevivir: Lanzazo (+15 ira), Golpe mortal al 150 %, Armas 31/20/0 del 1 al 60, ruta Elwynn → Clarofluvial y transición a Furia 17/34/0.",
    "macros": [
      {
        "name": "Embestir + Ataque automático",
        "code": "#showtooltip Embestir\n/startattack\n/cast Embestir",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpes de barrido + Ataque automático",
        "code": "#showtooltip Golpes de barrido\n/startattack\n/cast Golpes de barrido",
        "nameEn": "Sweeping Strikes + Auto Attack"
      },
      {
        "name": "Lanzazo rápido (+15 ira)",
        "code": "#showtooltip Lanzazo\n/startattack\n/cast Lanzazo",
        "nameEn": "Quick Spear Strike (+15 rage)"
      },
      {
        "name": "Golpe mortal + Ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike + Auto Attack"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Despiadado (+1 % crítico) sube tu daño constante y Voluntad de sobrevivir te limpia aturdimientos.",
    "bestPveReasonEn": "Ruthless (+1% crit) boosts sustained DPS while Will to Survive clears stuns.",
    "titleEn": "Human Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Alliance shieldless DPS version with Ruthless (+1% universal crit) and Will to Survive: Spear Strike (+15 rage), 150% Mortal Strike, 31/20/0 Arms leveling, Elwynn → Riverglades route, and level 60 17/34/0 Fury transition."
  },
  {
    "id": "humano-paladin-prot",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) ayuda a sostener amenaza y Voluntad de sobrevivir limpia aturdimientos.",
    "bestReasonEn": "Ruthless (+1% crit) boosts threat and Will to Survive clears stuns on tanking.",
    "title": "Humano Paladín Protección — Tanque (1–60)",
    "clase": "Paladín",
    "raza": "Humano",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "22 dic 2026",
    "youtubeId": "Kn6Q2Wl9XEA",
    "talentClass": "Paladín",
    "talentPreset": "paladin-prot",
    "summary": "Guía separada de Humano Paladín Tanque (12/31/8 Maná Infinito): Voluntad de sobrevivir + Despiadado (+1 % crítico para Exorcismo), Furia justa 80 %, Sentencia como Provocar, Baluarte de templario y ruta Elwynn → Clarofluvial → 34 mazmorras.",
    "macros": [
      {
        "name": "Golpe Sagrado",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike"
      },
      {
        "name": "Sentencia (y Juicio presto aparte)",
        "code": "#showtooltip Sentencia\n/startattack\n/cast Sentencia",
        "nameEn": "Judgement (and Swift Judgement separately)"
      },
      {
        "name": "Pánico (Baluarte de templario)",
        "code": "#showtooltip Baluarte de templario\n/stopcasting\n/cast Baluarte de templario",
        "nameEn": "Panic (Templar's Bulwark)"
      },
      {
        "name": "Bendición de Protección al sanador",
        "code": "#showtooltip Bendición de Protección\n/cast [@focus,help,nodead][@mouseover,help,nodead] Bendición de Protección",
        "nameEn": "Blessing of Protection on healer"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Despiadado (+1 % crítico) ayuda a sostener amenaza y Voluntad de sobrevivir limpia aturdimientos.",
    "bestPveReasonEn": "Ruthless (+1% crit) boosts threat and Will to Survive clears stuns on tanking.",
    "titleEn": "Human Protection Paladin — Tank (1–60)",
    "summaryEn": "Dedicated Human Paladin Tank guide (12/31/8 Infinite Mana): Will to Survive + Ruthless (+1% crit for Exorcism), 80% Righteous Fury threat, Judgement as Taunt, Templar's Bulwark, and Elwynn → Riverglades → all 34 dungeons route."
  },
  {
    "id": "enano-sacerdote-disciplina",
    "isBestPick": true,
    "bestReason": "Resguardo contra el miedo es único e indispensable en bandas y jefes con miedo en área.",
    "bestReasonEn": "Fear Ward is unique and mandatory in raids and bosses with AoE fears.",
    "title": "Enano Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "Enano",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Alianza",
    "updated": "22 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Sube inmortal 1–60 y cura cualquier banda sin pagar reset: escudos −60 % maná (Amparo de alma), Penitencia +100 %, Infusión de poder 2x1 gratis (15 dic), Varitas 2/2 (+25 %) y árbol 32/14/5 + preset Bandas 32/19/0.",
    "macros": [
      {
        "name": "Escudo con el ratón encima (o a ti)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Varita antitrabas",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Penitencia inteligente (cura aliado bajo el ratón o daña objetivo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,help,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal mouseover ally or damage target)"
      },
      {
        "name": "Infusión de poder + Enfoque interno",
        "code": "#showtooltip Infusión de poder\n/cast Enfoque interno\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion + Inner Focus"
      },
      {
        "name": "Macro racial — Petraforma defensiva (limpiar sangrados/venenos/en...",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Racial macro — Defensive Stoneform (clear bleeds/poisons/diseases)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Resguardo contra el miedo es único e indispensable en bandas y jefes con miedo en área.",
    "bestPveReasonEn": "Fear Ward is unique and mandatory in raids and bosses with AoE fears.",
    "bestPvpReason": "Forma de piedra quita venenos de Pícaro y sangrados mientras Resguardo contra el miedo anula al rival.",
    "bestPvpReasonEn": "Stoneform clears Rogue poisons and bleeds while Fear Ward shuts down enemy fears.",
    "titleEn": "Dwarf Discipline Priest (1–60 & Raids)",
    "summaryEn": "Level 1–60 immortal and heal any raid without respeccing: −60% mana shields (Soul Warding), +100% Penance, free 2-for-1 Power Infusion (Dec 15), Wands 2/2 (+25%), and 32/14/5 leveling + 32/19/0 Raid preset."
  },
  {
    "id": "nomuerto-sacerdote-disciplina",
    "title": "No-Muerto Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "No-Muerto",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Horda",
    "updated": "22 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Versión Horda de Disciplina Inmortal (32/14/5) con Voluntad de los Renegados, Canibalizar y Peste devoradora al 20: escudos −60 % maná, Penitencia doble, Infusión de poder 2x1 y ruta Tirisfal → Clarofluvial.",
    "macros": [
      {
        "name": "Escudo con el ratón encima (o a ti)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Varita antitrabas",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Penitencia inteligente (cura aliado bajo el ratón o daña objetivo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,help,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal mouseover ally or damage target)"
      },
      {
        "name": "Infusión de poder + Enfoque interno",
        "code": "#showtooltip Infusión de poder\n/cast Enfoque interno\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion + Inner Focus"
      },
      {
        "name": "Macro racial — Voluntad de los Renegados (quitar Miedo/Sueño/Hech...",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Racial macro — Will of the Forsaken (clear Fear/Sleep/Charm)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados te libera del miedo rival y Peste devoradora suma daño y autocuración.",
    "bestPvpReasonEn": "Will of the Forsaken breaks enemy fears while Devouring Plague adds damage and self-healing.",
    "isBestPick": false,
    "titleEn": "Undead Discipline Priest (1–60 & Raids)",
    "summaryEn": "Horde version of Immortal Discipline (32/14/5) with Will of the Forsaken, Cannibalize, and Devouring Plague at 20: −60% mana shields, double Penance, 2-for-1 Power Infusion, and Tirisfal → Riverglades route."
  },
  {
    "id": "nomuerto-picaro",
    "title": "No-Muerto Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "No-Muerto",
    "spec": "Combate (DPS)",
    "faction": "Horda",
    "updated": "22 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "tiktokUrl": "https://vt.tiktok.com/ZSGfFsEvx/",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía 100 % exclusiva de No-Muerto (23.9 % censo, #1 del servidor): Tirisfal → Argénteos, Voluntad de los Renegados, Canibalizar, Toque de la tumba sin romper CC, Venenos Nv. 20 (+ Ganzúa 1–80) y Combate 14/37/0 con Apuñalar + Ráfaga con espada. 100 % separada de Orco.",
    "macros": [
      {
        "name": "Robar automático + Golpe siniestro",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/cast Golpe siniestro",
        "nameEn": "Auto Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga con espada + Subidón",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón",
        "nameEn": "Blade Flurry + Adrenaline Rush"
      },
      {
        "name": "Apuñalar con ataque automático",
        "code": "#showtooltip Apuñalar\n/startattack\n/cast Apuñalar",
        "nameEn": "Shank with auto attack"
      },
      {
        "name": "Supervivencia rápida (Evasión + Voluntad de los Renegados)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados\n/cast Evasión",
        "nameEn": "Quick survival (Evasion + Will of the Forsaken)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados rompe miedo y sueño contra Brujos y Sacerdotes para cerrar la baja.",
    "bestPvpReasonEn": "Will of the Forsaken breaks Fear and Sleep against Warlocks and Priests to secure kills.",
    "isBestPick": false,
    "titleEn": "Undead Combat Rogue (1–60)",
    "summaryEn": "100% dedicated Undead guide (23.9% census, #1 on server): Tirisfal → Silverpine, Will of the Forsaken, Cannibalize, Touch of the Grave without breaking CC, Lvl 20 Poisons quest (+ Lockpicking 1–80), and 14/37/0 Combat with Shank + Blade Flurry."
  },
  {
    "id": "orco-picaro",
    "isBestPick": true,
    "bestReason": "Furia sangrienta dispara tu Poder de ataque con Subidón de adrenalina y Aluvión de acero.",
    "bestReasonEn": "Blood Fury spikes Attack Power alongside Adrenaline Rush and Blade Flurry.",
    "title": "Orco Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Orco",
    "spec": "Combate (DPS)",
    "faction": "Horda",
    "updated": "22 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "tiktokUrl": "https://vt.tiktok.com/ZSGfFsEvx/",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía 100 % exclusiva de Orco (top daño jefes Horda): Durotar → Los Baldíos, Furia sangrienta inflando armas y venenos por AP a la vez, Firmeza (−20 % stuns), Trizar maldición, Venenos Nv. 20 (+ Ganzúa 1–80) y Combate 14/37/0. 100 % separada de No-Muerto.",
    "macros": [
      {
        "name": "Estocada o Golpe siniestro",
        "code": "#showtooltip\n/startattack\n/cast Estocada\n/cast Golpe siniestro",
        "nameEn": "Riposte or Sinister Strike"
      },
      {
        "name": "Furia sangrienta + Eviscerar",
        "code": "#showtooltip Eviscerar\n/cast Furia sangrienta\n/cast Eviscerar",
        "nameEn": "Blood Fury + Eviscerate"
      },
      {
        "name": "Patada con el ratón encima",
        "code": "#showtooltip Patada\n/cast [@mouseover,harm,nodead][] Patada",
        "nameEn": "Mouseover Kick"
      },
      {
        "name": "Apertura desde sigilo",
        "code": "#showtooltip\n/cast [stealth] Golpe bajo; Golpe siniestro",
        "nameEn": "Stealth opener"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Furia sangrienta dispara tu Poder de ataque con Subidón de adrenalina y Aluvión de acero.",
    "bestPveReasonEn": "Blood Fury spikes Attack Power alongside Adrenaline Rush and Blade Flurry.",
    "titleEn": "Orc Combat Rogue (1–60)",
    "summaryEn": "100% dedicated Orc guide (top Horde boss damage): Durotar → Barrens, Blood Fury boosting both weapons and AP-scaling poisons, Hardiness (−20% stuns), Curse Shatter, Lvl 20 Poisons quest (+ Lockpicking 1–80), and 14/37/0 Combat."
  },
  {
    "id": "humano-picaro",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) mejora cada remate y Percepción detecta antes a otros sigilosos.",
    "bestReasonEn": "Ruthless (+1% crit) amplifies every finisher and Perception spots stealth openers early.",
    "title": "Humano Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Humano",
    "spec": "Combate (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "tiktokUrl": "https://vt.tiktok.com/ZSGfFsEvx/",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía 100 % exclusiva de Humano (15.6 % censo Alianza): Elwynn → Páramos → Minas de la Muerte (Hoja Cruel), Despiadado (+1 % crítico universal), Voluntad de sobrevivir, Percepción, Venenos Nv. 20 (+ Ganzúa 1–80) y Combate 14/37/0.",
    "macros": [
      {
        "name": "Robar automático + Golpe siniestro",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/cast Golpe siniestro",
        "nameEn": "Auto Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga con espada + Subidón",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón",
        "nameEn": "Blade Flurry + Adrenaline Rush"
      },
      {
        "name": "Apuñalar con ataque automático",
        "code": "#showtooltip Apuñalar\n/startattack\n/cast Apuñalar",
        "nameEn": "Shank with auto attack"
      },
      {
        "name": "Anti-stun + Evasión (Voluntad de sobrevivir)",
        "code": "#showtooltip Voluntad de sobrevivir\n/cast Voluntad de sobrevivir\n/cast Evasión",
        "nameEn": "Anti-stun + Evasion (Will to Survive)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Despiadado (+1 % crítico) mejora cada remate y Percepción detecta antes a otros sigilosos.",
    "bestPveReasonEn": "Ruthless (+1% crit) amplifies every finisher and Perception spots stealth openers early.",
    "titleEn": "Human Combat Rogue (1–60)",
    "summaryEn": "100% dedicated Human guide (15.6% Alliance census): Elwynn → Westfall → Deadmines (Cruel Barb), Ruthless (+1% universal crit), Will to Survive, Perception, Lvl 20 Poisons quest (+ Lockpicking 1–80), and 14/37/0 Combat."
  },
  {
    "id": "elfo-picaro",
    "title": "Elfo de la Noche Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Elfo de la Noche",
    "spec": "Combate (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "tiktokUrl": "https://vt.tiktok.com/ZSGfFsEvx/",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía 100 % exclusiva de Elfo de la Noche (11.9 % censo, top ráfaga PvE Alianza): Teldrassil → Costa Oscura, Luz de Elune (+10 % crítico 15 s) + Ráfaga con espada, Fusión de las sombras, Venenos Nv. 20 (+ Ganzúa 1–80) y Combate 14/37/0.",
    "macros": [
      {
        "name": "Robar automático + Golpe siniestro",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/cast Golpe siniestro",
        "nameEn": "Auto Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga Élfica (Luz de Elune + Ráfaga con espada)",
        "code": "#showtooltip Ráfaga con espada\n/cast Luz de Elune\n/cast Ráfaga con espada",
        "nameEn": "Night Elf Burst (Light of Elune + Blade Flurry)"
      },
      {
        "name": "Apuñalar con ataque automático",
        "code": "#showtooltip Apuñalar\n/startattack\n/cast Apuñalar",
        "nameEn": "Shank with auto attack"
      },
      {
        "name": "Reinicio de emergencia (Fusión de las sombras + Sigilo)",
        "code": "#showtooltip Fusión de las sombras\n/stopattack\n/cast Fusión de las sombras\n/cast !Sigilo",
        "nameEn": "Emergency reset (Shadowmeld + Stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Combat Rogue (1–60)",
    "summaryEn": "100% dedicated Night Elf guide (11.9% census, top Alliance PvE burst): Teldrassil → Darkshore, Light of Elune (+10% crit 15s) + Blade Flurry, Shadowmeld, Lvl 20 Poisons quest (+ Lockpicking 1–80), and 14/37/0 Combat."
  },
  {
    "id": "gnomo-picaro",
    "title": "Gnomo Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Gnomo",
    "spec": "Combate (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "tiktokUrl": "https://vt.tiktok.com/ZSGfFsEvx/",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía 100 % exclusiva de Gnomo Pícaro (Alianza, #1 ráfaga Alianza en Mobalytics): Dun Morogh → Forjaz → Minas de la Muerte, ¡Eureka! (−10 % energía y +10 % daño 8 s), Mente expansiva (105 energía), Artista del escape, Venenos Nv. 20 (+ Ganzúa 1–80), rotación pre/post Nv. 42 y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Golpe siniestro + Estocada + Robar en sigilo",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Estocada\n/cast Golpe siniestro",
        "nameEn": "Sinister Strike + Riposte + Stealth Pick Pocket"
      },
      {
        "name": "Sigilo sin cancelarse (puedes machacar la tecla)",
        "code": "#showtooltip Sigilo\n/cast !Sigilo",
        "nameEn": "No-cancel Stealth (spam-safe)"
      },
      {
        "name": "Apuñalar + Estocada con ataque automático",
        "code": "#showtooltip Apuñalar\n/startattack\n/cast Estocada\n/cast Apuñalar",
        "nameEn": "Shank + Riposte with auto attack"
      },
      {
        "name": "Escape inmediato de Gnomo (Artista del escape + Correr)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape\n/cast Correr",
        "nameEn": "Instant Gnome Escape (Escape Artist + Sprint)"
      },
      {
        "name": "Burst total Gnomo (¡Eureka! + Ráfaga + Subidón + Abalorios 13 y 14)",
        "code": "#showtooltip Ráfaga con espada\n/cast ¡Eureka!\n/cast Ráfaga con espada\n/cast Subidón de adrenalina\n/use 13\n/use 14",
        "nameEn": "Full Gnome Burst (Eureka! + Blade Flurry + Adrenaline Rush + Trinkets 13/14)"
      },
      {
        "name": "#show 16",
        "code": "/use Veneno instantáneo\n/use 16",
        "nameEn": "#show 16"
      },
      {
        "name": "#show 17",
        "code": "/use Veneno instantáneo\n/use 17",
        "nameEn": "#show 17"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape (3 s inmune a raíces/frenados) y +10 % energía máxima deciden duelos de JcJ.",
    "bestPvpReasonEn": "Escape Artist (3s root/slow immunity) and +10% max energy swing tight PvP duels.",
    "isBestPick": false,
    "titleEn": "Gnome Combat Rogue (1–60)",
    "summaryEn": "100% dedicated Gnome Rogue guide (Alliance, #1 Alliance burst on Mobalytics): Dun Morogh → Ironforge → Deadmines, Eureka! (−10% energy & +10% damage 8s), Expansive Mind (105 energy), Escape Artist, Lvl 20 Poisons quest (+ Lockpicking 1–80), pre/post Lvl 42 rotation, and 7 ES/EN macros."
  },
  {
    "id": "trol-mago-aoe",
    "isBestPick": true,
    "bestReason": "Rabiar acelera cada Fogonazo y Cono de frío en pulls grandes y suma daño extra contra bestias.",
    "bestReasonEn": "Berserking speeds up every Flamestrike and Cone of Cold in big pulls plus bonus Beast damage.",
    "title": "Trol Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "Trol",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "tiktokUrl": "https://vt.tiktok.com/ZSsvW7Vux/",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía definitiva de Farm AoE 1–60 en mundo abierto SIN Ventisca: arranque Arcano 10–25 + reset obligatorio al nivel 26, combo Fogonazo + Cono de frío con Trizar, consumibles de 1 h en Forever, Pro Tip Revelación y 9 addons clave.",
    "hotfixes": [
      "Estado actual (11–14 dic 2026): Barrera de hielo (R1–R3 +10–20 %), Escudo de maná (R1–R5 +8–20 %) y Resguardos (+15–30 %) mejorados en rangos de leveo (11 dic); elixires de 30 min pasan a durar 1 hora completa y world buffs llegan a las 6 capitales (no a zonas 1–20 desde el 9 dic).",
      "Base de diciembre (1–4 dic): Aguante da 15 HP/pto sobre 20, consumibles +25 % y daño en mundo abierto +20 %; Poder gélido disipable en JcJ (4 dic).",
      "Ventisca descartada para levear: ralentiza menos, rompe Nova de Escarcha y Dedos de Escarcha solo tira 1 vez por oleada. El rey del 1–60 es Nova → Fogonazo + Cono de frío + Deflagración Arcana."
    ],
    "roadmap": [
      "Nv 1–13 (Durotar → Los Baldíos): sin AoE todavía. Misiones rápidas con Bola/Descarga + Varita mágica menor (5) y mayor (13) hasta Deflagración Arcana (14) y Fogonazo (16).",
      "Nv 10–25 (Arcano Temprano AoE): Especialización en varitas 2/2, Recuperación Arcana 3/3, Concentración Arcana 5/5 (Conjuro libre), Impacto Arcano 3/3 (+6 % crítico Deflagración), Sutileza 2/2 y Meditación 1/3.",
      "Nv 26 (Reset obligatorio a Escarcha AoE · 0/3 Ventisca): entrenas Cono de frío y pones los 17 pts en Escarcha hasta Bloqueo de hielo + Trizar 1/3 (PROHIBIDO Mordiescarcha).",
      "Nv 27–40 (Control total y Barrera): completas Trizar 3/3, Mordedura helada (30), Alcance ártico 2/2 (32), Fragmentos de hielo 5/5 (33), Cono de frío mejorado 3/3 (36), Canalización 3/3 (39) y Barrera de hielo (40).",
      "Nv 41–60 (Cierre sin tocar Ventisca 0/3): 19 puntos en Arcano hasta Meditación 3/3 y Protección Arcana 1/2 + Dedos de Escarcha 2/2 al 60."
    ],
    "talents": [
      [
        "10–25 (Fase 1)",
        "Arcano Temprano (Varitas 2/2 → Concentración 5/5 → Impacto 3/3 → Meditación 1/3)",
        "Maná, armadura, Conjuro libre y +6 % crítico en Deflagración Arcana antes del reset."
      ],
      [
        "26 (Reset)",
        "Escarcha 17 pts (Precisión 3/3, Custodia 2/2, Nova 2/2, Escarcha perm. 3/3, Lanza 1/1, Fragmentos 4/5, Bloqueo 1/1, Trizar 1/3)",
        "Resetea en el instructor al aprender Cono de frío. PROHIBIDO Mordiescarcha (separa el pull)."
      ],
      [
        "27–28",
        "Trizar 3/3",
        "+50 % crítico contra congelados para reventar con Fogonazo + Cono de frío."
      ],
      [
        "29–32",
        "Alcance ártico 2/2 · Mordedura helada 1/1 · Dedos de Escarcha 1/2",
        "Amplía el Sweet Spot de Cono de frío y reinicia Nova, Cono y Bloqueo en emergencias."
      ],
      [
        "33–36",
        "Fragmentos de hielo 5/5 · Cono de frío mejorado 3/3",
        "Doble daño crítico (+100 %) y +35 % daño base en Cono de frío."
      ],
      [
        "37–40",
        "Canalización de Escarcha 3/3 · Barrera de hielo 1/1",
        "Escudo obligatorio para pulls de 7–8+ enemigos sin cortes de casteo y +15 % daño Escarcha."
      ],
      [
        "41–60",
        "Arcano 19 pts (0/3 Ventisca) + Dedos de Escarcha 2/2 al 60",
        "Nunca se toca Ventisca. Recuperación 3/3, Concentración 5/5, Impacto 3/3 y Meditación 3/3."
      ]
    ],
    "rotation": [
      "Agrupación experta: corre en arco lateral (strafing con A/D), jamás camines hacia atrás con S para evitar ser aturdido; usa cercas/árboles para apilar (4–5 básico, 7–8+ avanzado). El Desarme no corta hechizos.",
      "Desgaste (100 % → 45–50 % HP): gira alrededor del grupo lanzando Deflagración Arcana mirando el indicador verde de 14 yd de GuideMMO.",
      "Combo Explosivo (Sweet Spot): Nova de Escarcha → colócate dentro del cono pero fuera del melé → lanza Fogonazo y pulsa continuamente Cono de frío antes de terminar el casteo para que ambos peguen con +50 % crítico de Trizar.",
      "Emergencia: doble toque de Bloqueo de hielo (/cancelaura + /cast) + Mordedura helada para reiniciar Nova y Cono."
    ],
    "spots": [
      [
        "1–13",
        "Durotar → Los Baldíos",
        "Valle de los Retos → Sen'jin → Cerrotajo (misiones rápidas + varitas 5 y 13)"
      ],
      [
        "14–25",
        "Los Baldíos / Páramos de Poniente",
        "Leones/zancudas en El Cruce; o cruzar a Páramos de Poniente (PvE o con cuidado en PvP)"
      ],
      [
        "22–30",
        "Laderas de Trabalomas",
        "Campos de Trabalomas (granjeros humanos cuerpo a cuerpo, pulls de 6–8+)"
      ],
      [
        "30–35",
        "Tierras Altas de Arathi / Alterac",
        "Granja de Dabyrie / Go'Shek (espacio abierto ideal) / Alterac"
      ],
      [
        "35–40",
        "Marjal Revolcafango",
        "Costa Temor: playa abierta y chozas con varita (bórralos desde el 50 % antes de que huyan al 15 %)"
      ],
      [
        "40–46",
        "Pantano de las Penas / Tanaris",
        "Campamentos cuerpo a cuerpo y Cala del Aparejo Perdido (piratas)"
      ],
      [
        "43–52",
        "Tanaris / Cráter de Un'Goro",
        "Campamentos Wastewander y bestias (sin límite horario de mazmorras)"
      ],
      [
        "50–60",
        "Tierras de la Peste del Oeste",
        "Colina del Pesar y campamentos de no-muertos (no huyen a poca vida)"
      ]
    ],
    "maps": [
      {
        "title": "Durotar (Nv. 1–13 · Arranque Trol)",
        "titleEn": "Durotar (Lvl 1–13 · Troll Start)",
        "src": "assets/mapas/durotar_marcado.jpg"
      },
      {
        "title": "Los Baldíos (Nv. 14–23)",
        "titleEn": "The Barrens (Lvl 14–23)",
        "src": "assets/mapas/barrens_marcado.jpg"
      },
      {
        "title": "Laderas de Trabalomas (Nv. 22–30)",
        "titleEn": "Hillsbrad Foothills (Lvl 22–30)",
        "src": "assets/mapas/hillsbrad_marcado.jpg"
      },
      {
        "title": "Tierras Altas de Arathi (Nv. 30–35)",
        "titleEn": "Arathi Highlands (Lvl 30–35)",
        "src": "assets/mapas/arathi_marcado.jpg"
      },
      {
        "title": "Marjal Revolcafango (Nv. 35–40)",
        "titleEn": "Dustwallow Marsh (Lvl 35–40)",
        "src": "assets/mapas/dustwallow_marcado.jpg"
      },
      {
        "title": "Tanaris y Zul'Farrak (Nv. 40–50)",
        "titleEn": "Tanaris & Zul'Farrak (Lvl 40–50)",
        "src": "assets/mapas/tanaris_marcado.jpg"
      },
      {
        "title": "Tierras de la Peste del Oeste (Nv. 50–60)",
        "titleEn": "Western Plaguelands (Lvl 50–60)",
        "src": "assets/mapas/wpl_marcado.jpg"
      }
    ],
    "gear": [
      "SIEMPRE Aguante + Intelecto («del Águila») en armadura y bastón + 4 Parches de armadura gruesa (+24 Armadura y +3 Aguante c/u). Al Nv. 35 llegas a ~3.010 HP / 3.198 Maná.",
      "Por qué NO buscar Poder con hechizos en ropa: escalan bajo los instantáneos en AoE, pierdes ~1.000 HP, armadura de Recuperación Arcana y maná. El daño plano sale de Aceite de zahorí menor + Imbuir escarcha + Elixir Arcano.",
      "Consumibles de Forever: Elixir de defensa (+250 Armadura 1 h, se acumula), Pergamino de familiar gato (Nv. 25, +12 Intelecto 1 h; antes Rata Nv. 5 / Rana Nv. 16), Pergamino de imbuir escarcha (+8 daño Escarcha 1 h encima del Aceite zahorí), Equipo de primeros auxilios + Hoguera básica (+14–20 Aguante 2 h). Pro Tip si sobra oro y tienes buen arma azul: Encantar arma: Revelación."
    ],
    "gold": [
      "Entrena SOLO: Nova de Escarcha, Deflagración Arcana, Fogonazo, Cono de frío, Armadura de hielo, Barrera de hielo, Intelecto Arcano, Agua y Traslación.",
      "Prohibido gastar un cobre en: Ventisca, Bola de Fuego, Misiles Arcanos ni Custodias de daño (asegura tu reset al 26 y montura al 40).",
      "Desde el Nv. 28 lleva siempre Pociones de vida + Pociones de maná + Ágata de maná (no comparten enfriamiento entre sí)."
    ],
    "professions": [
      "Primeros auxilios OBLIGATORIO: te curas el 50 % de la vida en 6 s entre pulls y desbloqueas en Acampada para novatos el juguete Equipo de primeros auxilios (junto a Hoguera básica = +14–20 Aguante por 2 h).",
      "Sastrería + Encantamiento o Desuello + Herboristería para sacar oro rápido en subasta."
    ],
    "macros": [
      {
        "name": "Bloqueo de hielo (doble toque entrar/salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Ráfaga Trol AoE (Iracundia + Fogonazo)",
        "code": "#showtooltip Fogonazo\n/cast Iracundia\n/cast Fogonazo",
        "nameEn": "Troll AoE Burst (Berserking + Flamestrike)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida (cortar casteo)",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova (stopcasting)"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP)"
      }
    ],
    "spec": "Farm AoE Sin Ventisca",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar acelera cada Fogonazo y Cono de frío en pulls grandes y suma daño extra contra bestias.",
    "bestPveReasonEn": "Berserking speeds up every Flamestrike and Cone of Cold in big pulls plus bonus Beast damage.",
    "titleEn": "Troll AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Ultimate open-world 1–60 AoE farm guide WITHOUT Blizzard: Arcane 10–25 + mandatory respec at level 26, Flamestrike + Cone of Cold Shatter combo, Forever 1h consumables, Revelations Pro Tip, and 9 key addons."
  },
  {
    "id": "orco-guerrero-proteccion",
    "title": "Orco Guerrero Protección (1–60)",
    "clase": "Guerrero",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Tanque indestructible para mazmorras y misiones en Forever: ira normalizada, Maestría táctica de base al 14, Vanguardia al 28, Embate con escudo y mejoras de Armas/Furia del 15 dic.",
    "hotfixes": [
      "Mant. 15 dic + 14 dic: Golpe con lanza pasa a GENERAR 15 de ira y pega extra contra absorciones físicas; Golpe mortal sube a 150 % de daño de arma y Enfurecer se rehace (30 % tras cualquier golpe / 100 % tras crítico). Además, el botín de bandas Fase 1 recibe rework retroactivo el 14 dic.",
      "Hotfix 1–11 dic: Aguante sube a 15 salud/punto (sobre 20), +25 % vendas/comida/pociones, elixires de 30 min pasan a durar 1 hora, Desvío en brazales/collar sube a +5 Defensa (9 dic) y world buffs dejan de cubrir zonas 1–20.",
      "Ira normalizada por velocidad de arma; Maestría táctica de base al 14; Ataque de la victoria cura un 10 % tras cada muerte desde el 20."
    ],
    "roadmap": [
      "Nv 1–9 (Valle de los Retos): Golpe heroico y Grito de guerra al 1; Embestir y Desgarrar al 4; Trueno al 6; Seccionar al 8. Usa escudo desde ya.",
      "Nv 10–15: Actitud defensiva, Irritar, Hender armadura y Sanguinario al 10. Revancha y Maestría táctica al 14.",
      "Nv 16–20: Bloquear con escudo al 16 y paso definitivo a Actitud defensiva. Ataque de la victoria, Mellar y Represalias al 20.",
      "Nv 21–30: Vanguardia al 28 (Embestir sin salir de Actitud defensiva) y Muro de escudo al 28. Actitud rabiosa al 30.",
      "Nv 31–60: Golpe de concusión (33), Ira enfocada, Bastión y Embate con escudo al 43. Misiones 48+ dan oro."
    ],
    "talents": [
      [
        "10–12",
        "Desgarrar mejorado 3/3 (Armas)",
        "En Forever Desgarrar escala con Poder de Ataque y puede ser crítico: tu mejor daño 10–15."
      ],
      [
        "13–17",
        "Especialización en escudos 5/5",
        "Más bloqueo y +5 de ira cada vez que bloqueas."
      ],
      [
        "18–20",
        "Revancha mejorada 3/3",
        "+60 % de daño en Revancha: pasa a ser tu golpe principal."
      ],
      [
        "21–22",
        "Trueno mejorado 2/3",
        "Trueno cuesta menos ira y ralentiza ataques 20 %."
      ],
      [
        "23–24",
        "Maestro de defensa 2/2",
        "+5 de ira cuando esquivas o paras con escudo."
      ],
      [
        "25–27",
        "Última posición 1/1 + Hender armadura mejorado 2/3",
        "Salvavidas de emergencia y menor costo de ira en Hender."
      ],
      [
        "28",
        "Vanguardia 1/1",
        "Permite usar Embestir directamente en Actitud defensiva."
      ],
      [
        "29–32",
        "Anticipación / Muro de escudo mejorado",
        "Más defensa y duración de Muro de escudo."
      ],
      [
        "33",
        "Golpe de concusión 1/1",
        "Aturdimiento de 5 s y requisito de Embate con escudo."
      ],
      [
        "34–42",
        "Ira enfocada + Bastión + Anticipación",
        "Reduce el costo de ira de todas tus habilidades y sube el valor de bloqueo."
      ],
      [
        "43",
        "Embate con escudo 1/1",
        "Daño + valor de bloqueo y altísima amenaza cada 6 s."
      ],
      [
        "44–60",
        "Desafío + Crueldad 5/5 (Furia) + Voluntad férrea",
        "+5 % de crítico cuerpo a cuerpo y cierre de 43 Prot / 5 Furia / 3 Armas."
      ]
    ],
    "rotation": [
      "Nv 1–15: Embestir (Actitud de batalla) → Desgarrar si vive 9 s+ → Golpe heroico con ira sobrante (Trueno con 2+ enemigos).",
      "Nv 16+: Entra con Embestir (desde el 28 directo en Actitud defensiva) → Bloquear con escudo en cada cooldown (fuera del GCD).",
      "Usa Revancha cada vez que se ilumine; Trueno y Grito desmoralizador en enemigos duros o grupos de 2–4.",
      "Desde el 43: Embate con escudo cada 6 s antes que Hender armadura; remata con Golpe heroico (<50 % vida) y Ataque de la victoria tras cada muerte."
    ],
    "spots": [
      [
        "1–10",
        "Durotar",
        "Valle de los Retos → Cerrotajo"
      ],
      [
        "10–20",
        "Los Baldíos / Argénteos",
        "Misiones + Sima Ígnea (13–18) y Cuevas de los Lamentos"
      ],
      [
        "20–30",
        "Sierra Espolón / Vallefresno / Trabalomas",
        "Colmillo Oscuro (~22) y Brazanegra (23–25)"
      ],
      [
        "30–40",
        "Mil Agujas / Desolace / Arathi / Tuercespina",
        "Misiones y tanquear mazmorras por armas"
      ],
      [
        "40–50",
        "Tanaris / Feralas / Tierras del Interior",
        "Zul'Farrak y misiones de ruta"
      ],
      [
        "50–60",
        "Un'Goro / Frondavil / Tierras de la Peste",
        "Misiones 48+ (dan oro) y mazmorras de nivel alto"
      ]
    ],
    "gear": [
      "Protección: Aguante primero (más curación con Ataque de la victoria) → Fuerza → Agilidad. El escudo importa tanto como el arma.",
      "Arma rápida (1,3–1,7 vel.) con piedra de afilar siempre puesta: la ira está normalizada.",
      "Armas clave: Cruel Barb (17–20), Wingblade (18–22), Whirlwind Axe (30–36), Ravager (38–45)."
    ],
    "gold": [
      "Compra siempre: Revancha, Trueno, Hender armadura, Embate con escudo, Grito de guerra y Desgarrar.",
      "Solo rango 1 en Protección: Abrumar, Ejecutar, Mellar, Embate, Seccionar y Falsa arremetida."
    ],
    "professions": [
      "Minería + Herrería (piedras de afilar/peso siempre activas) o Desuello al inicio para financiar habilidades y bolsas.",
      "Primeros auxilios, Pesca y Cocina al día: vendas y comida gratis entre pulls."
    ],
    "macros": [
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Grito de guerra solo si falta",
        "code": "#showtooltip\n/cast [nobuff:Grito de guerra] Grito de guerra",
        "nameEn": "Battle Shout only if missing"
      },
      {
        "name": "Irritar con el ratón encima",
        "code": "#showtooltip\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt"
      },
      {
        "name": "Furia sangrienta + Revancha",
        "code": "#showtooltip Revancha\n/cast Furia sangrienta\n/cast Revancha",
        "nameEn": "Blood Fury + Revenge"
      }
    ],
    "spec": "Protección (Tanque)",
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) evita que te frenen cargando banderas o defendiendo nodos.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) keeps you moving when carrying flags or holding nodes.",
    "isBestPick": false,
    "titleEn": "Orc Protection Warrior (1–60)",
    "summaryEn": "Unbreakable dungeon and leveling tank in Forever: normalized rage, baseline Tactical Mastery at 14, Vanguard at 28, Shield Slam, and Dec 15 Arms/Fury buffs."
  },
  {
    "id": "orco-cazador-bm",
    "isBestPick": true,
    "bestReason": "Comandar (+5 % daño de mascota) y Furia sangrienta convierten al Orco en el rey del BM.",
    "bestReasonEn": "Command (+5% pet damage) and Blood Fury make Orc the clear king of BM Hunters.",
    "title": "Orco Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentPreset": "cazador-bm",
    "summary": "La clase más rápida y cómoda para subir en solitario: mascota con Furia sangrienta y Ordenar, Invocar halcón, crítico de mascota corregido y ajustes del 4–10 dic.",
    "hotfixes": [
      "Hotfix 4–10 dic: recortes de ráfaga en JcJ (Disparo Arcano −30 %, Salva con 30 s de CD, Lobo solitario 15 %, Halcones −25 %, Patada de zancudo comparte CD con Puntería/Multidisparo) y corrección a Trampa explosiva / Trampa de escarcha (10 dic).",
      "Hotfix 1–11 dic: Aguante sube a 15 de salud por punto (sobre 20), +25 % comida/vendas/pociones, elixires duran 1 hora (11 dic) y +20 % daño enemigo en mundo abierto (vigila Aliviar mascota en pulls dobles).",
      "Hotfix 25 nov: corregido el crítico cuerpo a cuerpo de mascotas; vida de mascotas al 115 % (10 nov) y Tiro Arcano / Invocar halcón al 11 % de maná base."
    ],
    "roadmap": [
      "Nv 1–9 (Valle de los Retos): sube rápido hasta el 10 sin mascota.",
      "Nv 10 (Cerrotajo → Orgrimmar): cadena de Domar la bestia (Zancudo, Cangrejo, Escórpido) y doma un Jabalí o Ave rapaz.",
      "Nv 16–25: desbloqueas Aspecto del guepardo (20) e Invocar halcón (~25), manteniendo hasta 2 halcones activos en peleas largas.",
      "Nv 40–60: Cólera de las bestias (40) + ahorro de oro en rangos innecesarios."
    ],
    "talents": [
      [
        "10–14",
        "Aspectos mortales 5/5 (Dominio de Bestias)",
        "Procs de +30 % velocidad de ataque con Aspecto del halcón."
      ],
      [
        "15–16",
        "Fuego enfocado 2/2",
        "Más daño para ti y tu mascota mientras está activa."
      ],
      [
        "17–19",
        "Adiestramiento de resistencia / Revivir mejorado 3/3",
        "Más salud y armadura para la mascota."
      ],
      [
        "20",
        "Presteza bestial 1/1",
        "Tu mascota corre más rápido y llega primero al objetivo."
      ],
      [
        "21–22",
        "Encontrar camino 2/2",
        "+36 % de velocidad total con Aspecto del guepardo."
      ],
      [
        "23–28",
        "Furia desatada 5/5 + Invocar halcón 1/1",
        "+20 % daño de mascota y halcones (+80 % daño desde el 10 nov)."
      ],
      [
        "29–35",
        "Ferocidad 5/5 + Disciplina de las bestias 2/2",
        "Crítico de mascota y regeneración de maná mientras lanzas."
      ],
      [
        "36–40",
        "Frenesí 3/5 + Intimidación 1/1 + Cólera de las bestias 1/1",
        "Aturdimiento de 3 s y +50 % daño de mascota por 18 s."
      ],
      [
        "41–60",
        "Puntería (20 pts): Ataques letales 5/5 → Puntería cuidadosa 5/5 → Golpes mortales 5/5",
        "+5 % crítico, Poder de Ataque por Intelecto y daño crítico a distancia."
      ]
    ],
    "rotation": [
      "Abre con la macro 1 (mascota + auto-disparo). No gastes Marca del cazador en mobs normales; resérvala para élites y jefes.",
      "Picadura de serpiente tras el primer auto-disparo; en peleas largas mantén 2 halcones con Invocar halcón (o Tiro Arcano en mobs cortos).",
      "El auto-disparo pide 0,5 s quieto antes de salir: muévete justo después de cada disparo.",
      "Vigila la vida de la mascota (115 % desde el 10 nov): tira Aliviar mascota antes de que baje de la mitad."
    ],
    "spots": [
      [
        "1–10",
        "Durotar",
        "Valle de los Retos → Cerrotajo (domar bestia al 10)"
      ],
      [
        "10–25",
        "Los Baldíos → Sierra Espolón",
        "Rutas continuas de bestias sin cruzar continentes"
      ],
      [
        "25–40",
        "Vallefresno → Mil Agujas → Tuercespina",
        "Misiones de Hemet Nesingwary (33–38) para armas top"
      ],
      [
        "40–60",
        "Tanaris → Un'Goro → Tierras de la Peste",
        "Misiones 48+ para oro de montura y equipo"
      ]
    ],
    "gear": [
      "Agilidad → Poder de Ataque a distancia → Intelecto (con Puntería cuidadosa da Poder de Ataque) → Aguante.",
      "Carcajes actualizados (10, 25, 30, 40) y flechas veloces en subasta (ya no se ligan al recogerlas)."
    ],
    "gold": [
      "Compra siempre: Aspecto del halcón, Picadura de serpiente, Multidisparo, Aliviar mascota, Tiro Arcano, Guepardo (20), Fuego rápido (26), Fingir muerte (30).",
      "Solo rango 1: Cortar alas, Trampa congelante (nv. 20 y 40).",
      "No compres: Mordedura de mangosta, Picadura de escorpión/víbora, Separación, Trampas de fuego, Ojo de la bestia ni Descarga (Volley)."
    ],
    "professions": [
      "Desuello + Herboristería (o Minería): vendes cuero ligero/medio al NPC y cuero pesado/hierbas en subasta.",
      "Cocina + Primeros auxilios: comida gratis para la mascota y vendas para no gastar maná."
    ],
    "macros": [
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón y ordenar ataque",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk & pet attack"
      },
      {
        "name": "Ráfaga de poder (Furia + Cólera + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Furia sangrienta\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Power Burst (Blood Fury + Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Reinicio de combate (Fingir muerte)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Combat reset (Feign Death)"
      }
    ],
    "spec": "Dominio de Bestias",
    "talentClass": "Cazador",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Comandar (+5 % daño de mascota) y Furia sangrienta convierten al Orco en el rey del BM.",
    "bestPveReasonEn": "Command (+5% pet damage) and Blood Fury make Orc the clear king of BM Hunters.",
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) impide que te frenen mientras Cólera de las bestias presiona.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) keeps you moving while Bestial Wrath shreds targets.",
    "titleEn": "Orc Beast Mastery Hunter (1–60)",
    "summaryEn": "Fastest and smoothest solo leveler: pet with Blood Fury and Command, Summon Hawk, fixed pet crit scaling, and Dec 4–10 tuning."
  },
  {
    "id": "nomuerto-paladin-ret",
    "isBestPick": true,
    "bestReason": "Única raza Paladín en Horda: Voluntad de los Renegados evita perder tiempo en miedos.",
    "bestReasonEn": "Only Horde Paladin race: Will of the Forsaken prevents uptime loss to fears.",
    "title": "No-Muerto Paladín Retribución (1–60)",
    "clase": "Paladín",
    "raza": "No-Muerto",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "1yxXp1mFdrs",
    "talentPreset": "paladin-ret",
    "summary": "Paladín Retribución en la Horda (exclusivo de Forever): Sentencia sin gastar sello, Sello de orden + Arrepentimiento, Exorcismo crítico y mejoras de Protección/Sagrado (7–15 dic).",
    "hotfixes": [
      "Hotfix 3–15 dic: Furia recta sube su amenaza al 80 % en Protección (7 dic); Choque Sagrado +100 %, Juramento de luz sin maná hasta 600 y mejoras a Destello/Infusión de luz en Sagrado (15 dic); La misiva sangrienta recuperable en Theramore (9 dic).",
      "Hotfix 1–11 dic: Toque de la tumba ya no rompe Arrepentimiento ni CC; Aguante a 15 salud/punto, +25 % consumibles, elixires duran 1 hora (11 dic) y world buffs llegan a Entrañas y las 6 capitales (9 dic).",
      "Hotfix 25 nov: Exorcismo hace crítico y Sentencia no consume el sello en Forever."
    ],
    "roadmap": [
      "Nv 1–10 (Claros de Tirisfal): Sello de rectitud (1), Sentencia (4), Golpe Sagrado (6). Canibalizar te ahorra comida y bebida.",
      "Nv 20–22: Consagración, Exorcismo, Bendición de los Reyes, Búsqueda de justicia (20–21) y Sello de orden (22).",
      "Nv 28–40: Enjuiciador Sagrado (28), Arrepentimiento (33), Escudo divino (34), Cólera desellada y montura gratis al 40.",
      "Nv 44–60: Martillo de cólera (44) para rematar y Campeón de la Luz (Intelecto → daño con hechizos)."
    ],
    "talents": [
      [
        "10–14",
        "Desvío 5/5",
        "+5 % parada para recibir menos daño peleando solo."
      ],
      [
        "15–17",
        "Convicción 3/3",
        "Más crítico con hechizos y ataques (activa Venganza)."
      ],
      [
        "18–19",
        "Sentencia mejorada 2/2",
        "−2 s de reutilización de Sentencia."
      ],
      [
        "20–21",
        "Búsqueda de justicia 2/2",
        "Más velocidad a pie y en montura."
      ],
      [
        "22",
        "Sello de orden 1/1",
        "Sello principal con arma lenta (3.3+): doble daño al sentenciar objetivos incapacitados."
      ],
      [
        "23–29",
        "Sentencia santificada 3/3 + Esp. armas 2M 3/3 + Enjuiciador Sagrado 1/1",
        "Devuelve maná al sentenciar, +6 % daño 2M y +20 % a Golpe Sagrado."
      ],
      [
        "30–33",
        "Venganza 3/3 + Arrepentimiento 1/1",
        "+daño físico y Sagrado tras críticos; Arrepentimiento para doble Sentencia."
      ],
      [
        "34–40",
        "Oración 1/5 + Campeón de la Luz 5/5 + Cólera desellada 1/1",
        "Intelecto da daño con hechizos y guardas copias de sello."
      ],
      [
        "41–60",
        "Sagrado (12 pts): Fuerza divina 5/5, Reverencia 2/2, Sellos mejorados 5/5 · Prot (8 pts): Intelecto divino 5/5, Precisión 3/3",
        "Cierre de 12 Sagrado / 8 Prot / 31 Reprensión."
      ]
    ],
    "rotation": [
      "Mantén Aura de devoción (o Castigo en grupo) y Bendición del poderío / de los Reyes (20+).",
      "Nv 1–21: Sello de rectitud siempre activo + Sentencia + Golpe Sagrado en cada cooldown.",
      "Nv 22+: En enemigos duros abre con Sello del Cruzado → Sentencia → cambia a Sello de orden. Usa Martillo de justicia o Arrepentimiento justo antes de sentenciar para pegar el doble.",
      "Usa Exorcismo contra no-muertos/demonios, Consagración solo con 3–4 mobs y Martillo de cólera (<20 % vida) desde el 44."
    ],
    "spots": [
      [
        "38–39",
        "Tierras Altas de Arathi",
        "Exiliados de trueno, fuego y agua (amuletos y elementales)"
      ],
      [
        "37–40",
        "Tierras Inhóspitas",
        "Elementales de roca (Tierra elemental)"
      ],
      [
        "40–44",
        "Feralas",
        "Ogros Gordunni y aulladores Dientelargo (tela y carne)"
      ],
      [
        "41–47",
        "Tanaris / Tierras del Interior",
        "Rocs y lechúcicos (Huevos gigantes y plumas)"
      ],
      [
        "48+",
        "Misiones 48+",
        "Entrégalas al momento porque dan oro directo"
      ]
    ],
    "gear": [
      "Arma de dos manos lenta (3.3+ velocidad) para Sello de orden; o rápida con poder con hechizos usando Sello de rectitud.",
      "Fuerza + Aguante + Espíritu; desde el 35–40 el Intelecto sube muchísimo con Campeón de la Luz.",
      "Armas clave: Hacha de Orgrimmar (Sima Ígnea), Forsaken Greataxe (Lordaeron), Wolfsbane (misión 20), Manual Crowd Pummeler (Gnomeregan)."
    ],
    "gold": [
      "Compra siempre: Sello de rectitud, Golpe Sagrado, Consagración, Exorcismo, Martillo de cólera, Bendiciones.",
      "Rango 1 basta: Martillo de justicia, Protección divina, Escudo divino, Sello del Cruzado.",
      "No compres mientras subes: Sello de justicia/luz/sabiduría/furia, Cólera sagrada, Intervención divina ni auras de resistencia 2+."
    ],
    "professions": [
      "Desuello + Minería o Herboristería (oro constante con grupos de bestias en Consagración).",
      "Herrería si quieres fabricar el casco Crusader's Silvered Chain Helm al 20."
    ],
    "macros": [
      {
        "name": "Arrepentimiento + Sentencia (doble daño)",
        "code": "#showtooltip Arrepentimiento\n/cast Arrepentimiento\n/cast Sentencia",
        "nameEn": "Repentance + Judgement (double damage)"
      },
      {
        "name": "Golpe Sagrado con ataque automático",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike with Auto Attack"
      },
      {
        "name": "Aturdir + Sentencia",
        "code": "#showtooltip Martillo de justicia\n/cast Martillo de justicia\n/cast Sentencia",
        "nameEn": "Stun + Judgement"
      },
      {
        "name": "Bendición de Protección a ti (pánico)",
        "code": "#showtooltip Bendición de Protección\n/cast [@player] Bendición de Protección",
        "nameEn": "Self Blessing of Protection (panic)"
      }
    ],
    "spec": "Retribución (DPS)",
    "talentClass": "Paladín",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Paladín en Horda: Voluntad de los Renegados evita perder tiempo en miedos.",
    "bestPveReasonEn": "Only Horde Paladin race: Will of the Forsaken prevents uptime loss to fears.",
    "bestPvpReason": "Voluntad de los Renegados te mantiene encima de Brujos y Sacerdotes sin gastar Pompa.",
    "bestPvpReasonEn": "Will of the Forsaken keeps pressure on Warlocks and Priests without burning Bubble.",
    "titleEn": "Undead Retribution Paladin (1–60)",
    "summaryEn": "Horde Retribution Paladin (Forever exclusive): seal-keeping Judgement, Seal of Command + Repentance, Exorcism crits, and Dec 7–15 Protection/Holy buffs."
  },
  {
    "id": "enano-chaman-mejora",
    "isBestPick": true,
    "bestReason": "Única raza Chamán en Alianza: Forma de piedra limpia sangrados y venenos en cada combate.",
    "bestReasonEn": "Only Alliance Shaman race: Stoneform clears bleeds and poisons in every fight.",
    "title": "Enano Chamán Mejora (1–60)",
    "clase": "Chamán",
    "raza": "Enano",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": "uk3c1-CjHsk",
    "talentPreset": "chaman-mejora",
    "summary": "Chamán en la Alianza (nuevo en Forever): sin twisting de tótems, Golpe de tormenta al 25 (8 s CD), Arma Viento Furioso al 30 y nuevos buffs a Arma vorágine y Restauración (7–15 dic).",
    "hotfixes": [
      "Hotfix 7–15 dic: Arma vorágine ahora suma hasta +9 % de golpe con hechizos y +15 % de daño en Descarga de relámpagos a 5 cargas (7 dic); Llamada del trueno −50 % maná en Elemental; y Mareas vivas baja a 8 s CD +50 % Sanación en cadena en Restauración (15 dic).",
      "Hotfix 1–11 dic: corregido Tótem Viento Furioso (ahora da bien su poder de ataque), Aguante a 15 salud/punto, consumibles +25 % y elixires de 30 min pasan a durar 1 hora (11 dic).",
      "Tótem Viento Furioso es un aura de grupo (sin twisting) y se activa con habilidades cuerpo a cuerpo de mano principal."
    ],
    "roadmap": [
      "Nv 1–9 (Dun Morogh): Descarga de relámpagos + Choque de tierra (4) + Escudo de relámpagos (8). Misión de Tótem de Tierra al 4 en Yunquemar.",
      "Nv 10–19: Misión de Tótem de Fuego al 10; Arma lengua de Fuego / Comerrocas; Nova de Fuego al 12.",
      "Nv 20–29: Lobo fantasmal y Llamada del Agua (20); Golpe de tormenta al 25 (8 s CD).",
      "Nv 30–60: Arma tótem Viento Furioso y Tótem de Aire al 30; Arma vorágine y cierre con Elemental/Restauración."
    ],
    "talents": [
      [
        "10–14",
        "Golpes de trueno 5/5 (Mejora)",
        "+5 % crítico cuerpo a cuerpo y con hechizos."
      ],
      [
        "15–19",
        "Lobo fantasmal mejorado + Maña mental / Escudos mejorados",
        "Movilidad instantánea y conversión de Intelecto a poder."
      ],
      [
        "20–25",
        "Golpe de tormenta 1/1 + Presura mental + Armas de espíritu",
        "Tu golpe principal cada 8 s y paradas cuerpo a cuerpo."
      ],
      [
        "26–35",
        "Arma vorágine 5/5 + Ira del clarividente",
        "Descargas de relámpagos instantáneas a 5 cargas y +30 % velocidad de ataque."
      ],
      [
        "36–60",
        "26 Mejora / 8 Restauración / 17 Elemental",
        "Enfoque de las mareas (+5 % golpe) + Concusión y Llamada de la llama."
      ]
    ],
    "rotation": [
      "Mantén siempre arma imbuida (Comerrocas o Lengua de Fuego del 1–29; Viento Furioso desde el 30) y Escudo de relámpagos.",
      "Pon Tótem abrasador antes de entrar en cuerpo a cuerpo (y Tótem Fuerza de la tierra solo en peleas largas).",
      "Nv 25+: Golpe de tormenta cada vez que esté listo → Descarga de relámpagos a 5 cargas de Arma vorágine → Choque de tierra/llamas.",
      "Usa Regreso totémico al moverte de zona para recuperar el 25 % del maná."
    ],
    "spots": [
      [
        "38–39",
        "Tierras Altas de Arathi",
        "Exiliados (amuletos y elementales)"
      ],
      [
        "37–40",
        "Tierras Inhóspitas",
        "Elementales de roca"
      ],
      [
        "40–44",
        "Feralas",
        "Ogros Gordunni y Dientelargo"
      ],
      [
        "41–47",
        "Tanaris / Tierras del Interior",
        "Rocs y lechúcicos (Huevos gigantes, +5 % Caza mayor)"
      ],
      [
        "48+",
        "Misiones 48+",
        "Entregar al instante por oro directo"
      ]
    ],
    "gear": [
      "Fuerza → Agilidad → Aguante → Intelecto (escala con Maña mental / Presura mental).",
      "Buscar tesoro del Enano marca cofres en el minimapa para oro extra."
    ],
    "gold": [
      "Compra siempre: Descarga de relámpagos, Choques de tierra/llamas, Escudo de relámpagos, Armas imbuidas, Golpe de tormenta, Ondas de curación.",
      "Evita comprar rangos altos de Cadena de relámpagos o tótems situacionales mientras subes."
    ],
    "professions": [
      "Desuello + Minería o Herboristería para financiar habilidades y montura al 40.",
      "Primeros auxilios + Cocina para reducir paradas."
    ],
    "macros": [
      {
        "name": "Interrumpir con Choque de tierra",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Earth Shock interrupt"
      },
      {
        "name": "Choque de llamas en varios objetivos",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Multi-target Flame Shock"
      },
      {
        "name": "Curar aliado con el cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover ally heal"
      },
      {
        "name": "Golpe de tormenta con ataque automático",
        "code": "#showtooltip Golpe de tormenta\n/startattack\n/cast Golpe de tormenta",
        "nameEn": "Stormstrike with Auto Attack"
      }
    ],
    "spec": "Mejora (DPS)",
    "talentClass": "Chamán",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Chamán en Alianza: Forma de piedra limpia sangrados y venenos en cada combate.",
    "bestPveReasonEn": "Only Alliance Shaman race: Stoneform clears bleeds and poisons in every fight.",
    "bestPvpReason": "Forma de piedra (−10 % daño físico 8 s) neutraliza aperturas de Pícaros y Guerreros.",
    "bestPvpReasonEn": "Stoneform (-10% physical damage for 8s) blunts Rogue and Warrior openers.",
    "titleEn": "Dwarf Enhancement Shaman (1–60)",
    "summaryEn": "Alliance Shaman (new in Forever): no totem twisting, Stormstrike at 25 (8s CD), Windfury Weapon at 30, and Dec 7–15 buffs to Maelstrom Weapon and Restoration."
  },
  {
    "id": "orco-brujo-afliccion",
    "isBestPick": true,
    "bestReason": "Comandar (+5 % daño de mascota) mejora tu Diablillo, Manáfago y Súcubo durante todo el 1–60.",
    "bestReasonEn": "Command (+5% pet damage) boosts Imp, Felhunter and Succubus output from 1 to 60.",
    "title": "Orco Brujo Aflicción (1–60)",
    "clase": "Brujo",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentPreset": "brujo-afliccion",
    "summary": "Drain-tank inmortal con 3 DoTs (Corrupción, Terror de agonía, Succionar vida), Arruinar acelerando el daño periódico al doble y Drenar vida reforzado en rangos bajos (11 dic).",
    "hotfixes": [
      "Hotfix 11 dic: Drenar vida rangos 1–5 aumenta entre +9 % y +20 % su curación/daño base para subir más cómodo frente al nuevo Aguante; además, los elixires de 30 min pasan a durar 1 hora completa y los Frascos bajan ~33 % su costo.",
      "Hotfix 1 dic: corregido crítico de Súcubo/Íncubo, Arruinar ya no se mete solo en la barra, Sacrificio demoníaco no se pierde al reloguear, Terror de caos arreglado + Aguante a 15 salud/punto y +25 % consumibles.",
      "Arruinar (10 nov) acelera al doble Corrupción, Succionar vida y Terror de agonía durante 6 s; mascotas con +15 % vida base."
    ],
    "roadmap": [
      "Nv 1–9 (Valle de los Retos): Inmolar + varita y cadena del Diablillo al 3–4; Corrupción (4), Transfusión de vida (6), Terror de agonía (8).",
      "Nv 10–19: Abisario al 10, Drenar alma rango 1 (Cosecha de almas) y Corrupción instantánea al 14.",
      "Nv 20–39: Súcubo en exteriores (Látigo doloroso) y Abisario en cuevas. Succionar vida al 30 (completa los 3 hechizos de Succión de alma).",
      "Nv 40–60: Arruinar (40) + misión del Corcel vil (incluye equitación)."
    ],
    "talents": [
      [
        "10–14",
        "Corrupción mejorada 5/5",
        "Corrupción instantánea y +10 % de daño."
      ],
      [
        "15–16",
        "Cosecha de almas 2/2",
        "Matar con Drenar alma da +100 % de regeneración de maná 10 s."
      ],
      [
        "17–19",
        "Drenajes mejorados 3/3",
        "+20 % a Drenar vida, Drenar alma y Drenar maná."
      ],
      [
        "20–24",
        "Concentración vil 3/3 + Alcance macabro 2/2",
        "70 % menos pérdida de casteo en drenados/Arruinar y +20 % alcance."
      ],
      [
        "25–29",
        "Ocaso 2/2 + Pandemia 3/3",
        "Descargas de las Sombras instantáneas y +100 % bono crítico de DoTs."
      ],
      [
        "30–33",
        "Succionar vida 1/1 + Succión de alma 3/3",
        "Hasta +36 % de daño con los 3 hechizos sobre el objetivo."
      ],
      [
        "34–40",
        "Transfusión mejorada 1/2 + Maestría de las Sombras 5/5 + Arruinar 1/1",
        "+10 % daño de Sombras y Arruinar al 40."
      ],
      [
        "41–47",
        "Poder profano 5/5 + Energías demoníacas 2/2 (Demonología)",
        "+10 % daño de demonios y se curan con tu daño."
      ],
      [
        "48–60",
        "Malevolencia 5/5 + Supresión 2/5 + Vitalidad vil 3/3 + Égida 2/2 + Sacrificio demoníaco 1/1",
        "Cierre de 38 Aflicción / 13 Demonología."
      ]
    ],
    "rotation": [
      "Nv 10–29: Envía al Abisario (macro 1) → Inmolar (solo hasta el 24–30) → Corrupción → Terror de agonía → varita + Drenar alma R1.",
      "Nv 30–39: Corrupción → Terror de agonía → Succionar vida → canaliza Drenar vida.",
      "Nv 40–60: Pon los 3 DoTs (macro 2 en un botón). Con vida/maná altos canaliza Arruinar (los 3 DoTs pegan el doble de rápido); con vida baja canaliza Drenar vida.",
      "Dos enemigos: pon tus hechizos en el primero y usa Miedo; pelea el segundo con tu demonio."
    ],
    "gear": [
      "Poder con hechizos → Aguante → Espíritu (escala con Transfusión de vida) → Intelecto.",
      "Varitas clave: Varita mágica menor (5) / superior (13), Cetro de lápida (18, Brazanegra)."
    ],
    "gold": [
      "Compra siempre: Corrupción, Terror de agonía, Succionar vida, Drenar vida, Transfusión de vida, Armadura demoníaca.",
      "Solo hasta rango 3: Inmolar (1, 10, 20). Solo rango 1: Drenar alma, Miedo, Cauce de salud, Maldición de debilidad.",
      "Grimorios solo esenciales: Pacto de sangre R1, Tormento, Sacrificio R1, Látigo doloroso."
    ],
    "professions": [
      "Desuello + Sastrería (bolsas y túnicas con la tela que sueltan los humanoides) + Primeros auxilios (Transfusión de vida + venda = 100 % al instante)."
    ],
    "macros": [
      {
        "name": "Abisario todo en uno",
        "code": "/cast [pet] Tormento; [nopet] Invocar a abisario\n/petattack [pet]",
        "nameEn": "All-in-one Voidwalker"
      },
      {
        "name": "Tus 3 hechizos + Arruinar en un botón",
        "code": "#showtooltip\n/petattack\n/castsequence reset=target Corrupción, Terror de agonía, Succionar vida, Arruinar",
        "nameEn": "Your 3 DoTs + Blight in 1 button"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Ráfaga orca (Furia sangrienta + Arruinar)",
        "code": "#showtooltip Arruinar\n/cast Furia sangrienta\n/cast Arruinar",
        "nameEn": "Orc Burst (Blood Fury + Blight)"
      },
      {
        "name": "Súcubo todo en uno",
        "code": "#showtooltip\n/cast [nopet] Invocar a súcubo; [pet:Súcubo] Látigo doloroso\n/petattack [pet]",
        "nameEn": "All-in-one Succubus"
      }
    ],
    "spec": "Aflicción (DPS)",
    "talentClass": "Brujo",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Comandar (+5 % daño de mascota) mejora tu Diablillo, Manáfago y Súcubo durante todo el 1–60.",
    "bestPveReasonEn": "Command (+5% pet damage) boosts Imp, Felhunter and Succubus output from 1 to 60.",
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) y +5 % daño de mascota superan cualquier apertura de Pícaro.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) plus +5% pet damage shut down Rogue openers.",
    "titleEn": "Orc Affliction Warlock (1–60)",
    "summaryEn": "Immortal drain-tank with 3 DoTs (Corruption, Bane of Agony, Siphon Life), Blight doubling tick speed, and buffed low-rank Drain Life (Dec 11)."
  },
  {
    "id": "gnomo-mago-escarcha",
    "isBestPick": false,
    "title": "Gnomo Mago Escarcha (Alianza 1–60)",
    "clase": "Mago",
    "raza": "Gnomo",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Guía maestra para la Alianza con Lanza de hielo (+300 % contra congelados), granjeo en área, Barrera/Escudo mejorados en rangos bajos (11 dic) y rutas 1–60.",
    "hotfixes": [
      "Hotfix 4–11 dic: Barrera de hielo (R1–R3 +10–20 %), Escudo de maná (R1–R5 +8–20 %) y Resguardos (+15–30 %) suben en rangos bajos (11 dic); elixires pasan a 1 hora; Poder gélido es disipable en JcJ (4 dic); world buffs cubren Forjaz y Darnassus pero no zonas 1–20 (9 dic).",
      "Hotfix 1 dic: Dedos de Escarcha tira 1 vez por oleada de Ventisca (no por enemigo), corregidos Piroexplosión y Descarga de Pirofrío + Aguante a 15 salud/punto y +20 % daño en mundo abierto.",
      "Nova de Escarcha se rompe con Ventisca (13 nov); Lanza de hielo es talento de nivel 20 (8 s CD, +300 % daño a congelados)."
    ],
    "roadmap": [
      "Nv 1–9 (Dun Morogh): Bola de Fuego → Descarga de Escarcha (4) + varita al 5.",
      "Nv 10–19: Nova de Escarcha (10), Mordiescarcha 3/3 y Nova mejorada 2/2.",
      "Nv 20: Lanza de hielo (+300 % contra congelados), Traslación, Evocación y Ventisca.",
      "Nv 25–40: Trizar (25), Bloqueo de hielo (28), Dedos de Escarcha (30), Mordedura helada (32) y Barrera de hielo (40)."
    ],
    "talents": [
      [
        "10–14",
        "Descarga de Escarcha mejorada 5/5",
        "−0,5 s de lanzamiento."
      ],
      [
        "15–17",
        "Mordiescarcha 3/3",
        "15 % de congelar 5 s para abrir Lanzas de hielo."
      ],
      [
        "18–19",
        "Nova de Escarcha mejorada 2/2",
        "−4 s en Nova de Escarcha."
      ],
      [
        "20",
        "Lanza de hielo 1/1",
        "+300 % de daño instantáneo a congelados."
      ],
      [
        "21–24",
        "Canalización de Escarcha 3/3 + Ventisca mejorada 1/3",
        "−15 % maná y ralentización en área."
      ],
      [
        "25–28",
        "Trizar 3/3 + Bloqueo de hielo 1/1",
        "+50 % crítico a congelados y 10 s de inmunidad."
      ],
      [
        "29–32",
        "Escarcha permanente 1/3 + Dedos de Escarcha 2/2 + Mordedura helada 1/1",
        "Procs de Lanza de hielo sin Nova y reinicio de Escarcha."
      ],
      [
        "33–40",
        "Fragmentos 2/5 + Escalofrío del invierno 5/5 + Barrera de hielo 1/1",
        "Potencia Cono de frío y escudo con +15 % daño de Escarcha."
      ],
      [
        "41–60",
        "Fragmentos 5/5 · Cono mejorado 3/3 · Alcance 2/2 · Precisión 3/3 · Recuperación Arcana 3/3",
        "48 Escarcha / 3 Arcano."
      ]
    ],
    "rotation": [
      "Abre con Descarga de Escarcha desde el alcance máximo.",
      "Si Mordiescarcha congela o salta Dedos de Escarcha (30): Lanza de hielo al instante.",
      "Si llega a ti: Nova de Escarcha → paso atrás → Lanza de hielo → Descarga de Escarcha.",
      "Desde el 35: con 5 cargas de Escalofrío del invierno, remata con Cono de frío."
    ],
    "spots": [
      [
        "10–20",
        "Costa Oscura / Páramos de Poniente",
        "Furbolgs y campamentos Defias (desde 14)"
      ],
      [
        "20–30",
        "Los Humedales / Bosque del Ocaso",
        "Gnolls Pielmusgo y huargen de Cerro del Cuervo"
      ],
      [
        "30–40",
        "Tierras Altas de Arathi / Marjal Revolcafango",
        "Granjas de Arathi y múrlocs"
      ],
      [
        "40–50",
        "Tanaris",
        "Cala del Aparejo Perdido y campamentos Wastewander"
      ],
      [
        "50–60",
        "Frondavil / Tierras de la Peste",
        "Trols de Frondavil y campamentos Escarlata"
      ]
    ],
    "gear": [
      "Poder con hechizos → Intelecto → Espíritu → Aguante (piezas verdes «del Águila» o «del Hechicero»).",
      "Varita mágica menor (5) y mayor (13) de Encantamiento."
    ],
    "gold": [
      "Compra siempre: Descarga de Escarcha, Lanza de hielo, Nova de Escarcha, Intelecto Arcano, Crear agua.",
      "Solo si haces AoE: Deflagración Arcana, Fogonazo y Ventisca. No compres Bola de Fuego ni Misiles después del 20."
    ],
    "professions": [
      "Sastrería + Encantamiento (equipo azul de Escarcha y varitas propias) + Primeros auxilios."
    ],
    "macros": [
      {
        "name": "Polimorfia al foco",
        "code": "#showtooltip Polimorfia\n/cast [@focus,harm,nodead][] Polimorfia",
        "nameEn": "Focus Polymorph"
      },
      {
        "name": "Bloqueo de hielo entrar/salir",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block in/out toggle"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Ráfaga gnoma (¡Eureka! + Descarga de Escarcha)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!\n/cast Descarga de Escarcha",
        "nameEn": "Gnome Burst (Eureka! + Frostbolt)"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares)"
      }
    ],
    "spec": "Escarcha Misiones",
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape + 3 s inmune a frenados, +10 % maná y ¡Eureka! te vuelven imposible de fijar.",
    "bestPvpReasonEn": "Escape Artist with 3s slow immunity, +10% mana and Eureka! make you nearly uncatchable.",
    "titleEn": "Gnome Frost Mage (Alliance 1–60)",
    "summaryEn": "Master Alliance guide featuring Ice Lance (+300% vs frozen targets), AoE farming, buffed low-rank Barrier/Shields (Dec 11), and 1–60 routes."
  },
  {
    "id": "tauren-druida-feral",
    "isBestPick": true,
    "bestReason": "Robustez (+5 % vida máxima) y Pisotón de guerra son insuperables para tanquear en Oso y sobrevivir.",
    "bestReasonEn": "Endurance (+5% max health) and War Stomp remain unmatched for Bear tanking and survival.",
    "title": "Tauren Druida Feral (1–60)",
    "clase": "Druida",
    "raza": "Tauren",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "iOIpbCkNRkI",
    "talentClass": "Druida",
    "talentPreset": "druida-feral",
    "summary": "El rey de la versatilidad en la Horda: el truco del oso para grupos, forma felina sin paradas para curarte, Carga feral, Mordisco primigenio y ajustes de Oso del 7 dic.",
    "hotfixes": [
      "Hotfix 7 dic: Reacción natural sube a 2–10 % esquiva, Piel gruesa sube a 1/2/3 armadura/nivel y Lacerar sube a 20 % arma por carga; en contraparte bajan multiplicadores de amenaza en Magullar (1.2), Lacerar (1.5/2.3) y Mordisco primigenio (2.1).",
      "Hotfix 1–11 dic: Clamor desmoralizador marca objetivos, Carga feral (Gato) no rompe Acechar sin camino, Aguante a 15 salud/punto, consumibles +25 % y elixires duran 1 hora completa (11 dic).",
      "Hotfix 23–25 nov: conjunto Feralheart 4p corregido (4 energía/s durante 5 s) y rework completo de Equilibrio."
    ],
    "roadmap": [
      "Nv 1–9 (Mulgore): Cólera, Fuegolunar (4), Rejuvenecimiento (4), Espinas (6), Enredaderas (8).",
      "Nv 10–19: Forma de oso al 10 en Cima del Trueno (Machaque, Clamor desmoralizador). Flagelo al 16, Fuego feérico al 18.",
      "Nv 20–29: Forma felina al 20 (Claro de la Luna), Acechar, Zarpa, Destripar, Triturar y Augurio de claridad. Carga feral y Forma de viaje (30).",
      "Nv 30–60: Líder de la manada (30), Lacerar (31), Devastar (32), Lanzarse (36), Mordisco primigenio y Oso nefasto al 40, Poder cambiante al 51."
    ],
    "talents": [
      [
        "10–14",
        "Ferocidad 5/5",
        "−5 de ira en Machaque/Flagelo y −5 de energía en Zarpa/Arañazo."
      ],
      [
        "15–19",
        "Presteza feral 2/2 + Instinto feral 3/3",
        "+30 % velocidad en forma felina y más amenaza/daño en sigilo."
      ],
      [
        "20–24",
        "Furor 5/5",
        "Ganas 10 de ira al cambiar a oso o 40 de energía al cambiar a felino."
      ],
      [
        "25–29",
        "Garras afiladas 2/2 + Furia salvaje 2/2 + Carga feral 1/1",
        "Crítico, más daño de Zarpa/Machaque y carga de oso con interrupción."
      ],
      [
        "30–34",
        "Líder de la manada 1/1 + Lacerar 1/1 + Golpes depredadores 3/3",
        "+3 % crítico a todo tu grupo y más Poder de Ataque en formas."
      ],
      [
        "35–40",
        "Desgarrar y rasgar 5/5 + Mordisco primigenio 1/1",
        "+20 % daño contra objetivos con sangrado y golpe fuerte de oso."
      ],
      [
        "41–51",
        "Instinto natural 2/2 + Pellejo grueso 3/3 + Frenesí sangriento 2/2 + Impacto brutal 2/2 + Disciplina depredadora 1/1 + Poder cambiante 1/1",
        "Recarga 40 de energía al instante al 51."
      ],
      [
        "52–60",
        "Ataques trituradores 3/3 + Reacción natural 5/5 + Corazón de lo Salvaje 1/5",
        "Cierre de 50 Combate feral / 1 Restauración."
      ]
    ],
    "rotation": [
      "Nv 10–19 (Oso): Abre con 2 Cóleras + Fuegolunar → Forma de oso → Enfurecer + Clamor desmoralizador → Machaque (Flagelo con 2–3 mobs).",
      "Nv 20+ (Felino): Acechar por la espalda → Devastar (32) o Lanzarse (36) → Fuego feérico → Zarpa/Arañazo → Destripar (si vive 12 s+) o Mordedura feroz.",
      "Grupos en forma de oso: ponte Espinas + Rejuvenecimiento + Recrecimiento → marca 3–5 enemigos con Fuegolunar → Forma de oso → Flagelo y Pisotón de guerra."
    ],
    "gear": [
      "Agilidad → Fuerza → Aguante (un poco de Espíritu e Intelecto para curarte entre peleas).",
      "El arma importa: el daño Feral escala con el DPS del arma; priorízala en mazmorras."
    ],
    "gold": [
      "Compra siempre: Zarpa, Arañazo, Triturar, Destripar, Mordedura feroz, Machaque, Flagelo, Lacerar, Mordisco primigenio.",
      "No compres después del 20 en Feral: Cólera, Fuego estelar, Huracán ni Enredaderas."
    ],
    "professions": [
      "Desuello + Peletería (cuero propio con Agilidad) o Herboristería + Alquimia (aprovechando Cultivo del Tauren)."
    ],
    "macros": [
      {
        "name": "Una tecla para viajar",
        "code": "#showtooltip\n/cast [swimming] Forma acuática; [outdoors] Forma de viaje; Forma felina",
        "nameEn": "One-key travel form"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Pisotón de guerra en forma de oso",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp in Bear Form"
      },
      {
        "name": "Apertura felina",
        "code": "#showtooltip\n/cast [stealth] Lanzarse; Zarpa",
        "nameEn": "Cat Form opener"
      }
    ],
    "spec": "Feral (Oso / Gato)",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Robustez (+5 % vida máxima) y Pisotón de guerra son insuperables para tanquear en Oso y sobrevivir.",
    "bestPveReasonEn": "Endurance (+5% max health) and War Stomp remain unmatched for Bear tanking and survival.",
    "bestPvpReason": "Pisotón de guerra encadena con tu combo de Gato y +5 % vida aguanta cargas de bandera.",
    "bestPvpReasonEn": "War Stomp chains into Cat bursts and +5% health strengthens flag-carrying.",
    "titleEn": "Tauren Feral Druid (1–60)",
    "summaryEn": "King of Horde versatility: bear trick for multi-packs, nonstop Cat Form sustain, Feral Charge, Primal Bite, and Dec 7 Bear adjustments."
  },
  {
    "id": "nomuerto-sacerdote-sombras",
    "isBestPick": true,
    "bestReason": "Peste devoradora es la habilidad exclusiva más fuerte del Sacerdote Sombras en Forever.",
    "bestReasonEn": "Devouring Plague is the strongest exclusive racial dot for Shadow Priests in Forever.",
    "title": "No-Muerto Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "No-Muerto",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Subida sin downtime con Transfusión de espíritu, Despelleje mental, Peste devoradora (para todos al 20), Escudo mejorado al subir (11 dic) y buffs a Disciplina (15 dic).",
    "hotfixes": [
      "Hotfix 11–15 dic: Palabra de poder: escudo R1–R9 sube +7 % a +30 % en rangos de leveo (11 dic). En mantenimiento del 15 dic, Infusión de poder siempre se aplica también al Sacerdote y potencia Escudo; Penitencia +100 % sanación base y Amparo del alma −60 % costo de maná.",
      "Hotfix 1–9 dic: Piedra de alma funciona tras Espíritu de Redención, Toque de la tumba ya no rompe CC, Aguante a 15 salud/punto, elixires 1 h (11 dic) y world buffs llegan a las 6 capitales (9 dic).",
      "Peste devoradora la aprenden todos los Sacerdotes al 20; Palabra de poder mejorada: escudo bajó a la fila 3 de Disciplina."
    ],
    "roadmap": [
      "Nv 1–9 (Claros de Tirisfal): Palabra de las Sombras: Dolor (4), Escudo (6), Renovar (8). Consigue varita al 5.",
      "Nv 10–19: Explosión mental (10), Toque de debilidad (10), Fuego interno (12), Alarido psíquico (14).",
      "Nv 20–30: Despelleje mental (20), Peste devoradora (20), Sacrificio oscuro (20) y Unirse a vampírica (30).",
      "Nv 32–60: Palabra de las Sombras: muerte (32), Silencio (36), Forma de las Sombras (42) y Contagio devorador (50)."
    ],
    "talents": [
      [
        "10–14",
        "Transfusión de espíritu 5/5",
        "+100 % Espíritu 15 s tras matar y 50 % regeneración mientras lanzas: cero paradas a beber."
      ],
      [
        "15–19",
        "Dolor mejorada 2/2 + Enfoque de las Sombras 3/5",
        "+6 s de Dolor y más probabilidad de acierto."
      ],
      [
        "20",
        "Despelleje mental 1/1",
        "Canalización de 3 s que ralentiza un 50 %."
      ],
      [
        "21–22",
        "Especialización en varitas 2/2 (Disciplina)",
        "+25 % daño con varitas (clave porque no escalan con poder con hechizos)."
      ],
      [
        "23–29",
        "Tortura mental mejorada 2/2 + Enfoque 5/5 + Tejido 3/3",
        "Más daño por tick y +10 % daño de Sombras acumulado."
      ],
      [
        "30",
        "Unirse a vampírica 1/1",
        "Tu daño de Sombras cura al grupo un 20 %."
      ],
      [
        "31–36",
        "Explosión mental mejorada 5/5 + Silencio 1/1",
        "Más ráfagas y corte de 5 s contra sanadores."
      ],
      [
        "37–42",
        "Oscuridad 5/5 + Forma de las Sombras 1/1",
        "+10 % daño, −50 % maná de Sombras y +100 % daño crítico."
      ],
      [
        "43–60",
        "Inspiración macabra 5/5 + Muerte prematura 2/2 + Contagio devorador 2/2 + Alcance 2/2 + Disciplinas gemelas 5/5 + Fuerza mental 2/5",
        "42 Sombras / 9 Disciplina."
      ]
    ],
    "rotation": [
      "Nv 1–19: Palabra de las Sombras: Dolor → Explosión mental (10) → Escudo si llega → remata con varita.",
      "Nv 20+: Escudo (si es duro) → Dolor → Explosión mental → Despelleje mental hasta morir. Usa Peste devoradora en enemigos con mucha vida.",
      "Desde el 32: remata con Palabra de las Sombras: muerte solo si seguro mata (si no, recibes daño de rebote).",
      "Con Transfusión de espíritu activa, tira al siguiente enemigo de inmediato; usa Canibalizar o Sacrificio oscuro si baja el maná."
    ],
    "gear": [
      "Poder con hechizos → Espíritu (al tener 40–50 de poder, el Espíritu rinde igual o más) → Intelecto → Aguante.",
      "Varitas: Varita mágica menor (5), superior (13), Gravestone Scepter (18–25, Brazanegra)."
    ],
    "gold": [
      "Compra siempre: Dolor, Explosión mental, Despelleje mental, Escudo, Peste devoradora, Palabra de las Sombras: muerte.",
      "No compres si solo subes en Sombras: Acometida, Fuego Sagrado, Curar, Curación superior ni Rezo de curación."
    ],
    "professions": [
      "Sastrería + Encantamiento (tela con Espíritu/poder con hechizos y tus propias varitas) + Primeros auxilios."
    ],
    "macros": [
      {
        "name": "Escudo con el ratón encima (o a ti)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Dolor al enemigo bajo el ratón",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Silencio al foco",
        "code": "#showtooltip Silencio\n/cast [@focus,harm,nodead][] Silencio",
        "nameEn": "Focus Silence"
      }
    ],
    "spec": "Sombras (DPS)",
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Peste devoradora es la habilidad exclusiva más fuerte del Sacerdote Sombras en Forever.",
    "bestPveReasonEn": "Devouring Plague is the strongest exclusive racial dot for Shadow Priests in Forever.",
    "bestPvpReason": "Combina Peste devoradora con Voluntad de los Renegados para ganar cualquier duelo de desgaste.",
    "bestPvpReasonEn": "Pairs Devouring Plague with Will of the Forsaken to dominate attrition duels.",
    "titleEn": "Undead Shadow Priest (1–60)",
    "summaryEn": "Zero-downtime leveling with Spirit Tap, Mind Flay, Devouring Plague (all races at 20), buffed leveling shields (Dec 11), and Discipline buffs (Dec 15)."
  },
  {
    "id": "trol-mago-misiones",
    "isBestPick": true,
    "bestReason": "Rabiar dispara más Descargas de Escarcha por pull y Matabestias acelera muchas misiones de mundo abierto.",
    "bestReasonEn": "Berserking fires faster Frostbolts per pull and Beast Slaying speeds up open-world quests.",
    "title": "Trol Mago Escarcha — Misiones y Lanza de hielo (1–60)",
    "clase": "Mago",
    "raza": "Trol",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Versión enfocada en misiones de un objetivo a la vez con Lanza de hielo, Mordiescarcha y Dedos de Escarcha (11 dic: Barrera de hielo, Escudo de maná y Resguardos reforzados al subir + elixires 1 h).",
    "spec": "Escarcha Misiones",
    "macros": [
      {
        "name": "Polimorfia al foco",
        "code": "#showtooltip Polimorfia\n/cast [@focus,harm,nodead][] Polimorfia",
        "nameEn": "Focus Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Ráfaga trol (Iracundia + Descarga de Escarcha)",
        "code": "#showtooltip Descarga de Escarcha\n/cast Iracundia\n/cast Descarga de Escarcha",
        "nameEn": "Troll Burst (Berserking + Frostbolt)"
      },
      {
        "name": "Contrahechizo con el ratón encima",
        "code": "#showtooltip Contrahechizo\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Mouseover Counterspell"
      },
      {
        "name": "Bloqueo de hielo que entra y sale",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block toggle"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar dispara más Descargas de Escarcha por pull y Matabestias acelera muchas misiones de mundo abierto.",
    "bestPveReasonEn": "Berserking fires faster Frostbolts per pull and Beast Slaying speeds up open-world quests.",
    "titleEn": "Troll Frost Mage — Questing & Ice Lance (1–60)",
    "summaryEn": "Single-target questing build focused on Ice Lance, Frostbite, and Fingers of Frost (Dec 11: buffed low-rank Ice Barrier, Mana Shield, Wards + 1h elixirs)."
  },
  {
    "id": "orco-chaman-mejora",
    "isBestPick": false,
    "title": "Orco Chamán Mejora (1–60)",
    "clase": "Chamán",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "uk3c1-CjHsk",
    "talentPreset": "chaman-mejora",
    "summary": "Guía completa de Orco Chamán Mejora para la Horda con Furia sangrienta y Tótem Viento Furioso (7 dic: Arma vorágine da hasta +9 % golpe con hechizos y +15 % Descarga de relámpagos).",
    "spec": "Mejora (DPS)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Interrumpir con Choque de tierra (cualquier objetivo)",
        "code": "#showtooltip\n/stopcasting\n/cast [@mouseover,exists] Choque de tierra; Choque de tierra",
        "nameEn": "Earth Shock interrupt (any target)"
      },
      {
        "name": "Choque de llamas en varios objetivos",
        "code": "#showtooltip\n/cast [@mouseover,exists] Choque de llamas; Choque de llamas",
        "nameEn": "Multi-target Flame Shock"
      },
      {
        "name": "Curar a un aliado con el cursor",
        "code": "#showtooltip\n/cast [@mouseover,exists] Onda inferior de curación; Onda inferior de curación",
        "nameEn": "Mouseover ally heal"
      },
      {
        "name": "Golpe de tormenta con ataque automático",
        "code": "#showtooltip Golpe de tormenta\n/startattack\n/cast Golpe de tormenta",
        "nameEn": "Stormstrike with Auto Attack"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) y Furia sangrienta te mantienen imparable frente a Pícaros.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) plus Blood Fury keep you unstoppable against Rogues.",
    "titleEn": "Orc Enhancement Shaman (1–60)",
    "summaryEn": "Complete Horde Orc Enhancement guide with Blood Fury and Windfury Totem (Dec 7: Maelstrom Weapon grants up to +9% spell hit & +15% Lightning Bolt damage)."
  },
  {
    "id": "cielonato-chaman-mejora",
    "title": "Cielonato Formavientos Chamán Mejora (1–60)",
    "clase": "Chamán",
    "raza": "Cielonato Formavientos",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": "uk3c1-CjHsk",
    "talentPreset": "chaman-mejora",
    "summary": "Guía de Chamán Mejora para Cielonato Formavientos (Horda, 1–60): Isla de Zephras → Mulgore, Arma vorágine (+9 % golpe hechizos y +15 % Descarga), Visión cielonata y hotfixes hasta el 18 dic 2026.",
    "spec": "Mejora (DPS)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Interrumpir con Choque de tierra (cualquier objetivo)",
        "code": "#showtooltip\n/stopcasting\n/cast [@mouseover,exists] Choque de tierra; Choque de tierra",
        "nameEn": "Earth Shock interrupt (any target)"
      },
      {
        "name": "Choque de llamas en varios objetivos",
        "code": "#showtooltip\n/cast [@mouseover,exists] Choque de llamas; Choque de llamas",
        "nameEn": "Multi-target Flame Shock"
      },
      {
        "name": "Curar a un aliado con el cursor",
        "code": "#showtooltip\n/cast [@mouseover,exists] Onda inferior de curación; Onda inferior de curación",
        "nameEn": "Mouseover ally heal"
      },
      {
        "name": "Golpe de tormenta con ataque automático",
        "code": "#showtooltip Golpe de tormenta\n/startattack\n/cast Golpe de tormenta",
        "nameEn": "Stormstrike with Auto Attack"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Chamán: +2 % celeridad activa más golpes de Viento Furioso y Visión Cielonata da +30 % velocidad",
    "skyborneReasonEn": "Best Skyborne Shaman: +2% haste triggers more Windfury hits & Skysight grants +30% run speed",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad cuerpo a cuerpo) dispara más golpes y procs de Viento Furioso.",
    "bestPveReasonEn": "Wind Blessed (+2% melee haste) triggers more white swings and Windfury procs.",
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad cuerpo a cuerpo) dispara más golpes y procs de Viento Furioso.",
    "bestReasonEn": "Wind Blessed (+2% melee haste) triggers more white swings and Windfury procs.",
    "titleEn": "Skyborne Windshaper Enhancement Shaman (1–60)",
    "summaryEn": "Enhancement Shaman guide for Skyborne Windshapers (Horde, 1–60): Zephras Isle → Mulgore, Maelstrom Weapon (+9% spell hit & +15% Lightning Bolt), Skysight, and hotfixes through Dec 18, 2026."
  },
  {
    "id": "orco-chaman-elem",
    "title": "Orco Chamán Elemental (1–60)",
    "clase": "Chamán",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": null,
    "talentPreset": "chaman-elem",
    "summary": "Ráfaga elemental con Cadena de relámpagos y Descarga de relámpagos (7 dic: Llamada del trueno reduce 50 % el maná de Descarga y Cadena de relámpagos; 11 dic: elixires 1 h).",
    "spec": "Elemental (DPS)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Ráfaga (Furia sangrienta + Maestría de Relámpago)",
        "code": "#showtooltip Maestría de Relámpago\n/cast Furia sangrienta\n/cast Maestría de Relámpago",
        "nameEn": "Burst (Blood Fury + Lightning Mastery)"
      },
      {
        "name": "Corte barato",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast Choque de tierra(Rango 1)",
        "nameEn": "Low-rank interrupt"
      },
      {
        "name": "Tótem Nexo Terrestre y Nova de Fuego",
        "code": "#showtooltip Nova de Fuego\n/castsequence reset=10 Tótem Nexo Terrestre, Nova de Fuego",
        "nameEn": "Earthbind Totem & Fire Nova"
      },
      {
        "name": "Apertura eficiente",
        "code": "#showtooltip Choque de llamas\n/castsequence reset=6 Choque de llamas, Tótem abrasador",
        "nameEn": "Efficient opener"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) te deja lanzar tus hechizos de ráfaga bajo presión.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) keeps you casting burst spells under melee pressure.",
    "isBestPick": false,
    "titleEn": "Orc Elemental Shaman (1–60)",
    "summaryEn": "Elemental burst with Chain Lightning and Lightning Bolt (Dec 7: Call of Thunder cuts Bolt and Chain Lightning mana cost by 50%; Dec 11: 1h elixirs)."
  },
  {
    "id": "orco-chaman-rest",
    "title": "Orco Chamán Restauración (1–60)",
    "clase": "Chamán",
    "raza": "Orco",
    "faction": "Horda",
    "updated": "14 dic 2026",
    "youtubeId": null,
    "talentPreset": "chaman-rest",
    "summary": "Sanación en mazmorras y bandas para Chamán Horda (15 dic: Mareas vivas baja a 8 s CD, mete tick inicial, sube 20 % escalado y +50 % Sanación en cadena; Marea de maná +25 %).",
    "spec": "Restauración (Sanador)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Salvavidas instantáneo",
        "code": "#showtooltip Rapidez de la Naturaleza\n/stopcasting\n/cast Furia sangrienta\n/cast Rapidez de la Naturaleza\n/cast Onda de curación",
        "nameEn": "Instant lifesaver"
      },
      {
        "name": "Mareas vivas con mouseover",
        "code": "#showtooltip Mareas vivas\n/cast [@mouseover,help,nodead][help,nodead][@player] Mareas vivas",
        "nameEn": "Mouseover Riptide"
      },
      {
        "name": "Curación en cadena con mouseover",
        "code": "#showtooltip Curación en cadena\n/cast [@mouseover,help,nodead][help,nodead][@player] Curación en cadena",
        "nameEn": "Mouseover Chain Heal"
      },
      {
        "name": "Corte barato",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast Choque de tierra(Rango 1)",
        "nameEn": "Low-rank interrupt"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) es la mejor defensa de JcJ para no morir aturdido sin curar.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) prevents getting killed inside a stun before casting.",
    "isBestPick": false,
    "titleEn": "Orc Restoration Shaman (1–60)",
    "summaryEn": "Dungeon and raid healing for Horde Shaman (Dec 15: Riptide drops to 8s CD, adds instant initial tick, +20% scaling, +50% Chain Heal boost; Mana Tide +25%)."
  },
  {
    "id": "enano-chaman-elem",
    "isBestPick": true,
    "bestReason": "Única raza Chamán en Alianza: Forma de piedra protege tu casteo con −10 % daño físico.",
    "bestReasonEn": "Only Alliance Shaman race: Stoneform protects casts with -10% physical damage.",
    "title": "Enano Chamán Elemental (1–60)",
    "clase": "Chamán",
    "raza": "Enano",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": null,
    "talentPreset": "chaman-elem",
    "summary": "Guía Elemental para Enano Chamán en la Alianza (7 dic: Llamada del trueno reduce 50 % el maná de Descarga y Cadena de relámpagos; 11 dic: elixires 1 h).",
    "spec": "Elemental (DPS)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Ráfaga (Maestría de Relámpago + Cadena de relámpagos)",
        "code": "#showtooltip Maestría de Relámpago\n/cast Maestría de Relámpago",
        "nameEn": "Burst (Lightning Mastery + Chain Lightning)"
      },
      {
        "name": "Corte barato",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast Choque de tierra(Rango 1)",
        "nameEn": "Low-rank interrupt"
      },
      {
        "name": "Tótem Nexo Terrestre y Nova de Fuego",
        "code": "#showtooltip Nova de Fuego\n/castsequence reset=10 Tótem Nexo Terrestre, Nova de Fuego",
        "nameEn": "Earthbind Totem & Fire Nova"
      },
      {
        "name": "Apertura eficiente",
        "code": "#showtooltip Choque de llamas\n/castsequence reset=6 Choque de llamas, Tótem abrasador",
        "nameEn": "Efficient opener"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Chamán en Alianza: Forma de piedra protege tu casteo con −10 % daño físico.",
    "bestPveReasonEn": "Only Alliance Shaman race: Stoneform protects casts with -10% physical damage.",
    "bestPvpReason": "Forma de piedra limpia venenos y ralentizaciones físicas mientras preparas tu ráfaga Elemental.",
    "bestPvpReasonEn": "Stoneform clears poisons and bleeds while you line up Elemental burst.",
    "titleEn": "Dwarf Elemental Shaman (1–60)",
    "summaryEn": "Elemental guide for Alliance Dwarf Shaman (Dec 7: Call of Thunder cuts Bolt and Chain Lightning mana cost by 50%; Dec 11: 1h elixirs)."
  },
  {
    "id": "enano-chaman-rest",
    "isBestPick": true,
    "bestReason": "Única raza Chamán en Alianza: Forma de piedra evita cortes por sangrados y venenos.",
    "bestReasonEn": "Only Alliance Shaman race: Stoneform keeps bleeds and poisons from pressuring you.",
    "title": "Enano Chamán Restauración (1–60)",
    "clase": "Chamán",
    "raza": "Enano",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": null,
    "talentPreset": "chaman-rest",
    "summary": "Sanador Alianza con tótems de maná y curación en cadena (15 dic: Mareas vivas baja a 8 s CD, mete tick inicial y +50 % Sanación en cadena; Marea de maná +25 %).",
    "spec": "Restauración (Sanador)",
    "talentClass": "Chamán",
    "macros": [
      {
        "name": "Salvavidas instantáneo",
        "code": "#showtooltip Rapidez de la Naturaleza\n/stopcasting\n/cast Rapidez de la Naturaleza\n/cast Onda de curación",
        "nameEn": "Instant lifesaver"
      },
      {
        "name": "Mareas vivas con mouseover",
        "code": "#showtooltip Mareas vivas\n/cast [@mouseover,help,nodead][help,nodead][@player] Mareas vivas",
        "nameEn": "Mouseover Riptide"
      },
      {
        "name": "Curación en cadena con mouseover",
        "code": "#showtooltip Curación en cadena\n/cast [@mouseover,help,nodead][help,nodead][@player] Curación en cadena",
        "nameEn": "Mouseover Chain Heal"
      },
      {
        "name": "Corte barato",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast Choque de tierra(Rango 1)",
        "nameEn": "Low-rank interrupt"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Chamán en Alianza: Forma de piedra evita cortes por sangrados y venenos.",
    "bestPveReasonEn": "Only Alliance Shaman race: Stoneform keeps bleeds and poisons from pressuring you.",
    "bestPvpReason": "Forma de piedra (−10 % daño físico 8 s) te salva de Pícaros que te buscan en la retaguardia.",
    "bestPvpReasonEn": "Stoneform (-10% physical damage for 8s) saves you from Rogues diving the backline.",
    "titleEn": "Dwarf Restoration Shaman (1–60)",
    "summaryEn": "Alliance healer with mana totems and Chain Heal (Dec 15: Riptide drops to 8s CD, adds instant initial tick, +50% Chain Heal boost; Mana Tide +25%)."
  },
  {
    "id": "humano-paladin-ret",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) y +10 % Espíritu potencian tu DPS constante y la regeneración de maná.",
    "bestReasonEn": "Ruthless (+1% crit) and +10% Spirit lift sustained DPS and mana regen.",
    "title": "Humano Paladín Retribución (1–60)",
    "clase": "Paladín",
    "raza": "Humano",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": "1yxXp1mFdrs",
    "talentPreset": "paladin-ret",
    "summary": "Paladín Retribución de la Alianza adaptado a Forever (1–11 dic: Aguante 15 salud/punto, consumibles +25 %, elixires 1 h; 15 dic: buffs a Choque Sagrado y Juramento de luz).",
    "spec": "Retribución (DPS)",
    "talentClass": "Paladín",
    "macros": [
      {
        "name": "Arrepentimiento + Sentencia (doble daño con Sello de orden)",
        "code": "#showtooltip\n/cast Arrepentimiento\n/cast Sentencia",
        "nameEn": "Repentance + Judgement (double Seal of Command dmg)"
      },
      {
        "name": "Golpe Sagrado con ataque automático",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike with Auto Attack"
      },
      {
        "name": "Aturdir + Sentencia",
        "code": "#showtooltip Martillo de justicia\n/cast Martillo de justicia\n/cast Sentencia",
        "nameEn": "Stun + Judgement"
      },
      {
        "name": "Bendición de Protección a ti (pánico)",
        "code": "#showtooltip Bendición de Protección\n/cast [@player] Bendición de Protección",
        "nameEn": "Self Blessing of Protection (panic)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Despiadado (+1 % crítico) y +10 % Espíritu potencian tu DPS constante y la regeneración de maná.",
    "bestPveReasonEn": "Ruthless (+1% crit) and +10% Spirit lift sustained DPS and mana regen.",
    "bestPvpReason": "Voluntad de sobrevivir te limpia aturdimientos gratis para seguir rematando sin gastar Pompa.",
    "bestPvpReasonEn": "Will to Survive clears stuns freely so you keep bursting without burning Bubble.",
    "titleEn": "Human Retribution Paladin (1–60)",
    "summaryEn": "Alliance Retribution Paladin tuned for Forever (Dec 1–11: Stamina 15 HP/pt, consumables +25%, 1h elixirs; Dec 15: Holy Shock and Oath of Light buffs)."
  },
  {
    "id": "enano-paladin",
    "title": "Enano Paladín Protección — Tanque (1–60)",
    "clase": "Paladín",
    "raza": "Enano",
    "faction": "Alianza",
    "updated": "22 dic 2026",
    "youtubeId": "Kn6Q2Wl9XEA",
    "talentPreset": "paladin-prot",
    "summary": "El rey de las 34 mazmorras en la Alianza (build 12/31/8 Maná Infinito): Petraforma + Precisión de artesano, Sentencia a distancia como Provocar, Furia justa al 80 % de amenaza, Especialización en escudos (+4 % maná por bloqueo), Baluarte de templario y montura gratis nv. 40.",
    "spec": "Protección (Tanque)",
    "isNewVideo": false,
    "talentClass": "Paladín",
    "macros": [
      {
        "name": "Golpe Sagrado",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike"
      },
      {
        "name": "Sentencia (y Juicio presto aparte)",
        "code": "#showtooltip Sentencia\n/startattack\n/cast Sentencia",
        "nameEn": "Judgement (and Swift Judgement separately)"
      },
      {
        "name": "Pánico (Baluarte de templario)",
        "code": "#showtooltip Baluarte de templario\n/stopcasting\n/cast Baluarte de templario",
        "nameEn": "Panic (Templar's Bulwark)"
      },
      {
        "name": "Bendición de Protección al sanador",
        "code": "#showtooltip Bendición de Protección\n/cast [@focus,help,nodead][@mouseover,help,nodead] Bendición de Protección",
        "nameEn": "Blessing of Protection on healer"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Forma de piedra (−10 % daño físico 8 s) limpia sangrados y venenos defendiendo banderas.",
    "bestPvpReasonEn": "Stoneform (-10% physical damage for 8s) clears bleeds and poisons when defending flags.",
    "isBestPick": false,
    "titleEn": "Dwarf Protection Paladin — Tank (1–60)",
    "summaryEn": "King of all 34 dungeons on Alliance (12/31/8 Infinite Mana): Stoneform + Artisan's Precision, ranged Judgement as Taunt, 80% Righteous Fury threat, Shield Specialization (+4% mana per block), Templar's Bulwark, and free Lvl 40 mount."
  },
  {
    "id": "nomuerto-paladin",
    "isBestPick": true,
    "bestReason": "Única raza Paladín en Horda: Voluntad de los Renegados te libera de miedos al tanquear.",
    "bestReasonEn": "Only Horde Paladin race: Will of the Forsaken clears fears while tanking.",
    "title": "No-Muerto Paladín Protección — Tanque (1–60)",
    "clase": "Paladín",
    "raza": "No-Muerto",
    "faction": "Horda",
    "updated": "22 dic 2026",
    "youtubeId": "Kn6Q2Wl9XEA",
    "talentPreset": "paladin-prot",
    "summary": "Paladín Tanque exclusivo de la Horda (build 12/31/8 Maná Infinito): Furia justa al 80 %, Sentencia a distancia con Sello de furia, Especialización en escudos (+4 % maná), Canibalizar y montura gratis nv. 40 con Danitha Morr (hotfix 18 dic).",
    "spec": "Protección (Tanque)",
    "talentClass": "Paladín",
    "macros": [
      {
        "name": "Golpe Sagrado",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike"
      },
      {
        "name": "Sentencia (y Juicio presto aparte)",
        "code": "#showtooltip Sentencia\n/startattack\n/cast Sentencia",
        "nameEn": "Judgement (and Swift Judgement separately)"
      },
      {
        "name": "Pánico (Baluarte de templario)",
        "code": "#showtooltip Baluarte de templario\n/stopcasting\n/cast Baluarte de templario",
        "nameEn": "Panic (Templar's Bulwark)"
      },
      {
        "name": "Bendición de Protección al sanador",
        "code": "#showtooltip Bendición de Protección\n/cast [@focus,help,nodead][@mouseover,help,nodead] Bendición de Protección",
        "nameEn": "Blessing of Protection on healer"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Paladín en Horda: Voluntad de los Renegados te libera de miedos al tanquear.",
    "bestPveReasonEn": "Only Horde Paladin race: Will of the Forsaken clears fears while tanking.",
    "bestPvpReason": "Voluntad de los Renegados + Escudo divino te hacen muy difícil de controlar en JcJ.",
    "bestPvpReasonEn": "Will of the Forsaken plus Divine Shield make you very hard to lock down in PvP.",
    "titleEn": "Undead Protection Paladin — Tank (1–60)",
    "summaryEn": "Horde-exclusive Protection Paladin (12/31/8 Infinite Mana): 80% Righteous Fury, ranged Judgement with Seal of Fury, Shield Specialization (+4% mana), Cannibalize, and free Lvl 40 mount from Danitha Morr (Dec 18 hotfix)."
  },
  {
    "id": "humano-brujo",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) y Espíritu humano (+10 %) mejoran tu DPS y la regeneración fuera de casteo.",
    "bestReasonEn": "Ruthless (+1% crit) and Human Spirit (+10%) lift DPS and out-of-cast sustain.",
    "title": "Humano Brujo Aflicción (1–60)",
    "clase": "Brujo",
    "raza": "Humano",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentPreset": "brujo-afliccion",
    "summary": "Brujo Aflicción para la Alianza con Arruinar y efectos periódicos (11 dic: Drenar vida rangos 1–5 +9–20 % y elixires 1 h; 1 dic: crítico Súcubo/Íncubo corregido).",
    "spec": "Aflicción (DPS)",
    "talentClass": "Brujo",
    "macros": [
      {
        "name": "Abisario todo en uno",
        "code": "/cast [pet] Tormento; [nopet] Invocar a abisario\n/petattack [pet]",
        "nameEn": "All-in-one Voidwalker"
      },
      {
        "name": "Tus 3 hechizos + Arruinar en un botón (nueva)",
        "code": "#showtooltip\n/petattack\n/castsequence reset=target Corrupción, Terror de agonía, Succionar vida, Arruinar",
        "nameEn": "Your 3 DoTs + Blight in 1 button (new)"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Salir del aturdimiento y asustar (JcJ)",
        "code": "#showtooltip Miedo\n/cast Voluntad de supervivencia\n/cast Miedo",
        "nameEn": "Break stun & Fear (PvP)"
      },
      {
        "name": "Súcubo todo en uno",
        "code": "#showtooltip\n/cast [nopet] Invocar a súcubo; [pet:Súcubo] Látigo doloroso\n/petattack [pet]",
        "nameEn": "All-in-one Succubus"
      },
      {
        "name": "Seducción con el ratón encima",
        "code": "#showtooltip Seducción\n/petfollow [pet:Súcubo]\n/cast [pet:Súcubo,@mouseover,harm,nodead][pet:Súcubo] Seducción",
        "nameEn": "Mouseover Seduction"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Despiadado (+1 % crítico) y Espíritu humano (+10 %) mejoran tu DPS y la regeneración fuera de casteo.",
    "bestPveReasonEn": "Ruthless (+1% crit) and Human Spirit (+10%) lift DPS and out-of-cast sustain.",
    "bestPvpReason": "Voluntad de sobrevivir limpia aturdimientos sin gastar tu abalorio defensivo en JcJ.",
    "bestPvpReasonEn": "Will to Survive clears stuns without spending your defensive trinket in PvP.",
    "titleEn": "Human Affliction Warlock (1–60)",
    "summaryEn": "Alliance Affliction Warlock with Blight and periodic dots (Dec 11: Drain Life ranks 1–5 +9–20% and 1h elixirs; Dec 1: Succubus/Incubus crit fixed)."
  },
  {
    "id": "elfo-cazador",
    "isBestPick": false,
    "title": "Elfo de la Noche Cazador (1–60)",
    "clase": "Cazador",
    "raza": "Elfo de la Noche",
    "faction": "Alianza",
    "updated": "14 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentPreset": "cazador-bm",
    "summary": "Cazador Dominio de Bestias en la Alianza (4–10 dic: ajustes JcJ a Disparo Arcano/Salva/Lobo solitario, arreglo de Trampas explosiva y escarcha, elixires 1 h).",
    "spec": "Dominio de Bestias",
    "talentClass": "Cazador",
    "macros": [
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Tiro automático\n/petattack\n/cast !Tiro automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Halcón y Tiro Arcano en un botón (desde el 25)",
        "code": "#showtooltip\n/petattack\n/castsequence reset=18 Invocar halcón, Invocar halcón, Tiro Arcano",
        "nameEn": "Hawk & Arcane Shot in 1 button (Lvl 25+)"
      },
      {
        "name": "Ráfaga de poder (Luz de Elune + Ira de bestias + Fuego rápido)",
        "code": "#showtooltip Ira de bestias\n/cast Luz de Elune\n/cast Ira de bestias\n/cast Fuego rápido",
        "nameEn": "Power Burst (Light of Elune + Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Reinicio de combate",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Combat reset"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Fusión de las sombras corta casteos y abre combates sorpresa, y Luz de Elune (+10 % crítico) remata.",
    "bestPvpReasonEn": "Shadowmeld breaks casts and sets up surprise openers while Elune's Light (+10% crit) finishes fights.",
    "titleEn": "Night Elf Hunter (1–60)",
    "summaryEn": "Alliance Beast Mastery Hunter (Dec 4–10: PvP tuning to Arcane Shot/Volley/Lone Wolf, Explosive & Frost Trap fixes, 1h elixirs)."
  },
  {
    "id": "elfo-druida-feral",
    "isBestPick": true,
    "bestReason": "Esquiva base alta para Oso y Luz de Elune (+10 % crítico 15 s) para explotar en forma de Gato.",
    "bestReasonEn": "High base dodge for Bear plus Elune's Light (+10% crit for 15s) for Cat bursts.",
    "title": "Elfo de la Noche Druida Feral (1–60)",
    "clase": "Druida",
    "raza": "Elfo de la Noche",
    "spec": "Feral (Oso / Gato)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "iOIpbCkNRkI",
    "talentClass": "Druida",
    "talentPreset": "druida-feral",
    "summary": "Guía maestra de Elfo de la Noche Druida Feral (Oso / Gato) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos druida-feral sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Una tecla para viajar según el entorno",
        "code": "#showtooltip\n/cast [swimming] Forma acuática; [outdoors] Forma de viaje; Forma felina",
        "nameEn": "Smart contextual travel key"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Apertura felina inteligente",
        "code": "#showtooltip\n/cast [stealth] Arañazo; Zarpa",
        "nameEn": "Smart Cat Form opener"
      },
      {
        "name": "Fuego feérico + ataque automático",
        "code": "#showtooltip Fuego feérico\n/startattack\n/cast Fuego feérico",
        "nameEn": "Faerie Fire + Auto Attack"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Esquiva base alta para Oso y Luz de Elune (+10 % crítico 15 s) para explotar en forma de Gato.",
    "bestPveReasonEn": "High base dodge for Bear plus Elune's Light (+10% crit for 15s) for Cat bursts.",
    "bestPvpReason": "Fusión de las sombras permite reabrir desde sigilo y Luz de Elune dispara tu ráfaga en Gato.",
    "bestPvpReasonEn": "Shadowmeld resets stealth openers while Elune's Light supercharges Cat burst.",
    "titleEn": "Night Elf Feral Druid (1–60)",
    "summaryEn": "Master Night Elf Druid Feral (Bear / Cat) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, druida-feral talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-druida-feral",
    "title": "Cielonato Orden Eminente Druida Feral (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Orden Eminente",
    "spec": "Feral (Oso / Gato)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "iOIpbCkNRkI",
    "talentClass": "Druida",
    "talentPreset": "druida-feral",
    "summary": "Guía maestra de Cielonato Orden Eminente Druida Feral (Oso / Gato) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos druida-feral sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Una tecla para viajar según el entorno",
        "code": "#showtooltip\n/cast [swimming] Forma acuática; [outdoors] Forma de viaje; Forma felina",
        "nameEn": "Smart contextual travel key"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Apertura felina inteligente",
        "code": "#showtooltip\n/cast [stealth] Arañazo; Zarpa",
        "nameEn": "Smart Cat Form opener"
      },
      {
        "name": "Fuego feérico + ataque automático",
        "code": "#showtooltip Fuego feérico\n/startattack\n/cast Fuego feérico",
        "nameEn": "Faerie Fire + Auto Attack"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Feral Druid (1–60)",
    "summaryEn": "Master Skyborne High Order Druid Feral (Bear / Cat) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, druida-feral talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-druida-feral",
    "title": "Cielonato Formavientos Druida Feral (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Formavientos",
    "spec": "Feral (Oso / Gato)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "iOIpbCkNRkI",
    "talentClass": "Druida",
    "talentPreset": "druida-feral",
    "summary": "Guía maestra de Cielonato Formavientos Druida Feral (Oso / Gato) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos druida-feral sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Una tecla para viajar según el entorno",
        "code": "#showtooltip\n/cast [swimming] Forma acuática; [outdoors] Forma de viaje; Forma felina",
        "nameEn": "Smart contextual travel key"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Apertura felina inteligente",
        "code": "#showtooltip\n/cast [stealth] Arañazo; Zarpa",
        "nameEn": "Smart Cat Form opener"
      },
      {
        "name": "Fuego feérico + ataque automático",
        "code": "#showtooltip Fuego feérico\n/startattack\n/cast Fuego feérico",
        "nameEn": "Faerie Fire + Auto Attack"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Feral Druid (1–60)",
    "summaryEn": "Master Skyborne Windshaper Druid Feral (Bear / Cat) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, druida-feral talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "elfo-druida-restauracion",
    "title": "Elfo de la Noche Druida Restauración — Sanador (1–60)",
    "clase": "Druida",
    "raza": "Elfo de la Noche",
    "spec": "Restauración (Sanador)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-restauracion",
    "summary": "Guía maestra de Elfo de la Noche Druida Restauración (Sanador) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos druida-restauracion sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Crecimiento salvaje con cursor (@mouseover)",
        "code": "#showtooltip Crecimiento salvaje\n/cast [@mouseover,help,nodead][@player] Crecimiento salvaje",
        "nameEn": "Mouseover Wild Growth (@mouseover)"
      },
      {
        "name": "Rejuvenecimiento con cursor",
        "code": "#showtooltip Rejuvenecimiento\n/cast [@mouseover,help,nodead][@player] Rejuvenecimiento",
        "nameEn": "Mouseover Rejuvenation"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Toque curativo)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Toque de sanación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Touch)"
      },
      {
        "name": "Arreglo rápido con cursor",
        "code": "#showtooltip Arreglo rápido\n/cast [@mouseover,help,nodead][@player] Arreglo rápido",
        "nameEn": "Swiftmend on mouseover"
      },
      {
        "name": "Estimular propio o aliado bajo el cursor",
        "code": "#showtooltip Estimular\n/cast [@mouseover,help,nodead][@player] Estimular",
        "nameEn": "Self or mouseover Innervate"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Fusión de las sombras corta foco enemigo y te deja beber o curarte a salvo en campos de batalla.",
    "bestPvpReasonEn": "Shadowmeld drops enemy targeting so you can drink or heal safely in battlegrounds.",
    "isBestPick": false,
    "titleEn": "Night Elf Restoration Druid — Healer (1–60)",
    "summaryEn": "Master Night Elf Druid Restoration (Healer) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, druida-restauracion talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-druida-restauracion",
    "title": "Cielonato Orden Eminente Druida Restauración — Sanador (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Orden Eminente",
    "spec": "Restauración (Sanador)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-restauracion",
    "summary": "Guía maestra de Cielonato Orden Eminente Druida Restauración (Sanador) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos druida-restauracion sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Crecimiento salvaje con cursor (@mouseover)",
        "code": "#showtooltip Crecimiento salvaje\n/cast [@mouseover,help,nodead][@player] Crecimiento salvaje",
        "nameEn": "Mouseover Wild Growth (@mouseover)"
      },
      {
        "name": "Rejuvenecimiento con cursor",
        "code": "#showtooltip Rejuvenecimiento\n/cast [@mouseover,help,nodead][@player] Rejuvenecimiento",
        "nameEn": "Mouseover Rejuvenation"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Toque curativo)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Toque de sanación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Touch)"
      },
      {
        "name": "Arreglo rápido con cursor",
        "code": "#showtooltip Arreglo rápido\n/cast [@mouseover,help,nodead][@player] Arreglo rápido",
        "nameEn": "Swiftmend on mouseover"
      },
      {
        "name": "Estimular propio o aliado bajo el cursor",
        "code": "#showtooltip Estimular\n/cast [@mouseover,help,nodead][@player] Estimular",
        "nameEn": "Self or mouseover Innervate"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad) acelera tus curas y Leer línea Ley duplica tu regeneración.",
    "bestReasonEn": "Wind Blessed (+2% haste) speeds up heals and Read Ley Line doubles mana regen.",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad) acelera tus curas y Leer línea Ley duplica tu regeneración.",
    "bestPveReasonEn": "Wind Blessed (+2% haste) speeds up heals and Read Ley Line doubles mana regen.",
    "titleEn": "Skyborne High Order Restoration Druid — Healer (1–60)",
    "summaryEn": "Master Skyborne High Order Druid Restoration (Healer) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, druida-restauracion talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "tauren-druida-restauracion",
    "isBestPick": false,
    "title": "Tauren Druida Restauración — Sanador (1–60)",
    "clase": "Druida",
    "raza": "Tauren",
    "spec": "Restauración (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-restauracion",
    "summary": "Guía maestra de Tauren Druida Restauración (Sanador) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos druida-restauracion sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Crecimiento salvaje con cursor (@mouseover)",
        "code": "#showtooltip Crecimiento salvaje\n/cast [@mouseover,help,nodead][@player] Crecimiento salvaje",
        "nameEn": "Mouseover Wild Growth (@mouseover)"
      },
      {
        "name": "Rejuvenecimiento con cursor",
        "code": "#showtooltip Rejuvenecimiento\n/cast [@mouseover,help,nodead][@player] Rejuvenecimiento",
        "nameEn": "Mouseover Rejuvenation"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Toque curativo)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Toque de sanación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Touch)"
      },
      {
        "name": "Arreglo rápido con cursor",
        "code": "#showtooltip Arreglo rápido\n/cast [@mouseover,help,nodead][@player] Arreglo rápido",
        "nameEn": "Swiftmend on mouseover"
      },
      {
        "name": "Estimular propio o aliado bajo el cursor",
        "code": "#showtooltip Estimular\n/cast [@mouseover,help,nodead][@player] Estimular",
        "nameEn": "Self or mouseover Innervate"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Pisotón de guerra (2 s en área) te regala el casteo libre para salvarte o escapar con +5 % vida.",
    "bestPvpReasonEn": "War Stomp (2s AoE stun) buys free casts to survive or escape on +5% max health.",
    "titleEn": "Tauren Restoration Druid — Healer (1–60)",
    "summaryEn": "Master Tauren Druid Restoration (Healer) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, druida-restauracion talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-horda-druida-restauracion",
    "title": "Cielonato Formavientos Druida Restauración — Sanador (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Formavientos",
    "spec": "Restauración (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-restauracion",
    "summary": "Guía maestra de Cielonato Formavientos Druida Restauración (Sanador) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos druida-restauracion sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Crecimiento salvaje con cursor (@mouseover)",
        "code": "#showtooltip Crecimiento salvaje\n/cast [@mouseover,help,nodead][@player] Crecimiento salvaje",
        "nameEn": "Mouseover Wild Growth (@mouseover)"
      },
      {
        "name": "Rejuvenecimiento con cursor",
        "code": "#showtooltip Rejuvenecimiento\n/cast [@mouseover,help,nodead][@player] Rejuvenecimiento",
        "nameEn": "Mouseover Rejuvenation"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Toque curativo)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Toque de sanación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Touch)"
      },
      {
        "name": "Arreglo rápido con cursor",
        "code": "#showtooltip Arreglo rápido\n/cast [@mouseover,help,nodead][@player] Arreglo rápido",
        "nameEn": "Swiftmend on mouseover"
      },
      {
        "name": "Estimular propio o aliado bajo el cursor",
        "code": "#showtooltip Estimular\n/cast [@mouseover,help,nodead][@player] Estimular",
        "nameEn": "Self or mouseover Innervate"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad) mejora el ritmo de curas y Visión Cielonata acelera tus rutas.",
    "bestPveReasonEn": "Wind Blessed (+2% haste) speeds up heals and Skysight speeds up movement between pulls.",
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad) mejora el ritmo de curas y Visión Cielonata acelera tus rutas.",
    "bestReasonEn": "Wind Blessed (+2% haste) speeds up heals and Skysight speeds up movement between pulls.",
    "titleEn": "Skyborne Windshaper Restoration Druid — Healer (1–60)",
    "summaryEn": "Master Skyborne Windshaper Druid Restoration (Healer) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, druida-restauracion talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "elfo-druida-equilibrio",
    "title": "Elfo de la Noche Druida Equilibrio — DPS (1–60)",
    "clase": "Druida",
    "raza": "Elfo de la Noche",
    "spec": "Equilibrio (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-equilibrio",
    "summary": "Guía maestra de Elfo de la Noche Druida Equilibrio (DPS) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos druida-equilibrio sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Fuego lunar al enemigo bajo el cursor",
        "code": "#showtooltip Fuego lunar\n/cast [@mouseover,harm,nodead][] Fuego lunar",
        "nameEn": "Mouseover Moonfire"
      },
      {
        "name": "Enjambre de insectos al cursor",
        "code": "#showtooltip Enjambre de insectos\n/cast [@mouseover,harm,nodead][] Enjambre de insectos",
        "nameEn": "Mouseover Insect Swarm"
      },
      {
        "name": "Emergencia (Forma de oso + Enredaderas)",
        "code": "#showtooltip Raíces enredadoras\n/cast Raíces enredadoras",
        "nameEn": "Emergency (Bear Form + Nature's Grasp)"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Fusión de las sombras y Luz de Elune (+10 % crítico) preparan combos sorpresa letales.",
    "bestPvpReasonEn": "Shadowmeld plus Elune's Light (+10% crit) set up lethal surprise combos.",
    "isBestPick": false,
    "titleEn": "Night Elf Balance Druid — DPS (1–60)",
    "summaryEn": "Master Night Elf Druid Balance (DPS) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, druida-equilibrio talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-druida-equilibrio",
    "title": "Cielonato Orden Eminente Druida Equilibrio — DPS (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Orden Eminente",
    "spec": "Equilibrio (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-equilibrio",
    "summary": "Guía maestra de Cielonato Orden Eminente Druida Equilibrio (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos druida-equilibrio sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Fuego lunar al enemigo bajo el cursor",
        "code": "#showtooltip Fuego lunar\n/cast [@mouseover,harm,nodead][] Fuego lunar",
        "nameEn": "Mouseover Moonfire"
      },
      {
        "name": "Enjambre de insectos al cursor",
        "code": "#showtooltip Enjambre de insectos\n/cast [@mouseover,harm,nodead][] Enjambre de insectos",
        "nameEn": "Mouseover Insect Swarm"
      },
      {
        "name": "Emergencia (Forma de oso + Enredaderas)",
        "code": "#showtooltip Raíces enredadoras\n/cast Raíces enredadoras",
        "nameEn": "Emergency (Bear Form + Nature's Grasp)"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad) y Leer línea Ley resuelven el maná del Lechúcico en bandas.",
    "bestReasonEn": "Wind Blessed (+2% haste) and Read Ley Line solve Balance Druid mana sustain in raids.",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad) y Leer línea Ley resuelven el maná del Lechúcico en bandas.",
    "bestPveReasonEn": "Wind Blessed (+2% haste) and Read Ley Line solve Balance Druid mana sustain in raids.",
    "titleEn": "Skyborne High Order Balance Druid — DPS (1–60)",
    "summaryEn": "Master Skyborne High Order Druid Balance (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, druida-equilibrio talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "tauren-druida-equilibrio",
    "title": "Tauren Druida Equilibrio — DPS (1–60)",
    "clase": "Druida",
    "raza": "Tauren",
    "spec": "Equilibrio (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-equilibrio",
    "summary": "Guía maestra de Tauren Druida Equilibrio (DPS) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos druida-equilibrio sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Fuego lunar al enemigo bajo el cursor",
        "code": "#showtooltip Fuego lunar\n/cast [@mouseover,harm,nodead][] Fuego lunar",
        "nameEn": "Mouseover Moonfire"
      },
      {
        "name": "Enjambre de insectos al cursor",
        "code": "#showtooltip Enjambre de insectos\n/cast [@mouseover,harm,nodead][] Enjambre de insectos",
        "nameEn": "Mouseover Insect Swarm"
      },
      {
        "name": "Emergencia (Forma de oso + Enredaderas)",
        "code": "#showtooltip Raíces enredadoras\n/cast Raíces enredadoras",
        "nameEn": "Emergency (Bear Form + Nature's Grasp)"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Pisotón de guerra te deja meter Fuego estelar limpio y +5 % vida evita que te borren en apertura.",
    "bestPvpReasonEn": "War Stomp opens clean Starfire casts and +5% health stops instant opener kills.",
    "isBestPick": false,
    "titleEn": "Tauren Balance Druid — DPS (1–60)",
    "summaryEn": "Master Tauren Druid Balance (DPS) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, druida-equilibrio talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-druida-equilibrio",
    "title": "Cielonato Formavientos Druida Equilibrio — DPS (1–60)",
    "clase": "Druida",
    "raza": "Cielonato Formavientos",
    "spec": "Equilibrio (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Druida",
    "talentPreset": "druida-equilibrio",
    "summary": "Guía maestra de Cielonato Formavientos Druida Equilibrio (DPS) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos druida-equilibrio sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Fuego lunar al enemigo bajo el cursor",
        "code": "#showtooltip Fuego lunar\n/cast [@mouseover,harm,nodead][] Fuego lunar",
        "nameEn": "Mouseover Moonfire"
      },
      {
        "name": "Enjambre de insectos al cursor",
        "code": "#showtooltip Enjambre de insectos\n/cast [@mouseover,harm,nodead][] Enjambre de insectos",
        "nameEn": "Mouseover Insect Swarm"
      },
      {
        "name": "Emergencia (Forma de oso + Enredaderas)",
        "code": "#showtooltip Raíces enredadoras\n/cast Raíces enredadoras",
        "nameEn": "Emergency (Bear Form + Nature's Grasp)"
      },
      {
        "name": "Resucitar en combate o fuera",
        "code": "#showtooltip\n/cast [combat] Renacer; Revivir",
        "nameEn": "Rebirth in combat or Revive out"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad) impulsa tus Cóleras y Fuegos estelares en cada Eclipse.",
    "bestReasonEn": "Wind Blessed (+2% haste) boosts every Wrath and Starfire inside Eclipse windows.",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad) impulsa tus Cóleras y Fuegos estelares en cada Eclipse.",
    "bestPveReasonEn": "Wind Blessed (+2% haste) boosts every Wrath and Starfire inside Eclipse windows.",
    "titleEn": "Skyborne Windshaper Balance Druid — DPS (1–60)",
    "summaryEn": "Master Skyborne Windshaper Druid Balance (DPS) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, druida-equilibrio talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-sacerdote-disciplina",
    "title": "Humano Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "Humano",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Guía maestra de Humano Sacerdote Disciplina (Sanador / Subida) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos sacerdote-disc-subida sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Escudo al cursor (o a ti mismo)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Penitencia inteligente (cura aliado o pega enemigo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,exists,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal ally or damage enemy)"
      },
      {
        "name": "Infusión de poder al cursor o a ti",
        "code": "#showtooltip Infusión de poder\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion on mouseover or self"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Renovar al cursor",
        "code": "#showtooltip Renovar\n/cast [@mouseover,help,nodead][@player] Renovar",
        "nameEn": "Mouseover Renew"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human Discipline Priest (1–60 & Raids)",
    "summaryEn": "Master Human Priest Discipline (Healer / Leveling) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, sacerdote-disc-subida talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "elfo-sacerdote-disciplina",
    "title": "Elfo de la Noche Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "Elfo de la Noche",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Guía maestra de Elfo de la Noche Sacerdote Disciplina (Sanador / Subida) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos sacerdote-disc-subida sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Escudo al cursor (o a ti mismo)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Penitencia inteligente (cura aliado o pega enemigo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,exists,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal ally or damage enemy)"
      },
      {
        "name": "Infusión de poder al cursor o a ti",
        "code": "#showtooltip Infusión de poder\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion on mouseover or self"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Renovar al cursor",
        "code": "#showtooltip Renovar\n/cast [@mouseover,help,nodead][@player] Renovar",
        "nameEn": "Mouseover Renew"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Discipline Priest (1–60 & Raids)",
    "summaryEn": "Master Night Elf Priest Discipline (Healer / Leveling) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, sacerdote-disc-subida talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "gnomo-sacerdote-disciplina",
    "title": "Gnomo Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "Gnomo",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Guía maestra de Gnomo Sacerdote Disciplina (Sanador / Subida) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos sacerdote-disc-subida sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Escudo al cursor (o a ti mismo)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Penitencia inteligente (cura aliado o pega enemigo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,exists,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal ally or damage enemy)"
      },
      {
        "name": "Infusión de poder al cursor o a ti",
        "code": "#showtooltip Infusión de poder\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion on mouseover or self"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Renovar al cursor",
        "code": "#showtooltip Renovar\n/cast [@mouseover,help,nodead][@player] Renovar",
        "nameEn": "Mouseover Renew"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Gnome Discipline Priest (1–60 & Raids)",
    "summaryEn": "Master Gnome Priest Discipline (Healer / Leveling) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, sacerdote-disc-subida talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "trol-sacerdote-disciplina",
    "isBestPick": true,
    "bestReason": "Rabiar acelera curas de emergencia y escudos en picos de daño de jefes.",
    "bestReasonEn": "Berserking speeds up emergency heals and shields during heavy boss damage spikes.",
    "title": "Trol Sacerdote Disciplina (1–60 y Bandas)",
    "clase": "Sacerdote",
    "raza": "Trol",
    "spec": "Disciplina (Sanador / Subida)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-disc-subida",
    "summary": "Guía maestra de Trol Sacerdote Disciplina (Sanador / Subida) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos sacerdote-disc-subida sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Escudo al cursor (o a ti mismo)",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Mouseover Shield (or self)"
      },
      {
        "name": "Penitencia inteligente (cura aliado o pega enemigo)",
        "code": "#showtooltip Penitencia\n/cast [@mouseover,exists,nodead][] Penitencia",
        "nameEn": "Smart Penance (heal ally or damage enemy)"
      },
      {
        "name": "Infusión de poder al cursor o a ti",
        "code": "#showtooltip Infusión de poder\n/cast [@mouseover,help,nodead][@player] Infusión de poder",
        "nameEn": "Power Infusion on mouseover or self"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Renovar al cursor",
        "code": "#showtooltip Renovar\n/cast [@mouseover,help,nodead][@player] Renovar",
        "nameEn": "Mouseover Renew"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar acelera curas de emergencia y escudos en picos de daño de jefes.",
    "bestPveReasonEn": "Berserking speeds up emergency heals and shields during heavy boss damage spikes.",
    "titleEn": "Troll Discipline Priest (1–60 & Raids)",
    "summaryEn": "Master Troll Priest Discipline (Healer / Leveling) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, sacerdote-disc-subida talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "humano-sacerdote-sombras",
    "isBestPick": true,
    "bestReason": "Espíritu humano (+10 %) alarga tu maná con Conexión espiritual y Despiadado suma +1 % crítico.",
    "bestReasonEn": "Human Spirit (+10%) boosts Spirit Tap sustain and Ruthless adds +1% crit.",
    "title": "Humano Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "Humano",
    "spec": "Sombras (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Guía maestra de Humano Sacerdote Sombras (DPS) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos sacerdote-sombras sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Dolor al enemigo bajo el cursor",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Escudo propio o aliado bajo el cursor",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Self or mouseover ally Shield"
      },
      {
        "name": "Silencio al cursor o foco",
        "code": "#showtooltip Silencio\n/cast [@mouseover,harm,nodead][] Silencio",
        "nameEn": "Silence on mouseover or focus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Muerte de las Sombras sin romper canal innecesario",
        "code": "#showtooltip Palabra de las Sombras: muerte\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: muerte",
        "nameEn": "Shadow Word: Death without breaking channel"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Espíritu humano (+10 %) alarga tu maná con Conexión espiritual y Despiadado suma +1 % crítico.",
    "bestPveReasonEn": "Human Spirit (+10%) boosts Spirit Tap sustain and Ruthless adds +1% crit.",
    "titleEn": "Human Shadow Priest (1–60)",
    "summaryEn": "Master Human Priest Shadow (DPS) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, sacerdote-sombras talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "enano-sacerdote-sombras",
    "title": "Enano Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "Enano",
    "spec": "Sombras (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Guía maestra de Enano Sacerdote Sombras (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos sacerdote-sombras sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Dolor al enemigo bajo el cursor",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Escudo propio o aliado bajo el cursor",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Self or mouseover ally Shield"
      },
      {
        "name": "Silencio al cursor o foco",
        "code": "#showtooltip Silencio\n/cast [@mouseover,harm,nodead][] Silencio",
        "nameEn": "Silence on mouseover or focus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Muerte de las Sombras sin romper canal innecesario",
        "code": "#showtooltip Palabra de las Sombras: muerte\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: muerte",
        "nameEn": "Shadow Word: Death without breaking channel"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Forma de piedra te quita venenos y sangrados mientras Resguardo contra el miedo frena a Brujos.",
    "bestPvpReasonEn": "Stoneform strips poisons and bleeds while Fear Ward denies Warlock fears.",
    "isBestPick": false,
    "titleEn": "Dwarf Shadow Priest (1–60)",
    "summaryEn": "Master Dwarf Priest Shadow (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, sacerdote-sombras talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "elfo-sacerdote-sombras",
    "title": "Elfo de la Noche Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "Elfo de la Noche",
    "spec": "Sombras (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Guía maestra de Elfo de la Noche Sacerdote Sombras (DPS) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos sacerdote-sombras sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Dolor al enemigo bajo el cursor",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Escudo propio o aliado bajo el cursor",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Self or mouseover ally Shield"
      },
      {
        "name": "Silencio al cursor o foco",
        "code": "#showtooltip Silencio\n/cast [@mouseover,harm,nodead][] Silencio",
        "nameEn": "Silence on mouseover or focus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Muerte de las Sombras sin romper canal innecesario",
        "code": "#showtooltip Palabra de las Sombras: muerte\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: muerte",
        "nameEn": "Shadow Word: Death without breaking channel"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Shadow Priest (1–60)",
    "summaryEn": "Master Night Elf Priest Shadow (DPS) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, sacerdote-sombras talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "gnomo-sacerdote-sombras",
    "title": "Gnomo Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "Gnomo",
    "spec": "Sombras (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Guía maestra de Gnomo Sacerdote Sombras (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos sacerdote-sombras sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Dolor al enemigo bajo el cursor",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Escudo propio o aliado bajo el cursor",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Self or mouseover ally Shield"
      },
      {
        "name": "Silencio al cursor o foco",
        "code": "#showtooltip Silencio\n/cast [@mouseover,harm,nodead][] Silencio",
        "nameEn": "Silence on mouseover or focus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Muerte de las Sombras sin romper canal innecesario",
        "code": "#showtooltip Palabra de las Sombras: muerte\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: muerte",
        "nameEn": "Shadow Word: Death without breaking channel"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Gnome Shadow Priest (1–60)",
    "summaryEn": "Master Gnome Priest Shadow (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, sacerdote-sombras talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "trol-sacerdote-sombras",
    "title": "Trol Sacerdote Sombras (1–60)",
    "clase": "Sacerdote",
    "raza": "Trol",
    "spec": "Sombras (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "R1bkzV9P_ns",
    "talentClass": "Sacerdote",
    "talentPreset": "sacerdote-sombras",
    "summary": "Guía maestra de Trol Sacerdote Sombras (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos sacerdote-sombras sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Dolor al enemigo bajo el cursor",
        "code": "#showtooltip Palabra de las Sombras: Dolor\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: Dolor",
        "nameEn": "Mouseover Shadow Word: Pain"
      },
      {
        "name": "Escudo propio o aliado bajo el cursor",
        "code": "#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][@player] Palabra de poder: escudo",
        "nameEn": "Self or mouseover ally Shield"
      },
      {
        "name": "Silencio al cursor o foco",
        "code": "#showtooltip Silencio\n/cast [@mouseover,harm,nodead][] Silencio",
        "nameEn": "Silence on mouseover or focus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Muerte de las Sombras sin romper canal innecesario",
        "code": "#showtooltip Palabra de las Sombras: muerte\n/cast [@mouseover,harm,nodead][] Palabra de las Sombras: muerte",
        "nameEn": "Shadow Word: Death without breaking channel"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Shadow Priest (1–60)",
    "summaryEn": "Master Troll Priest Shadow (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, sacerdote-sombras talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "humano-mago-escarcha",
    "title": "Humano Mago Escarcha — Misiones (1–60)",
    "clase": "Mago",
    "raza": "Humano",
    "spec": "Escarcha Misiones",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Guía maestra de Humano Mago Escarcha Misiones (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos mago-misiones sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Bloqueo de hielo (entrar y salir con 1 tecla)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (1-key toggle)"
      },
      {
        "name": "Polimorfia al enemigo bajo el cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Contrahechizo cortando tu casteo actual",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human Frost Mage — Questing (1–60)",
    "summaryEn": "Master Human Mage Frost Questing (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, mago-misiones talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-mago-escarcha",
    "title": "Cielonato Orden Eminente Mago Escarcha — Misiones (1–60)",
    "clase": "Mago",
    "raza": "Cielonato Orden Eminente",
    "spec": "Escarcha Misiones",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Guía maestra de Cielonato Orden Eminente Mago Escarcha Misiones (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos mago-misiones sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Bloqueo de hielo (entrar y salir con 1 tecla)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (1-key toggle)"
      },
      {
        "name": "Polimorfia al enemigo bajo el cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Contrahechizo cortando tu casteo actual",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Mago Misiones: +2 % celeridad en Descarga de Escarcha y maná constante con Leer línea Ley",
    "skyborneReasonEn": "Best Skyborne Questing Mage: +2% Frostbolt haste & steady mana from Read Ley Line",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Leer línea Ley mantiene tu maná alto sin parar a beber y +2 % celeridad acelera cada casteo.",
    "bestPveReasonEn": "Read Ley Line keeps mana high with less drinking and +2% haste speeds up every cast.",
    "isBestPick": true,
    "bestReason": "Leer línea Ley mantiene tu maná alto sin parar a beber y +2 % celeridad acelera cada casteo.",
    "bestReasonEn": "Read Ley Line keeps mana high with less drinking and +2% haste speeds up every cast.",
    "titleEn": "Skyborne High Order Frost Mage — Questing (1–60)",
    "summaryEn": "Master Skyborne High Order Mage Frost Questing (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, mago-misiones talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-mago-escarcha",
    "title": "Orco Mago Escarcha — Misiones (1–60)",
    "clase": "Mago",
    "raza": "Orco",
    "spec": "Escarcha Misiones",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Guía maestra de Orco Mago Escarcha Misiones (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos mago-misiones sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Bloqueo de hielo (entrar y salir con 1 tecla)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (1-key toggle)"
      },
      {
        "name": "Polimorfia al enemigo bajo el cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Contrahechizo cortando tu casteo actual",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Orc Frost Mage — Questing (1–60)",
    "summaryEn": "Master Orc Mage Frost Questing (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, mago-misiones talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-mago-escarcha",
    "title": "No-Muerto Mago Escarcha — Misiones (1–60)",
    "clase": "Mago",
    "raza": "No-Muerto",
    "spec": "Escarcha Misiones",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "Y0apcjlyS-M",
    "talentClass": "Mago",
    "talentPreset": "mago-misiones",
    "summary": "Guía maestra de No-Muerto Mago Escarcha Misiones (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos mago-misiones sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Bloqueo de hielo (entrar y salir con 1 tecla)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (1-key toggle)"
      },
      {
        "name": "Polimorfia al enemigo bajo el cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Contrahechizo cortando tu casteo actual",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados rompe miedos de Brujos y Sacerdotes, clave en duelos y campos de batalla.",
    "bestPvpReasonEn": "Will of the Forsaken breaks Warlock and Priest fears, decisive in duels and battlegrounds.",
    "isBestPick": false,
    "titleEn": "Undead Frost Mage — Questing (1–60)",
    "summaryEn": "Master Undead Mage Frost Questing (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, mago-misiones talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-mago-fuego",
    "title": "Humano Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Humano",
    "spec": "Fuego (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de Humano Mago Fuego (DPS) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Despiadado (+1 % crítico) potencia Racha de Fuego y Espíritu humano (+10 %) sostiene tu maná.",
    "bestPveReasonEn": "Ruthless (+1% crit) fuels Fire crits while Human Spirit (+10%) sustains mana.",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) potencia Racha de Fuego y Espíritu humano (+10 %) sostiene tu maná.",
    "bestReasonEn": "Ruthless (+1% crit) fuels Fire crits while Human Spirit (+10%) sustains mana.",
    "titleEn": "Human Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Human Mage Fire (DPS) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "gnomo-mago-fuego",
    "isBestPick": false,
    "title": "Gnomo Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Gnomo",
    "spec": "Fuego (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de Gnomo Mago Fuego (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape rompe raíces/frenados con 3 s de inmunidad y ¡Eureka! da +10 % de daño.",
    "bestPvpReasonEn": "Escape Artist breaks roots/slows with 3s immunity and Eureka! adds +10% burst damage.",
    "titleEn": "Gnome Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Gnome Mage Fire (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-mago-fuego",
    "title": "Cielonato Orden Eminente Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Cielonato Orden Eminente",
    "spec": "Fuego (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de Cielonato Orden Eminente Mago Fuego (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Skyborne High Order Mage Fire (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-mago-fuego",
    "title": "Orco Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Orco",
    "spec": "Fuego (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de Orco Mago Fuego (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Orc Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Orc Mage Fire (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-mago-fuego",
    "title": "No-Muerto Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "No-Muerto",
    "spec": "Fuego (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de No-Muerto Mago Fuego (DPS) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados te saca de miedo y sueño sin quemar tu abalorio de JcJ.",
    "bestPvpReasonEn": "Will of the Forsaken breaks Fear and Sleep without burning your PvP trinket.",
    "isBestPick": false,
    "titleEn": "Undead Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Undead Mage Fire (DPS) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-mago-fuego",
    "isBestPick": true,
    "bestReason": "Rabiar encaja con Combustión para encadenar Piroexplosiones y Bolas de fuego más rápido en jefes.",
    "bestReasonEn": "Berserking aligns with Combustion for faster Pyroblasts and Fireballs on bosses.",
    "title": "Trol Mago Fuego — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Trol",
    "spec": "Fuego (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-fuego",
    "summary": "Guía maestra de Trol Mago Fuego (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos mago-fuego sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Combustión + Bola de Fuego",
        "code": "#showtooltip Combustión\n/cast Combustión\n/cast Bola de Fuego",
        "nameEn": "Combustion + Fireball"
      },
      {
        "name": "Polimorfia al cursor",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar encaja con Combustión para encadenar Piroexplosiones y Bolas de fuego más rápido en jefes.",
    "bestPveReasonEn": "Berserking aligns with Combustion for faster Pyroblasts and Fireballs on bosses.",
    "titleEn": "Troll Fire Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Troll Mage Fire (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, mago-fuego talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-mago-arcano",
    "title": "Humano Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Humano",
    "spec": "Arcano (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de Humano Mago Arcano (DPS) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Human Mage Arcane (DPS) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "gnomo-mago-arcano",
    "isBestPick": true,
    "bestReason": "Mente expansiva (+10 % maná máximo) y ¡Eureka! (−10 % coste) son perfectos para quemar Explosión Arcana.",
    "bestReasonEn": "Expansive Mind (+10% max mana) and Eureka! (-10% cost) shine during Arcane Blast burn phases.",
    "title": "Gnomo Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Gnomo",
    "spec": "Arcano (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de Gnomo Mago Arcano (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Mente expansiva (+10 % maná máximo) y ¡Eureka! (−10 % coste) son perfectos para quemar Explosión Arcana.",
    "bestPveReasonEn": "Expansive Mind (+10% max mana) and Eureka! (-10% cost) shine during Arcane Blast burn phases.",
    "bestPvpReason": "Artista del escape con 3 s de inmunidad te mantiene a rango mientras rematas con +10 % maná.",
    "bestPvpReasonEn": "Escape Artist with 3s immunity keeps you at range while bursting off a +10% mana pool.",
    "titleEn": "Gnome Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Gnome Mage Arcane (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-mago-arcano",
    "title": "Cielonato Orden Eminente Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Cielonato Orden Eminente",
    "spec": "Arcano (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de Cielonato Orden Eminente Mago Arcano (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Skyborne High Order Mage Arcane (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-mago-arcano",
    "title": "Orco Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Orco",
    "spec": "Arcano (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de Orco Mago Arcano (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Orc Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Orc Mage Arcane (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-mago-arcano",
    "title": "No-Muerto Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "No-Muerto",
    "spec": "Arcano (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de No-Muerto Mago Arcano (DPS) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados corta el control mental de Sacerdotes y Brujos en combates rápidos.",
    "bestPvpReasonEn": "Will of the Forsaken shuts down Priest and Warlock CC in fast skirmishes.",
    "isBestPick": false,
    "titleEn": "Undead Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Undead Mage Arcane (DPS) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-mago-arcano",
    "isBestPick": true,
    "bestReason": "Rabiar comprime tu ventana de Explosión Arcana y Misiles en el momento de máximo daño.",
    "bestReasonEn": "Berserking compresses your Arcane Blast and Missiles burst window for peak DPS.",
    "title": "Trol Mago Arcano — DPS (1–60 y Bandas)",
    "clase": "Mago",
    "raza": "Trol",
    "spec": "Arcano (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Mago",
    "talentPreset": "mago-arcano",
    "summary": "Guía maestra de Trol Mago Arcano (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos mago-arcano sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Ráfaga Arcana (Poder Arcano + Presencia mental + Piroexplosión)",
        "code": "#showtooltip Poder Arcano\n/cast Poder Arcano\n/cast Presencia mental\n/cast Piroexplosión",
        "nameEn": "Arcane Burst (Arcane Power + PoM + Pyroblast)"
      },
      {
        "name": "Cólera Arcana rápida",
        "code": "#showtooltip Cólera Arcana\n/cast [@mouseover,harm,nodead][] Cólera Arcana",
        "nameEn": "Quick Arcane Wrath"
      },
      {
        "name": "Contrahechizo cortando casteo",
        "code": "#showtooltip Contrahechizo\n/stopcasting\n/cast [@mouseover,harm,nodead][] Contrahechizo",
        "nameEn": "Stopcasting Counterspell"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar comprime tu ventana de Explosión Arcana y Misiles en el momento de máximo daño.",
    "bestPveReasonEn": "Berserking compresses your Arcane Blast and Missiles burst window for peak DPS.",
    "titleEn": "Troll Arcane Mage — DPS (1–60 & Raids)",
    "summaryEn": "Master Troll Mage Arcane (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, mago-arcano talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-mago-aoe",
    "title": "Humano Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "Humano",
    "spec": "Farm AoE Sin Ventisca",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía maestra de Humano Mago Farm AoE Sin Ventisca (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos mago-aoe sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Bloqueo de hielo (doble toque entrar y salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova"
      },
      {
        "name": "Polimorfia al cursor (para pulls difíciles)",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph (hard pulls)"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Master Human Mage AoE Farm (No Blizzard) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, mago-aoe talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "gnomo-mago-aoe",
    "isBestPick": false,
    "title": "Gnomo Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "Gnomo",
    "spec": "Farm AoE Sin Ventisca",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía maestra de Gnomo Mago Farm AoE Sin Ventisca (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos mago-aoe sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Bloqueo de hielo (doble toque entrar y salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova"
      },
      {
        "name": "Polimorfia al cursor (para pulls difíciles)",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph (hard pulls)"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape rompe raíces y frenados con 3 s de inmunidad, más +10 % maná máximo.",
    "bestPvpReasonEn": "Escape Artist breaks roots and slows with 3s immunity plus +10% max mana.",
    "titleEn": "Gnome AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Master Gnome Mage AoE Farm (No Blizzard) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, mago-aoe talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-mago-aoe",
    "title": "Cielonato Orden Eminente Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "Cielonato Orden Eminente",
    "spec": "Farm AoE Sin Ventisca",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía maestra de Cielonato Orden Eminente Mago Farm AoE Sin Ventisca (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos mago-aoe sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Bloqueo de hielo (doble toque entrar y salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova"
      },
      {
        "name": "Polimorfia al cursor (para pulls difíciles)",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph (hard pulls)"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Mago AoE: Leer línea Ley duplica tu regeneración de maná 1 h, +2 % celeridad y Caminar en el aire para agrupar seguro",
    "skyborneReasonEn": "Best Skyborne AoE Mage: Read Ley Line doubles mana regen for 1h, +2% haste & Walk on Air gliding",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad) y Leer línea Ley duplican tu regeneración de maná en pulls AoE.",
    "bestPveReasonEn": "Wind Blessed (+2% haste) and Read Ley Line double mana regen across chained AoE pulls.",
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad) y Leer línea Ley duplican tu regeneración de maná en pulls AoE.",
    "bestReasonEn": "Wind Blessed (+2% haste) and Read Ley Line double mana regen across chained AoE pulls.",
    "titleEn": "Skyborne High Order AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Master Skyborne High Order Mage AoE Farm (No Blizzard) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, mago-aoe talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-mago-aoe",
    "title": "Orco Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "Orco",
    "spec": "Farm AoE Sin Ventisca",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía maestra de Orco Mago Farm AoE Sin Ventisca (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos mago-aoe sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Bloqueo de hielo (doble toque entrar y salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova"
      },
      {
        "name": "Polimorfia al cursor (para pulls difíciles)",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph (hard pulls)"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Orc AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Master Orc Mage AoE Farm (No Blizzard) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, mago-aoe talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-mago-aoe",
    "title": "No-Muerto Mago Farm AoE — Sin Ventisca (1–60)",
    "clase": "Mago",
    "raza": "No-Muerto",
    "spec": "Farm AoE Sin Ventisca",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "To8wDXnnwDs",
    "talentClass": "Mago",
    "talentPreset": "mago-aoe",
    "summary": "Guía maestra de No-Muerto Mago Farm AoE Sin Ventisca (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos mago-aoe sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Bloqueo de hielo (doble toque entrar y salir)",
        "code": "#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo",
        "nameEn": "Ice Block (double-tap in/out)"
      },
      {
        "name": "Varita sin cancelarse (Nv. 5–13)",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand (Lvl 5–13)"
      },
      {
        "name": "Nova de Escarcha rápida",
        "code": "#showtooltip Nova de Escarcha\n/stopcasting\n/cast Nova de Escarcha",
        "nameEn": "Quick Frost Nova"
      },
      {
        "name": "Polimorfia al cursor (para pulls difíciles)",
        "code": "#showtooltip Polimorfia\n/cast [@mouseover,harm,nodead][] Polimorfia",
        "nameEn": "Mouseover Polymorph (hard pulls)"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Voluntad de los Renegados rompe miedo, embeleso y sueño, y Canibalizar te recupera entre peleas.",
    "bestPvpReasonEn": "Will of the Forsaken breaks Fear, Charm and Sleep while Cannibalize tops you off between fights.",
    "isBestPick": false,
    "titleEn": "Undead AoE Farm Mage — No Blizzard (1–60)",
    "summaryEn": "Master Undead Mage AoE Farm (No Blizzard) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, mago-aoe talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "enano-guerrero-armas",
    "title": "Enano Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Enano",
    "spec": "Armas / Furia (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Enano Guerrero Armas / Furia (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Dwarf Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Dwarf Warrior Arms / Fury (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "elfo-guerrero-armas",
    "title": "Elfo de la Noche Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Elfo de la Noche",
    "spec": "Armas / Furia (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Elfo de la Noche Guerrero Armas / Furia (DPS) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Night Elf Warrior Arms / Fury (DPS) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "gnomo-guerrero-armas",
    "title": "Gnomo Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Gnomo",
    "spec": "Armas / Furia (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Gnomo Guerrero Armas / Furia (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape rompe Nova de escarcha y raíces con 3 s de inmunidad para no quedarte clavado.",
    "bestPvpReasonEn": "Escape Artist breaks Frost Nova and roots with 3s immunity so casters cannot kite you.",
    "isBestPick": false,
    "titleEn": "Gnome Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Gnome Warrior Arms / Fury (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-guerrero-armas",
    "title": "Cielonato Orden Eminente Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Cielonato Orden Eminente",
    "spec": "Armas / Furia (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Cielonato Orden Eminente Guerrero Armas / Furia (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Guerrero Alianza: +2 % celeridad agiliza armas 2H pesadas y Caminar en el aire evita daño por caída",
    "skyborneReasonEn": "Best Alliance Skyborne Warrior: +2% haste smooths heavy 2H swings & Walk on Air prevents fall damage",
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Skyborne High Order Warrior Arms / Fury (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "nomuerto-guerrero-armas",
    "title": "No-Muerto Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "No-Muerto",
    "spec": "Armas / Furia (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de No-Muerto Guerrero Armas / Furia (DPS) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Undead Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Undead Warrior Arms / Fury (DPS) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "tauren-guerrero-armas",
    "title": "Tauren Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Tauren",
    "spec": "Armas / Furia (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Tauren Guerrero Armas / Furia (DPS) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Tauren Warrior Arms / Fury (DPS) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "trol-guerrero-armas",
    "title": "Trol Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Trol",
    "spec": "Armas / Furia (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Trol Guerrero Armas / Furia (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Troll Warrior Arms / Fury (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-horda-guerrero-armas",
    "title": "Cielonato Formavientos Guerrero Armas 2H (1–60 y Furia Nv. 60)",
    "clase": "Guerrero",
    "raza": "Cielonato Formavientos",
    "spec": "Armas / Furia (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "blrOiJqU1uo",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-armas-2h",
    "summary": "Guía maestra de Cielonato Formavientos Guerrero Armas / Furia (DPS) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos guerrero-armas-2h sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Embestir + ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge + Auto Attack"
      },
      {
        "name": "Golpe mortal con ataque automático",
        "code": "#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal",
        "nameEn": "Mortal Strike with Auto Attack"
      },
      {
        "name": "Combo 1v2 (Golpes de barrido + Torbellino)",
        "code": "#showtooltip Golpes de barrido\n/cast Actitud de batalla\n/cast Golpes de barrido",
        "nameEn": "1v2 Combo (Sweeping Strikes + Whirlwind)"
      },
      {
        "name": "Cambio a Abrumar instantáneo",
        "code": "#showtooltip Abrumar\n/cast Actitud de batalla\n/cast Abrumar",
        "nameEn": "Instant Overpower stance swap"
      },
      {
        "name": "Ejecutar automático",
        "code": "#showtooltip Ejecutar\n/startattack\n/cast Ejecutar",
        "nameEn": "Auto Execute"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Guerrero Horda: +2 % celeridad en armas 2H, +5 % contra Elementales y +30 % velocidad en ruta",
    "skyborneReasonEn": "Best Horde Skyborne Warrior: +2% 2H haste, +5% vs Elementals & +30% route speed",
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Arms 2H Warrior (1–60 & Lvl 60 Fury)",
    "summaryEn": "Master Skyborne Windshaper Warrior Arms / Fury (DPS) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, guerrero-armas-2h talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "humano-guerrero-proteccion",
    "title": "Humano Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Humano",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Humano Guerrero Protección (Tanque) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Human Warrior Protection (Tank) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "enano-guerrero-proteccion",
    "isBestPick": true,
    "bestReason": "Forma de piedra (−10 % daño físico 8 s) y limpia sangrados, venenos y enfermedades en jefes duros.",
    "bestReasonEn": "Stoneform (-10% physical damage for 8s) clears bleeds, poisons and diseases on tough bosses.",
    "title": "Enano Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Enano",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Enano Guerrero Protección (Tanque) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Forma de piedra (−10 % daño físico 8 s) y limpia sangrados, venenos y enfermedades en jefes duros.",
    "bestPveReasonEn": "Stoneform (-10% physical damage for 8s) clears bleeds, poisons and diseases on tough bosses.",
    "titleEn": "Dwarf Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Dwarf Warrior Protection (Tank) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "elfo-guerrero-proteccion",
    "title": "Elfo de la Noche Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Elfo de la Noche",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Elfo de la Noche Guerrero Protección (Tanque) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Night Elf Warrior Protection (Tank) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "gnomo-guerrero-proteccion",
    "title": "Gnomo Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Gnomo",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Gnomo Guerrero Protección (Tanque) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Artista del escape (+3 s inmunidad) y +10 % ira máxima impiden que te controlen en el centro de la pelea.",
    "bestPvpReasonEn": "Escape Artist (3s immunity) plus +10% max rage prevent casters from locking you down.",
    "isBestPick": false,
    "titleEn": "Gnome Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Gnome Warrior Protection (Tank) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-guerrero-proteccion",
    "title": "Cielonato Orden Eminente Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Cielonato Orden Eminente",
    "spec": "Protección (Tanque)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Cielonato Orden Eminente Guerrero Protección (Tanque) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Skyborne High Order Warrior Protection (Tank) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "nomuerto-guerrero-proteccion",
    "title": "No-Muerto Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "No-Muerto",
    "spec": "Protección (Tanque)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de No-Muerto Guerrero Protección (Tanque) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Undead Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Undead Warrior Protection (Tank) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "tauren-guerrero-proteccion",
    "isBestPick": true,
    "bestReason": "Robustez (+5 % vida máxima) y Pisotón de guerra en área dan el mejor margen ante jefes y pulls grandes.",
    "bestReasonEn": "Endurance (+5% max health) and AoE War Stomp give the safest buffer on bosses and large packs.",
    "title": "Tauren Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Tauren",
    "spec": "Protección (Tanque)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Tauren Guerrero Protección (Tanque) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Robustez (+5 % vida máxima) y Pisotón de guerra en área dan el mejor margen ante jefes y pulls grandes.",
    "bestPveReasonEn": "Endurance (+5% max health) and AoE War Stomp give the safest buffer on bosses and large packs.",
    "titleEn": "Tauren Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Tauren Warrior Protection (Tank) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "trol-guerrero-proteccion",
    "title": "Trol Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Trol",
    "spec": "Protección (Tanque)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Trol Guerrero Protección (Tanque) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Troll Warrior Protection (Tank) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-horda-guerrero-proteccion",
    "title": "Cielonato Formavientos Guerrero Protección — Tanque (1–60)",
    "clase": "Guerrero",
    "raza": "Cielonato Formavientos",
    "spec": "Protección (Tanque)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "1MEMQ_xQ7sE",
    "talentClass": "Guerrero",
    "talentPreset": "guerrero-prot",
    "summary": "Guía maestra de Cielonato Formavientos Guerrero Protección (Tanque) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos guerrero-prot sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Irritar bajo el cursor (pasa a Actitud defensiva)",
        "code": "#showtooltip Irritar\n/startattack [harm,nodead]\n/cast Actitud defensiva\n/cast [@mouseover,harm,nodead] Irritar",
        "nameEn": "Mouseover Taunt (swap to Defensive Stance)"
      },
      {
        "name": "Embestir con ataque automático",
        "code": "#showtooltip Embestir\n/cast Embestir\n/startattack",
        "nameEn": "Charge with Auto Attack"
      },
      {
        "name": "Bloquear con escudo + Revancha en 1 tecla",
        "code": "#showtooltip Revancha\n/cast Bloquear con escudo\n/cast Revancha",
        "nameEn": "Shield Block + Revenge (1 key)"
      },
      {
        "name": "Muro de escudo de emergencia",
        "code": "#showtooltip Muro de escudo\n/cast Actitud defensiva\n/cast Muro de escudo",
        "nameEn": "Emergency Shield Wall"
      },
      {
        "name": "Azote de escudo (cortar hechizos)",
        "code": "#showtooltip Azote de escudo\n/cast [@mouseover,harm,nodead][] Azote de escudo",
        "nameEn": "Shield Bash (interrupt)"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Protection Warrior — Tank (1–60)",
    "summaryEn": "Master Skyborne Windshaper Warrior Protection (Tank) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, guerrero-prot talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "enano-paladin-ret",
    "title": "Enano Paladín Retribución (1–60)",
    "clase": "Paladín",
    "raza": "Enano",
    "spec": "Retribución (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "1yxXp1mFdrs",
    "talentClass": "Paladín",
    "talentPreset": "paladin-ret",
    "summary": "Guía maestra de Enano Paladín Retribución (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos paladin-ret sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Arrepentimiento + Sentencia (doble daño)",
        "code": "#showtooltip Arrepentimiento\n/cast Arrepentimiento\n/cast Sentencia",
        "nameEn": "Repentance + Judgement (double damage)"
      },
      {
        "name": "Golpe Sagrado + ataque automático",
        "code": "#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado",
        "nameEn": "Holy Strike + Auto Attack"
      },
      {
        "name": "Aturdir + Sentencia",
        "code": "#showtooltip Martillo de justicia\n/cast Martillo de justicia\n/cast Sentencia",
        "nameEn": "Stun + Judgement"
      },
      {
        "name": "Bendición de Protección propia (pánico)",
        "code": "#showtooltip Bendición de Protección\n/cast [@player] Bendición de Protección",
        "nameEn": "Self Blessing of Protection (panic)"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Dwarf Retribution Paladin (1–60)",
    "summaryEn": "Master Dwarf Paladin Retribution (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, paladin-ret talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-paladin-sagrado",
    "isBestPick": true,
    "bestReason": "Espíritu humano (+10 %) y Despiadado (+1 % crítico) alimentan Destello de Luz y tu maná en banda.",
    "bestReasonEn": "Human Spirit (+10%) and Ruthless (+1% crit) fuel Flash of Light crits and mana.",
    "title": "Humano Paladín Sagrado — Sanador (1–60 y Bandas)",
    "clase": "Paladín",
    "raza": "Humano",
    "spec": "Sagrado (Sanador)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Paladín",
    "talentPreset": "paladin-sagrado",
    "summary": "Guía maestra de Humano Paladín Sagrado (Sanador) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos paladin-sagrado sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Choque Sagrado inteligente (cura o pega)",
        "code": "#showtooltip Choque Sagrado\n/cast [@mouseover,exists,nodead][] Choque Sagrado",
        "nameEn": "Smart Holy Shock (heal or damage)"
      },
      {
        "name": "Destello de Luz al cursor",
        "code": "#showtooltip Destello de Luz\n/cast [@mouseover,help,nodead][@player] Destello de Luz",
        "nameEn": "Mouseover Flash of Light"
      },
      {
        "name": "Favor divino + Luz Sagrada (crítico 100 %)",
        "code": "#showtooltip Favor divino\n/cast Favor divino\n/cast [@mouseover,help,nodead][@player] Luz Sagrada",
        "nameEn": "Divine Favor + Holy Light (100% crit)"
      },
      {
        "name": "Juramento de luz al cursor o foco",
        "code": "#showtooltip Juramento de luz\n/cast [@mouseover,help,nodead][@player] Juramento de luz",
        "nameEn": "Oath of Light on mouseover or focus"
      },
      {
        "name": "Limpiar al cursor",
        "code": "#showtooltip Limpiar\n/cast [@mouseover,help,nodead][@player] Limpiar",
        "nameEn": "Mouseover Cleanse"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Espíritu humano (+10 %) y Despiadado (+1 % crítico) alimentan Destello de Luz y tu maná en banda.",
    "bestPveReasonEn": "Human Spirit (+10%) and Ruthless (+1% crit) fuel Flash of Light crits and mana.",
    "titleEn": "Human Holy Paladin — Healer (1–60 & Raids)",
    "summaryEn": "Master Human Paladin Holy (Healer) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, paladin-sagrado talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "enano-paladin-sagrado",
    "title": "Enano Paladín Sagrado — Sanador (1–60 y Bandas)",
    "clase": "Paladín",
    "raza": "Enano",
    "spec": "Sagrado (Sanador)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Paladín",
    "talentPreset": "paladin-sagrado",
    "summary": "Guía maestra de Enano Paladín Sagrado (Sanador) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos paladin-sagrado sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Choque Sagrado inteligente (cura o pega)",
        "code": "#showtooltip Choque Sagrado\n/cast [@mouseover,exists,nodead][] Choque Sagrado",
        "nameEn": "Smart Holy Shock (heal or damage)"
      },
      {
        "name": "Destello de Luz al cursor",
        "code": "#showtooltip Destello de Luz\n/cast [@mouseover,help,nodead][@player] Destello de Luz",
        "nameEn": "Mouseover Flash of Light"
      },
      {
        "name": "Favor divino + Luz Sagrada (crítico 100 %)",
        "code": "#showtooltip Favor divino\n/cast Favor divino\n/cast [@mouseover,help,nodead][@player] Luz Sagrada",
        "nameEn": "Divine Favor + Holy Light (100% crit)"
      },
      {
        "name": "Juramento de luz al cursor o foco",
        "code": "#showtooltip Juramento de luz\n/cast [@mouseover,help,nodead][@player] Juramento de luz",
        "nameEn": "Oath of Light on mouseover or focus"
      },
      {
        "name": "Limpiar al cursor",
        "code": "#showtooltip Limpiar\n/cast [@mouseover,help,nodead][@player] Limpiar",
        "nameEn": "Mouseover Cleanse"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Forma de piedra limpia venenos y sangrados y reduce el daño físico 10 % durante 8 s.",
    "bestPvpReasonEn": "Stoneform clears poisons and bleeds while cutting physical damage by 10% for 8s.",
    "isBestPick": false,
    "titleEn": "Dwarf Holy Paladin — Healer (1–60 & Raids)",
    "summaryEn": "Master Dwarf Paladin Holy (Healer) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, paladin-sagrado talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "nomuerto-paladin-sagrado",
    "isBestPick": true,
    "bestReason": "Única raza Paladín en Horda: Voluntad de los Renegados salva curaciones ante miedos de jefes.",
    "bestReasonEn": "Only Horde Paladin race: Will of the Forsaken saves heals against boss fears.",
    "title": "No-Muerto Paladín Sagrado — Sanador (1–60 y Bandas)",
    "clase": "Paladín",
    "raza": "No-Muerto",
    "spec": "Sagrado (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Paladín",
    "talentPreset": "paladin-sagrado",
    "summary": "Guía maestra de No-Muerto Paladín Sagrado (Sanador) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos paladin-sagrado sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Choque Sagrado inteligente (cura o pega)",
        "code": "#showtooltip Choque Sagrado\n/cast [@mouseover,exists,nodead][] Choque Sagrado",
        "nameEn": "Smart Holy Shock (heal or damage)"
      },
      {
        "name": "Destello de Luz al cursor",
        "code": "#showtooltip Destello de Luz\n/cast [@mouseover,help,nodead][@player] Destello de Luz",
        "nameEn": "Mouseover Flash of Light"
      },
      {
        "name": "Favor divino + Luz Sagrada (crítico 100 %)",
        "code": "#showtooltip Favor divino\n/cast Favor divino\n/cast [@mouseover,help,nodead][@player] Luz Sagrada",
        "nameEn": "Divine Favor + Holy Light (100% crit)"
      },
      {
        "name": "Juramento de luz al cursor o foco",
        "code": "#showtooltip Juramento de luz\n/cast [@mouseover,help,nodead][@player] Juramento de luz",
        "nameEn": "Oath of Light on mouseover or focus"
      },
      {
        "name": "Limpiar al cursor",
        "code": "#showtooltip Limpiar\n/cast [@mouseover,help,nodead][@player] Limpiar",
        "nameEn": "Mouseover Cleanse"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Única raza Paladín en Horda: Voluntad de los Renegados salva curaciones ante miedos de jefes.",
    "bestPveReasonEn": "Only Horde Paladin race: Will of the Forsaken saves heals against boss fears.",
    "bestPvpReason": "Voluntad de los Renegados y Canibalizar te mantienen vivo en peleas largas de JcJ.",
    "bestPvpReasonEn": "Will of the Forsaken and Cannibalize sustain you through long PvP fights.",
    "titleEn": "Undead Holy Paladin — Healer (1–60 & Raids)",
    "summaryEn": "Master Undead Paladin Holy (Healer) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, paladin-sagrado talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "tauren-chaman-mejora",
    "title": "Tauren Chamán Mejora (1–60)",
    "clase": "Chamán",
    "raza": "Tauren",
    "spec": "Mejora (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "uk3c1-CjHsk",
    "talentClass": "Chamán",
    "talentPreset": "chaman-mejora",
    "summary": "Guía maestra de Tauren Chamán Mejora (DPS) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos chaman-mejora sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Interrumpir con Choque de tierra al cursor",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Mouseover Earth Shock interrupt"
      },
      {
        "name": "Golpe de tormenta + ataque automático",
        "code": "#showtooltip Golpe de tormenta\n/startattack\n/cast Golpe de tormenta",
        "nameEn": "Stormstrike + Auto Attack"
      },
      {
        "name": "Onda inferior de curación al cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover Lesser Healing Wave"
      },
      {
        "name": "Choque de llamas al cursor",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Mouseover Flame Shock"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Enhancement Shaman (1–60)",
    "summaryEn": "Master Tauren Shaman Enhancement (DPS) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, chaman-mejora talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-chaman-mejora",
    "title": "Trol Chamán Mejora (1–60)",
    "clase": "Chamán",
    "raza": "Trol",
    "spec": "Mejora (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "uk3c1-CjHsk",
    "talentClass": "Chamán",
    "talentPreset": "chaman-mejora",
    "summary": "Guía maestra de Trol Chamán Mejora (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos chaman-mejora sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Interrumpir con Choque de tierra al cursor",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Mouseover Earth Shock interrupt"
      },
      {
        "name": "Golpe de tormenta + ataque automático",
        "code": "#showtooltip Golpe de tormenta\n/startattack\n/cast Golpe de tormenta",
        "nameEn": "Stormstrike + Auto Attack"
      },
      {
        "name": "Onda inferior de curación al cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover Lesser Healing Wave"
      },
      {
        "name": "Choque de llamas al cursor",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Mouseover Flame Shock"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Enhancement Shaman (1–60)",
    "summaryEn": "Master Troll Shaman Enhancement (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, chaman-mejora talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "tauren-chaman-elem",
    "title": "Tauren Chamán Elemental (1–60)",
    "clase": "Chamán",
    "raza": "Tauren",
    "spec": "Elemental (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-elem",
    "summary": "Guía maestra de Tauren Chamán Elemental (DPS) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos chaman-elem sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Maestría de Relámpago + Cadena de relámpagos",
        "code": "#showtooltip Maestría de Relámpago\n/cast Maestría de Relámpago\n/cast Cadena de relámpagos",
        "nameEn": "Elemental Mastery + Chain Lightning"
      },
      {
        "name": "Choque de tierra al cursor (corte)",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Mouseover Earth Shock (interrupt)"
      },
      {
        "name": "Choque de llamas al cursor",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Mouseover Flame Shock"
      },
      {
        "name": "Onda inferior de curación al cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover Lesser Healing Wave"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Elemental Shaman (1–60)",
    "summaryEn": "Master Tauren Shaman Elemental (DPS) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, chaman-elem talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-chaman-elem",
    "isBestPick": true,
    "bestReason": "Rabiar acelera tu ráfaga de Descarga de relámpagos y Cadena de relámpagos en cada jefe.",
    "bestReasonEn": "Berserking speeds up Lightning Bolt and Chain Lightning burst on bosses.",
    "title": "Trol Chamán Elemental (1–60)",
    "clase": "Chamán",
    "raza": "Trol",
    "spec": "Elemental (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-elem",
    "summary": "Guía maestra de Trol Chamán Elemental (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos chaman-elem sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Maestría de Relámpago + Cadena de relámpagos",
        "code": "#showtooltip Maestría de Relámpago\n/cast Maestría de Relámpago\n/cast Cadena de relámpagos",
        "nameEn": "Elemental Mastery + Chain Lightning"
      },
      {
        "name": "Choque de tierra al cursor (corte)",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Mouseover Earth Shock (interrupt)"
      },
      {
        "name": "Choque de llamas al cursor",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Mouseover Flame Shock"
      },
      {
        "name": "Onda inferior de curación al cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover Lesser Healing Wave"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar acelera tu ráfaga de Descarga de relámpagos y Cadena de relámpagos en cada jefe.",
    "bestPveReasonEn": "Berserking speeds up Lightning Bolt and Chain Lightning burst on bosses.",
    "titleEn": "Troll Elemental Shaman (1–60)",
    "summaryEn": "Master Troll Shaman Elemental (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, chaman-elem talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-chaman-elem",
    "title": "Cielonato Formavientos Chamán Elemental (1–60)",
    "clase": "Chamán",
    "raza": "Cielonato Formavientos",
    "spec": "Elemental (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-elem",
    "summary": "Guía maestra de Cielonato Formavientos Chamán Elemental (DPS) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos chaman-elem sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Maestría de Relámpago + Cadena de relámpagos",
        "code": "#showtooltip Maestría de Relámpago\n/cast Maestría de Relámpago\n/cast Cadena de relámpagos",
        "nameEn": "Elemental Mastery + Chain Lightning"
      },
      {
        "name": "Choque de tierra al cursor (corte)",
        "code": "#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra",
        "nameEn": "Mouseover Earth Shock (interrupt)"
      },
      {
        "name": "Choque de llamas al cursor",
        "code": "#showtooltip Choque de llamas\n/cast [@mouseover,harm,nodead][] Choque de llamas",
        "nameEn": "Mouseover Flame Shock"
      },
      {
        "name": "Onda inferior de curación al cursor",
        "code": "#showtooltip Onda inferior de curación\n/cast [@mouseover,help,nodead][@player] Onda inferior de curación",
        "nameEn": "Mouseover Lesser Healing Wave"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Elemental Shaman (1–60)",
    "summaryEn": "Master Skyborne Windshaper Shaman Elemental (DPS) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, chaman-elem talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "tauren-chaman-rest",
    "title": "Tauren Chamán Restauración — Sanador (1–60)",
    "clase": "Chamán",
    "raza": "Tauren",
    "spec": "Restauración (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-rest",
    "summary": "Guía maestra de Tauren Chamán Restauración (Sanador) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos chaman-rest sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Mareas vivas al cursor",
        "code": "#showtooltip Mareas vivas\n/cast [@mouseover,help,nodead][@player] Mareas vivas",
        "nameEn": "Mouseover Riptide"
      },
      {
        "name": "Sanación en cadena al cursor",
        "code": "#showtooltip Sanación en cadena\n/cast [@mouseover,help,nodead][@player] Sanación en cadena",
        "nameEn": "Mouseover Chain Heal"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Onda de curación)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Onda de curación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Wave)"
      },
      {
        "name": "Purgar enemigo al cursor",
        "code": "#showtooltip Purgar\n/cast [@mouseover,harm,nodead][] Purgar",
        "nameEn": "Mouseover Purge"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Restoration Shaman — Healer (1–60)",
    "summaryEn": "Master Tauren Shaman Restoration (Healer) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, chaman-rest talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-chaman-rest",
    "isBestPick": true,
    "bestReason": "Rabiar dispara curas más rápidas en los momentos críticos de daño de banda.",
    "bestReasonEn": "Berserking pushes faster heals during critical raid damage spikes.",
    "title": "Trol Chamán Restauración — Sanador (1–60)",
    "clase": "Chamán",
    "raza": "Trol",
    "spec": "Restauración (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-rest",
    "summary": "Guía maestra de Trol Chamán Restauración (Sanador) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos chaman-rest sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Mareas vivas al cursor",
        "code": "#showtooltip Mareas vivas\n/cast [@mouseover,help,nodead][@player] Mareas vivas",
        "nameEn": "Mouseover Riptide"
      },
      {
        "name": "Sanación en cadena al cursor",
        "code": "#showtooltip Sanación en cadena\n/cast [@mouseover,help,nodead][@player] Sanación en cadena",
        "nameEn": "Mouseover Chain Heal"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Onda de curación)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Onda de curación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Wave)"
      },
      {
        "name": "Purgar enemigo al cursor",
        "code": "#showtooltip Purgar\n/cast [@mouseover,harm,nodead][] Purgar",
        "nameEn": "Mouseover Purge"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar dispara curas más rápidas en los momentos críticos de daño de banda.",
    "bestPveReasonEn": "Berserking pushes faster heals during critical raid damage spikes.",
    "titleEn": "Troll Restoration Shaman — Healer (1–60)",
    "summaryEn": "Master Troll Shaman Restoration (Healer) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, chaman-rest talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-chaman-rest",
    "title": "Cielonato Formavientos Chamán Restauración — Sanador (1–60)",
    "clase": "Chamán",
    "raza": "Cielonato Formavientos",
    "spec": "Restauración (Sanador)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": null,
    "talentClass": "Chamán",
    "talentPreset": "chaman-rest",
    "summary": "Guía maestra de Cielonato Formavientos Chamán Restauración (Sanador) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos chaman-rest sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Mareas vivas al cursor",
        "code": "#showtooltip Mareas vivas\n/cast [@mouseover,help,nodead][@player] Mareas vivas",
        "nameEn": "Mouseover Riptide"
      },
      {
        "name": "Sanación en cadena al cursor",
        "code": "#showtooltip Sanación en cadena\n/cast [@mouseover,help,nodead][@player] Sanación en cadena",
        "nameEn": "Mouseover Chain Heal"
      },
      {
        "name": "Emergencia (Rapidez de la Naturaleza + Onda de curación)",
        "code": "#showtooltip Rapidez de la Naturaleza\n/cast Rapidez de la Naturaleza\n/cast [@mouseover,help,nodead][@player] Onda de curación",
        "nameEn": "Emergency (Nature's Swiftness + Healing Wave)"
      },
      {
        "name": "Purgar enemigo al cursor",
        "code": "#showtooltip Purgar\n/cast [@mouseover,harm,nodead][] Purgar",
        "nameEn": "Mouseover Purge"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Restoration Shaman — Healer (1–60)",
    "summaryEn": "Master Skyborne Windshaper Shaman Restoration (Healer) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, chaman-rest talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "enano-picaro",
    "title": "Enano Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Enano",
    "spec": "Combate (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía maestra de Enano Pícaro Combate (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), Venenos Nv. 20 (+ Ganzúa 1–80), rotación paso a paso, talentos picaro-combate sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Robar en sigilo + Golpe siniestro automático",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Golpe siniestro",
        "nameEn": "Stealth Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga doble (Ráfaga con espada + Subidón de adrenalina)",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón de adrenalina",
        "nameEn": "Double Burst (Blade Flurry + Adrenaline Rush)"
      },
      {
        "name": "Patada cortando casteo al cursor",
        "code": "#showtooltip Patada\n/cast [@mouseover,harm,nodead][] Patada",
        "nameEn": "Stopcasting mouseover Kick"
      },
      {
        "name": "Ceguera rápida al cursor",
        "code": "#showtooltip Ceguera\n/cast [@mouseover,harm,nodead][] Ceguera",
        "nameEn": "Quick mouseover Blind"
      },
      {
        "name": "Esfumar de emergencia",
        "code": "#showtooltip Esfumar\n/stopattack\n/cast Esfumar",
        "nameEn": "Emergency Vanish"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Dwarf Combat Rogue (1–60)",
    "summaryEn": "Master Dwarf Rogue Combat (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), Lvl 20 Poisons quest (+ Lockpicking 1–80), step-by-step rotation, picaro-combate talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-picaro",
    "title": "Cielonato Orden Eminente Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Cielonato Orden Eminente",
    "spec": "Combate (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía maestra de Cielonato Orden Eminente Pícaro Combate (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), Venenos Nv. 20 (+ Ganzúa 1–80), rotación paso a paso, talentos picaro-combate sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Robar en sigilo + Golpe siniestro automático",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Golpe siniestro",
        "nameEn": "Stealth Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga doble (Ráfaga con espada + Subidón de adrenalina)",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón de adrenalina",
        "nameEn": "Double Burst (Blade Flurry + Adrenaline Rush)"
      },
      {
        "name": "Patada cortando casteo al cursor",
        "code": "#showtooltip Patada\n/cast [@mouseover,harm,nodead][] Patada",
        "nameEn": "Stopcasting mouseover Kick"
      },
      {
        "name": "Ceguera rápida al cursor",
        "code": "#showtooltip Ceguera\n/cast [@mouseover,harm,nodead][] Ceguera",
        "nameEn": "Quick mouseover Blind"
      },
      {
        "name": "Esfumar de emergencia",
        "code": "#showtooltip Esfumar\n/stopattack\n/cast Esfumar",
        "nameEn": "Emergency Vanish"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Pícaro Alianza: +2 % celeridad en golpes blancos dispara más venenos y energía fluida",
    "skyborneReasonEn": "Best Alliance Skyborne Rogue: +2% melee haste triggers more poisons & smooth combat flow",
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Combat Rogue (1–60)",
    "summaryEn": "Master Skyborne High Order Rogue Combat (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), Lvl 20 Poisons quest (+ Lockpicking 1–80), step-by-step rotation, picaro-combate talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "trol-picaro",
    "title": "Trol Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Trol",
    "spec": "Combate (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía maestra de Trol Pícaro Combate (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), Venenos Nv. 20 (+ Ganzúa 1–80), rotación paso a paso, talentos picaro-combate sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Robar en sigilo + Golpe siniestro automático",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Golpe siniestro",
        "nameEn": "Stealth Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga doble (Ráfaga con espada + Subidón de adrenalina)",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón de adrenalina",
        "nameEn": "Double Burst (Blade Flurry + Adrenaline Rush)"
      },
      {
        "name": "Patada cortando casteo al cursor",
        "code": "#showtooltip Patada\n/cast [@mouseover,harm,nodead][] Patada",
        "nameEn": "Stopcasting mouseover Kick"
      },
      {
        "name": "Ceguera rápida al cursor",
        "code": "#showtooltip Ceguera\n/cast [@mouseover,harm,nodead][] Ceguera",
        "nameEn": "Quick mouseover Blind"
      },
      {
        "name": "Esfumar de emergencia",
        "code": "#showtooltip Esfumar\n/stopattack\n/cast Esfumar",
        "nameEn": "Emergency Vanish"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Combat Rogue (1–60)",
    "summaryEn": "Master Troll Rogue Combat (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), Lvl 20 Poisons quest (+ Lockpicking 1–80), step-by-step rotation, picaro-combate talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "cielonato-horda-picaro",
    "title": "Cielonato Formavientos Pícaro Combate (1–60)",
    "clase": "Pícaro",
    "raza": "Cielonato Formavientos",
    "spec": "Combate (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "izIBlEAZbn4",
    "talentClass": "Pícaro",
    "talentPreset": "picaro-combate",
    "summary": "Guía maestra de Cielonato Formavientos Pícaro Combate (DPS) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), Venenos Nv. 20 (+ Ganzúa 1–80), rotación paso a paso, talentos picaro-combate sincronizados con Ventana N y 7 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Robar en sigilo + Golpe siniestro automático",
        "code": "#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Golpe siniestro",
        "nameEn": "Stealth Pick Pocket + Sinister Strike"
      },
      {
        "name": "Ráfaga doble (Ráfaga con espada + Subidón de adrenalina)",
        "code": "#showtooltip Ráfaga con espada\n/cast Ráfaga con espada\n/cast Subidón de adrenalina",
        "nameEn": "Double Burst (Blade Flurry + Adrenaline Rush)"
      },
      {
        "name": "Patada cortando casteo al cursor",
        "code": "#showtooltip Patada\n/cast [@mouseover,harm,nodead][] Patada",
        "nameEn": "Stopcasting mouseover Kick"
      },
      {
        "name": "Ceguera rápida al cursor",
        "code": "#showtooltip Ceguera\n/cast [@mouseover,harm,nodead][] Ceguera",
        "nameEn": "Quick mouseover Blind"
      },
      {
        "name": "Esfumar de emergencia",
        "code": "#showtooltip Esfumar\n/stopattack\n/cast Esfumar",
        "nameEn": "Emergency Vanish"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Pícaro Horda: +2 % celeridad cuerpo a cuerpo, +5 % contra Elementales y +30 % velocidad con Visión Cielonata",
    "skyborneReasonEn": "Best Horde Skyborne Rogue: +2% melee haste, +5% vs Elementals & +30% Skysight speed",
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Combat Rogue (1–60)",
    "summaryEn": "Master Skyborne Windshaper Rogue Combat (DPS) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), Lvl 20 Poisons quest (+ Lockpicking 1–80), step-by-step rotation, picaro-combate talents synced with the N Window, and 7 ES/EN macros."
  },
  {
    "id": "humano-cazador-bm",
    "title": "Humano Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Humano",
    "spec": "Dominio de Bestias",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Humano Cazador Dominio de Bestias (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Human Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Human Hunter Beast Mastery (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "enano-cazador-bm",
    "title": "Enano Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Enano",
    "spec": "Dominio de Bestias",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Enano Cazador Dominio de Bestias (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Dwarf Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Dwarf Hunter Beast Mastery (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-cazador-bm",
    "title": "Cielonato Orden Eminente Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Cielonato Orden Eminente",
    "spec": "Dominio de Bestias",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Cielonato Orden Eminente Cazador Dominio de Bestias (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Cazador Alianza: +2 % celeridad de disparo y Leer línea Ley para curar mascota y disparar sin parar",
    "skyborneReasonEn": "Best Alliance Skyborne Hunter: +2% ranged haste & Read Ley Line for nonstop shots",
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Bendición del viento (+2 % celeridad a distancia) y Leer línea Ley eliminan pausas entre pulls.",
    "bestPveReasonEn": "Wind Blessed (+2% ranged haste) and Read Ley Line cut drinking downtime between pulls.",
    "isBestPick": true,
    "bestReason": "Bendición del viento (+2 % celeridad a distancia) y Leer línea Ley eliminan pausas entre pulls.",
    "bestReasonEn": "Wind Blessed (+2% ranged haste) and Read Ley Line cut drinking downtime between pulls.",
    "titleEn": "Skyborne High Order Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Skyborne High Order Hunter Beast Mastery (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "tauren-cazador-bm",
    "title": "Tauren Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Tauren",
    "spec": "Dominio de Bestias",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Tauren Cazador Dominio de Bestias (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Tauren Hunter Beast Mastery (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-cazador-bm",
    "title": "Trol Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Trol",
    "spec": "Dominio de Bestias",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Trol Cazador Dominio de Bestias (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Troll Hunter Beast Mastery (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-cazador-bm",
    "title": "Cielonato Formavientos Cazador Dominio de Bestias (1–60)",
    "clase": "Cazador",
    "raza": "Cielonato Formavientos",
    "spec": "Dominio de Bestias",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-bm",
    "summary": "Guía maestra de Cielonato Formavientos Cazador Dominio de Bestias (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos cazador-bm sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Apertura universal (mascota + auto-disparo)",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "Universal opener (pet + Auto Shot)"
      },
      {
        "name": "Invocar halcón + ataque mascota",
        "code": "#showtooltip Invocar halcón\n/petattack\n/cast Invocar halcón",
        "nameEn": "Summon Hawk + pet attack"
      },
      {
        "name": "Ráfaga (Cólera de las bestias + Fuego rápido)",
        "code": "#showtooltip Cólera de las bestias\n/cast Cólera de las bestias\n/cast Fuego rápido",
        "nameEn": "Burst (Bestial Wrath + Rapid Fire)"
      },
      {
        "name": "Fingir muerte limpio (reinicio real)",
        "code": "#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte",
        "nameEn": "Clean Feign Death (true combat drop)"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isSkybornePick": true,
    "skyborneReason": "Mejor Cielonato Cazador Horda: +2 % celeridad a distancia y +30 % velocidad con Visión Cielonata para kitear",
    "skyborneReasonEn": "Best Horde Skyborne Hunter: +2% ranged haste & +30% Skysight speed for kiting",
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Beast Mastery Hunter (1–60)",
    "summaryEn": "Master Skyborne Windshaper Hunter Beast Mastery (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, cazador-bm talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-cazador-punteria",
    "title": "Humano Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Humano",
    "spec": "Puntería (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Humano Cazador Puntería (DPS) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Despiadado (+1 % crítico) potencia cada Disparo de puntería y Espíritu humano sostiene tu maná.",
    "bestPveReasonEn": "Ruthless (+1% crit) boosts every Aimed Shot and Human Spirit helps sustain mana.",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) potencia cada Disparo de puntería y Espíritu humano sostiene tu maná.",
    "bestReasonEn": "Ruthless (+1% crit) boosts every Aimed Shot and Human Spirit helps sustain mana.",
    "titleEn": "Human Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Human Hunter Marksmanship (DPS) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "enano-cazador-punteria",
    "isBestPick": false,
    "title": "Enano Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Enano",
    "spec": "Puntería (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Enano Cazador Puntería (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (Petraforma, Precisión de artesano), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Petraforma defensiva (limpiar sangrados/venenos/enfermedades)",
        "code": "#showtooltip Petraforma\n/cast Petraforma",
        "nameEn": "Defensive Stoneform (clear bleeds/poisons/diseases)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Buscar tesoro (activar en minimapa)",
        "code": "#showtooltip Buscar tesoro\n/cast Buscar tesoro",
        "nameEn": "Find Treasure (toggle minimap)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Forma de piedra quita venenos y sangrados para abrir distancia limpia contra Pícaros.",
    "bestPvpReasonEn": "Stoneform clears poisons and bleeds so you can cleanly reset range against Rogues.",
    "titleEn": "Dwarf Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Dwarf Hunter Marksmanship (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Stoneform, Artisan's Precision), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "elfo-cazador-punteria",
    "title": "Elfo de la Noche Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Elfo de la Noche",
    "spec": "Puntería (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Elfo de la Noche Cazador Puntería (DPS) (Alianza) actualizada al 18 dic 2026: Teldrassil → 60, raciales (Luz de Elune, Fusión de las Sombras), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Fusión de las Sombras (salir de combate o reset)",
        "code": "#showtooltip Fusión de las Sombras\n/stopattack\n/cast Fusión de las Sombras",
        "nameEn": "Shadowmeld (drop combat or reset)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Luz de Elune (+10 % crítico 15 s)",
        "code": "#showtooltip Luz de Elune\n/cast Luz de Elune",
        "nameEn": "Light of Elune (+10% crit 15s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Night Elf Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Night Elf Hunter Marksmanship (DPS) (Alliance) guide updated Dec 18, 2026: Teldrassil → 60, racials (Light of Elune, Shadowmeld), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-alianza-cazador-punteria",
    "title": "Cielonato Orden Eminente Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Cielonato Orden Eminente",
    "spec": "Puntería (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Cielonato Orden Eminente Cazador Puntería (DPS) (Alianza) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Leer línea Ley), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Leer línea Ley (+50 %/+100 % regeneración vida y maná)",
        "code": "#showtooltip Leer línea Ley\n/cast Leer línea Ley",
        "nameEn": "Read Ley Line (+50%/+100% HP & mana regen)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne High Order Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Skyborne High Order Hunter Marksmanship (DPS) (Alliance) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Read Ley Line), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-cazador-punteria",
    "title": "Orco Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Orco",
    "spec": "Puntería (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Orco Cazador Puntería (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": true,
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) salva tu posicionamiento frente a Pícaros y Guerreros.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) protects your kiting against Rogues and Warriors.",
    "isBestPick": false,
    "titleEn": "Orc Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Orc Hunter Marksmanship (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "tauren-cazador-punteria",
    "title": "Tauren Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Tauren",
    "spec": "Puntería (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Tauren Cazador Puntería (DPS) (Horda) actualizada al 18 dic 2026: Mulgore → 60, raciales (Pisotón de guerra, Aguante), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Pisotón de guerra (aturdir 2 s en área 8 m)",
        "code": "#showtooltip Pisotón de guerra\n/cast Pisotón de guerra",
        "nameEn": "War Stomp (2s AoE stun, 8 yd)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Correr planicies (carrera prolongada sin montura)",
        "code": "#showtooltip Correr planicies\n/cast Correr planicies",
        "nameEn": "Plainsrunning (sustained travel speed)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Tauren Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Tauren Hunter Marksmanship (DPS) (Horde) guide updated Dec 18, 2026: Mulgore → 60, racials (War Stomp, Endurance), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-cazador-punteria",
    "isBestPick": true,
    "bestReason": "Rabiar acelera cada Disparo de puntería y Tiro firme y Matabestias suma daño en mundo abierto.",
    "bestReasonEn": "Berserking speeds up Aimed Shot and Steady Shot while Beast Slaying boosts leveling.",
    "title": "Trol Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Trol",
    "spec": "Puntería (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Trol Cazador Puntería (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": false,
    "bestPveReason": "Rabiar acelera cada Disparo de puntería y Tiro firme y Matabestias suma daño en mundo abierto.",
    "bestPveReasonEn": "Berserking speeds up Aimed Shot and Steady Shot while Beast Slaying boosts leveling.",
    "titleEn": "Troll Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Troll Hunter Marksmanship (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "cielonato-horda-cazador-punteria",
    "title": "Cielonato Formavientos Cazador Puntería — DPS (1–60)",
    "clase": "Cazador",
    "raza": "Cielonato Formavientos",
    "spec": "Puntería (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "PZ137y4aLE8",
    "talentClass": "Cazador",
    "talentPreset": "cazador-punteria",
    "summary": "Guía maestra de Cielonato Formavientos Cazador Puntería (DPS) (Horda) actualizada al 18 dic 2026: Isla de Zephras → 60, raciales (Bendición del viento, Visión cielonata), rotación paso a paso, talentos cazador-punteria sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Visión cielonata (+15 % velocidad a pie y montura 30 s)",
        "code": "#showtooltip Visión cielonata\n/cast Visión cielonata",
        "nameEn": "Skysight (+15% foot & mount speed 30s)"
      },
      {
        "name": "Apertura Francotirador + ataque mascota",
        "code": "#showtooltip Disparo de francotirador\n/petattack\n/cast Disparo de francotirador",
        "nameEn": "Sniper Shot opener + pet attack"
      },
      {
        "name": "Auto-disparo sin cancelarse",
        "code": "#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático",
        "nameEn": "No-cancel Auto Shot"
      },
      {
        "name": "Fingir muerte + Trampa congelante",
        "code": "#showtooltip Trampa congelante\n/stopattack\n/petfollow\n/cast Fingir muerte\n/cast Trampa congelante",
        "nameEn": "Feign Death + Freezing Trap"
      },
      {
        "name": "Disparo disperso rápido al cursor",
        "code": "#showtooltip Disparo disperso\n/cast [@mouseover,harm,nodead][] Disparo disperso",
        "nameEn": "Quick mouseover Scatter Shot"
      },
      {
        "name": "Caminar sobre el aire (planeo 10 s)",
        "code": "#showtooltip Caminar sobre el aire\n/cast Caminar sobre el aire",
        "nameEn": "Walk on Air (10s glide)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Skyborne Windshaper Marksmanship Hunter — DPS (1–60)",
    "summaryEn": "Master Skyborne Windshaper Hunter Marksmanship (DPS) (Horde) guide updated Dec 18, 2026: Zephras Isle → 60, racials (Wind Blessed, Skysight), step-by-step rotation, cazador-punteria talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "gnomo-brujo-afliccion",
    "title": "Gnomo Brujo Aflicción (1–60)",
    "clase": "Brujo",
    "raza": "Gnomo",
    "spec": "Aflicción (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-afliccion",
    "summary": "Guía maestra de Gnomo Brujo Aflicción (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos brujo-afliccion sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Abisario todo en uno (invocar o Tormento)",
        "code": "/cast [pet] Tormento; [nopet] Invocar a abisario\n/petattack [pet]",
        "nameEn": "All-in-one Voidwalker (Summon or Torment)"
      },
      {
        "name": "3 DoTs + Arruinar en 1 botón",
        "code": "#showtooltip\n/petattack\n/castsequence reset=target Corrupción, Terror de agonía, Succionar vida, Arruinar",
        "nameEn": "3 DoTs + Blight in 1 button"
      },
      {
        "name": "Súcubo todo en uno",
        "code": "#showtooltip\n/cast [nopet] Invocar a súcubo; [pet:Súcubo] Látigo doloroso\n/petattack [pet]",
        "nameEn": "All-in-one Succubus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Gnome Affliction Warlock (1–60)",
    "summaryEn": "Master Gnome Warlock Affliction (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, brujo-afliccion talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-brujo-afliccion",
    "title": "No-Muerto Brujo Aflicción (1–60)",
    "clase": "Brujo",
    "raza": "No-Muerto",
    "spec": "Aflicción (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-afliccion",
    "summary": "Guía maestra de No-Muerto Brujo Aflicción (DPS) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos brujo-afliccion sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Abisario todo en uno (invocar o Tormento)",
        "code": "/cast [pet] Tormento; [nopet] Invocar a abisario\n/petattack [pet]",
        "nameEn": "All-in-one Voidwalker (Summon or Torment)"
      },
      {
        "name": "3 DoTs + Arruinar en 1 botón",
        "code": "#showtooltip\n/petattack\n/castsequence reset=target Corrupción, Terror de agonía, Succionar vida, Arruinar",
        "nameEn": "3 DoTs + Blight in 1 button"
      },
      {
        "name": "Súcubo todo en uno",
        "code": "#showtooltip\n/cast [nopet] Invocar a súcubo; [pet:Súcubo] Látigo doloroso\n/petattack [pet]",
        "nameEn": "All-in-one Succubus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Undead Affliction Warlock (1–60)",
    "summaryEn": "Master Undead Warlock Affliction (DPS) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, brujo-afliccion talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-brujo-afliccion",
    "title": "Trol Brujo Aflicción (1–60)",
    "clase": "Brujo",
    "raza": "Trol",
    "spec": "Aflicción (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-afliccion",
    "summary": "Guía maestra de Trol Brujo Aflicción (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos brujo-afliccion sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Abisario todo en uno (invocar o Tormento)",
        "code": "/cast [pet] Tormento; [nopet] Invocar a abisario\n/petattack [pet]",
        "nameEn": "All-in-one Voidwalker (Summon or Torment)"
      },
      {
        "name": "3 DoTs + Arruinar en 1 botón",
        "code": "#showtooltip\n/petattack\n/castsequence reset=target Corrupción, Terror de agonía, Succionar vida, Arruinar",
        "nameEn": "3 DoTs + Blight in 1 button"
      },
      {
        "name": "Súcubo todo en uno",
        "code": "#showtooltip\n/cast [nopet] Invocar a súcubo; [pet:Súcubo] Látigo doloroso\n/petattack [pet]",
        "nameEn": "All-in-one Succubus"
      },
      {
        "name": "Varita sin cancelarse",
        "code": "#showtooltip Disparar\n/cast !Disparar",
        "nameEn": "No-cancel wand"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Affliction Warlock (1–60)",
    "summaryEn": "Master Troll Warlock Affliction (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, brujo-afliccion talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "humano-brujo-demonologia",
    "isBestPick": true,
    "bestReason": "Despiadado (+1 % crítico) y +10 % Espíritu acompañan bien el daño continuo de tu demonio.",
    "bestReasonEn": "Ruthless (+1% crit) and +10% Spirit support your demon sustained damage well.",
    "title": "Humano Brujo Demonología — DPS (1–60)",
    "clase": "Brujo",
    "raza": "Humano",
    "spec": "Demonología (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-demonologia",
    "summary": "Guía maestra de Humano Brujo Demonología (DPS) (Alianza) actualizada al 18 dic 2026: Bosque de Elwynn → 60, raciales (Despiadado, El espíritu humano), rotación paso a paso, talentos brujo-demonologia sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de supervivencia (anti-aturdimiento) + ataque",
        "code": "#showtooltip Voluntad de supervivencia\n/cast Voluntad de supervivencia",
        "nameEn": "Will to Survive (anti-stun) + attack"
      },
      {
        "name": "Dolor abrasador con ataque de mascota (obligatoria Demo)",
        "code": "#showtooltip Dolor abrasador\n/petattack\n/cast Dolor abrasador",
        "nameEn": "Searing Pain + pet attack (Demo staple)"
      },
      {
        "name": "Invocación de emergencia (Dominio de lo maldito + Abisario)",
        "code": "#showtooltip Dominio de lo maldito\n/cast Dominio de lo maldito\n/cast Invocar a abisario",
        "nameEn": "Emergency Summon (Fel Domination + Voidwalker)"
      },
      {
        "name": "Diablillo todo en uno",
        "code": "#showtooltip Invocar a diablillo\n/cast [nopet] Invocar a diablillo\n/petattack [pet]",
        "nameEn": "All-in-one Imp"
      },
      {
        "name": "Quemadura de las Sombras rápida",
        "code": "#showtooltip Quemadura de las Sombras\n/cast [@mouseover,harm,nodead][] Quemadura de las Sombras",
        "nameEn": "Quick Shadowburn"
      },
      {
        "name": "Percepción (cazar sigilo)",
        "code": "#showtooltip Percepción\n/cast Percepción",
        "nameEn": "Perception (detect stealth)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Despiadado (+1 % crítico) y +10 % Espíritu acompañan bien el daño continuo de tu demonio.",
    "bestPveReasonEn": "Ruthless (+1% crit) and +10% Spirit support your demon sustained damage well.",
    "bestPvpReason": "Voluntad de sobrevivir te saca del aturdimiento mientras tu mascota controla al rival.",
    "bestPvpReasonEn": "Will to Survive clears stuns while your pet keeps pressure on the target.",
    "titleEn": "Human Demonology Warlock — DPS (1–60)",
    "summaryEn": "Master Human Warlock Demonology (DPS) (Alliance) guide updated Dec 18, 2026: Elwynn Forest → 60, racials (Ruthless, The Human Spirit), step-by-step rotation, brujo-demonologia talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "gnomo-brujo-demonologia",
    "title": "Gnomo Brujo Demonología — DPS (1–60)",
    "clase": "Brujo",
    "raza": "Gnomo",
    "spec": "Demonología (DPS)",
    "faction": "Alianza",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-demonologia",
    "summary": "Guía maestra de Gnomo Brujo Demonología (DPS) (Alianza) actualizada al 18 dic 2026: Dun Morogh → 60, raciales (¡Eureka!, Mente expansiva), rotación paso a paso, talentos brujo-demonologia sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "¡Eureka! (ráfaga +10 % daño/sanación y −10 % costo)",
        "code": "#showtooltip ¡Eureka!\n/cast ¡Eureka!",
        "nameEn": "Eureka! (+10% damage/healing & −10% cost burst)"
      },
      {
        "name": "Dolor abrasador con ataque de mascota (obligatoria Demo)",
        "code": "#showtooltip Dolor abrasador\n/petattack\n/cast Dolor abrasador",
        "nameEn": "Searing Pain + pet attack (Demo staple)"
      },
      {
        "name": "Invocación de emergencia (Dominio de lo maldito + Abisario)",
        "code": "#showtooltip Dominio de lo maldito\n/cast Dominio de lo maldito\n/cast Invocar a abisario",
        "nameEn": "Emergency Summon (Fel Domination + Voidwalker)"
      },
      {
        "name": "Diablillo todo en uno",
        "code": "#showtooltip Invocar a diablillo\n/cast [nopet] Invocar a diablillo\n/petattack [pet]",
        "nameEn": "All-in-one Imp"
      },
      {
        "name": "Quemadura de las Sombras rápida",
        "code": "#showtooltip Quemadura de las Sombras\n/cast [@mouseover,harm,nodead][] Quemadura de las Sombras",
        "nameEn": "Quick Shadowburn"
      },
      {
        "name": "Artista del escape (quitar raíces/frenos + 3 s inmune)",
        "code": "#showtooltip Artista del escape\n/cast Artista del escape",
        "nameEn": "Escape Artist (clear roots/snares + 3s immune)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Gnome Demonology Warlock — DPS (1–60)",
    "summaryEn": "Master Gnome Warlock Demonology (DPS) (Alliance) guide updated Dec 18, 2026: Dun Morogh → 60, racials (Eureka!, Expansive Mind), step-by-step rotation, brujo-demonologia talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "orco-brujo-demonologia",
    "isBestPick": true,
    "bestReason": "Comandar (+5 % daño de mascota) escala directo con Enlace de alma y tu Guardia vil.",
    "bestReasonEn": "Command (+5% pet damage) scales directly with Soul Link and your Felguard.",
    "title": "Orco Brujo Demonología — DPS (1–60)",
    "clase": "Brujo",
    "raza": "Orco",
    "spec": "Demonología (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-demonologia",
    "summary": "Guía maestra de Orco Brujo Demonología (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Furia sangrienta, Firmeza), rotación paso a paso, talentos brujo-demonologia sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Furia sangrienta (+10 % Poder de Ataque y Poder con hechizos)",
        "code": "#showtooltip Furia sangrienta\n/cast Furia sangrienta",
        "nameEn": "Blood Fury (+10% AP & Spell Power)"
      },
      {
        "name": "Dolor abrasador con ataque de mascota (obligatoria Demo)",
        "code": "#showtooltip Dolor abrasador\n/petattack\n/cast Dolor abrasador",
        "nameEn": "Searing Pain + pet attack (Demo staple)"
      },
      {
        "name": "Invocación de emergencia (Dominio de lo maldito + Abisario)",
        "code": "#showtooltip Dominio de lo maldito\n/cast Dominio de lo maldito\n/cast Invocar a abisario",
        "nameEn": "Emergency Summon (Fel Domination + Voidwalker)"
      },
      {
        "name": "Diablillo todo en uno",
        "code": "#showtooltip Invocar a diablillo\n/cast [nopet] Invocar a diablillo\n/petattack [pet]",
        "nameEn": "All-in-one Imp"
      },
      {
        "name": "Quemadura de las Sombras rápida",
        "code": "#showtooltip Quemadura de las Sombras\n/cast [@mouseover,harm,nodead][] Quemadura de las Sombras",
        "nameEn": "Quick Shadowburn"
      },
      {
        "name": "Trizar maldición (limpiar maldición + −5 % daño mágico)",
        "code": "#showtooltip Trizar maldición\n/cast Trizar maldición",
        "nameEn": "Curse Shatter (remove curse + −5% magic dmg)"
      }
    ],
    "isBestPve": true,
    "isBestPvp": true,
    "bestPveReason": "Comandar (+5 % daño de mascota) escala directo con Enlace de alma y tu Guardia vil.",
    "bestPveReasonEn": "Command (+5% pet damage) scales directly with Soul Link and your Felguard.",
    "bestPvpReason": "Reciedumbre (−20 % aturdimiento) sumado a Enlace de alma te vuelve un muro difícil de tumbar.",
    "bestPvpReasonEn": "Hardiness (-20% stun duration) stacked with Soul Link makes you extremely hard to kill.",
    "titleEn": "Orc Demonology Warlock — DPS (1–60)",
    "summaryEn": "Master Orc Warlock Demonology (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Blood Fury, Hardiness), step-by-step rotation, brujo-demonologia talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "nomuerto-brujo-demonologia",
    "title": "No-Muerto Brujo Demonología — DPS (1–60)",
    "clase": "Brujo",
    "raza": "No-Muerto",
    "spec": "Demonología (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-demonologia",
    "summary": "Guía maestra de No-Muerto Brujo Demonología (DPS) (Horda) actualizada al 18 dic 2026: Claros de Tirisfal → 60, raciales (Voluntad de los Renegados, Canibalizar), rotación paso a paso, talentos brujo-demonologia sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Voluntad de los Renegados (quitar Miedo/Sueño/Hechizo)",
        "code": "#showtooltip Voluntad de los Renegados\n/cast Voluntad de los Renegados",
        "nameEn": "Will of the Forsaken (clear Fear/Sleep/Charm)"
      },
      {
        "name": "Dolor abrasador con ataque de mascota (obligatoria Demo)",
        "code": "#showtooltip Dolor abrasador\n/petattack\n/cast Dolor abrasador",
        "nameEn": "Searing Pain + pet attack (Demo staple)"
      },
      {
        "name": "Invocación de emergencia (Dominio de lo maldito + Abisario)",
        "code": "#showtooltip Dominio de lo maldito\n/cast Dominio de lo maldito\n/cast Invocar a abisario",
        "nameEn": "Emergency Summon (Fel Domination + Voidwalker)"
      },
      {
        "name": "Diablillo todo en uno",
        "code": "#showtooltip Invocar a diablillo\n/cast [nopet] Invocar a diablillo\n/petattack [pet]",
        "nameEn": "All-in-one Imp"
      },
      {
        "name": "Quemadura de las Sombras rápida",
        "code": "#showtooltip Quemadura de las Sombras\n/cast [@mouseover,harm,nodead][] Quemadura de las Sombras",
        "nameEn": "Quick Shadowburn"
      },
      {
        "name": "Canibalizar (7 % vida y 7 % maná cada 2 s)",
        "code": "#showtooltip Canibalizar\n/cast Canibalizar",
        "nameEn": "Cannibalize (7% HP & 7% mana every 2s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Undead Demonology Warlock — DPS (1–60)",
    "summaryEn": "Master Undead Warlock Demonology (DPS) (Horde) guide updated Dec 18, 2026: Tirisfal Glades → 60, racials (Will of the Forsaken, Cannibalize), step-by-step rotation, brujo-demonologia talents synced with the N Window, and 6 ES/EN macros."
  },
  {
    "id": "trol-brujo-demonologia",
    "title": "Trol Brujo Demonología — DPS (1–60)",
    "clase": "Brujo",
    "raza": "Trol",
    "spec": "Demonología (DPS)",
    "faction": "Horda",
    "updated": "23 dic 2026",
    "youtubeId": "jiblV7RfWNU",
    "talentClass": "Brujo",
    "talentPreset": "brujo-demonologia",
    "summary": "Guía maestra de Trol Brujo Demonología (DPS) (Horda) actualizada al 18 dic 2026: Durotar → 60, raciales (Iracundia, Regeneración rápida), rotación paso a paso, talentos brujo-demonologia sincronizados con Ventana N y 6 macros ES/EN.",
    "macros": [
      {
        "name": "Iracundia (+10 % velocidad de ataque y lanzamiento 15 s)",
        "code": "#showtooltip Iracundia\n/cast Iracundia",
        "nameEn": "Berserking (+10% attack & cast speed 15s)"
      },
      {
        "name": "Dolor abrasador con ataque de mascota (obligatoria Demo)",
        "code": "#showtooltip Dolor abrasador\n/petattack\n/cast Dolor abrasador",
        "nameEn": "Searing Pain + pet attack (Demo staple)"
      },
      {
        "name": "Invocación de emergencia (Dominio de lo maldito + Abisario)",
        "code": "#showtooltip Dominio de lo maldito\n/cast Dominio de lo maldito\n/cast Invocar a abisario",
        "nameEn": "Emergency Summon (Fel Domination + Voidwalker)"
      },
      {
        "name": "Diablillo todo en uno",
        "code": "#showtooltip Invocar a diablillo\n/cast [nopet] Invocar a diablillo\n/petattack [pet]",
        "nameEn": "All-in-one Imp"
      },
      {
        "name": "Quemadura de las Sombras rápida",
        "code": "#showtooltip Quemadura de las Sombras\n/cast [@mouseover,harm,nodead][] Quemadura de las Sombras",
        "nameEn": "Quick Shadowburn"
      },
      {
        "name": "Regeneración rápida (curar 50 % HP en 6 s)",
        "code": "#showtooltip Regeneración rápida\n/cast Regeneración rápida",
        "nameEn": "Rapid Regeneration (heal 50% HP over 6s)"
      }
    ],
    "isBestPve": false,
    "isBestPvp": false,
    "isBestPick": false,
    "titleEn": "Troll Demonology Warlock — DPS (1–60)",
    "summaryEn": "Master Troll Warlock Demonology (DPS) (Horde) guide updated Dec 18, 2026: Durotar → 60, racials (Berserking, Rapid Regeneration), step-by-step rotation, brujo-demonologia talents synced with the N Window, and 6 ES/EN macros."
  }
];
