# Spécifications fonctionnelles

> Source : cahier des charges SAE 501 (`docs/sae-501.pdf`) + décisions prises le 14/12/2026.
> Les deux parties sont validées. Le contenu d'un écran pas encore codé peut s'affiner au moment de le coder.

---

# Partie 1 — Règles métier

## 1. Comptes et profil

- Inscription obligatoire pour utiliser l'app (e-mail + mot de passe + nom affiché).
- **Règles de saisie** : nom affiché de 2 à 50 caractères. Mot de passe de 12 à 128 caractères, tous acceptés, aucun imposé. Un seul champ avec un bouton pour afficher la saisie, pas de confirmation. La règle de longueur est affichée avant la saisie.
- **Limite de tentatives** (par adresse IP) : 5 échecs de connexion en 15 min pour un même e-mail, 30 échecs en 15 min tous comptes confondus, 10 comptes créés par heure. Le message indique le temps d'attente.
- Connexion / déconnexion. Session par cookie (`nuxt-auth-utils`).
- **Mot de passe oublié** : lien visible, mène à une page « Bientôt disponible ». Aucun envoi d'e-mail en V1.
- **Profil** : nom affiché, e-mail, mot de passe (modification), biographie, **préférences de voyage** (destinations préférées, transport préféré, style de voyage). Les préférences sont **informatives** (affichées sur le profil), elles ne pilotent aucune logique.
  - Biographie : 500 caractères maximum. Destinations préférées : 200. Style de voyage : 100. Ces trois champs sont en texte libre et facultatifs. Transport préféré : une liste (mêmes valeurs que les types de transport).
  - Changer d'e-mail ou de mot de passe demande le mot de passe actuel. Après 5 échecs en 15 min sur un même compte, ces deux changements sont bloqués jusqu'à la fin de la période.
- **Avatar** : upload possible dès la V1 (seul fichier envoyé par les utilisateurs dans l'app).
  - Formats JPEG, PNG ou WebP, 2 Mo maximum. Le type est vérifié sur le contenu du fichier, pas sur l'extension.
  - La photo est recadrée en carré et réduite à 512 px dans le navigateur avant l'envoi. Les données cachées (position GPS) sont ainsi retirées.
  - Stocké sur le VPS dans un dossier hors du code (`NUXT_UPLOAD_DIR`, ignoré par Git), nom de fichier aléatoire.
  - Servi par une route serveur, à tout utilisateur connecté qui connaît le nom du fichier (les membres d'un voyage voient les photos des autres). Remplacer l'avatar supprime l'ancien fichier.
  - Sans avatar, on affiche l'initiale (`UiUserAvatar`).
- **Couleur** : chaque compte a une couleur parmi quatre (bleu, jaune, vert, rose), choisie à l'inscription (une couleur au hasard est déjà sélectionnée) et modifiable dans le profil. Elle entoure la photo, ou remplit la pastille quand il n'y a pas de photo. Elle ne remplace jamais le nom ou l'initiale, car elle peut se répéter dans un grand groupe.
  - Dans un voyage, à couleur égale, le membre le plus ancien garde la sienne. Les suivants reçoivent une couleur libre pour ce voyage (`assignTripColors`). Des couleurs se répètent à partir de cinq membres.
- **Export des données** : bouton qui télécharge un fichier JSON contenant toutes les données de l'utilisateur (profil, voyages dont il est membre, ses dépenses, ses todos, ses messages).
- **Suppression du compte** (avec confirmation) :
  1. Pour chaque voyage dont il est propriétaire : règle de transfert de propriété (§3.4).
  2. Suppression réelle : avatar, dépenses personnelles, todos privés, positions, liens d'invitation actifs, session.
  3. **Anonymisation** de la ligne utilisateur (nom « Utilisateur supprimé », e-mail, mot de passe, bio, préférences et avatar effacés, `deleted_at` renseigné). Ses dépenses partagées, ses messages et ses todos partagés restent, attribués à « Utilisateur supprimé », pour que les soldes des autres restent justes. L'e-mail redevient libre pour un nouveau compte.
- **Sessions** : changer de mot de passe déconnecte tous les autres appareils. Supprimer son compte les déconnecte tous.

## 2. Voyages

- Un voyage a : nom (2 à 80 caractères), description (facultative, 500 caractères maximum), image de couverture, propriétaire, membres, plan applicable (celui du propriétaire).
- **Image de couverture** : choisie dans une petite galerie d'images fournie avec l'app, avec une image par défaut. Aucun upload. Une copie garde la couverture d'origine. Modifiable par le propriétaire et les éditeurs, comme le nom.
- Un voyage est **solo** tant qu'il n'a qu'un membre ; il devient **de groupe** dès qu'un deuxième membre rejoint. Pas de distinction à la création.
- Les **dates du voyage** sont déduites des étapes (première arrivée → dernier départ), pas saisies à part.
- **Création** : le voyage est enregistré avec ses premières étapes, 30 au maximum, toutes facultatives. Avec une date de début, chaque étape a un nombre de nuits (0 à 90) et ses dates en sont déduites. Sans date de début, les étapes n'ont pas de dates. La description s'écrit ensuite, dans les paramètres.
- Seul le propriétaire peut **supprimer** le voyage (confirmation obligatoire). La suppression vaut pour tous les membres.

## 3. Membres, rôles et invitations

### 3.1 Rôles

Trois rôles : **propriétaire** (un seul par voyage), **éditeur**, **lecteur**.

| Action | Propriétaire | Éditeur | Lecteur |
|---|:-:|:-:|:-:|
| Voir le voyage (itinéraire, carte, membres, messages, todos partagés) | ✅ | ✅ | ✅ |
| Modifier le voyage (nom, description, couverture) | ✅ | ✅ | ❌ |
| Créer / modifier / supprimer / réordonner étapes, transports, activités | ✅ | ✅ | ❌ |
| Créer un lien d'invitation (rôle éditeur ou lecteur) | ✅ | ✅ | ❌ |
| Révoquer un lien d'invitation | ✅ (tous) | ✅ (les siens) | ❌ |
| Promouvoir un lecteur en éditeur | ✅ | ✅ | ❌ |
| Rétrograder un éditeur en lecteur | ✅ | ❌ | ❌ |
| Exclure un lecteur | ✅ | ✅ | ❌ |
| Exclure un éditeur | ✅ | ❌ | ❌ |
| Transférer la propriété (à n'importe quel membre) | ✅ | ❌ | ❌ |
| Poster un message | ✅ | ✅ | ✅ |
| Supprimer son propre message | ✅ | ✅ | ✅ |
| Supprimer le message d'un autre (modération) | ✅ (tous) | ✅ (lecteurs seulement) | ❌ |
| Créer / cocher un todo partagé | ✅ | ✅ | ✅ |
| Modifier / supprimer un todo partagé | ✅ (tous) | ✅ (tous) | les siens |
| Ajouter une dépense partagée | ✅ | ✅ | ✅ |
| Modifier / supprimer une dépense partagée | payeur seulement | payeur seulement | payeur seulement |
| Copier le voyage (copie figée) | ✅ | ✅ | ✅ |
| Quitter le voyage | ✅ (→ transfert §3.4) | ✅ | ✅ |
| Supprimer le voyage | ✅ | ❌ | ❌ |

Règle générale pour la gestion des membres et la modération des messages : un éditeur n'agit **jamais** sur un autre éditeur ni sur le propriétaire. Les todos partagés sont un contenu commun : propriétaire et éditeurs peuvent tous les modifier.
La matrice est codée une seule fois dans `shared/utils/permissions.ts` (utilisée par le front pour masquer les boutons, et par le serveur pour autoriser).

### 3.2 Invitations

- Un lien d'invitation = un **code court** (8 caractères) + l'URL `/invitation/<code>`.
- Il porte un **rôle** (éditeur ou lecteur), choisi par le créateur.
- Il **expire après 7 jours** par défaut, est **utilisable plusieurs fois** jusqu'à expiration, et **révocable**.
- Rejoindre exige un compte : un visiteur non connecté est envoyé vers inscription/connexion puis ramené au lien.
- Refus (avec message clair) si : lien expiré ou révoqué, déjà membre, **limite de membres du plan du propriétaire atteinte**.
- Un membre exclu peut revenir avec un nouveau lien.
- Quand le créateur d'un lien quitte le voyage, en est exclu ou est rétrogradé en lecteur, ses liens encore actifs sont **révoqués** automatiquement.
- On peut aussi saisir le code à la main depuis « Mes voyages » (« Rejoindre avec un code »).

### 3.3 Membres exclus ou partis

Ses données dans le voyage restent : messages, todos partagés, dépenses partagées (affichés « ancien membre »). Ses données privées liées au voyage (dépenses perso, todos privés) sont supprimées.

### 3.4 Transfert de propriété

- **Manuel** : le propriétaire choisit n'importe quel membre ; il devient éditeur.
- **Automatique** (le propriétaire quitte le voyage ou supprime son compte) : le **plus ancien éditeur** (selon la date d'arrivée dans le voyage) devient propriétaire ; à défaut le **plus ancien lecteur** ; à défaut (plus aucun membre) le voyage est **supprimé**.
- Si le nouveau propriétaire est en gratuit et que le voyage dépasse ses limites : voir §8.3.

## 4. Itinéraire

### 4.1 Étapes

- Une étape : lieu (libellé + latitude/longitude issus de Photon), date-heure d'arrivée, date-heure de départ, **fuseau horaire** (déduit des coordonnées côté serveur), notes.
- **Liste ordonnée** (colonne `position`), réordonnée par **glisser-déposer**, ou avec « Monter » et « Descendre » dans le menu « … » de l'étape.
- Un voyage peut n'avoir **qu'une seule étape**.
- Si l'ordre contredit les dates (étape placée avant une étape antérieure), on **affiche un avertissement**, on ne bloque pas.
- Les dates d'arrivée et de départ sont **facultatives** (on peut ajouter une étape avant de connaître ses dates). Si les deux sont renseignées, le départ est après l'arrivée. On peut donner un jour sans heure : les avertissements comparent alors les jours, pas les heures.
- **Supprimer une étape** supprime ses activités et les transports qui partent d'elle ou y arrivent. Avant de confirmer, l'interface liste ces éléments. Les dépenses liées à l'étape sont gardées, sans lien.
- Géocodage : champ avec autocomplétion → route serveur `/api/geocode` → Photon, avec cache en base. Le front n'appelle jamais Photon directement.

### 4.2 Transports

- Type : vol, train, bus, ferry, taxi, voiture (location ou personnelle), autre.
- `from_step` **obligatoire**, `to_step` **facultatif** :
  - les deux renseignés → trajet entre deux étapes (affiché entre elles dans la liste) ;
  - `to_step` vide → **transport local** à une étape (location de voiture, taxi sur place).
- Champs facultatifs : date-heure de départ et d'arrivée, référence (n° de vol, de réservation), notes.
- Si un réordonnancement fait qu'un trajet relie deux étapes non consécutives : **avertissement** sur le trajet, pas de suppression.
- Le **coût** d'un transport n'est **pas** sur le transport (le budget est personnel) : il se saisit dans le budget, avec un lien facultatif vers le transport.

### 4.3 Activités

- Rattachées à une étape. Nom, catégorie (**culture / aventure / détente**), date-heure de début et de fin **facultatives**, adresse facultative, notes.
- Si la date est renseignée et sort des dates de l'étape : avertissement.

## 5. Budget personnel

- Strictement **privé** : seul l'utilisateur voit son budget, dans chaque voyage (y compris solo).
- **Une seule entité « dépense »** : libellé, montant en centimes (0 autorisé), catégorie, sous-catégorie, case cochée (acheté / emporté), notes, référence de réservation et adresse facultatives, lien facultatif vers une étape, un transport ou une activité.
- Catégories (cahier des charges) :
  - **Transport** : avion, train, bus, ferry, taxi, voiture (location et carburant), autre (mêmes valeurs que les types de transport)
  - **Visa**
  - **Assurance voyage**
  - **Équipement** : achat avant voyage, affaires à emporter (souvent 0 €), location (skis…)
  - **Hébergement** (réservation, adresse, montant)
  - **Repas / restauration**
  - **Activité** : tournée, musée, attraction
- Les listes d'équipement sont des **dépenses à cocher**, filtrées par sous-catégorie, pas une entité séparée.
- **Plafond** facultatif par voyage et par utilisateur ; barre de progression, rouge au-delà.
- Total affiché = dépenses perso + **mes parts** des dépenses partagées (calculées, jamais recopiées), avec un libellé « partagé ».
- Un seul montant par dépense (pas de prévu/réel). Monnaie : euro uniquement.

## 6. Dépenses partagées (voyage de groupe)

- Une dépense partagée : libellé, montant, catégorie, date, **payeur** (celui qui la crée), **participants** choisis parmi les membres (le payeur peut en faire partie ou non).
- **Répartition égale**, en centimes. Le reste de la division va au payeur s'il participe, sinon au premier participant.
- Les parts sont enregistrées à la création (et recalculées si la dépense est modifiée).
- **Visible uniquement par le payeur et les participants.**
- Vue **Équilibre** : pour chaque personne, payé − dû ; puis liste simplifiée « X doit N € à Y ». Celui qui doit le plus paie d'abord celui qui récupère le plus.
- **Pas de remboursement** (« marquer comme réglé ») en V1.

## 7. Notes, todos et messages

- **Todos** : contenu, coché ou non, auteur, **visibilité `private` ou `shared`**.
  - Privé : visible par son auteur seulement.
  - Partagé : visible et cochable par tous les membres.
  - La visibilité est choisie à l'ajout, puis modifiable par l'auteur seulement.
  - Dans un voyage solo, le choix de visibilité est masqué (tout est privé).
- **Messages** : fil unique par voyage, lisible par tous les membres. Contenu texte, auteur, date. Pas de modification, suppression possible (voir matrice). Le message d'un ancien membre n'est supprimable que par le propriétaire.
- Rafraîchissement des messages : au retour sur l'onglet + toutes les 30 s (pas de WebSocket pour les messages en V1).

## 8. Modèle économique (Freemium)

### 8.1 Plans

| | Gratuit | Pro |
|---|---|---|
| Voyages **dont je suis propriétaire** (copies incluses) | 3 | Illimité |
| Membres par voyage (propriétaire inclus) | 5 | Illimité |
| Carte simple des étapes | ✅ | ✅ |
| Carte temps réel (positions, statuts de trajet) | ❌ | ✅ |

- Nouveau compte = **Gratuit**.
- Le **plan du propriétaire** s'applique à tout le voyage : un membre gratuit dans le voyage d'un Pro a la carte temps réel.
- Les voyages qu'on a seulement rejoints ne comptent pas dans la limite.

### 8.2 Passage Pro (simulé)

- Écran `/premium` : comparatif des plans, bouton « Passer Pro ».
- **Prix affichés (fictifs)** : Gratuit 0 €. Pro **4,99 € par mois** ou **49,90 € par an** (2 mois offerts).
- Tunnel : choix mensuel ou annuel, récapitulatif, bouton « Confirmer le paiement (simulé) ». Le plan passe à Pro en base.
- Bandeau visible « Mode démo. Aucun paiement réel n'est effectué. » Aucune intégration Stripe ou autre.
- Possibilité de repasser en Gratuit depuis le profil.
- Le seed crée un **compte Pro de démonstration** pour le correcteur.

### 8.3 Limites atteintes

- Création d'un 4ᵉ voyage, copie, ou invitation au-delà de 5 membres : action **bloquée** avec message et lien vers `/premium`.
- Passage en Gratuit ou transfert vers un propriétaire Gratuit qui dépasse les limites : **rien n'est supprimé**, les ajouts concernés sont bloqués, un bandeau « limite atteinte » s'affiche.
- Indicateurs visibles : « 2/3 voyages », « 4/5 membres ».

## 9. Copie figée d'un voyage

- Disponible pour tout membre. Crée un **nouveau voyage solo** dont il est propriétaire, avec `source_trip_id` (traçabilité). **Aucune synchronisation** ensuite.
- Compte dans la limite de voyages du plan.
- Cases à cocher au moment de la copie :
  - Itinéraire (étapes) — **toujours inclus**
  - Transports
  - Activités
  - Mes todos privés
  - Mes dépenses personnelles
- Jamais copiés : membres, messages, todos partagés, dépenses partagées, liens d'invitation.

## 10. Carte

- **Carte simple** (tous les plans) : un pin par étape, numéroté dans l'ordre, lignes droites entre étapes consécutives. Tuiles OSM, attribution affichée.
- **Carte temps réel** (Pro, phase 6) :
  - **Position** : partagée uniquement quand l'app est ouverte, après **consentement par voyage** (désactivable à tout moment). On conserve la **dernière position connue** et sa date (« vu il y a 2 h »). Pas de suivi en arrière-plan.
  - **Statut manuel** par membre : « je pars vers <étape> » / « je suis arrivé à <étape> ».
  - Couleur des pins d'étape : neutre (personne n'est parti vers l'étape), en route (au moins un membre en route), arrivé (au moins un membre arrivé). Proposition gris / orange / vert, à accorder avec la charte (encre `#15181C`). Une couleur de pin ne doit jamais être identique à la couleur principale. Chaque état a aussi sa propre icône, pour ne pas dépendre uniquement de la couleur (daltonisme).
  - Chaque membre qui partage sa position a son propre marqueur (avatar) à sa dernière position connue.
  - Positions visibles par les membres du voyage uniquement ; **purgées à la fin du voyage** (après la date de départ de la dernière étape), ou quand elles ont plus de 30 jours (cas d'un voyage sans dates).
  - Transport : WebSocket ; HTTPS obligatoire.

---

# Partie 2 — UX, rédaction et écrans

## Principes UX/UI

- L'interface doit rester **intuitive** : un utilisateur qui découvre l'app trouve quoi faire sans explication.
- Une action principale par écran, mise en avant. Les actions secondaires sont plus discrètes.
- Chaque action donne un retour visible (toast, mise à jour immédiate). Confirmation demandée seulement pour les actions destructrices.
- Chaque liste vide affiche une phrase courte et le bouton pour créer le premier élément.
- Les boutons qu'un rôle ne peut pas utiliser sont masqués, pas seulement désactivés.

## Règles de rédaction des textes de l'interface

Objectif : des textes courts et naturels, qui ne sonnent pas « générés par IA ». S'applique à tous les textes affichés (boutons, titres, messages, toasts, erreurs, landing).

- Phrases **courtes**, une idée par phrase. Si une phrase peut être coupée en deux, on la coupe.
- **Pas de tiret** (—, –, -) pour séparer deux idées dans une phrase.
- **Pas de deux-points** pour enchaîner deux idées (« Simple : tout est au même endroit »). Ils restent permis pour une donnée : « Total : 120 € ».
- **Pas de point médian** (·) comme séparateur.
- Pas de formules creuses : « Découvrez », « en toute simplicité », « sans effort », « une expérience unique », « boostez ».
- Pas de slogans en trois temps (« Planifiez. Partagez. Voyagez. »).
- Pas d'émojis décoratifs.
- Boutons : un verbe d'action précis (« Créer le voyage », pas « Valider »).
- Erreurs : dire ce qui s'est passé et quoi faire (« Ce lien a expiré. Demande un nouveau lien à un membre du voyage. »).
- **Tutoiement** partout.

| À éviter | À écrire |
|---|---|
| Votre voyage — prêt à partir ! | Ton voyage est prêt. |
| Budget · Dépenses · Équilibre | Onglets séparés, sans point médian |
| Collaborez : invitez vos amis en un clic | Invite tes amis avec un lien. |

## Navigation

Trois niveaux. La même structure sur ordinateur et sur mobile.

**Niveau 1 : hors voyage.** Barre en haut : logo, « Mes voyages », badge du plan, menu avatar (Profil, Passer Pro, Se déconnecter). Pas de barre latérale (trois destinations seulement, et elle disparaîtrait sur mobile). Sur mobile : logo et menu avatar.

**Niveau 2 : dans un voyage.**
- En-tête du voyage : image de couverture, retour vers Mes voyages, nom, dates, avatars des membres (en groupe, pas sur mobile : ils sont dans l'onglet Groupe), bouton « Inviter quelqu'un » pour qui en a le droit et tant que le groupe n'est pas plein (sauf dans l'onglet Groupe, qui a le sien), icône ⚙️ vers les paramètres.
- **4 onglets, toujours les mêmes** : Itinéraire, Budget, Notes, Groupe.
- Ordinateur : onglets horizontaux sous l'en-tête. Mobile : **barre d'onglets fixe en bas** (icône + libellé).
- Les paramètres ne sont pas un onglet (usage rare).
- En solo, l'onglet Groupe reste visible. Il affiche « Tu voyages seul pour l'instant. » et un bouton « Inviter quelqu'un ».

**Niveau 3 : dans un onglet**, seulement où c'est utile.
- Budget : Mes dépenses / Partagées / Équilibre. En solo, pas de sous-onglets (Mes dépenses seulement).
- Groupe : ordinateur, messages à gauche et membres à droite. Mobile, sous-onglets Messages / Membres.
- Notes : filtre Toutes / Partagées / Privées, masqué en solo.
- Itinéraire : ordinateur, liste et carte côte à côte. Mobile, bascule Liste / Carte.

## Composants Nuxt UI par usage

| Besoin | Composant |
|---|---|
| Barre du haut, onglets du voyage (ce sont des routes) | `UNavigationMenu` |
| Sous-onglets dans une page | `UTabs` |
| Bascule Liste / Carte, filtre des notes | `UTabs` (version compacte) |
| **Tout formulaire de création ou de modification** | `USlideover` (panneau latéral sur ordinateur, plein écran sur mobile). Jamais de page séparée. Exceptions : `/profil` et `/voyages/nouveau`, où le formulaire est dans la page. |
| Confirmation d'une action destructrice | `UModal` |
| Actions sur une ligne (modifier, supprimer…) | `UDropdownMenu` derrière une icône ⋯ |
| Retour après action, conflit de version | `useToast()` |
| Membres dans l'en-tête | `UAvatarGroup` |
| Cartes de Mes voyages | `TripCard` : photo et texte, sans cadre |
| Formulaires validés par Zod | `UForm` + `UFormField` |

Noms à vérifier dans la documentation de la version de Nuxt UI installée.

## Routes

| Route | Écran | Accès |
|---|---|---|
| `/` | OnePage | public, prérendu |
| `/connexion`, `/inscription` | Formulaires | public |
| `/mot-de-passe-oublie` | « Bientôt disponible » | public |
| `/mentions-legales`, `/confidentialite`, `/conditions` | Pages légales, liées depuis le pied de page et l'inscription | public |
| `/invitation/[code]` | Rejoindre un voyage | connecté (sinon redirection puis retour) |
| `/voyages` | **Mes voyages** | connecté |
| `/voyages/nouveau` | Créer un voyage | connecté |
| `/voyages/[id]/itineraire` | Onglet Itinéraire (par défaut) | membre |
| `/voyages/[id]/budget` | Onglet Budget | membre |
| `/voyages/[id]/notes` | Onglet Notes | membre |
| `/voyages/[id]/groupe` | Onglet Groupe | membre |
| `/voyages/[id]/parametres` | Paramètres du voyage | membre (actions selon rôle) |
| `/profil` | Profil, préférences, plan, export, suppression | connecté |
| `/premium` | Plans + tunnel de paiement simulé | connecté |

**Navigation selon la connexion**
- Toute page est protégée par défaut. Seules les pages marquées « public » ci-dessus sont ouvertes aux visiteurs.
- Un visiteur qui ouvre une page protégée passe par la connexion (ou l'inscription), puis revient sur la page demandée (paramètre `retour` de l'adresse, limité aux pages du site).
- Un utilisateur connecté qui ouvre `/connexion` ou `/inscription` est envoyé sur ses voyages.
- Un utilisateur connecté qui ouvre `/` voit un bouton « Mes voyages » à la place de « Se connecter » et « Créer un compte ». Pas de redirection automatique.

## Contenu des écrans

**Inscription** — formulaire à gauche, aperçu du compte à droite (au-dessus du formulaire sur mobile). Le prénom s'écrit en très grand pendant la saisie, sur la couleur du compte. Une couleur est déjà tirée au hasard, on peut en choisir une autre.

**Connexion et mot de passe oublié** — formulaire à gauche, exemple de voyage en groupe à droite : quatre blocs, aux couleurs de Léa, Karim et Tom, et la photo du groupe. Sur mobile, seulement deux blocs au-dessus du formulaire, sans télécharger la photo.

**Mes voyages** — cartes de voyage (image de couverture, nom, dates, nombre de membres, mon rôle, photos des membres). Le premier voyage est en grand ; bouton « Créer un voyage » ; « Rejoindre avec un code » ; compteur « x/3 voyages créés » en gratuit. Ordre : voyages en cours et à venir, puis sans dates, puis passés. Le rôle et le nombre de membres ne s'affichent que dans un voyage de groupe, sinon « Voyage solo ».

**Créer un voyage** — « Où vas-tu ? » en premier : on ajoute un ou plusieurs lieux, puis la date de début, qui permet de régler les nuits de chaque étape. Le nom est proposé d'après les lieux et reste modifiable. Quatre images de couverture. Sur ordinateur, un aperçu à droite montre la photo, et le nom, les dates et les nuits en grand sur la couleur de la personne. La création mène à l'itinéraire, déjà rempli. La saisie est gardée si on quitte la page, jusqu'à la déconnexion.

**Itinéraire** — liste ordonnée des étapes (glisser-déposer), transports affichés entre les étapes, activités visibles en dépliant une étape ; sous chaque étape, un bouton pour ajouter une activité et un autre pour le transport vers l'étape suivante, tant qu'il n'existe pas ; une nouvelle étape reprend comme jour d'arrivée le jour de départ de la dernière ; avertissements (ordre/dates, trajet incohérent) ; bascule **Liste / Carte** sur mobile, liste et carte **côte à côte** sur ordinateur ; boutons de statut « je pars / je suis arrivé » (Pro).

**Budget** — sous-onglets :
1. **Mes dépenses** : total, plafond et barre, filtre par catégorie, lignes (avec cases à cocher pour l'équipement), mes parts partagées marquées « partagé ».
2. **Partagées** (voyage de groupe) : dépenses où je suis payeur ou participant.
3. **Équilibre** (voyage de groupe) : soldes et « qui doit quoi à qui ».

**Notes** — ajout rapide, avec « Partager avec le groupe ». En groupe, deux listes (partagées avec le groupe, visibles par toi seul) et un filtre Toutes / Partagées / Privées. Une tâche partagée indique qui l'a ajoutée ou cochée.

**Groupe** (en solo : état vide avec bouton d'invitation) — fil de messages ; liste des membres (rôle, actions selon la matrice : changer le rôle, transférer la propriété, exclure) ; liens d'invitation (créer, copier, révoquer, voir l'expiration) ; compteur « x/5 membres » en gratuit.

**Paramètres du voyage** — nom, description et couverture ; copier le voyage (cases à cocher) ; quitter (voyage de groupe) ; supprimer ; consentement de partage de position (Pro).

---

# Logo et animations (phase 7)

- **Logo** : `plan&trip` en Plus Jakarta Sans Bold. D'une seule couleur : encre `#15181C` sur fond clair, blanc sur fond foncé. Favicon et icône d'app : l'esperluette seule.
- **Apparition du logo** (landing, connexion) : « plan » glisse, l'esperluette apparaît avec un léger rebond, puis « trip » suit. 1 seconde maximum.
- **Premier écran de la OnePage** : une mosaïque où chaque bloc appartient à un membre d'un groupe d'exemple, dans sa couleur. Sur ordinateur, des boutons sous la mosaïque montrent les blocs d'une seule personne.
- **Écran de chargement** (accueil seulement) : le logo, puis les quatre amis recouvrent l'écran et leurs blocs se posent dans la mosaïque. Moins de 3 secondes, une fois par session. Un geste (molette, toucher, clic, clavier) le fait passer. Jamais sur un lien vers une section, ni quand les animations sont réduites.
- **Variante trajet** : un point (ou un petit avion) suit le contour de l'esperluette. Le logo fixe ne contient jamais d'avion.
- Avec `prefers-reduced-motion` : logo affiché directement, sans animation.

# Hors périmètre V1

- Hébergement commun affiché sur l'étape pour tout le groupe (l'hébergement reste une dépense perso).
- Remboursements des dépenses partagées, multi-devises, mot de passe oublié fonctionnel.
- Mode sombre, i18n, PWA, messages en temps réel.
