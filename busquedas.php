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
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'metodo']);
    exit;
}

$rutaId = filter_var($_POST['ruta_id'] ?? '', FILTER_VALIDATE_INT);
if ($rutaId === false) {
    http_response_code(400);
    echo json_encode(['error' => 'datos']);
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

    $q = $pdo->prepare('UPDATE rutas SET veces_buscada = veces_buscada + 1 WHERE ruta_id = ?');
    $q->execute([$rutaId]);
    $existe = $q->rowCount() > 0;

    // Se guarda quién eligió la ruta y cuándo (fecha y hora del servidor) para el historial del CRUD.
    if ($existe) {
        try {
            $pdo->prepare('INSERT INTO selecciones_ruta (usuario_id, ruta_id) VALUES (?, ?)')
                ->execute([(int) $_SESSION['usuario_id'], $rutaId]);
        } catch (PDOException $e) {
            error_log('No se pudo registrar la selección de ruta: ' . $e->getMessage());
        }
    }
    echo json_encode(['ok' => $existe]);
} catch (PDOException $e) {
    error_log('Error en busquedas: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'bd']);
}
