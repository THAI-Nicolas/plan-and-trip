-- Couleur de chaque compte, affichée autour de sa photo ou derrière son initiale

-- Valeur par défaut : la version précédente crée encore des comptes sans couleur pendant la mise en ligne
ALTER TABLE users
  ADD COLUMN color text NOT NULL DEFAULT 'blue' CHECK (color IN ('blue', 'yellow', 'green', 'pink'));

-- Comptes existants : une couleur différente à tour de rôle, du plus ancien au plus récent
UPDATE users
SET color = (ARRAY['blue', 'yellow', 'green', 'pink'])[(ranked.position - 1) % 4 + 1]
FROM (
  SELECT id, row_number() OVER (ORDER BY created_at, id) AS position
  FROM users
) AS ranked
WHERE users.id = ranked.id;
