---
paths:
  - "tests/**"
---

# Tests

- En local uniquement, avec l'outil intégré à Node (`node:test`), sans dépendance. Chaque test démarre l'application construite sur une base temporaire, supprimée à la fin. Ne jamais tester sur la base `planandtrip`.
- En écrire quand c'est utile : routes, droits d'accès, calculs (budget, répartition), règles de la base. Pas pour l'affichage, sauf le responsive.
- Un bug corrigé = un test qui l'aurait détecté.
- Un test seul utilise le dernier build : refaire le build après un changement de code, avec `NUXT_PUBLIC_SITE_URL=https://exemple.fr` et `NUXT_PUBLIC_CONTACT_EMAIL=contact@exemple.fr`, attendus par les tests des pages publiques.
- `responsive.test.mjs` ouvre chaque page de `app/pages/` à toutes les tailles. Dans `tests/screens.mjs`, déclarer l'adresse réelle des pages à paramètre, les nouvelles pages publiques, et chaque menu, slideover ou modale à ouvrir.
