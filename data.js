// ============================================================
// data.js — Códigos y configuraciones de Tecnología de Siembra
// Agronorte — Actualizar este archivo cuando cambien los códigos
// ============================================================

const DATA = {

  // ----------------------------------------------------------
  // KIT DE LANZA SEEDSTAR
  // Común a todas las configuraciones con monitoreo
  // ----------------------------------------------------------
  kitLanza: [
    { code: "BPF11284", desc: "Kit de Lanza SeedStar — arnés principal", qty: 1 },
    { code: "AA70072",  desc: "Módulo SeedStar XP",                       qty: 1 },
    { code: "AA70073",  desc: "Arnés extensión",                           qty: 1 },
    { code: "AA70074",  desc: "Conector ISO",                              qty: 1 },
    { code: "AA102798", desc: "Soporte lanza",                             qty: 1 },
    { code: "AT157547", desc: "Cable conexión",                            qty: 1 },
    { code: "A71505",   desc: "Adaptador sensor",                          qty: 1 },
  ],

  // ----------------------------------------------------------
  // SENSORES DE MONITOREO — Tractor con conector ISO
  // Clave: "16@52", "18@52", "20@52", "22@52", "24@52", "+24 hasta 30@52"
  // ----------------------------------------------------------
  sensoresMonitoreo: {
    "16@52": [
      { code: "AJ61138", desc: "Sensor siembra 16-52 tipo A", qty: 1 },
      { code: "AJ61136", desc: "Sensor siembra 16-52 tipo B", qty: 1 },
      { code: "AJ61135", desc: "Sensor siembra 16-52 tipo C", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",     qty: 16 },
    ],
    "18@52": [
      { code: "AJ61142", desc: "Sensor siembra 18-52 tipo A", qty: 1 },
      { code: "AJ61140", desc: "Sensor siembra 18-52 tipo B", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",     qty: 18 },
    ],
    "20@52": [
      { code: "AA72059", desc: "Sensor siembra 20-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble", qty: 20 },
    ],
    "22@52": [
      { code: "AA72059", desc: "Sensor siembra 22-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble", qty: 22 },
    ],
    "24@52": [
      { code: "AA72059", desc: "Sensor siembra 24-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble", qty: 24 },
    ],
    "+24 hasta 30@52": [
      { code: "AA71519", desc: "Sensor siembra +24 hasta 30@52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",        qty: 30 },
    ],
  },

  // ----------------------------------------------------------
  // SENSORES DE MONITOREO — Con Row Command (rama diferente)
  // ----------------------------------------------------------
  sensoresRC: {
    "16@52": [
      { code: "AA72053", desc: "Sensor monitoreo RC 16-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",   qty: 16 },
    ],
    "18@52": [
      { code: "AA72059", desc: "Sensor monitoreo RC 18-52", qty: 1 },
      { code: "AJ61909", desc: "Sensor de semilla doble",   qty: 18 },
    ],
    "20@52": [
      { code: "AA72059", desc: "Sensor monitoreo RC 20-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",   qty: 20 },
    ],
    "22@52": [
      { code: "AA72059", desc: "Sensor monitoreo RC 22-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",   qty: 22 },
    ],
    "24@52": [
      { code: "AA72059", desc: "Sensor monitoreo RC 24-52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",   qty: 24 },
    ],
    "+24 hasta 30@52": [
      { code: "AA72059", desc: "Sensor monitoreo RC +24@52", qty: 1 },
      { code: "AA61909", desc: "Sensor de semilla doble",    qty: 30 },
    ],
  },

  // ----------------------------------------------------------
  // DOSIS VARIABLE — Sensor de movimiento
  // ----------------------------------------------------------
  sensorMovimiento: [
    { code: "5PL44758", desc: "Sensor movimiento principal",  qty: 1 },
    { code: "AA92694",  desc: "Soporte sensor movimiento",    qty: 1 },
    { code: "A61237",   desc: "Cable sensor movimiento",      qty: 2 },
    { code: "5PL45197", desc: "Conector sensor movimiento",   qty: 1 },
  ],

  // ----------------------------------------------------------
  // DOSIS VARIABLE — Mandos hidráulicos (2 módulos base)
  // ----------------------------------------------------------
  mandosHidraulicos: [
    { code: "BA29574", desc: "Módulo hidráulico principal", qty: 1 },
    { code: "BA29800", desc: "Electroválvula",              qty: 1 },
    { code: "BA29573", desc: "Bloque hidráulico",           qty: 1 },
    { code: "A69997",  desc: "Manguera alta presión",       qty: 1 },
    { code: "A69996",  desc: "Manguera retorno",            qty: 1 },
    { code: "14M7274", desc: "Fitting hidráulico",          qty: 2 },
    { code: "A44705",  desc: "Adaptador hidráulico",        qty: 2 },
    { code: "24M7028", desc: "Sello hidráulico",            qty: 2 },
    { code: "19M7408", desc: "Tornillo fijación",           qty: 2 },
  ],

  // ----------------------------------------------------------
  // CORTE POR SECCIONES — Rate Controller 3
  // ----------------------------------------------------------
  rateController: [
    { code: "0331PC",   desc: "Rate Controller 3",    qty: 1 },
    { code: "BPF11284", desc: "Arnés conexión RC",    qty: 1 },
  ],

  // ----------------------------------------------------------
  // ROW COMMAND — Tipos de mando
  // nota: los códigos con "*" varían según cantidad de surcos
  // ----------------------------------------------------------
  mandos: {
    "Mando a cadena": {
      items: [
        { code: "BA31572", desc: "Mando a cadena", qty: "*" },
      ],
      nota: "Código BA31572: cantidad según número de surcos",
    },
    "Mando Pro-Shaft - manchon": {
      items: [
        { code: "BA32756", desc: "Pro-Shaft manchon",  qty: 1 },
        { code: "AA54374", desc: "Eje adaptador",      qty: 1 },
        { code: "AA57580", desc: "Acople manchon",     qty: "*" },
      ],
      nota: "Código AA57580: cantidad según número de surcos",
    },
    "Mando Pro-Shaft - Exagonal": {
      items: [
        { code: "AA81649", desc: "Pro-Shaft exagonal", qty: 1 },
        { code: "AA54374", desc: "Eje adaptador",      qty: 1 },
        { code: "AA57580", desc: "Acople exagonal",    qty: "*" },
      ],
      nota: "Código AA57580: cantidad según número de surcos",
    },
  },

  // ----------------------------------------------------------
  // ROW COMMAND — Embrague en la barra
  // ----------------------------------------------------------
  embrague: [
    { code: "AA81651", desc: "Embrague en la barra", qty: 1 },
  ],

  // ----------------------------------------------------------
  // ROW COMMAND — Módulos (varía por rango de surcos)
  // ----------------------------------------------------------
  modulos: {
    "1 a 10 módulos": [
      { code: "AA76762",   desc: "Controlador módulo (1-10)",  qty: 1 },
      { code: "AH224250",  desc: "Arnés módulo",               qty: 1 },
    ],
    "11 a 20 módulos": [
      { code: "AA76762",   desc: "Controlador módulo (11-20)", qty: 1 },
      { code: "AH224250",  desc: "Arnés módulo",               qty: 2 },
    ],
    "21 a 30 módulos": [
      { code: "AA70059",   desc: "Controlador módulo (21-30)", qty: 1 },
      { code: "AH224250",  desc: "Arnés módulo",               qty: 3 },
    ],
  },

};
