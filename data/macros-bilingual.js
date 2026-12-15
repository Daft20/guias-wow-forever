// Plantillas universales (Las 5 Macros Obligatorias) + diccionario ES -> EN para el cliente WoW Forever 1.60.1

export const SPELL_ES_TO_EN = {
  'Palabra de las Sombras: Dolor': 'Shadow Word: Pain',
  'Palabra de poder: escudo': 'Power Word: Shield',
  'Onda inferior de curación': 'Lesser Healing Wave',
  'Bendición de Protección': 'Blessing of Protection',
  'Maestría de Relámpago': 'Lightning Mastery',
  'Tótem Nexo Terrestre': 'Earthbind Totem',
  'Cólera de las bestias': 'Bestial Wrath',
  'Martillo de justicia': 'Hammer of Justice',
  'Curación en cadena': 'Chain Heal',
  'Sanación en cadena': 'Chain Heal',
  'Golpe de tormenta': 'Stormstrike',
  'Disparo automático': 'Auto Shot',
  'Ráfaga con espada': 'Blade Flurry',
  'Onda de curación': 'Healing Wave',
  'Terror de agonía': 'Bane of Agony',
  'Maldición de agonía': 'Curse of Agony',
  'Actitud defensiva': 'Defensive Stance',
  'Furia sangrienta': 'Blood Fury',
  'Pisotón de guerra': 'War Stomp',
  'Bloqueo de hielo': 'Ice Block',
  'Toque de sanación': 'Healing Touch',
  'Invocar a abisario': 'Summon Voidwalker',
  'Invocar a súcubo': 'Summon Succubus',
  'Tiro automático': 'Auto Shot',
  'Tótem abrasador': 'Searing Totem',
  'Succionar vida': 'Siphon Life',
  'Grito de guerra': 'Battle Shout',
  'Golpe siniestro': 'Sinister Strike',
  'Choque de llamas': 'Flame Shock',
  'Choque de tierra': 'Earth Shock',
  'Látigo doloroso': 'Lash of Pain',
  'Forma acuática': 'Aquatic Form',
  'Nova de Fuego': 'Fire Nova',
  'Fingir muerte': 'Feign Death',
  'Forma de viaje': 'Travel Form',
  'Invocar halcón': 'Call Hawk',
  'Escudo divino': 'Divine Shield',
  'Golpe Sagrado': 'Holy Strike',
  'Arrepentimiento': 'Repentance',
  'Golpe mortal': 'Mortal Strike',
  'Fuego rápido': 'Rapid Fire',
  'Luz de Elune': 'Light of Elune',
  'Forma felina': 'Cat Form',
  'Contrahechizo': 'Counterspell',
  'Corrupción': 'Corruption',
  'Golpe bajo': 'Cheap Shot',
  'Polimorfia': 'Polymorph',
  'Seducción': 'Seduction',
  'Abisario': 'Voidwalker',
  'Apuñalar': 'Shank',
  'Disparar': 'Shoot',
  'Embestir': 'Charge',
  'Fogonazo': 'Flamestrike',
  'Iracundia': 'Berserking',
  'Sentencia': 'Judgement',
  'Tormento': 'Torment',
  'Arruinar': 'Blight',
  'Silencio': 'Silence',
  'Revancha': 'Revenge',
  'Lanzarse': 'Dash',
  'Irritar': 'Taunt',
  'Súcubo': 'Succubus',
  'Patada': 'Kick',
  'Renacer': 'Rebirth',
  'Revivir': 'Revive',
  'Robar': 'Pick Pocket',
  'Zarpa': 'Claw',
  'Rejuvenecimiento': 'Rejuvenation'
};

// Ordenados de mayor a menor longitud para evitar reemplazos parciales
const SORTED_SPELLS = Object.entries(SPELL_ES_TO_EN).sort((a, b) => b[0].length - a[0].length);

export function translateMacroToEnglish(code) {
  if (!code) return '';
  let out = code;
  for (const [es, en] of SORTED_SPELLS) {
    const escaped = es.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(escaped, 'g'), en);
  }
  return out;
}

export const UNIVERSAL_MACROS = [
  {
    id: 'macro-1-startattack',
    badge: 'MACRO #1 · MELEE Y APERTURA',
    title: 'Ataque automático integrado (Guerrero, Paladín, Pícaro, Chamán, Druida)',
    why: 'Evita quedarte mirando al enemigo sin pegar golpes blancos cuando aún te faltan 2 puntos de ira, energía o maná. En Pícaro añade Robar automático al abrir en sigilo.',
    variants: [
      {
        label: 'Guerrero Armas (Golpe mortal)',
        es: '#showtooltip Golpe mortal\n/startattack\n/cast Golpe mortal',
        en: '#showtooltip Mortal Strike\n/startattack\n/cast Mortal Strike'
      },
      {
        label: 'Pícaro (Robar en sigilo + Golpe siniestro)',
        es: '#showtooltip Golpe siniestro\n/cast [stealth] Robar\n/startattack\n/cast Golpe siniestro',
        en: '#showtooltip Sinister Strike\n/cast [stealth] Pick Pocket\n/startattack\n/cast Sinister Strike'
      },
      {
        label: 'Paladín (Golpe Sagrado) / Chamán (Golpe de tormenta)',
        es: '#showtooltip Golpe Sagrado\n/startattack\n/cast Golpe Sagrado',
        en: '#showtooltip Holy Strike\n/startattack\n/cast Holy Strike'
      }
    ]
  },
  {
    id: 'macro-2-mouseover',
    badge: 'MACRO #2 · CURAR, ESCUDAR O CORTAR SIN SOLTAR AL JEFE',
    title: 'Mouseover inteligente (@mouseover)',
    why: 'Pasa el cursor por encima de la barra de tu aliado (para escudar o curar) o sobre otro enemigo (para cortar o provocar) sin perder jamás tu objetivo principal.',
    variants: [
      {
        label: 'Sacerdote / Healer (Escudo o cura al pasar el ratón)',
        es: '#showtooltip Palabra de poder: escudo\n/cast [@mouseover,help,nodead][] Palabra de poder: escudo',
        en: '#showtooltip Power Word: Shield\n/cast [@mouseover,help,nodead][] Power Word: Shield'
      },
      {
        label: 'Cortar o Provocar al cursor (Choque de tierra / Irritar)',
        es: '#showtooltip Choque de tierra\n/stopcasting\n/cast [@mouseover,harm,nodead][] Choque de tierra',
        en: '#showtooltip Earth Shock\n/stopcasting\n/cast [@mouseover,harm,nodead][] Earth Shock'
      }
    ]
  },
  {
    id: 'macro-3-antitrabas',
    badge: 'MACRO #3 · CERO TRABAS EN VARITA E INMUNIDAD',
    title: 'Varita continua (!Disparar) y Doble Toque (/cancelaura)',
    why: 'El signo ! impide que machacar la tecla apague tu varita o arco. Y /cancelaura te deja entrar y salir de Bloqueo de hielo o Escudo divino con la misma tecla.',
    variants: [
      {
        label: 'Mago / Sacerdote / Brujo (Varita sin cancelarse)',
        es: '#showtooltip Disparar\n/cast !Disparar',
        en: '#showtooltip Shoot\n/cast !Shoot'
      },
      {
        label: 'Mago (Bloqueo de hielo entrar/salir) · Paladín (Escudo divino)',
        es: '#showtooltip Bloqueo de hielo\n/cancelaura Bloqueo de hielo\n/cast Bloqueo de hielo',
        en: '#showtooltip Ice Block\n/cancelaura Ice Block\n/cast Ice Block'
      }
    ]
  },
  {
    id: 'macro-4-burst',
    badge: 'MACRO #4 · RÁFAGA EXPLOSIVA EN 1 TECLA (0 GCD)',
    title: 'Racial activa + Abalorio (ranura 13) + Golpe principal',
    why: 'Las raciales activas de Forever (Furia sangrienta, Iracundia, Luz de Elune) y el abalorio superior (/use 13) no consumen tiempo global: se encienden todos al instante en un solo toque.',
    variants: [
      {
        label: 'Orco Guerrero (Furia sangrienta + Abalorio + Golpe mortal)',
        es: '#showtooltip Golpe mortal\n/cast Furia sangrienta\n/use 13\n/cast Golpe mortal',
        en: '#showtooltip Mortal Strike\n/cast Blood Fury\n/use 13\n/cast Mortal Strike'
      },
      {
        label: 'Trol / Elfo (cambia Furia sangrienta por Iracundia o Luz de Elune)',
        es: '#showtooltip Fogonazo\n/cast Iracundia\n/use 13\n/cast Fogonazo',
        en: '#showtooltip Flamestrike\n/cast Berserking\n/use 13\n/cast Flamestrike'
      }
    ]
  },
  {
    id: 'macro-5-pet',
    badge: 'MACRO #5 · CONTROL DE MASCOTA Y REINICIO REAL',
    title: 'Mascota en segundo 0 y Fingir muerte sin traición',
    why: 'Manda a tu mascota al instante con tu primer disparo y frena tanto tu ataque como el de tu mascota cuando tiras Fingir muerte para que el combate se reinicie de verdad.',
    variants: [
      {
        label: 'Cazador / Brujo (Apertura automática con mascota)',
        es: '#showtooltip Disparo automático\n/petattack\n/cast !Disparo automático',
        en: '#showtooltip Auto Shot\n/petattack\n/cast !Auto Shot'
      },
      {
        label: 'Cazador (Fingir muerte limpio)',
        es: '#showtooltip Fingir muerte\n/stopattack\n/petfollow\n/cast Fingir muerte',
        en: '#showtooltip Feign Death\n/stopattack\n/petfollow\n/cast Feign Death'
      }
    ]
  }
];
