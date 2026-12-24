---
paths:
  - "app/**/*.{vue,css}"
  - "app/app.config.ts"
---

# Identité visuelle

- **Polices** : **Funnel Display** pour les titres et les grands chiffres (`font-display`, déjà réglé sur `h1` à `h3`), **Funnel Sans** pour le reste (par défaut). Pas d'autre police.
- **Couleurs** : une seule gamme, `ink`, déclarée dans `main.css` et utilisée pour `primary`, `secondary` et `neutral`. Erreurs : rouge franc (`error`).

| Rôle | Couleur | Nuxt UI |
|---|---|---|
| Fond | `#FFFFFF` | fond par défaut |
| Principale (boutons, titres, texte, éléments actifs) | `#15181C` encre | `primary` |
| Texte secondaire | `#5C636D`, 6:1 sur blanc et 5,3:1 sur `#EDEFF2` | `text-muted` |
| Fond doux | `#EDEFF2`, `#F4F5F6` pour le plus clair | `bg-elevated`, `bg-muted` |
| Traits | `#E3E5E8` | `border-default` |

- **Couleurs des personnes** : bleu, jaune, vert, rose (`person-blue`, `person-yellow`…). Texte blanc sur le bleu et le vert, encre sur le jaune et le rose. Elles désignent toujours une personne, jamais un décor.
  - Une personne s'affiche avec `UiUserAvatar` : photo entourée de sa couleur, ou pastille pleine avec son initiale.
  - Dans l'application, seule la couleur de la personne connectée peut remplir une grande surface (son solde, ses messages). Les autres membres n'ont que leur pastille.
  - Sur la OnePage, les quatre couleurs peuvent remplir de grands blocs.
- **Liens** : dans une phrase, en encre et soulignés. Seuls sur leur ligne (retour), en gris, sans soulignement.
- **Boutons** : arrondis en entier, texte en `font-semibold`. Champs : 9 px d'arrondi. Cartes : 12 px. Réglés dans le thème.
- **Titres** : un seul `h1` par page. `h1` pour la page, `h2` pour une section, `h3` pour une carte ou une étape. Tailles réglées dans `main.css`. Sur la OnePage seulement, `h1` en `text-hero` et `h2` en `text-section`.
- **Texte** : `text-base` (16 px), secondaire en `text-sm` (14 px). Rien sous 12 px.
- **Espacements** : échelle Tailwind, pas de valeur arbitraire, sauf les colonnes d'une grille, en `rem`.
  - Largeur et marges de page : `UContainer` (20 px sur mobile dans l'application, 24 px sur les pages publiques avec `px-6`). L'en-tête, le pied de page et les blocs de la OnePage prennent toute la largeur (`px-6 lg:px-10`).
  - Haut et bas de page : `py-6 sm:py-8`. Entre sections : `gap-8`. Entre cartes : `gap-4 sm:gap-6`. Dans un groupe : `gap-1` à `gap-3`.
- **Logo** : `UiLogo`, le mot `plan&trip` en Plus Jakarta Sans Bold, d'une seule couleur, encre sur fond clair et blanc sur fond foncé. Un symbole est en cours de recherche. Favicon provisoire : l'esperluette.
