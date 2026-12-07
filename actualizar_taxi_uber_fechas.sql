-- MovilMatch: Uber y nuevas rutas de taxi + historial de fecha y hora de cada ruta elegida.
-- Ejecutar UNA vez en la base movilmatch (phpMyAdmin > SQL, o mysql < actualizar_taxi_uber_fechas.sql).
-- Es seguro repetirlo. Antes debe existir el tipo 'caminando' (agregar_rutas_caminando.sql).

USE movilmatch;

ALTER TABLE rutas
  MODIFY tipo ENUM('taxi','uber','compartido','publico','combi','autobus','caminando') NOT NULL;

CREATE TABLE IF NOT EXISTS selecciones_ruta (
  seleccion_id  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id    INT UNSIGNED NOT NULL,
  ruta_id       INT UNSIGNED NOT NULL,
  fecha_hora    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,   -- cuándo eligió la ruta
  CONSTRAINT fk_sel_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE,
  CONSTRAINT fk_sel_ruta    FOREIGN KEY (ruta_id)    REFERENCES rutas(ruta_id) ON DELETE CASCADE,
  INDEX idx_sel_fecha (fecha_hora),
  INDEX idx_sel_ruta (ruta_id)
) ENGINE=InnoDB;

-- Taxis y Uber (precios estimados; se pueden editar desde el CRUD)
INSERT INTO rutas
  (ruta_id, nombre, tipo, precio, precio_desde, acepta_efectivo, acepta_tarjeta, destino_nombre,
   pts_tiempo, pts_salud, pts_seguridad, pts_comodidad)
VALUES
  (17, 'Taxi Tlaxcala – Santa Ana', 'taxi', 80, FALSE, TRUE, FALSE, 'Santa Ana (Mercado)', 3, 2, 2, 3),
  (18, 'Taxi Tlaxcala – Apizaco', 'taxi', 350, FALSE, TRUE, FALSE, 'Apizaco', 3, 2, 2, 3),
  (19, 'Taxi Tlaxcala – Huamantla', 'taxi', 450, FALSE, TRUE, FALSE, 'Huamantla', 3, 2, 2, 3),
  (20, 'Taxi Tlaxcala – Panotla', 'taxi', 70, FALSE, TRUE, FALSE, 'Panotla', 3, 2, 2, 3),
  (21, 'Uber Tlaxcala – Santa Ana', 'uber', 70, TRUE, TRUE, TRUE, 'Santa Ana (Mercado)', 3, 2, 3, 3),
  (22, 'Uber Tlaxcala – Apizaco', 'uber', 320, TRUE, TRUE, TRUE, 'Apizaco', 3, 2, 3, 3),
  (23, 'Uber Tlaxcala – Huamantla', 'uber', 420, TRUE, TRUE, TRUE, 'Huamantla', 3, 2, 3, 3),
  (24, 'Uber Tlaxcala – Puebla Centro', 'uber', 520, TRUE, TRUE, TRUE, 'Puebla Centro', 3, 2, 3, 3)
ON DUPLICATE KEY UPDATE
  nombre = VALUES(nombre), tipo = VALUES(tipo), precio = VALUES(precio),
  precio_desde = VALUES(precio_desde), acepta_efectivo = VALUES(acepta_efectivo),
  acepta_tarjeta = VALUES(acepta_tarjeta), destino_nombre = VALUES(destino_nombre);
