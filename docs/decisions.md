# Décisions

> Choix faits, avec leur raison. Une ligne par décision, la plus récente en bas.
> Quand une décision en remplace une autre, déplacer l'ancienne dans « Remplacées ».

| Date | Décision | Raison |
|---|---|---|
| 2026-12-14 | Nuxt 4 (4.6.x), Nuxt UI (inclut Tailwind), PostgreSQL, Leaflet | Choix initial de la stack |
| 2026-12-14 | Pas d'ORM : pilote `postgres` + migrations SQL maison | Montrer la maîtrise du SQL, rester léger |
| 2026-12-14 | Zod partagé front/back ; pas de Pinia (composables + `useState`) | Une seule validation ; état surtout serveur |
| 2026-12-14 | Pas de Docker, npm. Pas de tests automatisés sur GitHub, des tests en local depuis le 2026-12-15 | Non attendus, outils non maîtrisés |
| 2026-12-14 | Backend = routes Nitro dans le même projet | Suffisant pour l'évaluation backend |
| 2026-12-14 | OnePage dans le même repo Nuxt. Réalisée tôt, voir le 2026-12-22 | Un seul build, pas de CORS ni de cookies inter-domaines |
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
| 2026-12-14 | MCD Merise validé (`docs/mcd.md`) : propriétaire = rôle de membre, identifiants `uuid`, valeurs fermées en `text` + CHECK, colonne `currency` dès la V1 | Évolutions futures sans modifier de colonne existante |
| 2026-12-14 | PostgreSQL 15 minimum ; `session_version` pour invalider les sessions | Clé étrangère composite partielle ; déconnexion après suppression ou changement de mot de passe |
| 2026-12-14 | Liens d'un membre révoqués quand il part, est exclu ou rétrogradé ; suppression d'étape en cascade sur transports et activités ; dates d'étape facultatives | Cas limites relevés par le MCD |
| 2026-12-15 | Image de couverture d'un voyage choisie dans une galerie fournie avec l'app | Cartes illustrées sans gérer d'upload supplémentaire |
| 2026-12-15 | Pas de préfixe `/app` : `/voyages`, `/profil`, `/premium`. Pages protégées par défaut, liste des pages publiques | URL plus claires ; une page oubliée reste protégée |
| 2026-12-15 | Phase 0 en deux branches : `feat/init` (configuration et interface), puis `feat/database` (schéma, seed, README) | PR ciblées, plus faciles à relire |
| 2026-12-15 | Mot de passe : 12 caractères minimum, sans caractère imposé ni champ de confirmation ; tentatives de connexion limitées | La longueur protège mieux que la complexité, formulaire plus court |
| 2026-12-15 | Limite de tentatives sur la connexion **et** l'inscription | Protéger les mots de passe, éviter les créations de comptes en masse |
| 2026-12-15 | Tests de régression en local dans `tests/`, ignorés par Git, avec l'outil intégré à Node | Éviter les régressions sans ajouter de dépendance ni alourdir le repo |
| 2026-12-16 | Interface réduite d'un bloc sur les petits écrans d'ordinateur (16 px à 14 px) | Rendu net à 125 % et sur laptop. Contrepartie : les zooms de 110 à 175 % agrandissent moins, 200 % reste efficace |
| 2026-12-16 | Écrans tactiles : 44 px de haut minimum pour les boutons et les champs, réglé dans le thème | Facile à toucher sur tous les écrans, sans réglage par page |
| 2026-12-16 | `xl:`, `2xl:`, tailles en pixels et `innerWidth` interdits par ESLint | Garder le responsive correct sur les prochains écrans |
| 2026-12-16 | `/profil` : formulaires dans la page, sans panneau latéral | Toute la page sert à modifier ses informations |
| 2026-12-16 | Changer de mot de passe garde la session de l'appareil utilisé | L'utilisateur vient de prouver son identité sur cet appareil |
| 2026-12-16 | Avatar recadré et réduit à 512 px dans le navigateur | Image légère, position GPS retirée, sans dépendance côté serveur |
| 2026-12-16 | Photos de la OnePage en AVIF et WebP, de 800 à 2560 px, créées hors du repo | Chaque écran charge une image à sa taille, sans dépendance de plus |
| 2026-12-16 | GSAP et Lenis ajoutés, chargés à la demande par `useGsap` et `useSmoothScroll`, sans plugin global | L'application ne les télécharge pas. Page fixe si les animations sont réduites, défilement naturel sur écran tactile |
| 2026-12-16 | Photos remplacées par des originaux de 4800 px ou plus, en licence libre, sur la OnePage, la connexion et les couvertures. Zermatt remplace Lauterbrunnen, l'identifiant `lauterbrunnen` reste en base | Les anciennes photos manquaient de détail en grand écran. Pas de migration pour un simple nom |
| 2026-12-16 | Pages légales : mentions, confidentialité, conditions. Ni bandeau de cookies ni conditions de vente | Le seul cookie est indispensable, et le paiement est simulé |
| 2026-12-17 | Pages en `noindex` par défaut, les pages publiques s'ouvrent aux moteurs avec `usePublicSeo` | Une page oubliée reste hors des moteurs de recherche, comme elle reste protégée |
| 2026-12-17 | Accueil et pages légales créés au build, fichiers compressés en gzip et brotli | En 4G lente, l'accueil s'affiche en 1,5 s au lieu de 4,5 s |
| 2026-12-17 | Page suivante chargée au survol du lien, et non dès qu'il est visible | 35 % de JavaScript en moins sur l'accueil, sans ralentir le passage d'une page à l'autre |
| 2026-12-22 | Déploiement avec systemd et non PM2, sur `planandtrip.nicolas-thai.fr`, mis en ligne à chaque push sur `main` (build sur le VPS, une version par dossier) | Les autres sites du VPS tournent déjà avec systemd. 7,6 Go de mémoire suffisent au build |
| 2026-12-22 | Polices : Funnel Display (titres et grands chiffres) et Funnel Sans (texte), à la place de Plus Jakarta Sans | Titres reconnaissables, petits textes plus faciles à lire, environ 35 Ko pour les deux |
| 2026-12-22 | Ordre : nouveau style de l'application, puis OnePage, puis la suite de l'application. Les écrans pas encore codés y sont remplacés par un aperçu simple | Avoir une OnePage finie tôt |
| 2026-12-22 | Couleurs : encre `#15181C` et une seule gamme de gris, à la place du bleu marine et du vert lagune. Boutons arrondis en entier. Logo et favicon d'une seule couleur | L'interface reste neutre, la couleur servira à reconnaître les personnes |
| 2026-12-22 | Chaque compte a une couleur parmi quatre (bleu, jaune, vert, rose). Si elle est déjà prise dans un voyage, l'application en donne une libre pour ce voyage | Reconnaître qui a payé ou écrit, même avec une photo de profil |
| 2026-12-22 | Suite de tests complète une fois par branche, contrôle rapide à chaque commit | Gagner du temps avant le rendu |
| 2026-12-23 | OnePage : en-tête blanc et toujours visible, avec « Itinéraire » et « Tarifs ». Pied de page sur une ligne, avec le logo et les pages légales. Sur mobile, « Se connecter » passe dans le premier écran | Laisser la couleur aux blocs de la page. L'en-tête mobile n'a la place que pour un bouton |
| 2026-12-23 | OnePage : premier écran en mosaïque, un bloc par membre du groupe | Montrer tout de suite l'idée « à chacun sa couleur ». Le premier écran n'attend plus de grande photo |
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
| 2026-12-24 | Un transport s'ajoute depuis son étape de départ et s'affiche sous elle. Il est signalé si ses deux étapes ne se suivent pas dans l'ordre du voyage | L'étape suivante est déjà choisie comme arrivée. L'avertissement couvre aussi un trajet dans le mauvais sens |
| 2026-12-24 | Activité : ajoutée depuis son étape, à l'heure du lieu, et déplaçable vers une autre étape. Les activités sont repliées sous l'étape, puis dépliées après un ajout | L'itinéraire reste court. Un ajout se voit tout de suite |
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
| 2026-12-24 | L'agent enchaîne les commits d'une liste validée, sans attendre entre deux. Relecture avant le push | Même relecture, moins d'attente avant le rendu |
| 2026-12-24 | Documentation répartie : `CLAUDE.md` court, règles par type de fichier dans `.claude/rules/`, décisions et déploiement à part. Un seul commit réservé à la documentation, par exception | `CLAUDE.md` est lu à chaque session : seul ce qui sert toujours y reste |
| 2026-12-24 | Dépense personnelle sans numéro de version : le dernier enregistrement l'emporte | Une seule personne y touche, pas de conflit entre membres |
| 2026-12-24 | Montants saisis en texte (« 49,90 » ou « 49.90 ») puis lus en centimes avec des entiers | Un champ numérique refuse la virgule ou le point selon le clavier, et un calcul à virgule arrondit mal |
| 2026-12-24 | Total du budget dans un bloc à la couleur de la personne connectée | C'est le chiffre à voir en premier, et la seule grande surface de couleur de l'écran |
| 2026-12-24 | Barre du plafond sous le bloc du total, sur fond blanc | Le rouge du dépassement ne se lit pas sur la couleur d'une personne |
| 2026-12-24 | Étape : l'heure d'arrivée et de départ est facultative. Deux colonnes disent si elle est connue. Sans heure, l'arrivée est enregistrée au début du jour et le départ à sa fin | On connaît souvent le jour avant l'heure. Une heure inventée déclencherait de faux avertissements |
| 2026-12-24 | Créer un voyage : une page au lieu d'un panneau, avec le voyage et ses étapes enregistrés en une fois. On commence par les lieux, le nom est proposé, et on donne des nuits plutôt que des dates | Le voyage créé n'est plus vide. Une seule date suffit pour tout le voyage. C'est ce que font Wanderlog et Stippl |
| 2026-12-25 | Image de couverture affichée dans l'en-tête du voyage, sur tous les onglets | Choisie à la création, elle disparaissait une fois le voyage ouvert. Chaque voyage garde son ambiance |
| 2026-12-25 | Activité et transport vers l'étape suivante : boutons visibles sous chaque étape. Le menu « … » garde l'ajout d'un transport, pour un trajet sur place ou vers une autre étape | Cachés dans le menu, ces ajouts ne se trouvaient pas |
| 2026-12-25 | Nouvelle étape : le jour d'arrivée proposé est le jour de départ de la dernière étape, sans heure | Le cas le plus courant, sans ressaisie. Une heure reprise serait fausse, le trajet prend du temps |

## Remplacées

Gardées pour mémoire. Ne plus les appliquer.

| Date | Ancienne décision | Remplacée par |
|---|---|---|
| 2026-12-14 | Charte : fond `#FFFFFF`, principale `#16324F`, accent `#176E70`, police Plus Jakarta Sans | Couleurs et polices du 2026-12-22 |
| 2026-12-14 | Logo provisoire : wordmark Plus Jakarta Sans Bold, esperluette en accent ; symbole en recherche | Logo d'une seule couleur, 2026-12-22 |
| 2026-12-14 | Accent sur fond foncé : `#34AFB2` (même teinte que `#176E70`, plus claire) | Plus de couleur d'accent depuis le 2026-12-22 |
| 2026-12-15 | Photo de connexion et d'inscription : plusieurs lieux qui défilent, avec pause possible | Aperçu du compte et blocs du groupe, 2026-12-23 |
| 2026-12-16 | OnePage commencée avant la phase 7. Page classique avec de grandes photos, sans aperçu de l'application | Mosaïque et aperçus de l'application, 2026-12-23 |
| 2026-12-16 | OnePage : titres plus grands que dans l'application, boutons de l'en-tête visibles seulement après le premier écran | Les titres restent plus grands. En-tête toujours visible, 2026-12-23 |
| 2026-12-16 | OnePage : écran de chargement une fois par visite, de 1 à 2 secondes | Nouvel écran de chargement, 2026-12-23 |
| 2026-12-17 | OnePage : premier écran avec la photo du lac Moraine, le texte au centre et un aperçu provisoire de l'application. « Se connecter » toujours visible dans l'en-tête | Mosaïque, 2026-12-23 |
| 2026-12-17 | Pied de page : deux colonnes, « Le site » et « Informations », avec la phrase « Ton voyage, étape par étape. » | Pied de page sur une ligne, 2026-12-23 |
| 2026-12-16 | L'agent commite sur les branches `feat/…`, un commit à la fois, relu avant le suivant. Push, PR et fusion restent au développeur | Commits enchaînés une fois la liste validée, 2026-12-24 |
