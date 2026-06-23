// ============================================================
// data.js — Paquetes ISG · Agronorte — John Deere Precision Ag
// Cubre: Sembradoras · Tractores · Cosechadoras · Pulverizadoras
// Actualizar este archivo cuando cambien los códigos o precios
// ============================================================

const DATA = {

  // ============================================================
  // ██████  SEMBRADORAS
  // ============================================================

  // ----------------------------------------------------------
  // KIT DE LANZA SEEDSTAR
  // Común a todas las configuraciones con monitoreo
  // ----------------------------------------------------------
  kitLanza: [
    { code: "BPF11284", desc: "Cableado conector ISO 10,95M.", qty: 1 },
    { code: "AA70072",  desc: "Cableado SeedStar",             qty: 1 },
    { code: "AA70073",  desc: "Adaptador ISO → SeedStar",      qty: 1 },
    { code: "AA70074",  desc: "Conector alimentación 12v",     qty: 1 },
    { code: "AA102798", desc: "SeedStar2 32Bits",              qty: 1 },
    { code: "AT157547", desc: "Interruptor sensor de altura",  qty: 1 },
    { code: "A71505",   desc: "Soporte sensor de altura",      qty: 1 },
  ],

  // ----------------------------------------------------------
  // SENSORES DE MONITOREO — Tractor con conector ISO
  // ----------------------------------------------------------
  sensoresMonitoreo: {
    "16@52": [
      { code: "AJ61138", desc: "Cableado sensores lado derecho 16@52cm", qty: 1 },
      { code: "AJ61136", desc: "Cableado sensores central 16@52cm",      qty: 1 },
      { code: "AJ61135", desc: "Cableado sensores lado izquierdo 16@52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount",             qty: 16 },
    ],
    "18@52": [
      { code: "AJ61142", desc: "Cableado sensores lado derecho 18@52cm", qty: 1 },
      { code: "AJ61140", desc: "Cableado sensores central 18@52cm",      qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount",             qty: 18 },
    ],
    "20@52": [
      { code: "AA72059", desc: "Grupo de cables 20@52",       qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 20 },
    ],
    "22@52": [
      { code: "AA72059", desc: "Grupo de cables 22@52",       qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 22 },
    ],
    "24@52": [
      { code: "AA72059", desc: "Grupo de cables 24@52",       qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 24 },
    ],
    "+24 hasta 30@52": [
      { code: "AA71519", desc: "Cableado 31@52 Monitoreo + RC", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount",   qty: 30 },
    ],
  },

  // ----------------------------------------------------------
  // SENSORES DE MONITOREO — Con Row Command (rama diferente)
  // ----------------------------------------------------------
  sensoresRC: {
    "16@52": [
      { code: "AA72053", desc: "Cableado Mon + Row de 16@52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 16 },
    ],
    "18@52": [
      { code: "AA72059", desc: "Grupo de cables RC 18@52",    qty: 1 },
      { code: "AJ61909", desc: "Sensor de semilla AccuCount", qty: 18 },
    ],
    "20@52": [
      { code: "AA72059", desc: "Grupo de cables RC 20@52",    qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 20 },
    ],
    "22@52": [
      { code: "AA72059", desc: "Grupo de cables RC 22@52",    qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 22 },
    ],
    "24@52": [
      { code: "AA72059", desc: "Grupo de cables RC 24@52",    qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 24 },
    ],
    "+24 hasta 30@52": [
      { code: "AA72059", desc: "Grupo de cables RC +24@52",   qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla AccuCount", qty: 30 },
    ],
  },

  // ----------------------------------------------------------
  // DOSIS VARIABLE — Sensor de movimiento
  // ----------------------------------------------------------
  sensorMovimiento: [
    { code: "5PL44758", desc: "Rueda fónica sensor de movimiento", qty: 1 },
    { code: "AA92694",  desc: "Sensor velocidad de rueda",         qty: 1 },
    { code: "A61237",   desc: "Tuerca sensor de movimiento",       qty: 2 },
    { code: "5PL45197", desc: "Soporte sensor de movimiento",      qty: 1 },
  ],

  // ----------------------------------------------------------
  // DOSIS VARIABLE — Mandos hidráulicos
  // ----------------------------------------------------------
  mandosHidraulicos: [
    { code: "BA29574", desc: "Kit de mando",           qty: 1 },
    { code: "BA29800", desc: "Kit de mangueras",        qty: 1 },
    { code: "BA29573", desc: "Juego para cadena",       qty: 1 },
    { code: "A69997",  desc: "Muelle de torsión",       qty: 1 },
    { code: "A69996",  desc: "Resorte estirador",       qty: 1 },
    { code: "14M7274", desc: "Tuerca",                  qty: 2 },
    { code: "A44705",  desc: "Casquillo",               qty: 2 },
    { code: "24M7028", desc: "Arandela",                qty: 2 },
    { code: "19M7408", desc: "Tornillo",                qty: 2 },
  ],

  // ----------------------------------------------------------
  // CORTE POR SECCIONES — Rate Controller 3
  // ----------------------------------------------------------
  rateController: [
    { code: "0331PC",   desc: "Rate Controller 3 Líquido", qty: 1 },
    { code: "BPF11284", desc: "Cableado conector ISO",     qty: 1 },
  ],

  // ----------------------------------------------------------
  // Mapa surcos → número entero
  // ----------------------------------------------------------
  surcosCantidad: {
    "16@52": 16, "18@52": 18, "20@52": 20,
    "22@52": 22, "24@52": 24, "+24 hasta 30@52": 30,
  },

  // ----------------------------------------------------------
  // ROW COMMAND — Tipos de mando
  // ----------------------------------------------------------
  mandos: {
    "Mando a cadena": {
      items: [
        { code: "BA31572", desc: "Embrague mando cadena p/1740", qty_surcos: true },
      ],
    },
    "Mando Pro-Shaft - manchon": {
      items: [
        { code: "BA32756", desc: "Embrague proshaft p/vacuómetro 1740", qty: 1 },
        { code: "AA54374", desc: "Caja para proshaft",                   qty: 1 },
        { code: "AA57580", desc: "Proshaft (acople manchon)",            qty_surcos: true },
      ],
    },
    "Mando Pro-Shaft - Exagonal": {
      items: [
        { code: "AA81649", desc: "Embrague SC (exagonal)",  qty: 1 },
        { code: "AA54374", desc: "Caja para proshaft",      qty: 1 },
        { code: "AA57580", desc: "Proshaft (acople exag.)", qty_surcos: true },
      ],
    },
  },

  // ----------------------------------------------------------
  // ROW COMMAND — Embrague en la barra
  // ----------------------------------------------------------
  embrague: [
    { code: "AA81651", desc: "Embrague sección CW", qty: 1 },
  ],

  // ----------------------------------------------------------
  // ROW COMMAND — Módulos por surcos (automático)
  // ----------------------------------------------------------
  modulosPorSurcos: {
    "16@52":           { controlador: "AA76762", descCtrl: "ROW Command 2 EPM (11-20 mód.)", arnes: 2 },
    "18@52":           { controlador: "AA76762", descCtrl: "ROW Command 2 EPM (11-20 mód.)", arnes: 2 },
    "20@52":           { controlador: "AA76762", descCtrl: "ROW Command 2 EPM (11-20 mód.)", arnes: 2 },
    "22@52":           { controlador: "AA70059", descCtrl: "ROW Command 3 EPM (21-30 mód.)", arnes: 3 },
    "24@52":           { controlador: "AA70059", descCtrl: "ROW Command 3 EPM (21-30 mód.)", arnes: 3 },
    "+24 hasta 30@52": { controlador: "AA70059", descCtrl: "ROW Command 3 EPM (21-30 mód.)", arnes: 3 },
  },

  // ============================================================
  // ██████  TRACTORES
  // Familias: 5E · 6E · 6J (Patones/Duales) · 7J
  // Guiado:   ATU300 (centro abierto) · ATC300 (centro cerrado)
  // ============================================================

  tractores: {
    // ── 5E Sin Cabina ─────────────────────────────────────────
    "5E_sin_cabina_ATU": {
      label: "5E Sin Cabina — ATU300",
      repuestos: [
        { code: "PF90547",  desc: "Anti rotación línea E",      qty: 1 },
        { code: "PF12168",  desc: "Cubo John Deere",            qty: 1 },
        { code: "PF90687",  desc: "Cable poste monitor",        qty: 1 },
        { code: "T77857",   desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "A-T77857", desc: "Racord ATC300 serie E (alt)",qty: 1 },
        { code: "15H666",   desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "R259628",  desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "R259627",  desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "51M7043",  desc: "Racord ATC300 serie E",      qty: 1 },
      ],
      iams: 10,
      guiado: "ATU300",
    },
    // ── 5E Con Cabina ─────────────────────────────────────────
    "5E_con_cabina_ATU": {
      label: "5E Con Cabina — ATU300",
      repuestos: [
        { code: "BPF12136", desc: "Cable y tecla ATU300",      qty: 1 },
        { code: "PF12168",  desc: "Cubo John Deere",           qty: 1 },
        { code: "BPF11850", desc: "Cableado ATU300",           qty: 1 },
        { code: "PF90547",  desc: "Anti rotación línea E",     qty: 1 },
        { code: "BPF12124", desc: "Soporte monitor",           qty: 1 },
        { code: "BPF11356", desc: "Soporte receptor universal",qty: 1 },
      ],
      iams: 10,
      guiado: "ATU300",
    },
    // ── 6E ATU ────────────────────────────────────────────────
    "6E_ATU": {
      label: "6E — ATU300",
      repuestos: [
        { code: "BPF12136", desc: "Cable y tecla ATU300",       qty: 1 },
        { code: "PF12168",  desc: "Cubo John Deere",            qty: 1 },
        { code: "BPF11850", desc: "Cableado ATU300",            qty: 1 },
        { code: "PF90547",  desc: "Anti rotación línea E",      qty: 1 },
        { code: "BPF12124", desc: "Soporte monitor",            qty: 1 },
        { code: "BPF11356", desc: "Soporte receptor universal", qty: 1 },
        { code: "T77857",   desc: "Racord serie E",             qty: 1 },
        { code: "A-T77857", desc: "Racord serie E (alt)",       qty: 1 },
        { code: "15H666",   desc: "Racord serie E",             qty: 1 },
        { code: "R259628",  desc: "Racord serie E",             qty: 1 },
        { code: "R259627",  desc: "Racord serie E",             qty: 1 },
        { code: "51M7043",  desc: "Anillo tórico",              qty: 1 },
      ],
      iams: 10,
      guiado: "ATU300",
    },
    // ── 6J Patones ATU ────────────────────────────────────────
    "6J_patones_ATU": {
      label: "6J Patones — ATU300",
      repuestos: [
        { code: "PF90547",  desc: "Anti rotación línea E",      qty: 1 },
        { code: "PF12168",  desc: "Cubo John Deere",            qty: 1 },
        { code: "PF90687",  desc: "Cable poste monitor",        qty: 1 },
        { code: "T77857",   desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "A-T77857", desc: "Racord ATC300 serie E (alt)",qty: 1 },
        { code: "15H666",   desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "R259628",  desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "R259627",  desc: "Racord ATC300 serie E",      qty: 1 },
        { code: "51M7043",  desc: "Anillo tórico",              qty: 1 },
      ],
      iams: 10,
      guiado: "ATU300",
    },
    // ── 6J Duales ATI ATC300 ──────────────────────────────────
    "6J_duales_ATC": {
      label: "6J ATI Ready (Duales) — ATC300",
      repuestos: [
        { code: "T77613",   desc: "Anillo tórico",              qty: 1 },
        { code: "51M7045",  desc: "Anillo tórico",              qty: 1 },
        { code: "T77932",   desc: "Anillo tórico",              qty: 1 },
        { code: "AL231707", desc: "Carcasa",                    qty: 1 },
        { code: "L173495",  desc: "Espárrago",                  qty: 1 },
        { code: "PFP10470", desc: "Grupo de cables",            qty: 1 },
        { code: "SL207509", desc: "Juego de retenes",           qty: 1 },
        { code: "PF90687",  desc: "Cable poste monitor",        qty: 1 },
        { code: "38H5004",  desc: "Racord ATC300 serie 6J",     qty: 1 },
      ],
      iams: 12,
      guiado: "ATC300",
      componente: { code: "2250PC", desc: "AutoTrac™ Universal 300", qty: 1 },
    },
    // ── 6J Duales ATU ─────────────────────────────────────────
    "6J_duales_ATU": {
      label: "6J ATI Ready (Duales) — ATU300",
      repuestos: [
        { code: "bpf10848", desc: "Anti rot 6J",                qty: 1 },
        { code: "PF12168",  desc: "Cubo John Deere",            qty: 1 },
      ],
      iams: 8,
      guiado: "ATU300",
      componente: null,
    },
    // ── 6J Duales ATC (segunda variante) ─────────────────────
    "6J_duales_ATC2": {
      label: "6J (Duales) — ATC300 Centro Cerrado",
      repuestos: [
        { code: "R95493",   desc: "Moneda",                     qty: 1 },
        { code: "AL161388", desc: "Espaciador",                 qty: 1 },
        { code: "PFP10470", desc: "Grupo de cables",            qty: 1 },
        { code: "PF90687",  desc: "Cable poste monitor",        qty: 1 },
        { code: "T77857",   desc: "Racord serie E",             qty: 1 },
        { code: "51M7045",  desc: "Anillo tórico",              qty: 1 },
        { code: "38H5076",  desc: "Racord",                     qty: 1 },
        { code: "38H5069",  desc: "Conexión en T",              qty: 1 },
      ],
      iams: 12,
      guiado: "ATC300",
    },
    // ── 7J Ready ──────────────────────────────────────────────
    "7J_ready": {
      label: "7J Ready — Kit AMS",
      repuestos: [
        { code: "PF91010",  desc: "Kit de soportes escuadrados", qty: 1 },
        { code: "BPF12124", desc: "Soporte monitor",             qty: 1 },
      ],
      iams: 0,
      guiado: "ATU300",
    },
  },

  // ----------------------------------------------------------
  // TRACTORES — Componentes de guiado
  // ----------------------------------------------------------
  guiadoATU300: [
    { code: "BPF12136", desc: "Cable y tecla ATU300",          qty: 1 },
    { code: "BPF11850", desc: "Cableado ATU300",               qty: 1 },
    { code: "BPF10403", desc: "Kit de mazos de cables",        qty: 1 },
  ],
  guiadoATC300_abierto: [
    { code: "0590PC",   desc: "AutoTrac 300 — Centro Abierto", qty: 1 },
    { code: "PF90503",  desc: "Alimentación alta corriente",   qty: 1 },
  ],
  guiadoATC300_cerrado: [
    { code: "2250PC",   desc: "AutoTrac Universal 300",        qty: 1 },
  ],

  // ----------------------------------------------------------
  // KIT AMS COMÚN — PUKs + Display (se agrega al tractor)
  // Variantes: Gen5 / Gen5Plus · Módulo M / R · SF7500
  // ----------------------------------------------------------
  kitAMS: {
    "Gen5 — Módulo M": [
      { code: "9502PC",   desc: "PUK Gen5 + MTG R + Licencias Basic", qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
    ],
    "Gen5 — Módulo R": [
      { code: "9502PC",   desc: "PUK Gen5 + MTG R + Licencias Basic", qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
      { code: "PFA10882", desc: "Antena alta ganancia",                qty: 1 },
      { code: "AL225797", desc: "Conector",                            qty: 1 },
    ],
    "Gen5 Plus — Módulo M": [
      { code: "9503PC",   desc: "PUK Gen5 Plus + MTG R + Licencias",  qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
    ],
    "Gen5 Plus — Módulo R": [
      { code: "9503PC",   desc: "PUK Gen5 Plus + MTG R + Licencias",  qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
      { code: "PFA10882", desc: "Antena alta ganancia",                qty: 1 },
      { code: "AL225797", desc: "Conector",                            qty: 1 },
    ],
    "Componentes sueltos G5 — Módulo M": [
      { code: "04C0PC",   desc: "G5 Universal Display",                qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
      { code: "1100PC",   desc: "Receptor StarFire 7500 Universal",    qty: 1 },
      { code: "021UPC",   desc: "Módem JDLink M — 4G universal",       qty: 1 },
      { code: "AL212921", desc: "Grupo de cables",                     qty: 1 },
    ],
    "Componentes sueltos G5 — Módulo R": [
      { code: "04C0PC",   desc: "G5 Universal Display",                qty: 1 },
      { code: "PF90687",  desc: "Cable poste monitor",                 qty: 1 },
      { code: "1100PC",   desc: "Receptor StarFire 7500 Universal",    qty: 1 },
      { code: "021TPC",   desc: "Módem JDLink R — 4G",                 qty: 1 },
      { code: "PFA10882", desc: "Antena alta ganancia",                qty: 1 },
    ],
  },

  // ----------------------------------------------------------
  // MANO DE OBRA AMS — código interno
  // ----------------------------------------------------------
  iams: { code: "IAMS", desc: "Instalación AMS (hs)", precio: 70, iva: "21%" },

  // ============================================================
  // ██████  COSECHADORAS
  // ============================================================

  cosechadoras: {
    "STS — ATI Ready": {
      label: "Cosechadora STS — ATI Ready",
      kitATI: [
        { code: "PF90629",  desc: "Kit ATI Ready para cosechadoras STS", qty: 1 },
        { code: "PF90510",  desc: "Anti rotación PLA/STS",               qty: 1 },
        { code: "PF90890",  desc: "Anti rotación PLA/STS (alt)",         qty: 1 },
      ],
      iams: 12,
    },
  },

  // ============================================================
  // ██████  PULVERIZADORAS
  // ============================================================

  pulverizadoras: {
    "R4038 / R4045": {
      label: "Pulverizadora R4038 / R4045",
      componentes: [
        { code: "0331PC",     desc: "Rate Controller 3 Líquido",          qty: 1 },
        { code: "BPF11206",   desc: "Rate Controller Líquido 10 secciones",qty: 1 },
        { code: "5PL44226",   desc: "Arnés trasero — Rate Controller",     qty: 1 },
        { code: "5PL174597",  desc: "Arnés Rate Controller retrabajado",   qty: 1 },
        { code: "0534PC",     desc: "Activación control de secciones GS3", qty: 1 },
      ],
      iams: 8,
    },
  },

  // ============================================================
  // ██████  PRECIOS — USD + IVA 21%
  // Fuente: repuestos_componentes.csv + data histórico siembra
  // ============================================================
  precios: {
    // ── Sembradoras ─────────────────────────────────────────
    "BPF11284": { costo: 526.11,  precio: 568.39,  iva: "21%" },
    "AA70072":  { costo: 612.57,  precio: 741.21,  iva: "21%" },
    "AA70073":  { costo: 195.15,  precio: 236.13,  iva: "21%" },
    "AA70074":  { costo: 102.28,  precio: 123.76,  iva: "21%" },
    "AA102798": { costo: 1535.86, precio: 1858.39, iva: "21%" },
    "AT157547": { costo: 73.00,   precio: 88.33,   iva: "21%" },
    "A71505":   { costo: 51.36,   precio: 62.15,   iva: "21%" },
    "AJ61138":  { costo: 197.40,  precio: 238.85,  iva: "21%" },
    "AJ61136":  { costo: 127.57,  precio: 154.36,  iva: "21%" },
    "AJ61135":  { costo: 320.09,  precio: 387.31,  iva: "21%" },
    "AJ61142":  { costo: 65.27,   precio: 78.98,   iva: "21%" },
    "AJ61140":  { costo: 461.68,  precio: 558.63,  iva: "21%" },
    "AA72059":  { costo: 2789.66, precio: 3375.49, iva: "21%" },
    "AA71519":  { costo: 3746.67, precio: 4533.47, iva: "21%" },
    "AA61909":  { costo: 172.72,  precio: 208.99,  iva: "21%" },
    "AJ61909":  { costo: 172.72,  precio: 208.99,  iva: "21%" },
    "AA72053":  { costo: 2256.38, precio: 2730.22, iva: "21%" },
    "5PL44758": { costo: 29.71,   precio: 35.95,   iva: "21%" },
    "AA92694":  { costo: 299.03,  precio: 361.83,  iva: "21%" },
    "A61237":   { costo: 11.14,   precio: 13.48,   iva: "21%" },
    "5PL45197": { costo: 7.02,    precio: 8.49,    iva: "21%" },
    "BA29574":  { costo: 7689.44, precio: 9304.22, iva: "21%" },
    "BA29800":  { costo: 818.14,  precio: 989.95,  iva: "21%" },
    "BA29573":  { costo: 99.62,   precio: 120.54,  iva: "21%" },
    "A69997":   { costo: 11.70,   precio: 14.16,   iva: "21%" },
    "A69996":   { costo: 13.52,   precio: 17.17,   iva: "21%" },
    "14M7274":  { costo: 0.31,    precio: 0.38,    iva: "21%" },
    "A44705":   { costo: 16.57,   precio: 20.05,   iva: "21%" },
    "24M7028":  { costo: 0.29,    precio: 0.35,    iva: "21%" },
    "19M7408":  { costo: 1.08,    precio: 1.37,    iva: "21%" },
    "0331PC":   { costo: 3645.00, precio: 2952.45, iva: "21%" },
    "BA31572":  { costo: 797.42,  precio: 861.50,  iva: "21%" },
    "BA32756":  { costo: 706.04,  precio: 854.31,  iva: "21%" },
    "AA81649":  { costo: 543.84,  precio: 658.05,  iva: "21%" },
    "AA54374":  { costo: 186.46,  precio: 225.62,  iva: "21%" },
    "AA57580":  { costo: 104.45,  precio: 126.38,  iva: "21%" },
    "AA81651":  { costo: 1666.80, precio: 2016.83, iva: "21%" },
    "AA76762":  { costo: 1110.52, precio: 1343.73, iva: "21%" },
    "AA70059":  { costo: 1062.72, precio: 1285.89, iva: "21%" },
    "AH224250": { costo: 405.77,  precio: 490.98,  iva: "21%" },
    // ── Tractores / AMS ─────────────────────────────────────
    "9502PC":   { costo: 3645.00, precio: 4500.00, iva: "21%" },
    "9503PC":   { costo: 4374.00, precio: 5400.00, iva: "21%" },
    "04C0PC":   { costo: 6880.95, precio: 8495.00, iva: "21%" },
    "04C1PC":   { costo: 7852.95, precio: 9695.00, iva: "21%" },
    "PF90687":  { costo: 142.34,  precio: 172.23,  iva: "21%" },
    "PFA10882": { costo: 165.38,  precio: 200.11,  iva: "21%" },
    "021TPC":   { costo: 364.50,  precio: 450.00,  iva: "21%" },
    "021UPC":   { costo: 441.45,  precio: 545.00,  iva: "21%" },
    "AL212921": { costo: 13.80,   precio: 16.70,   iva: "21%" },
    "AL225797": { costo: 87.76,   precio: 106.19,  iva: "21%" },
    "1100PC":   { costo: 3483.00, precio: 4300.00, iva: "21%" },
    "1040PC":   { costo: 3483.00, precio: 4300.00, iva: "21%" },
    "0908PC":   { costo: 3159.00, precio: 3900.00, iva: "21%" },
    "1041PC":   { costo: 6075.00, precio: 7500.00, iva: "21%" },
    "BPF12136": { costo: 269.16,  precio: 325.68,  iva: "21%" },
    "BPF11850": { costo: 582.34,  precio: 704.63,  iva: "21%" },
    "BPF10403": { costo: 191.52,  precio: 231.74,  iva: "21%" },
    "BPF12124": { costo: 101.57,  precio: 122.90,  iva: "21%" },
    "BPF11356": { costo: 274.23,  precio: 331.82,  iva: "21%" },
    "PF90547":  { costo: 71.16,   precio: 86.10,   iva: "21%" },
    "PF12168":  { costo: 100.95,  precio: 122.15,  iva: "21%" },
    "T77857":   { costo: 2.10,    precio: 2.54,    iva: "21%" },
    "A-T77857": { costo: 1.76,    precio: 2.13,    iva: "21%" },
    "15H666":   { costo: 3.73,    precio: 4.51,    iva: "21%" },
    "R259628":  { costo: 0.00,    precio: 0.00,    iva: "21%" },
    "R259627":  { costo: 39.74,   precio: 48.09,   iva: "21%" },
    "51M7043":  { costo: 1.20,    precio: 1.45,    iva: "21%" },
    "bpf10848": { costo: 96.60,   precio: 116.89,  iva: "21%" },
    "0590PC":   { costo: 2835.00, precio: 3500.00, iva: "21%" },
    "2250PC":   { costo: 1944.00, precio: 2400.00, iva: "21%" },
    "PF90503":  { costo: 295.32,  precio: 357.34,  iva: "21%" },
    "PF90363":  { costo: 96.60,   precio: 116.89,  iva: "21%" },
    "T77613":   { costo: 0.22,    precio: 0.27,    iva: "21%" },
    "51M7045":  { costo: 2.41,    precio: 2.92,    iva: "21%" },
    "T77932":   { costo: 1.55,    precio: 1.88,    iva: "21%" },
    "AL231707": { costo: 305.25,  precio: 369.35,  iva: "21%" },
    "L173495":  { costo: 10.21,   precio: 12.35,   iva: "21%" },
    "PFP10470": { costo: 88.14,   precio: 106.65,  iva: "21%" },
    "SL207509": { costo: 11.14,   precio: 13.48,   iva: "21%" },
    "38H5004":  { costo: 29.83,   precio: 36.09,   iva: "21%" },
    "R95493":   { costo: 2.53,    precio: 3.06,    iva: "21%" },
    "AL161388": { costo: 465.85,  precio: 563.68,  iva: "21%" },
    "38H5076":  { costo: 18.00,   precio: 21.78,   iva: "21%" },
    "38H5069":  { costo: 41.61,   precio: 50.35,   iva: "21%" },
    "PF91010":  { costo: 121.81,  precio: 147.39,  iva: "21%" },
    // ── Cosechadoras ────────────────────────────────────────
    "PF90629":  { costo: 5961.19, precio: 7213.04, iva: "21%" },
    "PF90510":  { costo: 80.84,   precio: 97.82,   iva: "21%" },
    "PF90890":  { costo: 33.38,   precio: 40.39,   iva: "21%" },
    // ── Pulverizadoras ──────────────────────────────────────
    "BPF11206": { costo: 518.36,  precio: 627.22,  iva: "21%" },
    "5PL44226": { costo: 374.65,  precio: 453.33,  iva: "21%" },
    "5PL174597":{ costo: 180.00,  precio: 217.80,  iva: "21%" },
    "0534PC":   { costo: 2673.00, precio: 3300.00, iva: "21%" },
  },

};
