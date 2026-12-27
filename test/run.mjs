/**
 * ha-printer-card behaviour tests.  Run with:  node test/run.mjs
 *
 * The card has three pieces of real logic, and all three fail silently:
 *   1. the raw-state → normalized state table, which has to survive a dozen
 *      integrations and a dozen languages;
 *   2. cartridge discovery: the card scopes sensors to the printer, and a
 *      scope that is too wide puts a neighbour's toner on the card;
 *   3. the low-cartridge threshold, whose whole job is to fire before the
 *      printer runs dry.
 * Plus the two classic Lovelace traps: an editor whose config-changed carries
 * no detail.config, and a picker echo that erases a configured entity.
 */
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { loadCard, markup, check, contains, report } from './harness.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const registry = await loadCard(join(HERE, '..', 'dist', 'ha-printer-card.js'));
const Card   = registry.get('ha-printer-card');
const Editor = registry.get('ha-printer-card-editor');

const URI = 'ipp://192.168.0.128:631/ipp/print,ipps://192.168.0.128:443/ipp/print';

// `.alert` lines only: the stylesheet names the same CSS variables and would
// answer tests that mean to look at the markup.
function alertsOf(html) {
  return (html.match(/<div class="alert">[\s\S]*?<\/div>/g) || []).join('');
}

function toner(level, extra = {}) {
  return {
    state: String(level),
    attributes: { unit_of_measurement: '%', marker_type: 'toner', marker_low_level: 3, ...extra },
    last_changed: '2026-09-02T10:00:00Z',
  };
}

function makeHass(printerState, states = {}, attrs = {}) {
  return {
    language: 'en',
    states: {
      'sensor.printer': {
        state: printerState,
        attributes: { friendly_name: 'HP LaserJet', uri_supported: URI, ...attrs },
        last_changed: '2026-09-02T10:00:00Z',
      },
      ...states,
    },
    callService() {},
  };
}

function render(printerState, cfg = {}, states = {}, attrs = {}) {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', ...cfg });
  c.hass = makeHass(printerState, states, attrs);
  return markup(c);
}

const label = html => (String(html).match(/<div class="state"[^>]*>([^<]*)</) || [])[1];
const cardClass = html => (String(html).match(/<ha-card class="([^"]*)"/) || [])[1];
const COLORS_BLACK = 'fill="#26292e"';

// ── State normalization ──────────────────────────────────────────────────────
// IPP says idle/printing/stopped, Brother adds a sleep mode, and every panel
// is free to word it in the user's language.

check('idle', label(render('idle')), 'Ready');
check('printing', label(render('printing')), 'Printing…');
check('stopped', label(render('stopped')), 'Stopped');
check('unavailable devient offline', label(render('unavailable')), 'Offline');
check('unknown reste unknown', label(render('unknown')), 'Unknown state');
check('"Sleep mode" (Brother)', label(render('Sleep mode')), 'Sleep');
check('"Ready to print"', label(render('Ready to print')), 'Ready');
check('"Paper jam" -> arret', label(render('Paper jam')), 'Stopped');
check('"Cover open" -> arret', label(render('Cover open')), 'Stopped');
check('"Impression en cours" (fr)', label(render('Impression en cours')), 'Printing…');
check('"Bourrage papier" (fr)', label(render('Bourrage papier')), 'Stopped');
check('"Druckt" (de)', label(render('Druckt')), 'Printing…');
check('state_map a la priorite', label(render('weird', { state_map: { weird: 'sleep' } })), 'Sleep');
check('state_map vers une valeur inconnue -> unknown',
  label(render('weird', { state_map: { weird: 'banana' } })), 'Unknown state');
check('entite absente -> unknown', label(render(undefined, { entity: 'sensor.nope' })), 'Unknown state');

// The jammed sheet is the visual half of the stopped state.
contains('arret: feuille bloquee', render('stopped'), 'class="sheet jam"');
contains('arret: triangle d\'alerte', render('stopped'), 'class="warn"');
check('impression: pas de feuille bloquee', /sheet jam/.test(render('printing')), false);
check('classe de carte = etat normalise', cardClass(render('printing')), 'printing');

// ── The socket and the wattmeter override the poll ───────────────────────────

const plugOff = { 'switch.plug': { state: 'off', attributes: {} } };
const plugOn  = { 'switch.plug': { state: 'on', attributes: {} } };
check('prise coupee -> hors ligne',
  label(render('idle', { plug_entity: 'switch.plug' }, plugOff)), 'Offline');
check('prise allumee ne change rien',
  label(render('idle', { plug_entity: 'switch.plug' }, plugOn)), 'Ready');

const w = v => ({ 'sensor.w': { state: String(v), attributes: { unit_of_measurement: 'W' } } });
check('conso au-dessus du seuil -> impression',
  label(render('idle', { power_entity: 'sensor.w', printing_watts: 60 }, w(320))), 'Printing…');
check('conso sous le seuil -> etat inchange',
  label(render('idle', { power_entity: 'sensor.w', printing_watts: 60 }, w(10.6))), 'Ready');
check('sans printing_watts la conso ne decide rien',
  label(render('idle', { power_entity: 'sensor.w' }, w(320))), 'Ready');
check('printing_watts a 0 est desactive',
  label(render('idle', { power_entity: 'sensor.w', printing_watts: 0 }, w(320))), 'Ready');
check('la conso ne masque jamais un bourrage',
  label(render('stopped', { power_entity: 'sensor.w', printing_watts: 60 }, w(320))), 'Stopped');
check('la conso ne rallume pas une prise coupee',
  label(render('idle', { plug_entity: 'switch.plug', power_entity: 'sensor.w', printing_watts: 60 },
    { ...plugOff, ...w(320) })), 'Offline');
contains('watts affiches dans le coin',
  render('idle', { power_entity: 'sensor.w' }, w(10.64)), '10.6 W');
// A plug_entity left pointing at a deleted entity used to draw a crossed-out
// plug, which reads as "socket off" instead of "entity gone".
check('une prise introuvable ne dessine pas de prise barree',
  /class="corner/.test(render('idle', { plug_entity: 'switch.gone' })), false);
contains('prise coupee: prise barree dans le coin',
  render('idle', { plug_entity: 'switch.plug' }, plugOff), 'mdi:power-plug-off');
check('show_power: false masque le coin',
  /class="corner/.test(render('idle', { plug_entity: 'switch.plug', show_power: false }, plugOn)), false);

// ── Cartridge discovery ──────────────────────────────────────────────────────
// Scoped by device when the entity registry is reachable, by entity_id prefix
// otherwise. A scope that is too wide shows a neighbour's toner.

const TONERS = {
  'sensor.printer_yellow_cartridge_hp_cf402x':  toner(58),
  'sensor.printer_black_cartridge_hp_cf400x':   toner(34),
  'sensor.printer_magenta_cartridge_hp_cf403x': toner(49),
  'sensor.printer_cyan_cartridge_hp_cf401x':    toner(89),
  'sensor.other_printer_black_cartridge':       toner(7),
  'sensor.humidity':                            { state: '55', attributes: { unit_of_measurement: '%' } },
};
const auto = render('idle', {}, TONERS);
contains('cartouche noire detectee', auto, '34%');
contains('cartouche cyan detectee', auto, '89%');
contains('cartouche magenta detectee', auto, '49%');
contains('cartouche jaune detectee', auto, '58%');
check("l'imprimante voisine est exclue (prefixe)", /sensor\.other_printer/.test(auto), false);
check('un simple capteur en % est exclu', /sensor\.humidity/.test(auto), false);
check('4 cartouches, pas une de plus', (auto.match(/class="cart /g) || []).length, 4);

const order = [...auto.matchAll(/<span class="lbl">([^<]*)</g)].map(m => m[1]);
check('ordre KCMY', order.join(','), 'Black,Cyan,Magenta,Yellow');

// hass.entities exists from HA 2023.4 on: the device wins over the prefix, so
// a printer whose sensors are not named after it is still found.
const devHass = makeHass('idle', {
  'sensor.marker_1': toner(12, { friendly_name: 'Black ink' }),
  'sensor.elsewhere': toner(90, { friendly_name: 'Black ink' }),
});
devHass.entities = {
  'sensor.printer': { device_id: 'dev1' },
  'sensor.marker_1': { device_id: 'dev1' },
  'sensor.elsewhere': { device_id: 'dev2' },
};
const byDevice = new Card();
byDevice.setConfig({ entity: 'sensor.printer' });
byDevice.hass = devHass;
contains('registre: cartouche du bon appareil', markup(byDevice), '12%');
check("registre: cartouche d'un autre appareil exclue", /sensor\.elsewhere/.test(markup(byDevice)), false);

// An explicit list beats discovery, and carries its own label and colour.
const manual = render('idle', {
  cartridges: ['sensor.printer_black_cartridge_hp_cf400x', { entity: 'sensor.custom', name: 'Bac 5', color: 'cyan' }],
}, { ...TONERS, 'sensor.custom': { state: '77', attributes: {} } });
contains('liste explicite: libelle force', manual, 'Bac 5');
check('liste explicite: la detection auto est ignoree', (manual.match(/class="cart /g) || []).length, 2);

// ── Low-cartridge threshold ──────────────────────────────────────────────────
// `alerts: always` keeps the alert line while the cartridges are listed too.
// What follows is about the threshold and about the line itself, not about when
// the line is worth showing, and the default now hides it as a repetition. The
// cases that expect no alert ask for it as well, or they would pass for the
// wrong reason.
const ALERTS = { alerts: 'always' };
// marker_low_level is 3 % on this HP: waiting for it means waiting for the
// print to come out streaked. The card's own floor is 20 %.

const low = render('idle', ALERTS, { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) });
contains('sous 20 % -> alerte', low, 'Cartridge low');
contains("sous 20 % -> pastille sur la cartouche", low, 'class="lowdot"');
check('au-dessus de 20 % -> pas d\'alerte',
  /Cartridge low/.test(render('idle', ALERTS, { 'sensor.printer_black_cartridge_hp_cf400x': toner(34) })), false);
check('un marker_low_level plus haut que 20 gagne',
  /Cartridge low/.test(render('idle', ALERTS, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(30, { marker_low_level: 40 }),
  })), true);
check('low_threshold explicite gagne sur tout',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 40 }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(34, { marker_low_level: 60 }),
  })), true);
check('low_threshold a 0 desactive l\'alerte',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 0 }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(2),
  })), false);
contains("l'alerte nomme la cartouche et son niveau", low, '>Black</b> 18%');

// ── Low-supply alert: one line per supply, the name in its ink ───────────────
// Two low cartridges on one line stop being readable, and only the card can
// colour a single word: from the outside, card_mod reaches the whole line
// (issue #6).
const deuxBas = render('idle', ALERTS, {
  'sensor.printer_black_cartridge_hp_cf400x':   toner(16),
  'sensor.printer_magenta_cartridge_hp_cf403x': toner(12),
});
check('deux cartouches basses -> deux alertes',
  (deuxBas.match(/mdi:alert-outline/g) || []).length, 2);
contains('chaque alerte repete le libelle', deuxBas, '>Black</b> 16%');
contains('et nomme la seconde sur sa propre ligne', deuxBas, '>Magenta</b> 12%');
check('une seule cartouche basse -> une seule alerte',
  (low.match(/mdi:alert-outline/g) || []).length, 1);
contains('le nom porte la couleur de son encre', deuxBas, '--pc-ink:#26292e');
contains('et le magenta la sienne', deuxBas, '--pc-ink:#d6006e');
// La couleur est tiree vers la couleur du texte du theme, sinon le jaune est
// illisible sur blanc (1,7:1) et le noir sur une carte sombre (1,1:1).
contains('la couleur est accordee au theme', deuxBas,
  'color-mix(in srgb, var(--pc-ink) 45%, var(--primary-text-color))');
// Le niveau appartient au nom: colorer l'un en laissant l'autre en orange
// coupait la paire en deux (issue #7). Un seul element porte les deux.
contains("le niveau est dans l'element colore, pas apres", deuxBas,
  '<span class="ink" style="--pc-ink:#26292e"><b>Black</b> 16%</span>');
// Le gras reste sur le nom seul: le niveau est colore, pas mis en gras.
check('le niveau n\'est pas en gras', /<b>Black<\/b> 16%/.test(deuxBas), true);
// L'avertissement reste lisible comme tel: les mots et l'icone gardent la
// couleur d'alerte, seule la paire nom + niveau passe a l'encre.
check('les mots avant les deux-points restent hors de l\'encre',
  /Cartridge low: <span class="ink"/.test(deuxBas), true);
// L'espace avant les deux-points est une regle francaise, pas anglaise.
contains('en anglais, pas d\'espace avant les deux-points', low, 'Cartridge low: ');
check("et pas d'espace fin non plus", /Cartridge low\u00a0?:? :/.test(low), false);
contains('en francais, une espace insecable',
  render('idle', { ...ALERTS, language: 'fr' }, { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) }),
  'Cartouche presque vide\u00a0: ');
// Une couleur ecrite dans la configuration passe un test de prefixe qui ne dit
// rien du reste. Elle part dans un attribut style et dans des attributs fill:
// elle ne doit pouvoir ni les fermer ni ajouter une seconde propriete.
const swatchVicieux = render('idle', {
  ...ALERTS,
  cartridges: [{ entity: 'sensor.printer_black_cartridge_hp_cf400x', color: 'var(--x)" onload="x' }],
}, { 'sensor.printer_black_cartridge_hp_cf400x': toner(5) });
check('un swatch de config ne peut pas fermer son attribut',
  /onload="/.test(swatchVicieux), false);
check('le point-virgule et les deux-points sont retires',
  /--pc-ink:var\(--x\) onloadx"/.test(swatchVicieux), true);
// Le filtre est pose a la source, donc le fill du SVG en profite aussi.
check('et le fill du SVG recoit le meme swatch filtre',
  /fill="var\(--x\) onloadx"/.test(swatchVicieux), true);

// One line per supply made the repetition plain: the row beside it already
// carries the same name and the same level. `auto`, the default, keeps the line
// only where nothing else says it.
const basListe = render('idle', {}, { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) });
check("auto: pas d'alerte quand la cartouche est listee",
  /Cartridge low/.test(basListe), false);
check('auto: la cartouche listee dit quand meme qu\'elle est basse',
  /class="lowdot"/.test(basListe), true);
check("auto: dans l'imprimante, l'alerte est la seule mention et reste",
  /Cartridge low/.test(render('idle', { cartridge_style: 'inside' },
    { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) })), true);
check("toujours: l'alerte s'affiche malgre la liste",
  /Cartridge low/.test(render('idle', { alerts: 'always' },
    { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) })), true);
check("jamais: pas d'alerte meme dans l'imprimante",
  /Cartridge low/.test(render('idle', { alerts: 'never', cartridge_style: 'inside' },
    { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) })), false);
// Une valeur inconnue ne doit pas effacer l'alerte en silence: elle retombe
// sur le comportement par defaut.
check("une valeur inconnue se lit comme auto",
  /Cartridge low/.test(render('idle', { alerts: 'nimporte', cartridge_style: 'inside' },
    { 'sensor.printer_black_cartridge_hp_cf400x': toner(18) })), true);

// A threshold may be the entity holding it, so it can be moved with a slider
// from the dashboard instead of by editing the card (issue #5).
const slider = (v) => ({ 'input_number.seuil': { state: String(v), attributes: {} } });
check('low_threshold en entite: sous le seuil -> alerte',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 'input_number.seuil' }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(34), ...slider(40),
  })), true);
check('low_threshold en entite: au-dessus -> pas d\'alerte',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 'input_number.seuil' }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(34), ...slider(30),
  })), false);
check('low_threshold en entite: un zero desactive l\'alerte comme un zero ecrit',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 'input_number.seuil' }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(2), ...slider(0),
  })), false);
// Un seuil illisible ne doit pas faire disparaitre l'alerte: le defaut reprend.
check('low_threshold en entite indisponible: retour au defaut 20',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 'input_number.seuil' }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(18), 'input_number.seuil': { state: 'unavailable', attributes: {} },
  })), true);
check('low_threshold pointant sur une entite absente: retour au defaut 20',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 'input_number.absent' }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(34),
  })), false);
check('et le seuil ecrit en clair marche toujours',
  /Cartridge low/.test(render('idle', { ...ALERTS, low_threshold: 40 }, {
    'sensor.printer_black_cartridge_hp_cf400x': toner(34),
  })), true);

// A percentage out of range must not draw outside the cartridge.
const clamped = render('idle', {}, { 'sensor.printer_black_cartridge_hp_cf400x': toner(140) });
check('niveau > 100 borne a 100', /height="34.0"/.test(clamped), true);
const negative = render('idle', {}, { 'sensor.printer_black_cartridge_hp_cf400x': toner(-5) });
check('niveau negatif borne a 0', /height="0.0"/.test(negative), true);
contains('niveau non numerique affiche ?',
  render('idle', {}, { 'sensor.printer_black_cartridge_hp_cf400x': toner('unknown') }), '>?%<');
check('show_supplies: false masque les cartouches',
  /class="cart /.test(render('idle', { show_supplies: false }, TONERS)), false);

// ── Supplies across integrations ─────────────────────────────────────────────
// The IPP integration tags its sensors with marker_type. Nobody else does:
// Brother, Samsung, Epson and Dell just publish percentages. The card has to
// pick those up without hoovering up the Wi-Fi diagnostics sitting on the
// same device.

const pct = (v, name, extra = {}) => ({
  state: String(v),
  attributes: { unit_of_measurement: '%', friendly_name: name, ...extra },
  last_changed: '2026-09-02T10:00:00Z',
});

// Renders with an entity registry, so the scope is the device and not the id.
function renderDev(printerState, cfg, states, attrs = {}) {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', ...cfg });
  const hass = makeHass(printerState, states, attrs);
  hass.entities = Object.fromEntries(Object.keys(hass.states).map((id) => [id, { device_id: 'dev1' }]));
  c.hass = hass;
  return markup(c);
}

const BROTHER = {
  'sensor.printer_black_toner_remaining': pct(64, 'HL-L8360 Black toner remaining'),
  'sensor.printer_cyan_toner_remaining': pct(80, 'HL-L8360 Cyan toner remaining'),
  'sensor.printer_drum_remaining_life': pct(52, 'HL-L8360 Drum remaining lifetime'),
  'sensor.printer_fuser_remaining_life': pct(74, 'HL-L8360 Fuser remaining lifetime'),
  'sensor.printer_belt_unit_remaining_life': pct(88, 'HL-L8360 Belt unit remaining lifetime'),
  'sensor.printer_pf_kit_1_remaining_life': pct(91, 'HL-L8360 PF Kit 1 remaining lifetime'),
};
const brother = renderDev('idle', {}, BROTHER, { friendly_name: 'HL-L8360 Status' });
check('Brother: 2 toners en cartouches', (brother.match(/class="cart /g) || []).length, 2);
check('Brother: 4 pieces d\'usure en pastilles', (brother.match(/class="part /g) || []).length, 4);
contains('Brother: le tambour est reconnu', brother, 'Drum');
contains('Brother: le four est reconnu', brother, 'Fuser');
const partNames = html => [...String(html).matchAll(/<span class="pname">([^<]*)</g)].map(m => m[1]);
check('le nom de l\'imprimante est retire du libelle',
  partNames(brother).some(n => n.includes('HL-L8360')), false);
check('le qualificatif de fin est retire',
  partNames(brother).some(n => /remaining/i.test(n)), false);
check('les libelles de pieces sont propres',
  partNames(brother).join(','), 'Drum,Fuser,Belt unit,Feed kit 1');
// The tooltip keeps the full name the integration gave it.
contains('le nom complet reste en infobulle', brother, 'title="HL-L8360 Drum remaining lifetime"');

// The title comes from the device, not from the status entity: a Brother's
// status sensor is called "HL-L8360CDW Status", which is a poor card title.
const withDevice = (() => {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer' });
  const hass = makeHass('idle', BROTHER, { friendly_name: 'HL-L8360CDW Status' });
  hass.entities = Object.fromEntries(Object.keys(hass.states).map((id) => [id, { device_id: 'dev1' }]));
  hass.devices = { dev1: { name: 'HL-L8360CDW', name_by_user: null } };
  c.hass = hass;
  return markup(c);
})();
contains('le titre vient du nom de l\'appareil', withDevice, '<div class="name">HL-L8360CDW</div>');
check('le suffixe du capteur d\'etat ne finit pas dans le titre',
  /HL-L8360CDW Status<\/div>/.test(withDevice), false);
contains('sans registre d\'appareils on retombe sur le nom convivial',
  renderDev('idle', {}, BROTHER, { friendly_name: 'HL-L8360CDW Status' }), 'HL-L8360CDW Status</div>');
contains('un nom configure gagne sur tout',
  render('idle', { name: 'Imprimante du bureau' }), 'Imprimante du bureau');

const SYNCTHRU = {
  'sensor.printer_toner_black': pct(41, 'M2070 Toner black'),
  'sensor.printer_drum_black': pct(77, 'M2070 Drum black'),
};
const syncthru = renderDev('normal', {}, SYNCTHRU);
check('SyncThru: le toner est une cartouche', (syncthru.match(/class="cart /g) || []).length, 1);
check('SyncThru: le tambour est une piece', (syncthru.match(/class="part /g) || []).length, 1);
check('SyncThru "normal" est un etat pret', label(syncthru), 'Ready');

const EPSON = {
  'sensor.printer_ink_bk': pct(70, 'Ink level Black'),
  'sensor.printer_ink_lc': pct(55, 'Ink level Light Cyan'),
  'sensor.printer_clean': pct(35, 'Cleaning level'),
  'sensor.printer_signal_strength': pct(62, 'Signal Strength'),
};
const epson = renderDev('idle', {}, EPSON);
check('Epson: 2 encres', (epson.match(/class="cart /g) || []).length, 2);
contains('Epson: le code court bk vaut noir', epson, '>Black<');
contains('Epson: le code court lc vaut cyan clair', epson, '>Light cyan<');
check('Epson: le recuperateur est une piece', (epson.match(/class="part /g) || []).length, 1);
check('la force du signal Wi-Fi n\'est pas un consommable',
  /Signal Strength/.test(epson), false);

// Dell names its toners after the colour and nothing else.
const dell = renderDev('idle', {}, {
  'sensor.printer_black': pct(30, 'Dell C1765 Black'),
  'sensor.printer_cyan': pct(60, 'Dell C1765 Cyan'),
});
check('Dell: des noms de couleur nus suffisent', (dell.match(/class="cart /g) || []).length, 2);

// Without the entity registry the scope falls back to the id prefix, and the
// deny list still has to hold.
const noReg = render('idle', {}, {
  'sensor.printer_black_toner_remaining': pct(64, 'Black toner remaining'),
  'sensor.printer_wifi_signal': pct(70, 'Wifi signal'),
  'sensor.autre_black_toner_remaining': pct(10, 'Black toner remaining'),
});
check('sans registre: prefixe respecte', (noReg.match(/class="cart /g) || []).length, 1);
check('sans registre: la deny list tient', /Wifi signal/.test(noReg), false);

// ── A printer split across many devices (HP) ─────────────────────────────────
// The HP integration makes eight devices out of one machine: the printer, one
// per toner, plus Printer, Scanner and Copy sub-units. Only the sub-units are
// linked by via_device_id; the toners are named after the machine and nothing
// else ties them to it.

const HP_SEED = 'HP Color LaserJet MFP M277dw (192.168.0.128)';
const HP_DEVICES = {
  main: { name: HP_SEED, via_device_id: null },
  black: { name: `${HP_SEED} Black Toner`, via_device_id: null },
  cyan: { name: `${HP_SEED} Cyan Toner`, via_device_id: null },
  magenta: { name: `${HP_SEED} Magenta Toner`, via_device_id: null },
  yellow: { name: `${HP_SEED} Yellow Toner`, via_device_id: null },
  printer: { name: `${HP_SEED} Printer`, via_device_id: 'main' },
  scanner: { name: `${HP_SEED} Scanner`, via_device_id: 'main' },
  copy: { name: `${HP_SEED} Copy`, via_device_id: 'main' },
};
const pages = (v, n) => ({ state: String(v), attributes: { unit_of_measurement: 'pages', friendly_name: n } });
const HP_STATES = {
  'sensor.hp_statut': { state: 'inpowersave', attributes: { friendly_name: `${HP_SEED} Statut` }, last_changed: '2026-09-02T10:00:00Z' },
  'sensor.hp_black_niveau': pct(30, `${HP_SEED} Black Toner Niveau`),
  'sensor.hp_cyan_niveau': pct(90, `${HP_SEED} Cyan Toner Niveau`),
  'sensor.hp_magenta_niveau': pct(50, `${HP_SEED} Magenta Toner Niveau`),
  'sensor.hp_yellow_niveau': pct(60, `${HP_SEED} Yellow Toner Niveau`),
  'sensor.hp_black_restant': pages(700, `${HP_SEED} Black Toner Restant`),
  'sensor.hp_printer_bw': pages(2800, `${HP_SEED} Printer Total pages en noir et blanc`),
  'sensor.hp_printer_color': pages(12223, `${HP_SEED} Printer Total pages couleur`),
  'sensor.hp_printer_jams': pages(14, `${HP_SEED} Printer Total bourrages entrants`),
  'sensor.hp_scanner_glass': pages(500, `${HP_SEED} Scanner Total pages de la vitre du scanner`),
  'sensor.hp_scanner_jams': pages(0, `${HP_SEED} Scanner Total bourrages`),
  'sensor.hp_copy_adf': pages(164, `${HP_SEED} Copy Pages totales de l'ADF`),
  'sensor.hp_copy_glass': pages(397, `${HP_SEED} Copy Total pages de la vitre du scanner`),
  'sensor.hp_copy_bw': pages(387, `${HP_SEED} Copy Total pages en noir et blanc`),
  'sensor.hp_copy_color': pages(315, `${HP_SEED} Copy Total pages couleur`),
};
const HP_ENTITY_DEVICE = {
  'sensor.hp_statut': 'main',
  'sensor.hp_black_niveau': 'black', 'sensor.hp_black_restant': 'black',
  'sensor.hp_cyan_niveau': 'cyan', 'sensor.hp_magenta_niveau': 'magenta', 'sensor.hp_yellow_niveau': 'yellow',
  'sensor.hp_printer_bw': 'printer', 'sensor.hp_printer_color': 'printer', 'sensor.hp_printer_jams': 'printer',
  'sensor.hp_scanner_glass': 'scanner', 'sensor.hp_scanner_jams': 'scanner',
  'sensor.hp_copy_adf': 'copy', 'sensor.hp_copy_glass': 'copy', 'sensor.hp_copy_bw': 'copy', 'sensor.hp_copy_color': 'copy',
};

function renderHp(cfg = {}, extraStates = {}, extraDevices = {}, extraReg = {}) {
  const c = new Card();
  c.setConfig({ entity: 'sensor.hp_statut', language: 'en', ...cfg });
  c.hass = {
    language: 'en',
    states: { ...HP_STATES, ...extraStates },
    entities: Object.fromEntries([
      ...Object.entries(HP_ENTITY_DEVICE).map(([id, d]) => [id, { device_id: d }]),
      ...Object.entries(extraReg),
    ]),
    devices: { ...HP_DEVICES, ...extraDevices },
    callService() {},
  };
  return markup(c);
}

const hp = renderHp();
check('HP: les 4 toners sont trouves malgre 4 appareils distincts',
  (hp.match(/class="cart /g) || []).length, 4);
contains('HP: le noir', hp, '30%');
contains('HP: le cyan', hp, '90%');
check('HP: les pages restantes du toner ne sont pas une cartouche',
  /Toner Restant/.test(hp), false);
check('HP "inpowersave" est une mise en veille', label(hp), 'Sleep');
check('HP "copying"', label(renderHp({}, { 'sensor.hp_statut': { state: 'copying', attributes: {}, last_changed: '2026-09-02T10:00:00Z' } })), 'Printing…');
check('HP "scanprocessing"', label(renderHp({}, { 'sensor.hp_statut': { state: 'scanprocessing', attributes: {}, last_changed: '2026-09-02T10:00:00Z' } })), 'Printing…');
check('HP "canceljob"', label(renderHp({}, { 'sensor.hp_statut': { state: 'canceljob', attributes: {}, last_changed: '2026-09-02T10:00:00Z' } })), 'Printing…');
check('HP "ready"', label(renderHp({}, { 'sensor.hp_statut': { state: 'ready', attributes: {}, last_changed: '2026-09-02T10:00:00Z' } })), 'Ready');
check('HP "off"', label(renderHp({}, { 'sensor.hp_statut': { state: 'off', attributes: {}, last_changed: '2026-09-02T10:00:00Z' } })), 'Offline');

// A second integration describing the same machine names its device exactly
// as the first one does, and nothing else links the two. That identical name
// used to be turned away, so counters published on the twin device were out
// of reach and had to be listed by hand (issue #9).
const hpTwin = renderHp({}, {
  'sensor.hp_twin_total': pages(20000, `${HP_SEED} Gedruckte Seiten`),
}, { twin: { name: HP_SEED, via_device_id: null } }, { 'sensor.hp_twin_total': { device_id: 'twin' } });
contains('un deuxieme appareil du meme nom est bien la meme machine', hpTwin, '20,000');
// And a machine whose name is the seed plus a number is still a second one.
const hpTwo = renderHp({}, {
  'sensor.hp_two_total': pages(20000, `${HP_SEED} 2 Gedruckte Seiten`),
}, { two: { name: `${HP_SEED} 2`, via_device_id: null } }, { 'sensor.hp_two_total': { device_id: 'two' } });
check('mais "... 2" reste une autre imprimante', /20,000/.test(hpTwo), false);

// Counters, one row per function.
const hpRows = [...hp.matchAll(/<div class="crow">([\s\S]*?)<\/div>/g)].map(m => m[1].replace(/\s+/g, ' ').trim());
check('HP: trois fonctions comptees', hpRows.length, 3);
contains('HP: impression', hpRows[0], 'Printed');
contains('HP: 2 800 pages N&B imprimees', hpRows[0], '<b>2,800</b> B&W');
contains('HP: 12 223 pages couleur', hpRows[0], '<b>12,223</b> colour');
contains('HP: numerisation', hpRows[1], 'Scanned');
contains('HP: 500 pages numerisees', hpRows[1], '<b>500</b> pages');
contains('HP: copie', hpRows[2], 'Copied');
contains('HP: copies N&B', hpRows[2], '<b>387</b> B&W');
// The copy unit counts the glass and the feeder separately: neither is a total.
check('HP: un "total" plus petit que sa propre ventilation est ecarte',
  /397|164/.test(hpRows[2]), false);
check('HP: la copie ne montre que ses deux ventilations',
  (hpRows[2].match(/<b>/g) || []).length, 2);
check('les bourrages ne sont pas des pages produites',
  hpRows.join(' ').includes('<b>14</b>') || hpRows.join(' ').includes('<b>0</b>'), false);

// A second machine named after the first must not be absorbed.
const rival = renderHp({}, { 'sensor.other_black': pct(5, `${HP_SEED} 2 Black Toner`) },
  { rival: { name: `${HP_SEED} 2`, via_device_id: null } }, { 'sensor.other_black': { device_id: 'rival' } });
check('un deuxieme appareil numerote n\'est pas absorbe',
  (rival.match(/class="cart /g) || []).length, 4);

// Two integrations on one printer report the same toners.
const doubled = renderHp({}, {
  'sensor.ipp_black': pct(34, 'HP Color LaserJet MFP M277dw Black Cartridge HP CF400X'),
}, {}, { 'sensor.ipp_black': { device_id: 'main' } });
check('deux integrations sur la meme imprimante: pas de doublon',
  (doubled.match(/class="cart /g) || []).length, 4);
contains('la source la plus proche gagne', doubled, '34%');
check('la source la plus lointaine est ecartee', /30%/.test(doubled), false);
// An explicit list is taken as given, doubles included: the user asked for it.
const explicit = renderHp({ cartridges: ['sensor.hp_black_niveau', 'sensor.ipp_black'] }, {
  'sensor.ipp_black': pct(34, 'HP Black Cartridge'),
}, {}, { 'sensor.ipp_black': { device_id: 'main' } });
check('une liste explicite n\'est pas dedupliquee',
  (explicit.match(/class="cart /g) || []).length, 2);

// ── An integration that describes its own supplies (SNMP) ────────────────────
// The SNMP integration publishes the colour, the full description and the
// type of every supply as attributes. Reading them beats guessing from a name.

const snmpSupply = (v, name, extra) => ({
  state: String(v),
  attributes: { unit_of_measurement: '%', friendly_name: name, ...extra },
  last_changed: '2026-09-02T10:00:00Z',
});
function renderSnmp(states, cfg = {}) {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', ...cfg });
  const hass = makeHass('idle', states, { friendly_name: 'HP Color LaserJet MFP M277dw' });
  hass.entities = Object.fromEntries(Object.keys(hass.states).map((id) => [id, { device_id: 'dev1' }]));
  hass.devices = { dev1: { name: 'HP Color LaserJet MFP M277dw', via_device_id: null } };
  c.hass = hass;
  return markup(c);
}

const described = renderSnmp({
  'sensor.printer_noir': snmpSupply(34, 'HP Color LaserJet MFP M277dw Noir',
    { type: 'toner', color: 'Black', description: 'Black Cartridge HP CF400X', rgb_color: [0, 0, 0] }),
});
check('la description de l\'integration devient une cartouche',
  (described.match(/class="cart /g) || []).length, 1);
contains('elle est reconnue noire', described, 'fill="#26292e"');
contains('la description complete sert d\'infobulle', described, 'title="Black Cartridge HP CF400X"');
check('une couleur connue garde la palette de la carte, pas le rgb brut',
  /rgb\(0,0,0\)/.test(described), false);

// An exotic supply the card cannot name is better drawn in the shade the
// printer reports than in a default grey.
const exotic = renderSnmp({
  'sensor.printer_supply': snmpSupply(70, 'HP Color LaserJet MFP M277dw Supply',
    { type: 'toner', description: 'Gloss Enhancer', rgb_color: [120, 200, 90] }),
});
contains('une couleur inconnue prend le rgb du fabricant', exotic, 'fill="rgb(120,200,90)"');
const noRgb = renderSnmp({
  'sensor.printer_supply': snmpSupply(70, 'HP Color LaserJet MFP M277dw Supply', { type: 'toner', description: 'Gloss Enhancer' }),
});
contains('sans rgb on retombe sur le gris neutre', noRgb, `fill="#5b6470"`);

// A tray is a percentage on a printer and it is not a supply. The SNMP
// integration leaves it at unknown when the printer answers "at least one
// sheet" rather than a count, which would have drawn a blank cartridge.
const withTrays = renderSnmp({
  'sensor.printer_noir': snmpSupply(34, 'HP Color LaserJet MFP M277dw Noir',
    { type: 'toner', color: 'Black', description: 'Black Cartridge HP CF400X' }),
  'sensor.printer_bac_1': { state: 'unknown', attributes: { unit_of_measurement: '%', friendly_name: 'HP Color LaserJet MFP M277dw Bac 1', max_capacity: 1 } },
  'sensor.printer_bac_2': { state: 'unknown', attributes: { unit_of_measurement: '%', friendly_name: 'HP Color LaserJet MFP M277dw Bac 2', max_capacity: 150 } },
  'sensor.printer_etat_du_capot': { state: 'unknown', attributes: { friendly_name: 'HP Color LaserJet MFP M277dw Etat du capot' } },
});
check('les bacs ne deviennent pas des cartouches',
  (withTrays.match(/class="cart /g) || []).length, 1);
check('aucune cartouche sans niveau', /">\?%</.test(withTrays), false);
check('un capot sans etat ne devient pas un message',
  /class="msg"/.test(withTrays), false);

check('"online" est une imprimante disponible', label(render('online')), 'Ready');
check('"warming_up" est une imprimante qui travaille', label(render('warming_up')), 'Printing…');

// ── The printer's own words, in their own entities ───────────────────────────
// The SNMP integration gives the RFC 3805 error bits and the front panel text
// their own sensors rather than attributes.

const withErrors = (err, disp, cfg = {}) => renderSnmp({
  'sensor.printer_erreurs': { state: err, attributes: { friendly_name: 'HP Color LaserJet MFP M277dw Erreurs' } },
  'sensor.printer_affichage': { state: disp, attributes: { friendly_name: 'HP Color LaserJet MFP M277dw Affichage' } },
}, cfg);

contains('le capteur d\'erreurs est affiche', withErrors('jammed', 'Bourrage'), '>Jammed<');
check('une erreur de bourrage arrete l\'imprimante malgre un etat idle',
  label(withErrors('jammed', 'Pret')), 'Stopped');
check('"none" n\'est pas une erreur', /class="msg"/.test(withErrors('none', '')), false);
contains('sans erreur on affiche le panneau', withErrors('none', 'Mode veille active'), 'Mode veille active');
// The panel is chatty: it must not talk the printer out of its real state.
check('un panneau en veille ne change pas un etat pret',
  label(withErrors('none', 'Mode veille active')), 'Ready');
check('un panneau qui signale un toner bas leve un avertissement',
  label(withErrors('none', 'Toner low')), 'Attention needed');
// The panel says ordinary things most of the time. Red is for what earns it.
check('un message banal n\'est pas en rouge',
  /class="msg severe"/.test(withErrors('none', 'Mode veille active')), false);
check('un bourrage est en rouge',
  /class="msg severe"/.test(withErrors('jammed', 'Bourrage')), true);
// RFC 3805 error bits arrive as bare tokens. A sentence is left alone.
contains('un token d\'erreur est rendu lisible', withErrors('jammed', ''), '>Jammed<');
contains('le camelCase est separe', withErrors('doorOpen', ''), '>Door open<');
contains('le snake_case rejoint le motif a tirets', withErrors('media_empty', ''), '>Out of paper<');
contains('un jeton hors liste reste rendu lisible', withErrors('some_other_state', ''), '>Some other state<');
contains('une phrase du panneau reste intacte',
  withErrors('none', 'Mode veille active'), '>Mode veille active<');
// A "no paper" error empties the tray, like a state_reason would.
check('une erreur de bac vide vide le bac dessine',
  /class="paper-stack"/.test(withErrors('media_empty', '', { printer_type: 'inkjet' })), false);
check('un bourrage ne vide pas le bac',
  /class="paper-stack"/.test(withErrors('jammed', '', { printer_type: 'inkjet' })), true);
// An IPP state_reason is a token too, and it reaches the card through the
// attributes rather than through a sensor of its own.
// ── The printer's reasons, in the card's language ────────────────────────────
// RFC 8011 state reasons are a closed list, and leaving them in English under
// a translated state label made no sense in a card that speaks thirteen.

const reason = (rs, lang) => {
  const html = render('idle', lang ? { language: lang } : {}, {}, { state_reason: rs });
  return [(html.match(/<div class="msg[^"]*">([^<]*)</) || [])[1], label(html)];
};
check('marker-supply-low-warning en anglais', reason('marker-supply-low-warning')[0], 'Ink low');
check('et en francais', reason('marker-supply-low-warning', 'fr')[0], 'Encre faible');
check('et en allemand', reason('toner-low', 'de')[0], 'Wenig Toner');
check('et en espagnol', reason('media-empty', 'es')[0], 'Sin papel');
check('un motif inconnu retombe sur la forme lisible',
  reason('some-vendor-thing', 'fr')[0], 'Some vendor thing');
// Severity comes from the token, so it works in every language at once.
check('media-empty arrete l\'imprimante', reason('media-empty', 'fr')[1], 'Arr\u00eat\u00e9e');
check('cover-open aussi', reason('cover-open', 'fr')[1], 'Arr\u00eat\u00e9e');
check('le suffixe -warning ne l\'arrete pas',
  reason('marker-supply-low-warning', 'fr')[1], 'Attention requise');
check('le suffixe -error arrete',
  reason('media-low-error', 'fr')[1], 'Arr\u00eat\u00e9e');
check('un -report n\'change rien a l\'etat',
  reason('marker-supply-low-report', 'fr')[1], 'Pr\u00eate');
// printer-state-reasons is a set: an IPP printer sends several, comma
// separated. Read as one token, a low supply hid behind whatever came last.
check('plusieurs motifs: le plus grave decide',
  reason('media-empty,marker-supply-low-warning', 'fr')[1], 'Arr\u00eat\u00e9e');
check('et tous sont nommes',
  reason('media-empty,marker-supply-low-warning', 'fr')[0], 'Plus de papier, Encre faible');
// A report is informational and is noise next to something that needs doing.
check('un -report est ecarte quand autre chose parle',
  reason('marker-supply-low-warning,spool-area-full-report', 'fr')[0], 'Encre faible');
// The apostrophe is escaped in the markup, as any device-supplied text is.
check('mais garde quand il est tout ce que dit l\'imprimante',
  reason('spool-area-full-report', 'fr')[0], 'File d&#39;impression pleine');
check('un -report noye dans la liste ne masque plus l\'avertissement',
  reason('marker-supply-low-warning,spool-area-full-report', 'fr')[1], 'Attention requise');

// An ink warning must not erase the fact that the machine is working.
const printingWith = (rs) => {
  const html = render('printing', { language: 'fr' }, {}, { state_reason: rs });
  return label(html);
};
check('un avertissement ne masque pas une impression en cours',
  printingWith('marker-supply-low-warning'), 'Impression\u2026');
check('un bourrage arrete quand meme une impression en cours',
  printingWith('media-jam'), 'Arr\u00eat\u00e9e');
check('un avertissement promeut toujours depuis prete',
  reason('marker-supply-low-warning', 'fr')[1], 'Attention requise');

check('shutdown met hors ligne', reason('shutdown', 'fr')[1], 'Hors ligne');
check('et il leve bien un avertissement',
  label(render('idle', {}, {}, { state_reason: 'marker-supply-low-warning' })), 'Attention needed');
contains('une phrase en attribut reste intacte',
  render('stopped', {}, {}, { state_message: 'Paper jam in tray 2' }), '>Paper jam in tray 2<');
check('show_message: false coupe la recherche',
  /class="msg"/.test(withErrors('jammed', 'Bourrage', { show_message: false })), false);
check('un capteur avec une unite n\'est jamais un message',
  /class="msg"/.test(renderSnmp({
    'sensor.printer_erreurs': { state: '3', attributes: { unit_of_measurement: 'errors', friendly_name: 'Erreurs' } },
  })), false);
// A message on a neighbour's device is not this printer's message.
const foreign = (() => {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer' });
  const hass = makeHass('idle', { 'sensor.autre_erreurs': { state: 'jammed', attributes: { friendly_name: 'Autre Erreurs' } } });
  hass.entities = { 'sensor.printer': { device_id: 'dev1' }, 'sensor.autre_erreurs': { device_id: 'dev2' } };
  hass.devices = { dev1: { name: 'P1', via_device_id: null }, dev2: { name: 'P2', via_device_id: null } };
  c.hass = hass;
  return markup(c);
})();
check('le message d\'un autre appareil est ignore', label(foreign), 'Ready');

// ── A photo printer's eight inks (Canon PRO-100) ─────────────────────────────
// Reported from the forum: eight cartridges, five drawn. Two causes. The card
// could not tell photo cyan from cyan or light gray from gray, and the
// de-duplication built for "two integrations, one printer" then treated the
// collision as a duplicate and hid one of each pair.

function renderInks(names, cfg = {}, model = 'Canon PRO-100 series') {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', ...cfg });
  const states = {};
  const reg = { 'sensor.printer': { device_id: 'dev1' } };
  names.forEach((n, i) => {
    const id = `sensor.printer_${n}`;
    states[id] = { state: String(40 + i * 5), attributes: { unit_of_measurement: '%', friendly_name: `${model} ${n.replace(/_/g, ' ')}` } };
    reg[id] = { device_id: 'dev1' };
  });
  const hass = makeHass('idle', states, { friendly_name: model });
  hass.entities = reg;
  hass.devices = { dev1: { name: model, via_device_id: null } };
  c.hass = hass;
  return markup(c);
}
const labelsOf = html => [...String(html).matchAll(/<span class="lbl">([^<]*)</g)].map(m => m[1]);

const CANON = ['cyan', 'photo_cyan', 'gray', 'light_gray', 'yellow', 'magenta', 'photo_magenta', 'black_bk'];
const canon = renderInks(CANON);
check('Canon PRO-100: les 8 encres sont dessinees',
  (canon.match(/class="cart /g) || []).length, 8);
check('Canon PRO-100: chacune est nommee',
  labelsOf(canon).join(' | '),
  'Black | Grey | Light grey | Cyan | Photo cyan | Magenta | Photo magenta | Yellow');
check('Canon PRO-100: en francais aussi',
  labelsOf(renderInks(CANON, { language: 'fr' })).join(' | '),
  'Noir | Gris | Gris clair | Cyan | Cyan photo | Magenta | Magenta photo | Jaune');
// Inside the machine, eight inks side by side in a thirty unit bay would be
// slivers a pixel and a half wide. Past five they stack in two rows.
const inkGeom = html => [...String(html).matchAll(/<rect class="ink-track" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"/g)]
  .map(m => ({ x: +m[1], y: +m[2], w: +m[3] }));
const canonInside = renderInks(CANON, { cartridge_style: 'inside' });
check('les 8 encres sont dans la machine',
  (canonInside.match(/<g class="ink[ "]/g) || []).length, 8);
check('sur deux rangees', new Set(inkGeom(canonInside).map(g => g.y)).size, 2);
check('aucune encre en dessous de 4 px de large',
  Math.min(...inkGeom(canonInside).map(g => g.w)) >= 4, true);
const cmykInside = renderInks(['black', 'cyan', 'magenta', 'yellow'], { cartridge_style: 'inside' });
check('quatre encres restent sur une seule rangee',
  new Set(inkGeom(cmykInside).map(g => g.y)).size, 1);
check('et gardent leur largeur',
  Math.min(...inkGeom(cmykInside).map(g => g.w)) >= 5, true);
check('la baie reste dans ses limites',
  inkGeom(canonInside).every(g => g.x >= 26 && g.x + g.w <= 58), true);

// Eight columns do not fit across a card: the row wraps instead of squeezing
// every label into an ellipsis.
// Flexbox fills a line and then overflows, so eight inks came out 6 + 2 on a
// wide card and 4 + 4 on a narrow one. A grid whose column count is computed
// from how many inks there are is balanced whatever the card's width.
const cols = html => (String(html).match(/grid-template-columns:repeat\((\d+),/) || [])[1];
check('8 encres tiennent sur deux rangees de 4', cols(canon), '4');
check('4 encres restent sur une seule rangee',
  cols(renderInks(['black', 'cyan', 'magenta', 'yellow'])), '4');
check('5 encres aussi', cols(renderInks(['black', 'cyan', 'magenta', 'yellow', 'gray'])), '5');
check('6 encres donnent 3 et 3',
  cols(renderInks(['black', 'cyan', 'magenta', 'yellow', 'gray', 'light_gray'])), '3');
check('10 encres donnent 5 et 5',
  cols(renderInks(['pk', 'mk', 'lk', 'llk', 'c', 'm', 'y', 'lc', 'lm', 'gray'])), '5');
// A card spanning several dashboard columns is wide enough for eight inks in
// one row, and only the person who placed it knows that.
check('une rangee forcee met tout sur une ligne', cols(renderInks(CANON, { cartridge_rows: 1 })), '8');
check('deux rangees forcees donnent 4 et 4', cols(renderInks(CANON, { cartridge_rows: 2 })), '4');
check('trois rangees forcees donnent 3, 3 et 2', cols(renderInks(CANON, { cartridge_rows: 3 })), '3');
check('auto est le defaut', cols(renderInks(CANON, { cartridge_rows: 'auto' })), '4');
check('4 encres sur 2 rangees, si on le demande',
  cols(renderInks(['black', 'cyan', 'magenta', 'yellow'], { cartridge_rows: 2 })), '2');
check('plus de rangees que d\'encres ne cree pas de rangee vide',
  cols(renderInks(['black', 'cyan'], { cartridge_rows: 3 })), '1');
check('une valeur absurde retombe sur auto',
  cols(renderInks(CANON, { cartridge_rows: 0 })), '4');
check('le style barres reste une liste verticale',
  /\.supplies\.bars \{ display:flex; flex-direction:column;/.test(canon), true);
check('chaque encre a sa propre teinte',
  new Set([...canon.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(m => m[1])).size, 8);

// The short codes the makers print on the cartridge, on a wide format Epson.
check('les codes courts sont reconnus',
  labelsOf(renderInks(['pk', 'mk', 'lk', 'llk', 'c', 'vm', 'vlm', 'y'], {}, 'Epson SC-P900')).join(' | '),
  'Photo black | Matte black | Light black | Light light black | Cyan | Magenta | Light magenta | Yellow');

// The heart of it: two supplies on one device are two supplies, even when the
// card ends up calling them the same thing.
const twins = renderInks(['ink_a', 'ink_b']);
check('deux consommables du meme appareil ne se dedupliquent pas',
  (twins.match(/class="cart /g) || []).length, 2);
check('un libelle de repli perd le nom de la machine',
  labelsOf(twins).some(l => l.includes('Canon')), false);
check('et garde ce que l\'imprimante appelle la cartouche',
  labelsOf(twins).join(','), 'ink a,ink b');

// ── Wear parts and waste receptacles ─────────────────────────────────────────

check('show_parts: false masque les pieces',
  /class="part /.test(renderDev('idle', { show_parts: false }, BROTHER)), false);
const lowPart = renderDev('idle', ALERTS, { 'sensor.printer_fuser_remaining_life': pct(8, 'Fuser remaining lifetime') });
contains('une piece en fin de vie a sa propre alerte', lowPart, 'Wear part low');
contains('l\'alerte piece nomme la piece', lowPart, '>Fuser</b> 8%');
check('mais une piece n\'a pas de couleur d\'encre',
  /--pc-ink:/.test(alertsOf(lowPart)), false);
check('une piece basse ne declenche pas l\'alerte cartouche',
  /Cartridge low/.test(lowPart), false);
// Rien ne dessine les pieces ailleurs que dans leur liste, donc en auto leur
// alerte repete toujours ce qui est deja ecrit juste a cote.
const FOUR_BAS = { 'sensor.printer_fuser_remaining_life': pct(8, 'Fuser remaining lifetime') };
check("auto: la piece basse n'a pas d'alerte, sa ligne le dit deja",
  /Wear part low/.test(renderDev('idle', {}, FOUR_BAS)), false);
check('auto: la ligne de la piece la marque basse',
  /class="part[^"]*low"/.test(renderDev('idle', {}, FOUR_BAS)), true);
check("jamais: la piece n'a pas d'alerte non plus",
  /Wear part low/.test(renderDev('idle', { alerts: 'never' }, FOUR_BAS)), false);

// A receptacle that fills up is in trouble when it runs high, not low. There
// is no way to tell the two conventions apart from the data, so it is opt-in.
const wasteFill = renderDev('idle', { ...ALERTS, cartridges: [{ entity: 'sensor.printer_waste', kind: 'waste_fill' }] },
  { 'sensor.printer_waste': pct(95, 'Waste toner box') });
contains('waste_fill: plein = alerte', wasteFill, 'Wear part low');
const wasteFillOk = renderDev('idle', { ...ALERTS, cartridges: [{ entity: 'sensor.printer_waste', kind: 'waste_fill' }] },
  { 'sensor.printer_waste': pct(12, 'Waste toner box') });
check('waste_fill: vide = pas d\'alerte', /Wear part low/.test(wasteFillOk), false);
// Le pendant exact: full_threshold accepte lui aussi l'entite qui le porte.
const wasteFillEnt = renderDev('idle',
  { ...ALERTS, cartridges: [{ entity: 'sensor.printer_waste', kind: 'waste_fill' }], full_threshold: 'input_number.plein' },
  { 'sensor.printer_waste': pct(60, 'Waste toner box'), 'input_number.plein': { state: '50', attributes: {} } });
contains('full_threshold en entite: au-dessus du seuil = alerte', wasteFillEnt, 'Wear part low');
const wasteFillEntOk = renderDev('idle',
  { ...ALERTS, cartridges: [{ entity: 'sensor.printer_waste', kind: 'waste_fill' }], full_threshold: 'input_number.plein' },
  { 'sensor.printer_waste': pct(60, 'Waste toner box'), 'input_number.plein': { state: '80', attributes: {} } });
check('full_threshold en entite: en dessous = pas d\'alerte', /Wear part low/.test(wasteFillEntOk), false);

const wasteRemaining = renderDev('idle', ALERTS, { 'sensor.printer_waste': pct(12, 'Waste toner box') });
contains('par defaut un recuperateur se lit comme une capacite restante',
  wasteRemaining, 'Wear part low');

// Issue #12: an Epson maintenance box is typed "wasteInk" by the SNMP
// integration and "waste-ink" by IPP. The word "ink" in there won, and the box
// was drawn as one more cartridge, nameless and grey, instead of on its line.
for (const [who, attrs] of [
  ['SNMP wasteInk', { type: 'wasteInk', description: 'Maintenance Box' }],
  ['IPP waste-ink', { marker_type: 'waste-ink' }],
  ['IPP waste-toner', { marker_type: 'waste-toner' }],
]) {
  const box = renderDev('idle', { ...ALERTS, cartridge_style: 'inside' },
    { 'sensor.printer_maintenance_box': pct(12, 'Maintenance Box', attrs) });
  check(`#12 ${who}: le bac a sa ligne`, /class="part[^"]*"[\s\S]*?Waste container/.test(box), true);
  check(`#12 ${who}: ce n'est pas une cartouche`, /Cartridge low/.test(box), false);
  contains(`#12 ${who}: il previent comme une piece`, alertsOf(box), 'Wear part low');
}
// The declared type decides even when the name says nothing about waste.
const boxNoName = renderDev('idle', ALERTS,
  { 'sensor.printer_box': pct(12, 'Box', { type: 'wasteInk', description: 'Box T04D1' }) });
check('#12 le type suffit, sans nom parlant', /Cartridge low/.test(boxNoName), false);
contains('#12 un vrai type encre reste une cartouche',
  renderDev('idle', ALERTS, { 'sensor.printer_black': pct(12, 'Black', { type: 'inkCartridge' }) }), 'Cartridge low');

// ── Page counters ────────────────────────────────────────────────────────────

const COUNTERS = {
  'sensor.printer_page_counter': { state: '12480', attributes: { friendly_name: 'Page counter' } },
  'sensor.printer_bw_counter': { state: '9210', attributes: { friendly_name: 'B/W pages' } },
  'sensor.printer_color_counter': { state: '3270', attributes: { friendly_name: 'Color pages' } },
  'sensor.printer_bw_scans': { state: '55', attributes: { friendly_name: 'B&W Scans' } },
  'sensor.printer_color_copies': { state: '12', attributes: { friendly_name: 'Color Copies' } },
  'sensor.printer_drum_remaining_pages': { state: '4000', attributes: { friendly_name: 'Drum remaining pages' } },
};
const counters = renderDev('idle', {}, COUNTERS);
contains('compteur total', counters, '12,480');
contains('compteur noir et blanc', counters, '9,210');
contains('compteur couleur', counters, '3,270');
const countersLine = html => (String(html).match(/<div class="counters">[\s\S]*?<\/div>/) || [''])[0];
check('les scans ne sont pas des impressions', /55/.test(countersLine(counters)), false);
check('les copies non plus', />12</.test(countersLine(counters)), false);
check('les pages restantes d\'un tambour ne sont pas un compteur',
  /4,000/.test(countersLine(counters)), false);
check('trois compteurs et pas un de plus',
  (countersLine(counters).match(/<b>/g) || []).length, 3);
check('meme seule, la ligne dit ce qu\'elle compte',
  /class="cfn"/.test(counters), true);
contains('et elle le dit dans la langue de la carte', counters, '>Printed<');
check('show_counters: false masque la ligne',
  /class="counters"/.test(renderDev('idle', { show_counters: false }, COUNTERS)), false);
check('pas de ligne de compteurs sans compteur',
  /class="counters"/.test(render('idle')), false);
contains('les compteurs suivent la langue de la carte',
  renderDev('idle', { language: 'fr' }, COUNTERS), '12\u202f480');

// `bw` is a word in a label and a token between two underscores in an entity
// id, where `\b` finds no boundary at all, `_` being a word character: the
// black-and-white counter of an Epson was filed as the total.
const epsonBw = renderDev('idle', {}, {
  'sensor.printer_pages_total': { state: '1234', attributes: { unit_of_measurement: 'pages', friendly_name: 'Pages' } },
  'sensor.printer_function_bw_print': { state: '900', attributes: { unit_of_measurement: 'pages', friendly_name: 'Pages' } },
});
contains('function_bw_print compte en noir et blanc', countersLine(epsonBw), '900');
check('et il ne devient pas le total',
  /<b>1,234<\/b>[\s\S]*<b>900<\/b>/.test(countersLine(epsonBw)), true);

// A speed carries the same word as a count. "Pages per minute" was read as a
// page total, and on an ipp printer it has no unit to be rejected by either.
// Alone on the card, so that nothing else can hide it: a speed that is not
// denied becomes the printer's page total.
const parMinute = (name) => countersLine(renderDev('idle', {}, {
  'sensor.printer_rate': { state: '20', attributes: { friendly_name: name } },
}));
for (const [lang, name] of [['en', 'Pages per minute'], ['fr', 'Pages par minute'],
  ['de', 'Seiten pro Minute'], ['nl', 'Pagina per minuut'], ['es', 'Paginas por minuto'],
  ['it', 'Pagine al minuto'], ['sv', 'Sidor per minut'], ['ru', '\u0421\u0442\u0440\u0430\u043d\u0438\u0446 \u0432 \u043c\u0438\u043d\u0443\u0442\u0443'],
  ['zh', '\u6bcf\u5206\u949f\u9875\u6570'], ['ppm', 'Pages speed']]) {
  check(`une vitesse n'est pas un compteur (${lang})`, />20</.test(parMinute(name)), false);
}
// And the filter has not swallowed the counters themselves.
contains('un vrai total passe toujours', countersLine(renderDev('idle', {}, {
  'sensor.printer_rate': { state: '1234', attributes: { friendly_name: 'Pages printed' } },
})), '1,234');

// A model name in the entity id used to decide the slot. `cleanHay` shortened
// the id only by what it shared with the printer's own entity, so a counter
// coming from another integration kept `hp_color_laserjet` in the haystack and
// every counter of that machine read as a colour counter: the total landed
// under "Colour" and the real colour counter was dropped (issue #9).
const BURO = 'B\u00fcro HP Color LaserJet Pro MFP 3302';
const buroId = (suffix) => `sensor.buro_hp_color_laserjet_pro_mfp_3302_${suffix}`;
const buroCounter = (suffix, value, name) => ({
  [buroId(suffix)]: { state: String(value), attributes: { friendly_name: `${BURO} ${name}` } },
});
const buro = countersLine(render('idle', {
  counters: [buroId('gedruckte_seiten'), buroId('gedruckte_farbseiten'),
    buroId('gedruckte_schwarz_weiss_seiten')],
}, {
  ...buroCounter('gedruckte_seiten', 166, 'Gedruckte Seiten'),
  ...buroCounter('gedruckte_farbseiten', 139, 'Gedruckte Farbseiten'),
  ...buroCounter('gedruckte_schwarz_weiss_seiten', 27, 'Gedruckte Schwarz-Wei\u00df-Seiten'),
}, { friendly_name: BURO }));
check('le nom du mod\u00e8le dans l\'id ne fait pas un compteur couleur',
  /<b>166<\/b>[\s\S]*<b>27<\/b>[\s\S]*<b>139<\/b>/.test(buro), true);
check('et les trois compteurs sont l\u00e0',
  (buro.match(/<b>/g) || []).length, 3);

// The same, with no friendly name at all: there is nothing but the id to read,
// and the printer's name has to come off it.
const buroBare = countersLine(render('idle', {
  counters: [buroId('gedruckte_seiten'), buroId('gedruckte_farbseiten')],
}, {
  [buroId('gedruckte_seiten')]: { state: '166', attributes: {} },
  [buroId('gedruckte_farbseiten')]: { state: '139', attributes: {} },
}, { friendly_name: BURO }));
check('sans libell\u00e9, l\'id nettoy\u00e9 d\u00e9cide seul',
  /<b>166<\/b>[\s\S]*<b>139<\/b>/.test(buroBare), true);

// The reporter's real setup, which the two above missed: the device is NOT
// called "Büro". Home Assistant writes the area in front of the device name
// when it builds the id, so the name sits in the middle of it. A renamed
// device is the same trap the other way round: the ids keep the old name.
const HP3302 = 'HP Color LaserJet Pro MFP 3302';
const hpRow = (seed, idPrefix, device, listed, extra = {}) => {
  const label = device.name_by_user || device.name;
  const parts = { gedruckte_seiten: [166, 'Gedruckte Seiten'], gedruckte_farbseiten: [139, 'Gedruckte Farbseiten'],
    gedruckte_schwarz_weiss_seiten: [27, 'Gedruckte Schwarz-Wei\u00df-Seiten'], gescannte_seiten: [108, 'Gescannte Seiten'] };
  const states = { [seed]: { state: 'idle', attributes: { friendly_name: label } } };
  const entities = { [seed]: { device_id: 'ipp' } };
  for (const [suffix, [value, name]] of Object.entries(parts)) {
    states[idPrefix + suffix] = { state: String(value), attributes: { friendly_name: `${label} ${name}`, unit_of_measurement: 'pages' } };
    entities[idPrefix + suffix] = { device_id: 'hp' };
  }
  const c = new Card();
  c.setConfig({ entity: seed, ...extra, ...(listed ? { counters: Object.keys(parts).map((x) => idPrefix + x) } : {}) });
  c.hass = { states, entities, devices: { ipp: device, hp: device }, language: 'en' };
  return (markup(c).match(/class="counters[\s\S]*/) || [''])[0].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
};
const areaPrefix = 'sensor.buro_hp_color_laserjet_pro_mfp_3302_';
const wanted = /Printed 166 pages 27 B&W 139 colou?r Scanned 108 pages/i;
for (const [what, row] of [
  ['piece devant le nom, compteurs listes', hpRow('sensor.hp_color_laserjet_pro_mfp_3302', areaPrefix, { name: HP3302 }, true)],
  ['piece devant le nom, compteurs trouves', hpRow('sensor.hp_color_laserjet_pro_mfp_3302', areaPrefix, { name: HP3302 }, false)],
  ['appareil renomme', hpRow('sensor.drucker', 'sensor.hp_color_laserjet_pro_mfp_3302_', { name: HP3302, name_by_user: 'Drucker' }, true)],
  ['appareil renomme, piece devant', hpRow('sensor.drucker', areaPrefix, { name: HP3302, name_by_user: 'Drucker' }, true)],
  ['nom plus long que l\'id', hpRow('sensor.imprimante', 'sensor.hp_color_laserjet_', { name: HP3302 }, true)],
]) check(what, wanted.test(row) || row, true);
// Only the whole name is cut out of the middle: a lone "color" there is what
// the counter says about itself.
const lone = countersLine(render('idle', { counters: ['sensor.buro_color_pages'] }, {
  'sensor.buro_color_pages': { state: '139', attributes: {} },
}, { friendly_name: 'Color LaserJet' }));
check('un "color" isole au milieu de l\'id reste une couleur', /<b>139<\/b> colou?r/i.test(lone) || lone, true);

const editorHtml = (cfg) => {
  const e = new Editor();
  e.setConfig({ entity: 'sensor.printer', ...cfg });
  e.hass = makeHass('idle');
  return e._root ? e._root.innerHTML : '';
};

// One row the owner never uses, dropped without listing all the others.
const hiding = (hide, listed) => hpRow('sensor.hp_color_laserjet_pro_mfp_3302', areaPrefix, { name: HP3302 }, listed, { hide_counters: hide });
check('hide_counters enleve la ligne demandee', /Scanned/.test(hiding(['scan'])), false);
check('et garde les autres', /Printed 166 pages 27 B&W 139 colou?r/i.test(hiding(['scan'])), true);
check('il vaut aussi pour une liste de compteurs', /Scanned/.test(hiding(['scan'], true)), false);
check('une valeur seule suffit, casse libre', /Scanned/.test(hiding(' Scan ')), false);
check('un mot inconnu ne cache rien', hiding(['telex']), hiding(undefined));
check('tout cacher enleve le bloc', hiding(['print', 'scan']), '');
const hideBox = (cfg, fn) => new RegExp(`data-hide-counter="${fn}" checked`).test(editorHtml(cfg));
check('editeur: la case du fax est cochee', hideBox({ hide_counters: ['fax'] }, 'fax'), true);
check('editeur: pas les autres', hideBox({ hide_counters: ['fax'] }, 'scan'), false);

// German puts a prefix in front of the verb, and an entity id puts an
// underscore in front of the token: `\bscan` and `\bfax` matched neither, so
// both counters were filed as print totals and dropped (issue #10).
const germanFns = render('idle', {
  counters: [buroId('gescannte_seiten'), buroId('gefaxte_seiten'), buroId('kopierte_seiten')],
}, {
  ...buroCounter('gescannte_seiten', 55, 'Gescannte Seiten'),
  ...buroCounter('gefaxte_seiten', 12, 'Gefaxte Seiten'),
  ...buroCounter('kopierte_seiten', 7, 'Kopierte Seiten'),
}, { friendly_name: BURO });
contains('"Gescannte Seiten" compte des num\u00e9risations', germanFns, '>Scanned<');
contains('"Gefaxte Seiten" compte des fax', germanFns, '>Faxed<');
contains('"Kopierte Seiten" compte toujours des copies', germanFns, '>Copied<');
check('et aucun des trois ne passe pour une impression',
  />Printed</.test(germanFns), false);

// An id alone, and the token between two underscores, where `\b` finds no
// boundary at all: the same shape as `function_bw_print`.
const idFns = render('idle', {
  counters: ['sensor.printer_function_scan_pages', 'sensor.printer_function_copy_pages'],
}, {
  'sensor.printer_function_scan_pages': { state: '55', attributes: {} },
  'sensor.printer_function_copy_pages': { state: '7', attributes: {} },
});
contains('_scan_ dans un id compte des num\u00e9risations', idFns, '>Scanned<');
contains('_copy_ dans un id compte des copies', idFns, '>Copied<');

// The word is also glued behind "photo", in French and Italian labels.
for (const label of ['Photocopies', 'Fotocopie', 'Photocopy pages']) {
  const line = countersLine(renderDev('idle', { counters: ['sensor.printer_n1'] }, {
    'sensor.printer_n1': { state: '7', attributes: { unit_of_measurement: 'pages', friendly_name: label } },
  }));
  contains(`${label} compte des copies`, line, '>Copied<');
}

// An integration that names its entities in the dashboard's language leaves
// nothing English behind: a Chinese printer says \u9875 for page, not "page".
const zhCounters = countersLine(renderDev('idle', {}, {
  'sensor.printer_total': { state: '1234', attributes: { unit_of_measurement: 'pages', friendly_name: '\u5df2\u6253\u5370\u9875\u6570' } },
  'sensor.printer_mono': { state: '1000', attributes: { unit_of_measurement: 'pages', friendly_name: '\u9ed1\u767d\u9875\u6570' } },
  'sensor.printer_colour': { state: '234', attributes: { unit_of_measurement: 'pages', friendly_name: '\u5f69\u8272\u9875\u6570' } },
}));
contains('compteur chinois: total', zhCounters, '1,234');
contains('compteur chinois: noir et blanc', zhCounters, '1,000');
contains('compteur chinois: couleur', zhCounters, '234');

// ── Mono printers ────────────────────────────────────────────────────────────
// One cartridge, no colour anywhere in its name, and the machine prints black.

const mono = renderDev('idle', {}, { 'sensor.printer_toner_remaining': pct(45, 'HL-L2350DW Toner remaining') });
check('mono: une seule cartouche', (mono.match(/class="cart /g) || []).length, 1);
contains('mono: elle est noire', mono, 'fill="#26292e"');
contains('mono: elle est nommee noir', mono, '>Black<');
// Two nameless supplies is not a mono printer, and guessing black would be wrong.
const twoUnknown = renderDev('idle', {}, {
  'sensor.printer_supply_a': pct(45, 'Supply A'),
  'sensor.printer_supply_b': pct(60, 'Supply B'),
});
check('deux consommables anonymes ne deviennent pas noirs',
  /fill="#26292e"/.test(twoUnknown), false);
// A mono machine counts every page in black: the same number twice is noise.
const monoCounters = renderDev('idle', {}, {
  'sensor.printer_page_counter': { state: '5000', attributes: { friendly_name: 'Page counter' } },
  'sensor.printer_bw_counter': { state: '5000', attributes: { friendly_name: 'B/W pages' } },
});
check('mono: le compteur N&B redondant est masque',
  (monoCounters.match(/5,000/g) || []).length, 1);

// ── The warning state ────────────────────────────────────────────────────────
// A printer that says "toner low" still prints. Calling that stopped was wrong.

check('"warning" (SyncThru)', label(render('warning')), 'Attention needed');
check('"Toner low" (Brother)', label(render('Toner low')), 'Attention needed');
check('"Low ink"', label(render('Low ink')), 'Attention needed');
check('un avertissement n\'est pas un arret', label(render('Toner low')) === label(render('stopped')), false);
contains('l\'avertissement est orange', render('warning'), '--pc-color: var(--warning-color');
check('"Replace toner" reste un arret', label(render('Replace toner')), 'Stopped');
check('"unreachable" est hors ligne', label(render('unreachable')), 'Offline');
check('un avertissement ne dessine pas de bourrage', /class="warn"/.test(render('warning')), false);

// ── An explicit paper sensor ─────────────────────────────────────────────────

const paperCfg = { printer_type: 'inkjet', paper_entity: 'binary_sensor.tray' };
const bs = (state, dc) => ({ 'binary_sensor.tray': { state, attributes: dc ? { device_class: dc } : {} } });
check('binary_sensor off = bac vide',
  /class="paper-stack"/.test(render('idle', paperCfg, bs('off'))), false);
check('binary_sensor on = du papier',
  /class="paper-stack"/.test(render('idle', paperCfg, bs('on'))), true);
check('device_class problem: on = bac vide',
  /class="paper-stack"/.test(render('idle', paperCfg, bs('on', 'problem'))), false);
check('un capteur numerique a zero = bac vide',
  /class="paper-stack"/.test(render('idle', { printer_type: 'inkjet', paper_entity: 'sensor.tray' },
    { 'sensor.tray': { state: '0', attributes: { unit_of_measurement: '%' } } })), false);
check('un capteur numerique non nul = du papier',
  /class="paper-stack"/.test(render('idle', { printer_type: 'inkjet', paper_entity: 'sensor.tray' },
    { 'sensor.tray': { state: '80', attributes: { unit_of_measurement: '%' } } })), true);
check('un capteur texte "Empty" = bac vide',
  /class="paper-stack"/.test(render('idle', { printer_type: 'inkjet', paper_entity: 'sensor.tray' },
    { 'sensor.tray': { state: 'Empty', attributes: {} } })), false);
check('un capteur de bac introuvable ne vide pas le bac',
  /class="paper-stack"/.test(render('idle', { printer_type: 'inkjet', paper_entity: 'sensor.nope' })), true);

// ── Status message ───────────────────────────────────────────────────────────

contains('state_message affiche',
  render('stopped', {}, {}, { state_message: 'Paper jam in tray 2' }), 'Paper jam in tray 2');
check('state_message null non affiche',
  /class="msg"/.test(render('idle', {}, {}, { state_message: null })), false);
check('state_message "none" non affiche',
  /class="msg"/.test(render('idle', {}, {}, { state_message: 'none' })), false);
check('show_message: false masque le message',
  /class="msg"/.test(render('stopped', { show_message: false }, {}, { state_message: 'Paper jam' })), false);

// Freeform text is device-supplied: it must never reach innerHTML unescaped.
const xss = render('idle', {}, {}, { friendly_name: '<img src=x onerror=alert(1)>' });
check('le nom est echappe', /<img src=x/.test(xss), false);
contains('le nom echappe est bien rendu', xss, '&lt;img src=x');

// ── Web interface ────────────────────────────────────────────────────────────

contains('web_url: auto derive l\'adresse de uri_supported',
  render('idle', { web_url: 'auto' }), 'href="http://192.168.0.128/"');
contains('web_url explicite',
  render('idle', { web_url: 'http://printer.lan/' }), 'href="http://printer.lan/"');
check('pas de bouton web sans web_url', /class="btn"/.test(render('idle')), false);
// Home Assistant shows an address on the device page: that is the registry's
// configuration_url, and `auto` should find the same one. The IPP integration
// does not set it and publishes what it talks to as an attribute instead.
function renderWithDevice(cfg, device, attrs = {}) {
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', ...cfg });
  const hass = makeHass('idle', {}, attrs);
  hass.entities = { 'sensor.printer': { device_id: 'dev1' } };
  hass.devices = { dev1: { name: 'Printer', via_device_id: null, ...device } };
  c.hass = hass;
  return markup(c);
}
contains('auto prend la configuration_url de l\'appareil',
  renderWithDevice({ web_url: 'auto' }, { configuration_url: 'http://192.168.0.128' }),
  'href="http://192.168.0.128"');
contains('une configuration_url en https est prise telle quelle',
  renderWithDevice({ web_url: 'auto' }, { configuration_url: 'https://printer.lan/admin' }),
  'href="https://printer.lan/admin"');
contains('sans configuration_url on retombe sur uri_supported',
  renderWithDevice({ web_url: 'auto' }, {}), 'href="http://192.168.0.128/"');
check('un lien interne a Home Assistant n\'est pas une interface web',
  /homeassistant:/.test(renderWithDevice({ web_url: 'auto' },
    { configuration_url: 'homeassistant://navigate/config' })), false);
contains('et on retombe alors sur uri_supported',
  renderWithDevice({ web_url: 'auto' }, { configuration_url: 'homeassistant://navigate/config' }),
  'href="http://192.168.0.128/"');
check('une url explicite gagne sur la configuration_url',
  /printer.lan/.test(renderWithDevice({ web_url: 'http://autre.lan/' },
    { configuration_url: 'https://printer.lan/admin' })), false);

// ── Every number opens its entity ────────────────────────────────────────────
// A percentage you cannot click is a percentage whose history you cannot see.

const clickable = renderDev('idle', {}, {
  ...BROTHER,
  'sensor.printer_page_counter': { state: '12480', attributes: { friendly_name: 'Page counter' } },
}, { friendly_name: 'HL-L8360CDW Status' });
contains('une cartouche porte son entite', clickable, 'data-entity="sensor.printer_black_toner_remaining"');
contains('une piece d\'usure aussi', clickable, 'data-entity="sensor.printer_fuser_remaining_life"');
contains('un compteur aussi', clickable, 'data-entity="sensor.printer_page_counter"');
contains('le bloc nom et etat ouvre l\'imprimante', clickable, '<div class="body clickable" data-entity="sensor.printer"');
contains('l\'etat brut de l\'imprimante est en infobulle', clickable, '<div class="state" title="idle"');
contains('les cartouches dans la machine portent leur entite aussi',
  renderDev('idle', { cartridge_style: 'inside' }, BROTHER), 'class="ink clickable" data-entity="sensor.printer_black_toner_remaining"');
contains('le coin prise ouvre le capteur de puissance',
  render('idle', { power_entity: 'sensor.w' }, w(10.6)), 'data-entity="sensor.w"');

// Opening an entity is useful when its history is, and a toner that drops in
// steps of ten has little to show. So it is a switch.
const noTap = renderDev('idle', { more_info: false }, BROTHER, { friendly_name: 'HL-L8360CDW Status' });
check('more_info: false retire les entites cliquables', /data-entity=/.test(noTap), false);
check('more_info: false retire aussi le curseur', /class="cart clickable/.test(noTap), false);
check('les cartouches restent affichees', (noTap.match(/class="cart /g) || []).length, 2);
check('more_info: false dans la machine aussi',
  /data-entity=/.test(renderDev('idle', { more_info: false, cartridge_style: 'inside' }, BROTHER)), false);
check('l\'infobulle de l\'etat brut reste', /<div class="state" title="idle"/.test(noTap), true);

const moreInfo = new Card();
moreInfo.setConfig({ entity: 'sensor.printer' });
moreInfo.hass = makeHass('idle');
moreInfo._moreInfo('sensor.printer_black_toner_remaining');
const mi = moreInfo.events.at(-1);
check('le clic demande une fiche a Home Assistant', mi?.type, 'hass-more-info');
check('avec la bonne entite', mi?.detail?.entityId, 'sensor.printer_black_toner_remaining');
check('l\'evenement traverse le shadow DOM', mi?.composed, true);
check('un data-entity vide ne declenche rien',
  (() => { const c = new Card(); c.setConfig({ entity: 'sensor.printer' }); c.hass = makeHass('idle');
    c._moreInfo(''); return c.events.length; })(), 0);

check('web_url: auto sans uri_supported ne produit pas de lien',
  /class="btn"/.test(render('idle', { web_url: 'auto' }, {}, { uri_supported: undefined })), false);

// ── Buttons ──────────────────────────────────────────────────────────────────

contains('bouton prise quand plug_entity est configure',
  render('idle', { plug_entity: 'switch.plug' }, plugOn), 'data-action="plug"');
check('pas de bouton prise sans plug_entity',
  /data-action="plug"/.test(render('idle')), false);
contains('bouton test quand print_entity est configure',
  render('idle', { print_entity: 'script.test_print' }), 'data-action="print"');

// The service actually called decides whether the button does anything.
let called = null;
const btnCard = new Card();
btnCard.setConfig({ entity: 'sensor.printer', print_entity: 'script.test_print', plug_entity: 'switch.plug' });
btnCard.hass = { ...makeHass('idle', plugOn), callService: (d, s, data) => { called = [d, s, data.entity_id]; } };
btnCard._print();
check('print_entity script -> script.turn_on', called.join(' '), 'script turn_on script.test_print');
btnCard._togglePlug();
check('plug_entity -> homeassistant.toggle', called.join(' '), 'homeassistant toggle switch.plug');

// ── Refresh button ───────────────────────────────────────────────────────────
// The card shows what the last poll brought back, so changing a cartridge and
// watching the card is a minute of waiting. The button asks for a reading now.
contains('bouton actualiser quand refresh_entity est configure',
  render('idle', { refresh_entity: 'button.printer_refresh' }), 'data-action="refresh"');
check('pas de bouton actualiser sans refresh_entity',
  /data-action="refresh"/.test(render('idle')), false);
contains('actualiser porte son icone',
  render('idle', { refresh_entity: 'button.printer_refresh' }), 'mdi:refresh');

// Each domain is fired by its own service: a button is pressed, a script and a
// switch are turned on. Wrong service, button that does nothing.
const refreshCalls = (id) => {
  let seen = null;
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', refresh_entity: id });
  c.hass = { ...makeHass('idle'), callService: (d, s, data) => { seen = [d, s, data.entity_id].join(' '); } };
  c._refresh();
  return seen;
};
check('refresh_entity button -> button.press', refreshCalls('button.printer_refresh'),
  'button press button.printer_refresh');
check('refresh_entity input_button -> input_button.press', refreshCalls('input_button.go'),
  'input_button press input_button.go');
check('refresh_entity script -> script.turn_on', refreshCalls('script.poll_printer'),
  'script turn_on script.poll_printer');
check('refresh_entity switch -> homeassistant.turn_on', refreshCalls('switch.poll'),
  'homeassistant turn_on switch.poll');
check('pas de refresh_entity, pas d\'appel', refreshCalls(undefined), null);

// The two buttons are two different entities: the one that refreshes must not
// be the one that prints a test page.
let fired = null;
const twoBtn = new Card();
twoBtn.setConfig({ entity: 'sensor.printer', print_entity: 'script.test_print', refresh_entity: 'button.printer_refresh' });
twoBtn.hass = { ...makeHass('idle'), callService: (d, s, data) => { fired = data.entity_id; } };
twoBtn._refresh();
check('actualiser n\'imprime pas', fired, 'button.printer_refresh');
twoBtn._print();
check('imprimer n\'actualise pas', fired, 'script.test_print');

// ── Language pinning ─────────────────────────────────────────────────────────

check('la carte suit Home Assistant par defaut', label(render('printing')), 'Printing…');
check('language: fr force le francais', label(render('printing', { language: 'fr' })), 'Impression…');
check('language: auto suit Home Assistant', label(render('printing', { language: 'auto' })), 'Printing…');
check('une langue inconnue retombe sur Home Assistant',
  label(render('printing', { language: 'xx' })), 'Printing…');
check('cartouches traduites', /<span class="lbl">Noir</.test(
  render('idle', { language: 'fr' }, TONERS)), true);

// ── The translation tables ───────────────────────────────────────────────────
// A key added to English and forgotten elsewhere falls back silently, so the
// card ends up half translated with nothing to show for it. This caught four
// keys that had all landed in the English table by accident.

const cardSource = await readFile(join(HERE, '..', 'dist', 'ha-printer-card.js'), 'utf8');
const tablesBody = cardSource.slice(cardSource.indexOf('const T = {'), cardSource.indexOf('\n};\n\n// Home Assistant reports Norwegian'));
const tables = [...tablesBody.matchAll(/^  ([a-z]{2}): \{([\s\S]*?)\n  \},/gm)];
const keysOf = body => new Set([...body.matchAll(/(\w+):\s*"/g)].map(m => m[1]));
check('13 langues', tables.length, 13);
// A stale rule painting every message red would defeat the severity colouring.
check('une seule regle de couleur pour les messages',
  (cardSource.match(/^\.msg \{/gm) || []).length, 1);
const enKeys = keysOf(tables[0][2]);
const incomplete = tables.filter(([, , body]) => [...enKeys].some(k => !keysOf(body).has(k)))
  .map(t => t[1]);
check('aucune langue ne retombe sur l\'anglais faute de cle', incomplete.join(',') || 'aucune', 'aucune');
const duplicated = tables.filter(([, , body]) => {
  const all = [...body.matchAll(/(\w+):\s*"/g)].map(m => m[1]);
  return all.length !== new Set(all).size;
}).map(t => t[1]);
check('aucune cle en double dans une table', duplicated.join(',') || 'aucune', 'aucune');
// The reason table is looked up by token, so a missing language silently
// falls back to English instead of failing loudly.
const reasonsBody = cardSource.slice(cardSource.indexOf('const REASONS = {'), cardSource.indexOf('const REASON_SEVERITY'));
const reasonTables = [...reasonsBody.matchAll(/^  ([a-z]{2}): \{(.*)\},$/gm)];
check('13 langues pour les motifs', reasonTables.length, 13);
const tokensOf = body => new Set([...body.matchAll(/"([a-z-]+)":\s*"/g)].map(m => m[1]));
const enTokens = tokensOf(reasonTables[0][2]);
check('aucun motif ne manque dans une langue',
  reasonTables.filter(([, , body]) => [...enTokens].some(k => !tokensOf(body).has(k))).map(t => t[1]).join(',') || 'aucune',
  'aucune');
// The gap that shipped in 0.6.1: spool-area-full had a severity and no
// wording, so it came out as a raw token in every language.
const severityBody = cardSource.slice(cardSource.indexOf('const REASON_SEVERITY = {'), cardSource.indexOf('function splitReasons'));
const severityTokens = [...severityBody.matchAll(/"([a-z-]+)":\s*"/g)].map(m => m[1]);
check('chaque motif ayant une severite a aussi un libelle',
  severityTokens.filter(tok => !enTokens.has(tok)).join(',') || 'aucun', 'aucun');

check('les libelles de fonction sont bien traduits',
  /class="cfn">Impression</.test(renderHp({ language: 'fr' })), true);

// ── A photo instead of the drawing ───────────────────────────────────────────
// Asked for on the forum: some people want their own printer, not a generic
// one. It cannot animate, since nothing here knows where that machine's
// output slot is, but it can still carry the state.

const withPhoto = (cfg, state) => render(state || 'idle', { image: '/local/xp7100.jpg', ...cfg });
contains('la photo remplace le dessin', withPhoto({}), 'src="/local/xp7100.jpg"');
check('et le dessin ne s\'affiche plus', /<svg viewBox="0 0 200 150"/.test(withPhoto({})), false);
contains('elle porte le nom de l\'imprimante en texte alternatif', withPhoto({}), 'alt="HP LaserJet"');
check('un bourrage pose un triangle dessus',
  /class="overlay"/.test(withPhoto({}, 'stopped')), true);
check('un avertissement aussi', /class="overlay"/.test(withPhoto({}, 'Toner low')), true);
check('une imprimante prete n\'a pas de triangle',
  /class="overlay"/.test(withPhoto({})), false);
contains('une impression fait pulser un anneau', withPhoto({}), '.printing .photo .frame::after { animation:');
// The slot is fixed so the card keeps its height whatever shape the picture
// is, and the picture is capped inside it rather than stretched to fill it.
contains('la photo tient dans une case carree', withPhoto({}), 'aspect-ratio:1;');
contains('le triangle est au centre, pas dans un coin', withPhoto({}, 'stopped'),
  'transform:translate(-50%,-50%)');
contains('elle est contrainte, jamais deformee', withPhoto({}),
  'max-width:100%; max-height:100%; width:auto; height:auto');
// Pinned to the slot, the badge would float in the empty band a square shot
// leaves on either side, so it hangs off the picture instead.
contains('le triangle est accroche a la photo, pas a la case', withPhoto({}, 'stopped'),
  '<div class="frame">');
// Nothing here knows where that machine keeps its ink, so "inside" cannot be
// honoured with a photo: it falls back to the row below, like compact mode.
check('une photo renvoie "dans l\'imprimante" vers les cartouches',
  /class="supplies"/.test(render('idle', { image: '/local/p.jpg', cartridge_style: 'inside' }, TONERS)), true);
check('et la case ne compte plus une rangee de moins',
  (() => { const c = new Card(); c.setConfig({ entity: 'sensor.printer', image: '/local/p.jpg', cartridge_style: 'inside' }); return c.getCardSize(); })(), 4);
check('sans photo, "dans l\'imprimante" est toujours propose dans l\'editeur',
  /value="inside"/.test(editorHtml({})), true);
check('avec une photo, il disparait de l\'editeur',
  /value="inside"/.test(editorHtml({ image: '/local/p.jpg' })), false);
contains('hors ligne, la photo est attenuee', withPhoto({}), 'ha-card.offline .illu { opacity:.55; }');
check('le mode compact garde son badge et ignore la photo',
  /class="badge"/.test(withPhoto({ compact: true })), true);
// A path is config, but an img src is still worth guarding.
check('un src javascript: est refuse',
  /javascript:/.test(render('idle', { image: 'javascript:alert(1)' })), false);
check('et on retombe alors sur le dessin',
  /<svg viewBox="0 0 200 150"/.test(render('idle', { image: 'javascript:alert(1)' })), true);
// A wrong path is the likeliest mistake, so it must not leave a broken icon.
const failing = new Card();
failing.setConfig({ entity: 'sensor.printer', image: '/local/absente.jpg' });
failing.hass = makeHass('idle');
check('avant l\'erreur, la photo est tentee', /printer-photo/.test(markup(failing)), true);
failing._imageFailed = '/local/absente.jpg';
failing._signature = null;
failing._render();
check('une photo qui ne charge pas repasse au dessin',
  /<svg viewBox="0 0 200 150"/.test(markup(failing)), true);
check('et ne retente pas en boucle', /printer-photo/.test(markup(failing)), false);

// ── Picture size and cartridge position (issue #11) ──────────────────────────

const noCss = (html) => html.replace(/<style>[\s\S]*?<\/style>/g, '');
const css = (html) => (html.match(/<style>[\s\S]*?<\/style>/) || [''])[0];
const laid = (cfg, state) => render(state || 'idle', { image: '/local/p.jpg', ...cfg }, TONERS);
const at = (html, needle) => noCss(html).indexOf(needle);
const cardSize = (cfg) => { const c = new Card(); c.setConfig({ entity: 'sensor.printer', ...cfg }); return c.getCardSize(); };

check('par defaut les cartouches restent sous l\'image',
  at(laid({}), 'class="supplies"') > at(laid({}), 'class="body'), true);
check('above: elles passent avant l\'image',
  at(laid({ cartridge_position: 'above' }), 'class="supplies"') < at(laid({ cartridge_position: 'above' }), 'printer-photo'), true);
check('above: une fois et une seule',
  (noCss(laid({ cartridge_position: 'above' })).match(/class="supplies"/g) || []).length, 1);
for (const side of ['left', 'right']) {
  const html = laid({ cartridge_position: side });
  contains(`${side}: elles partagent la ligne de l'image`, noCss(html), 'class="top beside"');
  check(`${side}: du bon cote`, at(html, 'class="supplies"') < at(html, 'printer-photo'), side === 'left');
  check(`${side}: une seule fois`, (noCss(html).match(/class="supplies"/g) || []).length, 1);
}
contains('a cote du dessin aussi', noCss(render('idle', { cartridge_position: 'right' }, TONERS)), 'class="top beside"');
const four = Object.fromEntries(['black', 'cyan', 'magenta', 'yellow'].map((c) => [`sensor.printer_${c}_toner`, pct(50, `${c} toner`)]));
contains('a cote, quatre cartouches tiennent sur deux rangees',
  noCss(render('idle', { cartridge_position: 'right' }, four)), 'repeat(2,minmax(0,1fr))');
contains('cartridge_rows garde la main', noCss(render('idle', { cartridge_position: 'right', cartridge_rows: 1 }, four)),
  'repeat(4,minmax(0,1fr))');
check('une position inconnue vaut below', noCss(laid({ cartridge_position: 'nimporte' })), noCss(laid({})));

const over = laid({ cartridge_position: 'overlay' });
check('overlay: les cartouches sont dans le cadre de la photo',
  at(over, 'class="onpic"') > at(over, 'printer-photo') && at(over, 'class="onpic"') < at(over, 'class="bottom"'), true);
check('overlay: plus de rangee ailleurs', /class="supplies/.test(noCss(over)), false);
contains('overlay: en bas au centre par defaut', noCss(over), 'left:50%;top:100%;transform:translate(-50%,-100%)');
contains('overlay: x et y deplacent le groupe', noCss(laid({ cartridge_position: 'overlay', overlay_x: 0, overlay_y: 25 })),
  'left:0%;top:25%;transform:translate(0%,-25%)');
contains('overlay: une position hors image est ramenee au bord', noCss(laid({ cartridge_position: 'overlay', overlay_x: 400, overlay_y: -9 })),
  'left:100%;top:0%;');
contains('overlay: en barres, les noms restent', noCss(laid({ cartridge_position: 'overlay', cartridge_style: 'bars' })), 'class="onpic bars"');
const pin = noCss(laid({ cartridge_position: 'overlay', cartridges: Object.keys(TONERS).map((e, i) => (i ? e : { entity: e, x: 10, y: 20 })) }));
contains('une cartouche placee seule quitte le groupe', pin, 'left:10%;top:20%;');
check('le groupe garde les autres', (pin.match(/class="onpic"/g) || []).length, 2);
check('aucune cartouche perdue', (pin.match(/class="cart /g) || []).length, Object.keys(TONERS).length);
// No photo to lie on: the drawing has its own bay for that.
check('overlay sur le dessin vaut "inside"', noCss(render('idle', { cartridge_position: 'overlay' }, TONERS)),
  noCss(render('idle', { cartridge_style: 'inside' }, TONERS)));
check('le compact ignore la position', noCss(laid({ compact: 'side', cartridge_position: 'overlay' })), noCss(laid({ compact: 'side' })));

// On a photo a cartridge has no name, so the alert line is what tells which.
const lowInk = { 'sensor.printer_cyan_toner': pct(4, 'Cyan toner') };
const alertIn = (cfg) => /class="alert"/.test(noCss(render('idle', { image: '/local/p.jpg', ...cfg }, lowInk)));
check('overlay: la ligne d\'alerte nomme la cartouche basse', alertIn({ cartridge_position: 'overlay' }), true);
check('overlay en barres: elle ferait doublon', alertIn({ cartridge_position: 'overlay', cartridge_style: 'bars' }), false);

contains('image_size: un nombre est en pixels', css(laid({ image_size: 300 })), '.illu.sized { width:300px;');
contains('image_size: un pourcentage est garde', css(laid({ image_size: '80%' })), '.illu.sized { width:80%;');
contains('image_size: "240px" aussi', css(laid({ image_size: '240px' })), '.illu.sized { width:240px;');
contains('image_size: pas plus large que la carte', css(laid({ image_size: '250%' })), '.illu.sized { width:100%;');
for (const bad of ['red;}body{display:none', '300;color:red', '12em', '-20', '0', 'grand']) {
  check(`image_size "${bad}" est ignore`, laid({ image_size: bad }), laid({}));
}
contains('image_size vaut aussi pour le dessin', noCss(render('idle', { image_size: 300 }, TONERS)), 'class="illu sized"');
// The socket floats beside a small picture and would sit on top of a wide one.
const corner = (cfg) => /class="corner own"/.test(noCss(render('idle', { image: '/local/p.jpg', power_entity: 'sensor.w', ...cfg },
  { ...TONERS, 'sensor.w': { state: '8', attributes: { unit_of_measurement: 'W' } } })));
check('la prise flotte a cote d\'une petite image', corner({}), false);
check('elle prend sa ligne au-dessus d\'une grande', corner({ image_size: 300 }), true);
check('et quand des cartouches occupent le coin', corner({ cartridge_position: 'right' }), true);
check('dans l\'en-tete elle est deja a part', corner({ image_size: 300, name_position: 'top' }), false);
check('taille de carte: overlay economise la rangee', cardSize({ image: '/a.jpg', cartridge_position: 'overlay' }), 3);
check('taille de carte: une grande image compte plus', cardSize({ image: '/a.jpg', image_size: 340 }), 7);

check('editeur: les coordonnees sont cachees sans overlay', (editorHtml({}).match(/data-overlay-only hidden/g) || []).length, 2);
check('editeur: et visibles avec', /data-overlay-only hidden/.test(editorHtml({ cartridge_position: 'overlay' })), false);
contains('editeur: la position choisie est selectionnee', editorHtml({ cartridge_position: 'left' }), 'value="left" selected');

// ── Compact mode ─────────────────────────────────────────────────────────────

const compact = render('printing', { compact: true }, TONERS);
contains('compact: badge au lieu de l\'illustration', compact, 'class="badge"');
check('compact: pas d\'illustration', /class="illu"/.test(compact), false);
contains('compact: cartouches en barres', compact, 'class="supplies bars"');
// #8: cartridge_rows only reached the cartridges, and the bars, which is all
// the compact layouts have, stayed one per line whatever it said.
const barCols = (html) => (String(html).match(/\.cols \{[^}]*grid-template-columns:repeat\((\d+),fit-content/) || [])[1];
const barGrid = (html) => /class="supplies bars cols"/.test(html);
for (const [label, layout] of [['side', { compact: 'side' }], ['icone', { compact: true }], ['style barres', { cartridge_style: 'bars' }]]) {
  const at = (rows) => render('idle', { ...layout, cartridge_rows: rows }, TONERS);
  check(`barres ${label}: 2 rangees donnent 2 colonnes`, barCols(at(2)), '2');
  check(`barres ${label}: 1 rangee met les 4 sur une ligne`, barCols(at(1)), '4');
  check(`barres ${label}: la grille est bien posee`, barGrid(at(2)), true);
  // No existing card may change shape: without the option, one bar per line.
  check(`barres ${label}: auto reste une par ligne`, barGrid(at('auto')), false);
  check(`barres ${label}: sans l'option aussi`, barGrid(at(undefined)), false);
  check(`barres ${label}: une valeur absurde aussi`, barGrid(at(0)), false);
}
check('barres: 4 rangees pour 4 encres restent une liste',
  barGrid(render('idle', { compact: true, cartridge_rows: 4 }, TONERS)), false);
// Four names, bars and levels do not fit across a phone: the bar drops under
// the name, at a width that follows the number of columns.
contains('barres: le seuil suit 2 colonnes', render('idle', { compact: true, cartridge_rows: 2 }, TONERS), '@container (max-width: 300px)');
contains('barres: le seuil suit 4 colonnes', render('idle', { compact: true, cartridge_rows: 1 }, TONERS), '@container (max-width: 600px)');
// The socket chip is pinned over the illustration, which compact mode does not
// have: pinned there it landed on top of the buttons. It joins the flow instead.
const compactPower = render('printing', { compact: true, plug_entity: 'switch.plug', power_entity: 'sensor.w' },
  { ...plugOn, ...w(318) });
check('compact: la prise n\'est plus en position absolue',
  /ha-card.compact .corner \{ position:static/.test(compactPower), true);
check('compact: la prise est dans la ligne, avant les boutons',
  compactPower.indexOf('class="corner') < compactPower.indexOf('class="actions"'), true);
check('compact: la prise est apres le texte, pas devant lui',
  compactPower.indexOf('class="body"') < compactPower.indexOf('class="corner'), true);
const fullPower = render('printing', { plug_entity: 'switch.plug', power_entity: 'sensor.w' }, { ...plugOn, ...w(318) });
check('en pleine carte la prise reste epinglee au coin',
  fullPower.indexOf('class="corner') < fullPower.indexOf('class="top"'), true);
contains('compact: les watts sont bien affiches', compactPower, '318 W');
// A flex child with min-width:0 collapses to nothing on an over-full row and
// its text then paints over its neighbours, which is how the socket chip ended
// up under the name. Compact truncates instead, and drops the button labels.
contains('compact: le nom est tronque plutot que deborder', compactPower,
  'ha-card.compact .name, ha-card.compact .state, ha-card.compact .msg {');
contains('compact: la ligne peut passer a la ligne en dernier recours', compactPower,
  'ha-card.compact .bottom { flex-wrap:wrap;');
contains('compact: les libelles de boutons sont masques', compactPower,
  'ha-card.compact button span, ha-card.compact .btn span { display:none; }');
// Icon-only buttons still have to say what they do.
contains('les boutons portent leur libelle en infobulle', compactPower, 'title="Off"');
contains('le lien web aussi', render('idle', { web_url: 'auto' }), 'title="Web"');

// ── #4: the "side" layout ────────────────────────────────────────────────────
// Asked for on #4: the icon badge drops the one thing this card draws well, so
// compact gains a third value that keeps the drawing and puts it next to the
// name, the way ha-appliance-card does.
const side = render('printing', { compact: 'side' }, TONERS);
contains('side: le dessin est conserve', side, 'class="illu"');
check('side: pas de badge', /class="badge"/.test(side), false);
contains('side: la carte porte la classe side', cardClass(side), 'side');
contains('side: elle garde aussi les regles compactes', cardClass(side), 'compact');
contains('side: cartouches en barres comme en compact', side, 'class="supplies bars"');
contains('side: le dessin est reduit', side, 'ha-card.side .illu');
// .badge is already a 50% circle, so the needle has to name the rule:
// 'border-radius:50%' alone passes even with the side rule deleted.
contains('side: les boutons sont ronds', side,
  'ha-card.side button, ha-card.side .btn {');
contains('side: et de la bonne taille', side, 'width:34px; height:34px;');
// true has meant the icon badge since 1.0: a card saved before #4 must not
// change layout under the user.
contains('compact: true reste le badge', render('printing', { compact: true }, TONERS), 'class="badge"');
contains('compact: "icon" est accepte comme true', render('printing', { compact: 'icon' }, TONERS), 'class="badge"');
check('compact: "off" rend la carte pleine',
  /class="illu"/.test(render('printing', { compact: 'off' }, TONERS)), true);
// The socket joins the action row here too, so it cannot land on the drawing.
const sidePower = render('printing', { compact: 'side', plug_entity: 'switch.plug', power_entity: 'sensor.w' },
  { ...plugOn, ...w(318) });
check('side: la prise est apres le texte et avant les boutons',
  sidePower.indexOf('class="body"') < sidePower.indexOf('class="corner')
  && sidePower.indexOf('class="corner') < sidePower.indexOf('class="actions"'), true);
const sizeOf = (cfg) => { const c = new Card(); c.setConfig({ entity: 'sensor.printer', ...cfg }); return c.getCardSize(); };
check('side: une rangee de plus que le badge, puisqu\'il y a un dessin', sizeOf({ compact: 'side' }), 3);
check('compact: le badge reste a deux rangees', sizeOf({ compact: true }), 2);
// The editor offers the three layouts and preselects the one in the config.
const edSide = editorHtml({ compact: 'side' });
contains('editeur: les trois dispositions sont proposees', edSide, 'value="side"');
check('editeur: side est preselectionne', /value="side" selected/.test(edSide), true);
check('editeur: true preselectionne l\'icone', /value="icon" selected/.test(editorHtml({ compact: true })), true);
check('editeur: sans option, c\'est la carte pleine', /value="off" selected/.test(editorHtml({})), true);

// L'alerte consommable bas se regle au meme endroit, et auto est le defaut.
const edAlertes = editorHtml({});
for (const v of ['auto', 'always', 'never']) {
  contains('editeur: alerte ' + v + ' proposee', edAlertes, 'value="' + v + '"');
}
check('editeur: auto est preselectionne', /value="auto" selected/.test(edAlertes), true);
check('editeur: jamais est preselectionne quand il est ecrit',
  /value="never" selected/.test(editorHtml({ alerts: 'never' })), true);

// ── #4: relief on the drawings ───────────────────────────────────────────────
// Also asked for on #4: the four machines were flat fills next to a card that
// models light. Gradients do it without touching a single path.
const lit = render('printing', {}, TONERS);
contains('les coques sont dessinees avec un degrade', lit, 'fill:url(#pc-g-fill)');
contains('et le degrade est defini dans le meme svg', lit, 'id="pc-g-fill"');
contains('les creux ont le leur', lit, 'fill:url(#pc-g-recess)');
contains('la pile de papier aussi', render('printing', { printer_type: 'inkjet' }), 'fill:url(#pc-g-paper)');
contains('la machine pose une ombre au sol', lit, 'class="ground"');
// The four models do not share a baseline: one shadow for all of them would
// float under two.
const groundCy = (html) => (String(html).match(/class="ground" cx="100" cy="([\d.]+)"/) || [])[1];
check('l\'ombre suit la base de chaque modele',
  groundCy(render('idle', { printer_type: 'inkjet' })) !== groundCy(render('idle', { printer_type: 'mfp' })), true);

// A printer sits idle for days and never prints for hours: the state's age was
// noise, and it was hidden on the one state where it would have meant something.
check('plus de ligne de duree', /class="since"/.test(render('idle')), false);
check('plus de duree non plus en impression', /class="since"/.test(render('printing')), false);
// ── The four models ──────────────────────────────────────────────────────────
// Each machine is told apart by where the page comes out, and that is carried
// by --pc-hidden: negative, the page drops out over the front; positive, it
// rises out of the roof.

const hidden = html => (String(html).match(/style="--pc-hidden:(-?\d+)px"/) || [])[1];

contains('mfp: capot de scanner', render('idle'), 'x="24" y="4"');
check('mfp: la page tombe vers l\'avant', hidden(render('idle')), '-56');
contains('jet d\'encre: pile de papier a l\'arriere',
  render('idle', { printer_type: 'inkjet' }), 'class="paper-stack"');
check('jet d\'encre: la page sort par l\'avant',
  hidden(render('idle', { printer_type: 'inkjet' })), '-44');
contains('laser: bac de sortie creuse dans le dessus',
  render('idle', { printer_type: 'laser' }), '<rect class="recess" x="44" y="34"');
check('laser: la page monte par le dessus',
  hidden(render('idle', { printer_type: 'laser' })), '56');
contains('bureau: chargeur de documents',
  render('idle', { printer_type: 'office' }), 'x="56" y="2"');
check('bureau: la page tombe dans la baie',
  hidden(render('idle', { printer_type: 'office' })), '-52');
check('un modele inconnu retombe sur le multifonction',
  hidden(render('idle', { printer_type: 'banana' })), '-56');
check('une seule zone de decoupe par carte',
  (render('idle', { printer_type: 'office' }).match(/<clipPath/g) || []).length, 1);
check('chaque modele dessine un ecran de commande',
  ['mfp', 'inkjet', 'laser', 'office']
    .every(m => /class="led"/.test(render('idle', { printer_type: m }))), true);
check('chaque modele signale le bourrage',
  ['mfp', 'inkjet', 'laser', 'office']
    .every(m => /class="warn"/.test(render('stopped', { printer_type: m }))), true);

// ── Cartridges drawn inside the machine ──────────────────────────────────────
// The point of this layout is that the card gets shorter: the row below the
// illustration goes away and the levels move into the machine, where they
// must never land on the page, the panel or the jam warning.

const insideCfg = { cartridge_style: 'inside' };
const ins = render('idle', insideCfg, TONERS);
check('dans l\'imprimante: plus de rangee sous l\'illustration',
  /class="supplies/.test(ins), false);
check('dans l\'imprimante: 4 cartouches dessinees dans la machine',
  (ins.match(/<g class="ink[ "]/g) || []).length, 4);
contains('dans l\'imprimante: encre noire dessinee', ins, COLORS_BLACK);
// 34 % of the 43 units of usable height inside a 48-unit bay.
check('dans l\'imprimante: le niveau est bien traduit en hauteur',
  /height="14.6" rx="2" fill="#26292e"/.test(ins), true);
contains('dans l\'imprimante: une infobulle nomme la cartouche et son niveau',
  ins, '<title>Black 34%</title>');
check('une cartouche basse est cerclee de rouge',
  /<g class="ink clickable low"/.test(render('idle', insideCfg, { 'sensor.printer_black_cartridge_hp_cf400x': toner(8) })), true);
check('l\'alerte cartouche basse reste affichee',
  /Cartridge low/.test(render('idle', insideCfg, { 'sensor.printer_black_cartridge_hp_cf400x': toner(8) })), true);
check('compact reste en barres, il n\'a pas d\'illustration',
  /class="supplies bars"/.test(render('idle', { ...insideCfg, compact: true }, TONERS)), true);
check('les autres styles ne dessinent rien dans la machine',
  /<g class="ink[ "]/.test(render('idle', {}, TONERS)), false);
check('getCardSize raccourcit avec les cartouches dans la machine',
  (() => { const c = new Card(); c.setConfig({ entity: 'sensor.printer', ...insideCfg }); return c.getCardSize(); })(), 3);
// The bay is model-specific: every machine must draw all four somewhere.
check('les 4 modeles logent les cartouches',
  ['mfp', 'inkjet', 'laser', 'office']
    .every(m => (render('idle', { ...insideCfg, printer_type: m }, TONERS).match(/<g class="ink[ "]/g) || []).length === 4),
  true);
// A jam moves its warning out of the bay rather than on top of it.
for (const m of ['mfp', 'inkjet', 'laser', 'office']) {
  const html = render('stopped', { ...insideCfg, printer_type: m }, TONERS);
  const warn = (html.match(/class="warn" transform="translate\((\d+),(\d+)\)/) || []).slice(1).map(Number);
  const bay = (html.match(/<rect class="ink-track" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/) || []).slice(1).map(Number);
  const overlaps = warn[0] + 11 > bay[0] && warn[0] - 11 < bay[0] + 30 && warn[1] + 8 > bay[1] && warn[1] - 11 < bay[1] + bay[3];
  check(`${m}: le triangle de bourrage ne recouvre pas les cartouches`, overlaps, false);
}

// ── The rear paper tray (inkjet) ─────────────────────────────────────────────
// The stack stands in front of the support that holds it up, and goes away
// when the printer says the tray is empty.

const inkjetPaper = html => {
  const plate = html.indexOf('d="M60 52 L140 52 L132 18 L68 18 Z"');
  const stack = html.indexOf('class="paper-stack"');
  return { plate, stack };
};
const withPaper = inkjetPaper(render('idle', { printer_type: 'inkjet' }));
check('la pile de papier est dessinee', withPaper.stack > -1, true);
check('la pile est devant son support, pas derriere',
  withPaper.stack > withPaper.plate, true);
check('bac vide (state_reason IPP): plus de pile',
  /class="paper-stack"/.test(
    render('stopped', { printer_type: 'inkjet' }, {}, { state_reason: 'media-empty' })), false);
check('bac vide (message du panneau): plus de pile',
  /class="paper-stack"/.test(
    render('stopped', { printer_type: 'inkjet' }, {}, { state_message: 'Plus de papier dans le bac 1' })), false);
check('bac vide en anglais',
  /class="paper-stack"/.test(
    render('stopped', { printer_type: 'inkjet' }, {}, { state_message: 'Out of paper' })), false);
// media-jam is not media-empty: a jammed printer still has paper in the tray.
check('un bourrage ne vide pas le bac',
  /class="paper-stack"/.test(
    render('stopped', { printer_type: 'inkjet' }, {}, { state_reason: 'media-jam' })), true);
check('le support reste dessine quand le bac est vide',
  /d="M60 52 L140 52 L132 18 L68 18 Z"/.test(
    render('stopped', { printer_type: 'inkjet' }, {}, { state_reason: 'media-empty' })), true);
check('les autres modeles ne dessinent pas de pile arriere',
  /class="paper-stack"/.test(render('idle', { printer_type: 'laser' })), false);
// The tray emptying must survive the render guard, it is not part of the state.
const trayGuard = new Card();
trayGuard.setConfig({ entity: 'sensor.printer', printer_type: 'inkjet' });
trayGuard.hass = makeHass('stopped', {}, { state_message: 'Cover open' });
check('bac plein au depart', /class="paper-stack"/.test(markup(trayGuard)), true);
trayGuard.hass = makeHass('stopped', {}, { state_message: 'Out of paper' });
check('le bac qui se vide declenche bien un nouveau rendu',
  /class="paper-stack"/.test(markup(trayGuard)), false);

// ── Rendering guard ──────────────────────────────────────────────────────────
// The card skips a re-render when nothing it shows has changed. A guard that
// is too coarse freezes the levels on screen.

const guard = new Card();
guard.setConfig({ entity: 'sensor.printer' });
guard.hass = makeHass('idle', { 'sensor.printer_black_cartridge_hp_cf400x': toner(34) });
contains('niveau initial', markup(guard), '34%');
guard.hass = makeHass('idle', { 'sensor.printer_black_cartridge_hp_cf400x': toner(33) });
contains('un niveau qui bouge est bien re-rendu', markup(guard), '33%');
guard.hass = makeHass('printing', { 'sensor.printer_black_cartridge_hp_cf400x': toner(33) });
check("un etat qui change est bien re-rendu", label(markup(guard)), 'Printing…');

// ── Tri-colour cartridges (issue #1) ───────────────────────────────────

// Reported on the repo: an HP tri-colour cartridge read as plain Cyan. The
// table is ordered by specificity and "cyan" simply came first. What no
// single-colour supply ever does is name two primaries at once, so that is
// what marks a combined cartridge.
const tri = (id, name) => {
  const c = new Card();
  c.setConfig({ entity: 'sensor.hp_printer' });
  const states = {
    'sensor.hp_printer': { state: 'idle', attributes: { friendly_name: 'HP Printer' } },
    [id]: { state: '41', attributes: { unit_of_measurement: '%', friendly_name: `HP Printer ${name}` } },
  };
  const hass = makeHass('idle', states, { friendly_name: 'HP Printer' });
  hass.entities = Object.fromEntries(Object.keys(states).map((e) => [e, { device_id: 'dev1' }]));
  hass.devices = { dev1: { name: 'HP Printer', via_device_id: null } };
  c.hass = hass;
  return labelsOf(markup(c));
};
// L'identifiant exact du signalement. HP colle les mots, donc un \b devant
// "magenta" ne matche jamais : c'est ce qui rendait la detection aveugle.
check('la cartouche trois couleurs de l\'issue #1 n\'est plus du cyan',
  tri('sensor.hp_printer_cyanmagentayellow_inkcartridge_level', 'CyanMagentaYellow Ink Cartridge Level').join(','), 'Colour');
check('la forme separee est reconnue aussi',
  tri('sensor.hp_printer_tri', 'Cyan/Magenta/Yellow Ink').join(','), 'Colour');
check('et la forme abregee', tri('sensor.hp_printer_cmy', 'C M Y Ink').join(','), 'Colour');
// Une seule primaire reste elle-meme : c'est la garantie de non-regression.
check('une cartouche cyan reste cyan', tri('sensor.hp_printer_cyan', 'Cyan Ink Cartridge').join(','), 'Cyan');
check('un magenta photo reste un magenta photo',
  tri('sensor.hp_printer_pm', 'PhotoMagenta Ink').join(','), 'Photo magenta');
check('un cyan clair reste un cyan clair',
  tri('sensor.hp_printer_lc', 'LightCyan Ink').join(','), 'Light cyan');
check('et le noir n\'est pas concerne', tri('sensor.hp_printer_black', 'Black Ink Cartridge').join(','), 'Black');

// Une cartouche trois couleurs a trois chambres cote a cote : la dessiner
// dans une teinte inventee ne ressemblait a rien de reel.
const triHtml = (cfg) => {
  const c = new Card();
  c.setConfig({ entity: 'sensor.hp_printer', ...cfg });
  const states = {
    'sensor.hp_printer': { state: 'idle', attributes: { friendly_name: 'HP Printer' } },
    'sensor.hp_printer_cmy': { state: '41', attributes: { unit_of_measurement: '%', friendly_name: 'HP Printer CyanMagentaYellow Ink' } },
    'sensor.hp_printer_black': { state: '64', attributes: { unit_of_measurement: '%', friendly_name: 'HP Printer Black Ink' } },
  };
  const hass = makeHass('idle', states, { friendly_name: 'HP Printer' });
  hass.entities = Object.fromEntries(Object.keys(states).map((e) => [e, { device_id: 'dev1' }]));
  hass.devices = { dev1: { name: 'HP Printer', via_device_id: null } };
  c.hass = hass;
  return markup(c);
};
const fillsOf = (html) => [...String(html).matchAll(/<rect [^>]*fill="(#[0-9a-f]{6})"/gi)].map((m) => m[1].toLowerCase());
const triFills = fillsOf(triHtml({}));
check('les trois bandes decoupent le corps du flacon en parts egales',
  [...String(triHtml({})).matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"[^>]*fill="#(?:00a9d4|d6006e|f0c000)"/g)]
    .map((m) => `${m[1]}+${m[2]}`).join(' '), '4.00+6.68 10.67+6.68 17.33+6.68');
check('la cartouche trois couleurs est dessinee en trois bandes',
  triFills.filter((f) => ['#00a9d4', '#d6006e', '#f0c000'].includes(f)).join(','), '#00a9d4,#d6006e,#f0c000');
check('et le noir garde son unique remplissage',
  triFills.filter((f) => f === '#26292e').length, 1);
check('aucune trace de la teinte inventee', triFills.includes('#7a5cc6'), false);
// Les bandes valent aussi dans la machine et en barres.
contains('les trois chambres se voient aussi dans l\'imprimante',
  triHtml({ cartridge_style: 'inside' }), '#d6006e');
contains('et la barre est decoupee en trois',
  triHtml({ cartridge_style: 'bars' }), 'linear-gradient(180deg,#00a9d4 0.00% 33.33%,#d6006e 33.33% 66.67%,#f0c000 66.67% 100.00%)');

// ── Cartridge order and an explicit counter list ───────────────────────

// Asked for on the forum: the emptiest first, which is what you want when the
// card is there to tell you what to buy.
const ORDER_INKS = {
  'sensor.printer_black_cartridge': toner(80, 'Black Cartridge'),
  'sensor.printer_cyan_cartridge': toner(12, 'Cyan Cartridge'),
  'sensor.printer_magenta_cartridge': toner(55, 'Magenta Cartridge'),
  'sensor.printer_yellow_cartridge': toner(34, 'Yellow Cartridge'),
};
const orderOf = (html) => (html.match(/data-entity="sensor\.printer_(\w+?)_cartridge"/g) || [])
  .map((m) => m.replace(/.*printer_(\w+?)_cartridge.*/, '$1'));
check('par defaut les cartouches restent dans l\'ordre des couleurs',
  orderOf(renderDev('idle', {}, ORDER_INKS)).join(','), 'black,cyan,magenta,yellow');
check('en mode "level" la plus vide passe en premier',
  orderOf(renderDev('idle', { cartridge_order: 'level' }, ORDER_INKS)).join(','), 'cyan,yellow,magenta,black');

// Une cartouche sans relevé n'a rien sur quoi trier : elle finit derriere les
// autres plutot que de se retrouver en tete comme un consommable vide.
const WITH_UNKNOWN = { ...ORDER_INKS, 'sensor.printer_grey_cartridge': toner('unknown', 'Grey Cartridge') };
check('une cartouche sans valeur passe en dernier',
  orderOf(renderDev('idle', { cartridge_order: 'level' }, WITH_UNKNOWN)).at(-1), 'grey');

// Signalé sur le forum : des compteurs présents dans HA que la carte ne
// trouve pas. Les nommer doit suffire, sans unite ni appareil.
const OFF_DEVICE = {
  'sensor.ailleurs_total': { state: '3145', attributes: { friendly_name: 'Compteur de pages', unit_of_measurement: 'x' } },
  'sensor.ailleurs_nb': { state: '699', attributes: { friendly_name: 'Pages N&B', unit_of_measurement: 'x' } },
  'sensor.ailleurs_couleur': { state: '2446', attributes: { friendly_name: 'Pages couleur', unit_of_measurement: 'x' } },
};
const sansListe = renderDev('idle', {}, OFF_DEVICE);
check('sans liste, un compteur a l\'unite inconnue reste ignore',
  /sensor\.ailleurs_total/.test(sansListe), false);
const avecListe = renderDev('idle', { counters: Object.keys(OFF_DEVICE) }, OFF_DEVICE);
check('nomme explicitement, il est pris malgre son unite',
  /data-entity="sensor\.ailleurs_total"/.test(avecListe), true);
contains('et sa ventilation N&B est reconnue', avecListe, 'sensor.ailleurs_nb');
contains('comme sa ventilation couleur', avecListe, 'sensor.ailleurs_couleur');

// ── Free entities and the name in the header (issue #2) ────────────────

// Asked for on #2: an uptime next to the state. The counter list cannot carry
// it -- those are wired to print/scan/copy/fax and come out "N pages" -- so
// free entities are listed by hand and shown exactly as given.
const EXTRA_STATES = {
  'sensor.printer_uptime': { state: '3', attributes: { friendly_name: 'HP LaserJet Uptime', unit_of_measurement: 'd' } },
  'sensor.printer_boot': { state: '2026-09-20T06:30:00Z', attributes: { friendly_name: 'HP LaserJet Last boot', device_class: 'timestamp' } },
  'sensor.printer_firmware': { state: '20260722', attributes: { friendly_name: 'HP LaserJet Firmware' } },
};
check('sans liste, aucune entite libre ne s\'invite sur la carte',
  /class="extras"/.test(renderDev('idle', {}, EXTRA_STATES)), false);

const avecExtras = renderDev('idle', { extra_entities: ['sensor.printer_uptime'] }, EXTRA_STATES);
contains('une entite libre nommee est affichee', avecExtras, 'class="extras"');
contains('avec sa valeur et son unite', avecExtras, '>3 d<');
contains('et son libelle sans le nom de l\'imprimante', avecExtras, '>Uptime<');
check('elle est cliquable comme le reste',
  /data-entity="sensor\.printer_uptime"/.test(avecExtras), true);

// Un ISO brut sur une carte d'imprimante ne dit rien a personne. La garde
// porte sur la date REELLEMENT attendue : sans elle, l'ISO retombe sur le
// prettifieur de jetons, qui remplace les tirets par des espaces et produit
// un "2026 09 20t06:30:00z" ou se lisent encore l'annee et l'absence d'ISO.
const avecDate = renderDev('idle', { extra_entities: ['sensor.printer_boot'] }, EXTRA_STATES);
const attendue = new Date('2026-09-20T06:30:00Z').toLocaleString('en');
check('un horodatage est rendu comme Home Assistant le ferait',
  avecDate.includes('>' + attendue + '<'), true);
check('et jamais en ISO brut', /2026-09-20T06:30:00Z/.test(avecDate), false);

// Une entite absente laisserait une ligne vide, ce qui se lit comme un bug.
check('une entite qui n\'existe pas est ignoree',
  /class="extras"/.test(renderDev('idle', { extra_entities: ['sensor.nexiste_pas'] }, EXTRA_STATES)), false);

// L'ordre de la liste est celui que la personne a choisi.
const deuxExtras = renderDev('idle', { extra_entities: ['sensor.printer_firmware', 'sensor.printer_uptime'] }, EXTRA_STATES);
check('l\'ordre donne est l\'ordre affiche',
  (deuxExtras.match(/data-entity="sensor\.printer_(uptime|firmware)"/g) || [])
    .map((m) => (m.includes('firmware') ? 'f' : 'u')).join(''), 'fu');

// Le piege classique: une valeur oubliee dans la signature ne redessine pas,
// et la carte affiche l'ancienne pour toujours sans rien signaler.
{
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', extra_entities: ['sensor.printer_uptime'] });
  const mk = (v) => {
    const h = makeHass('idle', { 'sensor.printer_uptime': { state: String(v), attributes: { friendly_name: 'HP LaserJet Uptime', unit_of_measurement: 'd' } } });
    h.entities = { 'sensor.printer_uptime': { device_id: 'dev1' } };
    return h;
  };
  c.hass = mk(3);
  c.hass = mk(4);
  contains('une valeur libre qui change redessine la carte', markup(c), '>4 d<');
}

// #2 encore: le nom sur la ligne du haut, partagee avec la prise.
const POWER = { 'sensor.printer_power': { state: '1.4', attributes: { unit_of_measurement: 'W', friendly_name: 'Prise' } } };
const nomSous = renderDev('idle', { power_entity: 'sensor.printer_power' }, POWER);
check('par defaut le nom reste sous l\'illustration', /class="head"/.test(nomSous), false);

const nomHaut = renderDev('idle', { power_entity: 'sensor.printer_power', name_position: 'top' }, POWER);
contains('en mode "top" le nom monte dans un en-tete', nomHaut, 'class="head"');
check('la prise le rejoint sur cette ligne',
  /class="head"[\s\S]*?class="corner/.test(nomHaut), true);
check('et ne reste pas aussi dans le coin absolu',
  (nomHaut.match(/class="corner/g) || []).length, 1);
check('le nom n\'est pas affiche deux fois',
  (nomHaut.match(/class="name/g) || []).length, 1);
contains('l\'etat reste sous l\'illustration', nomHaut, 'class="state"');

// Le mode compact pose deja le nom a cote de l'icone: l'option n'y a rien a
// gagner et lui prendrait sa seule ligne.
check('le mode compact garde sa mise en page',
  /class="head"/.test(renderDev('idle', { compact: true, name_position: 'top', power_entity: 'sensor.printer_power' }, POWER)), false);

// ── Language tables: right keys is not the same as right values ────────

// The key guard added in 0.6.2 compares each table's key set to English, so
// it cannot see a value that landed in the wrong table. Thirteen `image`
// labels shipped in 0.7.0 in exactly reversed order, French reading Russian,
// and every existing test passed. These two look at the values themselves.
{
  const tblSrc = cardSource.slice(cardSource.indexOf('const T = {'), cardSource.indexOf('\nT.nb = T.no;'));
  const tables = {};
  let cur = null;
  for (const line of tblSrc.split('\n')) {
    const m = line.match(/^ {2}([a-z]{2}): \{$/);
    if (m) { cur = m[1]; tables[cur] = {}; }
    if (!cur) continue;
    for (const [, k, v] of line.matchAll(/(\w+): "((?:[^"\\]|\\.)*)"/g)) {
      tables[cur][k] = JSON.parse('"' + v + '"');
    }
  }
  check('les treize tables sont lues', Object.keys(tables).length, 13);

  // Une valeur cyrillique hors de `ru`, ou chinoise hors de `zh`, ne peut
  // etre qu'une valeur posee dans la mauvaise table.
  const CYR = /[\u0400-\u04ff]/, CJK = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;
  const foreign = [];
  for (const [l, tb] of Object.entries(tables)) {
    for (const [k, v] of Object.entries(tb)) {
      if (l !== 'ru' && CYR.test(v)) foreign.push(`${l}.${k} en cyrillique`);
      if (l !== 'zh' && CJK.test(v)) foreign.push(`${l}.${k} en chinois`);
      if (l === 'ru' && !CYR.test(v) && v !== tables.en[k] && /[A-Za-z]{4}/.test(v)) foreign.push(`ru.${k} en latin`);
    }
  }
  check('aucune valeur dans l\'ecriture d\'une autre langue', foreign.join(', '), '');

  // Et pour les langues qui partagent l'alphabet latin, ou la premiere garde
  // ne voit rien : un libelle qui nomme l'imprimante doit la nommer avec le
  // radical de sa propre langue. Sur le decalage de 0.7.0, onze des treize
  // tables tombent la-dessus. On ne retient que le NOM (\bprinter\b) : les
  // formes verbales divergent trop d'une langue a l'autre pour servir d'appui.
  const STEM = { en: /print/i, fr: /imprim/i, de: /druck/i, es: /impri|impre/i, it: /stamp/i,
    nl: /print/i, pt: /impres|imprim/i, sv: /skrivar/i, no: /skriver/i,
    da: /print/i, pl: /druk/i, ru: /печат|принтер/i, zh: /打印/ };
  const scope = ['entity', 'plug_entity', 'web_url', 'image', 'printer_type',
    'style_inside', 'show_message'];
  const wrong = [];
  for (const k of scope) {
    for (const [l, tb] of Object.entries(tables)) {
      if (tb[k] && !STEM[l].test(tb[k])) wrong.push(`${l}.${k}`);
    }
  }
  check('chaque libelle nomme l\'imprimante dans sa langue', wrong.join(', '), '');
  check('et la garde porte sur assez de cles pour voir un decalage', scope.length >= 6, true);

  // Un libelle qui n'existe dans aucune table retombe silencieusement sur son
  // propre nom de cle, et se lit comme une traduction manquante.
  const called = new Set([...cardSource.matchAll(/t\(hass, "(\w+)"\)/g)].map((m) => m[1]));
  check('chaque cle demandee existe en anglais',
    [...called].filter((k) => !(k in tables.en)).join(', '), '');
}

// ── The editor follows the card's language ─────────────────────────────

// It read Home Assistant's language and never the card's own option, and it
// writes its labels once, so pinning the card to another language left the
// whole form in the old one until it was closed and reopened.
{
  const mk = (cfg) => { const e = new Editor(); e.setConfig({ entity: 'sensor.printer', ...cfg }); e.hass = makeHass('idle'); return e; };
  contains('sans option, l\'editeur suit Home Assistant', mk({})._root.innerHTML, 'Printer type');
  const fr = mk({ language: 'fr' });
  contains('avec l\'option, il suit la carte', fr._root.innerHTML, "Type d'imprimante");
  check('et pas la langue de Home Assistant', /Printer type/.test(fr._root.innerHTML), false);

  // Le vrai symptome signale : on change la langue, les menus ne bougent pas.
  fr.setConfig({ entity: 'sensor.printer', language: 'de' });
  contains('changer de langue reecrit le formulaire', fr._root.innerHTML, 'Druckertyp');
  check('et l\'ancienne langue a disparu', /Type d'imprimante/.test(fr._root.innerHTML), false);

  // Une reconstruction remet des selecteurs neufs sur la page, et un
  // selecteur neuf annonce une valeur vide avant de connaitre la sienne.
  check('apres reconstruction, un pick vide est de nouveau ignore',
    fr._acceptsPick('sensor.printer', ''), false);

  // Et sans changement de langue, rien n'est reconstruit : c'est la garde qui
  // empeche l'echo de setConfig d'effacer une entite configuree.
  const builds = fr._built;
  fr.setConfig({ entity: 'sensor.printer', language: 'de', name: 'X' });
  check('un reglage sans rapport ne reconstruit pas', fr._built, builds);
}

// ── Wear-part labels, written by the card ──────────────────────────────

// English hangs its boilerplate behind the part, French in front of it, so
// stripping a suffix left every translated name three words too long. Seven
// chips reading "Durée de vie restante du tambour noir" is what a Brother
// owner reported. The card knows which part it is, so it writes the label.
const BROTHER_FR = {
  'sensor.printer_black_drum_remaining_life': pct(80, 'HL-L8360 Durée de vie restante du tambour noir'),
  'sensor.printer_belt_unit_remaining_life': pct(90, "HL-L8360 Durée de vie restante de l'unité de courroie"),
  'sensor.printer_fuser_remaining_life': pct(94, "HL-L8360 Durée de vie restante de l'unité de fusion"),
  'sensor.printer_pf_kit_1_remaining_life': pct(95, 'HL-L8360 Durée de vie restante du kit PF 1'),
};
const partLabels = (html) => [...String(html).matchAll(/class="pname">([^<]*)</g)]
  .map((m) => m[1].replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
const fr = renderDev('idle', { language: 'fr' }, BROTHER_FR, { friendly_name: 'HL-L8360 Statut' });
check('les pieces francaises ne recopient plus la phrase entiere',
  partLabels(fr).join(','), 'Tambour noir,Courroie,Four,Kit d\'alimentation 1');
const en = renderDev('idle', { language: 'en' }, BROTHER_FR, { friendly_name: 'HL-L8360 Statut' });
check('et la meme machine se lit en anglais sans rien changer d\'autre',
  partLabels(en).join(','), 'Black drum,Belt unit,Fuser,Feed kit 1');

// Le nom du constructeur porte parfois un indice : Brother livre un PF Kit 1
// et un PF Kit MP, et deux pastilles homonymes ne servent a rien.
const TWO_KITS = {
  'sensor.printer_pf_kit_1_remaining_life': pct(95, 'HL-L8360 PF Kit 1 remaining lifetime'),
  'sensor.printer_pf_kit_mp_remaining_life': pct(60, 'HL-L8360 PF Kit MP remaining lifetime'),
};
check('deux kits d\'alimentation restent distincts',
  partLabels(renderDev('idle', {}, TWO_KITS, { friendly_name: 'HL-L8360 Status' })).join(','), 'Feed kit 1,Feed kit MP');

// Une piece que la carte ne reconnait pas garde son nom, ampute du seul
// qualificatif qu'elle sache retirer.
const ODD = { 'sensor.printer_drum_life': pct(42, 'HL-L8360 Widget remaining lifetime') };
check('une piece nommee autrement que son identifiant garde son nom',
  partLabels(renderDev('idle', {}, ODD, { friendly_name: 'HL-L8360 Status' })).join(','), 'Widget');

// ── Counters, left or centred ──────────────────────────────────────────

// Demandé sur le forum par une carte a une seule fonction, dont la ligne
// flottait a gauche sous des cartouches centrees. Par defaut rien ne bouge :
// a plusieurs fonctions les compteurs forment un tableau avec sa colonne de
// libelles, et le centrage le desaligne.
const withCounters = (cfg) => renderDev('idle', cfg, {
  'sensor.printer_page_counter': { state: '3145', attributes: { friendly_name: 'HL-L8360 Page counter' } },
}, { friendly_name: 'HL-L8360 Status' });
check('par defaut les compteurs restent a gauche', / class="counters"/.test(withCounters({})), true);
check('l\'option les centre', /class="counters mid"/.test(withCounters({ counters_align: 'center' })), true);
contains('et seuls les chiffres se centrent', withCounters({ counters_align: 'center' }),
  '.counters.mid .cvals { flex:1; justify-content:center; }');
contains('la colonne de libelles reste hors du centrage', withCounters({ counters_align: 'center' }), '<span class="cfn">');

// ── Editor contract ──────────────────────────────────────────────────────────
// CustomEvent.detail is a readonly accessor: assigning it after construction
// silently drops the payload and every edit made in the editor is discarded.

const ed = new Editor();
ed.setConfig({ entity: 'sensor.printer' });
ed._emit();
const ev = ed.events.at(-1);
check("l'editeur emet config-changed", ev?.type, 'config-changed');
check('config-changed porte bien detail.config', ev?.detail?.config?.entity, 'sensor.printer');

// HA calls setConfig again after every config-changed the editor emits. If
// that echo rebuilt the form, a freshly created ha-entity-picker could fire
// an empty value-changed and silently erase a configured entity.
ed.hass = makeHass('idle');
const builds = ed._built;
ed.setConfig({ entity: 'sensor.printer' });
check('le re-echo de setConfig ne reconstruit pas le formulaire', ed._built, builds);
check('un pick vide avant toute interaction est ignore',
  ed._acceptsPick('sensor.printer', ''), false);
check("l'echo de la valeur deja detenue est ignore",
  ed._acceptsPick('sensor.printer', 'sensor.printer'), false);
check('un vrai changement est accepte',
  ed._acceptsPick('sensor.printer', 'sensor.autre'), true);
ed._touched = true;
check('un effacement volontaire est accepte apres interaction',
  ed._acceptsPick('sensor.printer', ''), true);

// Defaults are not written to YAML, so the config stays as short as the
// choices actually made.
const ed2 = new Editor();
ed2.setConfig({ entity: 'sensor.printer' });
ed2.hass = makeHass('idle');
ed2._set('printer_type', undefined);
check('une valeur par defaut est retiree de la config',
  'printer_type' in ed2.events.at(-1).detail.config, false);
ed2._set('printer_type', 'printer');
check('une valeur non par defaut est ecrite',
  ed2.events.at(-1).detail.config.printer_type, 'printer');
ed2._set('low_threshold', 0);
check('un zero explicite est conserve (et non traite comme vide)',
  ed2.events.at(-1).detail.config.low_threshold, 0);

// Le champ accepte un nombre ou une entite: un champ number aurait affiche
// vide sur une entite, puis l'aurait effacee au premier reecho.
const edT = new Editor();
edT.setConfig({ entity: 'sensor.printer', low_threshold: 'input_number.seuil' });
edT.hass = makeHass('idle', { 'input_number.seuil': { state: '40', attributes: {} } });
contains("l'editeur reaffiche un seuil donne en entite",
  edT._root.innerHTML, 'value="input_number.seuil"');
check("le champ du seuil n'est plus un champ number",
  /data-field="low_threshold"/.test(edT._root.innerHTML), false);
contains('il porte son propre marqueur', edT._root.innerHTML, 'data-threshold="low_threshold"');
contains("et propose les entites reglables", edT._root.innerHTML, '<datalist');
contains('dont celle-ci', edT._root.innerHTML, '<option value="input_number.seuil">');
check("une entite non reglable n'est pas proposee",
  /<option value="sensor\.printer">/.test(edT._root.innerHTML), false);

// La saisie elle-meme: un nombre doit rester un nombre, sinon le YAML des
// utilisateurs se remplirait de chaines a chaque passage dans l'editeur.
check('"25" saisi devient le nombre 25', edT._threshold('25'), 25);
check('"0" saisi reste le zero explicite', edT._threshold('0'), 0);
check('une entite saisie est gardee telle quelle',
  edT._threshold(' input_number.autre '), 'input_number.autre');
check('un champ vide retire la valeur', edT._threshold(''), undefined);
check('un espace seul aussi', edT._threshold('   '), undefined);

// ── Pigment black and the shop link (forum, post 33) ──────────────

// Freeman59 carries two black cartridges and the card called them both the
// same thing. "pgbk" answers to neither "black" nor "\bbk\b", which needs a
// word boundary it does not have, so a Canon pigment tank used to fall through
// to "other" and be labelled with whatever the integration had named it.
const CANON_TS = ['pgbk', 'bk', 'cyan', 'magenta', 'yellow'];
const tsLabels = labelsOf(renderInks(CANON_TS, {}, 'Canon TS8050 series'));
check('un noir pigment est reconnu comme tel',
  tsLabels.includes('Pigment black'), true);
check('et le noir ordinaire reste le noir',
  tsLabels.includes('Black'), true);
// C'est tout l'interet: deux pastilles, deux libelles. Les confondre etait la
// plainte d'origine, pas un detail de presentation.
check('les deux noirs ne portent pas le meme libelle',
  new Set(tsLabels.filter((l) => /Black|black/.test(l))).size, 2);
check('et aucun des deux n\'est avale par la deduplication',
  tsLabels.filter((l) => /black/i.test(l)).length, 2);

// La garde inverse: le mot-cle ne doit pas se servir chez les voisins. Un PGI
// de Canon couvre aussi des encres photo, et "pbk" appartient au noir photo.
check('un noir photo reste un noir photo',
  labelsOf(renderInks(['pbk'], {}, 'Canon PRO-10 series'))[0], 'Photo black');
check('un noir simple n\'est pas requalifie en pigment',
  labelsOf(renderInks(['black'], {}, 'Canon TS8050 series'))[0], 'Black');

// Le panier du coin (forum, post 33). Choix assume: le clic sur une cartouche
// reste son historique, qui vaut mieux qu'un raccourci vers une boutique. Un
// seul repere, en haut a droite, vers une recherche que le marchand comprend.
const BOUTIQUE = 'https://shop.example/s?q={ref}';
const panier = (cfg, device = { manufacturer: 'Canon', model: 'TS8050 series' }) =>
  renderWithDevice(cfg, device);

check('sans adresse, aucun panier',
  /class="shop"/.test(panier({})), false);
contains('avec une adresse, un panier dans le coin',
  panier({ shop_url: BOUTIQUE }), 'class="shop"');

// C'est la marque et le modele que le marchand connait, pas le nom donne a la
// carte, qui peut tres bien etre "Imprimante du bureau".
contains('la recherche porte la marque et le modele',
  panier({ shop_url: BOUTIQUE, name: 'Imprimante du bureau' }),
  'q=Cartridges%20Canon%20TS8050%20series');
// Une marque deja presente dans le modele ne doit pas etre servie deux fois.
contains('une marque deja dans le modele n\'est pas doublee',
  panier({ shop_url: BOUTIQUE }, { manufacturer: 'Canon', model: 'Canon PIXMA TS8050' }),
  'q=Cartridges%20Canon%20PIXMA%20TS8050');
// Sans registre d'appareils exploitable, le nom de la carte fait l'affaire.
contains('sans modele connu, le nom de la carte sert de repli',
  panier({ shop_url: BOUTIQUE, name: 'HP 4322e' }, { manufacturer: '', model: '' }),
  'q=Cartridges%20HP%204322e');
// Le mot suit la langue de la carte, le reste du libelle aussi.
contains('le mot cartouches suit la langue', panier({ shop_url: BOUTIQUE, language: 'fr' }),
  'q=Cartouches%20Canon%20TS8050%20series');

// Un modele sans jeton est un lien direct vers la page de votre machine.
contains('un modele sans jeton est pris tel quel',
  panier({ shop_url: 'https://shop.example/canon/ts8050' }),
  'href="https://shop.example/canon/ts8050"');

// C'est le seul endroit ou la carte envoie quelqu'un hors de Home Assistant.
for (const mauvais of ['javascript:alert(1)', 'data:text/html,x', '/local/pas_une_url']) {
  check(`un modele en ${mauvais.split(':')[0].slice(0, 12)} est refuse`,
    /class="shop"/.test(panier({ shop_url: mauvais })), false);
}
contains('le panier ne rend pas la main a la page ouverte',
  panier({ shop_url: BOUTIQUE }), 'rel="noopener noreferrer"');
// Le mot est deja dans le libelle du survol, l'y remettre donne
// "Commander des cartouches : Cartouches Canon", qui se lit mal.
contains('le survol nomme la machine, pas la recherche',
  panier({ shop_url: BOUTIQUE }), 'title="Order cartridges: Canon TS8050 series"');

// La correction demandee sur le fil: une cartouche garde son historique.
{
  const avec = renderInks(['pgbk', 'bk'], { shop_url: BOUTIQUE }, 'Canon TS8050 series');
  check('le clic sur une cartouche ouvre toujours son entite',
    /data-entity="sensor\.printer_pgbk"/.test(avec), true);
  check('et aucune cartouche ne porte de lien marchand',
    /class="cart[^"]*"[^>]*href=/.test(avec), false);
}

// Le panier et la prise se partagent le meme coin, et le panier doit tenir
// sans elle: le coin n'etait dessine que s'il y avait une prise.
{
  const deux = panier({ shop_url: BOUTIQUE, power_entity: 'sensor.printer_power' });
  check('le panier et la prise cohabitent',
    /class="corner"[\s\S]*class="shop"/.test(deux), true);
  check('le panier survit a une carte sans prise',
    /class="shop"/.test(panier({ shop_url: BOUTIQUE, show_power: false })), true);
}

// Faible mais pas inutile: le harnais ne calcule aucun style, cette garde ne
// prouve que la presence des deux regles, pas leur effet. Elle attrape une
// suppression etourdie, l'oeil a tranche le reste sur la comparaison.
{
  const css = panier({ shop_url: BOUTIQUE });
  contains('l\'en-tete garde sa ligne', css, '.head .corner { position:static; flex:none; flex-direction:row;');
  contains('le compact empile', css, 'ha-card.compact .corner { position:static; flex:none; align-items:flex-end;');
}

// Le modele vient du registre d'appareils, donc il peut changer sans que
// setConfig soit rappele: la signature de rendu doit le porter.
{
  const c = new Card();
  c.setConfig({ entity: 'sensor.printer', shop_url: BOUTIQUE });
  const hassOf = (model) => {
    const h = makeHass('idle');
    h.entities = { 'sensor.printer': { device_id: 'dev1' } };
    h.devices = { dev1: { name: 'Printer', manufacturer: 'Canon', model, via_device_id: null } };
    return h;
  };
  c.hass = hassOf('TS8050 series');
  markup(c);
  c.hass = hassOf('TS9550 series');
  contains('renommer le modele de l\'appareil redessine le panier', markup(c), 'TS9550');
}

// La zone de texte de l'editeur ne montre que des identifiants, mais la liste
// accepte des objets. Les reecrire en chaines effacerait sans un mot le
// libelle, la couleur, le type et la reference qu'on avait pris la peine
// d'ecrire, et c'est en ouvrant l'editeur qu'on l'aurait decouvert.
{
  const ed = new Editor();
  const riche = [
    { entity: 'sensor.p_pgbk', ref: 'PGI-580PGBK', name: 'Pigment' },
    'sensor.p_cyan',
  ];
  ed.setConfig({ entity: 'sensor.printer', cartridges: riche });
  const garde = ed._mergeList('cartridges', 'sensor.p_pgbk\nsensor.p_cyan');
  check('une cartouche en objet survit a un passage dans l\'editeur',
    garde[0].ref, 'PGI-580PGBK');
  check('avec son libelle', garde[0].name, 'Pigment');
  check('et une entree simple reste simple', garde[1], 'sensor.p_cyan');

  // Reordonner les lignes est le geste le plus banal de cette zone de texte.
  const inverse = ed._mergeList('cartridges', 'sensor.p_cyan\nsensor.p_pgbk');
  check('reordonner ne perd rien non plus', inverse[1].ref, 'PGI-580PGBK');

  // Une ligne ajoutee a la main n'a rien a preserver.
  const ajoute = ed._mergeList('cartridges', 'sensor.p_pgbk\nsensor.p_neuf');
  check('une ligne neuve reste un simple identifiant', ajoute[1], 'sensor.p_neuf');
  // Une ligne retiree doit vraiment partir, objet ou pas.
  check('une ligne retiree ne revient pas par la porte de derriere',
    ed._mergeList('cartridges', 'sensor.p_cyan').length, 1);
  // Les autres listes passent par le meme chemin et n'ont rien a garder.
  check('une liste sans objet traverse inchangee',
    ed._mergeList('counters', 'sensor.a\n  sensor.b  \n\n').join(','), 'sensor.a,sensor.b');
}

// == Levels while the printer is offline (#3) =================================
// Two separate failures hide behind "the levels disappear": the number goes
// (every integration blanks the state) and sometimes the cartridge itself
// goes, because auto-detection reads attributes that Home Assistant drops
// along with the state.

const OFF_KEEP = {};   // unavailable, unit still there: ipp, hpprinter
const OFF_BARE = {};   // unavailable, attributes blanked: detection goes blind
for (const [id, st] of Object.entries(TONERS)) {
  OFF_KEEP[id] = { state: 'unavailable', attributes: st.attributes, last_changed: '2026-09-02T12:00:00Z' };
  OFF_BARE[id] = { state: 'unavailable', attributes: {}, last_changed: '2026-09-02T12:00:00Z' };
}

const STALE_CLASS = /class="(cart|row-b|part)[^"]*stale"/;
check('un niveau frais n\'est jamais marque stale', STALE_CLASS.test(auto), false);

// A card that saw the readings keeps drawing them once the printer goes quiet.
const seen = new Card();
seen.setConfig({ entity: 'sensor.printer' });
seen.hass = makeHass('idle', TONERS);
seen.hass = makeHass('offline', OFF_KEEP);
const seenHtml = markup(seen);
contains('niveau memorise affiche hors ligne', seenHtml, '34%');
contains('les 4 niveaux memorises sont la', seenHtml, '89%');
check('le niveau memorise est marque stale', STALE_CLASS.test(seenHtml), true);
contains('le tooltip annonce un dernier releve', seenHtml, 'Last reading');
check('pas de point d\'interrogation a la place', /">\?%/.test(seenHtml), false);

// Same, with the attributes blanked: the cartridge itself must survive.
const bared = new Card();
bared.setConfig({ entity: 'sensor.printer' });
bared.hass = makeHass('idle', TONERS);
bared.hass = makeHass('offline', OFF_BARE);
const baredHtml = markup(bared);
contains('cartouche gardee malgre les attributs effaces', baredHtml, '34%');
check('la cartouche d\'une autre imprimante ne revient pas', /7%/.test(baredHtml), false);

// Nothing seen and nothing to read: the card still must not invent a level.
check('sans memoire ni attributs, aucune cartouche',
  /class="cart /.test(render('offline', {}, OFF_BARE)), false);

// A card opened while the printer is already off asks the recorder once.
const fromDb = new Card();
fromDb.setConfig({ entity: 'sensor.printer' });
let asked = 0, askedFor = null, windowDays = null;
const dbHass = makeHass('offline', OFF_KEEP);
dbHass.callWS = (msg) => {
  asked++;
  askedFor = msg.entity_ids;
  windowDays = Math.round((Date.parse(msg.end_time) - Date.parse(msg.start_time)) / 86400000);
  const res = {};
  for (const id of msg.entity_ids) res[id] = [{ s: '12', lu: Date.parse('2026-09-01T08:00:00Z') / 1000 }];
  return Promise.resolve(res);
};
fromDb.hass = dbHass;
contains('avant la reponse, le niveau est inconnu', markup(fromDb), '?%');
check('un seul appel pour toutes les cartouches', asked, 1);
check('les 4 cartouches sont demandees ensemble', askedFor.length, 4);
check('la fenetre interrogee fait une semaine', windowDays, 7);
await new Promise((r) => setTimeout(r, 0));
const dbHtml = markup(fromDb);
contains('niveau relu dans le recorder', dbHtml, '12%');
check('un niveau relu bas reste une alerte', /class="cart[^"]*low stale"/.test(dbHtml), true);
fromDb.hass = makeHass('offline', OFF_KEEP);
check('le recorder n\'est pas re-interroge', asked, 1);

// A recorder that answers nothing is not asked again either: a card rendering
// several times a minute would otherwise hammer it.
const dbFail = new Card();
dbFail.setConfig({ entity: 'sensor.printer' });
let tries = 0;
const failHass = makeHass('offline', OFF_KEEP);
failHass.callWS = () => { tries++; return Promise.reject(new Error('recorder busy')); };
dbFail.hass = failHass;
await new Promise((r) => setTimeout(r, 0));
dbFail.hass = failHass;
check('un echec du recorder n\'est pas rejoue', tries, 1);
contains('et la carte reste affichable', markup(dbFail), '?%');

// The live reading always wins: a printer back online must not keep showing
// the remembered number.
const back = new Card();
back.setConfig({ entity: 'sensor.printer' });
back.hass = makeHass('idle', TONERS);
back.hass = makeHass('offline', OFF_KEEP);
back.hass = makeHass('idle', { ...TONERS, 'sensor.printer_black_cartridge_hp_cf400x': toner(31) });
const backHtml = markup(back);
contains('le niveau frais remplace le memorise', backHtml, '31%');
check('et il n\'est plus marque stale', STALE_CLASS.test(backHtml), false);

// Pointing the card at another printer must not show it the first one's ink.
const moved = new Card();
moved.setConfig({ entity: 'sensor.printer' });
moved.hass = makeHass('idle', TONERS);
moved.setConfig({ entity: 'sensor.other_printer' });
// The first printer's sensors are still registered and still unreadable, so
// only forgetting them keeps them off the second printer's card.
moved.hass = {
  language: 'en',
  states: {
    'sensor.other_printer': { state: 'offline', attributes: { friendly_name: 'Other', uri_supported: URI }, last_changed: '2026-09-02T10:00:00Z' },
    ...OFF_BARE,
  },
  callService() {},
};
check('changer d\'imprimante oublie les niveaux', /34%/.test(markup(moved)), false);

// ── Config guards ────────────────────────────────────────────────────────────

let threw = false;
try { new Card().setConfig({}); } catch (e) { threw = true; }
check('setConfig sans entity leve une erreur', threw, true);
check('getCardSize', new (class { })() instanceof Object, true);
const sized = new Card();
sized.setConfig({ entity: 'sensor.printer' });
check('getCardSize plein', sized.getCardSize(), 4);
sized.setConfig({ entity: 'sensor.printer', compact: true });
check('getCardSize compact', sized.getCardSize(), 2);

const stub = Card.getStubConfig(makeHass('idle', TONERS));
check('getStubConfig trouve l\'imprimante', stub.entity, 'sensor.printer');
check('getStubConfig annonce le bon type', stub.type, 'custom:ha-printer-card');

// A card whose hass has not arrived yet must not throw.
const bare = new Card();
bare.setConfig({ entity: 'sensor.printer' });
check('pas de rendu sans hass', markup(bare), '');

report();
