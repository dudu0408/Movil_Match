USE movilmatch;

ALTER TABLE rutas
  ADD COLUMN IF NOT EXISTS veces_buscada INT UNSIGNED NOT NULL DEFAULT 0 AFTER destino_nombre;
