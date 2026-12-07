const MENSAJES = {
  registrado:      ["ok",    "¡Cuenta creada! Ya puedes iniciar sesión."],
  campos:          ["error", "Completa todos los campos obligatorios."],
  correo:          ["error", "Escribe un correo electrónico válido."],
  nombre:          ["error", "El nombre solo puede tener letras y espacios (2 a 80 caracteres)."],
  apellidos:       ["error", "Los apellidos solo pueden tener letras y espacios (2 a 80 caracteres)."],
  usuario:         ["error", "El usuario debe tener de 3 a 20 caracteres: letras, números o guion bajo."],
  clave:           ["error", "La contraseña debe tener de 8 a 72 caracteres, con al menos una letra y un número."],
  claves:          ["error", "Las contraseñas no coinciden."],
  sexo:            ["error", "Selecciona una opción de sexo."],
  tipo:            ["error", "Selecciona un tipo de usuario."],
  estado:          ["error", "Selecciona un estado válido."],
  edad:            ["error", "La edad debe estar entre 18 y 67 años."],
  terminos:        ["error", "Debes aceptar los Términos de servicio y la Política de privacidad."],
  existe_correo:   ["error", "Ya existe una cuenta con ese correo electrónico."],
  existe_usuario:  ["error", "Ese nombre de usuario ya está en uso."],
  credenciales:    ["error", "Usuario o contraseña incorrectos."],
  bd:              ["error", "No pudimos conectar con la base de datos. Inténtalo más tarde."],
};


const VACIO = {
  correo:    "Ingresa tu correo electrónico.",
  nombre:    "Ingresa tu nombre.",
  apellidos: "Ingresa tus apellidos.",
  usuario:   "Ingresa tu nombre de usuario.",
  clave:     "Ingresa tu contraseña.",
  clave2:    "Confirma tu contraseña.",
};

const CAMPO_DE_CODIGO = {
  correo: "correo", nombre: "nombre", apellidos: "apellidos", usuario: "usuario",
  clave: "clave", claves: "clave2", sexo: "sexo", tipo: "tipo", estado: "estado",
  edad: "edad", terminos: "acepto",
  existe_correo: "correo", existe_usuario: "usuario", credenciales: "clave",
};


function mostrarMensaje(tipo, texto) {
  const caja = document.getElementById("mensaje");
  if (!caja) {
    alert(texto);
    return;
  }
  caja.textContent = texto;
  caja.className = "mensaje mensaje--" + tipo;
  caja.hidden = false;
  caja.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


function anclaDe(campo) {
  if (campo.type === "radio") return campo.closest(".caja-opciones");
  if (campo.id === "acepto")  return campo.closest(".terminos");
  return campo.closest(".campo-clave") || campo;
}

function mostrarError(campo, texto) {
  const ancla = anclaDe(campo);
  let p = ancla.nextElementSibling;
  if (!p || !p.classList.contains("error-campo")) {
    p = document.createElement("p");
    p.className = "error-campo";
    p.setAttribute("role", "alert");
    ancla.insertAdjacentElement("afterend", p);
  }
  p.textContent = texto;
  ancla.classList.add("invalido");
  campo.setAttribute("aria-invalid", "true");
}

function limpiarError(campo) {
  const ancla = anclaDe(campo);
  const p = ancla.nextElementSibling;
  if (p && p.classList.contains("error-campo")) p.remove();
  ancla.classList.remove("invalido");
  campo.removeAttribute("aria-invalid");
}

function tieneError(campo) {
  return anclaDe(campo).classList.contains("invalido");
}


function evaluar(regla) {
  const mensaje = regla.validar();
  if (mensaje) mostrarError(regla.campo, mensaje);
  else limpiarError(regla.campo);
  return mensaje;
}

function configurarValidacion(form, reglas) {
  reglas.forEach((regla) => {
    (regla.escucha || [regla.campo]).forEach((el) => {
      const esTexto = el.type !== "radio" && el.type !== "checkbox";

      el.addEventListener("input",  () => { if (tieneError(regla.campo)) evaluar(regla); });
      el.addEventListener("change", () => { if (tieneError(regla.campo)) evaluar(regla); });
      el.addEventListener("blur",   () => { if (esTexto && el.value !== "") evaluar(regla); });
    });
  });

  form.addEventListener("submit", (e) => {
    const fallidas = reglas.filter((regla) => evaluar(regla));
    if (fallidas.length) {
      e.preventDefault();
      fallidas[0].campo.focus();
    }
  });
}

const RE_CORREO   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RE_NOMBRE   = /^[\p{L}\s'.-]{2,80}$/u;
const RE_USUARIO  = /^[A-Za-z0-9_]{3,20}$/;
const RE_CLAVE    = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

document.querySelectorAll(".ojo").forEach((boton) => {
  boton.addEventListener("click", () => {
    const campo = document.getElementById(boton.dataset.target);
    const visible = campo.type === "text";
    campo.type = visible ? "password" : "text";
    boton.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
  });
});

const edad = document.getElementById("edad");
if (edad && edad.options.length === 0) {
  for (let i = 18; i <= 67; i++) edad.add(new Option(i, i));
}

const formLogin = document.getElementById("form-login");
if (formLogin) {
  const usuario = document.getElementById("usuario");
  const clave   = document.getElementById("clave");

  configurarValidacion(formLogin, [
    { campo: usuario, validar: () => usuario.value.trim() ? null : VACIO.usuario },
    { campo: clave,   validar: () => clave.value           ? null : VACIO.clave },
  ]);
}

const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
  const $ = (id) => document.getElementById(id);
  const correo    = $("correo");
  const nombre    = $("nombre");
  const apellidos = $("apellidos");
  const usuario   = $("usuario");
  const clave     = $("clave");
  const clave2    = $("clave2");
  const edadSel   = $("edad");
  const acepto    = $("acepto");
  const sexo      = formRegistro.querySelectorAll('input[name="sexo"]');
  const tipo      = formRegistro.querySelectorAll('input[name="tipo"]');

  const marcado = (grupo) => Array.from(grupo).some((r) => r.checked);

  const reglaClave2 = {
    campo: clave2,
    validar: () => {
      if (!clave2.value) return VACIO.clave2;
      if (clave.value !== clave2.value) return MENSAJES.claves[1];
      return null;
    },
  };

  const reglas = [
    { campo: correo, validar: () => {
        const v = correo.value.trim();
        if (!v) return VACIO.correo;
        if (!RE_CORREO.test(v) || v.length > 150) return MENSAJES.correo[1];
        return null;
    }},
    { campo: nombre, validar: () => {
        const v = nombre.value.trim();
        if (!v) return VACIO.nombre;
        if (!RE_NOMBRE.test(v)) return MENSAJES.nombre[1];
        return null;
    }},
    { campo: apellidos, validar: () => {
        const v = apellidos.value.trim();
        if (!v) return VACIO.apellidos;
        if (!RE_NOMBRE.test(v)) return MENSAJES.apellidos[1];
        return null;
    }},
    { campo: usuario, validar: () => {
        const v = usuario.value.trim();
        if (!v) return VACIO.usuario;
        if (!RE_USUARIO.test(v)) return MENSAJES.usuario[1];
        return null;
    }},
    { campo: clave, validar: () => {
        if (!clave.value) return VACIO.clave;
        if (!RE_CLAVE.test(clave.value)) return MENSAJES.clave[1];
        return null;
    }},
    reglaClave2,
    { campo: sexo[0], escucha: Array.from(sexo),
      validar: () => marcado(sexo) ? null : MENSAJES.sexo[1] },
    { campo: tipo[0], escucha: Array.from(tipo),
      validar: () => marcado(tipo) ? null : MENSAJES.tipo[1] },
    { campo: edadSel, validar: () => {
        const n = parseInt(edadSel.value, 10);
        return (isNaN(n) || n < 18 || n > 67) ? MENSAJES.edad[1] : null;
    }},
    { campo: acepto, validar: () => acepto.checked ? null : MENSAJES.terminos[1] },
  ];

  configurarValidacion(formRegistro, reglas);

  clave.addEventListener("input", () => { if (clave2.value) evaluar(reglaClave2); });
}

(function mostrarMensajeDelServidor() {
  const params = new URLSearchParams(window.location.search);
  const codigo = params.get("error") || params.get("ok");
  if (!codigo || !MENSAJES[codigo]) return;

  const [tipo, texto] = MENSAJES[codigo];
  const id = CAMPO_DE_CODIGO[codigo];
  const campo = id && (document.getElementById(id) || document.querySelector('input[name="' + id + '"]'));

  if (tipo === "error" && campo) {
    mostrarError(campo, texto);
    campo.focus();
  } else {
    mostrarMensaje(tipo, texto);
  }
  window.history.replaceState(null, "", window.location.pathname);
})();
