# Roadmap

> Rendu : **7 janvier 2027**. Chaque phase doit laisser l'app utilisable avant de passer à la suivante.
> Prochaine étape : **création d'un voyage revue** (branche `feat/trip-creation`), puis phase 3, dépenses partagées et Équilibre. Puis la carte, et la copie, le freemium et le compte. Le bonus (phase 6) passe en dernier.
> Cocher les cases au fil de l'eau. Une branche et une PR par phase ou par gros module.
> Les choix faits et leurs raisons sont dans `docs/decisions.md`.

## Phase 0 — Initialisation

- [x] Repo GitHub, `.gitignore`, `.env.example`
- [ ] README minimal
- [x] Projet Nuxt 4 + `@nuxt/ui` + `@nuxt/eslint` + TypeScript
- [x] `docs/` : `specs.md`, `roadmap.md`, `sae-501.pdf`, `CLAUDE.md` à la racine
- [x] **`docs/mcd.md`** (MCD) — à faire **avant** la première migration
- [x] Vérifier la version de PostgreSQL (15 minimum) en local : 18.7
- [x] Vérifier la version de PostgreSQL sur le VPS (18 de préférence) : 18 installée
- [x] Connexion PostgreSQL (`server/utils/db.ts`, pilote `postgres`)
- [x] `server/db/migrations/001_init.sql` (testé sur PostgreSQL 18)
- [x] Script de migration (`scripts/migrate.mjs`, table `schema_migrations`, chaque fichier dans une transaction)
- [x] Script de seed (`scripts/seed.mjs`) avec compte Gratuit et compte Pro de démo
- [x] Layouts `default` et `public`, thème Nuxt UI aux couleurs et aux polices de la charte

## Phase 1 — Socle

- [x] Inscription, connexion, déconnexion (`nuxt-auth-utils`), middleware `auth` (retour sur la page demandée après connexion, bouton « Mes voyages » sur l'accueil)
- [x] Limite de tentatives de connexion et d'inscription
- [x] Pages de connexion et d'inscription, avec changement automatique de la photo et du lieu
- [x] Page « Mot de passe oublié » (Bientôt disponible)
- [x] Responsive : échelle de l'interface, tailles mobiles, écrans tactiles, contrôle par ESLint
- [x] Profil : infos, biographie, préférences de voyage, changement de mot de passe
- [x] Upload d'avatar (vérification du type et de la taille, stockage hors repo, initiales par défaut)
- [x] Mes voyages : liste, création, modification, suppression
- [x] Galerie d'images de couverture des voyages (libres de droits, mêmes fichiers que la OnePage dans `app/assets/img/landing`, choix dans le formulaire)
- [x] Géocodage : `/api/geocode` (Photon + cache) + champ d'autocomplétion
- [x] Étapes : CRUD, fuseau horaire, réordonnancement (glisser-déposer, « Monter » et « Descendre »), avertissements de dates
- [x] Transports : CRUD, trajet / transport local, avertissement de cohérence
- [x] Activités : CRUD, catégories, avertissement de dates
- [x] Todos privés
- [x] **Premier déploiement sur le VPS** (Node + systemd + Nginx + HTTPS + PostgreSQL)
  - Limite de tentatives : Nginx doit envoyer `X-Real-IP $remote_addr`, Node n'écouter que sur `127.0.0.1`, et systemd lancer une seule instance
  - Photos de profil : `NUXT_UPLOAD_DIR` hors du dossier de l'application, `client_max_body_size 2m` dans Nginx (1 Mo par défaut)
  - Référencement : remplir `NUXT_PUBLIC_SITE_URL` **avant le build** (les pages publiques sont créées à ce moment)
  - [ ] Déclarer `/sitemap.xml` dans la Search Console
  - Vitesse : HTTP/2 et compression des réponses du serveur (`gzip_types`, dont JSON) dans Nginx. Les fichiers, eux, sont déjà compressés au build
  - Pages légales : remplir `NUXT_PUBLIC_CONTACT_EMAIL` avant le build (`contact@padtay.fr` pour l'instant)
  - [x] Pages légales : éditeur Studio PadTay et téléphone d'OVHcloud
  - [x] Pages légales : indiquer dans `/confidentialite` la durée des journaux Nginx (adresses IP) et des sauvegardes (14 jours)
  - [ ] Contrôle avec les skills `best-practices` (en-têtes, HTTPS) et `performance` (cache, images)

## Phase 2 — Collaboratif

- [x] `shared/utils/permissions.ts` + `server/utils/access.ts` (matrice des rôles)
- [x] Liens d'invitation : création, expiration, révocation, page `/invitation/[code]`, saisie du code
- [x] Gestion des membres : promotion, rétrogradation, exclusion
- [x] Quitter le voyage, transfert de propriété manuel et automatique (afficher alors ⚙️ aux lecteurs, masqué tant qu'ils n'ont rien à y faire)
- [x] Messages (fil, suppression, rafraîchissement 30 s)
- [x] Todos partagés (visibilité private/shared)
- [x] Verrouillage optimiste (`version`) + toast de conflit

## Phase 3 — Budget

- [x] Dépenses personnelles : CRUD, catégories et sous-catégories, montants en centimes
- [x] Équipement : dépenses à cocher, filtres
- [x] Plafond et barre de progression
- [ ] Dépenses partagées : création, répartition égale, visibilité payeur/participants
- [ ] Intégration de mes parts dans mon budget perso
- [ ] Vue Équilibre (soldes + dettes simplifiées)

## Phase 4 — Carte

- [ ] Carte Leaflet côté client, tuiles OSM, attribution
- [ ] `/confidentialite` : ajouter la carte OpenStreetMap (adresse IP envoyée), dès qu'elle est en ligne. Photon y est déjà
- [ ] Pins numérotés des étapes, lignes entre étapes consécutives
- [ ] Bascule Liste/Carte (mobile), côte à côte (ordinateur)

## Phase 5 — Copie, freemium et compte

- [ ] Copie figée avec options à cocher, `source_trip_id`
- [x] `shared/utils/plans.ts` + `server/utils/entitlements.ts` : limites voyages et membres
- [ ] Messages et bandeaux « limite atteinte », compteurs
- [ ] Écran `/premium` + tunnel de paiement simulé + retour en Gratuit
- [ ] Export JSON des données
- [ ] `/confidentialite` et `/conditions` : remplacer la demande par e-mail par les boutons d'export et de suppression
- [ ] Suppression de compte (transferts, suppression des données privées, anonymisation)

## Phase 6 — Temps réel (bonus, Pro)

- [ ] WebSocket Nitro (`defineWebSocketHandler`, option `nitro.experimental.websocket` à vérifier dans la version installée) + configuration Nginx (upgrade)
- [ ] Consentement de partage de position par voyage
- [ ] Envoi de la position quand l'app est ouverte, dernière position connue + « vu il y a… »
- [ ] Statuts manuels « je pars / je suis arrivé »
- [ ] Couleurs des pins selon les statuts
- [ ] Purge des positions en fin de voyage
- [ ] `/confidentialite` : ajouter la position (accord, durée, qui la voit)

## Phase 7 — OnePage

- [x] Landing `/` prérendue (layout `public`), animations GSAP (composable `useGsap`), défilement fluide Lenis
- [x] Section présentation, fonctionnalités, **tarifs** (Gratuit / Pro), appels à l'action
- [ ] Aperçus provisoires de l'application (`LandingApp*.vue`) remplacés par les vrais écrans
- [ ] Logo final (symbole + wordmark) et son animation appliqués
- [ ] Contrôle avec les skills `seo` et `core-web-vitals`

## Finalisation

- [ ] Relecture responsive de tous les écrans (mobile / tablette / ordinateur)
- [ ] Cohérence entre tous les écrans (skill `perfect-ux-ui`, audit complet)
- [ ] Bilan qualité (skill `web-quality-audit`) : accessibilité au clavier, performance, sécurité, référencement
- [ ] Vérification des contrôles d'accès (essayer d'accéder aux données d'un autre compte)
- [ ] `docs/mcd.md` à jour avec les migrations
- [ ] README : installation, variables d'environnement, identifiants de démo
- [ ] Déploiement final + identifiants du compte Pro transmis au professeur
