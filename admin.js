
const fmtId = (id) => (/^\d+$/.test(String(id)) ? 'R' + id : String(id));
const claveId = (id) => String(id).trim().replace(/^[Rr]/, '').replace(/^0+(?=\d)/, '');

const T = {
  si: 'Sí', no: 'No',
  guardar: 'Guardar', eliminar: 'Eliminar', buscar: 'Buscar',
  c_id: 'ID', c_nombre: 'Nombre', c_tipo: 'Tipo', c_precio: 'Precio', c_efectivo: 'Acepta efectivo',
  c_tarjeta: 'Acepta tarjeta', c_destino: 'Destino',
  ph_id: 'Ej. R17 (vacío = automático)', ph_buscar_id: 'ID de la ruta (ej. R5)',
  no_ruta: 'No se encontró ninguna ruta con ese ID.',
  ok_insert: 'Ruta guardada correctamente.', ok_delete: 'Ruta eliminada correctamente.',
  confirmar: (r) => `¿Seguro que quieres eliminar la ruta “${r.nombre}” (${fmtId(r.id)})? También se borrarán sus calificaciones y su historial de selecciones, y no se puede deshacer.`,
  e_datos: 'Revisa los datos: hay un campo vacío o inválido.', e_id: 'Ya existe una ruta con ese ID.',
  e_idfmt: 'Escribe un ID válido, por ejemplo R5.',
  e_bd: 'No se pudo conectar con la base de datos.', e_permiso: 'Tu sesión expiró. Inicia sesión de nuevo.',
  e_red: 'No se pudo comunicar con el servidor.',
  actualizar: 'Actualizar', ok_update: 'Ruta actualizada correctamente.',
  ph_filtro: 'Filtrar por ID, nombre, tipo o destino', sin_rutas: 'No hay rutas registradas.',
  sin_coincidencias: 'Ninguna ruta coincide con el filtro.',
  total: (n, t) => (n === t ? `${t} ruta${t === 1 ? '' : 's'}` : `${n} de ${t} rutas`),
  buscar_por: 'Buscar por', todos_campos: 'Todos los campos', todos_tipos: 'Todos los tipos',
  c_fecha: 'Fecha y hora', c_fecha_cat: 'Fecha', c_usuario: 'Usuario', c_cliente: 'Cliente', c_correo: 'Correo',
  c_estado: 'Estado', c_edad: 'Edad', c_sexo: 'Sexo',
  ph_nombre: 'Escribe parte del nombre', ph_destino: 'Escribe parte del destino', ph_id_filtro: 'ID (ej. R5)',
  total_sel: (n) => (n === 1 ? '1 selección' : `${n} selecciones`),
  sin_selecciones: 'No hay selecciones de rutas registradas en esa fecha.',
  ph_fecha: 'Escribe la fecha (DD/MM/AAAA)',
  e_fecha: 'Fecha no válida. Escríbela como DD/MM/AAAA, por ejemplo 27/11/2026.',
  c_ruta: 'Ruta', c_veces: 'Veces que la buscó', c_ultima: 'Última vez', c_rutas_buscadas: 'Rutas que ha buscado',
  sub_usuarios_ruta: 'Usuarios que buscaron esta ruta',
  cargando_usuarios: 'Cargando usuarios…',
  sin_usuarios_ruta: 'Ningún usuario ha buscado todavía esta ruta.',
  ph_usuario: 'Escribe parte del nombre o del usuario', sin_usuarios: 'Ningún usuario coincide con la búsqueda.',
  sin_rutas_usuario: 'Aún no ha buscado rutas',
  total_usuarios: (n) => (n === 1 ? '1 usuario' : `${n} usuarios`),
  veces: (n) => (+n === 1 ? '1 vez' : `${n} veces`),
  e_sin_tabla: 'Falta la tabla de selecciones. Ejecuta actualizar_taxi_uber_fechas.sql en la base de datos.'
};
const CATEGORIAS = [
  ['todos', T.todos_campos], ['id', T.c_id], ['nombre', T.c_nombre], ['tipo', T.c_tipo],
  ['destino', T.c_destino], ['fecha', T.c_fecha_cat], ['usuario', T.c_usuario]
];
const TIPOS_RUTA = ['combi', 'autobus', 'compartido', 'taxi', 'uber', 'publico', 'caminando'];

let accion = null;     
let encontrada = null; 

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));


async function pedirRutas() {
  const res = await fetch('admin_api.php', { cache: 'no-store' });
  if (res.status === 403) { location.href = 'login.html'; throw new Error('permiso'); }
  const d = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(d.error || 'servidor'); e.res = res; e.datos = d; throw e; }
  return (d.rutas || []).map((r) => ({
    ...r, id: String(r.id), precio: +r.precio,
    acepta_efectivo: +r.acepta_efectivo, acepta_tarjeta: +r.acepta_tarjeta
  }));
}

async function enviar(cuerpo) {
  const res = await fetch('admin_api.php', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo)
  });
  return { res, datos: await res.json().catch(() => ({})) };
}

function textoError(res, datos) {
  if (res.status === 403) return T.e_permiso;
  if (datos.error === 'id_repetido') return T.e_id;
  if (datos.error === 'bd') return T.e_bd;
  if (datos.error === 'no_existe') return T.no_ruta;
  return T.e_datos;
}

function leerId(txt) {
  const m = /^\s*[Rr]?(\d+)\s*$/.exec(txt);
  return m ? claveId(m[1]) : null;
}

function mensaje(texto, tipo = 'error') {
  const el = $('msg');
  if (!el) return;
  el.textContent = texto || '';
  el.className = 'msg ' + tipo + (texto ? '' : ' oculto');
}

const optsTipo = (sel = '') =>
  ['<option value=""></option>', ...['combi', 'autobus', 'compartido', 'taxi', 'uber', 'publico', 'caminando']
    .map((v) => `<option value="${v}"${v === sel ? ' selected' : ''}>${v}</option>`)].join('');

const optsSiNo = (sel = '') =>
  `<option value=""></option><option value="1"${sel === '1' ? ' selected' : ''}>${T.si}</option>` +
  `<option value="0"${sel === '0' ? ' selected' : ''}>${T.no}</option>`;

const campo = (etiqueta, control) => `<label class="campo"><span>${etiqueta}</span>${control}</label>`;

const dato = (etiqueta, valor) => `<div class="dato"><span>${etiqueta}</span><strong>${esc(valor)}</strong></div>`;

function dibujar() {
  const panel = $('panel');
  encontrada = null;
  if (!accion) { panel.classList.add('oculto'); panel.innerHTML = ''; return; }
  panel.classList.remove('oculto');

  if (accion === 'insertar') {
    panel.innerHTML = `
      <form id="form-insertar" class="formulario" novalidate>
        ${campo(T.c_id, `<input name="id" placeholder="${esc(T.ph_id)}" autocomplete="off">`)}
        ${campo(T.c_nombre, '<input name="nombre" maxlength="80">')}
        ${campo(T.c_tipo, `<select name="tipo">${optsTipo()}</select>`)}
        ${campo(T.c_precio, '<input name="precio" type="number" step="0.01" min="0">')}
        ${campo(T.c_efectivo, `<select name="acepta_efectivo">${optsSiNo()}</select>`)}
        ${campo(T.c_tarjeta, `<select name="acepta_tarjeta">${optsSiNo()}</select>`)}
        ${campo(T.c_destino, '<input name="destino_nombre" maxlength="80">')}
        <p class="msg oculto" id="msg"></p>
        <div class="pie"><button class="pri" type="submit">${T.guardar}</button></div>
      </form>`;
    $('form-insertar').addEventListener('submit', guardarNueva);
  }

  if (accion === 'eliminar' || accion === 'actualizar') {
    panel.innerHTML = `
      <form class="barra" id="form-id">
        <input id="q-id" placeholder="${esc(T.ph_buscar_id)}" autocomplete="off">
        <button class="pri" type="submit">${T.buscar}</button>
      </form>
      <div id="resultado"></div>
      <p class="msg oculto" id="msg"></p>`;
    $('form-id').addEventListener('submit', buscarPorId);
  }

  if (accion === 'mostrar') {
    panel.innerHTML = `
      <div class="barra">
        <label class="campo-barra"><span>${T.buscar_por}</span>
          <select id="categoria">${CATEGORIAS.map(([v, e]) => `<option value="${v}">${esc(e)}</option>`).join('')}</select>
        </label>
        <span class="control-filtro" id="control-filtro"></span>
        <span class="contador" id="contador"></span>
      </div>
      <p class="msg oculto" id="msg"></p>
      <div class="tabla-wrap" id="tabla"></div>`;
    cargarTabla();
  }
}

async function guardarNueva(e) {
  e.preventDefault();
  const f = e.target.elements;
  const crudo = f.id.value.trim();
  if (crudo && leerId(crudo) === null) return mensaje(T.e_idfmt);
  if (!f.nombre.value.trim() || !f.tipo.value || f.precio.value === '' ||
      f.acepta_efectivo.value === '' || f.acepta_tarjeta.value === '' || !f.destino_nombre.value.trim()) {
    return mensaje(T.e_datos);
  }
  try {
    const { res, datos } = await enviar({
      accion: 'insertar', id: crudo, nombre: f.nombre.value, tipo: f.tipo.value, precio: f.precio.value,
      acepta_efectivo: f.acepta_efectivo.value === '1', acepta_tarjeta: f.acepta_tarjeta.value === '1',
      destino_nombre: f.destino_nombre.value, precio_desde: false
    });
    if (!res.ok) return mensaje(textoError(res, datos));
    dibujar();                                   
    mensaje(`${T.ok_insert} (${fmtId(datos.id)})`, 'ok');
  } catch (err) { mensaje(T.e_red); }
}

async function buscarPorId(e) {
  e.preventDefault();
  mensaje('');
  $('resultado').innerHTML = '';
  encontrada = null;
  const id = leerId($('q-id').value);
  if (id === null) return mensaje(T.e_idfmt);

  let r;
  try {
    r = (await pedirRutas()).find((x) => claveId(x.id) === id);
  } catch (err) { return mensaje(err.res ? textoError(err.res, err.datos) : T.e_red); }
  if (!r) return mensaje(T.no_ruta);
  encontrada = r;
  if (accion === 'actualizar') return formActualizar(r);

  $('resultado').innerHTML = `
    <div class="ficha">
      ${dato(T.c_id, fmtId(r.id))}
      ${dato(T.c_nombre, r.nombre)}
      ${dato(T.c_tipo, r.tipo)}
      ${dato(T.c_precio, r.precio.toFixed(2))}
      ${dato(T.c_efectivo, r.acepta_efectivo ? T.si : T.no)}
      ${dato(T.c_tarjeta, r.acepta_tarjeta ? T.si : T.no)}
      ${dato(T.c_destino, r.destino_nombre)}
      <div class="pie"><button class="pri peligro" id="btn-borrar" type="button">${T.eliminar}</button></div>
    </div>`;
  $('btn-borrar').addEventListener('click', () => {
    $('borrar-texto').textContent = T.confirmar(r);
    $('dlg-borrar').showModal();
  });
}

$('borrar-cancelar').addEventListener('click', () => $('dlg-borrar').close());
$('borrar-ok').addEventListener('click', async () => {
  if (!encontrada) return;
  try {
    const { res, datos } = await enviar({ accion: 'eliminar', id: encontrada.id });
    $('dlg-borrar').close();
    if (!res.ok) return mensaje(textoError(res, datos));
    $('resultado').innerHTML = '';
    $('q-id').value = '';
    encontrada = null;
    mensaje(T.ok_delete, 'ok');
  } catch (err) { $('dlg-borrar').close(); mensaje(T.e_red); }
});

/* ---------- Actualizar ---------- */
function formActualizar(r) {
  $('resultado').innerHTML = `
    <form id="form-actualizar" class="formulario" novalidate>
      ${campo(T.c_id, `<input value="${esc(fmtId(r.id))}" readonly>`)}
      ${campo(T.c_nombre, `<input name="nombre" maxlength="80" value="${esc(r.nombre)}">`)}
      ${campo(T.c_tipo, `<select name="tipo">${optsTipo(r.tipo)}</select>`)}
      ${campo(T.c_precio, `<input name="precio" type="number" step="0.01" min="0" value="${esc(r.precio.toFixed(2))}">`)}
      ${campo(T.c_efectivo, `<select name="acepta_efectivo">${optsSiNo(String(r.acepta_efectivo))}</select>`)}
      ${campo(T.c_tarjeta, `<select name="acepta_tarjeta">${optsSiNo(String(r.acepta_tarjeta))}</select>`)}
      ${campo(T.c_destino, `<input name="destino_nombre" maxlength="80" value="${esc(r.destino_nombre)}">`)}
      <div class="pie"><button class="pri" type="submit">${T.actualizar}</button></div>
    </form>`;
  $('form-actualizar').addEventListener('submit', guardarCambios);
}

async function guardarCambios(e) {
  e.preventDefault();
  if (!encontrada) return;
  mensaje('');
  const f = e.target.elements;
  if (!f.nombre.value.trim() || !f.tipo.value || f.precio.value === '' ||
      f.acepta_efectivo.value === '' || f.acepta_tarjeta.value === '' || !f.destino_nombre.value.trim()) {
    return mensaje(T.e_datos);
  }
  const nuevos = {
    nombre: f.nombre.value.trim(), tipo: f.tipo.value, precio: f.precio.value,
    acepta_efectivo: f.acepta_efectivo.value === '1', acepta_tarjeta: f.acepta_tarjeta.value === '1',
    destino_nombre: f.destino_nombre.value.trim()
  };
  try {
    const { res, datos } = await enviar({ accion: 'actualizar', id: encontrada.id, ...nuevos });
    if (!res.ok) return mensaje(textoError(res, datos));
    encontrada = {
      ...encontrada, ...nuevos, precio: +nuevos.precio,
      acepta_efectivo: +nuevos.acepta_efectivo, acepta_tarjeta: +nuevos.acepta_tarjeta
    };
    mensaje(`${T.ok_update} (${fmtId(encontrada.id)})`, 'ok');
  } catch (err) { mensaje(T.e_red); }
}

/* ---------- Mostrar ---------- */
let todas = [];
let turnoSelecciones = 0;   // evita que una respuesta lenta pise a una más reciente

async function cargarTabla() {
  try {
    todas = (await pedirRutas()).sort((a, b) => claveId(a.id).localeCompare(claveId(b.id), undefined, { numeric: true }));
  } catch (err) { return mensaje(err.res ? textoError(err.res, err.datos) : T.e_red); }
  $('categoria').addEventListener('change', cambiarCategoria);
  cambiarCategoria();
}

// Dibuja el control de búsqueda que corresponde a la categoría elegida en la lista desplegable.
function cambiarCategoria() {
  const cat = $('categoria').value;
  const caja = $('control-filtro');
  let evento = 'input';
  if (cat === 'fecha') {
    caja.innerHTML = `<input id="filtro" type="text" inputmode="numeric" maxlength="10" placeholder="${esc(T.ph_fecha)}" aria-label="Fecha" autocomplete="off">`;
  } else if (cat === 'tipo') {
    caja.innerHTML = `<select id="filtro"><option value="">${T.todos_tipos}</option>` +
      TIPOS_RUTA.map((v) => `<option value="${v}">${v}</option>`).join('') + '</select>';
    evento = 'change';
  } else {
    const ph = { id: T.ph_id_filtro, nombre: T.ph_nombre, destino: T.ph_destino, usuario: T.ph_usuario }[cat] || T.ph_filtro;
    caja.innerHTML = `<input id="filtro" placeholder="${esc(ph)}" autocomplete="off">`;
  }
  $('filtro').addEventListener(evento, pintarTabla);
  pintarTabla();
}

// Convierte la fecha escrita (DD/MM/AAAA, DD-MM-AAAA o AAAA-MM-DD) a AAAA-MM-DD; null si no es válida.
function fechaEscrita(q) {
  let d, m, a;
  let x = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(q);
  if (x) { d = +x[1]; m = +x[2]; a = +x[3]; }
  else if ((x = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(q))) { a = +x[1]; m = +x[2]; d = +x[3]; }
  else return null;
  const f = new Date(a, m - 1, d);
  if (f.getFullYear() !== a || f.getMonth() !== m - 1 || f.getDate() !== d) return null;
  const dos = (n) => String(n).padStart(2, '0');
  return `${a}-${dos(m)}-${dos(d)}`;
}

function pintarTabla() {
  mensaje('');
  const cat = $('categoria').value;
  const q = $('filtro').value.trim();
  if (cat === 'fecha') {
    if (!q) return pintarSelecciones('');
    const iso = fechaEscrita(q);
    if (iso) return pintarSelecciones(iso);
    if (q.length >= 10) mensaje(T.e_fecha);   // se avisa solo cuando ya escribió la fecha completa
    return;
  }
  if (cat === 'usuario') return pintarUsuarios(q);
  turnoSelecciones++;

  const ql = q.toLowerCase();
  const coincide = (r) => {
    if (!q) return true;
    if (cat === 'id') {
      const n = leerId(q);
      return n !== null ? claveId(r.id) === n : fmtId(r.id).toLowerCase().includes(ql);
    }
    if (cat === 'nombre') return String(r.nombre).toLowerCase().includes(ql);
    if (cat === 'tipo') return r.tipo === q;
    if (cat === 'destino') return String(r.destino_nombre).toLowerCase().includes(ql);
    return [fmtId(r.id), r.nombre, r.tipo, r.destino_nombre].some((v) => String(v).toLowerCase().includes(ql));
  };
  const filas = todas.filter(coincide);
  $('contador').textContent = T.total(filas.length, todas.length);

  if (!filas.length) {
    $('tabla').innerHTML = `<p class="vacio">${todas.length ? T.sin_coincidencias : T.sin_rutas}</p>`;
    return;
  }
  $('tabla').innerHTML = `
    <table class="tabla">
      <thead><tr>
        <th>${T.c_id}</th><th>${T.c_nombre}</th><th>${T.c_tipo}</th><th>${T.c_precio}</th>
        <th>${T.c_efectivo}</th><th>${T.c_tarjeta}</th><th>${T.c_destino}</th>
      </tr></thead>
      <tbody>${filas.map((r) => `<tr>
        <td>${esc(fmtId(r.id))}</td><td>${esc(r.nombre)}</td><td>${esc(r.tipo)}</td>
        <td>${r.precio.toFixed(2)}</td><td>${r.acepta_efectivo ? T.si : T.no}</td>
        <td>${r.acepta_tarjeta ? T.si : T.no}</td><td>${esc(r.destino_nombre)}</td>
      </tr>`).join('')}</tbody>
    </table>`;

  // Buscando una ruta por ID: debajo se muestran los usuarios que la buscaron y cuántas veces.
  if (cat === 'id' && q) {
    $('tabla').insertAdjacentHTML('beforeend',
      `<h3 class="sub-tabla">${T.sub_usuarios_ruta}</h3><p class="vacio" id="usuarios-ruta">${T.cargando_usuarios}</p>`);
    pintarUsuariosDeRutas(filas, turnoSelecciones);
  }
}

/* Búsqueda por nombre de ruta / por usuario: quién buscó qué y cuántas veces. */
async function pedirApi(consulta) {
  const res = await fetch('admin_api.php?' + consulta, { cache: 'no-store' });
  if (res.status === 403) { location.href = 'login.html'; throw new Error('permiso'); }
  const d = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(d.error || 'servidor'); e.res = res; e.datos = d; throw e; }
  return d;
}
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const errorApi = (err) => (err.datos && err.datos.error === 'sin_tabla' ? T.e_sin_tabla
  : err.res ? textoError(err.res, err.datos) : T.e_red);

async function pintarUsuariosDeRutas(rutas, turno) {
  await esperar(250);   // si sigue escribiendo, esta consulta se descarta
  if (turno !== turnoSelecciones) return;
  let filas;
  try {
    const ids = rutas.slice(0, 300).map((x) => x.id).join(',');
    filas = (await pedirApi('recurso=por_ruta&ids=' + encodeURIComponent(ids))).usuarios_ruta || [];
  } catch (err) {
    if (turno !== turnoSelecciones) return;
    const caja = $('usuarios-ruta');
    if (caja) caja.remove();
    return mensaje(errorApi(err));
  }
  const caja = $('usuarios-ruta');
  if (turno !== turnoSelecciones || !caja) return;
  if (!filas.length) { caja.textContent = T.sin_usuarios_ruta; return; }
  caja.outerHTML = `
    <table class="tabla">
      <thead><tr>
        <th>${T.c_ruta}</th><th>${T.c_cliente}</th><th>${T.c_usuario}</th><th>${T.c_correo}</th>
        <th>${T.c_estado}</th><th>${T.c_edad}</th><th>${T.c_sexo}</th>
        <th class="sep">${T.c_veces}</th><th>${T.c_ultima}</th>
      </tr></thead>
      <tbody>${filas.map((f) => `<tr>
        <td>${esc(fmtId(f.ruta_id) + ' · ' + f.ruta_nombre)}</td>
        <td>${esc(f.cliente_nombre + ' ' + f.cliente_apellidos)}</td><td>${esc(f.usuario)}</td>
        <td>${esc(f.correo)}</td><td>${esc(f.estado)}</td><td>${esc(f.edad)}</td><td>${esc(f.sexo)}</td>
        <td class="sep"><b>${esc(T.veces(f.veces))}</b></td><td>${esc(fmtFecha(f.ultima))}</td>
      </tr>`).join('')}</tbody>
    </table>`;
}

async function pintarUsuarios(q) {
  const turno = ++turnoSelecciones;
  if (q) await esperar(250);
  if (turno !== turnoSelecciones) return;
  let lista;
  try {
    lista = (await pedirApi('recurso=por_usuario&nombre=' + encodeURIComponent(q))).usuarios || [];
  } catch (err) {
    if (turno !== turnoSelecciones) return;
    $('contador').textContent = '';
    $('tabla').innerHTML = '';
    return mensaje(errorApi(err));
  }
  if (turno !== turnoSelecciones) return;
  $('contador').textContent = T.total_usuarios(lista.length);
  if (!lista.length) { $('tabla').innerHTML = `<p class="vacio">${T.sin_usuarios}</p>`; return; }

  const filas = [];
  lista.forEach((u) => {
    const datos = `<td>${esc(u.nombre + ' ' + u.apellidos)}</td><td>${esc(u.usuario)}</td><td>${esc(u.correo)}</td>` +
      `<td>${esc(u.estado)}</td><td>${esc(u.edad)}</td><td>${esc(u.sexo)}</td>`;
    if (!u.rutas.length) {
      filas.push(`<tr>${datos}<td class="sep" colspan="5">${T.sin_rutas_usuario}</td></tr>`);
      return;
    }
    u.rutas.forEach((x) => filas.push(`<tr>${datos}
      <td class="sep">${esc(fmtId(x.ruta_id))}</td><td>${esc(x.ruta_nombre)}</td><td>${esc(x.tipo)}</td>
      <td><b>${esc(T.veces(x.veces))}</b></td><td>${esc(fmtFecha(x.ultima))}</td></tr>`));
  });
  $('tabla').innerHTML = `
    <table class="tabla">
      <thead><tr>
        <th>${T.c_cliente}</th><th>${T.c_usuario}</th><th>${T.c_correo}</th>
        <th>${T.c_estado}</th><th>${T.c_edad}</th><th>${T.c_sexo}</th>
        <th class="sep">${T.c_id}</th><th>${T.c_ruta}</th><th>${T.c_tipo}</th>
        <th>${T.c_veces}</th><th>${T.c_ultima}</th>
      </tr></thead>
      <tbody>${filas.join('')}</tbody>
    </table>`;
}

/* Búsqueda por fecha: muestra las selecciones de ese día con los datos de la ruta y del cliente. */
async function pedirSelecciones(fecha) {
  const url = 'admin_api.php?recurso=selecciones' + (fecha ? '&fecha=' + encodeURIComponent(fecha) : '');
  const res = await fetch(url, { cache: 'no-store' });
  if (res.status === 403) { location.href = 'login.html'; throw new Error('permiso'); }
  const d = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(d.error || 'servidor'); e.res = res; e.datos = d; throw e; }
  return d.selecciones || [];
}

const fmtFecha = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}:\d{2}:\d{2})/.exec(String(s));
  return m ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}` : String(s);
};

async function pintarSelecciones(fecha) {
  const turno = ++turnoSelecciones;
  let filas;
  try {
    filas = await pedirSelecciones(fecha);
  } catch (err) {
    if (turno !== turnoSelecciones) return;
    $('contador').textContent = '';
    $('tabla').innerHTML = '';
    return mensaje(err.datos && err.datos.error === 'sin_tabla' ? T.e_sin_tabla
      : err.res ? textoError(err.res, err.datos) : T.e_red);
  }
  if (turno !== turnoSelecciones) return;
  $('contador').textContent = T.total_sel(filas.length);

  if (!filas.length) {
    $('tabla').innerHTML = `<p class="vacio">${T.sin_selecciones}</p>`;
    return;
  }
  $('tabla').innerHTML = `
    <table class="tabla">
      <thead><tr>
        <th>${T.c_fecha}</th><th>${T.c_id}</th><th>${T.c_nombre}</th><th>${T.c_tipo}</th>
        <th>${T.c_precio}</th><th>${T.c_destino}</th>
        <th class="sep">${T.c_cliente}</th><th>${T.c_usuario}</th><th>${T.c_correo}</th>
        <th>${T.c_estado}</th><th>${T.c_edad}</th><th>${T.c_sexo}</th>
      </tr></thead>
      <tbody>${filas.map((s) => `<tr>
        <td>${esc(fmtFecha(s.fecha_hora))}</td><td>${esc(fmtId(s.ruta_id))}</td><td>${esc(s.ruta_nombre)}</td>
        <td>${esc(s.tipo)}</td><td>${(+s.precio).toFixed(2)}</td><td>${esc(s.destino_nombre)}</td>
        <td class="sep">${esc(s.cliente_nombre + ' ' + s.cliente_apellidos)}</td><td>${esc(s.usuario)}</td>
        <td>${esc(s.correo)}</td><td>${esc(s.estado)}</td><td>${esc(s.edad)}</td><td>${esc(s.sexo)}</td>
      </tr>`).join('')}</tbody>
    </table>`;
}

/* ---------- Menú lateral ---------- */
function irA(nueva) {
  accion = nueva;
  document.querySelectorAll('.boton[data-accion]').forEach((b) =>
    b.classList.toggle('activo', b.dataset.accion === nueva));
  dibujar();
}

document.querySelectorAll('.boton[data-accion]').forEach((b) =>
  b.addEventListener('click', () => irA(b.dataset.accion)));
$('btn-rutas').addEventListener('click', () => irA(null));
$('btn-usuario').addEventListener('click', (e) => {
  e.stopPropagation();
  $('menu-usuario').classList.toggle('oculto');
});
document.addEventListener('click', () => $('menu-usuario').classList.add('oculto'));