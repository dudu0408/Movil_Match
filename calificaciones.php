<?php

session_start();
require __DIR__ . '/conexion.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function responder(array $datos, int $codigo = 200): void
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) {
    responder(['error' => 'sin_sesion'], 401);
}
$usuarioId = (int) $_SESSION['usuario_id'];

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

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $rutaId       = filter_var($_POST['ruta_id'] ?? '', FILTER_VALIDATE_INT);
        $calificacion = filter_var($_POST['calificacion'] ?? '', FILTER_VALIDATE_INT);
        $comentario   = trim($_POST['comentario'] ?? '');

        if ($rutaId === false || $calificacion === false || $calificacion < 1 || $calificacion > 5) {
            responder(['error' => 'datos'], 400);
        }
        if (mb_strlen($comentario) > 500) {
            $comentario = mb_substr($comentario, 0, 500);
        }

        $q = $pdo->prepare('SELECT 1 FROM rutas WHERE ruta_id = ?');
        $q->execute([$rutaId]);
        if (!$q->fetch()) {
            responder(['error' => 'ruta'], 404);
        }

        $q = $pdo->prepare(
            'INSERT INTO servicio_satisfaccion (usuario_id, ruta_id, calificacion, comentario)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE calificacion = VALUES(calificacion), comentario = VALUES(comentario)'
        );
        $q->execute([$usuarioId, $rutaId, $calificacion, $comentario === '' ? null : $comentario]);
    }

    $general = [];
    $q = $pdo->query(
        'SELECT ruta_id, ROUND(AVG(calificacion), 1) AS promedio, COUNT(*) AS total
         FROM servicio_satisfaccion GROUP BY ruta_id'
    );
    foreach ($q as $f) {
        $general[(int) $f['ruta_id']] = ['promedio' => (float) $f['promedio'], 'total' => (int) $f['total']];
    }

    $mias = [];
    $q = $pdo->prepare('SELECT ruta_id, calificacion, comentario FROM servicio_satisfaccion WHERE usuario_id = ?');
    $q->execute([$usuarioId]);
    foreach ($q as $f) {
        $mias[(int) $f['ruta_id']] = ['calificacion' => (int) $f['calificacion'], 'comentario' => (string) $f['comentario']];
    }

    $busquedas = [];
    foreach ($pdo->query('SELECT ruta_id, veces_buscada FROM rutas') as $f) {
        $busquedas[(int) $f['ruta_id']] = (int) $f['veces_buscada'];
    }

    responder(['general' => (object) $general, 'mias' => (object) $mias, 'busquedas' => (object) $busquedas]);
} catch (PDOException $e) {
    error_log('Error en calificaciones: ' . $e->getMessage());
    responder(['error' => 'bd'], 500);
}
