---
paths:
  - "app/**/*.{vue,css}"
  - "app/app.config.ts"
  - "app/composables/**"
---

# Interface

## Composants

- Découpés par domaine, en PascalCase et préfixés par leur domaine (`NotesTodoList.vue`). Une page assemble des composants, elle ne contient pas de logique métier.
- **Nuxt UI au maximum.** Un composant maison n'existe que si rien d'équivalent n'y est, et il est construit avec des composants Nuxt UI. Personnaliser par le thème (`app.config.ts`) et la prop `ui`, pas en réécrivant le composant.
- Style en classes Tailwind. Pas de CSS global, sauf le thème et les réglages communs de `main.css`.
- Données : `useFetch` et `$fetch` dans des composables, jamais d'appel à l'API dans un template.
- Leaflet uniquement dans le navigateur : `*.client.vue` ou `<ClientOnly>`.
- **Tout texte affiché** suit les règles de rédaction de `docs/specs.md` : phrases courtes, tutoiement, ni tiret, ni point médian, ni deux-points pour enchaîner deux idées.

## Responsive

Mobile d'abord. Référence : écran de 1920 px à 100 %. Tout est réglé dans le thème : corriger une taille là, jamais page par page.

| Écran | Comportement |
|---|---|
| Mobile (< 640 px) | mise en page et tailles mobiles |
| Tablette (640 à 1023 px), zoom 200 % | mise en page tablette, taille normale |
| Tablette tactile en paysage (≥ 1024 px) | mise en page ordinateur, taille normale |
| Ordinateur avec souris (≥ 1024 px) | tout se réduit d'un bloc : `html` passe de 16 px (≥ 1900 px) à 14 px (≤ 1536 px) |

Les trois premières règles sont contrôlées par ESLint.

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
