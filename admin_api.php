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

if (($_SESSION['tipo'] ?? '') !== 'administrador') {
    responder(['error' => 'sin_permiso'], 403);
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
} catch (PDOException $e) {
    error_log('Error de conexión admin: ' . $e->getMessage());
    responder(['error' => 'bd'], 500);
}


$pk = 'ruta_id';
$pkTexto = false;
try {
    foreach ($pdo->query('SHOW COLUMNS FROM rutas')->fetchAll() as $col) {
        if ($col['Key'] === 'PRI') {
            $pk = $col['Field'] === 'id' ? 'id' : 'ruta_id';
            $pkTexto = (bool) preg_match('/char|text/i', $col['Type']);
        }
    }
} catch (PDOException $e) {
    error_log('Error leyendo columnas de rutas: ' . $e->getMessage());
    responder(['error' => 'bd'], 500);
}

const TIPOS = ['taxi', 'uber', 'compartido', 'publico', 'combi', 'autobus', 'caminando'];
const COLUMNAS = 'nombre, tipo, precio, precio_desde, acepta_efectivo, acepta_tarjeta, '
               . 'destino_nombre, veces_buscada, pts_tiempo, pts_salud, pts_seguridad, pts_comodidad';


function numeroDeId($v)
{
    $v = preg_replace('/^\s*[Rr]/', '', trim((string) $v));
    return preg_match('/^\d{1,9}$/', $v) ? (string) (int) $v : false;
}


function leerCampos(array $d): array
{
    $nombre  = trim((string) ($d['nombre'] ?? ''));
    $destino = trim((string) ($d['destino_nombre'] ?? ''));
    $tipo    = (string) ($d['tipo'] ?? '');
    $precio  = filter_var($d['precio'] ?? '', FILTER_VALIDATE_FLOAT);

    if ($nombre === '' || mb_strlen($nombre) > 80 || $destino === '' || mb_strlen($destino) > 80) {
        responder(['error' => 'datos', 'campo' => 'nombre'], 400);
    }
    if (!in_array($tipo, TIPOS, true)) {
        responder(['error' => 'datos', 'campo' => 'tipo'], 400);
    }
    if ($precio === false || $precio < 0 || $precio > 99999) {
        responder(['error' => 'datos', 'campo' => 'precio'], 400);
    }

    $campos = [
        'nombre' => $nombre, 'tipo' => $tipo, 'precio' => round($precio, 2),
        'precio_desde'    => empty($d['precio_desde']) ? 0 : 1,
        'acepta_efectivo' => empty($d['acepta_efectivo']) ? 0 : 1,
        'acepta_tarjeta'  => empty($d['acepta_tarjeta']) ? 0 : 1,
        'destino_nombre'  => $destino,
    ];
    foreach (['pts_tiempo', 'pts_salud', 'pts_seguridad', 'pts_comodidad'] as $p) {
        $v = filter_var($d[$p] ?? 2, FILTER_VALIDATE_INT);   
        if ($v === false || $v < 1 || $v > 3) {
            responder(['error' => 'datos', 'campo' => $p], 400);
        }
        $campos[$p] = $v;
    }
    return $campos;
}

$metodo = $_SERVER['REQUEST_METHOD'];

try {

    // Historial de selecciones: ruta elegida + datos del cliente que la eligió (filtrable por fecha).
    if ($metodo === 'GET' && ($_GET['recurso'] ?? '') === 'selecciones') {
        $fecha = trim((string) ($_GET['fecha'] ?? ''));
        if ($fecha !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $fecha)) {
            responder(['error' => 'datos', 'campo' => 'fecha'], 400);
        }
        $sql = "SELECT s.seleccion_id, s.fecha_hora,
                       r.$pk AS ruta_id, r.nombre AS ruta_nombre, r.tipo, r.precio, r.destino_nombre,
                       u.usuario_id, u.nombre AS cliente_nombre, u.apellidos AS cliente_apellidos,
                       u.usuario, u.correo, u.estado, u.edad, u.sexo
                FROM selecciones_ruta s
                JOIN rutas r    ON r.$pk = s.ruta_id
                JOIN usuarios u ON u.usuario_id = s.usuario_id";
        $params = [];
        if ($fecha !== '') {
            $sql .= ' WHERE s.fecha_hora >= ? AND s.fecha_hora < DATE_ADD(?, INTERVAL 1 DAY)';
            $params = [$fecha . ' 00:00:00', $fecha . ' 00:00:00'];
        }
        $sql .= ' ORDER BY s.fecha_hora DESC, s.seleccion_id DESC LIMIT 1000';
        try {
            $q = $pdo->prepare($sql);
            $q->execute($params);
        } catch (PDOException $e) {
            if ($e->getCode() === '42S02') {   // la tabla selecciones_ruta aún no existe
                responder(['error' => 'sin_tabla'], 500);
            }
            throw $e;
        }
        responder(['selecciones' => $q->fetchAll()]);
    }

    // Usuarios que eligieron las rutas indicadas (por ID) y cuántas veces lo hizo cada uno.
    if ($metodo === 'GET' && ($_GET['recurso'] ?? '') === 'por_ruta') {
        $ids = [];
        foreach (explode(',', (string) ($_GET['ids'] ?? '')) as $id) {
            $id = trim($id);
            if (preg_match($pkTexto ? '/^[A-Za-z0-9_\-]{1,20}$/' : '/^\d{1,9}$/', $id)) {
                $ids[$id] = $id;
            }
        }
        if (!$ids || count($ids) > 300) {
            responder(['error' => 'datos', 'campo' => 'ids'], 400);
        }
        $marcas = implode(',', array_fill(0, count($ids), '?'));
        $sql = "SELECT r.$pk AS ruta_id, r.nombre AS ruta_nombre,
                       u.usuario_id, u.nombre AS cliente_nombre, u.apellidos AS cliente_apellidos,
                       u.usuario, u.correo, u.estado, u.edad, u.sexo,
                       COUNT(*) AS veces, MAX(s.fecha_hora) AS ultima
                FROM selecciones_ruta s
                JOIN rutas r    ON r.$pk = s.ruta_id
                JOIN usuarios u ON u.usuario_id = s.usuario_id
                WHERE r.$pk IN ($marcas)
                GROUP BY r.$pk, r.nombre, u.usuario_id, u.nombre, u.apellidos, u.usuario, u.correo, u.estado, u.edad, u.sexo
                ORDER BY r.nombre, veces DESC, ultima DESC
                LIMIT 2000";
        try {
            $q = $pdo->prepare($sql);
            $q->execute(array_values($ids));
        } catch (PDOException $e) {
            if ($e->getCode() === '42S02') {   // la tabla selecciones_ruta aún no existe
                responder(['error' => 'sin_tabla'], 500);
            }
            throw $e;
        }
        responder(['usuarios_ruta' => $q->fetchAll()]);
    }

    // Búsqueda de usuarios por nombre (o usuario) con las rutas que ha elegido cada uno y cuántas veces.
    if ($metodo === 'GET' && ($_GET['recurso'] ?? '') === 'por_usuario') {
        $texto = trim((string) ($_GET['nombre'] ?? ''));
        if (mb_strlen($texto) > 80) {
            responder(['error' => 'datos', 'campo' => 'nombre'], 400);
        }
        $like = '%' . addcslashes($texto, '%_\\') . '%';
        $q = $pdo->prepare("SELECT usuario_id, nombre, apellidos, usuario, correo, estado, edad, sexo
                            FROM usuarios
                            WHERE CONCAT_WS(' ', nombre, apellidos) LIKE ? OR usuario LIKE ?
                            ORDER BY nombre, apellidos LIMIT 100");
        $q->execute([$like, $like]);
        $usuarios = $q->fetchAll();
        foreach ($usuarios as $i => $u) {
            $usuarios[$i]['rutas'] = [];
        }
        if ($usuarios) {
            $ids = array_column($usuarios, 'usuario_id');
            $marcas = implode(',', array_fill(0, count($ids), '?'));
            try {
                $q = $pdo->prepare("SELECT s.usuario_id, r.$pk AS ruta_id, r.nombre AS ruta_nombre, r.tipo, r.destino_nombre,
                                           COUNT(*) AS veces, MAX(s.fecha_hora) AS ultima
                                    FROM selecciones_ruta s
                                    JOIN rutas r ON r.$pk = s.ruta_id
                                    WHERE s.usuario_id IN ($marcas)
                                    GROUP BY s.usuario_id, r.$pk, r.nombre, r.tipo, r.destino_nombre
                                    ORDER BY ultima DESC");
                $q->execute($ids);
            } catch (PDOException $e) {
                if ($e->getCode() === '42S02') {   // la tabla selecciones_ruta aún no existe
                    responder(['error' => 'sin_tabla'], 500);
                }
                throw $e;
            }
            $porUsuario = [];
            foreach ($q->fetchAll() as $fila) {
                $porUsuario[$fila['usuario_id']][] = $fila;
            }
            foreach ($usuarios as $i => $u) {
                $usuarios[$i]['rutas'] = $porUsuario[$u['usuario_id']] ?? [];
            }
        }
        responder(['usuarios' => $usuarios]);
    }

    if ($metodo === 'GET') {
        $filas = $pdo->query("SELECT $pk AS id, " . COLUMNAS . " FROM rutas ORDER BY $pk")->fetchAll();
        responder(['rutas' => $filas]);
    }

    if ($metodo !== 'POST') {
        responder(['error' => 'metodo'], 405);
    }

    $d = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($d)) {
        responder(['error' => 'datos'], 400);
    }
    $accion = (string) ($d['accion'] ?? '');

  
    if ($accion === 'insertar') {
        $c  = leerCampos($d);
        $crudo = trim((string) ($d['id'] ?? ''));
        if ($crudo !== '') {
            $n = numeroDeId($crudo);
            if ($n === false) {
                responder(['error' => 'datos', 'campo' => 'id'], 400);
            }
        } elseif ($pkTexto) {
            $n = (string) $pdo->query("SELECT COALESCE(MAX(CAST(SUBSTRING($pk, 2) AS UNSIGNED)) + 1, 0) FROM rutas")->fetchColumn();
        } else {
            $n = (string) $pdo->query("SELECT COALESCE(MAX($pk) + 1, 0) FROM rutas")->fetchColumn();
        }
        $id = $pkTexto ? 'R' . $n : (int) $n;
        $c[$pk] = $id;
        $cols = implode(', ', array_keys($c));
        $marc = implode(', ', array_fill(0, count($c), '?'));
        try {
            $pdo->prepare("INSERT INTO rutas ($cols) VALUES ($marc)")->execute(array_values($c));
        } catch (PDOException $e) {
            if ($e->getCode() === '23000') {
                responder(['error' => 'id_repetido'], 409);
            }
            throw $e;
        }
        responder(['ok' => true, 'id' => $id], 201);
    }

    if ($accion === 'actualizar') {
        $n = numeroDeId($d['id'] ?? '');
        if ($n === false) {
            responder(['error' => 'datos', 'campo' => 'id'], 400);
        }
        $id = $pkTexto ? 'R' . $n : (int) $n;

        $existe = $pdo->prepare("SELECT 1 FROM rutas WHERE $pk = ?");
        $existe->execute([$id]);
        if (!$existe->fetchColumn()) {
            responder(['error' => 'no_existe'], 404);
        }

        $c = leerCampos($d);
        // Si no se mandan, se conservan los valores actuales (no se pisan con valores por defecto).
        foreach (['precio_desde', 'pts_tiempo', 'pts_salud', 'pts_seguridad', 'pts_comodidad'] as $opcional) {
            if (!array_key_exists($opcional, $d)) {
                unset($c[$opcional]);
            }
        }
        $sets = implode(', ', array_map(fn($k) => "$k = ?", array_keys($c)));
        $valores = array_values($c);
        $valores[] = $id;
        $pdo->prepare("UPDATE rutas SET $sets WHERE $pk = ?")->execute($valores);
        responder(['ok' => true, 'id' => $id]);
    }

    if ($accion === 'eliminar') {
        $n = numeroDeId($d['id'] ?? '');
        if ($n === false) {
            responder(['error' => 'datos', 'campo' => 'id'], 400);
        }
        $id = $pkTexto ? 'R' . $n : (int) $n;
        $del = $pdo->prepare("DELETE FROM rutas WHERE $pk = ?");
        $del->execute([$id]);
        if ($del->rowCount() === 0) {
            responder(['error' => 'no_existe'], 404);
        }
        responder(['ok' => true]);
    }

    responder(['error' => 'accion'], 400);
} catch (PDOException $e) {
    error_log('Error admin_api: ' . $e->getMessage());
    responder(['error' => 'bd'], 500);
}
