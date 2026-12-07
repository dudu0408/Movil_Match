var preferencias = [];      
var presMin = 0;            
var presMax = 0;           
var metodoPago = "efectivo";
var rutaElegida = null;     
var mejorRuta = null;       
var rutaBarata = null;      
var vistaActual = "inicio"; 
var categoriaActual = "hoteles";
var marcadorUsuario = null;
var marcadorResultados = null;
var marcadorDestino = null;

var ubicacionLista = false;     
var origenEsUbicacion = false;  

var origenPunto = null;         
var origenPuntoTexto = "";      
var destinoPunto = null;        
var destinoPuntoTexto = "";

var lugaresGuardados = [];  
var misRutas = [];          
var viajes = [];            
var perfil = { nombre: "", correo: "", direccion: "", presupuesto: "" };
var idioma = "es";

var califGeneral = {};      
var califPersonal = {};     
var busquedasGlobal = {};   
var rutaACalificar = null;  
var estrellasElegidas = 0;

var cuenta = null;
var claveAlmacen = "movilmatch";


var ZONA_CENTRO = {
  parada: [19.30926992153678, -98.23531104237593],
  radio: 1500
};

var RADIO_ORIGEN = 2000;
var RADIO_DESTINO = 800;

var VELOCIDAD_KMH = { taxi: 35, uber: 35, compartido: 30, combi: 30, publico: 25, autobus: 40, caminando: 5 };


var rutas = [
  {
    id: 1, nombre: "Santa Ana Mercado", color: "#2b7de9", tipo: "combi",
    precio: 8, desde: true, pago: ["efectivo"], presupuestoIdeal: 200,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la base", en: "At the base" },
    paradas: [
      { nombre: "Clínica 08", punto: [19.32710878664964, -98.22813047800658] },
      { nombre: "Aurrera Santa Ana", punto: [19.315821480854904, -98.20152306393554] }
    ],
    destino: [19.31868146754348, -98.1945039222902],
    destinoNombre: "Santa Ana (Mercado)",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 2, nombre: "Santa Ana Elite", color: "#8e44d6", tipo: "combi",
    precio: 9, desde: true, pago: ["efectivo"], presupuestoIdeal: 200,
    base: [19.30251667669033, -98.24359310505861],
    abordaje: [19.319791297943937, -98.23826477142283],
    abordajeTexto: { es: "En el punto marcado en el mapa", en: "At the point marked on the map" },
    paradas: [
      { nombre: "Clínica 08", punto: [19.32710878664964, -98.22813047800658] },
      { nombre: "Panadería Jugarsu", punto: [19.314364857016894, -98.19572819092052] }
    ],
    destino: [19.31868146754348, -98.1945039222902],
    destinoNombre: "Santa Ana (Mercado)",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 3, nombre: "San Martín Pista Ixtacuixtla", color: "#e8b422", tipo: "combi",
    precio: 8, desde: true, pago: ["efectivo"], presupuestoIdeal: 200,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la base", en: "At the base" },
    paradas: [
      { nombre: "Ixtacuixtla", punto: [19.327016875709017, -98.37731810559846] },
      { nombre: "Chedraui", punto: [19.28925123340979, -98.42327897557784] }
    ],
    destino: [19.28216368468942, -98.4318068808199],
    destinoNombre: "San Martín Texmelucan",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 4, nombre: "Tlaxcala – Apizaco Express", color: "#16a085", tipo: "compartido",
    precio: 25, desde: true, pago: ["efectivo"], presupuestoIdeal: 100,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.4135, -98.1440],
    destinoNombre: "Apizaco",
    puntos: { tiempo: 3, salud: 2, seguridad: 2, comodidad: 2 }
  },

  {
    id: 5, nombre: "Tlaxcala – Puebla CAPU", color: "#e67e22", tipo: "autobus",
    precio: 55, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 200,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [
      { nombre: "Zacatelco", punto: [19.2167, -98.2442] }
    ],
    destino: [19.0614, -98.1689],
    destinoNombre: "Puebla (CAPU)",
    puntos: { tiempo: 3, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 6, nombre: "Tlaxcala – Huamantla", color: "#d6336c", tipo: "autobus",
    precio: 35, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 150,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.3139, -97.9246],
    destinoNombre: "Huamantla",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 7, nombre: "Tlaxcala – Calpulalpan", color: "#6c5ce7", tipo: "autobus",
    precio: 45, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 150,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.5906, -98.5672],
    destinoNombre: "Calpulalpan",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 8, nombre: "Tlaxcala – Tlaxco", color: "#0984e3", tipo: "autobus",
    precio: 50, desde: false, pago: ["efectivo"], presupuestoIdeal: 150,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.6194, -98.1172],
    destinoNombre: "Tlaxco",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 9, nombre: "Tlaxcala – Zacatelco Combi", color: "#00b894", tipo: "combi",
    precio: 15, desde: true, pago: ["efectivo"], presupuestoIdeal: 100,
    base: [19.3139, -98.2404],
    abordaje: [19.3139, -98.2404],
    abordajeTexto: { es: "En el Centro (Plaza de la Constitución)", en: "Downtown (Plaza de la Constitución)" },
    paradas: [],
    destino: [19.2167, -98.2442],
    destinoNombre: "Zacatelco",
    puntos: { tiempo: 2, salud: 2, seguridad: 2, comodidad: 2 }
  },

  {
    id: 10, nombre: "Chiautempan – Contla", color: "#fd79a8", tipo: "combi",
    precio: 12, desde: true, pago: ["efectivo"], presupuestoIdeal: 100,
    base: [19.3139, -98.2404],
    abordaje: [19.3139, -98.2404],
    abordajeTexto: { es: "En el Centro (Plaza de la Constitución)", en: "Downtown (Plaza de la Constitución)" },
    paradas: [],
    destino: [19.32, -98.17],
    destinoNombre: "Contla de Juan Cuamatzi",
    puntos: { tiempo: 2, salud: 2, seguridad: 2, comodidad: 2 }
  },

  {
    id: 11, nombre: "Tlaxcala – San Pablo del Monte", color: "#e17055", tipo: "combi",
    precio: 18, desde: true, pago: ["efectivo"], presupuestoIdeal: 100,
    base: [19.3139, -98.2404],
    abordaje: [19.3139, -98.2404],
    abordajeTexto: { es: "En el Centro (Plaza de la Constitución)", en: "Downtown (Plaza de la Constitución)" },
    paradas: [],
    destino: [19.1167, -98.1833],
    destinoNombre: "San Pablo del Monte",
    puntos: { tiempo: 2, salud: 2, seguridad: 2, comodidad: 2 }
  },

  {
    id: 12, nombre: "Tlaxcala – Cholula", color: "#00cec9", tipo: "autobus",
    precio: 60, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 200,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [
      { nombre: "San Pablo del Monte (carretera)", punto: [19.1167, -98.1833] }
    ],
    destino: [19.0633, -98.3033],
    destinoNombre: "Cholula",
    puntos: { tiempo: 2, salud: 3, seguridad: 3, comodidad: 3 }
  },

  {
    id: 13, nombre: "Tlaxcala – CDMX (TAPO)", color: "#2d3436", tipo: "autobus",
    precio: 190, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 300,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [
      { nombre: "Puebla (CAPU)", punto: [19.0614, -98.1689] }
    ],
    destino: [19.4262, -99.116],
    destinoNombre: "Ciudad de México (TAPO)",
    puntos: { tiempo: 1, salud: 2, seguridad: 3, comodidad: 3 }
  },

  {
    id: 14, nombre: "Tlaxcala – Panotla", color: "#a29bfe", tipo: "combi",
    precio: 10, desde: true, pago: ["efectivo"], presupuestoIdeal: 100,
    base: [19.3139, -98.2404],
    abordaje: [19.3139, -98.2404],
    abordajeTexto: { es: "En el Centro (Plaza de la Constitución)", en: "Downtown (Plaza de la Constitución)" },
    paradas: [],
    destino: [19.3156, -98.2825],
    destinoNombre: "Panotla",
    puntos: { tiempo: 2, salud: 2, seguridad: 2, comodidad: 2 }
  },

  {
    id: 15, nombre: "Taxi Tlaxcala – Puebla Centro", color: "#fdcb6e", tipo: "taxi",
    precio: 380, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 0,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.0438, -98.1982],
    destinoNombre: "Puebla Centro",
    puntos: { tiempo: 3, salud: 3, seguridad: 3, comodidad: 3 }
  },

  {
    id: 16, nombre: "Autobús Tlaxcala – Apizaco", color: "#55efc4", tipo: "autobus",
    precio: 30, desde: false, pago: ["efectivo", "tarjeta"], presupuestoIdeal: 100,
    base: [19.322278277770376, -98.23759672512061],
    abordaje: [19.322278277770376, -98.23759672512061],
    abordajeTexto: { es: "En la Central de Autobuses", en: "At the Bus Station" },
    paradas: [],
    destino: [19.4135, -98.144],
    destinoNombre: "Apizaco",
    puntos: { tiempo: 2, salud: 2, seguridad: 3, comodidad: 3 }
  }
];

// Rutas caminando: cada ruta tiene su versión a pie, con las MISMAS coordenadas
// (base, abordaje, paradas y destino) y un tiempo calculado a 5 km/h.
var DESFASE_CAMINANDO = 100;   // la ruta caminando de la ruta 3 es la 103

function puntosCaminando() {
  return { tiempo: 1, salud: 3, seguridad: 2, comodidad: 1 };   // salud siempre 3 al caminar
}

function crearRutaCaminando(ruta) {
  var copia = {
    id: ruta.id + DESFASE_CAMINANDO,
    rutaBase: ruta.id,
    nombre: "Caminando · " + ruta.nombre,
    color: ruta.color, tipo: "caminando",
    precio: 0, desde: false, pago: [], presupuestoIdeal: 0,
    base: ruta.base.slice(),
    abordaje: ruta.abordaje.slice(),
    abordajeTexto: { es: ruta.abordajeTexto.es, en: ruta.abordajeTexto.en },
    paradas: ruta.paradas.map(function (p) { return { nombre: p.nombre, punto: p.punto.slice() }; }),
    destino: ruta.destino.slice(),
    destinoNombre: ruta.destinoNombre
  };
  copia.puntos = puntosCaminando();
  return copia;
}

rutas = rutas.concat(rutas.map(crearRutaCaminando));

// Taxis y Uber (ids 17 a 24). Los precios son estimados y se pueden editar desde el CRUD.
// Salen de la Central de Autobuses o del Centro y usan los mismos destinos que las demás rutas.
var PUNTO_CENTRAL = [19.322278277770376, -98.23759672512061];
var PUNTO_CENTRO = [19.3139, -98.2404];
var TEXTO_CENTRAL = { es: "En la Central de Autobuses", en: "At the Bus Station" };
var TEXTO_SITIO = { es: "En el sitio de taxis del Centro (Plaza de la Constitución)", en: "At the downtown taxi stand (Plaza de la Constitución)" };
var TEXTO_UBER = { es: "Donde pidas el viaje (punto de recogida en el Centro)", en: "Wherever you request the ride (pickup point downtown)" };

function crearRutaPrivada(id, tipo, nombre, color, precio, pago, abordaje, abordajeTexto, destino, destinoNombre, puntos) {
  return {
    id: id, nombre: nombre, color: color, tipo: tipo,
    precio: precio, desde: tipo === "uber", pago: pago, presupuestoIdeal: 0,
    base: abordaje.slice(), abordaje: abordaje.slice(), abordajeTexto: abordajeTexto,
    paradas: [], destino: destino, destinoNombre: destinoNombre, puntos: puntos
  };
}

var PUNTOS_TAXI = { tiempo: 3, salud: 2, seguridad: 2, comodidad: 3 };
var PUNTOS_UBER = { tiempo: 3, salud: 2, seguridad: 3, comodidad: 3 };

rutas = rutas.concat([
  crearRutaPrivada(17, "taxi", "Taxi Tlaxcala – Santa Ana", "#f9ca24", 80, ["efectivo"], PUNTO_CENTRO, TEXTO_SITIO, [19.31868146754348, -98.1945039222902], "Santa Ana (Mercado)", PUNTOS_TAXI),
  crearRutaPrivada(18, "taxi", "Taxi Tlaxcala – Apizaco", "#f0932b", 350, ["efectivo"], PUNTO_CENTRAL, TEXTO_CENTRAL, [19.4135, -98.1440], "Apizaco", PUNTOS_TAXI),
  crearRutaPrivada(19, "taxi", "Taxi Tlaxcala – Huamantla", "#e1b12c", 450, ["efectivo"], PUNTO_CENTRAL, TEXTO_CENTRAL, [19.3139, -97.9246], "Huamantla", PUNTOS_TAXI),
  crearRutaPrivada(20, "taxi", "Taxi Tlaxcala – Panotla", "#fbc531", 70, ["efectivo"], PUNTO_CENTRO, TEXTO_SITIO, [19.3156, -98.2825], "Panotla", PUNTOS_TAXI),
  crearRutaPrivada(21, "uber", "Uber Tlaxcala – Santa Ana", "#2d3436", 70, ["efectivo", "tarjeta"], PUNTO_CENTRO, TEXTO_UBER, [19.31868146754348, -98.1945039222902], "Santa Ana (Mercado)", PUNTOS_UBER),
  crearRutaPrivada(22, "uber", "Uber Tlaxcala – Apizaco", "#4b4b4b", 320, ["efectivo", "tarjeta"], PUNTO_CENTRO, TEXTO_UBER, [19.4135, -98.1440], "Apizaco", PUNTOS_UBER),
  crearRutaPrivada(23, "uber", "Uber Tlaxcala – Huamantla", "#636e72", 420, ["efectivo", "tarjeta"], PUNTO_CENTRO, TEXTO_UBER, [19.3139, -97.9246], "Huamantla", PUNTOS_UBER),
  crearRutaPrivada(24, "uber", "Uber Tlaxcala – Puebla Centro", "#353b48", 520, ["efectivo", "tarjeta"], PUNTO_CENTRO, TEXTO_UBER, [19.0438, -98.1982], "Puebla Centro", PUNTOS_UBER)
]);

var rutasActuales = [];     

var lugaresBase = [
  { etiqueta: "Centro de Tlaxcala",
    nombres: ["centro de tlaxcala", "tlaxcala centro", "centro", "plaza de la constitucion"],
    punto: [19.3139, -98.2404] },
  { etiqueta: "Santa Ana",
    nombres: ["santa ana chiautempan", "mercado de santa ana", "santa ana", "chiautempan"],
    punto: [19.31868146754348, -98.1945039222902] },
  { etiqueta: "San Martín Texmelucan",
    nombres: ["san martin texmelucan", "texmelucan", "san martin"],
    punto: [19.28216368468942, -98.4318068808199] },
  { etiqueta: "Apizaco", nombres: ["apizaco"], punto: [19.4135, -98.1440] },
  { etiqueta: "Puebla (CAPU)", nombres: ["puebla", "capu"], punto: [19.0614, -98.1689] },
  { etiqueta: "Huamantla", nombres: ["huamantla"], punto: [19.3139, -97.9246] },
  { etiqueta: "Calpulalpan", nombres: ["calpulalpan"], punto: [19.5906, -98.5672] },
  { etiqueta: "Tlaxco", nombres: ["tlaxco"], punto: [19.6194, -98.1172] },
  { etiqueta: "Zacatelco", nombres: ["zacatelco"], punto: [19.2167, -98.2442] },
  { etiqueta: "Contla de Juan Cuamatzi", nombres: ["contla"], punto: [19.3200, -98.1700] },
  { etiqueta: "San Pablo del Monte", nombres: ["san pablo del monte", "san pablo"], punto: [19.1167, -98.1833] },
  { etiqueta: "Cholula", nombres: ["cholula"], punto: [19.0633, -98.3033] },
  { etiqueta: "Ciudad de México (TAPO)", nombres: ["ciudad de mexico", "cdmx", "tapo"], punto: [19.4262, -99.1160] },
  { etiqueta: "Panotla", nombres: ["panotla"], punto: [19.3156, -98.2825] },
  { etiqueta: "Puebla Centro", nombres: ["puebla centro", "zocalo de puebla"], punto: [19.0438, -98.1982] }
];
var lugaresConocidos = [];


var lugares = [
  { id: 1, cat: "hoteles", nombre: "Hotel Plaza Central", precio: 650,
    es: "Habitaciones cómodas a unos pasos del centro.", en: "Comfortable rooms steps from downtown." },
  { id: 2, cat: "hoteles", nombre: "Hotel Los Volcanes", precio: 820,
    es: "Vista a las montañas y desayuno incluido.", en: "Mountain views and breakfast included." },
  { id: 3, cat: "hoteles", nombre: "Posada del Centro", precio: 480,
    es: "Opción económica y tranquila.", en: "Quiet, budget-friendly option." },

  { id: 4, cat: "comida", nombre: "Cocina Tlaxcalteca", precio: 150,
    es: "Platillos tradicionales de la región.", en: "Traditional regional dishes." },
  { id: 5, cat: "comida", nombre: "Café del Parque", precio: 90,
    es: "Café, pan y desayunos ligeros.", en: "Coffee, bread and light breakfasts." },
  { id: 6, cat: "comida", nombre: "Taquería La Esquina", precio: 70,
    es: "Tacos rápidos y buen precio.", en: "Quick tacos at a good price." },

  { id: 7, cat: "transporte", nombre: "Central de Autobuses", precio: 40,
    es: "Salidas a ciudades cercanas.", en: "Departures to nearby cities." },
  { id: 8, cat: "transporte", nombre: "Terminal de Combis Centro", precio: 12,
    es: "Rutas urbanas de transporte público.", en: "Urban public transport routes." },
  { id: 9, cat: "transporte", nombre: "Sitio de Taxis Plaza", precio: 45,
    es: "Taxis disponibles todo el día.", en: "Taxis available all day." }
];

var textos = {
  es: {
    menu_descubrir: "Descubrir", menu_biblioteca: "Biblioteca",
    menu_inicio: "Inicio", menu_buscar: "Buscar", menu_ubicacion: "Ubicación",
    menu_lugares: "Lugares guardados", menu_rutas: "Mis rutas", menu_perfil: "Perfil", menu_idioma: "Idioma",

    ph_destino: "Escribe tu destino o toca el mapa", ph_origen: "Tu ubicación", ph_origen_manual: "Escribe tu origen",
    definir_ruta: "Definir ruta",
    btn_ruta: "Seleccionar preferencias",

    pref_titulo: "Preferencias de viaje",
    pref_sub: "Elige qué priorizar en tu ruta. Puedes combinar más de una opción.",
    sel_actual: "Selección actual", ninguna: "Ninguna", activas: "activas", y: " y ",
    pref_tiempo: "Tiempo", pref_tiempo_d: "Prioriza la ruta más rápida y los tiempos de llegada más estables.",
    pref_salud: "Salud", pref_salud_d: "Busca opciones más cómodas para caminar, pausas y bienestar durante el trayecto. Incluye las rutas caminando.",
    pref_seguridad: "Seguridad", pref_seguridad_d: "Prefiere rutas con mejor iluminación, mayor actividad y trayectos más tranquilos.",
    pref_comodidad: "Comodidad", pref_comodidad_d: "Busca menos cambios, menos caminata y una experiencia más relajada.",
    continuamos: "¿Continuamos?", continuamos_d: "Estas preferencias se usarán para personalizar tu recomendación de ruta.",
    continuar: "Continuar",

    titulo_resultados: "Resultados de ruta", destino_txt: "Destino", prefs_txt: "Preferencias",
    mapa_resultados: "Mapa de resultados", mapa_resultados_sub: "Las rutas se dibujan según tu origen y tu destino.",
    comparativa: "Comparativa de rutas", tu_pres: "Tu presupuesto",
    ahorro: "Ahorro vs. opción más cara", sube_pres: "Ajusta tu presupuesto o método de pago para ver opciones.",
    seleccionar: "Seleccionar ruta", cambiar_pres: "Cambiar presupuesto", volver: "Volver al inicio",
    recomendada: "Recomendada", economica: "Opción económica", fuera_pres: "Fuera de tu presupuesto",
    pp_titulo: "¿Por qué recomendamos esta ruta?",
    pp_resumen: "{ruta} suma {pts} de {max} puntos en tus preferencias ({prefs}): la mejor puntuación entre las opciones que caben en tu presupuesto y método de pago.",
    pp_unica: "{ruta} es la única opción que cabe en tu presupuesto y método de pago.",
    pp_empate: "Empató en puntos con {n} más y se decidió porque {motivo}.",
    pp_mejor_tiempo: "Más rápida", pp_mejor_salud: "La mejor para tu salud", pp_mejor_seguridad: "La más segura", pp_mejor_comodidad: "La más cómoda",
    pp_es_reco: "También es la ruta recomendada.",
    pp_compensa: "La recomendada ({ruta}) queda en nivel {n} de 3 en {pref}, pero queda mejor en el conjunto de tus preferencias.",
    pp_iguala: "La recomendada ({ruta}) tiene el mismo nivel en {pref} y queda mejor en el conjunto de tus preferencias.",
    pp_compensa_tiempo: "La recomendada ({ruta}) tarda {min} min ({dif} min más), pero queda mejor en el conjunto de tus preferencias.",
    pp_empata_pref: "Empata en {pref} con {n} más; se desempató porque {motivo}.",
    mo_paradas: "tiene menos paradas", mo_caminata: "caminas menos para abordarla", mo_calif: "tiene mejor calificación de otros usuarios",
    mo_rango: "su precio queda dentro de tu rango", mo_precio: "es la más barata", mo_minutos: "es la más rápida",
    rz_minutos: "{min} min de viaje", rz_minutos_dif: "{min} min de viaje ({dif} min menos que la más lenta)",
    rz_nivel: "nivel {n} de 3 en {pref}",
    rz_directo: "va directo, sin paradas intermedias", rz_paradas: "{n} paradas intermedias", rz_parada1: "1 parada intermedia",
    rz_caminata: "{d} a pie hasta donde se aborda",
    rz_pagos: "acepta efectivo y tarjeta",
    rz_calif: "calificación {x} de 5 de otros usuarios",
    no_acepta_efectivo: "No acepta efectivo", no_acepta_tarjeta: "No acepta tarjeta", acepta: "Acepta",
    tomala: "Dónde tomarla", empezar: "Dónde empezar", de_salida: "de tu punto de salida",
    ideal: "Ideal para presupuestos menores a",
    sin_rutas: "Aún no tenemos rutas registradas para este trayecto. Prueba con otro origen o destino.",
    tu_origen: "Tu origen", tu_destino: "Tu destino", parada_centro: "Parada más cercana del Centro",
    tipo_taxi: "Taxi", tipo_uber: "Uber", tipo_compartido: "Taxi compartido", tipo_publico: "Transporte público",
    tipo_combi: "Combi", tipo_autobus: "Autobús", tipo_caminando: "Caminando", min: "min", horas: "h", gratis: "Gratis",
    stat_paradas: "paradas", directo: "Directo",
    guia_titulo: "No estás en la parada: llegas en {min} a pie",
    guia_detalle: "{dist} hasta: {lugar}. Sigue la línea punteada del mapa.",
    guia_ya_estas: "Ya estás en la parada de esta ruta",
    guia_calculando: "Calculando el camino a la parada…",
    guia_aprox: "Tiempo aproximado en línea recta; no se pudo consultar el mapa de calles.",
    guia_camino: "Camino a la parada", guia_a_parada: "a la parada",

    permiso_titulo: "¿Permitir que MovilMatch acceda a la ubicación precisa del dispositivo?",
    permiso_texto: "Tu ubicación actual se mostrará en el mapa y se usará para las indicaciones, los resultados de búsqueda y la hora aproximada de llegada.",
    permitir_app: "Permitir mientras se usa la app", permitir_vez: "Permitir solo esta vez", no_permitir: "No permitir",

    pres_titulo: "¿Cuál es el presupuesto de tu viaje?",
    pres_texto: "Dinos tu rango de gasto y cómo vas a pagar; te mostraremos la ruta que más te conviene.",
    pres_min: "Presupuesto mínimo (MXN)", pres_max: "Presupuesto máximo (MXN)", pres_pago: "Método de pago",
    pago_efectivo: "Efectivo", pago_tarjeta: "Tarjeta",
    pres_error: "Escribe un presupuesto máximo mayor a $0.",
    pres_error_min: "El presupuesto mínimo no puede ser negativo.",
    pres_error_rango: "El mínimo no puede ser mayor que el máximo.",
    ver_rutas: "Ver rutas", cancelar: "Cancelar",

    cat_hoteles: "Hoteles", cat_comida: "Comida", cat_transporte: "Transporte", cat_casa: "Casa",
    cat_sub: "Lugares de ejemplo cerca de ti. Guárdalos o elígelos como destino.",
    guardar: "Guardar", guardado: "Guardado", ir: "Ir allí", repetir: "Repetir ruta", eliminar: "Eliminar",
    desde: "Desde", por: "Por",

    titulo_lugares: "Lugares guardados", sub_lugares: "Tus sitios favoritos en un solo lugar.",
    vacio_lugares: "Todavía no guardas lugares. Entra a una categoría y pulsa Guardar.",
    titulo_rutas: "Mis rutas", sub_rutas: "Las rutas que has seleccionado.",
    vacio_rutas: "Todavía no tienes rutas. Selecciona una en los resultados.",

    titulo_perfil: "Perfil", sub_perfil: "Tus datos y preferencias.",
    p_nombre: "Nombre", p_correo: "Correo electrónico", p_direccion: "Dirección de casa",
    menu_movilpoints: "MovilPoints", titulo_movilpoints: "MovilPoints",
    sub_movilpoints: "Tus viajes y los puntos que has ganado.",
    vacio_movilpoints: "Todavía no tienes MovilPoints. Selecciona una ruta en los resultados para ganar el primero.",
    mas_punto: "+1 MovilPoint", total_puntos: "MovilPoints acumulados",
    p_apellidos: "Apellidos", p_usuario: "Nombre de usuario", p_sexo: "Sexo", p_estado: "Estado", p_edad: "Edad",
    sexo_femenino: "Femenino", sexo_masculino: "Masculino", cerrar_sesion: "Cerrar sesión",
    p_presupuesto: "Presupuesto habitual (MXN)", guardar_cambios: "Guardar cambios",
    p_resumen: "Tu actividad", stat_lugares: "lugares guardados", stat_rutas: "rutas guardadas",
    correo_error: "Escribe un correo válido (con @).",

    menu_conocenos: "Conócenos", titulo_conocenos: "Conócenos", sub_conocenos: "La idea detrás de MovilMatch y quiénes la hacemos.",
    con_quienes_t: "¿Quiénes somos?",
    con_quienes_p: "Somos un equipo de estudiantes de Tlaxcala que quiere hacer más fácil moverse por la ciudad. MovilMatch es tu brújula digital para el día a día.",
    con_mision_t: "Nuestra misión",
    con_mision_p: "Ayudarte a elegir la mejor forma de llegar a tu destino según lo que más te importa: tiempo, salud, seguridad o comodidad, sin salirte de tu presupuesto.",
    con_equipo_t: "Nuestro equipo", con_rol: "Desarrolladora", con_contacto_t: "Contacto",
    titulo_idioma: "Idioma", sub_idioma: "Elige el idioma de la aplicación.",

    av_destino: "Escribe tu destino primero", av_origen: "Escribe tu origen primero",
    av_pref: "Elige al menos una preferencia",
    av_buscando: "Buscando lugar…", punto_mapa: "Punto en el mapa",
    av_no_destino: "No encontramos ese destino. Escríbelo de otra forma o toca el mapa para marcarlo.",
    av_no_origen: "No encontramos tu origen. Escríbelo de otra forma.",
    av_ubic_ok: "Ubicación encontrada", av_ubic_no: "Ubicación no permitida. Escribe tu origen manualmente.",
    av_ubic_err: "No pudimos obtener tu ubicación. Escribe tu origen manualmente.",
    av_ubic_nosoporta: "Tu navegador no permite usar la ubicación.",
    av_sin_ruta: "Ninguna ruta se ajusta a tu presupuesto y método de pago",
    av_fuera: "Esa ruta no se ajusta a tu presupuesto o método de pago",
    av_ruta_guardada: "Ruta guardada en Mis rutas", av_lugar_guardado: "Lugar guardado", av_lugar_quitado: "Lugar quitado",
    av_ir: "Destino: ", av_perfil_ok: "Perfil guardado", av_idioma: "Idioma cambiado",
    av_sin_casa: "Primero escribe tu dirección de casa en el Perfil", av_casa: "Destino: tu casa",

    menu_todas: "Rutas", titulo_todas: "Rutas", sub_todas: "Todas las rutas de la app, de la mejor a la peor calificación.",
    veces_buscadas: "Veces buscadas", veces_buscada_global: "veces buscada en total",

    sin_calif: "Sin calificaciones", calif_opiniones: "opiniones", calif_general: "Calificación general",
    calif_tuya: "Tu calificación", calif_sin_tuya: "Aún no la calificas",
    calif_titulo: "Califica", calif_texto: "Cuéntanos cómo fue tu experiencia con esta ruta.",
    calif_comentario: "Comentario (opcional)", calif_ph: "Escribe tu comentario…",
    calif_enviar: "Enviar calificación", calif_luego: "Ahora no", calif_btn: "Calificar", calif_editar: "Editar calificación",
    calif_error_estrellas: "Elige de 1 a 5 estrellas.", calif_error_guardar: "No pudimos guardar tu calificación. Intenta de nuevo.",
    av_calif_ok: "¡Gracias por tu calificación!"
  },

  en: {
    menu_descubrir: "Discover", menu_biblioteca: "Library",
    menu_inicio: "Home", menu_buscar: "Search", menu_ubicacion: "Location",
    menu_lugares: "Saved places", menu_rutas: "My routes", menu_perfil: "Profile", menu_idioma: "Language",

    ph_destino: "Type your destination or tap the map", ph_origen: "Your location", ph_origen_manual: "Enter your starting point",
    definir_ruta: "Set route",
    btn_ruta: "Select preferences",

    pref_titulo: "Trip preferences",
    pref_sub: "Choose what to prioritize on your route. You can combine more than one.",
    sel_actual: "Current selection", ninguna: "None", activas: "active", y: " and ",
    pref_tiempo: "Time", pref_tiempo_d: "Prioritizes the fastest route and the most stable arrival times.",
    pref_salud: "Health", pref_salud_d: "Looks for comfortable options for walking, breaks and well-being on the way. Includes walking routes.",
    pref_seguridad: "Safety", pref_seguridad_d: "Prefers routes with better lighting, more activity and calmer trips.",
    pref_comodidad: "Comfort", pref_comodidad_d: "Looks for fewer transfers, less walking and a more relaxed trip.",
    continuamos: "Shall we continue?", continuamos_d: "These preferences will be used to personalize your route recommendation.",
    continuar: "Continue",

    titulo_resultados: "Route results", destino_txt: "Destination", prefs_txt: "Preferences",
    mapa_resultados: "Results map", mapa_resultados_sub: "Routes are drawn based on your origin and destination.",
    comparativa: "Route comparison", tu_pres: "Your budget",
    ahorro: "Savings vs. most expensive option", sube_pres: "Adjust your budget or payment method to see options.",
    seleccionar: "Select route", cambiar_pres: "Change budget", volver: "Back to home",
    recomendada: "Recommended", economica: "Budget option", fuera_pres: "Over your budget",
    pp_titulo: "Why do we recommend this route?",
    pp_resumen: "{ruta} scores {pts} out of {max} points on your preferences ({prefs}), the best score among the options that fit your budget and payment method.",
    pp_unica: "{ruta} is the only option that fits your budget and payment method.",
    pp_empate: "It tied on points with {n} more and was decided because {motivo}.",
    pp_mejor_tiempo: "Fastest", pp_mejor_salud: "Best for your health", pp_mejor_seguridad: "Safest", pp_mejor_comodidad: "Most comfortable",
    pp_es_reco: "It is also the recommended route.",
    pp_compensa: "The recommended one ({ruta}) is level {n} of 3 in {pref}, but comes out ahead across all your preferences.",
    pp_iguala: "The recommended one ({ruta}) has the same level in {pref} and comes out ahead across all your preferences.",
    pp_compensa_tiempo: "The recommended one ({ruta}) takes {min} min ({dif} min more), but comes out ahead across all your preferences.",
    pp_empata_pref: "Tied on {pref} with {n} more; decided because {motivo}.",
    mo_paradas: "it has fewer stops", mo_caminata: "you walk less to board it", mo_calif: "it has a better rating from other users",
    mo_rango: "its price is inside your range", mo_precio: "it is the cheapest", mo_minutos: "it is the fastest",
    rz_minutos: "{min} min trip", rz_minutos_dif: "{min} min trip ({dif} min less than the slowest)",
    rz_nivel: "level {n} of 3 in {pref}",
    rz_directo: "goes direct, no intermediate stops", rz_paradas: "{n} intermediate stops", rz_parada1: "1 intermediate stop",
    rz_caminata: "{d} on foot to where you board",
    rz_pagos: "accepts cash and card",
    rz_calif: "{x} out of 5 rating from other users",
    no_acepta_efectivo: "Cash not accepted", no_acepta_tarjeta: "Card not accepted", acepta: "Accepts",
    tomala: "Where to board", empezar: "Where to start", de_salida: "from your starting point",
    ideal: "Best for budgets under",
    sin_rutas: "We don't have routes registered for this trip yet. Try another origin or destination.",
    tu_origen: "Your origin", tu_destino: "Your destination", parada_centro: "Closest stop in the Center",
    tipo_taxi: "Taxi", tipo_uber: "Uber", tipo_compartido: "Shared taxi", tipo_publico: "Public transport",
    tipo_combi: "Combi", tipo_autobus: "Bus", tipo_caminando: "Walking", min: "min", horas: "h", gratis: "Free",
    stat_paradas: "stops", directo: "Direct",
    guia_titulo: "You are not at the stop: {min} on foot",
    guia_detalle: "{dist} to: {lugar}. Follow the dotted line on the map.",
    guia_ya_estas: "You are already at this route's stop",
    guia_calculando: "Calculating the way to the stop…",
    guia_aprox: "Approximate straight-line time; the street map could not be reached.",
    guia_camino: "Way to the stop", guia_a_parada: "to the stop",

    permiso_titulo: "Allow MovilMatch to access this device's precise location?",
    permiso_texto: "Your current location will be shown on the map and used for directions, search results and estimated arrival time.",
    permitir_app: "Allow while using the app", permitir_vez: "Allow only this time", no_permitir: "Don't allow",

    pres_titulo: "What is your trip budget?",
    pres_texto: "Tell us your spending range and how you'll pay; we'll show you the route that suits you best.",
    pres_min: "Minimum budget (MXN)", pres_max: "Maximum budget (MXN)", pres_pago: "Payment method",
    pago_efectivo: "Cash", pago_tarjeta: "Card",
    pres_error: "Enter a maximum budget greater than $0.",
    pres_error_min: "The minimum budget can't be negative.",
    pres_error_rango: "The minimum can't be greater than the maximum.",
    ver_rutas: "See routes", cancelar: "Cancel",

    cat_hoteles: "Hotels", cat_comida: "Food", cat_transporte: "Transport", cat_casa: "Home",
    cat_sub: "Example places near you. Save them or pick them as your destination.",
    guardar: "Save", guardado: "Saved", ir: "Go there", repetir: "Repeat route", eliminar: "Delete",
    desde: "From", por: "For",

    titulo_lugares: "Saved places", sub_lugares: "Your favorite spots in one place.",
    vacio_lugares: "You haven't saved any places yet. Open a category and tap Save.",
    titulo_rutas: "My routes", sub_rutas: "The routes you have selected.",
    vacio_rutas: "You have no routes yet. Select one in the results.",

    titulo_perfil: "Profile", sub_perfil: "Your details and preferences.",
    p_nombre: "Name", p_correo: "Email", p_direccion: "Home address",
    menu_movilpoints: "MovilPoints", titulo_movilpoints: "MovilPoints",
    sub_movilpoints: "Your trips and the points you have earned.",
    vacio_movilpoints: "You have no MovilPoints yet. Select a route in the results to earn your first one.",
    mas_punto: "+1 MovilPoint", total_puntos: "MovilPoints earned",
    p_apellidos: "Last name", p_usuario: "Username", p_sexo: "Sex", p_estado: "State", p_edad: "Age",
    sexo_femenino: "Female", sexo_masculino: "Male", cerrar_sesion: "Log out",
    p_presupuesto: "Usual budget (MXN)", guardar_cambios: "Save changes",
    p_resumen: "Your activity", stat_lugares: "saved places", stat_rutas: "saved routes",
    correo_error: "Enter a valid email (with @).",

    menu_conocenos: "About us", titulo_conocenos: "About us", sub_conocenos: "The idea behind MovilMatch and the people who make it.",
    con_quienes_t: "Who are we?",
    con_quienes_p: "We are a team of students from Tlaxcala who want to make getting around the city easier. MovilMatch is your digital compass for everyday trips.",
    con_mision_t: "Our mission",
    con_mision_p: "To help you choose the best way to reach your destination based on what matters most to you: time, health, safety or comfort, without going over your budget.",
    con_equipo_t: "Our team", con_rol: "Developer", con_contacto_t: "Contact",
    titulo_idioma: "Language", sub_idioma: "Choose the app language.",

    av_destino: "Enter your destination first", av_origen: "Enter your starting point first",
    av_pref: "Choose at least one preference",
    av_buscando: "Looking for the place…", punto_mapa: "Point on the map",
    av_no_destino: "We couldn't find that destination. Type it another way or tap the map to mark it.",
    av_no_origen: "We couldn't find your starting point. Type it another way.",
    av_ubic_ok: "Location found", av_ubic_no: "Location not allowed. Enter your starting point manually.",
    av_ubic_err: "We couldn't get your location. Enter your starting point manually.",
    av_ubic_nosoporta: "Your browser doesn't support location.",
    av_sin_ruta: "No route fits your budget and payment method",
    av_fuera: "That route doesn't fit your budget or payment method",
    av_ruta_guardada: "Route saved in My routes", av_lugar_guardado: "Place saved", av_lugar_quitado: "Place removed",
    av_ir: "Destination: ", av_perfil_ok: "Profile saved", av_idioma: "Language changed",
    av_sin_casa: "First enter your home address in Profile", av_casa: "Destination: your home",

    menu_todas: "Routes", titulo_todas: "Routes", sub_todas: "All the routes in the app, from best to worst rating.",
    veces_buscadas: "Times searched", veces_buscada_global: "times searched in total",

    sin_calif: "No ratings yet", calif_opiniones: "ratings", calif_general: "Overall rating",
    calif_tuya: "Your rating", calif_sin_tuya: "You haven't rated it yet",
    calif_titulo: "Rate", calif_texto: "Tell us how your experience with this route was.",
    calif_comentario: "Comment (optional)", calif_ph: "Write your comment…",
    calif_enviar: "Submit rating", calif_luego: "Not now", calif_btn: "Rate", calif_editar: "Edit rating",
    calif_error_estrellas: "Choose 1 to 5 stars.", calif_error_guardar: "We couldn't save your rating. Try again.",
    av_calif_ok: "Thanks for your rating!"
  }
};

function t(clave) {
  return textos[idioma][clave];
}

function aplicarIdioma() {
  document.documentElement.lang = idioma;

  var elementos = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < elementos.length; i++) {
    elementos[i].textContent = t(elementos[i].getAttribute("data-i18n"));
  }

  var campos = document.querySelectorAll("[data-i18n-ph]");
  for (var j = 0; j < campos.length; j++) {
    campos[j].placeholder = t(campos[j].getAttribute("data-i18n-ph"));
  }

  if (origenEsUbicacion) { $("origen").value = t("ph_origen"); }

  actualizarSeleccion();
  mostrarVista(vistaActual);
  if (presMax > 0) { dibujarRutas(); actualizarAhorro(); }
  dibujarCategoria();
  dibujarLugaresGuardados();
  dibujarMisRutas();
  dibujarTodasRutas();
  dibujarMovilPoints();

  $("idioma-es").classList.toggle("activo", idioma === "es");
  $("idioma-en").classList.toggle("activo", idioma === "en");
}

function $(id) {
  return document.getElementById(id);
}

function abrirVentana(id)  { $(id).classList.remove("oculto"); }
function cerrarVentana(id) { $(id).classList.add("oculto"); }

var temporizadorAviso = null;
function mostrarAviso(texto) {
  var aviso = $("aviso");
  aviso.textContent = texto;
  aviso.classList.remove("oculto");
  clearTimeout(temporizadorAviso);   
  temporizadorAviso = setTimeout(function () { aviso.classList.add("oculto"); }, 2500);
}

function escapar(texto) {
  return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function normalizar(texto) {
  return String(texto).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function distancia(a, b) {
  var radio = 6371000;
  var rad = Math.PI / 180;
  var dLat = (b[0] - a[0]) * rad;
  var dLng = (b[1] - a[1]) * rad;
  var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * radio * Math.asin(Math.sqrt(h));
}

function textoDistancia(metros) {
  if (metros < 1000) { return Math.round(metros / 10) * 10 + " m"; }
  return (metros / 1000).toFixed(1) + " km";
}

function textoDuracion(minutos) {
  if (minutos < 120) { return minutos + " " + t("min"); }
  var h = Math.floor(minutos / 60), m = minutos % 60;
  return h + " " + t("horas") + (m > 0 ? " " + m + " " + t("min") : "");
}

function textoPrecioRuta(ruta) {
  if (ruta.tipo === "caminando") { return t("gratis"); }
  return (ruta.desde ? t("desde") + " " : "") + "$" + ruta.precio + " MXN";
}

function etiquetaAbordaje(ruta) {
  return ruta.tipo === "caminando" ? t("empezar") : t("tomala");
}

function guardarDatos() {
  var datos = { lugaresGuardados: lugaresGuardados, misRutas: misRutas, viajes: viajes, perfil: perfil, idioma: idioma };
  localStorage.setItem(claveAlmacen, JSON.stringify(datos));
}

function cargarDatos() {
  var texto = localStorage.getItem(claveAlmacen);
  if (texto) {
    var datos = JSON.parse(texto);
    lugaresGuardados = datos.lugaresGuardados || [];
    misRutas = datos.misRutas || [];
    viajes = datos.viajes || misRutas.slice();
    perfil = datos.perfil || perfil;
    idioma = datos.idioma || "es";
    unirRutasRepetidas();
  }
}

function unirRutasRepetidas() {
  var unicas = [];
  for (var i = 0; i < misRutas.length; i++) {
    var r = misRutas[i];
    var id = idDeRuta(r);
    var existente = null;
    for (var j = 0; j < unicas.length; j++) {
      if (idDeRuta(unicas[j]) === id && id !== null || (id === null && unicas[j].ruta === r.ruta)) { existente = unicas[j]; break; }
    }
    if (existente) {
      existente.veces = (existente.veces || 1) + (r.veces || 1);
      existente.destino = r.destino; existente.precio = r.precio; existente.minutos = r.minutos;
      existente.pago = r.pago; existente.fecha = r.fecha;
    } else {
      r.veces = r.veces || 1;
      if (id !== null) { r.rutaId = id; }
      unicas.push(r);
    }
  }
  misRutas = unicas;
}

function nombrePref(p) {
  return t("pref_" + p);
}


var centroInicial = [19.3139, -98.2404];   

function crearMapa(idContenedor) {
  var mapa = L.map(idContenedor).setView(centroInicial, 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors",
    crossOrigin: true
  }).addTo(mapa);
  return mapa;
}

var mapaInicio = crearMapa("mapa-inicio");
var mapaResultados = crearMapa("mapa-resultados");

var capaRutas = L.layerGroup().addTo(mapaResultados);

function refrescarMapas() {
  window.requestAnimationFrame(function () {
    if (mapaInicio) { mapaInicio.invalidateSize({ pan: false }); }
    if (mapaResultados) { mapaResultados.invalidateSize({ pan: false }); }
  });
}

function pedirPermiso() {
  abrirVentana("modal-permiso");
}

function desbloquearBusqueda() {
  ubicacionLista = true;
  cerrarVentana("modal-permiso");

  $("destino").readOnly = false;
  $("categorias-busqueda").classList.remove("oculto");
  $("panel-definir-ruta").classList.remove("oculto");
  $("destino").focus();
}

function obtenerUbicacion() {
  desbloquearBusqueda();

  if (!navigator.geolocation) {
    mostrarAviso(t("av_ubic_nosoporta"));
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function (posicion) {
      var punto = [posicion.coords.latitude, posicion.coords.longitude];

      mapaInicio.setView(punto, 15);
      mapaResultados.setView(punto, 15);

      if (marcadorUsuario) { mapaInicio.removeLayer(marcadorUsuario); }
      if (marcadorResultados) { mapaResultados.removeLayer(marcadorResultados); }
      marcadorUsuario = L.marker(punto).addTo(mapaInicio);
      marcadorResultados = L.marker(punto).addTo(mapaResultados);

      origenPunto = punto;
      origenEsUbicacion = true;
      $("origen").value = t("ph_origen");
      $("origen").readOnly = true;
      mostrarAviso(t("av_ubic_ok"));
    },
    function () {
      mostrarAviso(t("av_ubic_err"));
    }
  );
}

$("permitir-app").onclick = obtenerUbicacion;
$("permitir-vez").onclick = obtenerUbicacion;
$("no-permitir").onclick = function () {
  desbloquearBusqueda();
  mostrarAviso(t("av_ubic_no"));
};

$("destino").onclick = function () { if (!ubicacionLista) { pedirPermiso(); } };
$("destino").onfocus = function () { if (!ubicacionLista) { pedirPermiso(); } };

$("menu-ubicacion").onclick = pedirPermiso;


function construirLugares() {
  lugaresConocidos = lugaresBase.slice();
  for (var i = 0; i < rutas.length; i++) {
    var r = rutas[i];
    lugaresConocidos.push({ etiqueta: r.destinoNombre, nombres: [r.destinoNombre], punto: r.destino });
    for (var j = 0; j < r.paradas.length; j++) {
      lugaresConocidos.push({ etiqueta: r.paradas[j].nombre, nombres: [r.paradas[j].nombre], punto: r.paradas[j].punto });
    }
  }
}

function lugarConocido(texto) {
  var buscado = normalizar(texto).trim();
  if (buscado === "") { return null; }

  var mejor = null;
  var largo = 0;
  for (var i = 0; i < lugaresConocidos.length; i++) {
    var nombres = lugaresConocidos[i].nombres;
    for (var j = 0; j < nombres.length; j++) {
      var nombre = normalizar(nombres[j]);
      if (buscado.indexOf(nombre) !== -1 && nombre.length > largo) {
        mejor = lugaresConocidos[i];
        largo = nombre.length;
      }
    }
  }
  return mejor;
}

function nombreCercano(punto) {
  var mejor = null;
  var menor = 500;
  for (var i = 0; i < lugaresConocidos.length; i++) {
    var d = distancia(punto, lugaresConocidos[i].punto);
    if (d < menor) { menor = d; mejor = lugaresConocidos[i].etiqueta; }
  }
  return mejor;
}

function buscarLugar(texto, alTerminar) {
  var conocido = lugarConocido(texto);
  if (conocido) {
    alTerminar(conocido.punto);
    return;
  }

  if (typeof fetch === "undefined") {
    alTerminar(null);
    return;
  }

  mostrarAviso(t("av_buscando"));
  var url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=mx" +
            "&viewbox=-98.6,19.5,-97.9,19.0&bounded=1&q=" + encodeURIComponent(texto);

  fetch(url, { headers: { "Accept-Language": idioma } })
    .then(function (respuesta) { return respuesta.json(); })
    .then(function (datos) {
      if (datos && datos.length > 0) {
        alTerminar([parseFloat(datos[0].lat), parseFloat(datos[0].lon)]);
      } else {
        alTerminar(null);
      }
    })
    .catch(function () { alTerminar(null); });
}

function ponerMarcadorDestino(punto) {
  if (marcadorDestino) { mapaInicio.removeLayer(marcadorDestino); }
  marcadorDestino = L.circleMarker(punto, {
    radius: 9, color: "#fff", weight: 3, fillColor: "#c0392b", fillOpacity: 1
  }).addTo(mapaInicio);
  marcadorDestino.bindTooltip(t("tu_destino"));
}

mapaInicio.on("click", function (e) {
  if (!ubicacionLista) { return; }

  var punto = [e.latlng.lat, e.latlng.lng];
  var nombre = nombreCercano(punto) || t("punto_mapa");

  $("destino").value = nombre;
  destinoPunto = punto;
  destinoPuntoTexto = nombre;
  ponerMarcadorDestino(punto);
});

function origenEfectivo() {
  if (!origenPunto) { return null; }
  if (distancia(origenPunto, ZONA_CENTRO.parada) <= ZONA_CENTRO.radio) {
    return ZONA_CENTRO.parada;
  }
  return origenPunto;
}

function asegurarTrayecto(alTerminar) {
  var textoOrigen = $("origen").value.trim();
  var textoDestino = $("destino").value.trim();

  resolverOrigen(textoOrigen, function (puntoOrigen) {
    if (!puntoOrigen) {
      mostrarAviso(t("av_no_origen"));
      $("origen").focus();
      alTerminar(false);
      return;
    }

    resolverDestino(textoDestino, function (puntoDestino) {
      if (!puntoDestino) {
        mostrarAviso(t("av_no_destino"));
        alTerminar(false);
        return;
      }
      alTerminar(true);
    });
  });
}

function resolverOrigen(texto, alTerminar) {
  if (origenEsUbicacion && origenPunto) { alTerminar(origenPunto); return; }
  if (origenPunto && origenPuntoTexto === texto) { alTerminar(origenPunto); return; }

  buscarLugar(texto, function (punto) {
    if (punto) { origenPunto = punto; origenPuntoTexto = texto; }
    alTerminar(punto);
  });
}

function resolverDestino(texto, alTerminar) {
  if (destinoPunto && destinoPuntoTexto === texto) { alTerminar(destinoPunto); return; }

  buscarLugar(texto, function (punto) {
    if (punto) {
      destinoPunto = punto;
      destinoPuntoTexto = texto;
      ponerMarcadorDestino(punto);
    }
    alTerminar(punto);
  });
}


var todasLasVistas = ["inicio", "resultados", "todasrutas", "categoria", "lugares", "rutas", "movilpoints", "perfil", "idioma", "conocenos"];

var menuDeVista = {
  inicio: "menu-inicio", resultados: "menu-inicio",
  todasrutas: "menu-todas-rutas",
  lugares: "menu-lugares", rutas: "menu-rutas", movilpoints: "menu-movilpoints",
  perfil: "menu-perfil", idioma: "menu-idioma",
  conocenos: "menu-conocenos"
};

function mostrarVista(nombre) {
  vistaActual = nombre;

  for (var i = 0; i < todasLasVistas.length; i++) {
    $("vista-" + todasLasVistas[i]).classList.add("oculto");
  }
  $("vista-" + nombre).classList.remove("oculto");

  $("contenido").classList.toggle("crema", nombre === "resultados");

  $("encabezado").classList.toggle("oculto", nombre === "inicio");

  var titulo = "", subtitulo = "";
  if (nombre === "resultados") { titulo = t("titulo_resultados"); subtitulo = t("destino_txt") + ": " + $("destino").value + " · " + t("prefs_txt") + ": " + textoPrefs(); }
  if (nombre === "categoria")  { titulo = t("cat_" + categoriaActual); subtitulo = t("cat_sub"); }
  if (nombre === "lugares")    { titulo = t("titulo_lugares");    subtitulo = t("sub_lugares"); }
  if (nombre === "todasrutas") { titulo = t("titulo_todas");      subtitulo = t("sub_todas"); }
  if (nombre === "rutas")      { titulo = t("titulo_rutas");      subtitulo = t("sub_rutas"); }
  if (nombre === "movilpoints") { titulo = t("titulo_movilpoints"); subtitulo = t("sub_movilpoints"); }
  if (nombre === "perfil")     { titulo = t("titulo_perfil");     subtitulo = t("sub_perfil"); }
  if (nombre === "idioma")     { titulo = t("titulo_idioma");     subtitulo = t("sub_idioma"); }
  if (nombre === "conocenos")  { titulo = t("titulo_conocenos");  subtitulo = t("sub_conocenos"); }
  $("titulo-vista").textContent = titulo;
  $("subtitulo-vista").textContent = subtitulo;

  var botones = document.querySelectorAll(".menu-item");
  for (var j = 0; j < botones.length; j++) {
    botones[j].classList.remove("activo");
  }
  if (menuDeVista[nombre]) { $(menuDeVista[nombre]).classList.add("activo"); }

  refrescarMapas();
}

$("menu-inicio").onclick  = function () { mostrarVista("inicio"); };
$("menu-lugares").onclick = function () { dibujarLugaresGuardados(); mostrarVista("lugares"); };
$("menu-todas-rutas").onclick = function () { dibujarTodasRutas(); mostrarVista("todasrutas"); };
$("menu-rutas").onclick   = function () { dibujarMisRutas(); mostrarVista("rutas"); };
$("menu-movilpoints").onclick = function () { dibujarMovilPoints(); mostrarVista("movilpoints"); };
$("menu-perfil").onclick  = function () { abrirPerfil(); };
$("menu-idioma").onclick  = function () { mostrarVista("idioma"); };
$("menu-conocenos").onclick = function () { mostrarVista("conocenos"); };
$("menu-buscar").onclick  = function () {
  mostrarVista("inicio");
  if (!ubicacionLista) {
    pedirPermiso();       
  } else {
    $("destino").focus();
  }
};

$("boton-perfil").onclick = function () { abrirPerfil(); };

$("boton-ruta").onclick = function () {
  if ($("destino").value.trim() === "") {
    mostrarAviso(t("av_destino"));
    $("destino").focus();
    return;
  }
  if ($("origen").value.trim() === "") {
    mostrarAviso(t("av_origen"));
    $("origen").focus();
    return;
  }
  asegurarTrayecto(function (encontrado) {
    if (encontrado) { mostrarPreferencias(); }
  });
};

function mostrarPreferencias() {
  $("panel-preferencias-container").classList.remove("oculto");
  $("columnas-inicio").classList.remove("solo-mapa");
  refrescarMapas();
  $("panel-preferencias-container").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

var botonesPref = document.querySelectorAll(".preferencia");
for (var p = 0; p < botonesPref.length; p++) {
  botonesPref[p].onclick = function () {
    var nombre = this.getAttribute("data-pref");

    if (preferencias.indexOf(nombre) === -1) {
      preferencias.push(nombre);
      this.classList.add("activa");
    } else {
      preferencias.splice(preferencias.indexOf(nombre), 1);
      this.classList.remove("activa");
    }
    actualizarSeleccion();
  };
}

function textoPrefs() {
  if (preferencias.length === 0) { return t("ninguna"); }
  var nombres = [];
  for (var i = 0; i < preferencias.length; i++) {
    nombres.push(nombrePref(preferencias[i]));
  }
  return nombres.join(t("y"));
}

function actualizarSeleccion() {
  $("texto-seleccion").textContent = textoPrefs();
  $("contador").textContent = preferencias.length + " " + t("activas");
}

function continuar() {
  if ($("destino").value.trim() === "") {
    mostrarAviso(t("av_destino"));
    $("destino").focus();
    return;
  }
  if (preferencias.length === 0) {
    mostrarAviso(t("av_pref"));
    return;
  }
  if ($("pres-max").value === "" && perfil.presupuesto !== "") {
    $("pres-max").value = perfil.presupuesto;
  }
  marcarPago();
  $("error-presupuesto").textContent = "";
  abrirVentana("modal-presupuesto");
  $("pres-max").focus();
}

$("boton-continuar").onclick = continuar;

var montos = document.querySelectorAll(".monto");
for (var m = 0; m < montos.length; m++) {
  montos[m].onclick = function () {
    $("pres-max").value = this.getAttribute("data-monto");
  };
}

function marcarPago() {
  var botones = document.querySelectorAll(".pago");
  for (var i = 0; i < botones.length; i++) {
    botones[i].classList.toggle("activo", botones[i].getAttribute("data-pago") === metodoPago);
  }
}

var botonesPago = document.querySelectorAll(".pago");
for (var q = 0; q < botonesPago.length; q++) {
  botonesPago[q].onclick = function () {
    metodoPago = this.getAttribute("data-pago");
    marcarPago();
  };
}

$("cancelar-presupuesto").onclick = function () { cerrarVentana("modal-presupuesto"); };

$("ver-resultados").onclick = function () {
  var minimo = $("pres-min").value === "" ? 0 : Number($("pres-min").value);
  var maximo = Number($("pres-max").value);

  if (isNaN(maximo) || maximo <= 0) {
    $("error-presupuesto").textContent = t("pres_error");
    return;
  }
  if (isNaN(minimo) || minimo < 0) {
    $("error-presupuesto").textContent = t("pres_error_min");
    return;
  }
  if (minimo > maximo) {
    $("error-presupuesto").textContent = t("pres_error_rango");
    return;
  }

  $("error-presupuesto").textContent = "";
  presMin = minimo;
  presMax = maximo;
  cerrarVentana("modal-presupuesto");

  asegurarTrayecto(function (encontrado) {
    if (encontrado) {
      mostrarResultados();
    } else {
      mostrarVista("inicio");
    }
  });
};


function estrellasHtml(valor) {
  var html = '<span class="estrellas">';
  for (var i = 1; i <= 5; i++) {
    if (valor >= i - 0.25) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (valor >= i - 0.75) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star vacia"></i>';
    }
  }
  return html + '</span>';
}

function textoCalifGeneral(idRuta) {
  var c = califGeneral[idRuta];
  if (!c || c.total === 0) { return '<span>' + t("sin_calif") + '</span>'; }
  return estrellasHtml(c.promedio) + ' <b>' + c.promedio.toFixed(1) + '</b> <span>(' + c.total + ' ' + t("calif_opiniones") + ')</span>';
}

function idDeRuta(viaje) {
  if (viaje.rutaId) { return viaje.rutaId; }
  for (var i = 0; i < rutas.length; i++) {
    if (rutas[i].nombre === viaje.ruta) { return rutas[i].id; }
  }
  return null;
}

function nombreDeRuta(idRuta) {
  for (var i = 0; i < rutas.length; i++) {
    if (rutas[i].id === idRuta) { return rutas[i].nombre; }
  }
  return "";
}

function cargarCalificaciones() {
  fetch("calificaciones.php", { credentials: "same-origin" })
    .then(function (respuesta) { return respuesta.ok ? respuesta.json() : null; })
    .then(function (datos) {
      if (!datos) { return; }
      actualizarCalificaciones(datos);
    })
    .catch(function () { });
}

function actualizarCalificaciones(datos) {
  califGeneral = datos.general || {};
  califPersonal = datos.mias || {};
  busquedasGlobal = datos.busquedas || {};
  if (presMax > 0) { dibujarRutas(); }
  dibujarMisRutas();
  dibujarTodasRutas();
}

function marcarEstrellas(n) {
  estrellasElegidas = n;
  var botones = document.querySelectorAll("#estrellas-input button");
  for (var i = 0; i < botones.length; i++) {
    var activa = i < n;
    botones[i].classList.toggle("on", activa);
    botones[i].setAttribute("aria-checked", activa && i === n - 1 ? "true" : "false");
    botones[i].firstElementChild.className = activa ? "fa-solid fa-star" : "fa-regular fa-star";
  }
}

function abrirCalificar(idRuta) {
  if (!idRuta) { return; }
  rutaACalificar = idRuta;
  var previa = califPersonal[idRuta];
  $("calif-titulo").textContent = t("calif_titulo") + " " + nombreDeRuta(idRuta);
  $("calif-comentario").value = previa ? previa.comentario : "";
  $("error-calif").textContent = "";
  marcarEstrellas(previa ? previa.calificacion : 0);
  abrirVentana("modal-calificar");
}

var botonesEstrella = document.querySelectorAll("#estrellas-input button");
for (var e = 0; e < botonesEstrella.length; e++) {
  botonesEstrella[e].onclick = function () {
    marcarEstrellas(Number(this.getAttribute("data-valor")));
    $("error-calif").textContent = "";
  };
}

$("cancelar-calif").onclick = function () { cerrarVentana("modal-calificar"); };

$("enviar-calif").onclick = function () {
  if (estrellasElegidas < 1) {
    $("error-calif").textContent = t("calif_error_estrellas");
    return;
  }
  var cuerpo = new URLSearchParams();
  cuerpo.append("ruta_id", rutaACalificar);
  cuerpo.append("calificacion", estrellasElegidas);
  cuerpo.append("comentario", $("calif-comentario").value.trim());

  fetch("calificaciones.php", { method: "POST", body: cuerpo, credentials: "same-origin" })
    .then(function (respuesta) { return respuesta.ok ? respuesta.json() : null; })
    .then(function (datos) {
      if (!datos) { $("error-calif").textContent = t("calif_error_guardar"); return; }
      cerrarVentana("modal-calificar");
      actualizarCalificaciones(datos);
      mostrarAviso(t("av_calif_ok"));
    })
    .catch(function () { $("error-calif").textContent = t("calif_error_guardar"); });
};

function precioOk(ruta) {
  return ruta.precio <= presMax;
}

function pagoOk(ruta) {
  if (ruta.tipo === "caminando") { return true; }   // caminar no se paga
  return ruta.pago.indexOf(metodoPago) !== -1;
}

function rutaValida(ruta) {
  return precioOk(ruta) && pagoOk(ruta);
}

var rangoMinutos = { min: 0, max: 0 };   

function calcularRangoMinutos() {
  var lista = rutasActuales.filter(rutaValida);
  if (lista.length === 0) { lista = rutasActuales; }
  var sinPie = lista.filter(function (r) { return r.tipo !== "caminando"; });
  if (sinPie.length > 0) { lista = sinPie; }   // el rango de tiempo se mide contra los vehículos
  if (lista.length === 0) { rangoMinutos = { min: 0, max: 0 }; return; }
  var menor = lista[0].minutos, mayor = lista[0].minutos;
  for (var i = 1; i < lista.length; i++) {
    if (lista[i].minutos < menor) { menor = lista[i].minutos; }
    if (lista[i].minutos > mayor) { mayor = lista[i].minutos; }
  }
  rangoMinutos = { min: menor, max: mayor };
}

function puntosPref(ruta, pref) {
  if (pref === "tiempo") {
    if (ruta.tipo === "caminando" && rangoMinutos.max > 0 && ruta.minutos > rangoMinutos.max) { return 1; }
    var tolerancia = Math.max(3, rangoMinutos.min * 0.1);
    var retraso = ruta.minutos - rangoMinutos.min;               
    var margen = rangoMinutos.max - rangoMinutos.min - tolerancia;
    if (retraso <= tolerancia || margen <= 0) { return 3; }
    return 3 - 2 * Math.min(1, (retraso - tolerancia) / margen);
  }
  return ruta.puntos[pref];
}

function calcularPuntaje(ruta, prefs) {
  prefs = prefs || preferencias;
  var total = 0;
  for (var i = 0; i < prefs.length; i++) {
    total = total + puntosPref(ruta, prefs[i]);
  }
  return total;
}

function caminata(ruta) {
  var salida = origenEfectivo();
  return salida ? distancia(salida, ruta.abordaje) : 0;
}

function comparar(a, b, prefs) {
  var pa = calcularPuntaje(a, prefs);
  var pb = calcularPuntaje(b, prefs);
  if (Math.abs(pa - pb) > 0.01) { return { gana: pa > pb, motivo: null }; }

  if (prefs.indexOf("tiempo") !== -1 && prefs.indexOf("comodidad") === -1 && a.minutos !== b.minutos) {
    return { gana: a.minutos < b.minutos, motivo: "minutos" };
  }

  if (prefs.indexOf("comodidad") !== -1) {
    if (a.paradas.length !== b.paradas.length) { return { gana: a.paradas.length < b.paradas.length, motivo: "paradas" }; }
    var ca = caminata(a), cb = caminata(b);
    if (Math.abs(ca - cb) > 50) { return { gana: ca < cb, motivo: "caminata" }; }
  }

  var qa = califGeneral[a.id], qb = califGeneral[b.id];
  if (qa && qa.total > 0 && qb && qb.total > 0 && qa.promedio !== qb.promedio) {
    return { gana: qa.promedio > qb.promedio, motivo: "calif" };
  }

  var aEnRango = a.precio >= presMin;   
  var bEnRango = b.precio >= presMin;
  if (aEnRango !== bEnRango) { return { gana: aEnRango, motivo: "rango" }; }

  if (a.precio !== b.precio) { return { gana: a.precio < b.precio, motivo: "precio" }; }
  if (a.minutos !== b.minutos) { return { gana: a.minutos < b.minutos, motivo: "minutos" }; }
  return { gana: false, motivo: null };
}

function esMejor(a, b) {
  return comparar(a, b, preferencias).gana;
}

function trazoDe(ruta) {
  var puntos = [ruta.base];
  if (ruta.abordaje[0] !== ruta.base[0] || ruta.abordaje[1] !== ruta.base[1]) {
    puntos.push(ruta.abordaje);
  }
  for (var i = 0; i < ruta.paradas.length; i++) {
    puntos.push(ruta.paradas[i].punto);
  }
  puntos.push(ruta.destino);
  return puntos;
}

function calcularMinutos(ruta) {
  var velocidad = VELOCIDAD_KMH[ruta.tipo] || 30;
  if (ruta.distanciaM) {
    return Math.max(1, Math.round((ruta.distanciaM / 1000) / velocidad * 60));   // distancia real por calle
  }
  var puntos = [ruta.abordaje];
  for (var i = 0; i < ruta.paradas.length; i++) { puntos.push(ruta.paradas[i].punto); }
  puntos.push(ruta.destino);

  var metros = 0;
  for (var j = 1; j < puntos.length; j++) { metros += distancia(puntos[j - 1], puntos[j]); }

  return Math.max(1, Math.round((metros * 1.3 / 1000) / velocidad * 60));   // estimación mientras llega la distancia real
}

// Distancias reales por calle: los transportes se miden con la red de carreteras para auto y las
// rutas caminando con la red peatonal (OpenStreetMap). Se guardan en el navegador para no repetir
// la consulta; mientras llegan, se usa la estimación anterior (se ve con "≈").
var CLAVE_DISTANCIAS = "movilmatch_distancias_v1";
var distanciasReales = {};
try { distanciasReales = JSON.parse(localStorage.getItem(CLAVE_DISTANCIAS) || "{}") || {}; } catch (e) { distanciasReales = {}; }
var cargandoDistancias = false;

function claveDistancia(ruta) { return (ruta.tipo === "caminando" ? "p-" : "c-") + ruta.id; }

function puntosDeMedicion(ruta) {
  var puntos = [ruta.abordaje];
  for (var i = 0; i < ruta.paradas.length; i++) { puntos.push(ruta.paradas[i].punto); }
  puntos.push(ruta.destino);
  return puntos;
}

function firmaDistancia(ruta) {
  return puntosDeMedicion(ruta).map(function (q) { return q[0].toFixed(5) + "," + q[1].toFixed(5); }).join(";");
}

function urlMedicion(ruta) {
  var coords = puntosDeMedicion(ruta).map(function (q) { return q[1] + "," + q[0]; }).join(";");
  return ruta.tipo === "caminando"
    ? "https://routing.openstreetmap.de/routed-foot/route/v1/foot/" + coords + "?overview=false"
    : "https://router.project-osrm.org/route/v1/driving/" + coords + "?overview=false";
}

function aplicarDistancia(ruta, metros) {
  ruta.distanciaM = metros;
  ruta.minutos = calcularMinutos(ruta);
  ruta.estimado = false;
}

function aplicarCacheDistancias() {
  var pendientes = [];
  for (var i = 0; i < rutas.length; i++) {
    var c = distanciasReales[claveDistancia(rutas[i])];
    if (c && c.f === firmaDistancia(rutas[i])) { aplicarDistancia(rutas[i], c.m); } else { pendientes.push(rutas[i].id); }
  }
  return pendientes;
}

function refrescarTiempos() {
  dibujarTodasRutas();
  if (vistaActual === "resultados" && presMax > 0 && rutasActuales.length > 0) {
    calcularRangoMinutos();
    dibujarRutas();
  }
}

function cargarDistanciasReales() {
  if (cargandoDistancias) { return; }
  var pendientes = aplicarCacheDistancias();
  if (pendientes.length === 0) { return; }
  cargandoDistancias = true;

  function siguiente() {
    var id = pendientes.shift();
    if (id === undefined) { cargandoDistancias = false; refrescarTiempos(); return; }
    var ruta = rutas.find(function (r) { return r.id === id; });
    if (!ruta) { siguiente(); return; }
    var firma = firmaDistancia(ruta);
    fetch(urlMedicion(ruta))
      .then(function (respuesta) { return respuesta.ok ? respuesta.json() : null; })
      .then(function (datos) {
        if (datos && datos.routes && datos.routes[0] && datos.routes[0].distance > 0) {
          var actual = rutas.find(function (r) { return r.id === id; });
          if (actual) { aplicarDistancia(actual, datos.routes[0].distance); }
          distanciasReales[claveDistancia(ruta)] = { m: datos.routes[0].distance, f: firma };
          try { localStorage.setItem(CLAVE_DISTANCIAS, JSON.stringify(distanciasReales)); } catch (e) { }
        }
      })
      .catch(function () { })
      .then(function () { setTimeout(siguiente, 350); });
  }
  refrescarTiempos();
  siguiente();
}

function cargarCatalogoRutas() {
  return fetch("rutas_api.php", { credentials: "same-origin", cache: "no-store" })
    .then(function (respuesta) {
      if (!respuesta.ok) { throw new Error("No se pudo consultar el catálogo"); }
      return respuesta.json();
    })
    .then(function (datos) {
      if (!Array.isArray(datos.rutas)) { throw new Error("Respuesta de catálogo inválida"); }
      var anteriores = rutas.slice();
      var nuevas = datos.rutas.map(function (fila) {
        var id = Number(fila.id);
        var existente = anteriores.find(function (r) { return Number(r.id) === id; });
        var destinoNombre = fila.destino_nombre || fila.nombre;
        var lugar = (lugaresBase || []).find(function (l) {
          var a = String(l.etiqueta || "").toLocaleLowerCase();
          var b = String(destinoNombre).toLocaleLowerCase();
          return a === b || a.indexOf(b) !== -1 || b.indexOf(a) !== -1;
        });
        var puntoDestino = existente ? existente.destino :
          (lugar ? lugar.punto : [19.3139, -98.2404]);
        var origen = existente ? existente.abordaje : [19.322278277770376, -98.23759672512061];
        return Object.assign({}, existente || {
          id: id, color: ["#2b7de9", "#16a085", "#8e44d6", "#e8b422", "#d35400"][id % 5],
          base: origen, abordaje: origen,
          abordajeTexto: { es: "Punto de salida aproximado; confirma la ubicación con el operador", en: "Approximate departure point; confirm with the operator" },
          paradas: [], destino: puntoDestino, destinoNombre: destinoNombre
        }, {
          id: id,
          nombre: fila.nombre,
          tipo: fila.tipo,
          precio: Number(fila.precio),
          desde: Number(fila.precio_desde) === 1,
          pago: fila.tipo === "caminando" ? [] :
                [Number(fila.acepta_efectivo) === 1 ? "efectivo" : null,
                 Number(fila.acepta_tarjeta) === 1 ? "tarjeta" : null].filter(Boolean),
          destinoNombre: destinoNombre,
          puntos: {
            tiempo: Number(fila.pts_tiempo), salud: Number(fila.pts_salud),
            seguridad: Number(fila.pts_seguridad), comodidad: Number(fila.pts_comodidad)
          }
        });
      });
      // Si la BD todavía no tiene rutas caminando, se conservan las locales de las rutas que sigan existiendo.
      var hayCaminandoEnBD = nuevas.some(function (r) { return r.tipo === "caminando"; });
      if (!hayCaminandoEnBD) {
        var idsBase = nuevas.map(function (r) { return r.id; });
        anteriores.forEach(function (r) {
          if (r.tipo === "caminando" && idsBase.indexOf(r.rutaBase) !== -1) { nuevas.push(r); }
        });
      }
      rutas = nuevas;
      prepararRutas();
      cargarDistanciasReales();
      dibujarTodasRutas();
      if (typeof presMax !== "undefined" && presMax > 0) { dibujarRutas(); }
      return rutas;
    })
    .catch(function (error) {
      console.warn("MovilMatch: se conserva el catálogo local porque no fue posible sincronizarlo.", error);
      cargarDistanciasReales();
      return rutas;
    });
}

function prepararRutas() {
  for (var i = 0; i < rutas.length; i++) {
    if (!rutas[i].minutos) {
      rutas[i].minutos = calcularMinutos(rutas[i]);
      rutas[i].estimado = true;
    }
  }
}

function rutasParaTrayecto(origen, destino) {
  var lista = [];
  for (var i = 0; i < rutas.length; i++) {
    var r = rutas[i];
    if (r.tipo === "caminando" && preferencias.indexOf("salud") === -1) { continue; }   // solo con "Salud"
    if (distancia(origen, r.abordaje) > RADIO_ORIGEN) { continue; }

    var cercano = distancia(destino, r.destino);
    for (var j = 0; j < r.paradas.length; j++) {
      var d = distancia(destino, r.paradas[j].punto);
      if (d < cercano) { cercano = d; }
    }
    if (cercano <= RADIO_DESTINO) { lista.push(r); }
  }
  return lista;
}

function mostrarResultados() {
  rutasActuales = rutasParaTrayecto(origenEfectivo(), destinoPunto);
  calcularRangoMinutos();

  mejorRuta = null;
  for (var i = 0; i < rutasActuales.length; i++) {
    var r = rutasActuales[i];
    if (rutaValida(r)) {
      if (mejorRuta === null || esMejor(r, mejorRuta)) {
        mejorRuta = r;
      }
    }
  }

  rutaBarata = rutasActuales.length > 0 ? rutasActuales[0] : null;
  for (var k = 1; k < rutasActuales.length; k++) {
    if (rutasActuales[k].precio < rutaBarata.precio) { rutaBarata = rutasActuales[k]; }
  }

  rutasActuales.sort(function (a, b) {
    var va = rutaValida(a), vb = rutaValida(b);
    if (va !== vb) { return va ? -1 : 1; }
    if (esMejor(a, b)) { return -1; }
    if (esMejor(b, a)) { return 1; }
    return 0;
  });

  rutaElegida = mejorRuta;   

  dibujarRutas();
  actualizarAhorro();
  mostrarVista("resultados");
  prepararGuias();

  setTimeout(function () {
    mapaResultados.invalidateSize();
    dibujarMapaRutas(true);
  }, 200);

  if (rutasActuales.length === 0) {
    mostrarAviso(t("sin_rutas"));
  } else if (mejorRuta === null) {
    mostrarAviso(t("av_sin_ruta"));
  }
}

var ICONO_TIPO = { taxi: "fa-taxi", uber: "fa-car-side", compartido: "fa-user-group", publico: "fa-bus-simple", combi: "fa-van-shuttle", autobus: "fa-bus", caminando: "fa-person-walking" };

// Camino a pie hasta la parada de la ruta elegida. Se mide por calle con la red peatonal de
// OpenStreetMap (la misma que usan las rutas caminando); si no hay conexión se usa una estimación
// en línea recta (x 1.3) a 5 km/h y se marca con "≈". Uber no lleva parada: te recogen donde lo pidas.
var UMBRAL_EN_PARADA = 60;      // metros: a esta distancia o menos ya estás en la parada
var caminosAPie = {};           // caché: "origen|parada" -> { m, min, estimado, linea }
var caminosPendientes = {};

function llevaGuia(ruta) {
  return !!ruta && ruta.tipo !== "caminando" && ruta.tipo !== "uber";
}

function claveCamino(origen, parada) {
  return origen[0].toFixed(5) + "," + origen[1].toFixed(5) + "|" + parada[0].toFixed(5) + "," + parada[1].toFixed(5);
}

function minutosAPie(metros) {
  return Math.max(1, Math.round((metros / 1000) / VELOCIDAD_KMH.caminando * 60));
}

function estaEnParada(ruta) {
  return !!origenPunto && distancia(origenPunto, ruta.abordaje) <= UMBRAL_EN_PARADA;
}

function datosCamino(ruta) {
  if (!llevaGuia(ruta) || !origenPunto) { return null; }
  return caminosAPie[claveCamino(origenPunto, ruta.abordaje)] || null;
}

function pedirCaminoAPie(ruta, alTerminar) {
  if (!llevaGuia(ruta) || !origenPunto || estaEnParada(ruta)) { alTerminar(false); return; }

  var origen = origenPunto.slice();
  var parada = ruta.abordaje.slice();
  var clave = claveCamino(origen, parada);
  if (caminosAPie[clave] || caminosPendientes[clave]) { alTerminar(false); return; }
  caminosPendientes[clave] = true;

  var coords = origen[1] + "," + origen[0] + ";" + parada[1] + "," + parada[0];
  var url = "https://routing.openstreetmap.de/routed-foot/route/v1/foot/" + coords + "?overview=full&geometries=geojson";

  fetch(url)
    .then(function (respuesta) { return respuesta.ok ? respuesta.json() : null; })
    .then(function (datos) {
      var tramo = datos && datos.routes && datos.routes[0];
      if (!tramo || !tramo.geometry || !tramo.geometry.coordinates || !(tramo.distance >= 0)) { throw new Error("sin camino"); }
      var linea = [origen];
      for (var i = 0; i < tramo.geometry.coordinates.length; i++) {
        linea.push([tramo.geometry.coordinates[i][1], tramo.geometry.coordinates[i][0]]);
      }
      linea.push(parada);
      caminosAPie[clave] = { m: tramo.distance, min: minutosAPie(tramo.distance), estimado: false, linea: linea };
    })
    .catch(function () {
      var metros = distancia(origen, parada) * 1.3;
      caminosAPie[clave] = { m: metros, min: minutosAPie(metros), estimado: true, linea: [origen, parada] };
    })
    .then(function () {
      delete caminosPendientes[clave];
      refrescarGuia();
      alTerminar(true);
    });
}

// Pide primero el camino de la ruta elegida y después el de las demás (una consulta por parada distinta).
function prepararGuias() {
  var cola = [];
  if (llevaGuia(rutaElegida)) { cola.push(rutaElegida); }
  for (var i = 0; i < rutasActuales.length; i++) {
    if (cola.indexOf(rutasActuales[i]) === -1 && llevaGuia(rutasActuales[i])) { cola.push(rutasActuales[i]); }
  }
  function siguiente() {
    var ruta = cola.shift();
    if (!ruta) { return; }
    pedirCaminoAPie(ruta, function (consulto) { setTimeout(siguiente, consulto ? 350 : 0); });
  }
  siguiente();
}

function refrescarGuia() {
  if (vistaActual !== "resultados" || presMax <= 0 || rutasActuales.length === 0) { return; }
  dibujarRutas(true);
}

function htmlGuia(ruta) {
  if (ruta !== rutaElegida || !llevaGuia(ruta) || !origenPunto) { return ""; }
  if (estaEnParada(ruta)) {
    return '<div class="guia-parada guia-ok"><i class="fa-solid fa-circle-check"></i><div><b>' + t("guia_ya_estas") + '</b></div></div>';
  }
  var camino = datosCamino(ruta);
  if (!camino) {
    return '<div class="guia-parada"><i class="fa-solid fa-spinner fa-spin"></i><div><b>' + t("guia_calculando") + '</b></div></div>';
  }
  return '<div class="guia-parada"><i class="fa-solid fa-person-walking"></i><div>' +
    '<b>' + plantilla("guia_titulo", { min: (camino.estimado ? "≈ " : "") + textoDuracion(camino.min) }) + '</b>' +
    '<small>' + plantilla("guia_detalle", { dist: textoDistancia(camino.m), lugar: escapar(ruta.abordajeTexto[idioma]) }) +
    (camino.estimado ? ' ' + t("guia_aprox") : '') + '</small></div></div>';
}

// Qué dibujar en el mapa para la ruta elegida: null (aún no hay datos), {ya:true} o {ya:false, datos}.
function caminoParaMapa() {
  if (!rutaElegida || !llevaGuia(rutaElegida) || !origenPunto) { return null; }
  if (estaEnParada(rutaElegida)) { return { ya: true }; }
  var datos = datosCamino(rutaElegida);
  return datos ? { ya: false, datos: datos } : null;
}

function dibujarRutas(sinAnimar) {
  $("texto-presupuesto").textContent =
    t("tu_pres") + ": $" + presMin + " – $" + presMax + " MXN · " + t("pago_" + metodoPago);

  var lista = $("lista-rutas");
  lista.innerHTML = "";

  if (rutasActuales.length === 0) {
    lista.innerHTML = '<p class="sin-rutas">' + t("sin_rutas") + '</p>';
    $("justificacion").innerHTML = "";
    dibujarMapaRutas(false);
    return;
  }

  var salida = origenEfectivo();

  for (var i = 0; i < rutasActuales.length; i++) {
    var r = rutasActuales[i];
    var valida = rutaValida(r);

    var insignia = "";
    if (r === mejorRuta) {
      insignia = '<span class="insignia"><i class="fa-solid fa-star"></i> ' + t("recomendada") + '</span>';
    } else if (r === rutaBarata) {
      insignia = '<span class="insignia economica"><i class="fa-solid fa-tag"></i> ' + t("economica") + '</span>';
    }

    var niveles = "";
    for (var j = 0; j < preferencias.length; j++) {
      var nivel = Math.round(puntosPref(r, preferencias[j]));
      var pasos = "";
      for (var s = 1; s <= 3; s++) { pasos += '<i class="paso' + (s <= nivel ? ' on' : '') + '"></i>'; }
      niveles += '<div class="pref-nivel"><span>' + nombrePref(preferencias[j]) + '</span><span class="pasos">' + pasos + '</span></div>';
    }

    var chips = "";
    if (r.presupuestoIdeal && presMax < r.presupuestoIdeal) {
      chips += '<span class="chip">' + t("ideal") + ' $' + r.presupuestoIdeal + '</span>';
    }
    if (!precioOk(r)) {
      chips += '<span class="chip aviso-presupuesto"><i class="fa-solid fa-triangle-exclamation"></i> ' + t("fuera_pres") + '</span>';
    }
    if (!pagoOk(r)) {
      chips += '<span class="chip aviso-presupuesto"><i class="fa-solid fa-ban"></i> ' + t("no_acepta_" + metodoPago) + '</span>';
    }

    var pagos = "";
    for (var n = 0; n < r.pago.length && r.tipo !== "caminando"; n++) {
      var icono = r.pago[n] === "tarjeta" ? "fa-credit-card" : "fa-money-bill";
      pagos += '<span class="pago-mini"><i class="fa-solid ' + icono + '"></i> ' + t("pago_" + r.pago[n]) + '</span>';
    }

    var precio = r.tipo === "caminando" ? t("gratis") :
      (r.desde ? '<small>' + t("desde") + '</small> ' : '') + '$' + r.precio + '<small> MXN</small>';
    var aCaminar = textoDistancia(distancia(salida, r.abordaje));
    var tituloCaminar = "";
    if (llevaGuia(r) && origenPunto) {
      var camino = datosCamino(r);
      if (estaEnParada(r)) { aCaminar = textoDuracion(0); }
      else if (camino) {
        aCaminar = (camino.estimado ? "≈ " : "") + textoDuracion(camino.min);
        tituloCaminar = textoDistancia(camino.m) + " " + t("guia_a_parada");
      }
    }
    var textoParadas = r.paradas.length === 0 ? t("directo") : r.paradas.length + " " + t("stat_paradas");

    var boton = document.createElement("button");
    boton.className = "ruta";
    if (!valida) { boton.className += " fuera"; }
    if (r === rutaElegida) { boton.className += " elegida"; }
    boton.style.setProperty("--c", r.color);
    boton.style.animationDelay = (i * 60) + "ms";
    if (sinAnimar) { boton.style.animation = "none"; }

    boton.innerHTML =
      '<div class="ruta-cabecera">' +
        '<span class="ruta-icono"><i class="fa-solid ' + (ICONO_TIPO[r.tipo] || "fa-bus") + '"></i></span>' +
        '<div class="ruta-titulo"><strong>' + r.nombre + '</strong><small>' + t("tipo_" + r.tipo) + ' → ' + r.destinoNombre + '</small></div>' +
        '<div class="ruta-precio">' + precio + '</div>' +
      '</div>' +
      (insignia ? '<div class="ruta-insignias">' + insignia + '</div>' : '') +
      '<div class="ruta-stats">' +
        '<div><i class="fa-regular fa-clock"></i><b>' + (r.estimado ? '≈ ' : '') + textoDuracion(r.minutos) + '</b></div>' +
        '<div><i class="fa-solid fa-signs-post"></i><b>' + textoParadas + '</b></div>' +
        '<div title="' + escapar(tituloCaminar) + '"><i class="fa-solid fa-person-walking"></i><b>' + aCaminar + '</b></div>' +
      '</div>' +
      '<div class="ruta-calif">' + textoCalifGeneral(r.id) + '</div>' +
      '<div class="ruta-abordaje"><i class="fa-solid fa-location-dot"></i> ' + etiquetaAbordaje(r) + ': ' + r.abordajeTexto[idioma] + '</div>' +
      htmlGuia(r) +
      '<div class="ruta-pagos">' + pagos + '</div>' +
      (niveles ? '<div class="ruta-niveles">' + niveles + '</div>' : '') +
      (chips ? '<div class="chips">' + chips + '</div>' : '');

    boton.onclick = crearClic(r);
    lista.appendChild(boton);
  }

  dibujarJustificacion();
  dibujarMapaRutas(false);
}

var ICONO_PREF = { tiempo: "fa-clock", salud: "fa-heart-pulse", seguridad: "fa-shield-halved", comodidad: "fa-couch" };

var RAZON_TIPO = {
  comodidad: {
    taxi:       { es: "viaje privado: no compartes la unidad con otros pasajeros", en: "private ride: you don't share the vehicle" },
    uber:       { es: "viaje privado que pides desde el celular y te recogen donde estés", en: "private ride you request from your phone, picked up where you are" },
    compartido: { es: "unidad pequeña que compartes con otros pasajeros", en: "small vehicle shared with other passengers" },
    combi:      { es: "unidad pequeña que se comparte con otros pasajeros", en: "small vehicle shared with other passengers" },
    autobus:    { es: "autobús con asientos individuales y espacio para equipaje", en: "bus with individual seats and luggage space" },
    publico:    { es: "unidad de transporte público con asientos", en: "public transport vehicle with seats" },
    caminando:  { es: "recorres la ruta a pie, a tu ritmo y sin depender de horarios", en: "you walk the route at your own pace, with no schedules" }
  },
  seguridad: {
    taxi:       { es: "un solo conductor y viaje sin transbordos", en: "a single driver and no transfers" },
    uber:       { es: "viaje registrado en la app, con datos del conductor y del vehículo", en: "trip tracked in the app, with driver and vehicle details" },
    compartido: { es: "ruta fija con punto de abordaje conocido", en: "fixed route with a known boarding point" },
    combi:      { es: "ruta fija con punto de abordaje conocido", en: "fixed route with a known boarding point" },
    autobus:    { es: "servicio de línea con punto de abordaje establecido", en: "scheduled service with an established boarding point" },
    publico:    { es: "ruta fija con punto de abordaje conocido", en: "fixed route with a known boarding point" },
    caminando:  { es: "recorres la misma ruta a pie y puedes detenerte cuando quieras", en: "you walk the same route and can stop whenever you want" }
  },
  salud: {
    taxi:       { es: "puerta a puerta, con poca caminata y sin esperar a la intemperie", en: "door to door, little walking and no waiting outdoors" },
    uber:       { es: "puerta a puerta, con poca caminata y sin esperar a la intemperie", en: "door to door, little walking and no waiting outdoors" },
    compartido: { es: "unidad cerrada que te protege del clima durante el trayecto", en: "enclosed vehicle that protects you from the weather" },
    combi:      { es: "unidad cerrada que te protege del clima durante el trayecto", en: "enclosed vehicle that protects you from the weather" },
    autobus:    { es: "unidad amplia y cerrada, con asientos durante el trayecto", en: "spacious enclosed vehicle with seats" },
    publico:    { es: "unidad cerrada que te protege del clima durante el trayecto", en: "enclosed vehicle that protects you from the weather" },
    caminando:  { es: "actividad física al aire libre y sin costo de transporte", en: "outdoor physical activity at no transport cost" }
  }
};

function plantilla(clave, datos) {
  var texto = t(clave);
  for (var k in datos) { texto = texto.split("{" + k + "}").join(datos[k]); }
  return texto;
}

function razonesPref(ruta, pref, validas) {
  var razones = [];

  if (pref === "tiempo") {
    var dif = rangoMinutos.max - ruta.minutos;
    var txt = (ruta.estimado ? "≈" : "") + ruta.minutos;
    razones.push(dif > 0
      ? plantilla("rz_minutos_dif", { min: txt, dif: dif })
      : plantilla("rz_minutos", { min: txt }));
    return razones;
  }

  razones.push(plantilla("rz_nivel", { n: ruta.puntos[pref], pref: nombrePref(pref).toLowerCase() }));

  if (pref === "comodidad") {
    razones.push(ruta.paradas.length === 0 ? t("rz_directo")
      : ruta.paradas.length === 1 ? t("rz_parada1")
      : plantilla("rz_paradas", { n: ruta.paradas.length }));
    razones.push(plantilla("rz_caminata", { d: textoDistancia(caminata(ruta)) }));
    if (ruta.pago.length > 1) { razones.push(t("rz_pagos")); }
  }

  var porTipo = RAZON_TIPO[pref] && RAZON_TIPO[pref][ruta.tipo];
  if (porTipo) { razones.push(porTipo[idioma]); }

  var q = califGeneral[ruta.id];
  if (q && q.total > 0) { razones.push(plantilla("rz_calif", { x: q.promedio.toFixed(1) })); }

  return razones;
}

function mejorEnPref(pref, validas) {
  var orden = validas.slice();
  orden.sort(function (a, b) {
    if (pref === "tiempo" && a.minutos !== b.minutos) { return a.minutos - b.minutos; }   // la más rápida = menos minutos
    var c = comparar(a, b, [pref]);
    if (c.gana) { return -1; }
    return comparar(b, a, [pref]).gana ? 1 : 0;
  });
  return orden;
}

function dibujarJustificacion() {
  var cont = $("justificacion");
  cont.innerHTML = "";
  if (mejorRuta === null || preferencias.length === 0) { return; }

  var validas = rutasActuales.filter(rutaValida);
  var html = '<h4><i class="fa-solid fa-star"></i> ' + t("pp_titulo") + '</h4>';

  if (validas.length === 1) {
    html += '<p class="por-que-intro">' + plantilla("pp_unica", { ruta: escapar(mejorRuta.nombre) }) + '</p>';
  } else {
    var pts = Math.round(calcularPuntaje(mejorRuta) * 10) / 10;
    var resumen = plantilla("pp_resumen", {
      ruta: escapar(mejorRuta.nombre), pts: pts, max: preferencias.length * 3, prefs: textoPrefs()
    });
    var empatadas = validas.filter(function (r) {
      return r !== mejorRuta && Math.abs(calcularPuntaje(r) - calcularPuntaje(mejorRuta)) <= 0.01;
    });
    if (empatadas.length > 0) {
      var segunda = empatadas[0];
      for (var e = 1; e < empatadas.length; e++) { if (esMejor(empatadas[e], segunda)) { segunda = empatadas[e]; } }
      var motivo = comparar(mejorRuta, segunda, preferencias).motivo;
      if (motivo) { resumen += " " + plantilla("pp_empate", { n: empatadas.length, motivo: t("mo_" + motivo) }); }
    }
    html += '<p class="por-que-intro">' + resumen + '</p>';
  }

  html += '<ul>';
  for (var i = 0; i < preferencias.length; i++) {
    var pref = preferencias[i];
    var orden = mejorEnPref(pref, validas);
    var mejor = orden[0];
    var igualadas = orden.filter(function (r) { return r !== mejor && Math.abs(puntosPref(r, pref) - puntosPref(mejor, pref)) <= 0.01; });

    html += '<li><b><i class="fa-solid ' + ICONO_PREF[pref] + '"></i> ' + t("pp_mejor_" + pref) + ': ' + escapar(mejor.nombre) + '</b>' +
            '<span>' + escapar(razonesPref(mejor, pref, validas).join(" · ")) + '</span>';

    var notas = [];
    if (mejor === mejorRuta) {
      notas.push(t("pp_es_reco"));
    } else if (pref === "tiempo") {
      notas.push(plantilla("pp_compensa_tiempo", { ruta: escapar(mejorRuta.nombre), min: (mejorRuta.estimado ? "≈" : "") + mejorRuta.minutos, dif: mejorRuta.minutos - mejor.minutos }));
    } else if (mejorRuta.puntos[pref] >= mejor.puntos[pref]) {
      notas.push(plantilla("pp_iguala", { ruta: escapar(mejorRuta.nombre), pref: nombrePref(pref).toLowerCase() }));
    } else {
      notas.push(plantilla("pp_compensa", { ruta: escapar(mejorRuta.nombre), n: mejorRuta.puntos[pref], pref: nombrePref(pref).toLowerCase() }));
    }
    var yaExplicado = (mejor === mejorRuta && preferencias.length === 1);   // el resumen de arriba ya dijo el desempate
    if (pref !== "tiempo" && igualadas.length > 0 && !yaExplicado) {
      var m = comparar(mejor, igualadas[0], [pref]).motivo;
      if (m) { notas.push(plantilla("pp_empata_pref", { pref: nombrePref(pref).toLowerCase(), n: igualadas.length, motivo: t("mo_" + m) })); }
    }
    html += '<small>' + notas.join(" ") + '</small></li>';
  }
  html += '</ul>';

  cont.innerHTML = html;
}

function crearClic(ruta) {
  return function () {
    if (!rutaValida(ruta)) {
      mostrarAviso(t("av_fuera"));
      return;
    }
    rutaElegida = ruta;
    dibujarRutas();
    actualizarAhorro();
    prepararGuias();
  };
}

function marcaNumero(punto, numero, color, texto) {
  return L.marker(punto, {
    keyboard: false,
    icon: L.divIcon({ className: "", html: '<span class="marca-num" style="--c:' + color + '">' + numero + '</span>', iconSize: [24, 24], iconAnchor: [12, 12] })
  }).bindTooltip(texto, { direction: "top", offset: [0, -10] });
}

function marcaIcono(punto, clase, icono, color, texto, tam) {
  return L.marker(punto, {
    keyboard: false,
    icon: L.divIcon({ className: "", html: '<span class="' + clase + '" style="--c:' + color + '"><i class="fa-solid ' + icono + '"></i></span>', iconSize: [tam, tam], iconAnchor: [tam / 2, tam / 2] })
  }).bindTooltip(texto, { direction: "top", offset: [0, -tam / 2] });
}

function dibujarMapaRutas(ajustar) {
  capaRutas.clearLayers();
  var limites = [];

  var salida = origenEfectivo();
  var guia = caminoParaMapa();   // camino real a pie hasta la parada de la ruta elegida

  if (origenPunto) {
    L.marker(origenPunto, {
      keyboard: false,
      icon: L.divIcon({ className: "", html: '<span class="marca-origen"></span>', iconSize: [22, 22], iconAnchor: [11, 11] })
    }).bindTooltip(t("tu_origen")).addTo(capaRutas);
    limites.push(origenPunto);
  }
  if (salida && salida !== origenPunto && !guia) {
    L.polyline([origenPunto, salida], { color: "#6b6b6b", weight: 3, dashArray: "2 8", lineCap: "round" }).addTo(capaRutas);
    marcaIcono(salida, "marca-icono", "fa-bus-simple", "#1a1a1a", t("parada_centro"), 28).addTo(capaRutas);
    limites.push(salida);
  }

  if (destinoPunto) {
    marcaIcono(destinoPunto, "marca-destino", "fa-location-dot", "#c0392b", t("tu_destino"), 34).addTo(capaRutas);
    limites.push(destinoPunto);
  }

  var orden = rutasActuales.filter(function (r) { return r !== rutaElegida; });
  if (rutaElegida) { orden.push(rutaElegida); }

  for (var i = 0; i < orden.length; i++) {
    var r = orden[i];
    var elegida = (r === rutaElegida);
    var trazo = trazoDe(r);

    for (var k = 0; k < trazo.length; k++) { limites.push(trazo[k]); }

    L.polyline(trazo, { color: "#fff", weight: elegida ? 11 : 7, opacity: elegida ? 0.95 : 0.6, lineCap: "round", lineJoin: "round" }).addTo(capaRutas);

    if (elegida) {
      L.polyline(trazo, { color: r.color, weight: 7, opacity: 0.3, lineCap: "round", lineJoin: "round" }).addTo(capaRutas);
      L.polyline(trazo, { color: r.color, weight: 7, opacity: 1, dashArray: "1 13", lineCap: "round", lineJoin: "round", className: "ruta-animada" }).addTo(capaRutas);
      dibujarDetalleRuta(r, salida, guia);
      if (ajustar && guia && !guia.ya) { for (var g = 0; g < guia.datos.linea.length; g++) { limites.push(guia.datos.linea[g]); } }
    } else {
      var estilo = { color: r.color, weight: 4, opacity: 0.55, lineCap: "round", lineJoin: "round" };
      if (r.tipo === "caminando") { estilo.dashArray = "2 8"; }   // a pie: línea punteada
      if (!rutaValida(r)) { estilo.dashArray = "6 9"; estilo.opacity = 0.4; }   
      L.polyline(trazo, estilo).addTo(capaRutas);
    }
  }

  if (ajustar && limites.length > 0) {
    mapaResultados.fitBounds(L.latLngBounds(limites), { padding: [30, 30] });
  }
}

function dibujarDetalleRuta(ruta, salida, guia) {
  if (guia) {
    if (!guia.ya) {
      var linea = guia.datos.linea;
      L.polyline(linea, { color: "#fff", weight: 9, opacity: 0.95, lineCap: "round", lineJoin: "round" }).addTo(capaRutas);
      L.polyline(linea, { color: "#1f2d3d", weight: 5, opacity: 1, dashArray: "1 10", lineCap: "round", lineJoin: "round", className: "camino-animado" })
        .bindTooltip(t("guia_camino") + ": " + (guia.datos.estimado ? "≈ " : "") + textoDuracion(guia.datos.min) + " · " + textoDistancia(guia.datos.m), { sticky: true })
        .addTo(capaRutas);
    }
  } else if (salida) {
    L.polyline([salida, ruta.abordaje], { color: "#6b6b6b", weight: 3, dashArray: "2 8", lineCap: "round" }).addTo(capaRutas);
  }

  marcaIcono(ruta.abordaje, "marca-icono", ICONO_TIPO[ruta.tipo] || "fa-bus", ruta.color, etiquetaAbordaje(ruta) + ": " + ruta.abordajeTexto[idioma], 32).addTo(capaRutas);

  for (var i = 0; i < ruta.paradas.length; i++) {
    marcaNumero(ruta.paradas[i].punto, i + 1, ruta.color, ruta.paradas[i].nombre).addTo(capaRutas);
  }

  marcaIcono(ruta.destino, "marca-icono final", "fa-flag-checkered", ruta.color, ruta.destinoNombre, 32).addTo(capaRutas);
}

function actualizarAhorro() {
  if (rutasActuales.length === 0) {
    $("texto-ahorro").textContent = "";
    return;
  }
  if (rutaElegida === null) {
    $("texto-ahorro").textContent = t("sube_pres");
    return;
  }
  var masCara = rutasActuales[0].precio;
  for (var i = 1; i < rutasActuales.length; i++) {
    if (rutasActuales[i].precio > masCara) { masCara = rutasActuales[i].precio; }
  }
  $("texto-ahorro").textContent = t("ahorro") + ": $" + (masCara - rutaElegida.precio) + " MXN";
}

$("boton-seleccionar").onclick = function () {
  if (rutaElegida === null) {
    mostrarAviso(rutasActuales.length === 0 ? t("sin_rutas") : t("av_sin_ruta"));
    return;
  }
  var viaje = {
    destino: $("destino").value,
    rutaId: rutaElegida.id,
    ruta: rutaElegida.nombre,
    tipo: rutaElegida.tipo,
    precio: rutaElegida.precio,
    desde: rutaElegida.desde === true,
    minutos: rutaElegida.minutos,
    pago: rutaElegida.tipo === "caminando" ? "" : metodoPago,
    fecha: new Date().toLocaleDateString()
  };
  viajes.push(JSON.parse(JSON.stringify(viaje)));   

  var repetida = null;
  for (var i = 0; i < misRutas.length; i++) {
    if (idDeRuta(misRutas[i]) === rutaElegida.id) { repetida = misRutas[i]; break; }
  }
  if (repetida) {
    repetida.veces = (repetida.veces || 1) + 1;
    repetida.destino = viaje.destino; repetida.precio = viaje.precio; repetida.minutos = viaje.minutos;
    repetida.pago = viaje.pago; repetida.fecha = viaje.fecha;
  } else {
    viaje.veces = 1;
    misRutas.push(viaje);
  }
  guardarDatos();

  var cuerpoBusqueda = new URLSearchParams();
  cuerpoBusqueda.append("ruta_id", rutaElegida.id);
  fetch("busquedas.php", { method: "POST", body: cuerpoBusqueda, credentials: "same-origin" })
    .then(function () { cargarCalificaciones(); })
    .catch(function () {  });
  mostrarAviso(t("av_ruta_guardada"));
  abrirCalificar(rutaElegida.id);   
};

$("boton-cambiar-presupuesto").onclick = function () {
  $("pres-min").value = presMin;
  $("pres-max").value = presMax;
  marcarPago();
  $("error-presupuesto").textContent = "";
  abrirVentana("modal-presupuesto");
};
$("boton-volver").onclick = function () { mostrarVista("inicio"); };

var botonesCat = document.querySelectorAll(".categoria");
for (var c = 0; c < botonesCat.length; c++) {
  botonesCat[c].onclick = function () {
    abrirCategoria(this.getAttribute("data-cat"));
  };
}

function abrirCategoria(cat) {
  if (cat === "casa") {
    if (perfil.direccion === "") {
      mostrarAviso(t("av_sin_casa"));
      abrirPerfil();
    } else {
      irAlDestino(perfil.direccion);
      mostrarAviso(t("av_casa"));
    }
    return;
  }
  categoriaActual = cat;
  dibujarCategoria();
  mostrarVista("categoria");
}

function dibujarCategoria() {
  var lista = $("lista-categoria");
  lista.innerHTML = "";
  for (var i = 0; i < lugares.length; i++) {
    if (lugares[i].cat === categoriaActual) {
      lista.appendChild(crearTarjetaLugar(lugares[i]));
    }
  }
}

function irAlDestino(texto) {
  $("destino").value = texto;
  mostrarVista("inicio");
  if (!ubicacionLista) { pedirPermiso(); }
}

function crearTarjetaLugar(lugar) {
  var tarjeta = document.createElement("div");
  tarjeta.className = "lugar";

  var guardado = lugaresGuardados.indexOf(lugar.id) !== -1;
  var textoBoton = guardado ? t("guardado") : t("guardar");
  var claseBoton = guardado ? "guardado" : "";
  var iconoGuardar = guardado ? "fa-heart" : "fa-bookmark";

  tarjeta.innerHTML =
    "<h4>" + lugar.nombre + "</h4>" +
    "<p>" + lugar[idioma] + "</p>" +
    '<div class="dato">$' + lugar.precio + " MXN</div>" +
    '<div class="lugar-botones">' +
      '<button class="' + claseBoton + '" data-accion="guardar"><i class="fa-solid ' + iconoGuardar + ' icono-boton"></i>' + textoBoton + "</button>" +
      '<button class="principal" data-accion="ir"><i class="fa-solid fa-route icono-boton"></i>' + t("ir") + "</button>" +
    "</div>";

  var botones = tarjeta.querySelectorAll("button");

  botones[0].onclick = function () {
    var posicion = lugaresGuardados.indexOf(lugar.id);
    if (posicion === -1) {
      lugaresGuardados.push(lugar.id);
      mostrarAviso(t("av_lugar_guardado"));
    } else {
      lugaresGuardados.splice(posicion, 1);
      mostrarAviso(t("av_lugar_quitado"));
    }
    guardarDatos();
    dibujarCategoria();
    dibujarLugaresGuardados();
  };

  botones[1].onclick = function () {
    irAlDestino(lugar.nombre);
    mostrarAviso(t("av_ir") + lugar.nombre);
  };

  return tarjeta;
}

function dibujarLugaresGuardados() {
  var lista = $("lista-lugares");
  lista.innerHTML = "";
  for (var i = 0; i < lugares.length; i++) {
    if (lugaresGuardados.indexOf(lugares[i].id) !== -1) {
      lista.appendChild(crearTarjetaLugar(lugares[i]));
    }
  }
  $("vacio-lugares").classList.toggle("oculto", lugaresGuardados.length > 0);
}

function dibujarMisRutas() {
  var lista = $("lista-mis-rutas");
  lista.innerHTML = "";
  for (var i = 0; i < misRutas.length; i++) {
    lista.appendChild(crearTarjetaRuta(misRutas[i], i));
  }
  $("vacio-rutas").classList.toggle("oculto", misRutas.length > 0);
}

function dibujarTodasRutas() {
  var lista = $("lista-todas-rutas");
  lista.innerHTML = "";

  var orden = rutas.slice();
  orden.sort(function (a, b) {
    var ca = califGeneral[a.id], cb = califGeneral[b.id];
    var pa = ca && ca.total > 0 ? ca.promedio : -1;   
    var pb = cb && cb.total > 0 ? cb.promedio : -1;
    if (pa !== pb) { return pb - pa; }
    var ta = ca ? ca.total : 0, tb = cb ? cb.total : 0;
    if (ta !== tb) { return tb - ta; }              
    return a.nombre.localeCompare(b.nombre);
  });

  for (var i = 0; i < orden.length; i++) {
    var r = orden[i];
    var tarjeta = document.createElement("div");
    tarjeta.className = "lugar";
    var precio = textoPrecioRuta(r);
    var veces = busquedasGlobal[r.id] || 0;

    tarjeta.innerHTML =
      "<h4>#" + (i + 1) + " " + escapar(r.nombre) + "</h4>" +
      "<p>" + t("tipo_" + r.tipo) + " → " + escapar(r.destinoNombre) + " · " + t("veces_buscadas") + ": " + veces + "</p>" +
      '<div class="dato">' + precio + "</div>" +
      '<div class="calif-bloque"><div class="fila">' + textoCalifGeneral(r.id) + "</div></div>";
    lista.appendChild(tarjeta);
  }
}

function dibujarMovilPoints() {
  var lista = $("lista-movilpoints");
  lista.innerHTML = "";

  for (var i = viajes.length - 1; i >= 0; i--) {
    lista.appendChild(crearTarjetaViaje(viajes[i]));
  }
  $("vacio-movilpoints").classList.toggle("oculto", viajes.length > 0);
  $("puntos-total").textContent = viajes.length;
}

function crearTarjetaViaje(ruta) {
  var tarjeta = document.createElement("div");
  tarjeta.className = "lugar";

  var textoPago = ruta.pago ? " · " + t("pago_" + ruta.pago) : "";
  var textoPrecio = textoPrecioRuta(ruta);

  tarjeta.innerHTML =
    "<h4>" + escapar(ruta.destino) + "</h4>" +
    "<p>" + escapar(ruta.ruta) + " · " + t("tipo_" + ruta.tipo) + " · " + textoDuracion(ruta.minutos) + textoPago + " · " + ruta.fecha + "</p>" +
    '<div class="dato">' + textoPrecio + "</div>" +
    '<span class="puntos-mas"><i class="fa-solid fa-coins"></i> ' + t("mas_punto") + "</span>";

  return tarjeta;
}

function textoCalifPersonal(idRuta) {
  var c = califPersonal[idRuta];
  if (!c) { return '<span>' + t("calif_sin_tuya") + '</span>'; }
  return estrellasHtml(c.calificacion) + ' <b>' + c.calificacion + '</b>';
}

function crearTarjetaRuta(ruta, posicion) {
  var tarjeta = document.createElement("div");
  tarjeta.className = "lugar";

  var idRuta = idDeRuta(ruta);
  var miCalif = califPersonal[idRuta];

  var textoPago = ruta.pago ? " · " + t("pago_" + ruta.pago) : "";
  var textoPrecio = textoPrecioRuta(ruta);

  tarjeta.innerHTML =
    "<h4>" + escapar(ruta.destino) + "</h4>" +
    '<p class="ruta-nombre">' + escapar(ruta.ruta) + "</p>" +
    '<div class="ruta-meta">' +
      '<span><i class="fa-solid ' + (ICONO_TIPO[ruta.tipo] || "fa-bus") + '"></i>' + t("tipo_" + ruta.tipo) + "</span>" +
      '<span><i class="fa-regular fa-clock"></i>' + textoDuracion(ruta.minutos) + "</span>" +
      (ruta.pago ? '<span><i class="fa-solid ' + (ruta.pago === "tarjeta" ? "fa-credit-card" : "fa-money-bill") + '"></i>' + t("pago_" + ruta.pago) + "</span>" : "") +
      '<span><i class="fa-regular fa-calendar"></i>' + escapar(String(ruta.fecha)) + "</span>" +
      '<span><i class="fa-solid fa-magnifying-glass"></i>' + t("veces_buscadas") + ": " + (ruta.veces || 1) + "</span>" +
    "</div>" +
    '<div class="dato">' + textoPrecio + "</div>" +
    '<div class="calif-bloque">' +
      '<div class="fila"><span>' + t("calif_general") + ':</span> ' + textoCalifGeneral(idRuta) + "</div>" +
      '<div class="fila"><span>' + t("calif_tuya") + ':</span> ' + textoCalifPersonal(idRuta) + "</div>" +
      (miCalif && miCalif.comentario ? '<div class="comentario">“' + escapar(miCalif.comentario) + "”</div>" : "") +
    "</div>" +
    '<div class="lugar-botones">' +
      '<button><i class="fa-solid fa-trash icono-boton"></i>' + t("eliminar") + "</button>" +
      '<button class="principal"><i class="fa-solid fa-route icono-boton"></i>' + t("repetir") + "</button>" +
      '<button><i class="fa-solid fa-star icono-boton"></i>' + (miCalif ? t("calif_editar") : t("calif_btn")) + "</button>" +
    "</div>";

  var botones = tarjeta.querySelectorAll("button");
  botones[2].onclick = function () { abrirCalificar(idRuta); };

  botones[0].onclick = function () {
    misRutas.splice(posicion, 1);
    guardarDatos();
    dibujarMisRutas();
    actualizarEstadisticas();
  };
  botones[1].onclick = function () {
    irAlDestino(ruta.destino);
  };

  return tarjeta;
}

function abrirPerfil() {
  $("p-nombre").value = perfil.nombre;
  $("p-correo").value = perfil.correo;
  $("p-apellidos").value = cuenta ? cuenta.apellidos : "";
  $("p-usuario").value = cuenta ? cuenta.usuario : "";
  $("p-sexo").value = cuenta ? t("sexo_" + cuenta.sexo) : "";
  $("p-estado").value = cuenta ? cuenta.estado : "";
  $("p-edad").value = cuenta ? cuenta.edad : "";
  $("p-direccion").value = perfil.direccion;
  $("p-presupuesto").value = perfil.presupuesto;
  $("error-perfil").textContent = "";
  actualizarEstadisticas();
  mostrarVista("perfil");
}

function actualizarEstadisticas() {
  $("stat-lugares").textContent = lugaresGuardados.length;
  $("stat-rutas").textContent = misRutas.length;
  $("stat-puntos").textContent = viajes.length;
}

function actualizarAvatar() {
  if (perfil.nombre !== "") {
    $("boton-perfil").textContent = perfil.nombre.charAt(0).toUpperCase();
  } else {
    $("boton-perfil").innerHTML = '<i class="fa-solid fa-user"></i>';
  }
}

$("guardar-perfil").onclick = function () {
  var correo = $("p-correo").value.trim();

  if (correo !== "" && correo.indexOf("@") === -1) {
    $("error-perfil").textContent = t("correo_error");
    return;
  }

  perfil.nombre = $("p-nombre").value.trim();
  perfil.correo = correo;
  perfil.direccion = $("p-direccion").value.trim();
  perfil.presupuesto = $("p-presupuesto").value;

  $("error-perfil").textContent = "";
  guardarDatos();
  actualizarAvatar();
  mostrarAviso(t("av_perfil_ok"));
};

$("cerrar-sesion").onclick = function () {
  window.location.href = "logout.php";
};

function cargarCuenta() {
  fetch("perfil.php", { credentials: "same-origin" })
    .then(function (respuesta) { return respuesta.ok ? respuesta.json() : null; })
    .then(function (datos) {
      if (!datos) { return; }          
      cuenta = datos;

      claveAlmacen = "movilmatch_" + cuenta.usuario_id;
      lugaresGuardados = [];
      misRutas = [];
      viajes = [];
      perfil = { nombre: "", correo: "", direccion: "", presupuesto: "" };
      cargarDatos();

      perfil.nombre = cuenta.nombre;
      perfil.correo = cuenta.correo;
      guardarDatos();

      actualizarAvatar();
      aplicarIdioma();
      if (vistaActual === "perfil") { abrirPerfil(); }
      cargarCalificaciones();
    })
    .catch(function () {  });
}

$("idioma-es").onclick = function () { cambiarIdioma("es"); };
$("idioma-en").onclick = function () { cambiarIdioma("en"); };

function cambiarIdioma(nuevo) {
  idioma = nuevo;
  guardarDatos();
  aplicarIdioma();
  mostrarAviso(t("av_idioma"));
}


prepararRutas();
cargarCatalogoRutas();
window.addEventListener("focus", cargarCatalogoRutas);
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) { cargarCatalogoRutas(); }
});

window.setInterval(function () {
  if (!document.hidden) { cargarCatalogoRutas(); }
}, 60000);
construirLugares();
cargarDatos();
actualizarAvatar();
aplicarIdioma();
cargarCuenta();
