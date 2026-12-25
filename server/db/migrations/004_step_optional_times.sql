-- Heure facultative : une étape peut n'avoir qu'un jour d'arrivée ou de départ

-- Sans heure, arrival_at vaut le début du jour et departure_at sa fin, à l'heure du lieu.
-- Vrai par défaut : toutes les dates enregistrées jusqu'ici ont une heure, comme celles de la version encore en ligne.
ALTER TABLE steps
  ADD COLUMN has_arrival_time boolean NOT NULL DEFAULT true,
  ADD COLUMN has_departure_time boolean NOT NULL DEFAULT true;
