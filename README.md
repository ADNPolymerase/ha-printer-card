# HA Printer Card

<a href="https://github.com/ADNPolymerase/ha-printer-card/blob/main/README.fr.md"><img src="https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/lang-fr.svg" alt="Lire en français" height="60"></a>

[![hacs_badge](https://img.shields.io/badge/HACS-Default-blue.svg)](https://github.com/hacs/default)
[![GitHub Release](https://img.shields.io/github/v/release/ADNPolymerase/ha-printer-card?sort=semver)](https://github.com/ADNPolymerase/ha-printer-card/releases)
[![HACS Action](https://github.com/ADNPolymerase/ha-printer-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/ADNPolymerase/ha-printer-card/actions/workflows/hacs.yml)
[![Tests](https://github.com/ADNPolymerase/ha-printer-card/actions/workflows/test.yml/badge.svg)](https://github.com/ADNPolymerase/ha-printer-card/actions/workflows/test.yml)
[![HA Version](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-blue.svg)](https://www.home-assistant.io)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow.svg?logo=buy-me-a-coffee)](https://buymeacoffee.com/adnpolymerase)

<a href="https://buymeacoffee.com/adnpolymerase" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-orange.png" alt="Buy Me A Coffee" height="60"></a>
<a href="https://adnpolymerase.github.io/HA/" target="_blank"><img src="https://raw.githubusercontent.com/ADNPolymerase/HA/main/assets/site-button.svg" alt="Link to my github.io for my other projects" height="60"></a>

A Lovelace card for printers: a sheet that really slides out while the machine prints, ink or toner levels drawn as cartridges, the drum and the fuser alongside them, page counters, a low-supply alert and the printer's own status message.

No integration is privileged. The state goes through a keyword table rather than one vendor's vocabulary, and the supplies are found by looking at the printer's device rather than at a naming convention, so a Brother drum, a Samsung toner, an Epson maintenance box and a Dell `sensor.black` all land on the card.

> Feedback and issues welcome.

[![HA Printer Card screenshot](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/screenshot.png)](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/screenshot.png)

## Features

- **Four classic machines**, each with the page coming out where it really does: an all-in-one drops it into the recess under the scanner, an inkjet feeds from the back and ejects at the front, a laser stacks it on top, an office multifunction lands it in the bay above its drawers.
- **A sheet that moves.** While printing, a page slides out on a loop and fades as if taken, the panel LED blinks, and a paper jam leaves the sheet stuck half-way with a warning triangle. `prefers-reduced-motion` is honoured.
- **An empty tray looks empty**: when the printer reports `media-empty` / `media-needed`, says so in its own words, or a `paper_entity` you point at says so, the inkjet's rear tray is drawn without paper. A jam is not an empty tray, and keeps its stack.
- **Photo printers included.** Eight inks on a Canon PRO-100, ten on a wide format Epson: photo cyan, photo magenta, light grey, matte black, light black and light light black are told apart from their plain counterparts, by full name or by the short code printed on the cartridge (`pk`, `mk`, `lgy`, `vlm`). At the other end, a **tri-colour cartridge** is recognised by the fact that it names several primaries at once, however the printer spells it (`CyanMagentaYellow`, `Cyan/Magenta/Yellow`, `CMY`), and is drawn with its three chambers side by side rather than in one invented colour.
- **Supplies found on their own.** Every percentage on the printer's device is a candidate, minus the Wi-Fi and diagnostic sensors integrations hang off the same device. They are then sorted into **inks** (drawn in their own colour, black to yellow) and **wear parts** (drum, belt, fuser, laser unit, feed kits, maintenance box) shown as a compact chip row, each **named by the card rather than by the integration**: a French Brother reports its fuser as "Durée de vie restante de l'unité de fusion", which reads *Four* on the card, in whatever language the card is set to.
- **Mono printers** are first-class: a single cartridge with no colour in its name is black, not grey, and the page counters drop the B/W line that just repeats the total.
- **A low threshold that fires in time.** Printers advertise a `marker_low_level` of 3 %, which is the point where pages come out streaked. The card's own floor is 20 %, and `low_threshold` overrides both, as a number or as the `input_number` holding it. A low supply is named on its own alert line, name and level in its own ink colour, where nothing else says it.
- **Counters, one row per function**: printed, scanned, copied, faxed, each named and each with its total, black-and-white and colour split when the printer reports one. Jams and remaining-page estimates are counters too and stay out. `counters_align` centres the block on a machine that only prints.
- **What the integration already knows is not guessed again**: a supply's declared colour, description and type are read from its attributes, an unrecognized supply is drawn in the shade the printer reports, and a printer that publishes its errors and its front panel as their own entities has both read off its device, the panel text shown plainly and an error promoting the state.
- **A printer split across many devices** is still one printer. The HP integration makes eight devices out of one machine, one per toner plus a Printer, a Scanner and a Copy unit; the card follows `via_device_id` and the device naming to find them all, and de-duplicates when two integrations report the same toner.
- **The printer's reasons, in the card's language.** RFC 8011 state reasons are a closed list, so nineteen of the common ones are translated: `media-empty` reads *Out of paper*, `marker-supply-low-warning` reads *Ink low*. Their severity comes from the token rather than the wording, so a jam stops the printer and a `-warning` suffix only warns, in all thirteen languages at once. A printer sends several reasons at once, comma separated, so all of them are named and the most severe decides; an informational `-report` is dropped when something else needs doing, and kept when it is all the printer has to say. A supply warning no longer erases the fact that the machine is printing. Anything unlisted is still made readable.
- **Six states, not five.** A printer saying "toner low" still prints: that is a **warning**, in orange, not a stop. `idle`, `Ready to print`, `Sleep mode`, `Bourrage papier`, `Druckt` and the rest are auto-detected (accent-insensitive, 13 languages) and mapped to ready / printing / sleep / warning / stopped / offline. `state_map` covers anything else.
- **The socket is the outer truth**: a printer with no mains is offline whatever the last poll said, and with `printing_watts` a wattmeter promotes the state to *printing* for the short jobs that fit between two 60-second polls.
- **Three cartridge layouts**: cartridge shapes, bars, or `inside`, drawn in the machine itself for a card two rows shorter.
- **Visual editor** for every option, **two compact layouts**, and a `language` option to pin the card to one language whatever Home Assistant is set to.

The four models, here with `cartridge_style: inside`:

[![The four models](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/models.png)](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/models.png)

The three layouts, set with `compact`:

[![The three layouts](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/layouts.png)](https://raw.githubusercontent.com/ADNPolymerase/ha-printer-card/main/docs/layouts.png)

## Integrations

Nothing to configure: point the card at the printer's status sensor and it reads the rest off the same device.

| Integration | State | Inks | Wear parts | Counters |
|---|---|---|---|---|
| [`ipp`](https://www.home-assistant.io/integrations/ipp/) (core) | idle / printing / stopped, `state_message`, `state_reason` | `marker_type` sensors | - | - |
| [`brother`](https://www.home-assistant.io/integrations/brother/) (core) | status, including "toner low" and "sleep" | toner or ink, per colour | drum per colour, belt, fuser, laser, PF kits | page, B/W, colour |
| [`syncthru`](https://www.home-assistant.io/integrations/syncthru/) (core, Samsung) | normal / warning / error / unreachable | toner per colour | drum per colour | - |
| [HP Printers](https://github.com/elad-bar/ha-hpprinter) (HACS) | ePrint status | consumable levels | consumable levels | pages, duplex, jams |
| [Epson WorkForce](https://github.com/lymanepp/ha-epson-workforce) (HACS) | printer / scanner / fax status | ink, including photo black, grey, light cyan and light magenta | cleaning level (maintenance box) | total, B/W, colour |
| [SNMP Printer](https://github.com/DSorlov/snmp_printer) (HACS) | ready / jammed, cover status | toner and ink | drum, belt, waste container | total pages |
| [Dell Printer](https://github.com/kongo09/hass-dell-printer) (HACS) | printer state | `sensor.black`, `sensor.cyan`… | - | print volume |

3D printers are a different machine with a different dashboard: this card does not try to cover Bambu Lab, Prusa, Anycubic or Elegoo.

## Installation (HACS)

Available directly in HACS, no custom repository needed.

1. Open **HACS**, search for **HA Printer Card** and install it
2. Hard-refresh your browser (Ctrl+Shift+R / Cmd+Shift+R)
3. Add a `custom:ha-printer-card` card (YAML or visual editor)

If the search finds nothing, HACS has not refreshed its list yet. Add it as a custom repository: HACS -> three dots -> **Custom repositories** -> add `https://github.com/ADNPolymerase/ha-printer-card` with category **Dashboard**.

<details>
<summary>Manual installation</summary>

Copy `ha-printer-card.js` from the [latest release](https://github.com/ADNPolymerase/ha-printer-card/releases) into `/config/www/`, then add it as a dashboard resource of type *JavaScript module* pointing at `/local/ha-printer-card.js`.
</details>

<details>
<summary>"The ha-printer-card directory belongs to juju35/ha-printer-card"</summary>

Until 25 November 2026 another printer card carried the same repository name. HACS installs a card into `config/www/community/<repository name>`, so both claimed the `ha-printer-card` folder and only the one installed first kept it. That card has since been renamed to [juju35/ha-printer-scanner-card](https://github.com/juju35/ha-printer-scanner-card), so the two can now live side by side.

If you installed it before the rename, the folder still belongs to the old repository: uninstall that card and remove its repository from HACS, check that `/config/www/community/ha-printer-card/` is gone, restart Home Assistant, then install this one and hard-refresh your browser.
</details>

## Configuration

| Option | Description |
|---|---|
| `entity` | **Required.** The printer's state sensor (`sensor.<printer>` from the `ipp` integration, `sensor.<printer>_status` from Brother, or any sensor holding the status). |
| `cartridges` | Supply sensors. Leave it out and they are discovered: same device, or same `entity_id` prefix. Each item is an entity id, or `{entity, name, color, kind, x, y}` for printers whose sensors are named after the part number only. |
| `counters` | Page counters, one entity id per line. Leave it out and they are discovered the same way. Name them and they are taken at their word: a counter with an unexpected unit, or one that lives outside the printer's device because it comes from a template sensor, is used as given. Their names still decide which function they belong to and whether they count colour or black. |
| `hide_counters` | Counter rows to leave out, the rest staying automatic: any of `print`, `scan`, `copy`, `fax`. For instance `[fax]` on a machine whose fax is never used. |
| `extra_entities` | Anything else worth a place on the card, one entity per line, shown under the status in the order given: an uptime, a firmware version, a wifi signal. Nothing is discovered here, unlike the cartridges and the counters: what you list is what you get. A number is shown in your locale with its unit, a `timestamp` as a date, and an entity that does not exist is skipped rather than drawn empty. Write `{ entity: sensor.x, name: Uptime }` to set the label yourself; otherwise it is the entity's name with the printer's name stripped off the front. |
| `plug_entity` | The socket the printer is on (`switch` / `input_boolean`). Off means offline, and an On/Off button appears. |
| `power_entity` | Power sensor (W), shown top-right. |
| `printing_watts` | Watts above which the printer counts as printing, whatever it reports. `0` or unset disables it. One-way: it never hides a jam or an unplugged socket. |
| `paper_entity` | Paper tray sensor. A `binary_sensor` is read by its device class: `problem` means *on* is the empty tray, anything else means *on* is paper present. A number at zero, or a state saying "empty", also counts. |
| `print_entity` | `button`, `input_button`, `script` or `switch` fired by the *Test print* button. |
| `refresh_entity` | Same four domains, fired by a *Refresh* button. The card shows what the last poll brought back, and an integration polls a printer every 30 to 60 seconds: point this at the integration's own refresh button and the dashboard can ask for a reading now, instead of waiting out the interval to see whether the cartridge you just changed took. Unset, no button. |
| `web_url` | `auto` uses the address Home Assistant shows on the device page (the registry's `configuration_url`), falling back to the printer's own `uri_supported`. Or give a URL. Unset, no button. |
| `shop_url` | Where to buy cartridges. Set it and a discreet basket appears in the top right corner, next to the socket. `{ref}` is replaced by the word for cartridges in the card's language followed by the printer's make and model, taken from the device registry rather than from the name you gave the card: `https://www.example.com/search?q={ref}` becomes a search for `Cartridges Canon TS8050 series`. A template with no `{ref}` is used as it stands, so a direct link to the page for your own machine works too. Tapping a cartridge still opens its history. `http` and `https` only. |
| `low_threshold` | Low-supply threshold in %. Default: 20, or the printer's `marker_low_level` when that is higher. Give the id of an `input_number` instead of a number and the card reads that, so the threshold can be moved with a slider from the dashboard. An entity whose state is not a number counts as unset and the default takes over, rather than the alert quietly disappearing. |
| `full_threshold` | For a supply declared `kind: waste_fill`, the % above which it is reported full. Default 90. Accepts an `input_number` id too, like `low_threshold`. |
| `image` | A photo of your own machine instead of the drawing: a URL, or a path such as `/local/xp7100.jpg`. Use a square picture: the slot is square, which is the shape product shots come in, so a square one fills it edge to edge. Any other shape is centred inside it instead, never cropped, never stretched, and the card keeps its height either way. It cannot animate, since nothing here knows where that printer's output slot is, but it still carries the state: a jam or a warning puts a triangle across the middle of it, an offline printer is dimmed, and a printing one gets a slow ring around it in the state colour. A path that fails to load falls back to the drawing. With a photo, `cartridge_style: inside` is not available and the cartridges move below: use `cartridge_position: overlay` to lay them on it. On a dark theme, a PNG with a transparent background looks far better than a JPEG on white. |
| `image_size` | Width of the picture, photo or drawing: a number of pixels, or a percentage of the card such as `80%`. Default: 190 pixels, in a square slot. With a size set, the photo keeps its own shape and the card follows it. |
| `cartridge_position` | Where the cartridges go relative to the picture: `below` (default), `above`, `left`, `right`, or `overlay` to lay them on the photo. On the drawing, `overlay` is the same as `cartridge_style: inside`. The compact layouts ignore it. |
| `overlay_x` / `overlay_y` | With `overlay`, where the group sits on the photo, in %. `0` is flush with the left or top edge, `100` with the right or bottom one, `50` is centred. Default: `50` and `100`, bottom centre. A cartridge given its own `x` / `y` in `cartridges` is placed there by itself. |
| `printer_type` | `mfp` (default), `inkjet`, `laser` or `office`. |
| `cartridge_order` | `color` (default) keeps the order printed on the machine, black to yellow. `level` puts the emptiest first, which is what you want when the card is there to tell you what to buy. A supply that reports no level has nothing to sort on and goes last. |
| `counters_align` | `left` (default) or `center`. `center` moves the numbers only: the function names keep their column at the left, so the rows stay aligned with each other whatever their length. |
| `cartridge_rows` | How many rows the cartridges are laid out on: `auto` (default: one row up to five, half and half beyond), or `1`, `2`, `3`. A card spanning several dashboard columns is wide enough for eight inks in a row, and only you know that. Bars follow it too, in the `bars` style and in both compact layouts: one per line by default, and with `2` four inks sit 2 x 2, with `1` all on one row. On a narrow card each bar then slides under its name. The levels drawn inside the machine always balance themselves, since the bay's width comes from the drawing and not from the card. |
| `cartridge_style` | `cartridges` (default), `bars`, or `inside`: the levels drawn in the machine itself, which drops the row below and makes the card two rows shorter. Each model has its own bay, clear of the page, the panel and the jam warning, and past five inks they stack in two rows there rather than becoming slivers. Hover a cartridge for its name and level. |
| `alerts` | The low-supply alert line. `auto` (default) only shows it where nothing else does: the cartridges drawn inside the printer have no row to carry a level, so the line stays there, while a listed supply already wears its name, its level and a red mark and the line would say it twice. `always` brings it back whatever is on the card, `never` drops it. |
| `more_info` | `false` to stop values from opening their entity when tapped. Default `true`. |
| `state_map` | Optional map: raw state → `printing`\|`idle`\|`sleep`\|`warning`\|`stopped`\|`offline`\|`unknown`. |
| `name` | Card title. Defaults to the device name, then to the entity's friendly name. |
| `name_position` | `below` (default) keeps the name under the illustration. `top` moves it to a header line at the top left, sharing that line with the socket and its power draw. The compact layouts already put the name beside the drawing, so they ignore this. |
| `compact` | Layout. `true` for a colored icon instead of the illustration, `side` to keep the drawing and put it next to the name, omitted for the full card. Both compact layouts switch cartridges to bars and buttons to icons. |
| `show_supplies` / `show_parts` / `show_counters` / `show_message` / `show_power` | `false` to hide the cartridges, the wear parts, the page counters, the printer message, or the socket corner. All default to `true`, and none of them shows if the printer has nothing to put there. |
| `language` | Pin the card to one language: `en`, `fr`, `de`, `es`, `it`, `nl`, `pt`, `sv`, `no`, `da`, `pl`, `ru`, `zh`. Default: follow Home Assistant. |

### Minimal

```yaml
type: custom:ha-printer-card
entity: sensor.hp_color_laserjet_mfp_m277dw
```

### Cartridges on your own photo

```yaml
type: custom:ha-printer-card
entity: sensor.hp_color_laserjet_mfp_m277dw
image: /local/printer.jpg
image_size: 100%
cartridge_position: overlay
overlay_x: 50
overlay_y: 100
```

### Everything

```yaml
type: custom:ha-printer-card
entity: sensor.hp_color_laserjet_mfp_m277dw
plug_entity: switch.printer_socket
power_entity: sensor.printer_socket_power
printing_watts: 60
paper_entity: binary_sensor.printer_tray_1
print_entity: script.print_test_page
refresh_entity: button.printer_refresh
web_url: auto
printer_type: mfp
cartridge_style: inside
low_threshold: 25
cartridges:
  - sensor.hp_color_laserjet_mfp_m277dw_black_cartridge_hp_cf400x
  - sensor.hp_color_laserjet_mfp_m277dw_cyan_cartridge_hp_cf401x
  - entity: sensor.printer_waste_toner_box
    kind: waste_fill
```

## How states are mapped

Every integration words the printer's state differently, so the card reads them
through one table and shows a single label. This is why an `ipp` printer
reporting `idle` reads **Ready** on the card. Hover the state to see the raw
value, or tap it to open the entity.

| Card | Colour | Raw states it recognizes |
|---|---|---|
| Ready | green | `idle`, `ready`, `online`, `normal`, `standby`, and their translations |
| Printing | blue | `printing`, `processing`, `busy`, `copying`, `scanprocessing`, `warming_up` |
| Sleep | grey | `sleep`, `inpowersave`, `power save`, `eco` |
| Attention needed | orange | `warning`, `toner low`, `low ink`, `service required` |
| Stopped | red | `stopped`, `error`, `jam`, `cover open`, `out of paper`, `replace toner` |
| Offline | grey | `offline`, `unavailable`, `unreachable`, `off`, or a socket that is off |

`state_map` overrides any of it.

## Notes

- **Waste containers point both ways.** Epson reports the *remaining* capacity of its maintenance box, so it runs down like an ink and the card treats it that way. Printers speaking the SNMP printer MIB report how *full* the receptacle is, which is the opposite: declare those with `kind: waste_fill` and they alert above `full_threshold` instead of below `low_threshold`. Nothing in the data distinguishes the two conventions, so it has to be said.
- **Why a wattmeter helps.** The `ipp` integration polls every 60 seconds. A one-page job starts and finishes between two polls, so the card would never show it. A smart plug reacts in seconds: set `printing_watts` a little above the idle draw (a laser idles around 10 W and pulls several hundred while fusing).
- **An offline printer keeps its levels.** A sensor's state is blank while the printer is unreachable, so the card shows the last reading it has instead, faded, with the time of that reading in the tooltip. A card opened when the printer is already off reads that last level from the recorder. Supplies seen earlier are kept even when the integration drops the attributes the auto-detection reads, which is what could make them disappear altogether.
- **Supply discovery** uses the entity registry when Home Assistant exposes it (2023.4+), and falls back to the `entity_id` prefix. List them under `cartridges` if your integration puts them on a different device.
- The card only ever **reads** the printer. The only things it can act on are the ones you configure: the socket and the test-print entity.

## Tests

```bash
node test/run.mjs
```

No build step and no dependency: `dist/ha-printer-card.js` is the source.

## License

MIT
