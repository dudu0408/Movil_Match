<?php
session_start();
require __DIR__ . '/conexion.php';

const PAGINA = 'login.html';
const DESTINO = 'app.html'; 
const DESTINO_ADMIN = 'admin.php'; 

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirigir(PAGINA);
}

$usuario = trim($_POST['usuario'] ?? '');
$clave   = $_POST['clave'] ?? '';

if ($usuario === '' || $clave === '') {
    redirigir(PAGINA, 'campos');
}
if (strlen($usuario) > 20) {
    redirigir(PAGINA, 'credenciales');
}

$pdo = obtenerConexion(PAGINA);

try {
    $q = $pdo->prepare('SELECT usuario_id, nombre, usuario, clave, tipo FROM usuarios WHERE usuario = ? LIMIT 1');
    $q->execute([$usuario]);
    $u = $q->fetch();
} catch (PDOException $e) {
    error_log('Error en login: ' . $e->getMessage());
    redirigir(PAGINA, 'bd');
}

if (!$u || !hash_equals((string) $u['clave'], $clave)) {
    redirigir(PAGINA, 'credenciales');
}

session_regenerate_id(true);
$_SESSION['usuario_id'] = (int) $u['usuario_id'];
$_SESSION['nombre']     = $u['nombre'];
$_SESSION['usuario']    = $u['usuario'];
$_SESSION['tipo']       = $u['tipo'];

redirigir($u['tipo'] === 'administrador' ? DESTINO_ADMIN : DESTINO);