CREATE DATABASE IF NOT EXISTS movilmatch
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE movilmatch;

CREATE TABLE IF NOT EXISTS usuarios (
  usuario_id  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  correo      VARCHAR(150) NOT NULL,
  nombre      VARCHAR(80)  NOT NULL,
  apellidos   VARCHAR(80)  NOT NULL,
  usuario     VARCHAR(20)  NOT NULL,
  clave       VARCHAR(72)  NOT NULL,          
  sexo        ENUM('femenino','masculino') NOT NULL,
  tipo        ENUM('administrador','general') NOT NULL DEFAULT 'general',
  estado      VARCHAR(30)  NOT NULL,
  edad        TINYINT UNSIGNED NOT NULL,
  creado_en   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY correo (correo),
  UNIQUE KEY usuario (usuario)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS rutas (
  ruta_id         INT UNSIGNED PRIMARY KEY,
  nombre          VARCHAR(80)  NOT NULL,
  tipo            ENUM('taxi','uber','compartido','publico','combi','autobus','caminando') NOT NULL,
  precio          DECIMAL(7,2) NOT NULL,
  precio_desde    BOOLEAN      NOT NULL DEFAULT FALSE,  
  acepta_efectivo BOOLEAN      NOT NULL DEFAULT TRUE,
  acepta_tarjeta  BOOLEAN      NOT NULL DEFAULT FALSE,
  destino_nombre  VARCHAR(80)  NOT NULL,
  veces_buscada   INT UNSIGNED NOT NULL DEFAULT 0,     
  pts_tiempo      TINYINT UNSIGNED NOT NULL,            
  pts_salud       TINYINT UNSIGNED NOT NULL,
  pts_seguridad   TINYINT UNSIGNED NOT NULL,
  pts_comodidad   TINYINT UNSIGNED NOT NULL,
  CONSTRAINT chk_rutas_puntos CHECK (
    pts_tiempo     BETWEEN 1 AND 3 AND pts_salud     BETWEEN 1 AND 3 AND
    pts_seguridad  BETWEEN 1 AND 3 AND pts_comodidad BETWEEN 1 AND 3)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS preferencias (
  preferencia_id  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT UNSIGNED NOT NULL,
  ruta_id         INT UNSIGNED NULL,                    
  destino         VARCHAR(150) NOT NULL,
  tiempo          BOOLEAN NOT NULL DEFAULT FALSE,
  salud           BOOLEAN NOT NULL DEFAULT FALSE,
  seguridad       BOOLEAN NOT NULL DEFAULT FALSE,
  comodidad       BOOLEAN NOT NULL DEFAULT FALSE,
  presupuesto_min DECIMAL(7,2) NOT NULL DEFAULT 0,
  presupuesto_max DECIMAL(7,2) NOT NULL,
  metodo_pago     ENUM('efectivo','tarjeta') NOT NULL DEFAULT 'efectivo',
  creado_en       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pref_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE,
  CONSTRAINT fk_pref_ruta    FOREIGN KEY (ruta_id)    REFERENCES rutas(ruta_id) ON DELETE SET NULL,
  CONSTRAINT chk_pref_alguna CHECK (tiempo OR salud OR seguridad OR comodidad),
  CONSTRAINT chk_pref_pres   CHECK (presupuesto_min <= presupuesto_max),
  INDEX idx_pref_usuario (usuario_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS servicio_satisfaccion (
  satisfaccion_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id    INT UNSIGNED NOT NULL,
  ruta_id       INT UNSIGNED NOT NULL,
  calificacion  TINYINT UNSIGNED NOT NULL,              
  comentario    VARCHAR(500) NULL,
  creado_en     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_sat_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE,
  CONSTRAINT fk_sat_ruta    FOREIGN KEY (ruta_id)    REFERENCES rutas(ruta_id) ON DELETE CASCADE,
  CONSTRAINT chk_sat_calif  CHECK (calificacion BETWEEN 1 AND 5),
  UNIQUE KEY uq_usuario_ruta (usuario_id, ruta_id),
  INDEX idx_sat_ruta (ruta_id)
) ENGINE=InnoDB;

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

INSERT INTO rutas
  (ruta_id, nombre, tipo, precio, precio_desde, acepta_efectivo, acepta_tarjeta, destino_nombre,
   pts_tiempo, pts_salud, pts_seguridad, pts_comodidad)
VALUES
  (1,  'Santa Ana Mercado',               'combi',      8,   TRUE,  TRUE, FALSE, 'Santa Ana (Mercado)',      2, 2, 3, 3),
  (2,  'Santa Ana Elite',                 'combi',      9,   TRUE,  TRUE, FALSE, 'Santa Ana (Mercado)',      2, 2, 3, 3),
  (3,  'San Martín Pista Ixtacuixtla',    'combi',      8,   TRUE,  TRUE, FALSE, 'San Martín Texmelucan',    2, 2, 3, 3),
  (4,  'Tlaxcala – Apizaco Express',      'compartido', 25,  TRUE,  TRUE, FALSE, 'Apizaco',                  3, 2, 2, 2),
  (5,  'Tlaxcala – Puebla CAPU',          'autobus',    55,  FALSE, TRUE, TRUE,  'Puebla (CAPU)',            3, 2, 3, 3),
  (6,  'Tlaxcala – Huamantla',            'autobus',    35,  FALSE, TRUE, TRUE,  'Huamantla',                2, 2, 3, 3),
  (7,  'Tlaxcala – Calpulalpan',          'autobus',    45,  FALSE, TRUE, TRUE,  'Calpulalpan',              2, 2, 3, 3),
  (8,  'Tlaxcala – Tlaxco',               'autobus',    50,  FALSE, TRUE, FALSE, 'Tlaxco',                   2, 2, 3, 3),
  (9,  'Tlaxcala – Zacatelco Combi',      'combi',      15,  TRUE,  TRUE, FALSE, 'Zacatelco',                2, 2, 2, 2),
  (10, 'Chiautempan – Contla',            'combi',      12,  TRUE,  TRUE, FALSE, 'Contla de Juan Cuamatzi',  2, 2, 2, 2),
  (11, 'Tlaxcala – San Pablo del Monte',  'combi',      18,  TRUE,  TRUE, FALSE, 'San Pablo del Monte',      2, 2, 2, 2),
  (12, 'Tlaxcala – Cholula',              'autobus',    60,  FALSE, TRUE, TRUE,  'Cholula',                  2, 3, 3, 3),
  (13, 'Tlaxcala – CDMX (TAPO)',          'autobus',    190, FALSE, TRUE, TRUE,  'Ciudad de México (TAPO)',  1, 2, 3, 3),
  (14, 'Tlaxcala – Panotla',              'combi',      10,  TRUE,  TRUE, FALSE, 'Panotla',                  2, 2, 2, 2),
  (15, 'Taxi Tlaxcala – Puebla Centro',   'taxi',       380, FALSE, TRUE, TRUE,  'Puebla Centro',            3, 3, 3, 3),
  (16, 'Autobús Tlaxcala – Apizaco',      'autobus',    30,  FALSE, TRUE, TRUE,  'Apizaco',                  2, 2, 3, 3),
  -- Rutas caminando: una por cada ruta anterior (id + 100), gratis, mismas coordenadas en script.js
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
  (116, 'Caminando · Autobús Tlaxcala – Apizaco', 'caminando', 0, FALSE, TRUE, TRUE, 'Apizaco', 1, 3, 2, 1),
  -- Taxis y Uber (precios estimados; se pueden editar desde el CRUD)
  (17, 'Taxi Tlaxcala – Santa Ana', 'taxi', 80, FALSE, TRUE, FALSE, 'Santa Ana (Mercado)', 3, 2, 2, 3),
  (18, 'Taxi Tlaxcala – Apizaco', 'taxi', 350, FALSE, TRUE, FALSE, 'Apizaco', 3, 2, 2, 3),
  (19, 'Taxi Tlaxcala – Huamantla', 'taxi', 450, FALSE, TRUE, FALSE, 'Huamantla', 3, 2, 2, 3),
  (20, 'Taxi Tlaxcala – Panotla', 'taxi', 70, FALSE, TRUE, FALSE, 'Panotla', 3, 2, 2, 3),
  (21, 'Uber Tlaxcala – Santa Ana', 'uber', 70, TRUE, TRUE, TRUE, 'Santa Ana (Mercado)', 3, 2, 3, 3),
  (22, 'Uber Tlaxcala – Apizaco', 'uber', 320, TRUE, TRUE, TRUE, 'Apizaco', 3, 2, 3, 3),
  (23, 'Uber Tlaxcala – Huamantla', 'uber', 420, TRUE, TRUE, TRUE, 'Huamantla', 3, 2, 3, 3),
  (24, 'Uber Tlaxcala – Puebla Centro', 'uber', 520, TRUE, TRUE, TRUE, 'Puebla Centro', 3, 2, 3, 3)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);