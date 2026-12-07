<?php
require __DIR__ . '/conexion.php';

const PAGINA = 'registro.html';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirigir(PAGINA);
}

$correo    = strtolower(trim($_POST['correo'] ?? ''));
$nombre    = trim($_POST['nombre'] ?? '');
$apellidos = trim($_POST['apellidos'] ?? '');
$usuario   = trim($_POST['usuario'] ?? '');
$clave     = $_POST['clave'] ?? '';
$clave2    = $_POST['clave2'] ?? '';
$sexo      = $_POST['sexo'] ?? '';
$tipo      = $_POST['tipo'] ?? '';
$estado    = $_POST['estado'] ?? '';
$edad      = filter_var($_POST['edad'] ?? '', FILTER_VALIDATE_INT);
$acepto    = isset($_POST['acepto']);

$estadosValidos = ['Tlaxcala', 'Puebla', 'Hidalgo', 'México', 'Veracruz'];

if ($correo === '' || $nombre === '' || $apellidos === '' || $usuario === '' || $clave === '') {
    redirigir(PAGINA, 'campos');
}
if (strlen($correo) > 150 || !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    redirigir(PAGINA, 'correo');
}
if (!preg_match("/^[\p{L}\s'.-]{2,80}$/u", $nombre)) {
    redirigir(PAGINA, 'nombre');
}
if (!preg_match("/^[\p{L}\s'.-]{2,80}$/u", $apellidos)) {
    redirigir(PAGINA, 'apellidos');
}
if (!preg_match('/^[A-Za-z0-9_]{3,20}$/', $usuario)) {
    redirigir(PAGINA, 'usuario');
}
if (!preg_match('/^(?=.*[A-Za-z])(?=.*\d).{8,72}$/', $clave)) {
    redirigir(PAGINA, 'clave');
}
if ($clave !== $clave2) {
    redirigir(PAGINA, 'claves');
}
if (!in_array($sexo, ['femenino', 'masculino'], true)) {
    redirigir(PAGINA, 'sexo');
}
if (!in_array($tipo, ['administrador', 'general'], true)) {
    redirigir(PAGINA, 'tipo');
}
if (!in_array($estado, $estadosValidos, true)) {
    redirigir(PAGINA, 'estado');
}
if ($edad === false || $edad < 18 || $edad > 67) {
    redirigir(PAGINA, 'edad');
}
if (!$acepto) {
    redirigir(PAGINA, 'terminos');
}

$pdo = obtenerConexion(PAGINA);

try {
    $q = $pdo->prepare('SELECT 1 FROM usuarios WHERE correo = ? LIMIT 1');
    $q->execute([$correo]);
    if ($q->fetch()) {
        redirigir(PAGINA, 'existe_correo');
    }

    $q = $pdo->prepare('SELECT 1 FROM usuarios WHERE usuario = ? LIMIT 1');
    $q->execute([$usuario]);
    if ($q->fetch()) {
        redirigir(PAGINA, 'existe_usuario');
    }

    $insertar = $pdo->prepare(
        'INSERT INTO usuarios (correo, nombre, apellidos, usuario, clave, sexo, tipo, estado, edad)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $insertar->execute([
        $correo,
        $nombre,
        $apellidos,
        $usuario,
        $clave,
        $sexo,
        $tipo,
        $estado,
        $edad,
    ]);
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {
        redirigir(PAGINA, str_contains($e->getMessage(), 'usuario') ? 'existe_usuario' : 'existe_correo');
    }
    error_log('Error al registrar usuario: ' . $e->getMessage());
    redirigir(PAGINA, 'bd');
}

redirigir('login.html', 'registrado', 'ok');