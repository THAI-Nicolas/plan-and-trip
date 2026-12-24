# Roadmap

> Rendu : **7 janvier 2027**. Chaque phase doit laisser l'app utilisable avant de passer à la suivante.
> Les bonus (phase 6) et le OnePage (phase 7) passent en dernier.
> Cocher les cases au fil de l'eau. Une branche + PR par phase (ou par gros module).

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
- [x] Layouts `default` et `public`, thème Nuxt UI aux couleurs de la charte (`#16324F`, `#176E70`), Plus Jakarta Sans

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

- [ ] `shared/utils/permissions.ts` + `server/utils/access.ts` (matrice des rôles)
- [x] Liens d'invitation : création, expiration, révocation, page `/invitation/[code]`, saisie du code
- [x] Gestion des membres : promotion, rétrogradation, exclusion
- [x] Quitter le voyage, transfert de propriété manuel et automatique (afficher alors ⚙️ aux lecteurs, masqué tant qu'ils n'ont rien à y faire)
- [x] Messages (fil, suppression, rafraîchissement 30 s)
- [x] Todos partagés (visibilité private/shared)
- [ ] Verrouillage optimiste (`version`) + toast de conflit

## Phase 3 — Budget

- [ ] Dépenses personnelles (les citer aussi dans les messages « Quitter le voyage » et « Exclure du voyage ») : CRUD, catégories et sous-catégories, montants en centimes
- [ ] Équipement : dépenses à cocher, filtres
- [ ] Plafond et barre de progression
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
- [ ] `shared/utils/plans.ts` + `server/utils/entitlements.ts` : limites voyages et membres
- [ ] Messages et bandeaux « limite atteinte », compteurs
- [ ] Écran `/premium` + tunnel de paiement simulé + retour en Gratuit
- [ ] Export JSON des données
- [ ] `/confidentialite` et `/conditions` : remplacer la demande par e-mail par les boutons d'export et de suppression
- [ ] Suppression de compte (transferts, suppression des données privées, anonymisation)

## Phase 6 — Temps réel (bonus, Pro)

- [ ] WebSocket Nitro + configuration Nginx (upgrade)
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

---

## Décisions

| Date | Décision | Raison |
|---|---|---|
| 2026-12-14 | Nuxt 4 (4.6.x), Nuxt UI (inclut Tailwind), PostgreSQL, Leaflet | Choix initial de la stack |
| 2026-12-14 | Pas d'ORM : pilote `postgres` + migrations SQL maison | Montrer la maîtrise du SQL, rester léger |
| 2026-12-14 | Zod partagé front/back ; pas de Pinia (composables + `useState`) | Une seule validation ; état surtout serveur |
| 2026-12-14 | Pas de Docker, npm, pas de tests automatisés | Non attendus, outils non maîtrisés |
| 2026-12-14 | Backend = routes Nitro dans le même projet | Suffisant pour l'évaluation backend |
| 2026-12-14 | OnePage dans le même repo Nuxt, réalisé en dernier | Un seul build, pas de CORS ni de cookies inter-domaines |
| 2026-12-14 | Géocodage Photon (OSM) via route serveur avec cache ; tuiles OSM | Gratuit, sans clé, adapté à l'autocomplétion |
| 2026-12-14 | Copie figée, sans aucune synchronisation, options à cocher | Simplicité, non demandé |
| 2026-12-14 | Euro uniquement ; montants en centimes | Éviter taux de change et erreurs d'arrondi |
| 2026-12-14 | Dépenses partagées : répartition égale, visibles par les concernés, pas de remboursement en V1 | Version minimale |
| 2026-12-14 | Une seule entité « dépense » (équipement = dépenses à cocher) | Moins de code, conforme au cahier des charges |
| 2026-12-14 | Rôles propriétaire / éditeur / lecteur ; matrice dans `specs.md` §3.1 | — |
| 2026-12-14 | Invitations par lien ou code, rôle porté par le lien, expiration 7 j, compte obligatoire | Pas d'envoi d'e-mail |
| 2026-12-14 | Transfert auto : plus ancien éditeur, sinon plus ancien lecteur, sinon suppression | Comportement type Discord |
| 2026-12-14 | Verrouillage optimiste (`version`) + toasts | Éditions concurrentes |
| 2026-12-14 | Freemium : Gratuit 3 voyages / 5 membres / pas de temps réel ; plan du propriétaire ; paiement simulé | Modèle économique demandé, aucun paiement réel |
| 2026-12-14 | Temps réel : position seulement app ouverte + statuts manuels | Le web ne suit pas en arrière-plan |
| 2026-12-14 | Mot de passe oublié affiché mais non fonctionnel ; export JSON + suppression de compte par anonymisation | RGPD sans service d'e-mail |
| 2026-12-14 | Mode sombre désactivé, pas d'i18n, messages sans WebSocket (rafraîchissement 30 s) | Hors priorités |
| 2026-12-14 | Branche + PR pour les grosses fonctionnalités, merge commit, Conventional Commits en français | Commits séparés évalués |
| 2026-12-14 | Upload d'avatar dès la V1, seul upload de l'app, stocké sur le VPS hors repo | Demandé dès le début |
| 2026-12-14 | Éditeurs : modifient tous les todos partagés, suppriment les messages des lecteurs | Précision de la matrice des rôles |
| 2026-12-14 | Prix fictifs : Pro 4,99 €/mois ou 49,90 €/an | Cohérence de l'écran Pro et de la landing |
| 2026-12-14 | Règles de rédaction anti « texte IA » + tutoiement (`specs.md`) | Textes courts et naturels |
| 2026-12-14 | Hébergement commun sur l'étape : hors V1 ; barre d'onglets en bas sur mobile | — |
| 2026-12-14 | Navigation en 3 niveaux, 4 onglets fixes par voyage (Groupe visible même en solo), paramètres derrière ⚙️ | Même structure ordinateur et mobile |
| 2026-12-14 | Nuxt UI au maximum ; tous les formulaires dans un `USlideover` | Cohérence, moins de composants maison |
| 2026-12-14 | Nom : **plan&trip** (minuscules) ; nom technique `planandtrip` | Potentiel graphique et motion de l'esperluette ; le `&` est interdit dans les domaines et noms de fichiers |
| 2026-12-14 | Charte : fond `#FFFFFF`, principale `#16324F`, accent `#176E70`, police Plus Jakarta Sans | Validée sur les maquettes de connexion et d'inscription |
| 2026-12-14 | Logo provisoire : wordmark Plus Jakarta Sans Bold, esperluette en accent ; symbole en recherche | Le logo final pourra s'ajouter sans changer la charte |
| 2026-12-14 | Accent sur fond foncé : `#34AFB2` (même teinte que `#176E70`, plus claire) | `#176E70` sur bleu marine n'atteint que 2,2:1 de contraste |
| 2026-12-14 | MCD Merise validé (`docs/mcd.md`) : propriétaire = rôle de membre, identifiants `uuid`, valeurs fermées en `text` + CHECK, colonne `currency` dès la V1 | Évolutions futures sans modifier de colonne existante |
| 2026-12-14 | PostgreSQL 15 minimum ; `session_version` pour invalider les sessions | Clé étrangère composite partielle ; déconnexion après suppression ou changement de mot de passe |
| 2026-12-14 | Liens d'un membre révoqués quand il part, est exclu ou rétrogradé ; suppression d'étape en cascade sur transports et activités ; dates d'étape facultatives | Cas limites relevés par le MCD |
| 2026-12-15 | Image de couverture d'un voyage choisie dans une galerie fournie avec l'app | Cartes illustrées sans gérer d'upload supplémentaire |
| 2026-12-15 | Pas de préfixe `/app` : `/voyages`, `/profil`, `/premium`. Pages protégées par défaut, liste des pages publiques | URL plus claires ; une page oubliée reste protégée |
| 2026-12-15 | Phase 0 en deux branches : `feat/init` (configuration et interface), puis `feat/database` (schéma, seed, README) | PR ciblées, plus faciles à relire |
| 2026-12-15 | Mot de passe : 12 caractères minimum, sans caractère imposé ni champ de confirmation ; tentatives de connexion limitées | La longueur protège mieux que la complexité, formulaire plus court |
| 2026-12-15 | Limite de tentatives sur la connexion **et** l'inscription | Protéger les mots de passe, éviter les créations de comptes en masse |
| 2026-12-15 | Tests de régression en local dans `tests/`, ignorés par Git, avec l'outil intégré à Node | Éviter les régressions sans ajouter de dépendance ni alourdir le repo |
| 2026-12-15 | Photo de connexion et d'inscription : plusieurs lieux qui défilent, avec pause possible | Donner envie de voyager sans gêner la saisie ni l'accessibilité |
| 2026-12-16 | Interface réduite d'un bloc sur les petits écrans d'ordinateur (16 px à 14 px) | Rendu net à 125 % et sur laptop. Contrepartie : les zooms de 110 à 175 % agrandissent moins, 200 % reste efficace |
| 2026-12-16 | Écrans tactiles : 44 px de haut minimum pour les boutons et les champs, réglé dans le thème | Facile à toucher sur tous les écrans, sans réglage par page |
| 2026-12-16 | `xl:`, `2xl:`, tailles en pixels et `innerWidth` interdits par ESLint | Garder le responsive correct sur les prochains écrans |
| 2026-12-16 | `/profil` : formulaires dans la page, sans panneau latéral | Toute la page sert à modifier ses informations |
| 2026-12-16 | Changer de mot de passe garde la session de l'appareil utilisé | L'utilisateur vient de prouver son identité sur cet appareil |
| 2026-12-16 | Avatar recadré et réduit à 512 px dans le navigateur | Image légère, position GPS retirée, sans dépendance côté serveur |
| 2026-12-16 | OnePage commencée avant la phase 7. Page classique avec de grandes photos, sans aperçu de l'application | La démonstration au fil de la page était trop compliquée, et les écrans finaux n'existent pas encore |
| 2026-12-16 | OnePage : titres plus grands que dans l'application, boutons de l'en-tête visibles seulement après le premier écran | Donner plus de présence à la page, ne pas répéter deux fois les mêmes boutons |
| 2026-12-16 | Photos de la OnePage en AVIF et WebP, de 800 à 2560 px, créées hors du repo | Chaque écran charge une image à sa taille, sans dépendance de plus |
| 2026-12-16 | GSAP et Lenis ajoutés, chargés à la demande par `useGsap` et `useSmoothScroll`, sans plugin global | L'application ne les télécharge pas. Page fixe si les animations sont réduites, défilement naturel sur écran tactile |
| 2026-12-16 | Photos remplacées par des originaux de 4800 px ou plus, en licence libre, sur la OnePage, la connexion et les couvertures. Zermatt remplace Lauterbrunnen, l'identifiant `lauterbrunnen` reste en base | Les anciennes photos manquaient de détail en grand écran. Pas de migration pour un simple nom |
| 2026-12-16 | Pages légales : mentions, confidentialité, conditions. Ni bandeau de cookies ni conditions de vente | Le seul cookie est indispensable, et le paiement est simulé |
| 2026-12-16 | OnePage : écran de chargement une fois par visite, de 1 à 2 secondes | Présenter la marque et masquer l'arrivée de la photo, sans ralentir les visites suivantes |
| 2026-12-17 | Pages en `noindex` par défaut, les pages publiques s'ouvrent aux moteurs avec `usePublicSeo` | Une page oubliée reste hors des moteurs de recherche, comme elle reste protégée |
| 2026-12-17 | Accueil et pages légales créés au build, fichiers compressés en gzip et brotli | En 4G lente, l'accueil s'affiche en 1,5 s au lieu de 4,5 s |
| 2026-12-17 | Page suivante chargée au survol du lien, et non dès qu'il est visible | 35 % de JavaScript en moins sur l'accueil, sans ralentir le passage d'une page à l'autre |
| 2026-12-17 | OnePage : premier écran avec la photo du lac Moraine, le texte au centre et un aperçu provisoire de l'application. « Se connecter » toujours visible dans l'en-tête | Montrer tout de suite à quoi sert l'application. L'aperçu remplace la page sans aperçu décidée la veille |
| 2026-12-17 | Pied de page : deux colonnes, « Le site » et « Informations », avec la phrase « Ton voyage, étape par étape. » | Seule phrase d'accroche du site. Le projet étudiant reste cité dans les mentions légales |
| 2026-12-22 | Déploiement avec systemd et non PM2, sur `planandtrip.nicolas-thai.fr`, mis en ligne à chaque push sur `main` (build sur le VPS, une version par dossier) | Les autres sites du VPS tournent déjà avec systemd. 7,6 Go de mémoire suffisent au build |
| 2026-12-16 | L'agent commite sur les branches `feat/…`, un commit à la fois, relu avant le suivant. Push, PR et fusion restent au développeur | Gagner du temps sans perdre la relecture |
| 2026-12-22 | Polices : Funnel Display (titres et grands chiffres) et Funnel Sans (texte), à la place de Plus Jakarta Sans | Titres reconnaissables, petits textes plus faciles à lire, environ 35 Ko pour les deux |
| 2026-12-22 | Ordre : nouveau style de l'application, puis OnePage, puis la suite de l'application. Les écrans pas encore codés y sont remplacés par un aperçu simple | Avoir une OnePage finie tôt |
| 2026-12-22 | Couleurs : encre `#15181C` et une seule gamme de gris, à la place du bleu marine et du vert lagune. Boutons arrondis en entier. Logo et favicon d'une seule couleur | L'interface reste neutre, la couleur servira à reconnaître les personnes |
| 2026-12-22 | Chaque compte a une couleur parmi quatre (bleu, jaune, vert, rose). Si elle est déjà prise dans un voyage, l'application en donne une libre pour ce voyage | Reconnaître qui a payé ou écrit, même avec une photo de profil |
| 2026-12-22 | Suite de tests complète une fois par branche, contrôle rapide à chaque commit | Gagner du temps avant le rendu |
| 2026-12-23 | OnePage : en-tête blanc et toujours visible, avec « Itinéraire » et « Tarifs ». Pied de page sur une ligne, avec le logo et les pages légales. Sur mobile, « Se connecter » passe dans le premier écran | Laisser la couleur aux blocs de la page. L'en-tête mobile n'a la place que pour un bouton |
| 2026-12-23 | OnePage : premier écran en mosaïque, un bloc par membre du groupe. Écran de chargement retiré | Montrer tout de suite l'idée « à chacun sa couleur ». Le premier écran n'attend plus de grande photo |
| 2026-12-23 | OnePage : aperçu provisoire de l'itinéraire fait en composants (`LandingApp*.vue`), sur une carte dessinée. Fond à la couleur d'Inès, dont l'écran est montré | Les vrais composants prendront la place sans toucher à la section |
| 2026-12-23 | Répartition égale, soldes et dettes simplifiées dans `shared/utils/expenses.ts`, utilisés d'abord par la OnePage | L'exemple de l'accueil suit les mêmes règles que l'application |
| 2026-12-23 | OnePage : la photo de Manarola de l'appel final est remplacée par un bloc à la couleur de Léa, avec son écran « Mes voyages » | Finir sur l'application, avec la même règle de couleur que les autres blocs |
| 2026-12-23 | OnePage : la grande phrase, les fonctions en photos et la galerie « Quatre idées de voyage » sont retirées, avec leurs six photos. L'invitation par lien passe dans le bloc des messages | Les nouveaux blocs montrent déjà ces fonctions, dans l'application |
| 2026-12-23 | OnePage : un seul bouton « Créer un compte » dans le premier écran, celui de l'en-tête. L'écran de chargement revient, avec les quatre blocs qui se posent dans la mosaïque | Le bouton du milieu gênait la lecture. Le chargement présente l'idée « à chacun sa couleur » et devient le premier écran |
| 2026-12-23 | Inscription : la photo laisse la place à un aperçu du compte, avec le prénom en très grand et le choix de la couleur | Faire comprendre « à chacun sa couleur » dès la création du compte, sans allonger le formulaire |
| 2026-12-23 | Connexion : les photos de lieux qui défilent laissent la place aux blocs du groupe. Le bloc d'une personne et la photo passent dans `components/ui/` | Même identité que l'accueil, et plus rien ne bouge à côté du formulaire |
| 2026-12-24 | Éditeur du site : Nicolas Thai, entrepreneur individuel, nom commercial Studio PadTay. Le BUT MMI reste cité dans les mentions légales | plan&trip est un produit du studio, aussi présenté pour la SAE |
| 2026-12-24 | Recherche de lieux : villes, quartiers, régions, pays, îles et sites naturels, sans rue ni adresse. Résultats gardés 30 jours, 100 recherches par personne et par quart d'heure | Une étape est un lieu, pas une adresse. Le serveur public de Photon demande un usage raisonnable |
| 2026-12-24 | Étape : l'heure saisie est celle du lieu. Le navigateur l'envoie sans fuseau, le serveur trouve le fuseau et enregistre l'instant exact | 14 h à Tokyo reste 14 h, même saisi depuis Paris. Le serveur ne fait pas confiance à un fuseau envoyé |
| 2026-12-24 | Ordre des étapes : glisser-déposer par le numéro, ou « Monter » et « Descendre » dans le menu « … ». La page envoie aussi l'ordre qu'elle affichait, refusé s'il a changé entre-temps | Le menu suffit au clavier et sur mobile. L'ordre lu sert de version, sans colonne en plus |
| 2026-12-24 | Avertissement de dates : une étape est signalée si elle commence avant la fin de la dernière étape datée qui la précède. Tous les membres le voient | Couvre l'ordre inversé et les dates qui se chevauchent. Une étape sans date n'est jamais signalée |
| 2026-12-24 | Transport : l'heure de départ est celle du lieu de départ, l'heure d'arrivée celle du lieu d'arrivée. Si une étape change de lieu, l'heure sur place est gardée, sauf si l'arrivée passait avant le départ | Un billet indique toujours l'heure locale. La durée affichée tient compte du décalage |
| 2026-12-24 | Un transport s'ajoute depuis le menu « … » de son étape de départ et s'affiche sous elle. Il est signalé si ses deux étapes ne se suivent pas dans l'ordre du voyage | L'étape suivante est déjà choisie comme arrivée. L'avertissement couvre aussi un trajet dans le mauvais sens |
| 2026-12-24 | Activité : ajoutée depuis le menu « … » de son étape, à l'heure du lieu, et déplaçable vers une autre étape. Les activités sont repliées sous l'étape, puis dépliées après un ajout | L'itinéraire reste court. Un ajout se voit tout de suite |
| 2026-12-24 | Une activité est signalée si elle commence avant l'arrivée à l'étape ou finit après le départ, à l'heure près. Le bouton qui déplie la liste l'annonce aussi | Repliée, la liste cacherait l'avertissement |
| 2026-12-24 | À l'écran, un todo s'appelle une « tâche ». Cocher ne change pas son numéro de version | Interface en français uniquement. Cocher et modifier le texte ne se gênent pas |
| 2026-12-24 | Onglets du voyage : Itinéraire et Notes pour l'instant, Budget et Groupe s'ajouteront avec leur page. Barre du bas sous 640 px, masquée dans les paramètres | Pas d'onglet qui mène à une page vide |
| 2026-12-24 | Onglet Groupe ajouté avec les membres et les liens d'invitation. À l'écran, on « désactive » un lien au lieu de le « révoquer » | Mot plus simple. Seuls le propriétaire et les éditeurs voient les liens : un lecteur pourrait se donner plus de droits avec un lien d'éditeur |
| 2026-12-24 | Limite de membres vérifiée à la création du lien et à l'arrivée. Un code inconnu compte dans une limite de 20 essais par quart d'heure et par compte | Le groupe a pu se remplir entre les deux. Un code ne se devine pas |
| 2026-12-24 | Page d'invitation : nom du voyage, photo, nom de la personne qui invite, nombre de membres et droits accordés. Il faut être connecté | Assez pour décider, sans montrer l'itinéraire ni le nom des autres membres |
| 2026-12-24 | Changer un rôle, transférer et exclure se font dans le menu « … » de chaque membre, dans l'onglet Groupe. Quitter reste dans les paramètres, ouverts à tous les membres | On agit sur la personne qu'on voit. Seul dans un voyage, on le supprime au lieu de le quitter |
| 2026-12-24 | Rôles, exclusions, départs et arrivées d'un voyage passent un par un, avec un verrou sur le voyage | Deux actions en même temps ne laissent jamais zéro ou deux propriétaires |
| 2026-12-24 | Messages : liste faite en composants, sans les composants de discussion de Nuxt UI. Le fil entier est lu à chaque fois, sans pagination | Ceux de Nuxt UI sont conçus pour parler à une IA, avec deux rôles seulement. Un voyage a peu de messages |
| 2026-12-24 | L'actualisation relit les messages et les membres, toutes les 30 secondes et au retour sur l'onglet. Le reste du voyage n'est pas relu | Un nouveau venu garde son nom. Une modification en cours reste protégée par son numéro de version |
| 2026-12-24 | Le message d'un ancien membre n'est supprimable que par le propriétaire. Seul dans un voyage, le fil n'est pas affiché | Une personne partie n'a plus de rôle. Il n'y a plus personne à qui écrire |
| 2026-12-24 | Tâches : en groupe, les partagées et les privées sont dans deux listes, avec un filtre. Seule la personne qui a ajouté une tâche peut changer sa visibilité | On sait toujours qui voit quoi. Rendue privée par un autre, une tâche disparaîtrait pour lui et pour le groupe |
