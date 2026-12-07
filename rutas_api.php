<?php

session_start();
require __DIR__ . '/conexion.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

function responderCatalogo(array $datos, int $codigo = 200): void {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

if (empty($_SESSION['usuario_id'])) {
    responderCatalogo(['error' => 'sin_sesion'], 401);
}
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    responderCatalogo(['error' => 'metodo'], 405);
}

try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
    $consulta = $pdo->query(
        'SELECT ruta_id AS id, nombre, tipo, precio, precio_desde,
                acepta_efectivo, acepta_tarjeta, destino_nombre,
                pts_tiempo, pts_salud, pts_seguridad, pts_comodidad
         FROM rutas ORDER BY nombre ASC'
    );
    $rutas = $consulta->fetchAll();
    responderCatalogo(['rutas' => $rutas]);
} catch (Throwable $e) {
    error_log('Error leyendo catálogo público de rutas: ' . $e->getMessage());
    responderCatalogo(['error' => 'bd'], 500);
}