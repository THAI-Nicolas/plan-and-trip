# CLAUDE.md : plan&trip

Application web responsive pour planifier un voyage **seul ou en groupe** : itinéraire, transports, activités, budget personnel, dépenses partagées, notes, messages, carte.

- Projet scolaire, **SAE 501, BUT MMI, parcours DEV** (cahier des charges : `docs/sae-501.pdf`). Un seul développeur. Rendu le **7 janvier 2027**.
- La note porte aussi sur le code : commits et PR, découpage en composants Vue, séparation styles et logique, site entièrement dynamique, base de données et API conçues par nous.
- Nom affiché : **plan&trip**, en minuscules (`plan&amp;trip` en HTML). Nom technique : `planandtrip`.
- Texte affiché en **français uniquement**, sans i18n. Code, tables et routes API en **anglais**.

## Où trouver quoi

| Fichier | Le lire avant de… |
|---|---|
| `docs/roadmap.md` | Commencer une session : ce qui est fait, ce qui reste |
| `docs/specs.md` | Coder une fonctionnalité, un écran ou un texte affiché |
| `docs/decisions.md` | Revenir sur un choix déjà fait, ou en comprendre la raison |
| `docs/mcd.md` | Écrire une migration SQL |
| `docs/conformite.md` | Brancher un service externe, enregistrer une nouvelle donnée, modifier une page légale |
| `docs/deploiement.md` | Toucher à la mise en ligne ou au serveur |

Les règles de `.claude/rules/` se chargent quand on lit un fichier concerné : `interface.md`, `identite-visuelle.md`, `serveur.md`, `tests.md`. Avant de créer un premier composant ou une première route dans une session, lire celle qui correspond.

En cas de contradiction, `docs/specs.md` fait foi pour le métier, ce fichier pour la technique.

## Commandes

```bash
npm run dev          # serveur de dev
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run build        # build de production
npm run db:migrate   # applique les nouvelles migrations de server/db/migrations
npm run db:seed      # données de démo, dont le compte Pro du correcteur
node tests/run.mjs   # build puis tous les tests, en local (dossier tests/ ignoré par Git)
node --env-file=.env --test tests/<nom>.test.mjs   # un seul test, sur le dernier build
```

Variables d'environnement : `.env.example`. Le `.env` n'est jamais commité ni affiché.

## Choix techniques

- **Nuxt UI inclut Tailwind** : ne pas l'installer à part. Mode sombre désactivé.
- **PostgreSQL sans ORM** : SQL écrit à la main avec le pilote `postgres`, migrations numérotées.
- **Zod** : un schéma par entité dans `shared/schemas/`, partagé entre `UForm` et `readValidBody`.
- **État** : composables, `useState` et `useFetch`. Pas de Pinia.
- **Dates** : `Intl` natif, sans bibliothèque. Le fuseau d'une étape est déduit de ses coordonnées, côté serveur.
- **Carte** (phase 4) : Leaflet avec `@nuxtjs/leaflet`, tuiles OpenStreetMap. Recherche de lieux avec Photon, par notre serveur seulement.
- **GSAP et Lenis** : OnePage seulement, chargés par `useGsap` et `useSmoothScroll`.
- **npm**, pas de Docker. Ne pas ajouter de dépendance sans le signaler et le justifier.
- Une fonction, une responsabilité. La logique métier pure va dans `shared/utils/`, utilisable par la page et le serveur.
- Toute page est protégée, sauf la liste des pages publiques de `app/middleware/auth.global.ts`.

## Invariants critiques (ne jamais enfreindre)

1. **Le contrôle d'accès est côté serveur, sur chaque route.** Le budget personnel n'est lisible que par son propriétaire ; une dépense partagée seulement par son payeur et ses participants. Un non-membre reçoit **404**, pas 403, pour ne pas révéler que le voyage existe.
2. **Montants en centimes, entiers** (`amount_cents integer`), jamais de `float`. Monnaie unique : euro.
3. **Dates en `timestamptz`**, avec le fuseau IANA de l'étape (`timezone text`), affichées dans ce fuseau. Exception : le jour d'une dépense (`spent_on`) est une `date`, sans heure ni fuseau.
4. **Verrouillage optimiste** sur ce qui se modifie à plusieurs : `UPDATE … WHERE id = … AND version = …`. Aucune ligne modifiée : **409**, avec `createConflictError`.
5. **Plans et limites** : une seule source, `shared/utils/plans.ts`, vérifiée dans `server/utils/entitlements.ts`. C'est **le plan du propriétaire** qui s'applique au voyage. Dépasser une limite **bloque les ajouts, ne supprime jamais de données**.
6. **Aucun vrai paiement.** Le passage Pro est simulé et affiché comme tel.
7. **Quitter, exclure, transférer la propriété, supprimer une étape, copier un voyage** passent chacun par **une seule fonction serveur transactionnelle**.
8. **Suppression de compte = anonymisation** de la ligne `users`, jamais supprimée, et suppression réelle des données privées.
9. Une fonctionnalité exigée par le cahier des charges n'est **jamais** réservée au plan Pro. Seuls les quantités et le temps réel le sont.
10. **Une migration appliquée ne se modifie jamais.** Un changement de schéma est une nouvelle migration, avec `docs/mcd.md` à jour.

## Git

- **Avant de coder** : présenter la liste ordonnée des commits (message complet et contenu) et attendre l'accord. Ensuite, enchaîner les commits validés sans s'arrêter. Si le découpage doit changer, le dire avant de commiter.
- **Branche** `feat/<sujet>` et Pull Request pour une phase ou un module. L'agent ne commite jamais sur `main` : chaque push y met en ligne. Le développeur peut y commiter une petite correction.
- **Push, PR et fusion** (merge commit, sans squash) : réservés au développeur. Ne jamais réécrire un commit déjà poussé.
- **Conventional Commits** en français, à l'impératif, sans majuscule ni point final : `feat(budget): ajoute la répartition des dépenses partagées`.
  - Types : `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `perf`.
  - Scopes : `auth`, `profile`, `trip`, `itinerary`, `budget`, `collab`, `notes`, `map`, `realtime`, `billing`, `landing`, `db`, `ui`, `config`.
- **Un commit = un changement logique**, jamais un commit par phase. Ordre habituel : migration, schéma Zod, route, composable, composant, page.
- Avant chaque commit : lint, types et test de ce qui change. Fichiers ajoutés par leur nom.
- La documentation part avec le commit de la fonctionnalité, sans être citée dans son nom.
- Aucune ligne `Co-Authored-By` ni autre mention de l'outil. Ne jamais commiter ni citer `tests/`, `.maquettes/` et `deploy/`.
- À la fin d'une branche : tous les tests une fois, puis la liste des fichiers à relire.

## Règles pour l'agent IA

- **Chercher des fichiers uniquement dans le dossier de ce projet.** Si un fichier manque, le signaler et demander, sans le chercher ailleurs.
- Ne rien coder hors du périmètre de `docs/specs.md`. En cas de doute, demander.
- En fin de fonctionnalité : cocher `docs/roadmap.md`, et ajouter une ligne dans `docs/decisions.md` pour chaque nouvelle décision.
- Si une règle semble fausse ou bloquante, le dire plutôt que la contourner.

## Skills

Charger seulement celui qui correspond à la tâche. `docs/specs.md` et ce fichier priment toujours sur un skill.

| Moment | Skill |
|---|---|
| Avant de créer ou de modifier un écran, un composant ou un texte affiché | `perfect-ux-ui` (sur la OnePage : `design-taste-frontend`) |
| Une fois l'écran codé, avant de rendre la main | `web-design-guidelines` |
| Composant interactif que Nuxt UI ne fournit pas, ou problème d'accessibilité | `accessibility` |
| Envoi de fichier, en-têtes HTTP, géolocalisation, Nginx | `best-practices` |
| Page lente, affichage qui saute | `performance`, `core-web-vitals` |
| Pages publiques : titres, descriptions, `robots.txt` | `seo` |
| Bilan complet, avant le rendu ou sur demande | `web-quality-audit` |

- À ignorer dans `web-design-guidelines` : majuscule à chaque mot, « … » à la fin des exemples de champ, `&` à la place de « et », mode sombre, détection de la langue. Dans les autres : les exemples React et Next.js.
- De `design-taste-frontend`, ne reprendre ni palettes, ni polices, ni kit CSS et JS. Le chantier en six étapes de `perfect-ux-ui` ne sert qu'à la finalisation ou sur demande.
- Ne rien installer pour un skill sans demander. Les captures se font avec `tests/capture.mjs`.
- Un audit donne une liste de défauts classés, corrigés ensuite avec un découpage validé. Dire ce qui a été mesuré et ce qui vient seulement de la lecture du code. Corriger un défaut réel, pas un score.
- Ces skills sont sur le PC du développeur, pas dans le repo. S'il en manque un, le signaler.
