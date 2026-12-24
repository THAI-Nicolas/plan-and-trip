# CLAUDE.md — plan&trip

> Nom affiché : **plan&trip** (minuscules, avec l'esperluette, sans espaces). Nom technique : **`planandtrip`** (repo, paquet npm, domaine, noms de fichiers : le `&` y est interdit). Couleurs, police et logo : section « Identité visuelle » en bas.

## Contexte

Application web responsive pour planifier un voyage **seul ou en groupe** : itinéraire par étapes, transports, activités, budget personnel, dépenses partagées, notes, messages, carte interactive.

- Projet scolaire : **SAE 501 – BUT MMI, parcours DEV** (cahier des charges : `docs/sae-501.pdf`).
- Développeur : **seul**. Rendu : **7 janvier 2027**.
- La note porte aussi sur la qualité du code : tenue du repo (commits, PR), découpage en composants Vue, séparation styles / logique, site entièrement dynamique, base de données et API conçues par nous.
- Langue : **français uniquement** (pas d'i18n). Le code (noms de variables, tables, routes API) est en **anglais** ; tout texte affiché est en français.

## Documents du projet — quoi lire et quand

| Fichier | Contenu | Le lire avant de… |
|---|---|---|
| `docs/specs.md` | Règles métier (rôles, freemium, budget, copie, compte…) + écrans et onglets | Coder une fonctionnalité ou un écran |
| `docs/roadmap.md` | Phases, cases à cocher, journal des décisions | Commencer une session (où en est-on ?) |
| `docs/mcd.md` | Modèle conceptuel de données (exigé par la SAE) | Écrire ou modifier une migration SQL |
| `docs/conformite.md` | Données enregistrées, durées, services externes, écarts | Brancher un service externe, enregistrer une nouvelle donnée, modifier une page légale |

Ne pas dupliquer leur contenu ici. En cas de contradiction, `docs/specs.md` fait foi pour le métier, ce fichier pour la technique.

## Stack

- **Nuxt 4** (dernière 4.x stable, 4.6.x au 14/12/2026), Vue 3, TypeScript
- **Nuxt UI** (module `@nuxt/ui`) — il **inclut Tailwind CSS** : ne pas installer Tailwind séparément. Mode sombre **désactivé** en V1 (`ui: { colorMode: false }`).
- **PostgreSQL 15 minimum** via le pilote **`postgres`** (porsager), **sans ORM**. Requêtes SQL écrites à la main en template literals.
- **Migrations** : fichiers SQL numérotés + script maison (voir Commandes).
- **Zod** : un seul schéma par entité, partagé entre formulaires (`UForm`) et routes API (`readValidBody`, dans `server/utils/validation.ts`).
- **Auth** : `nuxt-auth-utils` (session cookie scellée, `hashPassword` / `verifyPassword`).
- **État** : composables + `useState` + `useFetch`. **Pas de Pinia.**
- **Carte** : Leaflet (`@nuxtjs/leaflet`), tuiles OpenStreetMap, géocodage **Photon** (komoot) via une route serveur.
- **Temps réel** (bonus, phase 6) : WebSocket Nitro (`defineWebSocketHandler`, option `nitro.experimental.websocket` — vérifier dans la doc de la version installée).
- **Glisser-déposer** : `vue-draggable-plus`.
- **Animations** : GSAP et Lenis (défilement fluide), sur la OnePage seulement, chargés à la demande par `useGsap` et `useSmoothScroll`.
- **Dates** : `Intl` natif, pas de librairie de dates. Fuseau d'une étape déduit des coordonnées (`@photostructure/tz-lookup`, côté serveur).
- **Gestionnaire de paquets** : **npm**. **Pas de Docker.** Tests de régression en local uniquement (voir « Tests »).
- **Hébergement** : VPS perso — Node + systemd + Nginx (HTTPS obligatoire : géolocalisation et WebSocket) + PostgreSQL. Adresse : `https://planandtrip.nicolas-thai.fr`. Mise en ligne automatique à chaque push sur `main` (voir « Déploiement »).

## Commandes

```bash
npm run dev          # serveur de dev
npm run build        # build de production
npm run lint         # ESLint (@nuxt/eslint)
npx nuxi typecheck   # vérification TypeScript
npm run db:migrate   # applique les migrations de server/db/migrations dans l'ordre
npm run db:seed      # données de démo (dont le compte Pro du correcteur)
```

Variables d'environnement (`.env`, modèle dans `.env.example`, jamais commité) : `NUXT_DATABASE_URL`, `NUXT_APP_SECRET` (chiffre les sessions, 32 caractères min., générée seule en local), `SEED_PASSWORD` (facultatif), `NUXT_UPLOAD_DIR` (dossier des avatars, hors du repo en production, `.data/uploads` par défaut en local).

## Déploiement

VPS Ubuntu 24.04, à côté d'autres sites : ne jamais toucher à leur configuration. Les fichiers du serveur **ne sont pas dans le dépôt** : la référence est sur le VPS (`/usr/local/bin/planandtrip-deploy` et `planandtrip-backup`, `/etc/systemd/system/planandtrip*`, `/etc/nginx/sites-available/planandtrip`, `/etc/sudoers.d/planandtrip-deploy`). Une copie de travail peut exister en local dans `deploy/`, exclue par `.git/info/exclude` : ne jamais la commiter.

- **À chaque push sur `main`** : `.github/workflows/deploy.yml` lance `lint` et `typecheck`, puis se connecte en `deploy`, dont la clé ne peut lancer que `planandtrip-deploy`.
- **Déploiement** : nouveau dossier dans `/var/www/planandtrip/releases/`, `npm ci`, build, `db:migrate`, bascule du lien `current`, redémarrage, contrôle de `/connexion`. En cas d'échec, l'ancienne version reste ou revient. Une migration doit donc rester compatible avec la version précédente.
- **Serveur** : service `planandtrip` (utilisateur `planandtrip`, `127.0.0.1:4326`), secrets dans `/etc/planandtrip/planandtrip.env`, avatars dans `/var/lib/planandtrip/uploads`, sauvegarde chaque nuit dans `/var/backups/planandtrip` (14 jours).
- **Journaux** : `journalctl -u planandtrip`.

## Arborescence

```
app/
  pages/            # / (landing), /connexion, /inscription, /voyages/**, /invitation/[code], /profil, /premium
  layouts/          # default (app), public (landing), auth (connexion, inscription)
  components/       # par domaine : trip/, itinerary/, budget/, notes/, group/, map/, billing/, landing/, ui/
  composables/      # useTrip, useBudget, useRealtime… (logique côté client)
  middleware/       # auth.global.ts (toute page est protégée, sauf la liste des pages publiques)
  assets/css/main.css   # @import "tailwindcss"; @import "@nuxt/ui";
server/
  api/              # routes REST Nitro, une par fichier : trips/[id].patch.ts
  routes/           # _ws.ts (WebSocket, phase 6)
  utils/            # db.ts, access.ts (rôles), entitlements.ts (plans), geocode.ts, uploads.ts
  db/migrations/    # 001_init.sql, 002_…sql
shared/
  schemas/          # schémas Zod (front + back)
  types/            # types déduits des schémas (z.infer)
  utils/            # logique pure partagée : permissions, limites des plans, répartition des dépenses
scripts/            # migrate.mjs, seed.mjs
docs/               # specs.md, roadmap.md, mcd.md, conformite.md, sae-501.pdf
```

## Conventions

**Général**
- TypeScript partout, `<script setup lang="ts">`.
- Une fonction = une responsabilité. La logique métier pure va dans `shared/utils/` (testable, réutilisable front/back).

**Front**
- Composants découpés par domaine, nommés en PascalCase et préfixés par leur domaine (`BudgetExpenseList.vue`). Une page assemble des composants, elle ne contient pas de logique métier.
- **Nuxt UI au maximum** pour toute l'interface : navigation, onglets, menus, formulaires, modales, toasts, cartes, avatars, badges… Avant de créer un composant, vérifier qu'il n'existe pas dans Nuxt UI. Un composant maison n'est créé que si rien d'équivalent n'existe, et il est alors construit à partir de composants Nuxt UI. Personnalisation via le thème (`app.config.ts`) et la prop `ui`, pas en réécrivant le composant.
- Style via classes Tailwind ; pas de CSS global sauf variables de thème et styles par défaut des titres (`h1` à `h3`), échelle de l'interface et règle des champs tactiles.
- Accès aux données : `useFetch` / `$fetch` dans des composables, jamais d'appel API éparpillé dans les templates.
- Leaflet uniquement côté client : composants `*.client.vue` ou `<ClientOnly>`.
- Responsive mobile-first : voir la section « Responsive ».
- **Tout texte affiché** suit les règles de rédaction de `docs/specs.md` (phrases courtes, tutoiement, pas de tiret ni de point médian ni de deux-points pour enchaîner deux idées).

**Back**
- Chaque route : 1) `requireUser` (utilitaire unique : session valide, `session_version` identique en base, compte non supprimé), 2) contrôle d'accès via `server/utils/access.ts`, 3) validation Zod, 4) SQL, 5) réponse.
- Erreurs via `createError({ statusCode, message })`, message en français lisible par l'utilisateur.
- SQL : toujours via le template `sql\`…\`` (paramétré), jamais de concaténation de chaînes. Tables et colonnes en `snake_case`, au pluriel pour les tables. Le pilote convertit les colonnes en `camelCase` dans le code (`created_at` devient `createdAt`).
- Toute modification de schéma = **nouvelle migration** (ne jamais modifier une migration déjà appliquée) + mise à jour de `docs/mcd.md`.

## Tests

- Dossier `tests/`, **ignoré par Git : ne jamais le commiter** ni le mentionner dans un commit. Outil intégré à Node (`node:test`), aucune dépendance.
- Lancer : `node tests/run.mjs` (fait le build, puis teste l'application sur une base temporaire, supprimée à la fin). Ne jamais tester sur la base `planandtrip`.
- En écrire quand c'est utile : routes API, droits d'accès, calculs (budget, répartition), règles de la base. Pas pour l'affichage, sauf le responsive.
- Un bug corrigé = un test qui l'aurait détecté.
- `responsive.test.mjs` ouvre chaque page de `app/pages/` à toutes les tailles. Dans `tests/screens.mjs`, déclarer l'adresse réelle des pages à paramètre, les nouvelles pages publiques, et chaque menu, slideover ou modale à ouvrir.
- Lancer tous les tests une seule fois, à la fin d'une branche, avant de la proposer. Pour chaque commit : lint, types et contrôle rapide de ce qui vient de changer.

## Responsive

Référence : écran de 1920 px à 100 %. Tout est réglé dans le thème (`main.css`, `app.config.ts`) : corriger une taille là, jamais page par page.

| Écran | Comportement |
|---|---|
| Mobile (< 640 px) | mise en page et tailles mobiles |
| Tablette (640 à 1023 px), zoom 200 % | mise en page tablette, taille normale |
| Tablette tactile en paysage (≥ 1024 px) | mise en page ordinateur, taille normale |
| Ordinateur avec souris (≥ 1024 px) | tout se réduit d'un bloc : `html` passe de 16 px (≥ 1900 px) à 14 px (≤ 1536 px) |

**Règles** (les trois premières sont contrôlées par ESLint) :
- Seuils : `sm:` et `lg:`. Jamais `xl:` ni `2xl:`, qui se déclenchent pile aux zooms 150 et 125 %.
- Tailles en classes Tailwind ou en `rem`. Les pixels sont réservés aux bordures, anneaux et ombres.
- Jamais de largeur de fenêtre lue en JS (`innerWidth`) : une classe, ou `matchMedia('(min-width: 64rem)')`.
- Une bibliothèque qui reçoit une taille en nombre (carte, graphique) ignore la réduction : passer par le CSS.
- Écran tactile : 44 px de haut minimum, déjà réglé pour les tailles `md`, `lg` et `xl`. Les tailles `xs` et `sm` sont réservées aux listes denses.
- Texte saisi dans un champ : 16 px minimum sur écran tactile, sinon l'iPhone zoome.
- Fenêtre peu haute (petit laptop) : variante `short:`.

| Cas | Faire |
|---|---|
| Grille de cartes (voyages) | une colonne, deux dès `sm:`, trois dès `lg:`. La première carte en prend deux |
| Composant dans un panneau (étape, dépense) | l'adapter à son conteneur (`@container`), pas à l'écran |
| Liste et carte | côte à côte dès `lg:`, sinon bascule Liste / Carte |
| Slideover et modale | le corps défile, le titre et les boutons restent visibles |
| Barre d'onglets mobile | respecter `env(safe-area-inset-bottom)` |
| Hauteur plein écran | `dvh`, jamais `vh`. `svh` pour une photo plein écran dans une page qui défile, sinon elle change de taille pendant le défilement |
| Nom, e-mail ou lien long | `min-w-0` et `truncate`, ou retour à la ligne |
| Épingle Leaflet | `L.divIcon` avec `iconSize: null`, taille en CSS |
| Action au survol | toujours visible sur écran tactile (`pointer-coarse:`) |

Un écran est terminé quand il passe `tests/responsive.test.mjs`.

## Invariants critiques (ne jamais enfreindre)

1. **Le contrôle d'accès est côté serveur, sur chaque route.** Le budget personnel n'est lisible que par son propriétaire ; une dépense partagée seulement par son payeur et ses participants. Un non-membre qui demande un voyage reçoit **404** (pas 403, pour ne pas révéler son existence).
2. **Montants en centimes (entiers)** : `amount_cents integer`. Jamais de `float` pour l'argent. Monnaie unique : euro.
3. **Dates en `timestamptz`** + fuseau IANA de l'étape (`timezone text`). Affichage dans le fuseau de l'étape. Exception : le jour d'une dépense (`spent_on`) est une `date`, sans heure ni fuseau.
4. **Verrouillage optimiste** sur les entités modifiables à plusieurs : colonne `version integer`, `UPDATE … WHERE id = … AND version = …` ; 0 ligne → **409** → toast « Un autre membre a modifié cet élément. Recharge la page. ».
5. **Plans et limites** : seule source de vérité `shared/utils/plans.ts` + vérification serveur dans `server/utils/entitlements.ts`. C'est **le plan du propriétaire du voyage** qui s'applique au voyage. Passer en gratuit ou dépasser une limite **bloque les ajouts, ne supprime jamais de données**.
6. **Aucun vrai paiement.** Le passage Pro est simulé et affiché comme tel.
7. **Quitter, exclure, transférer la propriété, supprimer une étape, copier un voyage** passent chacun par **une seule fonction serveur transactionnelle** (voir « Base de données » ci-dessous).
8. **Suppression de compte = anonymisation** de la ligne `users` (les dépenses partagées des autres doivent rester justes) + suppression réelle des données privées.
9. Les fonctionnalités exigées par le cahier des charges ne sont **jamais** réservées au plan Pro (seuls les quantités et le temps réel le sont).

## Base de données

Schéma de référence : `server/db/migrations/001_init.sql`, complété par les migrations suivantes (testé sur PostgreSQL 18). Modèle conceptuel : `docs/mcd.md`, qui omet volontairement les colonnes techniques (`version`, `session_version`). La base garantit que les éléments liés (transport, activité, dépense, étape visée) sont dans le même voyage. L'API doit vérifier elle-même que l'auteur, le payeur et les participants sont membres du voyage. Points d'attention :
- **Transfert de propriété** : rétrograder l'ancien propriétaire **avant** de promouvoir le nouveau (index unique « un propriétaire par voyage »).
- **Départ ou exclusion** : révoquer ses invitations actives, supprimer ses todos privés, puis supprimer la ligne `trip_members` (ses dépenses perso partent en cascade). Dernier membre parti : supprimer le voyage dans la même transaction.
- **Suppression d'étape** : remettre à `none` les statuts qui la visent, puis supprimer (transports et activités partent en cascade). Sinon la base refuse.
- **Réordonner les étapes** : toutes les positions dans une seule transaction (contrainte unique différée).
- **Copie figée** : table de correspondance anciens → nouveaux identifiants d'étapes, pour relier transports, activités et dépenses copiés.
- **Dépense partagée** : montant et parts écrits dans la même transaction ; somme des parts = montant ; reste de l'arrondi au payeur s'il participe, sinon au premier participant.
- **Limites du plan** : verrouiller la ligne concernée (`SELECT … FOR UPDATE`) avant de compter, pour éviter deux ajouts simultanés.
- **Positions** : effacées à la fin du voyage ou après 30 jours (tâche planifiée ou purge à la lecture, à décider en phase 6).
- Les utilisateurs ne sont jamais supprimés physiquement (la base le refuse) : anonymisation uniquement.

## Git et commits

- GitHub. `main` toujours fonctionnel.
- **Grosses fonctionnalités** (une phase ou un module de la roadmap) : branche `feat/<sujet>` + Pull Request. Petites corrections : commit direct sur `main`.
- Fusion des PR en **merge commit** (pas de squash : les commits séparés font partie de l'évaluation).
- **Conventional Commits** : `type(scope): description` — description en français, à l'impératif présent, sans majuscule ni point final.
  - Types : `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `perf`.
  - Scopes : `auth`, `profile`, `trip`, `itinerary`, `budget`, `collab`, `notes`, `map`, `realtime`, `billing`, `landing`, `db`, `ui`, `config`.
  - Exemple : `feat(budget): ajoute la répartition des dépenses partagées`
- **Un commit = un changement logique.** Ordre typique pour une fonctionnalité : migration → schéma Zod → route API → composable → composant → page. Jamais tout dans un seul commit.
- **Jamais un commit par phase.** Chaque fonctionnalité ou ajout a son propre commit (exemple en phase 0 : dépendances, connexion PostgreSQL, script de migration, seed et thème sont des commits séparés).
- **Le découpage se valide avant de coder** : présenter la liste ordonnée des commits (message Conventional Commits complet + contenu), attendre l'accord du développeur, puis coder commit par commit. Si le découpage doit changer en route, le signaler avant de continuer.

## Règles pour l'agent IA

- **Chercher des fichiers UNIQUEMENT dans le dossier de ce projet.** Ne jamais fouiller ni ouvrir de fichiers ailleurs sur le PC (Téléchargements, Documents, autres projets, autres disques…) : tout ce qui est utile est ici. Si un fichier manque, le signaler et demander, sans le chercher ailleurs.
- Lire `docs/roadmap.md` en début de session ; lire `docs/specs.md` avant toute fonctionnalité.
- **Commits** : avant tout développement, donner à l'avance tous les noms de commit de la branche et attendre la validation (voir « Git et commits »). Ne jamais commiter sous un nom non validé. Ensuite, l'agent commite lui-même :
  - uniquement sur une branche `feat/…`, jamais sur `main` ;
  - un commit à la fois, une fois le lint, les types et le contrôle rapide validés (tous les tests à la fin de la branche), en ajoutant les fichiers par leur nom ;
  - pas de commit réservé à la documentation : `CLAUDE.md` et `docs/` partent avec le commit de la fonctionnalité, sans être cités dans son nom ;
  - sans ligne `Co-Authored-By` ni autre mention de l'outil ;
  - puis s'arrêter, lister les fichiers à relire et attendre l'accord avant le commit suivant.
- **Push, PR et fusion** : réservés au développeur. Ne jamais réécrire un commit déjà poussé.
- Utiliser les skills au moment prévu : voir la section « Skills ».
- Ne pas ajouter de dépendance sans le signaler et justifier.
- Ne rien coder hors du périmètre de `docs/specs.md` ; en cas de doute, demander.
- En fin de fonctionnalité : cocher `docs/roadmap.md`. Toute nouvelle décision prise en session : une ligne dans la section « Décisions » de la roadmap.
- Si une règle de ce fichier semble fausse ou bloquante, le dire plutôt que la contourner.

## Skills — lequel, à quel moment

Charger seulement celui qui correspond à la tâche, jamais tous à la fois.

**Pour chaque écran**

| Moment | Skill | Pour quoi |
|---|---|---|
| Avant de créer ou de modifier un écran, un composant ou un texte affiché | `perfect-ux-ui` | Interface sobre, sans marque d'interface générée par IA : tâche de l'écran d'abord, puis sa grille sur chaque élément (`references/regles.md`) |
| Une fois l'écran codé, avant de rendre la main | `web-design-guidelines` | Relire les fichiers modifiés : focus, formulaires, textes longs, animations, états |

**Quand le sujet se présente**

| Situation | Skill |
|---|---|
| Composant interactif que Nuxt UI ne fournit pas tel quel (glisser-déposer, carte, messages en direct) ou problème d'accessibilité | `accessibility` |
| Sécurité : envoi de fichier, en-têtes HTTP, géolocalisation, configuration Nginx | `best-practices` |
| Page lente ou lourde : images, polices, carte, cache, requêtes | `performance` |
| Affichage qui saute, image principale lente, clic qui répond tard | `core-web-vitals` |
| Pages publiques seulement (landing, titres, descriptions, `robots.txt`) | `seo` |

**Pour un bilan complet** : `web-quality-audit`, avant le rendu ou sur demande. Il couvre les cinq précédents. Les moments prévus sont dans `docs/roadmap.md`.

**OnePage (`/`)** : `design-taste-frontend` remplace `perfect-ux-ui`. La charte, Nuxt UI et les règles de rédaction priment sur ce skill : ne reprendre ni ses palettes, ni ses polices, ni son kit CSS et JS.

**Règles communes**
- `docs/specs.md` et ce fichier priment toujours sur un skill. À ignorer dans `web-design-guidelines` : majuscule à chaque mot, « … » à la fin des exemples de champ, `&` à la place de « et », mode sombre, détection de la langue. À ignorer dans les autres : les exemples React et Next.js.
- Ne rien installer pour un skill (Playwright, Lighthouse, axe, serveur MCP) sans demander. Les captures se font avec `tests/capture.mjs`.
- Un audit donne une liste de défauts classés. Corriger ensuite, avec un découpage en commits validé. Dire ce qui a été mesuré et ce qui vient seulement de la lecture du code.
- Corriger un défaut réel, pas un score.
- Le chantier en six étapes de `perfect-ux-ui` ne sert qu'à la finalisation ou sur demande.
- Ces skills sont installés sur le PC du développeur, pas dans le repo. S'il en manque un, le signaler.

## Identité visuelle

- **Nom** : `plan&trip`, toujours en minuscules, sans espaces. Dans le HTML : `plan&amp;trip`.
- **Polices** : **Funnel Display** pour les titres et les grands chiffres (`font-display`, déjà réglé sur `h1` à `h3`), **Funnel Sans** pour tout le reste (`font-sans`, par défaut). Chargées par `@nuxt/fonts` (inclus dans Nuxt UI). Pas d'autre police.
- **Couleurs** :

| Rôle | Couleur | Nuxt UI |
|---|---|---|
| Fond | `#FFFFFF` | fond par défaut |
| Principale (boutons, titres, texte, éléments actifs) | `#15181C` encre | `primary` |
| Texte secondaire | `#5C636D` | `text-muted` |
| Fond doux | `#EDEFF2`, `#F4F5F6` pour le plus clair | `bg-elevated`, `bg-muted` |
| Traits | `#E3E5E8` | `border-default` |

  Une seule gamme, `ink` (50 à 950), déclarée dans `app/assets/css/main.css` (`@theme`) et utilisée dans `app.config.ts` pour `primary`, `secondary` et `neutral`. Erreurs : un rouge franc (`error`). Contrastes : `#5C636D` sur blanc ≈ 6:1, sur `#EDEFF2` ≈ 5,3:1 (conformes AA).
- **Couleurs des personnes** : bleu `#2F63F0`, jaune `#FFC93C`, vert `#12785A`, rose `#FF9DBE` (`person-blue`, `person-yellow`…). Texte blanc sur le bleu et le vert, encre sur le jaune et le rose. Elles désignent toujours une personne, jamais un décor.
  - Une personne s'affiche avec `UiUserAvatar` : photo entourée de sa couleur, ou pastille pleine avec son initiale.
  - Dans l'application, seule la couleur de la personne connectée peut remplir une grande surface (son solde, ses messages). Les autres membres n'ont que leur pastille.
  - Sur la OnePage, les quatre couleurs peuvent remplir de grands blocs.
- **Liens** : dans une phrase, en encre et soulignés. Seuls sur leur ligne (retour), en gris, sans soulignement.
- **Boutons** : arrondis en entier (`rounded-full`), texte en `font-semibold`, réglés dans `app.config.ts`. Champs : 9 px d'arrondi. Cartes : 12 px.
- **Titres** (réglés dans `main.css`, espacement des lettres de -3 % pour `h1`, -2 % pour `h2`, -1 % pour `h3`, 0 pour les autres textes) : un seul `h1` par page.

| Niveau | Usage | Mobile | À partir de 640 px |
|---|---|---|---|
| `h1` | titre de la page | 24 px | 36 px |
| `h2` | section | 20 px | 24 px |
| `h3` | carte, étape | 16 px | 18 px |

  Sur la OnePage seulement, les titres sont plus grands : `h1` en `text-hero` (tailles réglées dans `main.css`), `h2` en `text-section`.

  Texte courant : `text-base` (16 px). Texte secondaire : `text-sm` (14 px). Rien sous 12 px.
- **Espacements** : échelle Tailwind uniquement, pas de valeur arbitraire (sauf les colonnes d'une grille, en `rem`). Largeur et marges de page : `UContainer` (20 px sur mobile dans l'application, 24 px sur les pages publiques avec `px-6`). L'en-tête, le pied de page et les blocs de la OnePage prennent toute la largeur (`px-6 lg:px-10`). Haut et bas de page : `py-6 sm:py-8`. Entre sections : `gap-8`. Entre cartes : `gap-4 sm:gap-6`. Dans un groupe (titre et sous-titre, icône et texte) : `gap-1` à `gap-3`.
- **Logo actuel** : le mot `plan&trip` en Plus Jakarta Sans Bold, d'une seule couleur : encre sur fond clair, blanc sur fond foncé. Un symbole est en cours de recherche ; il sera ajouté ici une fois validé. Favicon provisoire : l'esperluette, en encre ou en blanc selon le thème du navigateur.
