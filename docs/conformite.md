# Conformité

> Ce que le site enregistre vraiment, et ce qui le prouve. Base des pages `/mentions-legales`, `/confidentialite` et `/conditions`.
> Relevé du 24 décembre 2026. Ce document ne remplace pas l'avis d'un juriste.

## Éditeur

Nicolas Thai, entrepreneur individuel, nom commercial Studio PadTay. Les informations sont dans `app/utils/legal.ts`. Le site ne vend rien, le paiement du plan Pro est simulé.

## Données

| Donnée | Usage | Durée | Vérifié dans |
|---|---|---|---|
| Compte et profil | Faire fonctionner le compte | Jusqu'à la suppression du compte | `server/db/migrations/001_init.sql` |
| Voyages et leur contenu | Faire fonctionner le service | Jusqu'à la suppression du voyage ou du compte | idem |
| Photo de profil | Reconnaître un membre | Jusqu'à son remplacement ou sa suppression | `server/utils/uploads.ts` |
| Adresse IP, blocage des connexions | Bloquer les essais trop nombreux | 1 heure au plus, en mémoire | `server/utils/rateLimit.ts` |
| Adresse IP, pages ouvertes et lieux cherchés, journaux Nginx | Pannes et attaques | 14 fichiers, un par jour | Réglage du serveur |
| Texte des recherches de lieux et lieux trouvés, sans lien avec un compte | Moins de demandes à Photon | 30 jours, effacés à la recherche suivante | `server/utils/geocode.ts` |
| Sauvegardes de la base et des photos | Réparer après une panne | 14 jours, effacées chaque nuit | Script de sauvegarde du serveur |
| E-mail envoyé au contact | Répondre | Aucune règle pour l'instant | À fixer |

- **Cookie** : un seul, la session de 30 jours (`nuxt.config.ts`). Indispensable, donc sans bandeau.
- **Stockage du navigateur** : `accueil-vu`, effacé avec l'onglet (`app/assets/js/loader.js`).

## Services externes

| Service | Rôle | Ce qu'il reçoit | Pays |
|---|---|---|---|
| OVHcloud | Hébergement | Toutes les données du site | Société française. Emplacement du serveur à confirmer |
| Infomaniak | Messagerie de contact | Les e-mails envoyés au contact | Suisse, protection reconnue par la Commission européenne |
| Photon, de komoot GmbH | Recherche de lieux | Le texte cherché, envoyé par notre serveur. Ni compte, ni adresse IP du visiteur | Société allemande. Emplacement du serveur non publié |

## À corriger

- [ ] Supprimer son compte depuis le profil (phase 5). En attendant, par e-mail.
- [ ] Récupérer ses données dans un fichier. En attendant, par e-mail.
- [ ] Comptes inactifs : choisir une durée et l'appliquer. Deux ans est jugé raisonnable par la CNIL, à revérifier.
- [ ] E-mails de contact : choisir une durée et l'appliquer.

## Quand mettre à jour

Nouveau service (carte OpenStreetMap, qui recevra l'adresse IP), nouvelle donnée (position des membres), première vente, ou changement de durée sur le serveur.

## Sources

- [Conditions de Photon](https://photon.komoot.io), gratuit pour un usage raisonnable, sans garantie. Pour un usage intensif, komoot demande d'installer son propre serveur (`NUXT_PHOTON_URL`)
- [Licence d'OpenStreetMap](https://www.openstreetmap.org/copyright), source à citer
- [Mentions obligatoires sur un site](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), fiche vérifiée par l'administration le 13 octobre 2026
- [Transferts de données hors de l'Union européenne](https://www.cnil.fr/fr/transferts-de-donnees-hors-ue-le-cadre-general-prevu-par-le-rgpd), CNIL
