-- Lieux déjà recherchés. Évite de redemander à Photon ce qu'un autre utilisateur vient de chercher

CREATE TABLE geocode_cache (
  -- Texte recherché, en minuscules et sans espaces en trop. Rien n'indique qui l'a cherché
  query text PRIMARY KEY CHECK (length(query) BETWEEN 1 AND 100),
  places jsonb NOT NULL CHECK (jsonb_typeof(places) = 'array'),
  fetched_at timestamptz NOT NULL DEFAULT now()
);

-- Sert à effacer les recherches trop anciennes
CREATE INDEX geocode_cache_fetched_at ON geocode_cache (fetched_at);
