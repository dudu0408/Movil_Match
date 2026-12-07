<?php
session_start();

if (($_SESSION['tipo'] ?? '') !== 'administrador') {
    header('Location: login.html');
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Administrador · MovilMatch</title>
  <link rel="stylesheet" href="admin.css">
</head>
<body>
  <aside class="lateral">
    <h1 class="lateral-marca">MovilMatch</h1>
    <nav>
      <p class="grupo">Inventario</p>
      <button class="item activo" id="btn-rutas">Rutas</button>

      <p class="grupo">Menú</p>
      <button class="boton" data-accion="insertar">Insertar</button>
      <button class="boton" data-accion="mostrar">Mostrar</button>
      <button class="boton" data-accion="actualizar">Actualizar</button>
      <button class="boton" data-accion="eliminar">Eliminar</button>
    </nav>
  </aside>

  <main class="contenido">
    <header class="cabecera">
      <h2>Bienvenido Administrador</h2>
      <div class="usuario">
        <button class="avatar" id="btn-usuario" aria-label="Usuario">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><circle cx="12" cy="9.5" r="3.6" fill="#fff"/><path d="M4.8 19.2c1.4-3.2 4.2-4.8 7.2-4.8s5.8 1.6 7.2 4.8A10.9 10.9 0 0 1 12 23a10.9 10.9 0 0 1-7.2-3.8z" fill="#fff"/></svg>
        </button>
        <div class="menu-usuario oculto" id="menu-usuario">
          <a href="logout.php">Cerrar sesión</a>
        </div>
      </div>
    </header>

    <section id="panel" class="panel oculto"></section>
  </main>

  <dialog id="dlg-borrar">
    <h3>Eliminar ruta</h3>
    <p id="borrar-texto"></p>
    <div class="acciones">
      <button type="button" class="sec" id="borrar-cancelar">Cancelar</button>
      <button type="button" class="pri peligro" id="borrar-ok">Eliminar</button>
    </div>
  </dialog>

  <script src="admin.js"></script>
</body>
</html>
