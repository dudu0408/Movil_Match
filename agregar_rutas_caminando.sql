-- MovilMatch: agrega las rutas caminando (una por cada ruta existente).
-- Ejecutar UNA vez en la base movilmatch (phpMyAdmin > SQL, o mysql < agregar_rutas_caminando.sql).
-- Es seguro repetirlo: si ya existen, solo se actualizan.
-- Si tu tabla rutas todavía tiene la columna `id` (en vez de `ruta_id`), corre antes actualizar_ids.sql.

USE movilmatch;

ALTER TABLE rutas
  MODIFY tipo ENUM('taxi','compartido','publico','combi','autobus','caminando') NOT NULL;

INSERT INTO rutas
  (ruta_id, nombre, tipo, precio, precio_desde, acepta_efectivo, acepta_tarjeta, destino_nombre,
   pts_tiempo, pts_salud, pts_seguridad, pts_comodidad)
VALUES
  (101, 'Caminando · Santa Ana Mercado', 'caminando', 0, FALSE, TRUE, TRUE, 'Santa Ana (Mercado)', 1, 3, 2, 1),
  (102, 'Caminando · Santa Ana Elite', 'caminando', 0, FALSE, TRUE, TRUE, 'Santa Ana (Mercado)', 1, 3, 2, 1),
  (103, 'Caminando · San Martín Pista Ixtacuixtla', 'caminando', 0, FALSE, TRUE, TRUE, 'San Martín Texmelucan', 1, 3, 2, 1),
  (104, 'Caminando · Tlaxcala – Apizaco Express', 'caminando', 0, FALSE, TRUE, TRUE, 'Apizaco', 1, 3, 2, 1),
  (105, 'Caminando · Tlaxcala – Puebla CAPU', 'caminando', 0, FALSE, TRUE, TRUE, 'Puebla (CAPU)', 1, 3, 2, 1),
  (106, 'Caminando · Tlaxcala – Huamantla', 'caminando', 0, FALSE, TRUE, TRUE, 'Huamantla', 1, 3, 2, 1),
  (107, 'Caminando · Tlaxcala – Calpulalpan', 'caminando', 0, FALSE, TRUE, TRUE, 'Calpulalpan', 1, 3, 2, 1),
  (108, 'Caminando · Tlaxcala – Tlaxco', 'caminando', 0, FALSE, TRUE, TRUE, 'Tlaxco', 1, 3, 2, 1),
  (109, 'Caminando · Tlaxcala – Zacatelco Combi', 'caminando', 0, FALSE, TRUE, TRUE, 'Zacatelco', 1, 3, 2, 1),
  (110, 'Caminando · Chiautempan – Contla', 'caminando', 0, FALSE, TRUE, TRUE, 'Contla de Juan Cuamatzi', 1, 3, 2, 1),
  (111, 'Caminando · Tlaxcala – San Pablo del Monte', 'caminando', 0, FALSE, TRUE, TRUE, 'San Pablo del Monte', 1, 3, 2, 1),
  (112, 'Caminando · Tlaxcala – Cholula', 'caminando', 0, FALSE, TRUE, TRUE, 'Cholula', 1, 3, 2, 1),
  (113, 'Caminando · Tlaxcala – CDMX (TAPO)', 'caminando', 0, FALSE, TRUE, TRUE, 'Ciudad de México (TAPO)', 1, 3, 2, 1),
  (114, 'Caminando · Tlaxcala – Panotla', 'caminando', 0, FALSE, TRUE, TRUE, 'Panotla', 1, 3, 2, 1),
  (115, 'Caminando · Taxi Tlaxcala – Puebla Centro', 'caminando', 0, FALSE, TRUE, TRUE, 'Puebla Centro', 1, 3, 2, 1),
  (116, 'Caminando · Autobús Tlaxcala – Apizaco', 'caminando', 0, FALSE, TRUE, TRUE, 'Apizaco', 1, 3, 2, 1)
ON DUPLICATE KEY UPDATE
  nombre = VALUES(nombre), tipo = VALUES(tipo), precio = VALUES(precio),
  destino_nombre = VALUES(destino_nombre), pts_tiempo = VALUES(pts_tiempo),
  pts_salud = VALUES(pts_salud), pts_seguridad = VALUES(pts_seguridad),
  pts_comodidad = VALUES(pts_comodidad);
