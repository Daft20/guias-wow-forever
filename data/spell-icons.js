export const SPELL_ICONS = [
  ['Descarga de Escarcha mejorada', 'assets/iconos/descarga_de_escarcha_mejorada.jpg'],
  ['Descarga de Escarcha', 'assets/iconos/descarga_de_escarcha.jpg'],
  ['Nova de Escarcha mejorada', 'assets/iconos/nova_de_escarcha_mejorada.jpg'],
  ['Nova de Escarcha', 'assets/iconos/nova_de_escarcha.jpg'],
  ['Ventisca mejorada', 'assets/iconos/ventisca_mejorada.jpg'],
  ['Ventisca', 'assets/iconos/ventisca.jpg'],
  ['Cono de frío mejorado', 'assets/iconos/cono_de_frio_mejorado.jpg'],
  ['Cono de frío', 'assets/iconos/cono_de_frio.jpg'],
  ['Canalización de Escarcha', 'assets/iconos/canalizacion_de_escarcha.jpg'],
  ['Custodia de Escarcha', 'assets/iconos/custodia_de_escarcha.jpg'],
  ['Custodia de Fuego', 'assets/iconos/custodia_de_fuego.jpg'],
  ['Armadura de Escarcha', 'assets/iconos/armadura_de_escarcha.jpg'],
  ['Armadura de hielo', 'assets/iconos/armadura_de_hielo.jpg'],
  ['Barrera de hielo', 'assets/iconos/barrera_de_hielo.jpg'],
  ['Bloqueo de hielo', 'assets/iconos/bloqueo_de_hielo.jpg'],
  ['Lanza de hielo', 'assets/iconos/lanza_de_hielo.jpg'],
  ['Dedos de Escarcha', 'assets/iconos/dedos_de_escarcha.jpg'],
  ['Escalofrío del invierno', 'assets/iconos/escalofrio_del_invierno.jpg'],
  ['Escarcha permanente', 'assets/iconos/escarcha_permanente.jpg'],
  ['Fragmentos de hielo', 'assets/iconos/fragmentos_de_hielo.jpg'],
  ['Mordedura helada', 'assets/iconos/mordedura_helada.jpg'],
  ['Mordiescarcha', 'assets/iconos/mordiescarcha.jpg'],
  ['Alcance ártico', 'assets/iconos/alcance_artico.jpg'],
  ['Precisión', 'assets/iconos/precision.jpg'],
  ['Trizar', 'assets/iconos/trizar.jpg'],
  ['Bola de Fuego', 'assets/iconos/bola_de_fuego.jpg'],
  ['Explosión de Fuego', 'assets/iconos/explosion_de_fuego.jpg'],
  ['Fogonazo', 'assets/iconos/fogonazo.jpg'],
  ['Deflagración Arcana', 'assets/iconos/deflagracion_arcana.jpg'],
  ['Concentración Arcana', 'assets/iconos/concentracion_arcana.jpg'],
  ['Recuperación Arcana', 'assets/iconos/recuperacion_arcana.jpg'],
  ['Meditación Arcana', 'assets/talentos/spell_shadow_siphonmana.png'],
  ['Sutileza Arcana', 'assets/talentos/spell_holy_dispelmagic.png'],
  ['Impacto Arcano', 'assets/talentos/spell_nature_wispsplode.png'],
  ['Intelecto Arcano', 'assets/iconos/intelecto_arcano.jpg'],
  ['Misiles Arcanos', 'assets/iconos/misiles_arcanos.jpg'],
  ['Traslación', 'assets/iconos/traslacion.jpg'],
  ['Evocación', 'assets/iconos/evocacion.jpg'],
  ['Polimorfia', 'assets/iconos/polimorfia.jpg'],
  ['Contrahechizo', 'assets/iconos/contrahechizo.jpg'],
  ['Crear agua', 'assets/iconos/crear_agua.jpg'],
  ['Conjurar comida', 'assets/iconos/conjurar_comida.jpg'],
  ['Sastrería', 'assets/iconos/sastreria.jpg'],
  ['Encantamiento', 'assets/iconos/encantamiento.jpg'],
  ['Primeros auxilios', 'assets/iconos/primeros_auxilios.jpg']
];

const MAP = new Map(SPELL_ICONS);
const REGEX = new RegExp(
  `(?<![\\wÁÉÍÓÚÜÑáéíóúüñ])(${SPELL_ICONS.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\wÁÉÍÓÚÜÑáéíóúüñ])`,
  'g'
);

export function enrichSpells(text) {
  return String(text).replace(REGEX, (match) => {
    const src = MAP.get(match);
    if (!src) return match;
    return `<span class="spell-chip"><img src="${src}" alt="" loading="lazy" />${match}</span>`;
  });
}
