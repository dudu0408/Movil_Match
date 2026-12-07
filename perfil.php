<?php
session_start();
require __DIR__ . '/conexion.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'sin_sesion']);
    exit;
}

try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
    $q = $pdo->prepare(
        'SELECT usuario_id, nombre, apellidos, correo, usuario, sexo, tipo, estado, edad
         FROM usuarios WHERE usuario_id = ? LIMIT 1'
    );
    $q->execute([(int) $_SESSION['usuario_id']]);
    $u = $q->fetch();
} catch (PDOException $e) {
    error_log('Error en perfil: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'bd']);
    exit;
}

if (!$u) {
    http_response_code(401);
    echo json_encode(['error' => 'sin_sesion']);
    exit;
}

$u['usuario_id'] = (int) $u['usuario_id'];
$u['edad'] = (int) $u['edad'];
echo json_encode($u, JSON_UNESCAPED_UNICODE);