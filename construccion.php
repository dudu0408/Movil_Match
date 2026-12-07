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
    <title>En construcción · MovilMatch</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; }
        body {
            display: grid;
            place-items: center;
            background: #ffffff;
            color: #000000;
            font-family: "Inter", "Segoe UI", Roboto, Arial, sans-serif;
            font-size: 28px;
            font-weight: 500;
        }
    </style>
</head>
<body>
    <p>En construcción</p>
</body>
</html>
