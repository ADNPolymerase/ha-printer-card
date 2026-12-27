const CARD_VERSION = "1.8.2";

console.info(
  "%c HA-PRINTER-CARD %c v" + CARD_VERSION + " ",
  "color:white;background:#1565c0;font-weight:700;",
  "color:#1565c0;background:white;font-weight:700;"
);

// ---------------------------------------------------------------------------
// i18n
// NOTE: this file is intentionally pure ASCII -- every non-ASCII character
// is written as a \uXXXX escape so the card renders correctly no matter
// which charset the resource is served with.
// ---------------------------------------------------------------------------

const T = {
  en: {
    printing: "Printing\u2026", idle: "Ready", sleep: "Sleep", stopped: "Stopped", warning: "Attention needed",
    offline: "Offline", unknown: "Unknown state",
    last_reading: "Last reading {when}",
    low: "Low", alert_low: "Cartridge low", alert_part: "Wear part low",
    pages: "pages", pages_bw: "B&W", pages_color: "colour",
    fn_print: "Printed", fn_scan: "Scanned", fn_copy: "Copied", fn_fax: "Faxed",
    show_parts: "Show the drum, fuser and other wear parts", show_counters: "Show the page counters", more_info: "Tap a value to open its entity",
    paper_entity: "Paper tray sensor",
    supplies: "Supplies", toner: "Toner", ink: "Ink",
    c_black: "Black", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Yellow",
    c_grey: "Grey", c_photo: "Photo black", c_light_cyan: "Light cyan",
    c_light_magenta: "Light magenta", c_color: "Colour",
    c_photo_cyan: "Photo cyan", c_photo_magenta: "Photo magenta", c_light_grey: "Light grey",
    c_matte_black: "Matte black", c_light_black: "Light black", c_light_light_black: "Light light black", c_pigment: "Pigment black",
    entity: "Printer entity (required)",
    power_entity: "Power sensor (W)",
    plug_entity: "Printer socket (switch)",
    print_entity: "Test-print button or script",
    refresh_entity: "Refresh button or script",
    web_url: "Web interface URL (auto = from the printer)",
    cartridges_hint: "Cartridges, one entity per line (empty = auto-detect)",
    p_waste: "Waste container", p_drum: "Drum", p_belt: "Belt unit", p_fuser: "Fuser", p_laser: "Laser unit",
    p_feed_kit: "Feed kit", p_transfer: "Transfer unit", p_maintenance: "Maintenance kit", p_developer: "Developer", p_imaging: "Imaging unit",
    cartridge_order: "Cartridge order", order_color: "By colour", order_level: "Emptiest first",
    counters_hint: "Counters, one entity per line (empty = automatic)",
    counters_align: "Counter alignment", align_left: "Left", align_center: "Centred",
    name_position: "Name position", pos_below: "Below the illustration", pos_top: "Top line, next to the socket",
    cartridge_position: "Cartridge position", cart_below: "Below the picture", cart_above: "Above the picture", cart_left: "Left of the picture", cart_right: "Right of the picture", cart_overlay: "On the picture", image_size: "Picture size (px or %)", overlay_x: "Horizontal position on the picture (%)", overlay_y: "Vertical position on the picture (%)",
    hide_counters: "Counters to hide",
    extras_hint: "Extra entities, one per line (shown under the status)",
    shop_url: "Where to buy cartridges, {ref} is the printer model",
    shop_tip: "Order cartridges",
    name: "Name", compact: "Layout", compact_off: "Full", compact_icon: "Compact (icon)", compact_side: "Compact (drawing on the side)",
    language: "Language", language_auto: "Follow Home Assistant",
    image: "Photo of your printer (URL or /local/... path)", printer_type: "Printer type", type_mfp: "All-in-one (with scanner)", type_inkjet: "Inkjet (rear feed)",
    type_laser: "Laser (top output)", type_office: "Office multifunction",
    cartridge_style: "Cartridge style", style_cartridges: "Cartridges", style_bars: "Bars", style_inside: "Inside the printer", cartridge_rows: "Cartridge rows", rows_auto: "Automatic",
    show_supplies: "Show the cartridges",
    show_message: "Show the printer message (jam, cover open\u2026)",
    show_power: "Show the socket and its power draw",
    alerts: "Low-supply alert", alerts_auto: "Only when the supply is not listed", alerts_always: "Always", alerts_never: "Never",
    low_threshold: "Low-cartridge threshold (%)",
    printing_watts: "Watts above which the printer counts as printing (0 = off)",
    plug_on: "On", plug_off: "Off", web_btn: "Web", print_btn: "Test print", refresh_btn: "Refresh",
    section_look: "Appearance", section_advanced: "Advanced",
  },
  fr: {
    printing: "Impression\u2026", idle: "Pr\u00eate", sleep: "Veille", stopped: "Arr\u00eat\u00e9e", warning: "Attention requise",
    offline: "Hors ligne", unknown: "\u00c9tat inconnu",
    last_reading: "Dernier relev\u00e9 {when}",
    low: "Bas", alert_low: "Cartouche presque vide", alert_part: "Pi\u00e8ce d'usure en fin de vie",
    pages: "pages", pages_bw: "N&B", pages_color: "couleur",
    fn_print: "Impression", fn_scan: "Num\u00e9risation", fn_copy: "Copie", fn_fax: "Fax",
    show_parts: "Afficher le tambour, le four et les autres pi\u00e8ces d'usure", show_counters: "Afficher les compteurs de pages", more_info: "Ouvrir l'entit\u00e9 au clic sur une valeur",
    paper_entity: "Capteur du bac \u00e0 papier",
    supplies: "Consommables", toner: "Toner", ink: "Encre",
    c_black: "Noir", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Jaune",
    c_grey: "Gris", c_photo: "Noir photo", c_light_cyan: "Cyan clair",
    c_light_magenta: "Magenta clair", c_color: "Couleur",
    c_photo_cyan: "Cyan photo", c_photo_magenta: "Magenta photo", c_light_grey: "Gris clair",
    c_matte_black: "Noir mat", c_light_black: "Noir clair", c_light_light_black: "Noir tr\u00e8s clair", c_pigment: "Noir pigment",
    entity: "Entit\u00e9 de l'imprimante (obligatoire)",
    power_entity: "Capteur de puissance (W)",
    plug_entity: "Prise de l'imprimante (switch)",
    print_entity: "Bouton ou script d'impression de test",
    refresh_entity: "Bouton ou script d'actualisation",
    web_url: "URL de l'interface web (auto = depuis l'imprimante)",
    cartridges_hint: "Cartouches, une entit\u00e9 par ligne (vide = d\u00e9tection auto)",
    p_waste: "R\u00e9cup\u00e9rateur", p_drum: "Tambour", p_belt: "Courroie", p_fuser: "Four", p_laser: "Unit\u00e9 laser",
    p_feed_kit: "Kit d'alimentation", p_transfer: "Unit\u00e9 de transfert", p_maintenance: "Kit de maintenance", p_developer: "D\u00e9veloppeur", p_imaging: "Unit\u00e9 d'imagerie",
    cartridge_order: "Ordre des cartouches", order_color: "Par couleur", order_level: "Les plus vides d'abord",
    counters_hint: "Compteurs, une entit\u00e9 par ligne (vide = automatique)",
    counters_align: "Alignement des compteurs", align_left: "\u00c0 gauche", align_center: "Centr\u00e9s",
    name_position: "Position du nom", pos_below: "Sous l'illustration", pos_top: "En haut, \u00e0 c\u00f4t\u00e9 de la prise",
    cartridge_position: "Position des cartouches", cart_below: "Sous l'image", cart_above: "Au-dessus de l'image", cart_left: "\u00c0 gauche de l'image", cart_right: "\u00c0 droite de l'image", cart_overlay: "Sur l'image", image_size: "Taille de l'image (px ou %)", overlay_x: "Position horizontale sur l'image (%)", overlay_y: "Position verticale sur l'image (%)",
    hide_counters: "Compteurs \u00e0 masquer",
    extras_hint: "Entit\u00e9s suppl\u00e9mentaires, une par ligne (affich\u00e9es sous l'\u00e9tat)",
    shop_url: "O\u00f9 acheter les cartouches, {ref} est le mod\u00e8le de l'imprimante",
    shop_tip: "Commander des cartouches",
    name: "Nom", compact: "Disposition", compact_off: "Compl\u00e8te", compact_icon: "Compacte (ic\u00f4ne)", compact_side: "Compacte (dessin \u00e0 gauche)",
    language: "Langue", language_auto: "Suivre Home Assistant",
    image: "Photo de votre imprimante (URL ou chemin /local/...)", printer_type: "Type d'imprimante", type_mfp: "Multifonction (avec scanner)", type_inkjet: "Jet d'encre (bac arri\u00e8re)",
    type_laser: "Laser (sortie dessus)", type_office: "Multifonction de bureau",
    cartridge_style: "Style des cartouches", style_cartridges: "Cartouches", style_bars: "Barres", style_inside: "Dans l'imprimante", cartridge_rows: "Rang\u00e9es de cartouches", rows_auto: "Automatique",
    show_supplies: "Afficher les cartouches",
    show_message: "Afficher le message de l'imprimante (bourrage, capot ouvert\u2026)",
    show_power: "Afficher la prise et sa consommation",
    alerts: "Alerte consommable bas", alerts_auto: "Seulement si le consommable n'est pas list\u00e9", alerts_always: "Toujours", alerts_never: "Jamais",
    low_threshold: "Seuil de cartouche basse (%)",
    printing_watts: "Watts au-del\u00e0 desquels l'imprimante imprime (0 = d\u00e9sactiv\u00e9)",
    plug_on: "Allumer", plug_off: "\u00c9teindre", web_btn: "Web", print_btn: "Test", refresh_btn: "Actualiser",
    section_look: "Apparence", section_advanced: "Avanc\u00e9",
  },
  de: {
    printing: "Druckt\u2026", idle: "Bereit", sleep: "Ruhezustand", stopped: "Gestoppt", warning: "Achtung",
    offline: "Offline", unknown: "Unbekannter Zustand",
    last_reading: "Letzter Messwert {when}",
    low: "Niedrig", alert_low: "Patrone fast leer", alert_part: "Verschlei\u00dfteil fast am Ende",
    pages: "Seiten", pages_bw: "S/W", pages_color: "Farbe",
    fn_print: "Gedruckt", fn_scan: "Gescannt", fn_copy: "Kopiert", fn_fax: "Fax",
    show_parts: "Trommel, Fixiereinheit und andere Verschlei\u00dfteile anzeigen", show_counters: "Seitenz\u00e4hler anzeigen", more_info: "Beim Klick auf einen Wert die Entit\u00e4t \u00f6ffnen",
    paper_entity: "Sensor des Papierfachs",
    supplies: "Verbrauchsmaterial", toner: "Toner", ink: "Tinte",
    c_black: "Schwarz", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Gelb",
    c_grey: "Grau", c_photo: "Fotoschwarz", c_light_cyan: "Hellcyan",
    c_light_magenta: "Hellmagenta", c_color: "Farbe",
    c_photo_cyan: "Fotocyan", c_photo_magenta: "Fotomagenta", c_light_grey: "Hellgrau",
    c_matte_black: "Mattschwarz", c_light_black: "Hellschwarz", c_light_light_black: "Sehr helles Schwarz", c_pigment: "Pigmentschwarz",
    entity: "Drucker-Entit\u00e4t (erforderlich)",
    power_entity: "Leistungssensor (W)",
    plug_entity: "Steckdose des Druckers (Switch)",
    print_entity: "Taste oder Skript f\u00fcr Testdruck",
    refresh_entity: "Taste oder Skript zum Aktualisieren",
    web_url: "URL der Weboberfl\u00e4che (auto = vom Drucker)",
    cartridges_hint: "Patronen, eine Entit\u00e4t pro Zeile (leer = automatisch)",
    p_waste: "Resttonerbeh\u00e4lter", p_drum: "Trommel", p_belt: "Transferband", p_fuser: "Fixiereinheit", p_laser: "Lasereinheit",
    p_feed_kit: "Einzugskit", p_transfer: "Transfereinheit", p_maintenance: "Wartungskit", p_developer: "Entwickler", p_imaging: "Bildeinheit",
    cartridge_order: "Patronen-Reihenfolge", order_color: "Nach Farbe", order_level: "Leerste zuerst",
    counters_hint: "Z\u00e4hler, eine Entit\u00e4t pro Zeile (leer = automatisch)",
    counters_align: "Ausrichtung der Z\u00e4hler", align_left: "Links", align_center: "Zentriert",
    name_position: "Position des Namens", pos_below: "Unter der Abbildung", pos_top: "Oben, neben der Steckdose",
    cartridge_position: "Position der Patronen", cart_below: "Unter dem Bild", cart_above: "\u00dcber dem Bild", cart_left: "Links vom Bild", cart_right: "Rechts vom Bild", cart_overlay: "Auf dem Bild", image_size: "Bildgr\u00f6\u00dfe (px oder %)", overlay_x: "Horizontale Position auf dem Bild (%)", overlay_y: "Vertikale Position auf dem Bild (%)",
    hide_counters: "Auszublendende Z\u00e4hler",
    extras_hint: "Zus\u00e4tzliche Entit\u00e4ten, eine pro Zeile (unter dem Status)",
    shop_url: "Wo Patronen kaufen, {ref} ist das Druckermodell",
    shop_tip: "Patronen bestellen",
    name: "Name", compact: "Layout", compact_off: "Vollst\u00e4ndig", compact_icon: "Kompakt (Symbol)", compact_side: "Kompakt (Zeichnung seitlich)",
    language: "Sprache", language_auto: "Home Assistant folgen",
    image: "Foto Ihres Druckers (URL oder /local/... Pfad)", printer_type: "Druckertyp", type_mfp: "Multifunktionsger\u00e4t (mit Scanner)", type_inkjet: "Tintenstrahl (hintere Zufuhr)",
    type_laser: "Laser (Ausgabe oben)", type_office: "B\u00fcro-Multifunktionsger\u00e4t",
    cartridge_style: "Patronen-Stil", style_cartridges: "Patronen", style_bars: "Balken", style_inside: "Im Drucker", cartridge_rows: "Patronenreihen", rows_auto: "Automatisch",
    show_supplies: "Patronen anzeigen",
    show_message: "Druckermeldung anzeigen (Papierstau, Klappe offen\u2026)",
    show_power: "Steckdose und Verbrauch anzeigen",
    alerts: "Warnung bei niedrigem F\u00fcllstand", alerts_auto: "Nur wenn das Verbrauchsmaterial nicht aufgef\u00fchrt ist", alerts_always: "Immer", alerts_never: "Nie",
    low_threshold: "Schwelle f\u00fcr niedrigen F\u00fcllstand (%)",
    printing_watts: "Watt, ab denen der Drucker als druckend gilt (0 = aus)",
    plug_on: "Ein", plug_off: "Aus", web_btn: "Web", print_btn: "Testdruck", refresh_btn: "Aktualisieren",
    section_look: "Darstellung", section_advanced: "Erweitert",
  },
  es: {
    printing: "Imprimiendo\u2026", idle: "Lista", sleep: "Reposo", stopped: "Detenida", warning: "Requiere atenci\u00f3n",
    offline: "Sin conexi\u00f3n", unknown: "Estado desconocido",
    last_reading: "\u00daltima lectura {when}",
    low: "Bajo", alert_low: "Cartucho casi vac\u00edo", alert_part: "Pieza de desgaste al l\u00edmite",
    pages: "p\u00e1ginas", pages_bw: "B/N", pages_color: "color",
    fn_print: "Impresi\u00f3n", fn_scan: "Escaneo", fn_copy: "Copia", fn_fax: "Fax",
    show_parts: "Mostrar el tambor, el fusor y otras piezas de desgaste", show_counters: "Mostrar los contadores de p\u00e1ginas", more_info: "Abrir la entidad al pulsar un valor",
    paper_entity: "Sensor de la bandeja de papel",
    supplies: "Consumibles", toner: "T\u00f3ner", ink: "Tinta",
    c_black: "Negro", c_cyan: "Cian", c_magenta: "Magenta", c_yellow: "Amarillo",
    c_grey: "Gris", c_photo: "Negro foto", c_light_cyan: "Cian claro",
    c_light_magenta: "Magenta claro", c_color: "Color",
    c_photo_cyan: "Cian foto", c_photo_magenta: "Magenta foto", c_light_grey: "Gris claro",
    c_matte_black: "Negro mate", c_light_black: "Negro claro", c_light_light_black: "Negro muy claro", c_pigment: "Negro pigmento",
    entity: "Entidad de la impresora (obligatoria)",
    power_entity: "Sensor de potencia (W)",
    plug_entity: "Enchufe de la impresora (switch)",
    print_entity: "Bot\u00f3n o script de impresi\u00f3n de prueba",
    refresh_entity: "Bot\u00f3n o script de actualizaci\u00f3n",
    web_url: "URL de la interfaz web (auto = desde la impresora)",
    cartridges_hint: "Cartuchos, una entidad por l\u00ednea (vac\u00edo = autom\u00e1tico)",
    p_waste: "Dep\u00f3sito de residuos", p_drum: "Tambor", p_belt: "Correa", p_fuser: "Fusor", p_laser: "Unidad l\u00e1ser",
    p_feed_kit: "Kit de alimentaci\u00f3n", p_transfer: "Unidad de transferencia", p_maintenance: "Kit de mantenimiento", p_developer: "Revelador", p_imaging: "Unidad de imagen",
    cartridge_order: "Orden de cartuchos", order_color: "Por color", order_level: "Los m\u00e1s vac\u00edos primero",
    counters_hint: "Contadores, una entidad por l\u00ednea (vac\u00edo = autom\u00e1tico)",
    counters_align: "Alineaci\u00f3n de los contadores", align_left: "A la izquierda", align_center: "Centrados",
    name_position: "Posici\u00f3n del nombre", pos_below: "Debajo de la ilustraci\u00f3n", pos_top: "Arriba, junto al enchufe",
    cartridge_position: "Posici\u00f3n de los cartuchos", cart_below: "Debajo de la imagen", cart_above: "Encima de la imagen", cart_left: "A la izquierda de la imagen", cart_right: "A la derecha de la imagen", cart_overlay: "Sobre la imagen", image_size: "Tama\u00f1o de la imagen (px o %)", overlay_x: "Posici\u00f3n horizontal sobre la imagen (%)", overlay_y: "Posici\u00f3n vertical sobre la imagen (%)",
    hide_counters: "Contadores que ocultar",
    extras_hint: "Entidades adicionales, una por l\u00ednea (bajo el estado)",
    shop_url: "D\u00f3nde comprar cartuchos, {ref} es el modelo de impresora",
    shop_tip: "Pedir cartuchos",
    name: "Nombre", compact: "Disposici\u00f3n", compact_off: "Completa", compact_icon: "Compacta (icono)", compact_side: "Compacta (dibujo al lado)",
    language: "Idioma", language_auto: "Seguir a Home Assistant",
    image: "Foto de su impresora (URL o ruta /local/...)", printer_type: "Tipo de impresora", type_mfp: "Multifunci\u00f3n (con esc\u00e1ner)", type_inkjet: "Inyecci\u00f3n de tinta (bandeja trasera)",
    type_laser: "L\u00e1ser (salida superior)", type_office: "Multifunci\u00f3n de oficina",
    cartridge_style: "Estilo de cartuchos", style_cartridges: "Cartuchos", style_bars: "Barras", style_inside: "Dentro de la impresora", cartridge_rows: "Filas de cartuchos", rows_auto: "Autom\u00e1tico",
    show_supplies: "Mostrar los cartuchos",
    show_message: "Mostrar el mensaje de la impresora (atasco, tapa abierta\u2026)",
    show_power: "Mostrar el enchufe y su consumo",
    alerts: "Aviso de consumible bajo", alerts_auto: "Solo si el consumible no aparece en la lista", alerts_always: "Siempre", alerts_never: "Nunca",
    low_threshold: "Umbral de cartucho bajo (%)",
    printing_watts: "Vatios a partir de los cuales se considera que imprime (0 = desactivado)",
    plug_on: "Encender", plug_off: "Apagar", web_btn: "Web", print_btn: "Prueba", refresh_btn: "Actualizar",
    section_look: "Apariencia", section_advanced: "Avanzado",
  },
  it: {
    printing: "Stampa in corso\u2026", idle: "Pronta", sleep: "Sospensione", stopped: "Ferma", warning: "Richiede attenzione",
    offline: "Non in linea", unknown: "Stato sconosciuto",
    last_reading: "Ultima lettura {when}",
    low: "Basso", alert_low: "Cartuccia quasi esaurita", alert_part: "Parte di consumo quasi esaurita",
    pages: "pagine", pages_bw: "B/N", pages_color: "colore",
    fn_print: "Stampa", fn_scan: "Scansione", fn_copy: "Copia", fn_fax: "Fax",
    show_parts: "Mostrare il tamburo, il fusore e le altre parti di consumo", show_counters: "Mostrare i contatori di pagine", more_info: "Aprire l'entit\u00e0 toccando un valore",
    paper_entity: "Sensore del vassoio carta",
    supplies: "Materiali di consumo", toner: "Toner", ink: "Inchiostro",
    c_black: "Nero", c_cyan: "Ciano", c_magenta: "Magenta", c_yellow: "Giallo",
    c_grey: "Grigio", c_photo: "Nero foto", c_light_cyan: "Ciano chiaro",
    c_light_magenta: "Magenta chiaro", c_color: "Colore",
    c_photo_cyan: "Ciano foto", c_photo_magenta: "Magenta foto", c_light_grey: "Grigio chiaro",
    c_matte_black: "Nero opaco", c_light_black: "Nero chiaro", c_light_light_black: "Nero molto chiaro", c_pigment: "Nero pigmento",
    entity: "Entit\u00e0 della stampante (obbligatoria)",
    power_entity: "Sensore di potenza (W)",
    plug_entity: "Presa della stampante (switch)",
    print_entity: "Pulsante o script di stampa di prova",
    refresh_entity: "Pulsante o script di aggiornamento",
    web_url: "URL dell'interfaccia web (auto = dalla stampante)",
    cartridges_hint: "Cartucce, una entit\u00e0 per riga (vuoto = automatico)",
    p_waste: "Contenitore di scarto", p_drum: "Tamburo", p_belt: "Cinghia", p_fuser: "Fusore", p_laser: "Unit\u00e0 laser",
    p_feed_kit: "Kit di alimentazione", p_transfer: "Unit\u00e0 di trasferimento", p_maintenance: "Kit di manutenzione", p_developer: "Sviluppatore", p_imaging: "Unit\u00e0 immagine",
    cartridge_order: "Ordine delle cartucce", order_color: "Per colore", order_level: "I pi\u00f9 vuoti prima",
    counters_hint: "Contatori, una entit\u00e0 per riga (vuoto = automatico)",
    counters_align: "Allineamento dei contatori", align_left: "A sinistra", align_center: "Centrati",
    name_position: "Posizione del nome", pos_below: "Sotto l'illustrazione", pos_top: "In alto, accanto alla presa",
    cartridge_position: "Posizione delle cartucce", cart_below: "Sotto l'immagine", cart_above: "Sopra l'immagine", cart_left: "A sinistra dell'immagine", cart_right: "A destra dell'immagine", cart_overlay: "Sull'immagine", image_size: "Dimensione dell'immagine (px o %)", overlay_x: "Posizione orizzontale sull'immagine (%)", overlay_y: "Posizione verticale sull'immagine (%)",
    hide_counters: "Contatori da nascondere",
    extras_hint: "Entit\u00e0 aggiuntive, una per riga (sotto lo stato)",
    shop_url: "Dove comprare le cartucce, {ref} \u00e8 il modello di stampante",
    shop_tip: "Ordinare cartucce",
    name: "Nome", compact: "Layout", compact_off: "Completo", compact_icon: "Compatto (icona)", compact_side: "Compatto (disegno a lato)",
    language: "Lingua", language_auto: "Segui Home Assistant",
    image: "Foto della vostra stampante (URL o percorso /local/...)", printer_type: "Tipo di stampante", type_mfp: "Multifunzione (con scanner)", type_inkjet: "Getto d'inchiostro (vassoio posteriore)",
    type_laser: "Laser (uscita superiore)", type_office: "Multifunzione da ufficio",
    cartridge_style: "Stile delle cartucce", style_cartridges: "Cartucce", style_bars: "Barre", style_inside: "Dentro la stampante", cartridge_rows: "Righe di cartucce", rows_auto: "Automatico",
    show_supplies: "Mostra le cartucce",
    show_message: "Mostra il messaggio della stampante (inceppamento, coperchio aperto\u2026)",
    show_power: "Mostra la presa e il suo consumo",
    alerts: "Avviso di consumabile in esaurimento", alerts_auto: "Solo se il consumabile non \u00e8 elencato", alerts_always: "Sempre", alerts_never: "Mai",
    low_threshold: "Soglia di cartuccia scarica (%)",
    printing_watts: "Watt oltre i quali la stampante risulta in stampa (0 = disattivato)",
    plug_on: "Accendi", plug_off: "Spegni", web_btn: "Web", print_btn: "Prova", refresh_btn: "Aggiorna",
    section_look: "Aspetto", section_advanced: "Avanzate",
  },
  nl: {
    printing: "Bezig met afdrukken\u2026", idle: "Gereed", sleep: "Slaapstand", stopped: "Gestopt", warning: "Aandacht nodig",
    offline: "Offline", unknown: "Onbekende status",
    last_reading: "Laatste meting {when}",
    low: "Laag", alert_low: "Cartridge bijna leeg", alert_part: "Slijtdeel bijna op",
    pages: "pagina's", pages_bw: "Z/W", pages_color: "kleur",
    fn_print: "Afgedrukt", fn_scan: "Gescand", fn_copy: "Gekopieerd", fn_fax: "Fax",
    show_parts: "Drum, fuser en andere slijtdelen tonen", show_counters: "Paginatellers tonen", more_info: "Entiteit openen bij tik op een waarde",
    paper_entity: "Sensor van de papierlade",
    supplies: "Verbruiksartikelen", toner: "Toner", ink: "Inkt",
    c_black: "Zwart", c_cyan: "Cyaan", c_magenta: "Magenta", c_yellow: "Geel",
    c_grey: "Grijs", c_photo: "Fotozwart", c_light_cyan: "Lichtcyaan",
    c_light_magenta: "Lichtmagenta", c_color: "Kleur",
    c_photo_cyan: "Fotocyaan", c_photo_magenta: "Fotomagenta", c_light_grey: "Lichtgrijs",
    c_matte_black: "Matzwart", c_light_black: "Lichtzwart", c_light_light_black: "Zeer lichtzwart", c_pigment: "Pigmentzwart",
    entity: "Printerentiteit (verplicht)",
    power_entity: "Vermogenssensor (W)",
    plug_entity: "Stopcontact van de printer (switch)",
    print_entity: "Knop of script voor testafdruk",
    refresh_entity: "Knop of script om te verversen",
    web_url: "URL van de webinterface (auto = van de printer)",
    cartridges_hint: "Cartridges, \u00e9\u00e9n entiteit per regel (leeg = automatisch)",
    p_waste: "Resttonerbak", p_drum: "Drum", p_belt: "Riem", p_fuser: "Fuser", p_laser: "Lasereenheid",
    p_feed_kit: "Invoerkit", p_transfer: "Transfereenheid", p_maintenance: "Onderhoudskit", p_developer: "Ontwikkelaar", p_imaging: "Beeldeenheid",
    cartridge_order: "Volgorde cartridges", order_color: "Op kleur", order_level: "Leegste eerst",
    counters_hint: "Tellers, \u00e9\u00e9n entiteit per regel (leeg = automatisch)",
    counters_align: "Uitlijning van de tellers", align_left: "Links", align_center: "Gecentreerd",
    name_position: "Positie van de naam", pos_below: "Onder de afbeelding", pos_top: "Bovenaan, naast het stopcontact",
    cartridge_position: "Positie van de cartridges", cart_below: "Onder de afbeelding", cart_above: "Boven de afbeelding", cart_left: "Links van de afbeelding", cart_right: "Rechts van de afbeelding", cart_overlay: "Op de afbeelding", image_size: "Grootte van de afbeelding (px of %)", overlay_x: "Horizontale positie op de afbeelding (%)", overlay_y: "Verticale positie op de afbeelding (%)",
    hide_counters: "Te verbergen tellers",
    extras_hint: "Extra entiteiten, \u00e9\u00e9n per regel (onder de status)",
    shop_url: "Waar cartridges kopen, {ref} is het printermodel",
    shop_tip: "Cartridges bestellen",
    name: "Naam", compact: "Indeling", compact_off: "Volledig", compact_icon: "Compact (pictogram)", compact_side: "Compact (tekening ernaast)",
    language: "Taal", language_auto: "Home Assistant volgen",
    image: "Foto van uw printer (URL of /local/... pad)", printer_type: "Type printer", type_mfp: "All-in-one (met scanner)", type_inkjet: "Inkjet (invoer achter)",
    type_laser: "Laser (uitvoer boven)", type_office: "Kantoormultifunctional",
    cartridge_style: "Cartridgestijl", style_cartridges: "Cartridges", style_bars: "Balken", style_inside: "In de printer", cartridge_rows: "Rijen cartridges", rows_auto: "Automatisch",
    show_supplies: "Cartridges tonen",
    show_message: "Printerbericht tonen (papierstoring, klep open\u2026)",
    show_power: "Stopcontact en verbruik tonen",
    alerts: "Waarschuwing bijna leeg", alerts_auto: "Alleen als het verbruiksartikel niet in de lijst staat", alerts_always: "Altijd", alerts_never: "Nooit",
    low_threshold: "Drempel voor bijna lege cartridge (%)",
    printing_watts: "Watt waarboven de printer als afdrukkend telt (0 = uit)",
    plug_on: "Aan", plug_off: "Uit", web_btn: "Web", print_btn: "Testafdruk", refresh_btn: "Verversen",
    section_look: "Weergave", section_advanced: "Geavanceerd",
  },
  pt: {
    printing: "A imprimir\u2026", idle: "Pronta", sleep: "Suspensa", stopped: "Parada", warning: "Requer aten\u00e7\u00e3o",
    offline: "Offline", unknown: "Estado desconhecido",
    last_reading: "\u00daltima leitura {when}",
    low: "Baixo", alert_low: "Cartucho quase vazio", alert_part: "Pe\u00e7a de desgaste no fim",
    pages: "p\u00e1ginas", pages_bw: "P/B", pages_color: "cor",
    fn_print: "Impress\u00e3o", fn_scan: "Digitaliza\u00e7\u00e3o", fn_copy: "C\u00f3pia", fn_fax: "Fax",
    show_parts: "Mostrar o tambor, o fusor e outras pe\u00e7as de desgaste", show_counters: "Mostrar os contadores de p\u00e1ginas", more_info: "Abrir a entidade ao tocar num valor",
    paper_entity: "Sensor do tabuleiro de papel",
    supplies: "Consum\u00edveis", toner: "Toner", ink: "Tinta",
    c_black: "Preto", c_cyan: "Ciano", c_magenta: "Magenta", c_yellow: "Amarelo",
    c_grey: "Cinzento", c_photo: "Preto foto", c_light_cyan: "Ciano claro",
    c_light_magenta: "Magenta claro", c_color: "Cor",
    c_photo_cyan: "Ciano foto", c_photo_magenta: "Magenta foto", c_light_grey: "Cinzento claro",
    c_matte_black: "Preto mate", c_light_black: "Preto claro", c_light_light_black: "Preto muito claro", c_pigment: "Preto pigmento",
    entity: "Entidade da impressora (obrigat\u00f3ria)",
    power_entity: "Sensor de pot\u00eancia (W)",
    plug_entity: "Tomada da impressora (switch)",
    print_entity: "Bot\u00e3o ou script de impress\u00e3o de teste",
    refresh_entity: "Bot\u00e3o ou script de atualiza\u00e7\u00e3o",
    web_url: "URL da interface web (auto = a partir da impressora)",
    cartridges_hint: "Cartuchos, uma entidade por linha (vazio = autom\u00e1tico)",
    p_waste: "Dep\u00f3sito de res\u00edduos", p_drum: "Tambor", p_belt: "Correia", p_fuser: "Fusor", p_laser: "Unidade laser",
    p_feed_kit: "Kit de alimenta\u00e7\u00e3o", p_transfer: "Unidade de transfer\u00eancia", p_maintenance: "Kit de manuten\u00e7\u00e3o", p_developer: "Revelador", p_imaging: "Unidade de imagem",
    cartridge_order: "Ordem dos cartuchos", order_color: "Por cor", order_level: "Os mais vazios primeiro",
    counters_hint: "Contadores, uma entidade por linha (vazio = autom\u00e1tico)",
    counters_align: "Alinhamento dos contadores", align_left: "\u00c0 esquerda", align_center: "Centrados",
    name_position: "Posi\u00e7\u00e3o do nome", pos_below: "Abaixo da ilustra\u00e7\u00e3o", pos_top: "No topo, ao lado da tomada",
    cartridge_position: "Posi\u00e7\u00e3o dos cartuchos", cart_below: "Abaixo da imagem", cart_above: "Acima da imagem", cart_left: "\u00c0 esquerda da imagem", cart_right: "\u00c0 direita da imagem", cart_overlay: "Sobre a imagem", image_size: "Tamanho da imagem (px ou %)", overlay_x: "Posi\u00e7\u00e3o horizontal sobre a imagem (%)", overlay_y: "Posi\u00e7\u00e3o vertical sobre a imagem (%)",
    hide_counters: "Contadores a ocultar",
    extras_hint: "Entidades adicionais, uma por linha (abaixo do estado)",
    shop_url: "Onde comprar tinteiros, {ref} \u00e9 o modelo da impressora",
    shop_tip: "Encomendar tinteiros",
    name: "Nome", compact: "Disposi\u00e7\u00e3o", compact_off: "Completa", compact_icon: "Compacta (\u00edcone)", compact_side: "Compacta (desenho ao lado)",
    language: "Idioma", language_auto: "Seguir o Home Assistant",
    image: "Foto da sua impressora (URL ou caminho /local/...)", printer_type: "Tipo de impressora", type_mfp: "Multifun\u00e7\u00f5es (com scanner)", type_inkjet: "Jato de tinta (alimenta\u00e7\u00e3o traseira)",
    type_laser: "Laser (sa\u00edda superior)", type_office: "Multifun\u00e7\u00f5es de escrit\u00f3rio",
    cartridge_style: "Estilo dos cartuchos", style_cartridges: "Cartuchos", style_bars: "Barras", style_inside: "Dentro da impressora", cartridge_rows: "Linhas de cartuchos", rows_auto: "Autom\u00e1tico",
    show_supplies: "Mostrar os cartuchos",
    show_message: "Mostrar a mensagem da impressora (encravamento, tampa aberta\u2026)",
    show_power: "Mostrar a tomada e o seu consumo",
    alerts: "Aviso de consum\u00edvel quase no fim", alerts_auto: "Apenas se o consum\u00edvel n\u00e3o estiver na lista", alerts_always: "Sempre", alerts_never: "Nunca",
    low_threshold: "Limiar de cartucho baixo (%)",
    printing_watts: "Watts acima dos quais a impressora conta como a imprimir (0 = desligado)",
    plug_on: "Ligar", plug_off: "Desligar", web_btn: "Web", print_btn: "Teste", refresh_btn: "Atualizar",
    section_look: "Apar\u00eancia", section_advanced: "Avan\u00e7ado",
  },
  sv: {
    printing: "Skriver ut\u2026", idle: "Redo", sleep: "Vilol\u00e4ge", stopped: "Stoppad", warning: "Kr\u00e4ver \u00e5tg\u00e4rd",
    offline: "Offline", unknown: "Ok\u00e4nt tillst\u00e5nd",
    last_reading: "Senaste m\u00e4tning {when}",
    low: "L\u00e5g", alert_low: "Patron n\u00e4stan tom", alert_part: "Slitdel n\u00e4stan slut",
    pages: "sidor", pages_bw: "S/V", pages_color: "f\u00e4rg",
    fn_print: "Utskrift", fn_scan: "Skanning", fn_copy: "Kopiering", fn_fax: "Fax",
    show_parts: "Visa trumma, fixeringsenhet och andra slitdelar", show_counters: "Visa sidr\u00e4knarna", more_info: "\u00d6ppna entiteten n\u00e4r ett v\u00e4rde trycks",
    paper_entity: "Sensor f\u00f6r pappersfacket",
    supplies: "F\u00f6rbrukningsmaterial", toner: "Toner", ink: "Bl\u00e4ck",
    c_black: "Svart", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Gul",
    c_grey: "Gr\u00e5", c_photo: "Fotosvart", c_light_cyan: "Ljus cyan",
    c_light_magenta: "Ljus magenta", c_color: "F\u00e4rg",
    c_photo_cyan: "Fotocyan", c_photo_magenta: "Fotomagenta", c_light_grey: "Ljusgr\u00e5",
    c_matte_black: "Mattsvart", c_light_black: "Ljussvart", c_light_light_black: "Mycket ljussvart", c_pigment: "Pigmentsvart",
    entity: "Skrivarens entitet (obligatorisk)",
    power_entity: "Effektsensor (W)",
    plug_entity: "Skrivarens uttag (switch)",
    print_entity: "Knapp eller skript f\u00f6r testutskrift",
    refresh_entity: "Knapp eller skript f\u00f6r uppdatering",
    web_url: "Webbgr\u00e4nssnittets URL (auto = fr\u00e5n skrivaren)",
    cartridges_hint: "Patroner, en entitet per rad (tomt = automatiskt)",
    p_waste: "Spilltonerbeh\u00e5llare", p_drum: "Trumma", p_belt: "Band", p_fuser: "Fixeringsenhet", p_laser: "Laserenhet",
    p_feed_kit: "Matarsats", p_transfer: "\u00d6verf\u00f6ringsenhet", p_maintenance: "Underh\u00e5llssats", p_developer: "Framkallare", p_imaging: "Bildenhet",
    cartridge_order: "Patronordning", order_color: "Efter f\u00e4rg", order_level: "Tommast f\u00f6rst",
    counters_hint: "R\u00e4knare, en entitet per rad (tomt = automatiskt)",
    counters_align: "R\u00e4knarnas justering", align_left: "V\u00e4nster", align_center: "Centrerade",
    name_position: "Namnets placering", pos_below: "Under bilden", pos_top: "\u00d6verst, bredvid uttaget",
    cartridge_position: "Patronernas placering", cart_below: "Under bilden", cart_above: "Ovanf\u00f6r bilden", cart_left: "Till v\u00e4nster om bilden", cart_right: "Till h\u00f6ger om bilden", cart_overlay: "P\u00e5 bilden", image_size: "Bildstorlek (px eller %)", overlay_x: "Horisontell position p\u00e5 bilden (%)", overlay_y: "Vertikal position p\u00e5 bilden (%)",
    hide_counters: "R\u00e4knare att d\u00f6lja",
    extras_hint: "Extra entiteter, en per rad (under statusen)",
    shop_url: "Var patroner k\u00f6ps, {ref} \u00e4r skrivarmodellen",
    shop_tip: "Best\u00e4ll patroner",
    name: "Namn", compact: "Layout", compact_off: "Fullst\u00e4ndig", compact_icon: "Kompakt (ikon)", compact_side: "Kompakt (bild vid sidan)",
    language: "Spr\u00e5k", language_auto: "F\u00f6lj Home Assistant",
    image: "Foto p\u00e5 din skrivare (URL eller /local/... s\u00f6kv\u00e4g)", printer_type: "Skrivartyp", type_mfp: "Allt-i-ett (med skanner)", type_inkjet: "Bl\u00e4ckstr\u00e5le (bakre inmatning)",
    type_laser: "Laser (utmatning upptill)", type_office: "Kontorsmultifunktion",
    cartridge_style: "Patronstil", style_cartridges: "Patroner", style_bars: "Staplar", style_inside: "Inuti skrivaren", cartridge_rows: "Patronrader", rows_auto: "Automatiskt",
    show_supplies: "Visa patronerna",
    show_message: "Visa skrivarens meddelande (pappersstopp, lucka \u00f6ppen\u2026)",
    show_power: "Visa uttaget och dess f\u00f6rbrukning",
    alerts: "Varning f\u00f6r l\u00e5g niv\u00e5", alerts_auto: "Bara om f\u00f6rbrukningsmaterialet inte listas", alerts_always: "Alltid", alerts_never: "Aldrig",
    low_threshold: "Gr\u00e4ns f\u00f6r l\u00e5g patron (%)",
    printing_watts: "Watt \u00f6ver vilka skrivaren r\u00e4knas som utskrivande (0 = av)",
    plug_on: "P\u00e5", plug_off: "Av", web_btn: "Webb", print_btn: "Testutskrift", refresh_btn: "Uppdatera",
    section_look: "Utseende", section_advanced: "Avancerat",
  },
  no: {
    printing: "Skriver ut\u2026", idle: "Klar", sleep: "Hvilemodus", stopped: "Stoppet", warning: "Krever tilsyn",
    offline: "Frakoblet", unknown: "Ukjent tilstand",
    last_reading: "Siste m\u00e5ling {when}",
    low: "Lav", alert_low: "Patron nesten tom", alert_part: "Slitedel nesten oppbrukt",
    pages: "sider", pages_bw: "S/H", pages_color: "farge",
    fn_print: "Utskrift", fn_scan: "Skanning", fn_copy: "Kopiering", fn_fax: "Faks",
    show_parts: "Vis trommel, fikseringsenhet og andre slitedeler", show_counters: "Vis sidetellerne", more_info: "\u00c5pne entiteten n\u00e5r en verdi trykkes",
    paper_entity: "Sensor for papirskuffen",
    supplies: "Forbruksmateriell", toner: "Toner", ink: "Blekk",
    c_black: "Svart", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Gul",
    c_grey: "Gr\u00e5", c_photo: "Fotosvart", c_light_cyan: "Lys cyan",
    c_light_magenta: "Lys magenta", c_color: "Farge",
    c_photo_cyan: "Fotocyan", c_photo_magenta: "Fotomagenta", c_light_grey: "Lysegr\u00e5",
    c_matte_black: "Mattsvart", c_light_black: "Lyssvart", c_light_light_black: "Sv\u00e6rt lyssvart", c_pigment: "Pigmentsvart",
    entity: "Skriverens entitet (p\u00e5krevd)",
    power_entity: "Effektsensor (W)",
    plug_entity: "Skriverens stikkontakt (switch)",
    print_entity: "Knapp eller skript for testutskrift",
    refresh_entity: "Knapp eller skript for oppdatering",
    web_url: "URL til nettgrensesnittet (auto = fra skriveren)",
    cartridges_hint: "Patroner, \u00e9n entitet per linje (tom = automatisk)",
    p_waste: "Spilltonerbeholder", p_drum: "Trommel", p_belt: "Belte", p_fuser: "Fikseringsenhet", p_laser: "Laserenhet",
    p_feed_kit: "Matesett", p_transfer: "Overf\u00f8ringsenhet", p_maintenance: "Vedlikeholdssett", p_developer: "Fremkaller", p_imaging: "Bildeenhet",
    cartridge_order: "Patronrekkef\u00f8lge", order_color: "Etter farge", order_level: "Tommest f\u00f8rst",
    counters_hint: "Tellere, \u00e9n entitet per linje (tom = automatisk)",
    counters_align: "Justering av tellere", align_left: "Venstre", align_center: "Sentrert",
    name_position: "Navnets plassering", pos_below: "Under illustrasjonen", pos_top: "\u00d8verst, ved siden av stikkontakten",
    cartridge_position: "Patronenes plassering", cart_below: "Under bildet", cart_above: "Over bildet", cart_left: "Til venstre for bildet", cart_right: "Til h\u00f8yre for bildet", cart_overlay: "P\u00e5 bildet", image_size: "Bildest\u00f8rrelse (px eller %)", overlay_x: "Vannrett posisjon p\u00e5 bildet (%)", overlay_y: "Loddrett posisjon p\u00e5 bildet (%)",
    hide_counters: "Tellere som skal skjules",
    extras_hint: "Ekstra entiteter, \u00e9n per linje (under statusen)",
    shop_url: "Hvor patroner kj\u00f8pes, {ref} er skrivermodellen",
    shop_tip: "Bestill patroner",
    name: "Navn", compact: "Oppsett", compact_off: "Fullstendig", compact_icon: "Kompakt (ikon)", compact_side: "Kompakt (tegning ved siden)",
    language: "Spr\u00e5k", language_auto: "F\u00f8lg Home Assistant",
    image: "Bilde av skriveren din (URL eller /local/... bane)", printer_type: "Skrivertype", type_mfp: "Alt-i-ett (med skanner)", type_inkjet: "Blekk (bakre mating)",
    type_laser: "Laser (utmating p\u00e5 toppen)", type_office: "Kontormultifunksjon",
    cartridge_style: "Patronstil", style_cartridges: "Patroner", style_bars: "S\u00f8yler", style_inside: "Inni skriveren", cartridge_rows: "Patronrader", rows_auto: "Automatisk",
    show_supplies: "Vis patronene",
    show_message: "Vis skriverens melding (papirstopp, deksel \u00e5pent\u2026)",
    show_power: "Vis stikkontakten og forbruket",
    alerts: "Varsel om lavt niv\u00e5", alerts_auto: "Bare hvis forbruksmateriellet ikke er listet", alerts_always: "Alltid", alerts_never: "Aldri",
    low_threshold: "Grense for lav patron (%)",
    printing_watts: "Watt over dette regnes skriveren som utskrivende (0 = av)",
    plug_on: "P\u00e5", plug_off: "Av", web_btn: "Web", print_btn: "Testutskrift", refresh_btn: "Oppdater",
    section_look: "Utseende", section_advanced: "Avansert",
  },
  da: {
    printing: "Udskriver\u2026", idle: "Klar", sleep: "Dvale", stopped: "Stoppet", warning: "Kr\u00e6ver opm\u00e6rksomhed",
    offline: "Offline", unknown: "Ukendt tilstand",
    last_reading: "Seneste m\u00e5ling {when}",
    low: "Lav", alert_low: "Patron n\u00e6sten tom", alert_part: "Sliddel n\u00e6sten opbrugt",
    pages: "sider", pages_bw: "S/H", pages_color: "farve",
    fn_print: "Udskrift", fn_scan: "Scanning", fn_copy: "Kopiering", fn_fax: "Fax",
    show_parts: "Vis tromle, fikseringsenhed og andre sliddele", show_counters: "Vis sidet\u00e6llerne", more_info: "\u00c5bn entiteten n\u00e5r en v\u00e6rdi trykkes",
    paper_entity: "Sensor for papirbakken",
    supplies: "Forbrugsstoffer", toner: "Toner", ink: "Bl\u00e6k",
    c_black: "Sort", c_cyan: "Cyan", c_magenta: "Magenta", c_yellow: "Gul",
    c_grey: "Gr\u00e5", c_photo: "Fotosort", c_light_cyan: "Lys cyan",
    c_light_magenta: "Lys magenta", c_color: "Farve",
    c_photo_cyan: "Fotocyan", c_photo_magenta: "Fotomagenta", c_light_grey: "Lysegr\u00e5",
    c_matte_black: "Matsort", c_light_black: "Lyssort", c_light_light_black: "Meget lyssort", c_pigment: "Pigmentsort",
    entity: "Printerens entitet (p\u00e5kr\u00e6vet)",
    power_entity: "Effektsensor (W)",
    plug_entity: "Printerens stikkontakt (switch)",
    print_entity: "Knap eller script til testudskrift",
    refresh_entity: "Knap eller script til opdatering",
    web_url: "URL til webgr\u00e6nsefladen (auto = fra printeren)",
    cartridges_hint: "Patroner, \u00e9n entitet pr. linje (tom = automatisk)",
    p_waste: "Spildtonerbeholder", p_drum: "Tromle", p_belt: "B\u00e6lte", p_fuser: "Fikseringsenhed", p_laser: "Laserenhed",
    p_feed_kit: "Fremf\u00f8ringss\u00e6t", p_transfer: "Overf\u00f8ringsenhed", p_maintenance: "Vedligeholdelsess\u00e6t", p_developer: "Fremkalder", p_imaging: "Billedenhed",
    cartridge_order: "Patronr\u00e6kkef\u00f8lge", order_color: "Efter farve", order_level: "Tommest f\u00f8rst",
    counters_hint: "T\u00e6llere, \u00e9n entitet pr. linje (tom = automatisk)",
    counters_align: "Justering af t\u00e6llere", align_left: "Venstre", align_center: "Centreret",
    name_position: "Navnets placering", pos_below: "Under illustrationen", pos_top: "\u00d8verst, ved siden af stikkontakten",
    cartridge_position: "Patronernes placering", cart_below: "Under billedet", cart_above: "Over billedet", cart_left: "Til venstre for billedet", cart_right: "Til h\u00f8jre for billedet", cart_overlay: "P\u00e5 billedet", image_size: "Billedst\u00f8rrelse (px eller %)", overlay_x: "Vandret position p\u00e5 billedet (%)", overlay_y: "Lodret position p\u00e5 billedet (%)",
    hide_counters: "T\u00e6llere der skal skjules",
    extras_hint: "Ekstra entiteter, \u00e9n pr. linje (under status)",
    shop_url: "Hvor patroner k\u00f8bes, {ref} er printermodellen",
    shop_tip: "Bestil patroner",
    name: "Navn", compact: "Layout", compact_off: "Fuld", compact_icon: "Kompakt (ikon)", compact_side: "Kompakt (tegning ved siden)",
    language: "Sprog", language_auto: "F\u00f8lg Home Assistant",
    image: "Foto af din printer (URL eller /local/... sti)", printer_type: "Printertype", type_mfp: "Alt-i-en (med scanner)", type_inkjet: "Bl\u00e6k (bagerste indf\u00f8ring)",
    type_laser: "Laser (udskrift foroven)", type_office: "Kontormultifunktion",
    cartridge_style: "Patronstil", style_cartridges: "Patroner", style_bars: "Bj\u00e6lker", style_inside: "Inde i printeren", cartridge_rows: "Patronr\u00e6kker", rows_auto: "Automatisk",
    show_supplies: "Vis patronerne",
    show_message: "Vis printerens meddelelse (papirstop, l\u00e5ge \u00e5ben\u2026)",
    show_power: "Vis stikkontakten og forbruget",
    alerts: "Advarsel om lavt niveau", alerts_auto: "Kun hvis forbrugsstoffet ikke er p\u00e5 listen", alerts_always: "Altid", alerts_never: "Aldrig",
    low_threshold: "Gr\u00e6nse for lav patron (%)",
    printing_watts: "Watt over hvilke printeren t\u00e6ller som udskrivende (0 = fra)",
    plug_on: "T\u00e6nd", plug_off: "Sluk", web_btn: "Web", print_btn: "Testudskrift", refresh_btn: "Opdater",
    section_look: "Udseende", section_advanced: "Avanceret",
  },
  pl: {
    printing: "Drukowanie\u2026", idle: "Gotowa", sleep: "U\u015bpienie", stopped: "Zatrzymana", warning: "Wymaga uwagi",
    offline: "Offline", unknown: "Nieznany stan",
    last_reading: "Ostatni odczyt {when}",
    low: "Niski", alert_low: "Ko\u0144czy si\u0119 tusz", alert_part: "Cz\u0119\u015b\u0107 eksploatacyjna na wyczerpaniu",
    pages: "stron", pages_bw: "Cz/B", pages_color: "kolor",
    fn_print: "Wydruk", fn_scan: "Skanowanie", fn_copy: "Kopiowanie", fn_fax: "Faks",
    show_parts: "Poka\u017c b\u0119ben, utrwalacz i inne cz\u0119\u015bci eksploatacyjne", show_counters: "Poka\u017c liczniki stron", more_info: "Otw\u00f3rz encj\u0119 po klikni\u0119ciu warto\u015bci",
    paper_entity: "Czujnik podajnika papieru",
    supplies: "Materia\u0142y eksploatacyjne", toner: "Toner", ink: "Tusz",
    c_black: "Czarny", c_cyan: "Cyjan", c_magenta: "Magenta", c_yellow: "\u017b\u00f3\u0142ty",
    c_grey: "Szary", c_photo: "Czarny foto", c_light_cyan: "Jasny cyjan",
    c_light_magenta: "Jasna magenta", c_color: "Kolor",
    c_photo_cyan: "Cyjan foto", c_photo_magenta: "Magenta foto", c_light_grey: "Jasnoszary",
    c_matte_black: "Czarny matowy", c_light_black: "Jasny czarny", c_light_light_black: "Bardzo jasny czarny", c_pigment: "Czarny pigmentowy",
    entity: "Encja drukarki (wymagana)",
    power_entity: "Czujnik mocy (W)",
    plug_entity: "Gniazdko drukarki (switch)",
    print_entity: "Przycisk lub skrypt wydruku testowego",
    refresh_entity: "Przycisk lub skrypt od\u015bwie\u017cania",
    web_url: "Adres URL interfejsu WWW (auto = z drukarki)",
    cartridges_hint: "Kartrid\u017ce, jedna encja na wiersz (puste = automatycznie)",
    p_waste: "Pojemnik na zu\u017cyty toner", p_drum: "B\u0119ben", p_belt: "Pas transferowy", p_fuser: "Utrwalacz", p_laser: "Modu\u0142 lasera",
    p_feed_kit: "Zestaw podajnika", p_transfer: "Modu\u0142 transferu", p_maintenance: "Zestaw konserwacyjny", p_developer: "Wywo\u0142ywacz", p_imaging: "Modu\u0142 obrazowania",
    cartridge_order: "Kolejno\u015b\u0107 kartrid\u017cy", order_color: "Wed\u0142ug koloru", order_level: "Najpierw najbardziej puste",
    counters_hint: "Liczniki, jedna encja na wiersz (puste = automatycznie)",
    counters_align: "Wyr\u00f3wnanie licznik\u00f3w", align_left: "Do lewej", align_center: "Wy\u015brodkowane",
    name_position: "Pozycja nazwy", pos_below: "Pod ilustracj\u0105", pos_top: "U g\u00f3ry, obok gniazdka",
    cartridge_position: "Po\u0142o\u017cenie kartrid\u017cy", cart_below: "Pod obrazem", cart_above: "Nad obrazem", cart_left: "Po lewej stronie obrazu", cart_right: "Po prawej stronie obrazu", cart_overlay: "Na obrazie", image_size: "Rozmiar obrazu (px lub %)", overlay_x: "Po\u0142o\u017cenie w poziomie na obrazie (%)", overlay_y: "Po\u0142o\u017cenie w pionie na obrazie (%)",
    hide_counters: "Liczniki do ukrycia",
    extras_hint: "Dodatkowe encje, jedna w wierszu (pod stanem)",
    shop_url: "Gdzie kupi\u0107 kartrid\u017ce, {ref} to model drukarki",
    shop_tip: "Zam\u00f3w kartrid\u017ce",
    name: "Nazwa", compact: "Uk\u0142ad", compact_off: "Pe\u0142ny", compact_icon: "Kompaktowy (ikona)", compact_side: "Kompaktowy (rysunek z boku)",
    language: "J\u0119zyk", language_auto: "Zgodnie z Home Assistant",
    image: "Zdj\u0119cie drukarki (URL lub \u015bcie\u017cka /local/...)", printer_type: "Typ drukarki", type_mfp: "Urz\u0105dzenie wielofunkcyjne (ze skanerem)", type_inkjet: "Atramentowa (podajnik z ty\u0142u)",
    type_laser: "Laserowa (wyj\u015bcie u g\u00f3ry)", type_office: "Biurowe urz\u0105dzenie wielofunkcyjne",
    cartridge_style: "Styl kartrid\u017cy", style_cartridges: "Kartrid\u017ce", style_bars: "S\u0142upki", style_inside: "Wewn\u0105trz drukarki", cartridge_rows: "Rz\u0119dy kartrid\u017cy", rows_auto: "Automatycznie",
    show_supplies: "Poka\u017c kartrid\u017ce",
    show_message: "Poka\u017c komunikat drukarki (zaci\u0119cie, otwarta pokrywa\u2026)",
    show_power: "Poka\u017c gniazdko i jego pob\u00f3r",
    alerts: "Ostrze\u017cenie o niskim poziomie", alerts_auto: "Tylko gdy materia\u0142 nie jest na li\u015bcie", alerts_always: "Zawsze", alerts_never: "Nigdy",
    low_threshold: "Pr\u00f3g niskiego poziomu (%)",
    printing_watts: "Waty, powy\u017cej kt\u00f3rych drukarka liczy si\u0119 jako drukuj\u0105ca (0 = wy\u0142\u0105czone)",
    plug_on: "W\u0142\u0105cz", plug_off: "Wy\u0142\u0105cz", web_btn: "WWW", print_btn: "Wydruk testowy", refresh_btn: "Od\u015bwie\u017c",
    section_look: "Wygl\u0105d", section_advanced: "Zaawansowane",
  },
  ru: {
    printing: "\u041f\u0435\u0447\u0430\u0442\u044c\u2026", idle: "\u0413\u043e\u0442\u043e\u0432", sleep: "\u0421\u043f\u044f\u0449\u0438\u0439 \u0440\u0435\u0436\u0438\u043c", stopped: "\u041e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d", warning: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u044f",
    offline: "\u041d\u0435 \u0432 \u0441\u0435\u0442\u0438", unknown: "\u041d\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043d\u043e\u0435 \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435",
    last_reading: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0435 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435 {when}",
    low: "\u041c\u0430\u043b\u043e", alert_low: "\u041a\u0430\u0440\u0442\u0440\u0438\u0434\u0436 \u0437\u0430\u043a\u0430\u043d\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f", alert_part: "\u0420\u0430\u0441\u0445\u043e\u0434\u043d\u0430\u044f \u0434\u0435\u0442\u0430\u043b\u044c \u043d\u0430 \u0438\u0441\u0445\u043e\u0434\u0435",
    pages: "\u0441\u0442\u0440\u0430\u043d\u0438\u0446", pages_bw: "\u0427/\u0411", pages_color: "\u0446\u0432\u0435\u0442",
    fn_print: "\u041f\u0435\u0447\u0430\u0442\u044c", fn_scan: "\u0421\u043a\u0430\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435", fn_copy: "\u041a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435", fn_fax: "\u0424\u0430\u043a\u0441",
    show_parts: "\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u0431\u0430\u0440\u0430\u0431\u0430\u043d, \u043f\u0435\u0447\u043a\u0443 \u0438 \u0434\u0440\u0443\u0433\u0438\u0435 \u0440\u0430\u0441\u0445\u043e\u0434\u043d\u044b\u0435 \u0434\u0435\u0442\u0430\u043b\u0438", show_counters: "\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u0438 \u0441\u0442\u0440\u0430\u043d\u0438\u0446", more_info: "\u041e\u0442\u043a\u0440\u044b\u0432\u0430\u0442\u044c \u043e\u0431\u044a\u0435\u043a\u0442 \u043f\u043e \u043d\u0430\u0436\u0430\u0442\u0438\u044e \u043d\u0430 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435",
    paper_entity: "\u0414\u0430\u0442\u0447\u0438\u043a \u043b\u043e\u0442\u043a\u0430 \u0431\u0443\u043c\u0430\u0433\u0438",
    supplies: "\u0420\u0430\u0441\u0445\u043e\u0434\u043d\u044b\u0435 \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b\u044b", toner: "\u0422\u043e\u043d\u0435\u0440", ink: "\u0427\u0435\u0440\u043d\u0438\u043b\u0430",
    c_black: "\u0427\u0451\u0440\u043d\u044b\u0439", c_cyan: "\u0413\u043e\u043b\u0443\u0431\u043e\u0439", c_magenta: "\u041f\u0443\u0440\u043f\u0443\u0440\u043d\u044b\u0439", c_yellow: "\u0416\u0451\u043b\u0442\u044b\u0439",
    c_grey: "\u0421\u0435\u0440\u044b\u0439", c_photo: "\u0424\u043e\u0442\u043e \u0447\u0451\u0440\u043d\u044b\u0439", c_light_cyan: "\u0421\u0432\u0435\u0442\u043b\u043e-\u0433\u043e\u043b\u0443\u0431\u043e\u0439",
    c_light_magenta: "\u0421\u0432\u0435\u0442\u043b\u043e-\u043f\u0443\u0440\u043f\u0443\u0440\u043d\u044b\u0439", c_color: "\u0426\u0432\u0435\u0442\u043d\u043e\u0439",
    c_photo_cyan: "\u0424\u043e\u0442\u043e \u0433\u043e\u043b\u0443\u0431\u043e\u0439", c_photo_magenta: "\u0424\u043e\u0442\u043e \u043f\u0443\u0440\u043f\u0443\u0440\u043d\u044b\u0439", c_light_grey: "\u0421\u0432\u0435\u0442\u043b\u043e-\u0441\u0435\u0440\u044b\u0439",
    c_matte_black: "\u041c\u0430\u0442\u043e\u0432\u044b\u0439 \u0447\u0451\u0440\u043d\u044b\u0439", c_light_black: "\u0421\u0432\u0435\u0442\u043b\u043e-\u0447\u0451\u0440\u043d\u044b\u0439", c_light_light_black: "\u041e\u0447\u0435\u043d\u044c \u0441\u0432\u0435\u0442\u043b\u044b\u0439 \u0447\u0451\u0440\u043d\u044b\u0439", c_pigment: "\u041f\u0438\u0433\u043c\u0435\u043d\u0442\u043d\u044b\u0439 \u0447\u0451\u0440\u043d\u044b\u0439",
    entity: "\u041e\u0431\u044a\u0435\u043a\u0442 \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430 (\u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e)",
    power_entity: "\u0414\u0430\u0442\u0447\u0438\u043a \u043c\u043e\u0449\u043d\u043e\u0441\u0442\u0438 (\u0412\u0442)",
    plug_entity: "\u0420\u043e\u0437\u0435\u0442\u043a\u0430 \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430 (switch)",
    print_entity: "\u041a\u043d\u043e\u043f\u043a\u0430 \u0438\u043b\u0438 \u0441\u043a\u0440\u0438\u043f\u0442 \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0439 \u043f\u0435\u0447\u0430\u0442\u0438",
    refresh_entity: "\u041a\u043d\u043e\u043f\u043a\u0430 \u0438\u043b\u0438 \u0441\u043a\u0440\u0438\u043f\u0442 \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f",
    web_url: "URL \u0432\u0435\u0431-\u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 (auto = \u043e\u0442 \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430)",
    cartridges_hint: "\u041a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438, \u043f\u043e \u043e\u0434\u043d\u043e\u043c\u0443 \u043e\u0431\u044a\u0435\u043a\u0442\u0443 \u0432 \u0441\u0442\u0440\u043e\u043a\u0435 (\u043f\u0443\u0441\u0442\u043e = \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438)",
    p_waste: "\u0411\u0443\u043d\u043a\u0435\u0440 \u043e\u0442\u0440\u0430\u0431\u043e\u0442\u0430\u043d\u043d\u043e\u0433\u043e \u0442\u043e\u043d\u0435\u0440\u0430", p_drum: "\u0411\u0430\u0440\u0430\u0431\u0430\u043d", p_belt: "\u0420\u0435\u043c\u0435\u043d\u044c \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0430", p_fuser: "\u0422\u0435\u0440\u043c\u043e\u0431\u043b\u043e\u043a", p_laser: "\u041b\u0430\u0437\u0435\u0440\u043d\u044b\u0439 \u0431\u043b\u043e\u043a",
    p_feed_kit: "\u041a\u043e\u043c\u043f\u043b\u0435\u043a\u0442 \u043f\u043e\u0434\u0430\u0447\u0438", p_transfer: "\u0411\u043b\u043e\u043a \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0430", p_maintenance: "\u041a\u043e\u043c\u043f\u043b\u0435\u043a\u0442 \u043e\u0431\u0441\u043b\u0443\u0436\u0438\u0432\u0430\u043d\u0438\u044f", p_developer: "\u0414\u0435\u0432\u0435\u043b\u043e\u043f\u0435\u0440", p_imaging: "\u0411\u043b\u043e\u043a \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f",
    cartridge_order: "\u041f\u043e\u0440\u044f\u0434\u043e\u043a \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0435\u0439", order_color: "\u041f\u043e \u0446\u0432\u0435\u0442\u0443", order_level: "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0441\u0430\u043c\u044b\u0435 \u043f\u0443\u0441\u0442\u044b\u0435",
    counters_hint: "\u0421\u0447\u0451\u0442\u0447\u0438\u043a\u0438, \u043e\u0434\u043d\u0430 \u0441\u0443\u0449\u043d\u043e\u0441\u0442\u044c \u043d\u0430 \u0441\u0442\u0440\u043e\u043a\u0443 (\u043f\u0443\u0441\u0442\u043e = \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438)",
    counters_align: "\u0412\u044b\u0440\u0430\u0432\u043d\u0438\u0432\u0430\u043d\u0438\u0435 \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u043e\u0432", align_left: "\u041f\u043e \u043b\u0435\u0432\u043e\u043c\u0443 \u043a\u0440\u0430\u044e", align_center: "\u041f\u043e \u0446\u0435\u043d\u0442\u0440\u0443",
    name_position: "\u041f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f", pos_below: "\u041f\u043e\u0434 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0435\u043c", pos_top: "\u0421\u0432\u0435\u0440\u0445\u0443, \u0440\u044f\u0434\u043e\u043c \u0441 \u0440\u043e\u0437\u0435\u0442\u043a\u043e\u0439",
    cartridge_position: "\u041f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0435\u0439", cart_below: "\u041f\u043e\u0434 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0435\u043c", cart_above: "\u041d\u0430\u0434 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0435\u043c", cart_left: "\u0421\u043b\u0435\u0432\u0430 \u043e\u0442 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f", cart_right: "\u0421\u043f\u0440\u0430\u0432\u0430 \u043e\u0442 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f", cart_overlay: "\u041d\u0430 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0438", image_size: "\u0420\u0430\u0437\u043c\u0435\u0440 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f (px \u0438\u043b\u0438 %)", overlay_x: "\u041f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u043f\u043e \u0433\u043e\u0440\u0438\u0437\u043e\u043d\u0442\u0430\u043b\u0438 \u043d\u0430 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0438 (%)", overlay_y: "\u041f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u043f\u043e \u0432\u0435\u0440\u0442\u0438\u043a\u0430\u043b\u0438 \u043d\u0430 \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0438 (%)",
    hide_counters: "\u0421\u043a\u0440\u044b\u0442\u044c \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u0438",
    extras_hint: "\u0414\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u043e\u0431\u044a\u0435\u043a\u0442\u044b, \u043f\u043e \u043e\u0434\u043d\u043e\u043c\u0443 \u0432 \u0441\u0442\u0440\u043e\u043a\u0435 (\u043f\u043e\u0434 \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435\u043c)",
    shop_url: "\u0413\u0434\u0435 \u043a\u0443\u043f\u0438\u0442\u044c \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438, {ref} \u2014 \u043c\u043e\u0434\u0435\u043b\u044c \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430",
    shop_tip: "\u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438",
    name: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435", compact: "\u041c\u0430\u043a\u0435\u0442", compact_off: "\u041f\u043e\u043b\u043d\u044b\u0439", compact_icon: "\u041a\u043e\u043c\u043f\u0430\u043a\u0442\u043d\u044b\u0439 (\u0437\u043d\u0430\u0447\u043e\u043a)", compact_side: "\u041a\u043e\u043c\u043f\u0430\u043a\u0442\u043d\u044b\u0439 (\u0440\u0438\u0441\u0443\u043d\u043e\u043a \u0441\u0431\u043e\u043a\u0443)",
    language: "\u042f\u0437\u044b\u043a", language_auto: "\u0421\u043b\u0435\u0434\u043e\u0432\u0430\u0442\u044c Home Assistant",
    image: "\u0424\u043e\u0442\u043e \u0432\u0430\u0448\u0435\u0433\u043e \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430 (URL \u0438\u043b\u0438 \u043f\u0443\u0442\u044c /local/...)", printer_type: "\u0422\u0438\u043f \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430", type_mfp: "\u041c\u0424\u0423 (\u0441\u043e \u0441\u043a\u0430\u043d\u0435\u0440\u043e\u043c)", type_inkjet: "\u0421\u0442\u0440\u0443\u0439\u043d\u044b\u0439 (\u0437\u0430\u0434\u043d\u044f\u044f \u043f\u043e\u0434\u0430\u0447\u0430)",
    type_laser: "\u041b\u0430\u0437\u0435\u0440\u043d\u044b\u0439 (\u0432\u044b\u0432\u043e\u0434 \u0441\u0432\u0435\u0440\u0445\u0443)", type_office: "\u041e\u0444\u0438\u0441\u043d\u043e\u0435 \u041c\u0424\u0423",
    cartridge_style: "\u0421\u0442\u0438\u043b\u044c \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0435\u0439", style_cartridges: "\u041a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438", style_bars: "\u041f\u043e\u043b\u043e\u0441\u044b", style_inside: "\u0412\u043d\u0443\u0442\u0440\u0438 \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430", cartridge_rows: "\u0420\u044f\u0434\u044b \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0435\u0439", rows_auto: "\u0410\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438",
    show_supplies: "\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u043a\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438",
    show_message: "\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u043f\u0440\u0438\u043d\u0442\u0435\u0440\u0430 (\u0437\u0430\u043c\u044f\u0442\u0438\u0435, \u043e\u0442\u043a\u0440\u044b\u0442\u0430 \u043a\u0440\u044b\u0448\u043a\u0430\u2026)",
    show_power: "\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u0440\u043e\u0437\u0435\u0442\u043a\u0443 \u0438 \u0435\u0451 \u043f\u043e\u0442\u0440\u0435\u0431\u043b\u0435\u043d\u0438\u0435",
    alerts: "\u041f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434\u0435\u043d\u0438\u0435 \u043e \u043d\u0438\u0437\u043a\u043e\u043c \u0443\u0440\u043e\u0432\u043d\u0435", alerts_auto: "\u0422\u043e\u043b\u044c\u043a\u043e \u0435\u0441\u043b\u0438 \u0440\u0430\u0441\u0445\u043e\u0434\u043d\u0438\u043a \u043d\u0435 \u0432 \u0441\u043f\u0438\u0441\u043a\u0435", alerts_always: "\u0412\u0441\u0435\u0433\u0434\u0430", alerts_never: "\u041d\u0438\u043a\u043e\u0433\u0434\u0430",
    low_threshold: "\u041f\u043e\u0440\u043e\u0433 \u043d\u0438\u0437\u043a\u043e\u0433\u043e \u0443\u0440\u043e\u0432\u043d\u044f (%)",
    printing_watts: "\u0412\u0430\u0442\u0442\u044b, \u0432\u044b\u0448\u0435 \u043a\u043e\u0442\u043e\u0440\u044b\u0445 \u043f\u0440\u0438\u043d\u0442\u0435\u0440 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u043f\u0435\u0447\u0430\u0442\u0430\u044e\u0449\u0438\u043c (0 = \u0432\u044b\u043a\u043b.)",
    plug_on: "\u0412\u043a\u043b.", plug_off: "\u0412\u044b\u043a\u043b.", web_btn: "\u0412\u0435\u0431", print_btn: "\u0422\u0435\u0441\u0442 \u043f\u0435\u0447\u0430\u0442\u0438", refresh_btn: "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c",
    section_look: "\u0412\u043d\u0435\u0448\u043d\u0438\u0439 \u0432\u0438\u0434", section_advanced: "\u0414\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u043e",
  },
  zh: {
    printing: "\u6253\u5370\u4e2d\u2026", idle: "\u5c31\u7eea", sleep: "\u7761\u7720", stopped: "\u5df2\u505c\u6b62", warning: "\u9700\u8981\u6ce8\u610f",
    offline: "\u79bb\u7ebf", unknown: "\u72b6\u6001\u672a\u77e5",
    last_reading: "\u6700\u540e\u4e00\u6b21\u8bfb\u6570 {when}",
    low: "\u4e0d\u8db3", alert_low: "\u58a8\u76d2\u5373\u5c06\u8017\u5c3d", alert_part: "\u8017\u6750\u90e8\u4ef6\u5373\u5c06\u8017\u5c3d",
    pages: "\u9875", pages_bw: "\u9ed1\u767d", pages_color: "\u5f69\u8272",
    fn_print: "\u6253\u5370", fn_scan: "\u626b\u63cf", fn_copy: "\u590d\u5370", fn_fax: "\u4f20\u771f",
    show_parts: "\u663e\u793a\u7852\u9f13\u3001\u5b9a\u5f71\u5355\u5143\u7b49\u8017\u6750\u90e8\u4ef6", show_counters: "\u663e\u793a\u9875\u6570\u8ba1\u6570\u5668", more_info: "\u70b9\u51fb\u6570\u503c\u65f6\u6253\u5f00\u5b9e\u4f53",
    paper_entity: "\u7eb8\u76d2\u4f20\u611f\u5668",
    supplies: "\u8017\u6750", toner: "\u78b3\u7c89", ink: "\u58a8\u6c34",
    c_black: "\u9ed1\u8272", c_cyan: "\u9752\u8272", c_magenta: "\u54c1\u7ea2", c_yellow: "\u9ec4\u8272",
    c_grey: "\u7070\u8272", c_photo: "\u7167\u7247\u9ed1", c_light_cyan: "\u6de1\u9752\u8272",
    c_light_magenta: "\u6de1\u54c1\u7ea2", c_color: "\u5f69\u8272",
    c_photo_cyan: "\u7167\u7247\u9752\u8272", c_photo_magenta: "\u7167\u7247\u54c1\u7ea2", c_light_grey: "\u6d45\u7070",
    c_matte_black: "\u4e9a\u5149\u9ed1", c_light_black: "\u6de1\u9ed1", c_light_light_black: "\u6781\u6de1\u9ed1", c_pigment: "\u989c\u6599\u9ed1",
    entity: "\u6253\u5370\u673a\u5b9e\u4f53\uff08\u5fc5\u586b\uff09",
    power_entity: "\u529f\u7387\u4f20\u611f\u5668\uff08W\uff09",
    plug_entity: "\u6253\u5370\u673a\u63d2\u5ea7\uff08switch\uff09",
    print_entity: "\u6d4b\u8bd5\u6253\u5370\u6309\u94ae\u6216\u811a\u672c",
    refresh_entity: "\u5237\u65b0\u6309\u94ae\u6216\u811a\u672c",
    web_url: "\u7f51\u9875\u754c\u9762\u5730\u5740\uff08auto = \u53d6\u81ea\u6253\u5370\u673a\uff09",
    cartridges_hint: "\u58a8\u76d2\uff0c\u6bcf\u884c\u4e00\u4e2a\u5b9e\u4f53\uff08\u7559\u7a7a = \u81ea\u52a8\u8bc6\u522b\uff09",
    p_waste: "\u5e9f\u7c89\u4ed3", p_drum: "\u7852\u9f13", p_belt: "\u8f6c\u5370\u5e26", p_fuser: "\u5b9a\u5f71\u5668", p_laser: "\u6fc0\u5149\u7ec4\u4ef6",
    p_feed_kit: "\u8fdb\u7eb8\u7ec4\u4ef6", p_transfer: "\u8f6c\u5370\u7ec4\u4ef6", p_maintenance: "\u7ef4\u62a4\u7ec4\u4ef6", p_developer: "\u663e\u5f71\u5242", p_imaging: "\u6210\u50cf\u7ec4\u4ef6",
    cartridge_order: "\u58a8\u76d2\u987a\u5e8f", order_color: "\u6309\u989c\u8272", order_level: "\u6700\u5c11\u7684\u6392\u5728\u524d\u9762",
    counters_hint: "\u8ba1\u6570\u5668\uff0c\u6bcf\u884c\u4e00\u4e2a\u5b9e\u4f53\uff08\u7559\u7a7a\u4e3a\u81ea\u52a8\uff09",
    counters_align: "\u8ba1\u6570\u5668\u5bf9\u9f50", align_left: "\u5de6\u5bf9\u9f50", align_center: "\u5c45\u4e2d",
    name_position: "\u540d\u79f0\u4f4d\u7f6e", pos_below: "\u56fe\u793a\u4e0b\u65b9", pos_top: "\u9876\u90e8\uff0c\u63d2\u5ea7\u65c1",
    cartridge_position: "\u58a8\u76d2\u4f4d\u7f6e", cart_below: "\u56fe\u7247\u4e0b\u65b9", cart_above: "\u56fe\u7247\u4e0a\u65b9", cart_left: "\u56fe\u7247\u5de6\u4fa7", cart_right: "\u56fe\u7247\u53f3\u4fa7", cart_overlay: "\u56fe\u7247\u4e0a", image_size: "\u56fe\u7247\u5927\u5c0f\uff08px \u6216 %\uff09", overlay_x: "\u5728\u56fe\u7247\u4e0a\u7684\u6c34\u5e73\u4f4d\u7f6e\uff08%\uff09", overlay_y: "\u5728\u56fe\u7247\u4e0a\u7684\u5782\u76f4\u4f4d\u7f6e\uff08%\uff09",
    hide_counters: "\u8981\u9690\u85cf\u7684\u8ba1\u6570\u5668",
    extras_hint: "\u989d\u5916\u5b9e\u4f53\uff0c\u6bcf\u884c\u4e00\u4e2a\uff08\u663e\u793a\u5728\u72b6\u6001\u4e0b\u65b9\uff09",
    shop_url: "\u5728\u54ea\u91cc\u8d2d\u4e70\u58a8\u76d2\uff0c{ref} \u4e3a\u6253\u5370\u673a\u578b\u53f7",
    shop_tip: "\u8ba2\u8d2d\u58a8\u76d2",
    name: "\u540d\u79f0", compact: "\u5e03\u5c40", compact_off: "\u5b8c\u6574", compact_icon: "\u7d27\u51d1\uff08\u56fe\u6807\uff09", compact_side: "\u7d27\u51d1\uff08\u56fe\u793a\u5728\u4fa7\uff09",
    language: "\u8bed\u8a00", language_auto: "\u8ddf\u968f Home Assistant",
    image: "\u6253\u5370\u673a\u7167\u7247\uff08URL \u6216 /local/... \u8def\u5f84\uff09", printer_type: "\u6253\u5370\u673a\u7c7b\u578b", type_mfp: "\u4e00\u4f53\u673a\uff08\u542b\u626b\u63cf\u4eea\uff09", type_inkjet: "\u55b7\u58a8\uff08\u540e\u8fdb\u7eb8\uff09",
    type_laser: "\u6fc0\u5149\uff08\u9876\u90e8\u51fa\u7eb8\uff09", type_office: "\u529e\u516c\u591a\u529f\u80fd\u4e00\u4f53\u673a",
    cartridge_style: "\u58a8\u76d2\u6837\u5f0f", style_cartridges: "\u58a8\u76d2", style_bars: "\u6761\u5f62", style_inside: "\u6253\u5370\u673a\u5185\u90e8", cartridge_rows: "\u58a8\u76d2\u884c\u6570", rows_auto: "\u81ea\u52a8",
    show_supplies: "\u663e\u793a\u58a8\u76d2",
    show_message: "\u663e\u793a\u6253\u5370\u673a\u6d88\u606f\uff08\u5361\u7eb8\u3001\u673a\u76d6\u6253\u5f00\u2026\uff09",
    show_power: "\u663e\u793a\u63d2\u5ea7\u53ca\u5176\u529f\u8017",
    alerts: "\u8017\u6750\u4e0d\u8db3\u63d0\u793a", alerts_auto: "\u4ec5\u5728\u672a\u5217\u51fa\u8017\u6750\u65f6", alerts_always: "\u59cb\u7ec8", alerts_never: "\u4ece\u4e0d",
    low_threshold: "\u58a8\u76d2\u4e0d\u8db3\u9608\u503c\uff08%\uff09",
    printing_watts: "\u8d85\u8fc7\u8be5\u74e6\u6570\u5373\u89c6\u4e3a\u6b63\u5728\u6253\u5370\uff080 = \u5173\u95ed\uff09",
    plug_on: "\u5f00\u542f", plug_off: "\u5173\u95ed", web_btn: "\u7f51\u9875", print_btn: "\u6d4b\u8bd5\u6253\u5370", refresh_btn: "\u5237\u65b0",
    section_look: "\u5916\u89c2", section_advanced: "\u9ad8\u7ea7",
  },
};

// Home Assistant reports Norwegian as nb / nn, never as no.
T.nb = T.no;
T.nn = T.no;

function lang(hass) {
  const l = String((hass && ((hass.locale && hass.locale.language) || hass.language)) || "en")
    .toLowerCase().split("-")[0];
  return T[l] ? l : "en";
}
function t(hass, key) {
  const l = lang(hass);
  return (T[l] && T[l][key]) || T.en[key] || key;
}

// French puts a space before a colon and the other languages do not. The space
// is a non-breaking one, or the colon ends up alone at the start of a line.
function colon(hass) {
  return lang(hass) === "fr" ? "\u00a0: " : ": ";
}

// A swatch lands in a style attribute and in SVG fill attributes. It comes
// from the card's own table, from an rgb_color attribute built out of bounded
// numbers, or from the configuration, where `var(--x)` passes a prefix test
// that says nothing about the rest. Keep what a colour is made of and drop
// what could close the attribute or append a second property.
function cssColor(v) {
  return escapeHtml(String(v === undefined || v === null ? "" : v).replace(/[^#\w(),.%\- ]/g, "").slice(0, 64));
}

// Each language names itself, so the list needs no translating.
const LANGUAGE_NAMES = {
  en: "English", fr: "Fran\u00e7ais", de: "Deutsch", es: "Espa\u00f1ol",
  it: "Italiano", nl: "Nederlands", pt: "Portugu\u00eas", sv: "Svenska",
  no: "Norsk", da: "Dansk", pl: "Polski", ru: "\u0420\u0443\u0441\u0441\u043a\u0438\u0439", zh: "\u4e2d\u6587",
};

// A card can be pinned to one language whatever Home Assistant is set to.
// Overriding the locale on a copy of hass leaves every t() call downstream
// working unchanged, and carries the choice to the dates as well.
function localizedHass(hass, cfg) {
  const want = cfg && cfg.language;
  if (!hass || !want || want === "auto" || !T[want]) return hass;
  return { ...hass, language: want, locale: { ...(hass.locale || {}), language: want } };
}

// ---------------------------------------------------------------------------
// State normalization -- works across integrations. IPP reports idle /
// printing / stopped, Brother adds "sleep mode", HP Smart and the CUPS
// integrations word it differently again, and every one of them can be
// localized. Keywords are accent-stripped before matching, and order matters:
// "stopped" must be tested before "idle" ("ready to print, cover open"
// exists on some panels), and "printing" before everything else.
// ---------------------------------------------------------------------------

// Order matters: a panel that spells out "Ready to print" must not be read
// as printing, so the settled states are tested first and printing is the
// fallback of the five.
// Order matters: a panel that spells out "Ready to print" must not be read
// as printing, so the settled states are tested first and printing is the
// fallback of the six. "warning" sits between stopped and sleep: a Samsung
// SyncThru reports plain "warning", a Brother says "toner low", and neither
// means the machine has stopped.
const STATE_KEYWORDS = {
  stopped: ["stop", "error", "jam", "bourrage", "arret", "fehler", "gestoppt", "papierstau",
    "detenid", "atasco", "errore", "incepp", "ferma", "fout", "storing", "gestopt",
    "erro", "encravamento", "parada", "fel", "pappersstopp", "stoppad", "feil",
    "stoppet", "papirstopp", "zatrzyman", "blad", "zaciec", "\u043e\u0448\u0438\u0431",
    "\u043e\u0441\u0442\u0430\u043d\u043e\u0432", "\u505c\u6b62", "\u9519\u8bef",
    "halted", "paused", "cover open", "capot", "door open", "out of paper", "no paper",
    "replace toner", "replace cartridge", "remplacer"],
  warning: ["warning", "avertissement", "attention", "achtung", "advertencia", "avviso",
    "waarschuwing", "aviso", "varning", "advarsel", "ostrzezenie",
    "\u043f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434", "\u8b66\u544a",
    "low toner", "toner low", "low ink", "ink low", "niveau bas", "encre faible",
    "toner faible", "niedrig", "wenig toner", "bajo", "poco toner", "in esaurimento",
    "bijna leeg", "quase vazio", "lite toner", "lavt niva", "niski poziom",
    "\u0437\u0430\u043a\u0430\u043d\u0447\u0438\u0432\u0430", "\u4e0d\u8db3",
    "service required", "maintenance required", "check "],
  sleep: ["sleep", "veille", "schlaf", "ruhezustand", "reposo", "sospension", "slaap",
    "suspens", "vilolage", "dvale", "hvilemodus", "uspien",
    "\u0441\u043f\u044f\u0449", "\u7761\u7720", "power save", "powersave", "inpowersave", "eco"],
  offline: ["offline", "off line", "unavailable", "unreachable", "invalid", "hors ligne", "deconnect",
    "nicht erreichbar", "nicht verbunden", "desconect", "sin conexion", "non in linea",
    "niet beschikbaar", "frankoppl", "afkoblet", "niedostep", "wylaczona",
    "\u043d\u0435 \u0432 \u0441\u0435\u0442\u0438", "\u79bb\u7ebf"],
  idle: ["idle", "ready", "pret", "prete", "inactif", "disponible", "bereit", "listo",
    "inattiv", "pronta", "gereed", "klaar", "redo", "klar", "gotow", "bezczynn",
    "\u0433\u043e\u0442\u043e\u0432", "\u5c31\u7eea", "\u7a7a\u95f2", "standby", "normal", "online", "en ligne"],
  printing: ["print", "imprim", "druck", "stampa", "afdruk", "skriver ut", "utskrift",
    "udskriv", "drukowanie", "drukuje", "\u043f\u0435\u0447\u0430\u0442", "\u6253\u5370",
    "processing", "busy", "en cours", "traitement", "job", "testing", "warming",
    "copying", "scanprocessing", "canceljob"]
};

function stripAccents(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const STATE_KEYWORD_PATTERNS = Object.fromEntries(
  Object.entries(STATE_KEYWORDS).map(([norm, keywords]) => [
    norm,
    keywords.map((kw) => new RegExp(`\\b${kw}`, "i")),
  ])
);

// The reasons a printer gives for its state are a closed list (RFC 8011),
// and the card speaks thirteen languages, so leaving them in English under a
// translated state label made no sense. Kept as its own table rather than
// folded into T: it is looked up by token, not by key, and anything not
// listed still falls through to the readable form of whatever was sent.
const REASONS = {
  en: { "spool-area-full": "Print queue full", "interlock-open": "Safety cover open", "output-tray-missing": "Output tray missing", "marker-waste-almost-full": "Waste container almost full", "output-area-almost-full": "Output tray almost full", "opc-near-eol": "Drum wearing out", "offline": "Offline", "media-empty": "Out of paper", "media-low": "Paper low", "media-needed": "Load paper", "media-jam": "Paper jam", "cover-open": "Cover open", "door-open": "Door open", "input-tray-missing": "Input tray missing", "output-area-full": "Output tray full", "marker-supply-low": "Ink low", "marker-supply-empty": "Ink empty", "marker-waste-full": "Waste container full", "toner-low": "Toner low", "toner-empty": "Toner empty", "opc-life-over": "Drum worn out", "developer-low": "Developer low", "paused": "Paused", "shutdown": "Shutting down", "connecting-to-device": "Connecting", "timed-out": "Timed out" },
  fr: { "spool-area-full": "File d'impression pleine", "interlock-open": "Capot de s\u00e9curit\u00e9 ouvert", "output-tray-missing": "Bac de sortie absent", "marker-waste-almost-full": "R\u00e9cup\u00e9rateur presque plein", "output-area-almost-full": "Bac de sortie presque plein", "opc-near-eol": "Tambour \u00e0 remplacer bient\u00f4t", "offline": "Hors ligne", "media-empty": "Plus de papier", "media-low": "Papier bas", "media-needed": "Charger du papier", "media-jam": "Bourrage papier", "cover-open": "Capot ouvert", "door-open": "Porte ouverte", "input-tray-missing": "Bac d'alimentation absent", "output-area-full": "Bac de sortie plein", "marker-supply-low": "Encre faible", "marker-supply-empty": "Encre \u00e9puis\u00e9e", "marker-waste-full": "R\u00e9cup\u00e9rateur plein", "toner-low": "Toner faible", "toner-empty": "Toner \u00e9puis\u00e9", "opc-life-over": "Tambour en fin de vie", "developer-low": "D\u00e9veloppeur faible", "paused": "En pause", "shutdown": "Extinction", "connecting-to-device": "Connexion en cours", "timed-out": "D\u00e9lai d\u00e9pass\u00e9" },
  de: { "spool-area-full": "Druckwarteschlange voll", "interlock-open": "Sicherheitsabdeckung offen", "output-tray-missing": "Ausgabefach fehlt", "marker-waste-almost-full": "Resttonerbeh\u00e4lter fast voll", "output-area-almost-full": "Ausgabefach fast voll", "opc-near-eol": "Bildtrommel bald verbraucht", "offline": "Offline", "media-empty": "Kein Papier", "media-low": "Wenig Papier", "media-needed": "Papier einlegen", "media-jam": "Papierstau", "cover-open": "Abdeckung offen", "door-open": "T\u00fcr offen", "input-tray-missing": "Papierfach fehlt", "output-area-full": "Ausgabefach voll", "marker-supply-low": "Wenig Tinte", "marker-supply-empty": "Tinte leer", "marker-waste-full": "Resttonerbeh\u00e4lter voll", "toner-low": "Wenig Toner", "toner-empty": "Toner leer", "opc-life-over": "Bildtrommel verbraucht", "developer-low": "Wenig Entwickler", "paused": "Angehalten", "shutdown": "Wird ausgeschaltet", "connecting-to-device": "Verbindung wird hergestellt", "timed-out": "Zeit\u00fcberschreitung" },
  es: { "spool-area-full": "Cola de impresi\u00f3n llena", "interlock-open": "Cubierta de seguridad abierta", "output-tray-missing": "Falta la bandeja de salida", "marker-waste-almost-full": "Dep\u00f3sito de residuos casi lleno", "output-area-almost-full": "Bandeja de salida casi llena", "opc-near-eol": "Tambor casi agotado", "offline": "Sin conexi\u00f3n", "media-empty": "Sin papel", "media-low": "Poco papel", "media-needed": "Cargar papel", "media-jam": "Atasco de papel", "cover-open": "Cubierta abierta", "door-open": "Puerta abierta", "input-tray-missing": "Falta la bandeja de entrada", "output-area-full": "Bandeja de salida llena", "marker-supply-low": "Poca tinta", "marker-supply-empty": "Tinta agotada", "marker-waste-full": "Dep\u00f3sito de residuos lleno", "toner-low": "Poco t\u00f3ner", "toner-empty": "T\u00f3ner agotado", "opc-life-over": "Tambor agotado", "developer-low": "Poco revelador", "paused": "En pausa", "shutdown": "Apag\u00e1ndose", "connecting-to-device": "Conectando", "timed-out": "Tiempo agotado" },
  it: { "spool-area-full": "Coda di stampa piena", "interlock-open": "Coperchio di sicurezza aperto", "output-tray-missing": "Vassoio di uscita assente", "marker-waste-almost-full": "Contenitore di scarto quasi pieno", "output-area-almost-full": "Vassoio di uscita quasi pieno", "opc-near-eol": "Tamburo quasi esaurito", "offline": "Non in linea", "media-empty": "Carta esaurita", "media-low": "Carta in esaurimento", "media-needed": "Caricare carta", "media-jam": "Inceppamento carta", "cover-open": "Coperchio aperto", "door-open": "Sportello aperto", "input-tray-missing": "Vassoio di alimentazione assente", "output-area-full": "Vassoio di uscita pieno", "marker-supply-low": "Inchiostro in esaurimento", "marker-supply-empty": "Inchiostro esaurito", "marker-waste-full": "Contenitore di scarto pieno", "toner-low": "Toner in esaurimento", "toner-empty": "Toner esaurito", "opc-life-over": "Tamburo esaurito", "developer-low": "Sviluppatore in esaurimento", "paused": "In pausa", "shutdown": "In spegnimento", "connecting-to-device": "Connessione in corso", "timed-out": "Timeout" },
  nl: { "spool-area-full": "Wachtrij vol", "interlock-open": "Veiligheidsklep open", "output-tray-missing": "Uitvoerlade ontbreekt", "marker-waste-almost-full": "Afvalreservoir bijna vol", "output-area-almost-full": "Uitvoerlade bijna vol", "opc-near-eol": "Drum bijna versleten", "offline": "Offline", "media-empty": "Papier op", "media-low": "Weinig papier", "media-needed": "Papier bijvullen", "media-jam": "Papierstoring", "cover-open": "Klep open", "door-open": "Deur open", "input-tray-missing": "Invoerlade ontbreekt", "output-area-full": "Uitvoerlade vol", "marker-supply-low": "Weinig inkt", "marker-supply-empty": "Inkt op", "marker-waste-full": "Afvalreservoir vol", "toner-low": "Weinig toner", "toner-empty": "Toner op", "opc-life-over": "Drum versleten", "developer-low": "Weinig ontwikkelaar", "paused": "Gepauzeerd", "shutdown": "Wordt afgesloten", "connecting-to-device": "Verbinden", "timed-out": "Time-out" },
  pt: { "spool-area-full": "Fila de impress\u00e3o cheia", "interlock-open": "Tampa de seguran\u00e7a aberta", "output-tray-missing": "Falta o tabuleiro de sa\u00edda", "marker-waste-almost-full": "Recipiente de res\u00edduos quase cheio", "output-area-almost-full": "Tabuleiro de sa\u00edda quase cheio", "opc-near-eol": "Tambor quase gasto", "offline": "Offline", "media-empty": "Sem papel", "media-low": "Pouco papel", "media-needed": "Colocar papel", "media-jam": "Encravamento de papel", "cover-open": "Tampa aberta", "door-open": "Porta aberta", "input-tray-missing": "Falta o tabuleiro de entrada", "output-area-full": "Tabuleiro de sa\u00edda cheio", "marker-supply-low": "Pouca tinta", "marker-supply-empty": "Tinta esgotada", "marker-waste-full": "Recipiente de res\u00edduos cheio", "toner-low": "Pouco toner", "toner-empty": "Toner esgotado", "opc-life-over": "Tambor gasto", "developer-low": "Pouco revelador", "paused": "Em pausa", "shutdown": "A desligar", "connecting-to-device": "A ligar", "timed-out": "Tempo esgotado" },
  sv: { "spool-area-full": "Utskriftsk\u00f6n full", "interlock-open": "S\u00e4kerhetsluckan \u00f6ppen", "output-tray-missing": "Utmatningsfacket saknas", "marker-waste-almost-full": "Spillbeh\u00e5llaren n\u00e4stan full", "output-area-almost-full": "Utmatningsfacket n\u00e4stan fullt", "opc-near-eol": "Trumman n\u00e4stan utsliten", "offline": "Offline", "media-empty": "Slut p\u00e5 papper", "media-low": "Lite papper", "media-needed": "Fyll p\u00e5 papper", "media-jam": "Pappersstopp", "cover-open": "Luckan \u00f6ppen", "door-open": "D\u00f6rren \u00f6ppen", "input-tray-missing": "Inmatningsfacket saknas", "output-area-full": "Utmatningsfacket fullt", "marker-supply-low": "Lite bl\u00e4ck", "marker-supply-empty": "Bl\u00e4cket slut", "marker-waste-full": "Spillbeh\u00e5llaren full", "toner-low": "Lite toner", "toner-empty": "Tonern slut", "opc-life-over": "Trumman utsliten", "developer-low": "Lite framkallare", "paused": "Pausad", "shutdown": "St\u00e4ngs av", "connecting-to-device": "Ansluter", "timed-out": "Tidsgr\u00e4nsen \u00f6verskreds" },
  no: { "spool-area-full": "Utskriftsk\u00f8en er full", "interlock-open": "Sikkerhetsdekselet er \u00e5pent", "output-tray-missing": "Utskuffen mangler", "marker-waste-almost-full": "Avfallsbeholderen er nesten full", "output-area-almost-full": "Utskuffen er nesten full", "opc-near-eol": "Trommelen er nesten utslitt", "offline": "Frakoblet", "media-empty": "Tom for papir", "media-low": "Lite papir", "media-needed": "Legg i papir", "media-jam": "Papirstopp", "cover-open": "Dekselet er \u00e5pent", "door-open": "D\u00f8ren er \u00e5pen", "input-tray-missing": "Innskuffen mangler", "output-area-full": "Utskuffen er full", "marker-supply-low": "Lite blekk", "marker-supply-empty": "Tom for blekk", "marker-waste-full": "Avfallsbeholderen er full", "toner-low": "Lite toner", "toner-empty": "Tom for toner", "opc-life-over": "Trommelen er utslitt", "developer-low": "Lite fremkaller", "paused": "Satt p\u00e5 pause", "shutdown": "Sl\u00e5r seg av", "connecting-to-device": "Kobler til", "timed-out": "Tidsavbrudd" },
  da: { "spool-area-full": "Udskriftsk\u00f8en er fuld", "interlock-open": "Sikkerhedsd\u00e6kslet er \u00e5bent", "output-tray-missing": "Udbakken mangler", "marker-waste-almost-full": "Spildbeholderen er n\u00e6sten fuld", "output-area-almost-full": "Udbakken er n\u00e6sten fuld", "opc-near-eol": "Tromlen er n\u00e6sten slidt op", "offline": "Offline", "media-empty": "L\u00f8bet t\u00f8r for papir", "media-low": "Lidt papir", "media-needed": "L\u00e6g papir i", "media-jam": "Papirstop", "cover-open": "D\u00e6kslet er \u00e5bent", "door-open": "D\u00f8ren er \u00e5ben", "input-tray-missing": "Indbakken mangler", "output-area-full": "Udbakken er fuld", "marker-supply-low": "Lidt bl\u00e6k", "marker-supply-empty": "Bl\u00e6kket er tomt", "marker-waste-full": "Spildbeholderen er fuld", "toner-low": "Lidt toner", "toner-empty": "Toneren er tom", "opc-life-over": "Tromlen er slidt op", "developer-low": "Lidt fremkalder", "paused": "Sat p\u00e5 pause", "shutdown": "Lukker ned", "connecting-to-device": "Opretter forbindelse", "timed-out": "Timeout" },
  pl: { "spool-area-full": "Kolejka wydruku pe\u0142na", "interlock-open": "Otwarta os\u0142ona zabezpieczaj\u0105ca", "output-tray-missing": "Brak odbiornika papieru", "marker-waste-almost-full": "Pojemnik na zu\u017cyty toner prawie pe\u0142ny", "output-area-almost-full": "Odbiornik papieru prawie pe\u0142ny", "opc-near-eol": "B\u0119ben na wyczerpaniu", "offline": "Offline", "media-empty": "Brak papieru", "media-low": "Ma\u0142o papieru", "media-needed": "Za\u0142aduj papier", "media-jam": "Zaci\u0119cie papieru", "cover-open": "Otwarta pokrywa", "door-open": "Otwarte drzwiczki", "input-tray-missing": "Brak podajnika", "output-area-full": "Odbiornik papieru pe\u0142ny", "marker-supply-low": "Ma\u0142o tuszu", "marker-supply-empty": "Brak tuszu", "marker-waste-full": "Pojemnik na zu\u017cyty toner pe\u0142ny", "toner-low": "Ma\u0142o tonera", "toner-empty": "Brak tonera", "opc-life-over": "B\u0119ben zu\u017cyty", "developer-low": "Ma\u0142o developera", "paused": "Wstrzymana", "shutdown": "Wy\u0142\u0105czanie", "connecting-to-device": "\u0141\u0105czenie", "timed-out": "Przekroczono limit czasu" },
  ru: { "spool-area-full": "\u041e\u0447\u0435\u0440\u0435\u0434\u044c \u043f\u0435\u0447\u0430\u0442\u0438 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0430", "interlock-open": "\u041e\u0442\u043a\u0440\u044b\u0442\u0430 \u0437\u0430\u0449\u0438\u0442\u043d\u0430\u044f \u043a\u0440\u044b\u0448\u043a\u0430", "output-tray-missing": "\u041e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0432\u044b\u0445\u043e\u0434\u043d\u043e\u0439 \u043b\u043e\u0442\u043e\u043a", "marker-waste-almost-full": "\u0415\u043c\u043a\u043e\u0441\u0442\u044c \u0434\u043b\u044f \u043e\u0442\u0445\u043e\u0434\u043e\u0432 \u043f\u043e\u0447\u0442\u0438 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0430", "output-area-almost-full": "\u0412\u044b\u0445\u043e\u0434\u043d\u043e\u0439 \u043b\u043e\u0442\u043e\u043a \u043f\u043e\u0447\u0442\u0438 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d", "opc-near-eol": "\u0411\u0430\u0440\u0430\u0431\u0430\u043d \u0441\u043a\u043e\u0440\u043e \u0438\u0437\u043d\u043e\u0441\u0438\u0442\u0441\u044f", "offline": "\u041d\u0435 \u0432 \u0441\u0435\u0442\u0438", "media-empty": "\u041d\u0435\u0442 \u0431\u0443\u043c\u0430\u0433\u0438", "media-low": "\u041c\u0430\u043b\u043e \u0431\u0443\u043c\u0430\u0433\u0438", "media-needed": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0431\u0443\u043c\u0430\u0433\u0443", "media-jam": "\u0417\u0430\u043c\u044f\u0442\u0438\u0435 \u0431\u0443\u043c\u0430\u0433\u0438", "cover-open": "\u041e\u0442\u043a\u0440\u044b\u0442\u0430 \u043a\u0440\u044b\u0448\u043a\u0430", "door-open": "\u041e\u0442\u043a\u0440\u044b\u0442\u0430 \u0434\u0432\u0435\u0440\u0446\u0430", "input-tray-missing": "\u041e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0432\u0445\u043e\u0434\u043d\u043e\u0439 \u043b\u043e\u0442\u043e\u043a", "output-area-full": "\u0412\u044b\u0445\u043e\u0434\u043d\u043e\u0439 \u043b\u043e\u0442\u043e\u043a \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d", "marker-supply-low": "\u041c\u0430\u043b\u043e \u0447\u0435\u0440\u043d\u0438\u043b", "marker-supply-empty": "\u0427\u0435\u0440\u043d\u0438\u043b\u0430 \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0438\u0441\u044c", "marker-waste-full": "\u0415\u043c\u043a\u043e\u0441\u0442\u044c \u0434\u043b\u044f \u043e\u0442\u0445\u043e\u0434\u043e\u0432 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0430", "toner-low": "\u041c\u0430\u043b\u043e \u0442\u043e\u043d\u0435\u0440\u0430", "toner-empty": "\u0422\u043e\u043d\u0435\u0440 \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f", "opc-life-over": "\u0411\u0430\u0440\u0430\u0431\u0430\u043d \u0438\u0437\u043d\u043e\u0448\u0435\u043d", "developer-low": "\u041c\u0430\u043b\u043e \u0434\u0435\u0432\u0435\u043b\u043e\u043f\u0435\u0440\u0430", "paused": "\u041f\u0440\u0438\u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043e", "shutdown": "\u0412\u044b\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435", "connecting-to-device": "\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435", "timed-out": "\u0412\u0440\u0435\u043c\u044f \u043e\u0436\u0438\u0434\u0430\u043d\u0438\u044f \u0438\u0441\u0442\u0435\u043a\u043b\u043e" },
  zh: { "spool-area-full": "\u6253\u5370\u961f\u5217\u5df2\u6ee1", "interlock-open": "\u5b89\u5168\u76d6\u6253\u5f00", "output-tray-missing": "\u7f3a\u5c11\u51fa\u7eb8\u76d2", "marker-waste-almost-full": "\u5e9f\u7c89\u76d2\u5c06\u6ee1", "output-area-almost-full": "\u51fa\u7eb8\u76d2\u5c06\u6ee1", "opc-near-eol": "\u7852\u9f13\u5c06\u8017\u5c3d", "offline": "\u79bb\u7ebf", "media-empty": "\u7f3a\u7eb8", "media-low": "\u7eb8\u91cf\u4e0d\u8db3", "media-needed": "\u8bf7\u88c5\u5165\u7eb8\u5f20", "media-jam": "\u5361\u7eb8", "cover-open": "\u673a\u76d6\u6253\u5f00", "door-open": "\u95e8\u76d6\u6253\u5f00", "input-tray-missing": "\u7f3a\u5c11\u8fdb\u7eb8\u76d2", "output-area-full": "\u51fa\u7eb8\u76d2\u5df2\u6ee1", "marker-supply-low": "\u58a8\u6c34\u4e0d\u8db3", "marker-supply-empty": "\u58a8\u6c34\u8017\u5c3d", "marker-waste-full": "\u5e9f\u7c89\u76d2\u5df2\u6ee1", "toner-low": "\u78b3\u7c89\u4e0d\u8db3", "toner-empty": "\u78b3\u7c89\u8017\u5c3d", "opc-life-over": "\u7852\u9f13\u5df2\u8017\u5c3d", "developer-low": "\u663e\u5f71\u5242\u4e0d\u8db3", "paused": "\u5df2\u6682\u505c", "shutdown": "\u6b63\u5728\u5173\u673a", "connecting-to-device": "\u6b63\u5728\u8fde\u63a5", "timed-out": "\u5df2\u8d85\u65f6" },
};

// Severity comes from the token, not from the translated words: matching
// prose would need every keyword table to carry every language's wording.
// The IPP suffixes decide it when present, a report being informational.
const REASON_SEVERITY = {
  "media-empty": "stopped", "media-needed": "stopped", "media-jam": "stopped",
  "cover-open": "stopped", "door-open": "stopped", "interlock-open": "stopped",
  "input-tray-missing": "stopped", "output-tray-missing": "stopped",
  "output-area-full": "stopped", "marker-supply-empty": "stopped",
  "toner-empty": "stopped", "opc-life-over": "stopped", "paused": "stopped",
  "shutdown": "offline", "offline": "offline", "timed-out": "offline",
  "media-low": "warning", "marker-supply-low": "warning", "toner-low": "warning",
  "marker-waste-almost-full": "warning", "marker-waste-full": "warning",
  "output-area-almost-full": "warning", "opc-near-eol": "warning",
  "developer-low": "warning", "spool-area-full": "warning",
  "connecting-to-device": "printing",
};

// printer-state-reasons is a set, not a value: an IPP printer sends them
// comma separated, and reading the lot as one token meant a low supply hid
// behind whatever came last.
function splitReasons(text) {
  return String(text || "").split(/[,;]+/).map((t) => t.trim()).filter(Boolean);
}

function reasonParts(text) {
  const raw = String(text || "").trim().toLowerCase().replace(/_/g, "-");
  const m = raw.match(/^(.*?)-(warning|error|report)$/);
  return { base: m ? m[1] : raw, suffix: m ? m[2] : null };
}

function oneLabel(hass, token) {
  const { base } = reasonParts(token);
  const table = REASONS[lang(hass)];
  return (table && table[base]) || REASONS.en[base] || prettyMessage(token);
}

function oneSeverity(token) {
  const { base, suffix } = reasonParts(token);
  const mapped = REASON_SEVERITY[base];
  // "none" is not the same as not knowing: a report is informational by
  // definition, so it must not fall through to matching its own wording.
  if (suffix === "report") return "none";
  if (mapped === "offline") return "offline";
  if (suffix === "warning") return "warning";
  if (suffix === "error") return "stopped";
  return mapped || null;
}

// A report is informational, and next to something that actually needs doing
// it is noise: "Ink low, print queue full" is one useful half. Reports are
// kept only when they are all the printer has to say.
function reasonLabel(hass, text) {
  const parts = splitReasons(text);
  if (!parts.length) return null;
  const speaking = parts.filter((t) => reasonParts(t).suffix !== "report");
  return (speaking.length ? speaking : parts).map((t) => oneLabel(hass, t)).join(", ");
}

function reasonSeverity(text) {
  const parts = splitReasons(text);
  if (!parts.length) return null;
  const levels = parts.map(oneSeverity);
  for (const level of ["stopped", "offline", "warning", "printing"]) {
    if (levels.includes(level)) return level;
  }
  return levels.every((l) => l === "none") ? "none" : null;
}

// Freeform text (friendly_name and the printer's own status message are
// device-supplied) must never reach innerHTML or an attribute unescaped.
function escapeHtml(v) {
  return String(v).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function normalizeState(raw, stateMap) {
  if (raw === undefined || raw === null) return "unknown";
  const s = String(raw).trim();
  if (["unknown", "inconnu", ""].includes(s.toLowerCase())) return "unknown";
  if (["unavailable", "indisponible"].includes(s.toLowerCase())) return "offline";
  const exact = { on: "idle", off: "offline", idle: "idle", printing: "printing", stopped: "stopped" }[s.toLowerCase()];
  if (exact && !(stateMap && Object.prototype.hasOwnProperty.call(stateMap, s))) return exact;
  if (stateMap && Object.prototype.hasOwnProperty.call(stateMap, s)) {
    const mapped = stateMap[s];
    return STATE_COLORS[mapped] ? mapped : "unknown";
  }
  const flat = stripAccents(s);
  for (const norm of Object.keys(STATE_KEYWORD_PATTERNS)) {
    if (STATE_KEYWORD_PATTERNS[norm].some((re) => re.test(flat))) return norm;
  }
  return "unknown";
}

const STATE_COLORS = {
  printing: "var(--info-color, #2196f3)",
  warning: "var(--warning-color, #ff9800)",
  idle: "var(--success-color, #4caf50)",
  sleep: "var(--secondary-text-color, #727272)",
  stopped: "var(--error-color, #f44336)",
  offline: "var(--disabled-text-color, #9e9e9e)",
  unknown: "var(--error-color, #f44336)",
};

// Warning and stopped share an icon: the colour carries the severity, and
// there is no second printer-with-a-problem glyph that reads differently.
const STATE_ICONS = {
  printing: "mdi:printer",
  warning: "mdi:printer-alert",
  idle: "mdi:printer-check",
  sleep: "mdi:printer-off",
  stopped: "mdi:printer-alert",
  offline: "mdi:printer-off",
  unknown: "mdi:printer-alert",
};

// ---------------------------------------------------------------------------
// Cartridges
// ---------------------------------------------------------------------------

// Order matters twice over: "light cyan" and "photo black" must be tested
// before plain "cyan" and "black", and the resulting order is the one the
// cartridges are drawn in (KCMY, the order they sit in the machine).
// Order is specificity, not preference: "photo cyan" has to be tested before
// "cyan" and "light gray" before "gray", or a photo printer's eight inks
// collapse into four names. Short codes are the ones the makers actually
// print on the cartridge.
const COLOR_KEYWORDS = [
  ["light_light_black", ["light light black", "\\bllk\\b"]],
  ["light_black", ["light black", "gris fonce", "\\blk\\b"]],
  ["matte_black", ["matte black", "matt black", "noir mat", "mattschwarz", "\\bmk\\b"]],
  ["photo", ["photo black", "photoblack", "noir photo", "fotoschwarz", "negro foto", "nero foto",
    "fotozwart", "preto foto", "fotosvart", "fotosort", "czarny foto", "\\bpbk\\b", "\\bpk\\b", "\\bpb\\b"]],
  ["photo_cyan", ["photo cyan", "photocyan", "cyan photo", "\\bpc\\b"]],
  ["photo_magenta", ["photo magenta", "photomagenta", "magenta photo", "\\bpm\\b"]],
  ["light_cyan", ["light cyan", "lightcyan", "cyan clair", "hellcyan", "ljus cyan", "lys cyan", "jasny cyjan", "\\blc\\b"]],
  ["light_magenta", ["light magenta", "lightmagenta", "magenta clair", "hellmagenta", "ljus magenta", "lys magenta", "jasna magenta", "vivid light magenta", "\\bvlm\\b", "\\blm\\b"]],
  ["light_grey", ["light grey", "light gray", "lightgray", "gris clair", "hellgrau", "grigio chiaro",
    "lichtgrijs", "ljusgra", "lysegra", "jasnoszary", "\\blgy\\b", "\\blg\\b"]],
  ["pigment", ["pigment black", "black pigment", "noir pigment", "pigmentschwarz",
    "negro pigmento", "nero pigmento", "pigmentzwart", "preto pigmento", "pigmentsvart",
    "pigmentsort", "czarny pigmentowy", "\\bpgbk\\b"]],
  ["black", ["black", "noir", "schwarz", "negro", "nero", "zwart", "preto", "svart", "sort", "czarny",
    "\u0447\u0435\u0440\u043d", "\u9ed1", "\\bk\\b", "\\bbk\\b"]],
  ["cyan", ["cyan", "cian", "ciano", "cyaan", "cyjan", "\u0433\u043e\u043b\u0443\u0431", "\u9752", "\\bc\\b"]],
  ["magenta", ["magenta", "vivid magenta", "\u043f\u0443\u0440\u043f\u0443\u0440", "\u54c1\u7ea2", "\\bvm\\b", "\\bm\\b"]],
  ["yellow", ["yellow", "jaune", "gelb", "amarill", "giallo", "geel", "gul", "zolty",
    "\u0436\u0435\u043b\u0442", "\u9ec4", "\\by\\b"]],
  ["grey", ["grey", "gray", "gris", "grau", "grigio", "grijs", "cinzent", "\u0441\u0435\u0440", "\u7070", "\\bgy\\b"]],
  ["color", ["tri-color", "tricolor", "tri color", "colour", "color", "couleur", "farbe", "colore", "kleur", "\u5f69\u8272"]],
];

const COLOR_SWATCH = {
  black: "#26292e",
  pigment: "#3a3f45",
  photo: "#15171a",
  matte_black: "#2b2d30",
  light_black: "#5a6067",
  light_light_black: "#989ea4",
  cyan: "#00a9d4",
  photo_cyan: "#4dbfe0",
  light_cyan: "#7fd4ea",
  magenta: "#d6006e",
  photo_magenta: "#e06aa8",
  light_magenta: "#e88bb8",
  yellow: "#f0c000",
  grey: "#8b9096",
  light_grey: "#b9bec4",
  color: "#7a5cc6",
  other: "#5b6470",
};

// Drawn in the order a photo printer lays them out: the blacks, then the
// greys, then each colour with its lighter companion beside it.
// A tri-colour cartridge holds three chambers side by side, so it is drawn
// that way rather than in one invented colour. Same three inks as the
// separate cartridges, so the card reads the same whichever the printer uses.
const TRI_BANDS = ["cyan", "magenta", "yellow"];

const COLOR_ORDER = ["black", "pigment", "photo", "matte_black", "light_black", "light_light_black",
  "grey", "light_grey", "cyan", "photo_cyan", "light_cyan",
  "magenta", "photo_magenta", "light_magenta", "yellow", "color", "other"];

const colorRx = (kw) => new RegExp(kw.startsWith("\\b") ? kw : `\\b${kw}`, "i");
const PRIMARY_KEYWORDS = ["cyan", "magenta", "yellow"]
  .map((c) => COLOR_KEYWORDS.find(([k]) => k === c)[1]);

function detectColor(text) {
  const hay = stripAccents(String(text || "")).toLowerCase().replace(/_/g, " ");
  // A tri-colour cartridge names its primaries in one label: HP writes
  // "CyanMagentaYellow" into the entity id, panels write "Cyan/Magenta/Yellow".
  // Read one keyword at a time it comes out as whichever primary the table
  // tests first, which is how a CMY cartridge was reported as plain cyan.
  // Naming two primaries at once is what a combined cartridge does, and no
  // single-colour supply does it.
  const primaries = PRIMARY_KEYWORDS.filter((kws) => kws.some((kw) =>
    (kw.startsWith("\\b") ? colorRx(kw).test(hay) : hay.includes(kw)))).length;
  if (primaries > 1) return "color";
  for (const [color, keywords] of COLOR_KEYWORDS) {
    if (keywords.some((kw) => colorRx(kw).test(hay))) return color;
  }
  return "other";
}

// A printer's supplies are not only its cartridges. Brother reports a drum, a
// belt, a fuser, a laser unit and paper-feed kits; Samsung a drum per colour;
// Epson a maintenance box. They are all percentages that run down, they all
// need replacing, and none of them is an ink to be drawn in its own colour.
// One list, two jobs: it sorts a supply into ink / wear part / waste, and it
// says which part it is, so the card can write the label itself. Ordered by
// specificity, since "maintenance box" is waste and "maintenance kit" is not.
const PART_TYPES = [
  ["waste", [
    "waste", "residu", "recuperateur", "resttoner", "abfall", "afval", "spild",
    "maintenance box", "boite de maintenance", "wartungsbox", "caja de mantenimiento",
    "cleaning", "nettoyage", "reinigung", "limpieza",
    "ink pad", "tampon", "flushing",
  ]],
  ["drum", ["drum", "tambour", "trommel", "tambor", "cilindro", "bildtrommel"]],
  ["belt", ["belt", "courroie", "riemen", "correa", "cinghia", "band"]],
  ["fuser", ["fuser", "fusion", "four", "fixiereinheit", "fusor", "fusore", "fixering"]],
  ["laser", ["laser unit", "unite laser", "lasereinheit"]],
  ["feed_kit", ["pf kit", "kit pf", "feed kit", "kit d alimentation", "papiereinzug"]],
  ["transfer", ["transfer", "transfert", "ubertragung"]],
  ["maintenance", ["maintenance kit", "kit de maintenance", "wartungskit"]],
  ["developer", ["developer", "developpeur", "entwickler"]],
  ["imaging", ["imaging", "photoconduct", "\\bopc\\b"]],
];
const PART_KEYWORDS = PART_TYPES.filter(([k]) => k !== "waste").flatMap(([, w]) => w);

// English hangs the colour in front of the part, French and the Romance
// languages behind it. Nothing else here needs grammar, so a set of codes
// beats a translated template.
const COLOR_FIRST = new Set(["en", "de", "nl", "sv", "no", "da", "zh"]);

function partType(text) {
  const hay = stripAccents(String(text || "")).toLowerCase().replace(/_/g, " ");
  for (const [type, words] of PART_TYPES) if (matchesAny(hay, words)) return type;
  return null;
}
// Waste receptacles: same shape, opposite meaning depending on the maker.
const WASTE_KEYWORDS = PART_TYPES.find(([k]) => k === "waste")[1];
// Percentages on a printer's device that are not supplies at all: Epson
// exposes Wi-Fi metrics, and integrations happily hang diagnostics off the
// same device.
// Paper trays and covers are percentages on a printer too, and neither is a
// supply. The SNMP integration publishes a tray as a % that sits at unknown
// when the printer answers "at least one sheet" instead of a count, which
// would otherwise have drawn a blank cartridge next to the toners.
const SUPPLY_DENY = /signal|wifi|wi-fi|batter|humid|\bcpu\b|memor|uptime|volume|brightness|\bfan\b|temperat|disk|storage|progress|tray|\bbac\b|cassette|papierfach|bandeja|vassoio|papierlade|\bcover\b|capot|deckel|\btapa\b|coperchio/i;

function matchesAny(hay, keywords) {
  return keywords.some((kw) => new RegExp(kw.startsWith("\\b") ? kw : `\\b${kw.replace(/ /g, "[ _-]")}`, "i").test(hay));
}

// waste before part: a "waste toner box" carries both words.
function classifyKind(text) {
  const hay = stripAccents(String(text || "")).toLowerCase().replace(/_/g, " ");
  if (matchesAny(hay, WASTE_KEYWORDS)) return "waste";
  if (matchesAny(hay, PART_KEYWORDS)) return "part";
  return "ink";
}

function toNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

// The entities a threshold can be pointed at: the ones a dashboard can move.
function thresholdEntityIds(hass) {
  if (!hass || !hass.states) return [];
  return Object.keys(hass.states)
    .filter((id) => id.startsWith("input_number.") || id.startsWith("number."))
    .sort();
}

// A threshold may be given as a plain number or as the entity holding it, so
// the alert point can be moved with a slider from the dashboard instead of by
// editing the card. An entity whose state is not a number counts as unset, and
// the default takes over rather than the alert disappearing.
function thresholdOf(hass, v) {
  const n = toNumber(v);
  if (n !== null) return n;
  if (typeof v === "string" && hass && hass.states) {
    const st = hass.states[v.trim()];
    if (st) return toNumber(st.state);
  }
  return null;
}

// A supply sensor is one carrying the IPP/CUPS `marker_type` attribute, or
// failing that any percentage on the printer's own device that is not an
// obvious diagnostic. That wider net is what picks up Brother's drums and
// fuser, Samsung's per-colour drums, Epson's maintenance box and Dell's bare
// `sensor.black`, none of which say "cartridge" anywhere in their name.
// Scoped to the printer by device when the entity registry is reachable
// (hass.entities is only there from 2023.4 on), by entity_id prefix otherwise.
// Integrations do not agree on what a printer is. The `ipp` one puts
// everything on a single device; the HP one splits the machine into eight,
// one per toner plus a Printer, a Scanner and a Copy unit, and only some of
// them are linked by via_device_id. So the scope is the seed device, whatever
// declares itself its child, and whatever is named after it, ranked by that
// order so the nearest source wins when two of them report the same thing.
function deviceScope(hass, printerEntity) {
  const reg = hass.entities;
  const devices = hass.devices;
  const seed = reg && reg[printerEntity] ? reg[printerEntity].device_id : null;
  if (!seed) return null;
  const rank = { [seed]: 0 };
  const seedDevice = devices ? devices[seed] : null;
  const seedName = seedDevice ? String(seedDevice.name_by_user || seedDevice.name || "") : "";
  if (devices) {
    for (const [id, device] of Object.entries(devices)) {
      if (id === seed || !device) continue;
      if (device.via_device_id === seed) { rank[id] = 1; continue; }
      const name = String(device.name_by_user || device.name || "");
      if (!seedName || !name.toLowerCase().startsWith(seedName.toLowerCase())) continue;
      const rest = name.slice(seedName.length).trim();
      // Two integrations describing the same machine give it the same name,
      // and that name is all that links them: neither declares the other its
      // parent. An identical name was turned away, which is why counters a
      // printer publishes twice were out of reach (issue #9).
      if (!rest) { rank[id] = 2; continue; }
      // "Printer" must not swallow "Printer 2", a second machine.
      if (!/^\d+$/.test(rest)) rank[id] = 2;
    }
  }
  return rank;
}

function slugTokens(str) {
  return stripAccents(String(str || "")).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// The id carries the machine's name too, and that is where a "Color LaserJet"
// does the real damage: every counter of that printer read as a colour counter
// (issue #9). The name's own slug is looked for in the id, whole and anywhere,
// since Home Assistant writes the area in front of it
// (`sensor.buro_hp_color_laserjet_..._gedruckte_seiten`), and everything up to
// its end is cut. A partial match only counts at the very start: further in, a
// lone "color" is what the counter says about itself. `names` holds the name
// the device was given and the one it came with, because renaming a device
// leaves the ids alone. The character walk is the fallback for a printer with
// no device name.
function stripIdPrefix(id, names, printerEntity) {
  const words = id.slice(id.indexOf(".") + 1).split("_").filter(Boolean);
  let cut = 0;
  for (const ref of names.map(slugTokens)) {
    for (let at = 0; at < words.length - 1; at++) {
      let n = 0;
      while (n < ref.length && at + n < words.length - 1 && ref[n] === words[at + n]) n++;
      if (n && (at === 0 || n === ref.length)) cut = Math.max(cut, at + n);
    }
  }
  if (cut) return words.slice(cut).join("_");
  let k = 0;
  while (k < id.length && k < printerEntity.length && id[k] === printerEntity[k]) k++;
  const end = id.lastIndexOf("_", k);
  return end > 0 ? id.slice(end + 1) : id;
}

// Every friendly name starts with the machine's own name, and a model name is
// full of words this card reads as meaning something: an "HP Color LaserJet"
// would make every supply a laser unit and every counter a colour counter.
// So the machine's name comes off before anything is matched, from the label
// and from the entity id alike.
function cleanHay(hass, id, friendlyName, printerName, printerEntity) {
  const name = friendlyName ? stripPrinterName(friendlyName, printerName) : "";
  const entry = hass.entities && hass.entities[printerEntity];
  const device = entry && hass.devices && hass.devices[entry.device_id];
  const names = [printerName, device && device.name].filter(Boolean);
  return `${name} ${stripIdPrefix(id, names, printerEntity)}`;
}

function printerLabel(hass, cfg) {
  const st = stateObj(hass, cfg.entity);
  return deviceName(hass, cfg.entity) || (st && st.attributes.friendly_name) || "";
}

function deviceLabel(hass, deviceId) {
  const device = hass.devices ? hass.devices[deviceId] : null;
  return device ? String(device.name_by_user || device.name || "") : "";
}

function autoCartridgeIds(hass, printerEntity, printerName) {
  const reg = hass.entities || null;
  const scope = deviceScope(hass, printerEntity);
  const prefix = `${printerEntity}_`;
  const found = [];
  for (const [id, st] of Object.entries(hass.states)) {
    if (id === printerEntity || !id.startsWith("sensor.")) continue;
    const attrs = (st && st.attributes) || {};
    const hay = cleanHay(hass, id, attrs.friendly_name, printerName, printerEntity);
    const isPercent = attrs.unit_of_measurement === "%" && !SUPPLY_DENY.test(hay);
    if (attrs.marker_type === undefined && !isPercent) continue;
    let rank = 0;
    if (scope) {
      const device = reg[id] ? reg[id].device_id : null;
      if (device === null || scope[device] === undefined) continue;
      rank = scope[device];
    } else if (!id.startsWith(prefix)) continue;
    found.push({ id, rank });
  }
  found.sort((a, b) => a.rank - b.rank);
  return found.map((f) => ({ entity: f.id, rank: f.rank }));
}

// Normalizes both spellings of the option: a plain entity id, or an object
// overriding the label, the colour or the kind for printers whose sensors are
// named after the part number and nothing else.
// A supply whose entity reads neither a number nor a state: nothing to show
// from the live state machine, and the point at which a remembered level is
// worth more than a question mark.
const UNREADABLE = ["unavailable", "unknown", "none", ""];

// `memory` is what the card has already seen of these supplies: the last
// numeric level per entity, and the ids it detected while the printer was
// answering. Both exist for the same reason -- an offline printer tells you
// nothing, and nothing is not what a card should draw when it knew better a
// minute ago. Reported as #3.
function readCartridges(hass, cfg, memory) {
  const printerName = printerLabel(hass, cfg);
  const explicit = Array.isArray(cfg.cartridges) && cfg.cartridges.length;
  let raw = explicit ? cfg.cartridges : autoCartridgeIds(hass, cfg.entity, printerName);
  // Auto-detection reads `marker_type` and the percent unit off the state, and
  // Home Assistant drops an entity's own attributes while it is unavailable.
  // With some integrations that is enough to make every cartridge vanish from
  // the card, so a supply seen earlier is kept as long as its entity is still
  // in the registry and merely unreadable. An explicit `cartridges` list needs
  // none of this: it never depended on the attributes in the first place.
  if (!explicit && memory && memory.ids && memory.ids.length) {
    const seen = new Set(raw.map((r) => (typeof r === "string" ? r : (r || {}).entity)));
    for (const held of memory.ids) {
      if (!held || seen.has(held.entity)) continue;
      const st = hass.states[held.entity];
      if (!st || !UNREADABLE.includes(String(st.state).toLowerCase())) continue;
      raw = raw.concat([held]);
    }
  }
  let out = [];
  for (const item of raw) {
    const entry = typeof item === "string" ? { entity: item } : (item || {});
    const rank = entry.rank === undefined ? 0 : entry.rank;
    const st = entry.entity ? hass.states[entry.entity] : null;
    if (!st) continue;
    const attrs = st.attributes || {};
    let level = toNumber(st.state);
    // The reading the card last had, with the time the printer gave it, so the
    // tooltip can say when rather than just claim a number.
    let stale = null;
    let at = st.last_changed || st.last_updated || null;
    if (level === null && memory && memory.levels) {
      const held = memory.levels.get(entry.entity);
      if (held && toNumber(held.level) !== null) {
        level = toNumber(held.level);
        stale = held.at || true;
        at = held.at || null;
      }
    }
    // Some integrations hand over what this card otherwise has to guess: the
    // SNMP one publishes the supply's colour, its full description and its
    // type as attributes. Read them before falling back to the name.
    const described = attrs.description ? `${attrs.color || ""} ${attrs.description}` : "";
    const hay = described || cleanHay(hass, entry.entity, attrs.friendly_name, printerName, cfg.entity);
    const declaredType = attrs.marker_type !== undefined ? attrs.marker_type : attrs.type;
    // Waste first: the receptacle is typed "waste-ink", "waste-toner" or
    // "wasteInk", which name an ink too and drew it as one more cartridge.
    const kind = entry.kind || (declaredType !== undefined && /waste/i.test(String(declaredType))
      ? "waste"
      : declaredType !== undefined && /toner|ink/i.test(String(declaredType))
        ? "ink"
        : classifyKind(hay));
    const color = entry.color || detectColor(attrs.color ? `${attrs.color} ${hay}` : hay);
    const attrLow = toNumber(attrs.marker_low_level);
    const low = thresholdOf(hass, cfg.low_threshold);
    const threshold = low !== null ? low : Math.max(20, attrLow !== null ? attrLow : 0);
    const full = thresholdOf(hass, cfg.full_threshold);
    out.push({
      entity: entry.entity,
      rank,
      level,
      // Truthy only when the number predates the printer going quiet.
      stale,
      at,
      kind,
      color,
      swatch: cssColor((color === "other" && Array.isArray(attrs.rgb_color) && attrs.rgb_color.length === 3
        ? `rgb(${attrs.rgb_color.map((n) => Math.max(0, Math.min(255, Number(n) || 0))).join(",")})`
        : COLOR_SWATCH[color]) || (entry.color && /^#|^rgb|^var\(/.test(entry.color) ? entry.color : COLOR_SWATCH.other)),
      bands: color === "color" ? TRI_BANDS.map((c) => COLOR_SWATCH[c]) : null,
      name: entry.name || null,
      // Where this one sits on the picture, when it is placed on its own.
      x: percentOr(entry.x, null),
      y: percentOr(entry.y, null),
      // The integration said what this is, so "other" is an answer and not a
      // gap to be filled by the mono-printer guess below.
      described: !!(attrs.description || (Array.isArray(attrs.rgb_color) && attrs.rgb_color.length === 3)),
      title: attrs.description || attrs.friendly_name || entry.entity,
      shortTitle: attrs.description || stripPrinterName(attrs.friendly_name || entry.entity, printerName),
      type: attrs.marker_type || null,
      // A receptacle declared as filling up is in trouble when it runs high,
      // everything else when it runs low.
      low: level !== null && (kind === "waste_fill"
        ? level >= (full !== null ? full : 90)
        : level <= threshold),
    });
  }
  // Two integrations pointed at the same machine report the same supplies:
  // an `ipp` black cartridge and an HP one are the same physical toner. Keep
  // the nearest source, which is the seed device before its children and its
  // namesakes. Supplies with no recognizable colour are keyed by their label
  // instead, since "other" would collapse unrelated ones together.
  if (!Array.isArray(cfg.cartridges) || !cfg.cartridges.length) {
    // Only across sources. Two supplies on the same device are two supplies:
    // a Canon PRO-100 carries eight inks, and if the card cannot tell photo
    // cyan from cyan that is a naming gap, not a reason to hide one of them.
    const keyOf = (c) => `${c.kind}/${c.color === "other" ? stripAccents(String(c.title)).toLowerCase() : c.color}`;
    const nearest = new Map();
    for (const c of out) {
      const key = keyOf(c);
      const held = nearest.get(key);
      if (held === undefined || c.rank < held) nearest.set(key, c.rank);
    }
    out = out.filter((c) => c.rank === nearest.get(keyOf(c)));
  }
  // By colour by default, since that is the order printed on the machine and
  // it does not move under you. "level" puts the emptiest first, which is what
  // you want when the card is there to tell you what to buy. A supply with no
  // reading has nothing to sort on and goes last rather than to the front.
  const byLevel = String(cfg.cartridge_order || "") === "level";
  out.sort((a, b) => {
    if (byLevel && a.level !== b.level) {
      if (a.level === null) return 1;
      if (b.level === null) return -1;
      return a.level - b.level;
    }
    return COLOR_ORDER.indexOf(a.color) - COLOR_ORDER.indexOf(b.color);
  });
  // A mono printer has one cartridge and rarely says which colour it is: a
  // Brother HL-L2350DW just calls it "Toner remaining". One nameless ink and
  // nothing else means black, and drawing it grey would be plain wrong.
  const inks = out.filter((c) => c.kind === "ink");
  if (inks.length === 1 && inks[0].color === "other" && !inks[0].name && !inks[0].described) {
    inks[0].color = "black";
    inks[0].swatch = COLOR_SWATCH.black;
  }
  return out;
}

// Integrations name a part "<printer> Fuser remaining lifetime". The printer's
// own name and the trailing qualifier are noise on a card that already says
// which printer this is.
const PART_SUFFIX = /[\s-]*(remaining\s*(life\s*time|lifetime|life|pages)?|level|niveau|restant(e|s)?|verbleibend\w*|kvar|resterende|pozostaly)\s*$/i;

// Home Assistant composes a friendly name as "<device> <entity>", so the
// printer's own sensor reads "HL-L8360 Status" while its fuser reads
// "HL-L8360 Fuser remaining lifetime". Matching on the card's title would
// therefore never strip anything: what the two share is a run of leading
// words, and that run is the device name.
function stripPrinterName(title, printerName) {
  const words = String(title || "").split(/\s+/).filter(Boolean);
  const ref = String(printerName || "").split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < ref.length && i < words.length - 1 && ref[i].toLowerCase() === words[i].toLowerCase()) i++;
  return words.slice(i).join(" ") || String(title || "");
}

function supplyLabel(hass, c, printerName) {
  if (c.name) return c.name;
  if (c.kind === "ink") return cartridgeLabel(hass, c);
  const own = stripPrinterName(c.title, printerName);
  // The card already knows which part this is, and its own vocabulary reads
  // the same in every language. The entity name does not: English hangs its
  // boilerplate behind the part ("Fuser remaining lifetime") and French in
  // front of it ("Durée de vie restante de l'unité de fusion"), so stripping
  // a suffix left every translated name untouched and three words too long.
  const type = partType(own);
  if (type) {
    const part = t(hass, "p_" + type);
    const color = c.color && c.color !== "other" ? t(hass, "c_" + c.color) : "";
    // Brother ships a PF Kit 1 alongside a PF Kit MP. Writing the label from
    // the card's own words drops the vendor's index, and two wear parts would
    // then sit side by side under the same name.
    const idx = own.match(/\b(\d{1,2}|mp)\b/i);
    const tail = idx ? ` ${/^mp$/i.test(idx[1]) ? "MP" : idx[1]}` : "";
    if (!color) return part + tail;
    // The colour names are capitalised because they stand alone under the
    // cartridges. Composed into a phrase, only the first word keeps it, and
    // German is the exception since it capitalises its nouns wherever they sit.
    const lc = (w) => (lang(hass) === "de" ? w : w.charAt(0).toLowerCase() + w.slice(1));
    return (COLOR_FIRST.has(lang(hass)) ? `${color} ${lc(part)}` : `${part} ${lc(color)}`) + tail;
  }
  const label = own.replace(PART_SUFFIX, "").trim();
  if (!label) return c.title;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

// Page counters: Brother, Epson, HP, Dell and the SNMP integrations all expose
// them, each with its own wording. Scans, copies, faxes and jams are counters
// too, and none of them belongs on a line about what the printer has printed.
// An integration that names its entities in the dashboard's language leaves
// the entity id as the only English, and on a Chinese printer there is none
// of either: "\u5df2\u6253\u5370\u9875\u6570" carries no "page" and sensor.printer_pages_bw
// says nothing a reader of that card would recognise.
const COUNTER_NAME = /page|pages|counter|compteur|volume|impressions|zaehler|seiten|sidor|p[\u00e1a]gina|pagine|\u0441\u0442\u0440\u0430\u043d\u0438\u0446|\u9875|\u5f20|\u6253\u5370|\u590d\u5370|\u626b\u63cf|\u4f20\u771f/i;
// A speed is not a count: "pages per minute" carries the same word and landed
// on the card as a page total. Written per language rather than per word, so
// that "Seiten pro Minute" and "pages par minute" go out with it.
const COUNTER_DENY = /jam|bourrage|mispick|miss.?pick|remaining|restant|duplex|simplex|(per|par|pro|por|al|na|in)[\s.-]?min(ut|uut)|\u0432[\s.-]?\u043c\u0438\u043d\u0443\u0442|\bppm\b|\bipm\b|speed|vitesse|geschwindigkeit|velocid|velocit|snelheid|hastighet|pr[e\u0119]dko|\u901f\u5ea6|\u6bcf\u5206\u949f/i;
// `bw` is a word of its own in a label, and in an entity id a token between
// two underscores -- where `\b` finds no boundary at all, `_` being a word
// character. `sensor.printer_function_bw_print` was counted as a total.
const COUNTER_BW = /\bb\s*(&|and|\/)?\s*w\b|(^|[^a-z])bw([^a-z]|$)|black.?and.?white|monochrome|\bmono\b|noir et blanc|\bn&b\b|schwarz.?weiss|blanco y negro|\u9ed1\u767d|\u5355\u8272/i;
const COUNTER_COLOR = /colou?r|couleur|farb|kleur|colore|kolor|\u0446\u0432\u0435\u0442|\u5f69\u8272/i;

// A multifunction counts four different things, and an all-in-one that split
// itself into a Printer, a Scanner and a Copy device says so in the device
// name. That beats the entity name, which on HP's copy unit still mentions
// the scanner glass.
// `\b` fails on both sides here: German puts a prefix in front of the verb
// ("gescannte", "gefaxte") and an entity id puts an underscore in front of
// the token, which is a word character, so `_scan_` has no boundary at all
// (issue #10). Only the copy line escaped it, by matching the stem `kopi`.
const COUNTER_FUNCTIONS = [
  ["scan", /(^|[^a-z])(ge)?scan|numeris|digitaliza|scansion|skann|\u626b\u63cf/i],
  ["copy", /(^|[^a-z])(photo)?copy|copie|kopi|copia|\u590d\u5370/i],
  ["fax", /(^|[^a-z])(ge)?fax|telecopi|\u4f20\u771f/i],
];

function counterFunction(deviceName, hay) {
  for (const [fn, re] of COUNTER_FUNCTIONS) if (re.test(stripAccents(deviceName || ""))) return fn;
  for (const [fn, re] of COUNTER_FUNCTIONS) if (re.test(stripAccents(hay))) return fn;
  return "print";
}

const COUNTER_ROWS = ["print", "scan", "copy", "fax"];

// The rows someone never uses, a fax above all, without having to list every
// other counter by hand to leave that one out (asked for on issue #9). A lone
// value is accepted as well as a list, and an unknown word hides nothing.
function hiddenCounters(cfg) {
  return [].concat(cfg.hide_counters || [])
    .map((v) => String(v).trim().toLowerCase())
    .filter((v) => COUNTER_ROWS.includes(v));
}

function readCounters(hass, cfg) {
  const printerName = printerLabel(hass, cfg);
  const reg = hass.entities || null;
  const scope = deviceScope(hass, cfg.entity);
  const prefix = `${cfg.entity}_`;
  // Named outright, a counter is taken at its word: no unit test, no keyword
  // test, no device test. Those three exist to keep the automatic sweep from
  // dragging in the rest of the house, and none of them should be able to
  // overrule someone who has pointed at the entity themselves. The name is
  // still read, since that is what says whether it counts colour or black.
  const listed = Array.isArray(cfg.counters) && cfg.counters.length ? cfg.counters : null;
  const groups = {};
  const ranks = {};
  const candidates = listed
    ? listed.map((id) => [id, hass.states[id]]).filter(([, st]) => st)
    : Object.entries(hass.states);
  for (const [id, st] of candidates) {
    if (id === cfg.entity || !id.startsWith("sensor.")) continue;
    const attrs = (st && st.attributes) || {};
    const unit = attrs.unit_of_measurement;
    if (!listed && unit !== undefined && unit !== null && !/^page/i.test(String(unit))) continue;
    const hay = cleanHay(hass, id, attrs.friendly_name, printerName, cfg.entity);
    if (!listed && (!COUNTER_NAME.test(hay) || COUNTER_DENY.test(hay))) continue;
    let rank = 0;
    let deviceId = null;
    if (listed) {
      deviceId = reg && reg[id] ? reg[id].device_id : null;
    } else if (scope) {
      deviceId = reg[id] ? reg[id].device_id : null;
      if (deviceId === null || scope[deviceId] === undefined) continue;
      rank = scope[deviceId];
    } else if (!id.startsWith(prefix)) continue;
    const value = toNumber(st.state);
    if (value === null) continue;
    const fn = counterFunction(deviceId ? deviceLabel(hass, deviceId) : "", hay);
    const slot = COUNTER_BW.test(hay) ? "bw" : COUNTER_COLOR.test(hay) ? "color" : "total";
    groups[fn] = groups[fn] || { total: null, bw: null, color: null, ids: {} };
    ranks[fn] = ranks[fn] || {};
    if (groups[fn][slot] === null || rank < ranks[fn][slot]) {
      groups[fn][slot] = value;
      groups[fn].ids[slot] = id;
      ranks[fn][slot] = rank;
    }
  }
  for (const fn of Object.keys(groups)) {
    const g = groups[fn];
    // On a mono printer every page is a black page: the same number twice
    // under two labels is noise.
    if (g.color === null && g.bw !== null && g.bw === g.total) g.bw = null;
    // A "total" that is smaller than its own breakdown is not a total but
    // another breakdown: HP's copy unit counts the glass and the feeder.
    if (g.bw !== null && g.color !== null && g.total !== null && g.total < g.bw + g.color) g.total = null;
    if (g.total === null && g.bw === null && g.color === null) delete groups[fn];
  }
  for (const fn of hiddenCounters(cfg)) delete groups[fn];
  return Object.keys(groups).length ? groups : null;
}

// A printer publishes more than ink and pages: an uptime, a firmware version,
// a wifi signal. Which of them is worth a place on the card is the owner's
// call and nobody else's, so these are listed by hand and shown in the order
// given. Nothing is guessed here, and nothing is swept up automatically:
// that is what separates this from the cartridge and counter discovery.
function readExtras(hass, cfg, printerName) {
  const list = Array.isArray(cfg.extra_entities) ? cfg.extra_entities : [];
  const out = [];
  for (const raw of list) {
    const entry = typeof raw === "string" ? { entity: raw } : (raw || {});
    const st = entry.entity ? hass.states[entry.entity] : null;
    if (!st) continue;
    const attrs = st.attributes || {};
    out.push({
      entity: entry.entity,
      // The printer's name is already at the top of the card: repeating it on
      // every row is what makes "HP DeskJet 4322e Uptime" out of "Uptime".
      label: entry.name || stripPrinterName(attrs.friendly_name || entry.entity, printerName),
      value: extraValue(hass, st),
    });
  }
  return out;
}

// Read the way Home Assistant would: a number in the page's locale with its
// unit, a timestamp as a date. An uptime arrives as either, depending on the
// integration, and a raw ISO string on a printer card helps nobody.
function extraValue(hass, st) {
  const attrs = st.attributes || {};
  const raw = String(st.state === undefined || st.state === null ? "" : st.state).trim();
  if (!raw || raw === "unavailable" || raw === "unknown") return "?";
  if (attrs.device_class === "timestamp") {
    const d = new Date(raw);
    if (!Number.isNaN(d.getTime())) return d.toLocaleString(lang(hass));
  }
  const n = toNumber(raw);
  const unit = attrs.unit_of_measurement ? ` ${attrs.unit_of_measurement}` : "";
  return (n === null ? prettyMessage(raw) : new Intl.NumberFormat(lang(hass)).format(n)) + unit;
}

// Not every integration puts the printer's own words in an attribute. The
// SNMP one gives them their own entities: one for the RFC 3805 error bits,
// one for the text on the front panel. Both sit on the printer's own device,
// so they can be found rather than configured. Errors come first: a jam
// matters more than whatever the panel happens to be showing.
const MESSAGE_NAME = /error|erreur|fehler|alert|alarm|message/i;
const DISPLAY_NAME = /display|affichage|console|panel|panneau|anzeige|pantalla/i;

// RFC 3805 error bits arrive as bare tokens: "jammed", "doorOpen",
// "media_empty". A sentence is left alone; a lone token is made readable.
// Not translated, because it is what the printer said.
function prettyMessage(text) {
  const raw = String(text || "").trim();
  if (!raw || /\s/.test(raw)) return raw;
  const words = raw.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function deviceMessage(hass, cfg) {
  const reg = hass.entities;
  const seed = reg && reg[cfg.entity] ? reg[cfg.entity].device_id : null;
  if (!seed) return null;
  let display = null;
  for (const [id, st] of Object.entries(hass.states)) {
    if (id === cfg.entity || !id.startsWith("sensor.")) continue;
    if (!reg[id] || reg[id].device_id !== seed) continue;
    const attrs = (st && st.attributes) || {};
    if (attrs.unit_of_measurement) continue;
    const text = String(st.state || "").trim();
    if (!text || ["none", "unknown", "unavailable", "0", "ok", "idle"].includes(text.toLowerCase())) continue;
    const hay = `${attrs.friendly_name || ""} ${id}`;
    if (MESSAGE_NAME.test(hay)) return text;
    if (display === null && DISPLAY_NAME.test(hay)) display = text;
  }
  return display;
}

// An explicit paper sensor, for the printers whose status text says nothing.
// A binary_sensor is read the way its device_class says: `problem` means on is
// the trouble, anything else means on is paper present.
function paperEntityEmpty(hass, cfg) {
  const id = cfg.paper_entity;
  if (!id) return false;
  const st = hass.states[id];
  if (!st) return false;
  const raw = String(st.state).trim().toLowerCase();
  if (["unknown", "unavailable", ""].includes(raw)) return false;
  if (domainOf(id) === "binary_sensor") {
    const dc = st.attributes && st.attributes.device_class;
    return dc === "problem" ? raw === "on" : raw === "off";
  }
  const n = toNumber(raw);
  if (n !== null) return n <= 0;
  if (["empty", "vide", "leer", "vacio", "vuoto", "leeg", "vazio", "tom", "pusty"].includes(raw)) return true;
  return PAPER_OUT_PATTERNS.some((re) => re.test(stripAccents(raw)));
}

// A remembered level says so in its tooltip, with the time it was read. Any
// other wording would have the card quietly state a number as current.
function supplyTitle(hass, c) {
  if (!c.stale) return c.title;
  const when = typeof c.stale === "string" ? new Date(c.stale) : null;
  const stamp = when && !Number.isNaN(when.getTime()) ? when.toLocaleString(lang(hass)) : "";
  return `${c.title} (${t(hass, "last_reading").replace("{when}", stamp).trim()})`;
}

function cartridgeLabel(hass, c) {
  if (c.name) return c.name;
  // Nothing recognizable in the name: keep whatever the printer calls it,
  // minus the machine's own name, which every friendly name carries.
  if (c.color === "other") return c.shortTitle || c.title;
  return t(hass, `c_${c.color}`);
}

// The name on the card may well be "Printer downstairs", which no retailer
// has ever heard of. Manufacturer and model are what a search needs, and a
// model already carrying its brand is not handed it twice.
function printerModel(hass, entityId) {
  const entry = hass.entities ? hass.entities[entityId] : null;
  const device = entry && entry.device_id && hass.devices ? hass.devices[entry.device_id] : null;
  if (!device) return null;
  const model = String(device.model || "").trim();
  const make = String(device.manufacturer || "").trim();
  if (!model) return make || null;
  return !make || model.toLowerCase().includes(make.toLowerCase()) ? model : `${make} ${model}`;
}

// Asked for on the forum, and deliberately not a link per cartridge: tapping a
// cartridge is how you reach its history, which is worth more than a shortcut
// to a shop. One basket in the corner instead, carrying the search a retailer
// understands, the word for cartridges in the card's language followed by the
// machine. A template with no token is taken as it stands, so a direct link to
// the page for your own printer works too. Only http and https are followed:
// this is the one address in a dashboard config the card hands the browser.
function shopLink(hass, cfg, entityId, printerName) {
  const tpl = String((cfg && cfg.shop_url) || "").trim();
  if (!tpl) return null;
  // The search needs the word for cartridges; the tooltip does not, it is
  // already in the label, and "Order cartridges: Cartridges Canon" reads badly.
  const who = printerModel(hass, entityId) || printerName || "";
  const what = `${t(hass, "style_cartridges")} ${who}`.trim();
  const url = tpl.includes("{ref}") ? tpl.replace(/\{ref\}/g, encodeURIComponent(what)) : tpl;
  return /^https?:\/\//i.test(url) ? { url, who } : null;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// The status entity of a Brother is called "HL-L8360CDW Status", which makes
// a poor card title. The device registry knows the machine's actual name, and
// the name the user gave it wins over the one the integration invented.
function deviceName(hass, entityId) {
  const reg = hass.entities;
  const devices = hass.devices;
  if (!reg || !devices) return null;
  const entry = reg[entityId];
  const device = entry && entry.device_id ? devices[entry.device_id] : null;
  return device ? (device.name_by_user || device.name || null) : null;
}

function stateObj(hass, entityId) {
  return entityId && hass.states[entityId] ? hass.states[entityId] : null;
}

function domainOf(entityId) {
  return entityId ? entityId.split(".")[0] : null;
}

// The printer's own status text, when it has something to say. IPP fills
// state_message on a jam or an open cover and leaves it null the rest of the
// time; "none" and "0" are how some firmwares spell the same nothing.
function statusMessage(st) {
  if (!st) return null;
  for (const key of ["state_message", "state_reason", "status", "message"]) {
    const v = st.attributes ? st.attributes[key] : null;
    if (v === null || v === undefined) continue;
    const s = String(v).trim();
    if (!s || ["none", "0", "null", "unknown", "idle"].includes(s.toLowerCase())) continue;
    return s;
  }
  return null;
}

// An empty tray, in the printer's own words. IPP puts "media-empty" or
// "media-needed" in state_reason, panels spell it out in the user's language.
// Kept away from the jam keywords: "media-jam" must not read as an empty tray.
const PAPER_OUT_KEYWORDS = [
  "media-empty", "media_empty", "media-needed", "media_needed", "input-tray-missing",
  "out of paper", "no paper", "paper out", "paper empty", "load paper", "add paper",
  "plus de papier", "papier epuise", "bac vide", "manque de papier", "charger du papier",
  "kein papier", "papier leer", "papierfach leer",
  "sin papel", "falta papel", "carta esaurita", "manca carta",
  "geen papier", "papier op", "sem papel", "falta de papel",
  "slut pa papper", "papperet slut", "tom for papir", "ikke mer papir",
  "brak papieru", "\u043d\u0435\u0442 \u0431\u0443\u043c\u0430\u0433\u0438", "\u7f3a\u7eb8", "\u65e0\u7eb8",
];
const PAPER_OUT_PATTERNS = PAPER_OUT_KEYWORDS.map((kw) => new RegExp(kw.replace(/[-_]/g, "[-_ ]"), "i"));

// Scans everything the printer says, not just the first field that has words
// in it: an empty tray often sits in state_reason while state_message carries
// something else entirely.
function isPaperOut(st) {
  if (!st) return false;
  const attrs = st.attributes || {};
  const hay = stripAccents([st.state, attrs.state_message, attrs.state_reason, attrs.status, attrs.message]
    .filter((v) => v !== null && v !== undefined).join(" "));
  return PAPER_OUT_PATTERNS.some((re) => re.test(hay));
}

// `web_url: auto` reads the address the printer advertises itself, rather
// than asking the user to retype an IP that DHCP may move.
// `auto` should find the same address Home Assistant puts on the device page.
// That is the device registry's configuration_url, which most printer
// integrations fill in; the IPP one does not, and publishes the address it
// talks to as an attribute instead.
function webUrl(cfg, st, hass) {
  const raw = cfg.web_url;
  if (!raw) return null;
  if (raw !== "auto") return raw;
  const devices = hass && hass.devices;
  const reg = hass && hass.entities;
  const entry = reg ? reg[cfg.entity] : null;
  const device = entry && entry.device_id && devices ? devices[entry.device_id] : null;
  const configured = device && device.configuration_url ? String(device.configuration_url) : "";
  if (/^https?:\/\//i.test(configured)) return configured;
  const uris = st && st.attributes ? st.attributes.uri_supported : null;
  const first = String(uris || "").split(",")[0].trim();
  const m = first.match(/^ipps?:\/\/([^/:]+)/i);
  if (!m) return null;
  return `http://${m[1]}/`;
}

// ---------------------------------------------------------------------------
// Illustrations -- four classic machines, drawn in a neutral device grey (it
// reads on a light card and on a dark one alike). The state colour is carried
// by the panel LED, the status text and the alerts, not by the shell.
//
// The sheet is the whole point of the card: while printing it slides out on a
// loop, then fades as if taken. Where it comes out is what tells the models
// apart at a glance -- an inkjet feeds from the back and ejects at the front,
// a laser stacks on top, an all-in-one drops into the recess under its
// scanner, an office machine into the bay under its bridge. Each hands the
// shared sheet layer its own hidden offset through --pc-hidden.
// ---------------------------------------------------------------------------

const SHELL = "#dfe3e8";
const SHELL_DARK = "#adb4bd";
// #4 asked for drawings closer to ha-appliance-card, which models light
// rather than filling flat shapes. One lighter and one darker shade are
// enough: the gradients below read every plate top-lit without redrawing
// a single path, so the four machines keep their outlines.
const SHELL_LIGHT = "#f8fafc";
const SHELL_SHADE = "#a2a9b2";
const RECESS_DARK = "#979ea7";
const SHELL_LINE = "#8d939b";
const PANEL = "#31363c";
const PAPER = "#ffffff";
const PAPER_LINE = "#c9ced5";

function sheetShape(x, y, w, h) {
  const inset = 8;
  const lw = w - inset * 2;
  return `
    <rect class="sheet-page" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>
    <g class="sheet-text">
      <rect x="${x + inset}" y="${y + 13}" width="${lw}" height="3" rx="1.5"/>
      <rect x="${x + inset}" y="${y + 22}" width="${lw}" height="3" rx="1.5"/>
      <rect x="${x + inset}" y="${y + 31}" width="${Math.round(lw * 0.55)}" height="3" rx="1.5"/>
    </g>`;
}

// clip = the window the page is allowed to show through, i.e. everything
// outside the machine. hidden = where the page waits, inside it.
function sheetLayer(page, clip, hidden, jam) {
  return `
    <clipPath id="pc-slot"><rect x="${clip.x}" y="${clip.y}" width="${clip.w}" height="${clip.h}"/></clipPath>
    <g class="sheet-clip">
      <g class="sheet${jam ? " jam" : ""}" style="--pc-hidden:${hidden}px">
        ${sheetShape(page.x, page.y, page.w, page.h)}
      </g>
    </g>`;
}

function panelBlock(x, y, w = 38, h = 21) {
  const r = h > 18 ? 3.6 : 3;
  return `
  <g class="panel"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></g>
  <circle class="led" cx="${x + 8}" cy="${y + h / 2}" r="${r}"/>
  <g class="panel-lines">
    <rect x="${x + 16}" y="${y + h / 2 - 4.7}" width="${w - 22}" height="2.4" rx="1.2"/>
    <rect x="${x + 16}" y="${y + h / 2 + 1.7}" width="${Math.round((w - 22) * 0.62)}" height="2.4" rx="1.2"/>
  </g>`;
}

// Cartridges drawn inside the machine itself, for the layout that drops the
// separate row. Each model declares a bay clear of everything that moves --
// the page, the control panel, the jam warning -- so nothing ever overlaps.
// Up to five inks sit on one row, beyond that they split in half. A card
// spanning several dashboard columns is wide enough for eight in a row
// though, and only the person who placed it knows, hence cartridge_rows.
function supplyColumns(count, rows) {
  const forced = Number(rows);
  if (Number.isFinite(forced) && forced >= 1) return Math.ceil(count / Math.min(forced, count));
  return count <= 5 ? count : Math.ceil(count / 2);
}

// The bars read one per line unless cartridge_rows says otherwise (issue #8):
// "auto" never regroups them, so no existing card changes shape.
function barColumns(count, rows) {
  const forced = Number(rows);
  return Number.isFinite(forced) && forced >= 1 && count > 1 ? supplyColumns(count, forced) : 1;
}

// Name, bar and level on one line need about this much per column. Under it the
// bar slides below the other two, rather than shrinking to a dot or cutting
// the names.
const BAR_COL_MIN = 150;

const CART_POSITIONS = ["below", "above", "left", "right", "overlay"];

// The picture was 190 pixels wide whatever the card (issue #11). A bare number
// is pixels, a percentage is of the card, and anything else is ignored rather
// than written into a style attribute.
function imageSize(value) {
  const m = /^\s*(\d+(?:\.\d+)?)\s*(px|%)?\s*$/i.exec(String(value === undefined || value === null ? "" : value));
  if (!m || !(Number(m[1]) > 0)) return null;
  return m[2] === "%"
    ? { css: `${Math.min(100, Number(m[1]))}%`, px: Math.min(100, Number(m[1])) * 3.5 }
    : { css: `${Math.min(1200, Number(m[1]))}px`, px: Math.min(1200, Number(m[1])) };
}

function percentOr(value, dflt) {
  const n = value === undefined || value === null || value === "" ? null : toNumber(value);
  return n === null ? dflt : Math.max(0, Math.min(100, n));
}

// Read like background-position: 0 is flush with one edge, 100 with the other
// and 50 centred, so no value can push the levels off the picture.
function pinStyle(x, y) {
  return `left:${x}%;top:${y}%;transform:translate(${-x}%,${-y}%)`;
}

function inkBay(carts, bay, tappable) {
  if (!carts.length) return "";
  // A photo printer's eight inks laid side by side in a thirty unit bay would
  // be slivers a pixel and a half wide. Past five they stack in two rows,
  // which is also how they sit in the machine.
  const cols = carts.length <= 5 ? carts.length : Math.ceil(carts.length / 2);
  const rows = Math.ceil(carts.length / cols);
  const gap = rows > 1 ? 1.8 : 2.5;
  const rowGap = 3;
  const capH = rows > 1 ? 2 : 3;
  const w = Math.min(9, (bay.w - gap * (cols - 1)) / cols);
  const span = w * cols + gap * (cols - 1);
  const x0 = bay.x + (bay.w - span) / 2;
  const rowH = (bay.h - rowGap * (rows - 1)) / rows;
  return carts.map((c, i) => {
    const x = +(x0 + (i % cols) * (w + gap)).toFixed(1);
    const rowTop = bay.y + Math.floor(i / cols) * (rowH + rowGap);
    const top = +(rowTop + capH).toFixed(1);
    const inner = +(rowH - capH).toFixed(1);
    const pct = Math.max(0, Math.min(100, c.level === null ? 0 : c.level));
    const fh = +((inner - 2) * pct / 100).toFixed(1);
    const fy = +(top + inner - 1 - fh).toFixed(1);
    const ww = +w.toFixed(1);
    return `
    <g class="ink${tappable ? " clickable" : ""}${c.low ? " low" : ""}"${tappable && c.entity ? ` data-entity="${escapeHtml(c.entity)}"` : ""}>
      <title>${escapeHtml(c.label || c.title)} ${c.level === null ? "?" : Math.round(c.level)}%</title>
      <rect class="ink-cap" x="${+(x + w * 0.3).toFixed(1)}" y="${+rowTop.toFixed(1)}" width="${+(w * 0.4).toFixed(1)}" height="${capH}" rx="1"/>
      <rect class="ink-track" x="${x}" y="${top}" width="${ww}" height="${inner}" rx="2"/>
      ${fh > 0 ? (c.bands
        ? c.bands.map((b, i) => `<rect x="${+(x + i * ww / 3).toFixed(2)}" y="${fy}" width="${+(ww / 3 + 0.01).toFixed(2)}" height="${fh}" fill="${b}"/>`).join("")
        : `<rect x="${x}" y="${fy}" width="${ww}" height="${fh}" rx="${Math.min(2, fh / 2)}" fill="${c.swatch}"/>`) : ""}
      <rect class="ink-outline" x="${x}" y="${top}" width="${ww}" height="${inner}" rx="2"/>
    </g>`;
  }).join("");
}

function warningBadge(x, y) {
  return `<g class="warn" transform="translate(${x},${y})">
    <path d="M0 -11 L11 8 L-11 8 Z"/>
    <rect class="warn-bar" x="-1.4" y="-6" width="2.8" height="8" rx="1.4"/>
    <circle class="warn-bar" cx="0" cy="5" r="1.6"/>
  </g>`;
}

// A drawer with a handle, plus the plinth it stands on -- shared by the
// models that sit on a paper tray.
function drawerBase(y) {
  return `
  <g class="shell">
    <rect class="fill" x="30" y="${y}" width="140" height="16" rx="3"/>
    <line class="seam" x1="34" y1="${y + 7}" x2="166" y2="${y + 7}"/>
    <rect class="recess" x="86" y="${y + 10}" width="28" height="3" rx="1.5"/>
    <rect class="recess" x="24" y="${y + 16}" width="152" height="5" rx="2"/>
  </g>`;
}

// All-in-one: a scanner unit on a shadowed gap, the page drops into that gap
// and drapes over the front. Drawing the gap darker than the shell is what
// stops the whole machine reading as one flat box.
function svgMfp(jam, ink) {
  return `
  <g class="shell">
    <rect class="fill" x="24" y="4" width="152" height="24" rx="4"/>
    <line class="seam" x1="28" y1="22" x2="172" y2="22"/>
    <rect class="recess" x="30" y="28" width="140" height="16" rx="2"/>
    <rect class="fill" x="18" y="44" width="164" height="68" rx="6"/>
  </g>
  ${ink}
  ${sheetLayer({ x: 62, y: 42, w: 66, h: 56 }, { x: 56, y: 42, w: 78, h: 66 }, -56, jam)}
  ${panelBlock(136, 53)}
  ${jam ? warningBadge(156, 94) : ""}
  ${drawerBase(112)}`;
}

// Laser: a boxy machine whose output tray is a dip in its own top, so the
// page rises out of the roof.
function svgLaser(jam, ink) {
  return `
  <g class="shell">
    <rect class="fill" x="22" y="34" width="156" height="78" rx="6"/>
    <rect class="recess" x="44" y="34" width="112" height="11" rx="3"/>
  </g>
  ${ink}
  ${sheetLayer({ x: 60, y: -20, w: 64, h: 56 }, { x: 54, y: -24, w: 76, h: 60 }, 56, jam)}
  ${panelBlock(130, 58)}
  ${jam ? warningBadge(152, 95) : ""}
  ${drawerBase(112)}`;
}

// Inkjet: paper stands in a tray leaning off the back, the printed page comes
// out of the front slot and lands on the output tray.
function svgInkjet(jam, ink, noPaper) {
  return `
  <g class="shell">
    <path class="fill" d="M60 52 L140 52 L132 18 L68 18 Z"/>
    ${noPaper ? "" : `
    <rect class="paper-stack" x="77" y="11" width="46" height="43" rx="1.5"/>
    <rect class="paper-stack" x="73" y="8" width="54" height="46" rx="1.5"/>`}
    <rect class="fill" x="20" y="50" width="160" height="52" rx="6"/>
    <rect class="recess" x="56" y="97" width="88" height="6" rx="3"/>
    <path class="fill" d="M30 102 L170 102 L178 122 L22 122 Z"/>
    <rect class="recess" x="72" y="118" width="56" height="3" rx="1.5"/>
  </g>
  ${ink}
  ${sheetLayer({ x: 62, y: 99, w: 64, h: 44 }, { x: 56, y: 100, w: 76, h: 48 }, -44, jam)}
  ${panelBlock(134, 58)}
  ${jam ? warningBadge(154, 90) : ""}`;
}

// Office multifunction: a document feeder and scanner bridged over a stack of
// paper drawers on one side, the page landing in the open bay between them.
function svgOffice(jam, ink) {
  const drawer = (y, h) => `
    <rect class="fill" x="40" y="${y}" width="120" height="${h}" rx="2"/>
    <rect class="recess" x="88" y="${y + h - 6}" width="24" height="3" rx="1.5"/>`;
  return `
  <g class="shell">
    <rect class="fill" x="56" y="2" width="88" height="11" rx="3"/>
    <rect class="fill" x="36" y="13" width="128" height="20" rx="3"/>
    <line class="seam" x1="40" y1="29" x2="160" y2="29"/>
    <rect class="recess" x="50" y="33" width="114" height="20" rx="2"/>
    <rect class="fill" x="34" y="33" width="20" height="22"/>
    <rect class="fill" x="32" y="53" width="136" height="73" rx="5"/>
    ${drawer(60, 20)}
    ${drawer(83, 20)}
    ${drawer(106, 16)}
    <rect class="recess" x="38" y="126" width="124" height="6" rx="2"/>
  </g>
  ${ink}
  ${sheetLayer({ x: 62, y: 51, w: 62, h: 52 }, { x: 56, y: 51, w: 74, h: 62 }, -52, jam)}
  ${panelBlock(128, 36, 34, 15)}
  ${jam ? warningBadge(48, 92) : ""}`;
}

const MODELS = {
  mfp: { draw: svgMfp, bay: { x: 26, y: 52, w: 30, h: 48 }, ground: { cy: 136, rx: 80 } },
  laser: { draw: svgLaser, bay: { x: 30, y: 52, w: 30, h: 48 }, ground: { cy: 136, rx: 80 } },
  inkjet: { draw: svgInkjet, bay: { x: 28, y: 56, w: 30, h: 40 }, ground: { cy: 125, rx: 82 } },
  office: { draw: svgOffice, bay: { x: 132, y: 60, w: 30, h: 44 }, ground: { cy: 135, rx: 72 } },
};

// Gradients live in the same <svg> as the shapes that reference them, and
// a shadow root resolves url(#id) inside its own tree, so two cards on one
// dashboard cannot collide on these ids.
function shellDefs() {
  return `
  <defs>
    <linearGradient id="pc-g-fill" x1="0" y1="0" x2=".3" y2="1">
      <stop offset="0" stop-color="${SHELL_LIGHT}"/>
      <stop offset=".38" stop-color="${SHELL}"/>
      <stop offset="1" stop-color="${SHELL_SHADE}"/>
    </linearGradient>
    <linearGradient id="pc-g-recess" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${RECESS_DARK}"/>
      <stop offset="1" stop-color="${SHELL_DARK}"/>
    </linearGradient>
    <linearGradient id="pc-g-paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PAPER}"/>
      <stop offset="1" stop-color="#e7eaee"/>
    </linearGradient>
    <radialGradient id="pc-g-ground">
      <stop offset="0" stop-color="#000" stop-opacity=".2"/>
      <stop offset=".7" stop-color="#000" stop-opacity=".07"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function printerSvg(norm, cfg, carts, noPaper) {
  const model = MODELS[cfg.printer_type] || MODELS.mfp;
  const ink = carts && carts.length ? inkBay(carts, model.bay, cfg.more_info !== false) : "";
  return `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img">
  ${shellDefs()}
  <ellipse class="ground" cx="100" cy="${model.ground.cy}" rx="${model.ground.rx}" ry="5.5"/>
  ${model.draw(norm === "stopped", ink, noPaper)}
</svg>`;
}

function cartridgeSvg(level, swatch, idx, bands) {
  const pct = Math.max(0, Math.min(100, level === null ? 0 : level));
  const inner = 34;                       // usable height inside the body
  const h = (inner * pct) / 100;
  const y = 42 - h;
  // Bands overlap by a hundredth to keep a hairline from showing between them
  // once the browser rounds the subpixels.
  const body = 20;                        // the flask body spans x=4 to x=24
  const fill = bands
    ? bands.map((c, i) => `<rect x="${(4 + i * body / 3).toFixed(2)}" y="${y.toFixed(1)}" width="${(body / 3 + 0.01).toFixed(2)}" height="${h.toFixed(1)}" fill="${c}"/>`).join("")
    : `<rect x="0" y="${y.toFixed(1)}" width="28" height="${h.toFixed(1)}" fill="${swatch}"/>`;
  return `
<svg viewBox="0 0 28 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <clipPath id="pc-cart-${idx}">
      <path d="M10 3 h8 v5 h3 a3 3 0 0 1 3 3 v29 a3 3 0 0 1 -3 3 h-14 a3 3 0 0 1 -3 -3 v-29 a3 3 0 0 1 3 -3 h3 z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#pc-cart-${idx})">
    <rect class="cart-track" x="0" y="0" width="28" height="50"/>
    ${fill}
  </g>
  <path class="cart-outline" d="M10 3 h8 v5 h3 a3 3 0 0 1 3 3 v29 a3 3 0 0 1 -3 3 h-14 a3 3 0 0 1 -3 -3 v-29 a3 3 0 0 1 3 -3 h3 z"/>
</svg>`;
}

function cartridgeBar(level, swatch, bands) {
  const pct = Math.max(0, Math.min(100, level === null ? 0 : level));
  const bg = bands
    ? `linear-gradient(180deg,${bands.map((c, i) => `${c} ${(i * 100 / 3).toFixed(2)}% ${((i + 1) * 100 / 3).toFixed(2)}%`).join(",")})`
    : swatch;
  return `<div class="bar"><i style="width:${pct}%;background:${bg}"></i></div>`;
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

class PrinterCard extends HTMLElement {
  static getStubConfig(hass) {
    const sensors = Object.keys(hass.states).filter((e) => e.startsWith("sensor."));
    const guess =
      sensors.find((e) => {
        const a = hass.states[e].attributes || {};
        return a.uri_supported !== undefined || a.command_set !== undefined
          || (Array.isArray(a.options) && a.options.includes("printing"));
      }) ||
      sensors.find((e) => /printer|imprimante|drucker|impresora|stampante|drukarka/i.test(e));
    return { type: "custom:ha-printer-card", entity: guess || "" };
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("ha-printer-card: 'entity' (the printer sensor) is required");
    }
    // Remembered readings belong to one printer: pointing the card at another
    // machine must not show it the previous one's levels.
    if (!this._memory || !this._config || this._config.entity !== config.entity) {
      this._memory = { levels: new Map(), ids: [], asked: new Set() };
    }
    this._config = config;
    this._signature = null;
    if (!this._root) {
      this.attachShadow({ mode: "open" });
      this._root = this.shadowRoot;
    }
  }

  getCardSize() {
    const cfg = this._config || {};
    if (cfg.compact === "side") return 3;
    if (cfg.compact && cfg.compact !== "off") return 2;
    const size = imageSize(cfg.image_size);
    const taller = size ? Math.max(0, Math.round((size.px - 190) / 50)) : 0;
    const noRow = ["left", "right", "overlay"].includes(cfg.cartridge_position)
      || (cfg.cartridge_style === "inside" && !cfg.image);
    return (noRow ? 3 : 4) + taller;
  }

  static getConfigElement() {
    return document.createElement("ha-printer-card-editor");
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  // Home Assistant's own fireEvent: a plain Event carrying a detail, composed
  // so it crosses the shadow boundary. Every number on this card comes from an
  // entity, and an entity the user can open is an entity whose history and
  // settings are one tap away.
  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }));
  }

  _togglePlug() {
    const id = this._config.plug_entity;
    if (id) this._hass.callService("homeassistant", "toggle", { entity_id: id });
  }

  // A button, an input_button, a script and a switch are each fired by their
  // own service, and the two action buttons differ only in which entity they
  // point at.
  _fire(id) {
    if (!id) return;
    const domain = domainOf(id);
    if (domain === "button" || domain === "input_button") {
      this._hass.callService(domain, "press", { entity_id: id });
    } else if (domain === "script") {
      this._hass.callService("script", "turn_on", { entity_id: id });
    } else {
      this._hass.callService("homeassistant", "turn_on", { entity_id: id });
    }
  }

  _print() {
    this._fire(this._config.print_entity);
  }

  // The card shows what the last poll brought back, and an integration polls
  // a printer every 30 to 60 seconds. Point this at the integration's own
  // refresh button and the dashboard can ask for a reading now, rather than
  // waiting out the interval to see whether the cartridge just changed took.
  _refresh() {
    this._fire(this._config.refresh_entity);
  }

  // What the live state machine cannot answer, the recorder can: the last
  // numeric level each supply reported before the printer went quiet. One
  // request covers every unreadable supply, and only the first time each is
  // seen -- once the printer answers again the live reading takes over and
  // fills the memory by itself.
  _recall(hass, supplies) {
    if (!hass || typeof hass.callWS !== "function" || !this._memory) return;
    const wanted = supplies
      .filter((c) => c.level === null)
      .map((c) => c.entity)
      .filter((id) => id && !this._memory.asked.has(id));
    if (!wanted.length) return;
    // Marked before the call, not after: a failure is not retried. A supply
    // the recorder has nothing on would otherwise be asked for again at every
    // state change, which is several times a minute on a busy instance.
    wanted.forEach((id) => this._memory.asked.add(id));
    const end = new Date();
    // A toner holds its level for weeks, so a week back is the window that
    // answers for a printer unplugged over a holiday. `include_start_time_state`
    // is what returns a value when nothing changed inside the window at all.
    const start = new Date(end.getTime() - 7 * 24 * 3600 * 1000);
    hass.callWS({
      type: "history/history_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: wanted,
      include_start_time_state: true,
      significant_changes_only: true,
      minimal_response: true,
      no_attributes: true,
    }).then((res) => {
      let found = false;
      for (const [id, rows] of Object.entries(res || {})) {
        if (!Array.isArray(rows)) continue;
        // Newest first: the last row carrying a number is the reading wanted.
        for (let i = rows.length - 1; i >= 0; i--) {
          const row = rows[i] || {};
          const n = toNumber(row.s !== undefined ? row.s : row.state);
          if (n === null) continue;
          const lu = row.lu !== undefined ? row.lu : row.last_updated;
          const at = typeof lu === "number" ? new Date(lu * 1000).toISOString() : (lu || null);
          this._memory.levels.set(id, { level: n, at });
          found = true;
          break;
        }
      }
      // The levels arrive after the render that asked for them, so that render
      // has to be redone -- and its signature forgotten, or it would be taken
      // for unchanged.
      if (found) { this._signature = null; this._render(); }
    }).catch(() => {});
  }

  _render() {
    const rawHass = this._hass;
    const cfg = this._config;
    if (!rawHass || !cfg) return;
    const hass = localizedHass(rawHass, cfg);

    const st = stateObj(hass, cfg.entity);
    let norm = normalizeState(st ? st.state : null, cfg.state_map);

    // The socket is the outer truth: a printer with no mains is offline
    // whatever the last IPP poll said.
    const plugSt = cfg.plug_entity ? stateObj(hass, cfg.plug_entity) : null;
    const plugOn = plugSt ? plugSt.state === "on" : null;
    if (plugOn === false) norm = "offline";

    // Power above the threshold means the motor is running, whatever the
    // printer claims: IPP polls every 60 s and a short job fits between two
    // polls. Deliberately one-way -- it can only promote to printing.
    const powerSt = cfg.power_entity ? stateObj(hass, cfg.power_entity) : null;
    const watts = powerSt ? toNumber(powerSt.state) : null;
    const threshold = toNumber(cfg.printing_watts);
    if (threshold !== null && threshold > 0 && watts !== null && watts > threshold
        && !["offline", "stopped"].includes(norm)) {
      norm = "printing";
    }

    const name = cfg.name || deviceName(hass, cfg.entity) || (st && st.attributes.friendly_name) || "Printer";
    const rawMsg = cfg.show_message === false ? null : (statusMessage(st) || deviceMessage(hass, cfg));
    const msg = rawMsg ? reasonLabel(hass, rawMsg) : null;
    // A panel that says "paper jam" outranks a poll that still says idle, but
    // a chatty display must never talk the printer out of a worse state. The
    // severity of a known reason comes from its token, since matching the
    // translated wording would need every keyword table in every language.
    let msgSevere = false;
    if (rawMsg) {
      const declared = reasonSeverity(rawMsg);
      const fromMsg = declared === "none" ? null : (declared || normalizeState(msg, cfg.state_map));
      if ((fromMsg === "stopped" && norm !== "offline")
          || (fromMsg === "offline" && norm !== "offline")
          || (fromMsg === "warning" && ["idle", "sleep", "unknown"].includes(norm))) {
        norm = fromMsg;
        msgSevere = fromMsg !== "offline";
      }
    }
    const supplies = cfg.show_supplies === false ? [] : readCartridges(hass, cfg, this._memory);
    supplies.forEach((c) => { c.label = supplyLabel(hass, c, name); });
    // Every live reading is worth keeping: it is what the card will draw once
    // the printer stops answering. Remembered ones are skipped so a level
    // cannot be re-dated on every render.
    for (const c of supplies) {
      if (!c.stale && c.level !== null) this._memory.levels.set(c.entity, { level: c.level, at: c.at });
    }
    if (supplies.length) this._memory.ids = supplies.map((c) => ({ entity: c.entity, rank: c.rank }));
    // A card opened while the printer is already off has never seen a reading,
    // so the only place left to look is the recorder.
    this._recall(rawHass, supplies);
    const color = STATE_COLORS[norm];
    const carts = supplies.filter((c) => c.kind === "ink");
    const parts = cfg.show_parts === false ? [] : supplies.filter((c) => c.kind !== "ink");
    const lows = carts.filter((c) => c.low);
    const lowParts = parts.filter((c) => c.low);
    const counters = cfg.show_counters === false ? null : readCounters(hass, cfg);
    const extras = readExtras(hass, cfg, name);
    const url = webUrl(cfg, st, hass);
    const noPaper = isPaperOut(st) || paperEntityEmpty(hass, cfg)
      || ([rawMsg, msg].some((v) => !!v && PAPER_OUT_PATTERNS.some((re) => re.test(stripAccents(v)))));
    // A photo of the actual machine, for people who want their own. The slot is
    // square, which is the shape product shots come in, so one fills it edge to
    // edge instead of sitting small between two empty bands. It cannot animate:
    // nothing here knows where that printer's output slot is. What it can still
    // carry is the state, so a jam puts a triangle across it, an offline printer
    // is dimmed, and a printing one gets a slow ring in the state colour. A path
    // that does not load falls back to the drawing.
    const photo = cfg.image && this._imageFailed !== cfg.image
      && !/^\s*(javascript|vbscript|data:text)/i.test(String(cfg.image))
      ? String(cfg.image) : null;

    // "inside" draws the cartridges in the machine and drops the row below it,
    // which is the shortest the card gets while keeping the illustration. It
    // needs that illustration, so compact mode falls back to bars -- and so
    // does a photo, since nothing here knows where that machine keeps its ink.
    // #4: "side" keeps the drawing and puts it next to the name, the way
    // ha-appliance-card does, instead of swapping it for an icon. true still
    // means the icon badge, so no existing configuration changes layout.
    const compactMode = cfg.compact === "side" ? "side"
      : cfg.compact && cfg.compact !== "off" ? "icon" : "";
    const isCompact = !!compactMode;
    // Where the levels go relative to the picture (issue #11). The compact
    // layouts have their own place for them. On the drawing "overlay" is the
    // bay the drawing already has, so it means the same as "inside".
    const position = !isCompact && CART_POSITIONS.includes(cfg.cartridge_position)
      ? cfg.cartridge_position : "below";
    const inside = !isCompact && !photo
      && (cfg.cartridge_style === "inside" || position === "overlay");
    const overlay = position === "overlay" && !!photo;
    const beside = !inside && (position === "left" || position === "right");
    const size = imageSize(cfg.image_size);
    const overlayX = percentOr(cfg.overlay_x, 50);
    const overlayY = percentOr(cfg.overlay_y, 100);
    const bars = cfg.cartridge_style === "bars" || isCompact;
    // Only when there is something to show: a plug_entity pointing at an
    // entity that no longer exists would otherwise draw a crossed-out plug,
    // which reads as "socket off" rather than "entity missing".
    const showPower = cfg.show_power !== false && (plugOn !== null || watts !== null);
    // Asked for on #2: the name on the top line, sharing it with the socket
    // instead of sitting under the picture. Compact mode already puts the two
    // side by side, so it has nothing to gain and keeps its own layout.
    const topName = cfg.name_position === "top" && !isCompact;
    const shop = shopLink(hass, cfg, cfg.entity, name);


    const signature = JSON.stringify([
      norm, name, msg, url, lang(hass), compactMode, cfg.printer_type,
      cfg.cartridge_style, showPower, plugOn, watts, !!cfg.print_entity,
      !!cfg.refresh_entity,
      inside, noPaper, counters, cfg.cartridge_rows, photo, cfg.counters_align,
      topName, shop && shop.url, extras.map((e) => [e.entity, e.label, e.value]),
      supplies.map((c) => [c.entity, c.level, c.low, c.color, c.kind, c.stale]),
    ]);
    if (signature === this._signature) return;
    this._signature = signature;

    // Opening an entity is useful when its history is: a toner that drops in
    // steps of ten tells you little. So it is a switch, on by default because
    // a value you cannot tap is a surprise in Home Assistant.
    const tappable = cfg.more_info !== false;
    const clk = tappable ? " clickable" : "";
    const ent = (id) => (tappable && id ? ` data-entity="${escapeHtml(id)}"` : "");

    const barCols = bars && !beside && !overlay ? barColumns(carts.length, cfg.cartridge_rows) : 1;
    // Beside the picture there is height and little width: two rows at most,
    // unless cartridge_rows asks for more.
    const cartCols = beside && !(Number(cfg.cartridge_rows) >= 1)
      ? Math.ceil(carts.length / 2) : supplyColumns(carts.length, cfg.cartridge_rows);
    const cartMarkup = carts.length === 0 || inside || overlay ? "" : bars
      ? `<div class="barbox"><div class="supplies bars${barCols > 1 ? " cols" : ""}">${carts.map((c) => `
          <div class="row-b${clk} ${c.low ? "low" : ""}${c.stale ? " stale" : ""}"${ent(c.entity)} title="${escapeHtml(supplyTitle(hass, c))}">
            <span class="lbl">${escapeHtml(c.label)}</span>
            ${cartridgeBar(c.level, c.swatch, c.bands)}
            <span class="pct">${c.level === null ? "?" : Math.round(c.level)}%</span>
          </div>`).join("")}</div></div>`
      : `<div class="supplies" style="grid-template-columns:repeat(${cartCols},minmax(0,1fr))">${carts.map((c, i) => `
          <div class="cart${clk} ${c.low ? "low" : ""}${c.stale ? " stale" : ""}"${ent(c.entity)} title="${escapeHtml(supplyTitle(hass, c))}">
            <span class="wrap">${cartridgeSvg(c.level, c.swatch, i, c.bands)}${c.low ? '<span class="lowdot">!</span>' : ""}</span>
            <span class="pct">${c.level === null ? "?" : Math.round(c.level)}%</span>
            <span class="lbl">${escapeHtml(c.label)}</span>
          </div>`).join("")}</div>`;

    // On a photo the levels sit in one group, and a cartridge that was given
    // its own x or y leaves the group to be pinned there by itself.
    const chip = (c, i) => bars
      ? `<div class="row-b${clk} ${c.low ? "low" : ""}${c.stale ? " stale" : ""}"${ent(c.entity)} title="${escapeHtml(supplyTitle(hass, c))}">
            <span class="lbl">${escapeHtml(c.label)}</span>
            ${cartridgeBar(c.level, c.swatch, c.bands)}
            <span class="pct">${c.level === null ? "?" : Math.round(c.level)}%</span>
          </div>`
      : `<div class="cart${clk} ${c.low ? "low" : ""}${c.stale ? " stale" : ""}"${ent(c.entity)} title="${escapeHtml(supplyTitle(hass, c))}">
            <span class="wrap">${cartridgeSvg(c.level, c.swatch, i, c.bands)}${c.low ? '<span class="lowdot">!</span>' : ""}</span>
            <span class="pct">${c.level === null ? "?" : Math.round(c.level)}%</span>
          </div>`;
    const onPicture = (style, inner) => `<div class="onpic${bars ? " bars" : ""}" style="${style}">${inner}</div>`;
    const pinned = (c) => c.x !== null || c.y !== null;
    const grouped = overlay ? carts.map((c, i) => [c, i]).filter(([c]) => !pinned(c)) : [];
    const overlayMarkup = !overlay ? "" : [
      grouped.length ? onPicture(pinStyle(overlayX, overlayY), grouped.map(([c, i]) => chip(c, i)).join("")) : "",
      ...carts.map((c, i) => (pinned(c)
        ? onPicture(pinStyle(c.x === null ? overlayX : c.x, c.y === null ? overlayY : c.y), chip(c, i)) : "")),
    ].join("");

    // The basket shares the corner with the socket rather than claiming one of
    // its own: both belong top right, and the corner is one absolutely
    // positioned cluster that the compact and header layouts already move.
    const basket = shop ? `<a class="shop" href="${escapeHtml(shop.url)}" target="_blank" rel="noopener noreferrer"
          title="${escapeHtml(shop.who ? `${t(hass, "shop_tip")}${colon(hass)}${shop.who}` : t(hass, "shop_tip"))}"><ha-icon icon="mdi:cart-outline"></ha-icon></a>` : "";
    const socket = showPower ? `<span class="pw${clk} ${plugOn ? "on" : ""}"${ent(cfg.power_entity || cfg.plug_entity)}>
          ${plugOn !== null ? `<ha-icon icon="${plugOn ? "mdi:power-plug" : "mdi:power-plug-off"}"></ha-icon>` : ""}
          ${watts !== null ? `${watts.toFixed(watts >= 100 ? 0 : 1)} W` : ""}
        </span>` : "";
    // The corner floats over the empty band beside a small picture. When
    // something fills that band, it takes a line of its own instead.
    const crowded = !isCompact && !topName && ((cartMarkup !== "" && (beside || position === "above"))
      || (size !== null && size.px > 190));
    const corner = basket || socket ? `<div class="corner${crowded ? " own" : ""}">${socket}${basket}</div>` : "";

    const extrasMarkup = extras.length === 0 ? "" : `<div class="extras">${extras.map((e) => `
          <span class="extra${clk}"${ent(e.entity)} title="${escapeHtml(e.label)}">
            <span class="xname">${escapeHtml(e.label)}</span><span class="xval">${escapeHtml(e.value)}</span>
          </span>`).join("")}</div>`;

    // The socket moves into the header rather than being cleared over: it is
    // absolutely positioned in the corner, and a name sliding under it is how
    // a long printer name would end up printed through "1.4 W".
    const headMarkup = topName ? `<div class="head">
          <div class="name${clk}"${ent(cfg.entity)}>${escapeHtml(name)}</div>
          ${corner}
        </div>` : "";

    const nf = new Intl.NumberFormat(lang(hass));
    const partsMarkup = parts.length === 0 ? "" : `<div class="parts">${parts.map((c) => `
          <span class="part${clk} ${c.low ? "low" : ""}${c.stale ? " stale" : ""}"${ent(c.entity)} title="${escapeHtml(supplyTitle(hass, c))}">
            <span class="pname">${escapeHtml(c.label)}</span>
            <span class="pval">${c.level === null ? "?" : Math.round(c.level)}%</span>
            <i style="width:${Math.max(0, Math.min(100, c.level === null ? 0 : c.level)) * 0.42}px"></i>
          </span>`).join("")}</div>`;

    // A supply that runs low already says so where it is listed: the bar wears
    // a `low` class and the cartridge a dot, both beside its name and level. An
    // alert line then says it a second time, and one line per supply turns that
    // into four. Under `auto` the line is kept where it is the only mention,
    // which for inks means cartridges drawn inside the printer. A wear part is
    // only ever drawn in its own list, so there `auto` always stands down and
    // `always` is what brings the line back.
    const alertMode = cfg.alerts || "auto";
    // Cartridges on a photo carry no name, so there too the line is what says
    // which one it is. The bars keep their names.
    const sayLowInks = alertMode === "always"
      || (alertMode !== "never" && cartMarkup === "" && !(overlay && bars));
    const sayLowParts = alertMode === "always";

    // Every row says what it counts. The label used to be dropped on a machine
    // that only prints, on the grounds that a printer obviously prints, but
    // the numbers then float with nothing to hang on and the row reads worse
    // than the table it belongs to.
    const fnKeys = counters ? COUNTER_ROWS.filter((fn) => counters[fn]) : [];
    const countersMarkup = !counters ? "" : `<div class="counters${cfg.counters_align === "center" ? " mid" : ""}">${fnKeys.map((fn) => {
      const g = counters[fn];
      return `<div class="crow">
            <span class="cfn">${t(hass, "fn_" + fn)}</span>
            <span class="cvals">
              ${g.total !== null ? `<span class="${tappable ? "clickable" : ""}"${ent(g.ids.total)}><b>${nf.format(g.total)}</b> ${t(hass, "pages")}</span>` : ""}
              ${g.bw !== null ? `<span class="${tappable ? "clickable" : ""}"${ent(g.ids.bw)}><b>${nf.format(g.bw)}</b> ${t(hass, "pages_bw")}</span>` : ""}
              ${g.color !== null ? `<span class="${tappable ? "clickable" : ""}"${ent(g.ids.color)}><b>${nf.format(g.color)}</b> ${t(hass, "pages_color")}</span>` : ""}
            </span>
          </div>`;
    }).join("")}</div>`;

    const buttons = [
      cfg.plug_entity && plugOn !== null
        ? `<button data-action="plug" title="${t(hass, plugOn ? "plug_off" : "plug_on")}"><ha-icon icon="${plugOn ? "mdi:power-plug-off" : "mdi:power-plug"}"></ha-icon><span>${t(hass, plugOn ? "plug_off" : "plug_on")}</span></button>`
        : "",
      cfg.print_entity
        ? `<button data-action="print" title="${t(hass, "print_btn")}"><ha-icon icon="mdi:printer-check"></ha-icon><span>${t(hass, "print_btn")}</span></button>`
        : "",
      cfg.refresh_entity
        ? `<button data-action="refresh" title="${t(hass, "refresh_btn")}"><ha-icon icon="mdi:refresh"></ha-icon><span>${t(hass, "refresh_btn")}</span></button>`
        : "",
      url
        ? `<a class="btn" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="${t(hass, "web_btn")}"><ha-icon icon="mdi:open-in-new"></ha-icon><span>${t(hass, "web_btn")}</span></a>`
        : "",
    ].join("");

    this._root.innerHTML = `
      <style>
:host { --pc-color: ${color}; }
ha-card { position:relative; display:flex; flex-direction:column; gap:12px; padding:16px; }
ha-card.compact { padding:12px 16px; gap:10px; }
.top { display:flex; align-items:center; gap:16px; }
.illu { width:190px; max-width:64%; margin:0 auto; }
.illu svg { display:block; width:100%; }
.photo { width:190px; max-width:64%; aspect-ratio:1; display:flex; align-items:center; justify-content:center; }
.photo .frame { position:relative; display:flex; max-width:100%; max-height:100%; }
.photo img { display:block; max-width:100%; max-height:100%; width:auto; height:auto; border-radius:8px; }
.photo .overlay { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:46px; height:46px; border-radius:50%; background:var(--pc-color); color:#fff; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 10px rgba(0,0,0,.35); }
.photo .overlay ha-icon { --mdc-icon-size:30px; }
.photo .frame::after { content:""; position:absolute; inset:0; border-radius:8px; border:2px solid var(--pc-color); opacity:0; pointer-events:none; }
.printing .photo .frame::after { animation:pc-photo-ring 2.2s ease-in-out infinite; }
@keyframes pc-photo-ring { 0%, 100% { opacity:0; } 50% { opacity:.9; } }
ha-card.offline .illu { opacity:.55; }
.shell .fill { fill:url(#pc-g-fill); stroke:${SHELL_LINE}; stroke-width:1.6; }
.shell .recess { fill:url(#pc-g-recess); }
.ground { fill:url(#pc-g-ground); }
.shell .seam { stroke:${SHELL_LINE}; stroke-width:1.2; opacity:.55; }
.slot { fill:${PANEL}; }
.panel rect { fill:${PANEL}; }
.panel-lines rect { fill:${SHELL_LINE}; opacity:.9; }
.led { fill:var(--pc-color); }
.warn path { fill:var(--error-color, #f44336); stroke:${PAPER}; stroke-width:2.4; stroke-linejoin:round; paint-order:stroke; }
.warn .warn-bar { fill:${PAPER}; stroke:none; }
.sheet-clip { clip-path:url(#pc-slot); }
.sheet .sheet-page { fill:${PAPER}; stroke:${PAPER_LINE}; stroke-width:1.4; }
.sheet .sheet-text rect { fill:${PAPER_LINE}; }
.paper-stack { fill:url(#pc-g-paper); stroke:${PAPER_LINE}; stroke-width:1.4; }
.sheet { opacity:0; --pc-hidden:-56px; }
.printing .sheet { animation:pc-sheet 2.6s ease-in-out infinite; }
.sheet.jam { opacity:1; transform:translateY(calc(var(--pc-hidden) * .55)) rotate(-2.5deg); }
@keyframes pc-sheet {
  0%, 10% { transform:translateY(var(--pc-hidden)); opacity:1; }
  55%, 78% { transform:translateY(0); opacity:1; }
  92% { transform:translateY(0); opacity:0; }
  93% { transform:translateY(var(--pc-hidden)); opacity:0; }
  100% { transform:translateY(var(--pc-hidden)); opacity:1; }
}
.printing .led { animation:pc-blink 1s steps(1, end) infinite; }
@keyframes pc-blink { 50% { opacity:.2; } }
.sleep .led, .offline .led { animation:pc-breathe 3.4s ease-in-out infinite; }
@keyframes pc-breathe { 0%, 100% { opacity:.9; } 50% { opacity:.25; } }
.badge { flex:none; width:46px; height:46px; border-radius:50%; background:var(--pc-color); color:#fff; display:flex; align-items:center; justify-content:center; }
.badge ha-icon { --mdc-icon-size:27px; }
.printing .badge { animation:pc-pulse 1.6s ease-in-out infinite; }
@keyframes pc-pulse { 50% { opacity:.55; } }
.head { display:flex; align-items:center; gap:10px; }
.head .name { flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.head .corner { position:static; flex:none; flex-direction:row; align-items:center; gap:5px; }
.bottom { display:flex; align-items:flex-end; justify-content:space-between; gap:12px; }
ha-card.compact .bottom { align-items:center; flex:1; }
.body { min-width:0; flex:1 1 auto; }
.name { font-size:15px; font-weight:500; color:var(--primary-text-color); }
.state { font-size:13.5px; font-weight:500; color:var(--pc-color); }
.msg { font-size:12px; color:var(--secondary-text-color); }
.msg.severe { color:var(--pc-color); }
.extras { display:flex; flex-wrap:wrap; gap:2px 12px; margin-top:2px; font-size:12px; color:var(--secondary-text-color); }
.extra { display:flex; align-items:baseline; gap:5px; min-width:0; }
.xname { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.xval { font-weight:500; color:var(--primary-text-color); flex:none; }
.alert { display:flex; align-items:center; gap:6px; font-size:12.5px; color:var(--warning-color, #ff9800); }
.alert ha-icon { --mdc-icon-size:17px; }
.alert b { font-weight:600; }
/* The ink name and its level wear the ink's own colour, pulled toward the
   theme's text colour so that they stay readable both ways: raw yellow on white
   is 1.7:1 and raw black on a dark card 1.1:1. At 45 % the weakest of the
   seventeen tints still clears 4.5:1 in both themes, and they remain told
   apart. Name and level are one span, so the level cannot be left behind in the
   warning colour while the name is coloured (issue #7). The warning itself is
   still carried by the icon and the words before the colon. A browser without
   color-mix() ignores the line and both keep the warning colour. */
.alert .ink { color:color-mix(in srgb, var(--pc-ink) 45%, var(--primary-text-color)); }
.corner { position:absolute; top:10px; right:12px; display:flex; flex-direction:column; align-items:flex-end; gap:6px; font-size:12px; color:var(--secondary-text-color); z-index:2; }
.corner ha-icon { --mdc-icon-size:16px; }
.corner .pw { display:flex; align-items:center; gap:5px; }
.corner .pw.on { color:var(--success-color, #4caf50); }
.corner.own { position:static; align-self:flex-end; flex-direction:row; align-items:center; margin-bottom:-6px; }
.shop { display:inline-flex; align-items:center; color:var(--secondary-text-color); text-decoration:none; opacity:.7; }
.shop ha-icon { --mdc-icon-size:19px; }
.shop:hover { color:var(--primary-color); opacity:1; }
ha-card.compact .corner { position:static; flex:none; align-items:flex-end; gap:4px; white-space:nowrap; }
/* A flex child with min-width:0 collapses to nothing on an over-full row and
   its text then paints over its neighbours. Compact rows are the ones that
   overflow, so there the text truncates and the buttons keep icons only. */
ha-card.compact .bottom { flex-wrap:wrap; row-gap:8px; }
ha-card.compact .name, ha-card.compact .state, ha-card.compact .msg {
  overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
ha-card.compact button, ha-card.compact .btn { min-width:0; padding:8px 10px; }
ha-card.compact button span, ha-card.compact .btn span { display:none; }
ha-card.side .illu, ha-card.side .illu.photo { width:88px; max-width:88px; margin:0; flex:none; }
${size ? `
/* A size of its own lets go of the square slot too: the card then follows the
   shape of the picture instead of leaving bands above and below it. */
.illu.sized { width:${size.css}; max-width:100%; aspect-ratio:auto; }
.photo.sized .frame { width:100%; }
.photo.sized img { width:100%; max-height:none; }
ha-card.side .illu.sized { width:${size.css}; max-width:50%; }
` : ""}${beside ? `
.top.beside { justify-content:center; }
.beside .illu { flex:0 1 auto; min-width:0; margin:0; }
.beside .illu.sized { max-width:68%; }
.beside > .supplies { flex:0 1 auto; min-width:0; align-content:center; }
.beside > .barbox { flex:1 1 0; min-width:0; }
.beside .supplies { gap:10px 6px; }
.beside .cart { max-width:64px; }
/* No room for a name, a bar and a level on one line here. */
.beside .row-b { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:baseline; gap:2px 4px; }
.beside .row-b .lbl, .beside .row-b .pct { width:auto; }
.beside .row-b .bar { grid-area:2 / 1 / 3 / -1; }
` : ""}${overlay ? `
.onpic { position:absolute; display:flex; flex-wrap:wrap; justify-content:center; gap:2px 6px; width:max-content; max-width:100%; box-sizing:border-box; padding:4px 6px; border-radius:8px; background:var(--ha-card-background, var(--card-background-color, #fff)); }
@supports (background:color-mix(in srgb, red 50%, transparent)) {
  .onpic { background:color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #fff)) 82%, transparent); }
}
.onpic .cart { width:auto; }
.onpic .cart svg { width:18px; height:32px; }
.onpic .pct { font-size:11px; }
.onpic .lowdot { width:12px; height:12px; font-size:9px; line-height:12px; }
.onpic.bars { flex-direction:column; flex-wrap:nowrap; gap:3px; }
.onpic .row-b { gap:6px; }
.onpic .row-b .lbl { width:auto; flex:1 1 auto; min-width:0; }
.onpic .row-b .bar { flex:none; width:46px; height:6px; }
.onpic .row-b .pct { width:32px; }
.photo .overlay { pointer-events:none; }
` : ""}ha-card.side .corner { align-self:center; }
ha-card.side button, ha-card.side .btn {
  width:34px; height:34px; padding:0; border-radius:50%; justify-content:center; flex:none;
}
.actions { display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end; flex:0 0 auto; }
button, .btn { display:flex; align-items:center; justify-content:center; gap:6px; padding:8px 13px; border:none; border-radius:12px; cursor:pointer; font:inherit; font-size:13px; text-decoration:none; background:var(--secondary-background-color); color:var(--primary-text-color); }
button:hover, .btn:hover { filter:brightness(.93); }
button ha-icon, .btn ha-icon { --mdc-icon-size:18px; }
.supplies { display:grid; gap:10px 8px; justify-items:center; }
.cart { min-width:0; width:100%; max-width:110px; display:flex; flex-direction:column; align-items:center; gap:1px; }
.wrap { position:relative; display:block; }
.clickable { cursor:pointer; }
.body.clickable:hover .name, .clickable:hover .pct, .clickable:hover .pval, .clickable:hover .xval { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:2px; }
svg .clickable { cursor:pointer; }
.cart svg { display:block; width:30px; height:54px; }
.ink-track { fill:#d3d8de; }
.ink-cap { fill:${SHELL_LINE}; }
.ink-outline { fill:none; stroke:${SHELL_LINE}; stroke-width:1; }
.ink.low .ink-outline { stroke:var(--error-color, #f44336); stroke-width:1.6; }
.cart-track { fill:#d3d8de; }
.cart-outline { fill:none; stroke:${SHELL_LINE}; stroke-width:1.4; }
.lowdot { position:absolute; top:-2px; right:-4px; width:15px; height:15px; border-radius:50%; background:var(--error-color, #f44336); color:#fff; font-size:11px; font-weight:700; line-height:15px; text-align:center; }
.pct { font-size:12.5px; font-weight:600; color:var(--primary-text-color); }
.lbl { font-size:11px; color:var(--secondary-text-color); text-align:center; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
.low .pct { color:var(--error-color, #f44336); }
/* A level the printer is no longer reporting: shown, because it is still the
   amount of ink in the machine, but faded so it is not read as a live one. */
.stale .pct, .stale .pval { opacity:.6; }
.stale .wrap, .stale .bar, .stale i { opacity:.75; }
.parts { display:flex; flex-wrap:wrap; gap:6px; }
.part { position:relative; display:flex; align-items:baseline; gap:5px; padding:4px 8px 7px; border-radius:8px; background:var(--secondary-background-color); font-size:11.5px; color:var(--secondary-text-color); }
.part .pval { font-weight:600; color:var(--primary-text-color); }
.part i { position:absolute; left:8px; bottom:3px; height:2px; border-radius:1px; background:var(--secondary-text-color); opacity:.55; }
.part.low { color:var(--error-color, #f44336); }
.part.low .pval { color:var(--error-color, #f44336); }
.part.low i { background:var(--error-color, #f44336); opacity:1; }
.counters { display:flex; flex-direction:column; gap:3px; font-size:12px; color:var(--secondary-text-color); }
.cvals { display:flex; flex-wrap:wrap; gap:2px 12px; align-items:baseline; }
.counters.mid .cvals { flex:1; justify-content:center; }
.crow { display:flex; flex-wrap:wrap; gap:2px 12px; align-items:baseline; }
.cfn { flex:none; min-width:82px; }
.counters b { color:var(--primary-text-color); font-weight:600; }
.supplies.bars { display:flex; flex-direction:column; gap:6px; }
.row-b { display:flex; align-items:center; gap:8px; }
.row-b .lbl { flex:none; width:88px; text-align:left; }
.row-b .pct { flex:none; width:38px; text-align:right; }
.bar { flex:1; height:8px; border-radius:4px; background:#d3d8de; position:relative; overflow:hidden; }
.bar i { display:block; height:100%; border-radius:4px; }
${barCols > 1 ? `
/* The rows dissolve into one shared grid, so that the bars of a column start at
   the same place whatever the length of the names above and below them. */
.barbox { container-type:inline-size; }
.supplies.bars.cols { display:grid; grid-template-columns:repeat(${barCols},fit-content(88px) minmax(24px,1fr) auto); align-items:center; justify-items:stretch; gap:6px; }
.cols .row-b { display:contents; }
.cols .row-b .lbl { width:auto; }
.cols .row-b .pct { width:auto; }
.cols .row-b:not(:nth-child(${barCols}n+1)) .lbl { margin-left:10px; }
@container (max-width: ${barCols * BAR_COL_MIN}px) {
  .supplies.bars.cols { grid-template-columns:repeat(${barCols},minmax(0,1fr)); gap:8px 12px; }
  .cols .row-b { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:baseline; gap:2px 4px; }
  .cols .row-b:not(:nth-child(${barCols}n+1)) .lbl { margin-left:0; }
  .cols .row-b .bar { grid-area:2 / 1 / 3 / -1; }
}
` : ""}@media (prefers-reduced-motion: reduce) {
  .sheet, .led, .badge, .photo .frame::after { animation:none !important; }
  .printing .sheet { opacity:1; transform:none; }
}
      </style>
      <ha-card class="${norm}${isCompact ? " compact" : ""}${compactMode === "side" ? " side" : ""}">
        ${isCompact || topName ? "" : corner}
        ${headMarkup}
        ${position === "above" ? cartMarkup : ""}
        <div class="top${beside && cartMarkup ? " beside" : ""}">
          ${position === "left" ? cartMarkup : ""}
          ${compactMode === "icon"
            ? `<div class="badge"><ha-icon icon="${STATE_ICONS[norm]}"></ha-icon></div>`
            : photo
            ? `<div class="illu photo${size ? " sized" : ""}">
                 <div class="frame">
                   <img class="printer-photo" src="${escapeHtml(photo)}" alt="${escapeHtml(name)}"/>
                   ${overlayMarkup}
                   ${["stopped", "warning"].includes(norm) ? `<span class="overlay"><ha-icon icon="mdi:alert"></ha-icon></span>` : ""}
                 </div>
               </div>`
            : `<div class="illu${size ? " sized" : ""}">${printerSvg(norm, cfg, inside ? carts : null, noPaper)}</div>`}
          ${isCompact ? `<div class="bottom">
            <div class="body${clk}"${ent(cfg.entity)}>
              <div class="name">${escapeHtml(name)}</div>
              <div class="state" title="${escapeHtml(st ? String(st.state) : "")}">${t(hass, norm)}</div>
              ${msg ? `<div class="msg${msgSevere ? " severe" : ""}">${escapeHtml(msg)}</div>` : ""}
              ${extrasMarkup}
            </div>
            ${corner}
            <div class="actions">${buttons}</div>
          </div>` : ""}
          ${position === "right" ? cartMarkup : ""}
        </div>
        ${isCompact ? "" : `<div class="bottom">
          <div class="body${clk}"${ent(cfg.entity)}>
            ${topName ? "" : `<div class="name">${escapeHtml(name)}</div>`}
            <div class="state" title="${escapeHtml(st ? String(st.state) : "")}">${t(hass, norm)}</div>
            ${msg ? `<div class="msg${msgSevere ? " severe" : ""}">${escapeHtml(msg)}</div>` : ""}
            ${extrasMarkup}
          </div>
          <div class="actions">${buttons}</div>
        </div>`}
        ${(sayLowInks ? lows : []).map((c) => `<div class="alert"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${t(hass, "alert_low")}${colon(hass)}<span class="ink" style="--pc-ink:${c.swatch}"><b>${escapeHtml(c.label)}</b> ${Math.round(c.level)}%</span></span></div>`).join("")}
        ${(sayLowParts ? lowParts : []).map((c) => `<div class="alert"><ha-icon icon="mdi:wrench-outline"></ha-icon><span>${t(hass, "alert_part")}${colon(hass)}<b>${escapeHtml(c.label)}</b> ${Math.round(c.level)}%</span></div>`).join("")}
        ${["below", "overlay"].includes(position) ? cartMarkup : ""}
        ${partsMarkup}
        ${countersMarkup}
      </ha-card>`;

    this._root.querySelectorAll("img.printer-photo").forEach((img) => {
      img.addEventListener("error", () => {
        this._imageFailed = cfg.image;
        this._signature = null;
        this._render();
      });
    });
    this._root.querySelectorAll("[data-entity]").forEach((el) => {
      const id = el.getAttribute("data-entity");
      if (!id) return;
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._moreInfo(id);
      });
    });
    this._root.querySelectorAll("button[data-action]").forEach((b) => {
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (b.dataset.action === "plug") this._togglePlug();
        else if (b.dataset.action === "refresh") this._refresh();
        else this._print();
      });
    });
  }
}

// ---------------------------------------------------------------------------
// Editor
// ---------------------------------------------------------------------------

const EDITOR_PICKERS = [
  { field: "entity", domains: ["sensor"] },
  { field: "plug_entity", domains: ["switch", "input_boolean"] },
  { field: "power_entity", domains: ["sensor"] },
  { field: "print_entity", domains: ["button", "input_button", "script", "switch"] },
  { field: "refresh_entity", domains: ["button", "input_button", "script", "switch"] },
  { field: "paper_entity", domains: ["binary_sensor", "sensor"] },
];

class PrinterCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._syncLanguage();
    this._maybeBuild();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._maybeBuild();
    else {
      this._syncLanguage();
      this._maybeBuild();
      this._refreshPickersHass();
    }
  }

  // The form is written once on purpose, so that Home Assistant calling
  // setConfig back after every edit cannot rebuild it under the user. Labels
  // are therefore only ever written at build time, and a change of language
  // has no way of reaching them: pinning the card to another language left
  // the whole editor in the old one until it was closed and reopened.
  _syncLanguage() {
    const want = lang(localizedHass(this._hass, this._config));
    if (!this._built || want === this._lang) return;
    // Rebuilding puts fresh pickers on the page, and a fresh picker announces
    // an empty value before it knows its own. Disarming the touch flag makes
    // that first announcement ignored, exactly as it is on the first build,
    // so the rebuild cannot silently clear a configured entity.
    this._built = false;
    this._touched = false;
    this._touchWired = false;
  }

  _maybeBuild() {
    if (!this._hass || !this._config || this._built) return;
    this._built = true;
    this._build();
  }

  _refreshPickersHass() {
    if (!this._root) return;
    this._root.querySelectorAll("ha-entity-picker").forEach((p) => {
      p.hass = this._hass;
    });
  }

  // A freshly created ha-entity-picker announces an empty value before it
  // knows its own, and Home Assistant calls setConfig again after every
  // config-changed we emit. Without this guard an echo can delete a
  // configured entity with nobody having touched anything.
  _acceptsPick(current, value) {
    const next = value || "";
    const held = current || "";
    if (next === held) return false;
    if (!next && held && !this._touched) return false;
    return true;
  }

  // A threshold is typed as a number or as the entity holding it, and has to be
  // written back as typed: a number stays a number so the YAML does not turn
  // into a string, and anything else is kept verbatim.
  _threshold(raw) {
    const v = String(raw == null ? "" : raw).trim();
    if (v === "") return undefined;
    const n = toNumber(v);
    return n !== null ? n : v;
  }

  _wireTouchTracking() {
    if (this._touchWired) return;
    this._touchWired = true;
    for (const type of ["focusin", "pointerdown", "keydown"]) {
      this._root.addEventListener(type, () => { this._touched = true; });
    }
  }

  _emit() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  // These lists also take objects, carrying a label, a colour, a kind or a
  // part number that the textarea cannot show and must not eat. Reordering the
  // lines, or adding one, used to flatten every entry back to a bare id and
  // drop the rest without a word.
  _mergeList(field, text) {
    const kept = new Map(((this._config || {})[field] || [])
      .filter((c) => c && typeof c === "object" && c.entity)
      .map((c) => [c.entity, c]));
    return String(text || "").split("\n").map((s) => s.trim()).filter(Boolean)
      .map((id) => kept.get(id) || id);
  }

  _set(field, value) {
    this._config = { ...this._config };
    if (value === undefined || value === "" || value === null) delete this._config[field];
    else this._config[field] = value;
    this._emit();
  }

  _mountPicker(slotEl, field, domains) {
    if (!slotEl) return;
    const picker = document.createElement("ha-entity-picker");
    picker.hass = this._hass;
    picker.value = this._config[field] || "";
    picker.label = t(this._hass, field);
    if (domains) picker.includeDomains = domains;
    picker.addEventListener("value-changed", (ev) => {
      const value = ev.detail.value;
      if (!this._acceptsPick(this._config[field], value)) return;
      this._set(field, value);
    });
    slotEl.appendChild(picker);
  }

  _build() {
    if (!this._root) {
      this.attachShadow({ mode: "open" });
      this._root = this.shadowRoot;
    }
    const cfg = this._config;
    const hass = localizedHass(this._hass, cfg);
    this._lang = lang(hass);
    const lineList = (v) => (v || [])
      .map((c) => (typeof c === "string" ? c : c && c.entity) || "")
      .filter(Boolean).join("\n");
    const cartLines = lineList(cfg.cartridges);
    const countLines = lineList(cfg.counters);
    const extraLines = lineList(cfg.extra_entities);

    this._root.innerHTML = `
      <style>
.form { display:flex; flex-direction:column; gap:14px; padding:4px 0; }
.row label { display:block; font-size:13px; margin-bottom:4px; color:var(--secondary-text-color); }
.row input[type="text"], .row input[type="number"], .row select, .row textarea { width:100%; box-sizing:border-box; padding:8px; border-radius:6px; border:1px solid var(--divider-color); background:var(--card-background-color); color:var(--primary-text-color); font:inherit; }
.row textarea { min-height:72px; resize:vertical; font-family:var(--code-font-family, monospace); font-size:12.5px; }
.row-inline label { display:flex; align-items:center; gap:8px; font-size:13.5px; color:var(--primary-text-color); }
.row .checks { display:flex; flex-wrap:wrap; gap:6px 16px; }
.row .checks label { display:flex; align-items:center; gap:6px; margin:0; font-size:13.5px; color:var(--primary-text-color); }
details { border:1px solid var(--divider-color); border-radius:8px; padding:8px 12px; }
summary { cursor:pointer; font-size:13.5px; color:var(--secondary-text-color); }
details .form { padding-top:10px; }
      </style>
      <div class="form">
        <div class="row" data-picker="entity"></div>
        <div class="row" data-picker="plug_entity"></div>
        <div class="row" data-picker="power_entity"></div>
        <div class="row">
          <label>${t(hass, "name")}</label>
          <input type="text" data-field="name" value="${escapeHtml(cfg.name || "")}" />
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="show_supplies" ${cfg.show_supplies !== false ? "checked" : ""}/> ${t(hass, "show_supplies")}</label>
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="show_message" ${cfg.show_message !== false ? "checked" : ""}/> ${t(hass, "show_message")}</label>
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="show_parts" ${cfg.show_parts !== false ? "checked" : ""}/> ${t(hass, "show_parts")}</label>
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="show_counters" ${cfg.show_counters !== false ? "checked" : ""}/> ${t(hass, "show_counters")}</label>
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="show_power" ${cfg.show_power !== false ? "checked" : ""}/> ${t(hass, "show_power")}</label>
        </div>
        <div class="row row-inline">
          <label><input type="checkbox" data-field="more_info" ${cfg.more_info !== false ? "checked" : ""}/> ${t(hass, "more_info")}</label>
        </div>
        <details open>
          <summary>${t(hass, "section_look")}</summary>
          <div class="form">
            <div class="row">
              <label>${t(hass, "printer_type")}</label>
              <select data-field="printer_type">
                ${["mfp", "inkjet", "laser", "office"]
                  .map((v) => `<option value="${v}" ${(cfg.printer_type || "mfp") === v ? "selected" : ""}>${t(hass, "type_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "cartridge_style")}</label>
              <select data-field="cartridge_style">
                ${["cartridges", "bars"].concat(cfg.image ? [] : ["inside"])
                  .map((v) => `<option value="${v}" ${(cfg.cartridge_style || "cartridges") === v ? "selected" : ""}>${t(hass, "style_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "image")}</label>
              <input type="text" data-field="image" placeholder="/local/mon_imprimante.jpg" value="${escapeHtml(cfg.image || "")}" />
            </div>
            <div class="row">
              <label>${t(hass, "image_size")}</label>
              <input type="text" data-field="image_size" placeholder="190" value="${escapeHtml(String(cfg.image_size ?? ""))}" />
            </div>
            <div class="row">
              <label>${t(hass, "cartridge_position")}</label>
              <select data-field="cartridge_position">
                ${CART_POSITIONS
                  .map((v) => `<option value="${v}" ${(cfg.cartridge_position || "below") === v ? "selected" : ""}>${t(hass, "cart_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            ${[["overlay_x", 50], ["overlay_y", 100]].map(([field, dflt]) => `
            <div class="row" data-overlay-only ${cfg.cartridge_position === "overlay" ? "" : "hidden"}>
              <label>${t(hass, field)}</label>
              <input type="number" min="0" max="100" step="1" data-field="${field}" placeholder="${dflt}" value="${escapeHtml(String(cfg[field] ?? ""))}" />
            </div>`).join("")}
            <div class="row">
              <label>${t(hass, "cartridge_order")}</label>
              <select data-field="cartridge_order">
                ${["color", "level"]
                  .map((v) => `<option value="${v}" ${(cfg.cartridge_order || "color") === v ? "selected" : ""}>${t(hass, "order_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "alerts")}</label>
              <select data-field="alerts">
                ${["auto", "always", "never"]
                  .map((v) => `<option value="${v}" ${(cfg.alerts || "auto") === v ? "selected" : ""}>${t(hass, "alerts_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "counters_align")}</label>
              <select data-field="counters_align">
                ${["left", "center"]
                  .map((v) => `<option value="${v}" ${(cfg.counters_align || "left") === v ? "selected" : ""}>${t(hass, "align_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "hide_counters")}</label>
              <div class="checks">${COUNTER_ROWS.map((fn) => `
                <label><input type="checkbox" data-hide-counter="${fn}" ${hiddenCounters(cfg).includes(fn) ? "checked" : ""}/> ${t(hass, "fn_" + fn)}</label>`).join("")}
              </div>
            </div>
            <div class="row">
              <label>${t(hass, "name_position")}</label>
              <select data-field="name_position">
                ${["below", "top"]
                  .map((v) => `<option value="${v}" ${(cfg.name_position || "below") === v ? "selected" : ""}>${t(hass, "pos_" + v)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "cartridge_rows")}</label>
              <select data-field="cartridge_rows">
                <option value="auto" ${!cfg.cartridge_rows || cfg.cartridge_rows === "auto" ? "selected" : ""}>${t(hass, "rows_auto")}</option>
                ${[1, 2, 3].map((v) => `<option value="${v}" ${Number(cfg.cartridge_rows) === v ? "selected" : ""}>${v}</option>`).join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "language")}</label>
              <select data-field="language">
                <option value="auto" ${!cfg.language || cfg.language === "auto" ? "selected" : ""}>${t(hass, "language_auto")}</option>
                ${Object.entries(LANGUAGE_NAMES)
                  .map(([code, label]) => `<option value="${code}" ${cfg.language === code ? "selected" : ""}>${label}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="row">
              <label>${t(hass, "compact")}</label>
              <select data-field="compact">
                <option value="off" ${!cfg.compact || cfg.compact === "off" ? "selected" : ""}>${t(hass, "compact_off")}</option>
                <option value="icon" ${cfg.compact && cfg.compact !== "off" && cfg.compact !== "side" ? "selected" : ""}>${t(hass, "compact_icon")}</option>
                <option value="side" ${cfg.compact === "side" ? "selected" : ""}>${t(hass, "compact_side")}</option>
              </select>
            </div>
          </div>
        </details>
        <details ${cfg.print_entity || cfg.refresh_entity || cfg.paper_entity || cfg.web_url || cfg.cartridges || cfg.counters || cfg.extra_entities || cfg.shop_url || cfg.printing_watts || cfg.low_threshold ? "open" : ""}>
          <summary>${t(hass, "section_advanced")}</summary>
          <div class="form">
            <div class="row" data-picker="print_entity"></div>
            <div class="row" data-picker="refresh_entity"></div>
            <div class="row" data-picker="paper_entity"></div>
            <div class="row">
              <label>${t(hass, "web_url")}</label>
              <input type="text" data-field="web_url" placeholder="auto" value="${escapeHtml(cfg.web_url || "")}" />
            </div>
            <div class="row">
              <label>${t(hass, "low_threshold")}</label>
              <input type="text" inputmode="decimal" list="hpc-threshold-entities" data-threshold="low_threshold" placeholder="20" value="${escapeHtml(String(cfg.low_threshold ?? ""))}" />
              <datalist id="hpc-threshold-entities">${thresholdEntityIds(hass).map((id) => `<option value="${escapeHtml(id)}"></option>`).join("")}</datalist>
            </div>
            <div class="row">
              <label>${t(hass, "printing_watts")}</label>
              <input type="number" min="0" step="1" data-field="printing_watts" placeholder="0" value="${cfg.printing_watts ?? ""}" />
            </div>
            <div class="row">
              <label>${t(hass, "cartridges_hint")}</label>
              <textarea data-field="cartridges" spellcheck="false">${escapeHtml(cartLines)}</textarea>
            </div>
            <div class="row">
              <label>${t(hass, "shop_url")}</label>
              <input type="text" data-field="shop_url" placeholder="https://www.example.com/search?q={ref}" value="${escapeHtml(cfg.shop_url || "")}" />
            </div>
            <div class="row">
              <label>${t(hass, "counters_hint")}</label>
              <textarea data-field="counters" spellcheck="false">${escapeHtml(countLines)}</textarea>
            </div>
            <div class="row">
              <label>${t(hass, "extras_hint")}</label>
              <textarea data-field="extra_entities" spellcheck="false">${escapeHtml(extraLines)}</textarea>
            </div>
          </div>
        </details>
      </div>`;

    this._wireTouchTracking();
    for (const { field, domains } of EDITOR_PICKERS) {
      this._mountPicker(this._root.querySelector(`[data-picker="${field}"]`), field, domains);
    }

    this._root.querySelectorAll('input[type="text"][data-field]').forEach((el) => {
      el.addEventListener("change", () => this._set(el.dataset.field, el.value.trim()));
    });
    this._root.querySelectorAll("input[data-threshold]").forEach((el) => {
      el.addEventListener("change", () => this._set(el.dataset.threshold, this._threshold(el.value)));
    });
    this._root.querySelectorAll('input[type="number"][data-field]').forEach((el) => {
      el.addEventListener("change", () => {
        const n = Number(el.value);
        this._set(el.dataset.field, el.value === "" || !Number.isFinite(n) ? undefined : n);
      });
    });
    this._root.querySelectorAll("select[data-field]").forEach((el) => {
      el.addEventListener("change", () => {
        const field = el.dataset.field;
        // Every select has a default -- only store the key when it differs,
        // so the YAML stays as short as what the user actually chose.
        const dflt = { printer_type: "mfp", cartridge_style: "cartridges", language: "auto", cartridge_rows: "auto", cartridge_order: "color", counters_align: "left", name_position: "below", cartridge_position: "below", compact: "off", alerts: "auto" }[field];
        // compact predates its two extra choices: keep writing true for the
        // icon layout so a card saved by an older editor still reads the same.
        if (field === "compact") return this._set(field, el.value === "off" ? undefined : el.value === "icon" ? true : el.value);
        this._set(field, el.value === dflt ? undefined : el.value);
        if (field === "cartridge_position") {
          this._root.querySelectorAll("[data-overlay-only]").forEach((row) => { row.hidden = el.value !== "overlay"; });
        }
      });
    });
    this._root.querySelectorAll('input[type="checkbox"][data-field]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const field = cb.dataset.field;
        if (["show_supplies", "show_message", "show_power", "show_parts", "show_counters", "more_info"].includes(field)) {
          // defaults to true -- only store the key when disabled
          this._set(field, cb.checked ? undefined : false);
        } else {
          this._set(field, cb.checked ? true : undefined);
        }
      });
    });
    this._root.querySelectorAll("input[data-hide-counter]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const fn = cb.dataset.hideCounter;
        const hidden = hiddenCounters(this._config);
        const list = COUNTER_ROWS.filter((v) => (v === fn ? cb.checked : hidden.includes(v)));
        this._set("hide_counters", list.length ? list : undefined);
      });
    });
    this._root.querySelectorAll("textarea[data-field]").forEach((ta) => {
      ta.addEventListener("change", () => {
        const list = this._mergeList(ta.dataset.field, ta.value);
        this._set(ta.dataset.field, list.length ? list : undefined);
      });
    });
  }
}

// ---------------------------------------------------------------------------

customElements.define("ha-printer-card", PrinterCard);
customElements.define("ha-printer-card-editor", PrinterCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "ha-printer-card",
  name: "HA Printer Card",
  description: "Printer card: an animated sheet while it prints, ink or toner levels, low-cartridge alert and the printer's own status message.",
  preview: true,
  documentationURL: "https://github.com/ADNPolymerase/ha-printer-card",
});
