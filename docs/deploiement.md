# Déploiement

Adresse : `https://planandtrip.nicolas-thai.fr`. Node, systemd, Nginx et PostgreSQL. HTTPS est obligatoire pour la géolocalisation et les WebSockets.

VPS Ubuntu 24.04, à côté d'autres sites : ne jamais toucher à leur configuration. Les fichiers du serveur **ne sont pas dans le dépôt** : la référence est sur le VPS (`/usr/local/bin/planandtrip-deploy` et `planandtrip-backup`, `/etc/systemd/system/planandtrip*`, `/etc/nginx/sites-available/planandtrip`, `/etc/sudoers.d/planandtrip-deploy`). Une copie de travail peut exister en local dans `deploy/`, exclue par `.git/info/exclude` : ne jamais la commiter.

- **À chaque push sur `main`** : `.github/workflows/deploy.yml` lance `lint` et `typecheck`, puis se connecte en `deploy`, dont la clé ne peut lancer que `planandtrip-deploy`.
- **Déploiement** : nouveau dossier dans `/var/www/planandtrip/releases/`, `npm ci`, build, `db:migrate`, bascule du lien `current`, redémarrage, contrôle de `/connexion`. En cas d'échec, l'ancienne version reste ou revient. Une migration doit donc rester compatible avec la version précédente.
- **Serveur** : service `planandtrip` (utilisateur `planandtrip`, `127.0.0.1:4326`), secrets dans `/etc/planandtrip/planandtrip.env`, avatars dans `/var/lib/planandtrip/uploads`, sauvegarde chaque nuit dans `/var/backups/planandtrip` (14 jours).
- **Journaux** : `journalctl -u planandtrip`.
