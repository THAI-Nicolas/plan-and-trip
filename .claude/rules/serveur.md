---
paths:
  - "server/**"
  - "shared/**"
  - "scripts/**"
---

# Serveur et base de données

## Routes

- Une route par fichier (`trips/[id].patch.ts`), dans cet ordre : 1) `requireUser`, 2) `requireTripAccess`, avec l'action si un rôle est exigé, 3) `readValidBody`, 4) SQL, 5) réponse, ou `sendNoContent` s'il n'y a rien à renvoyer.
- Le SQL et les règles vont dans `server/utils/<entité>.ts`, la route reste courte.
- Droits de chaque rôle : une seule matrice, `shared/utils/permissions.ts`.
- Erreurs : `createError({ statusCode, message })`, message en français lisible par l'utilisateur.
- Service externe : appelé par le serveur, avec une limite de tentatives (`reserveAttempt`).

## SQL

- Toujours avec le template `sql`, paramétré. Jamais de concaténation.
- Tables et colonnes en `snake_case`, tables au pluriel. Le pilote convertit les colonnes en `camelCase` (`created_at` devient `createdAt`).
- Les migrations tournent pendant que l'ancienne version est encore en ligne : elles restent compatibles avec elle.
- La base garantit que les éléments liés (transport, activité, dépense, étape visée) sont dans le même voyage. L'API vérifie elle-même que l'auteur, le payeur et les participants sont membres du voyage.

## Points d'attention

- **Transfert de propriété** : rétrograder l'ancien propriétaire **avant** de promouvoir le nouveau (index unique « un propriétaire par voyage »).
- **Départ ou exclusion** : révoquer ses invitations actives, supprimer ses todos privés, puis la ligne `trip_members` (ses dépenses personnelles partent en cascade). Dernier membre parti : supprimer le voyage dans la même transaction.
- **Suppression d'étape** : remettre à `none` les statuts qui la visent, puis supprimer (transports et activités partent en cascade). Sinon la base refuse.
- **Réordonner les étapes** : toutes les positions dans une seule transaction (contrainte unique différée).
- **Copie figée** : table de correspondance entre anciens et nouveaux identifiants d'étapes, pour relier transports, activités et dépenses copiés.
- **Dépense partagée** : montant et parts écrits dans la même transaction. Somme des parts = montant. Reste de l'arrondi au payeur s'il participe, sinon au premier participant.
- **Limites du plan** : verrouiller la ligne concernée (`SELECT … FOR UPDATE`) avant de compter, contre deux ajouts simultanés.
- **Positions** : effacées à la fin du voyage ou après 30 jours (tâche planifiée ou purge à la lecture, à décider en phase 6).
