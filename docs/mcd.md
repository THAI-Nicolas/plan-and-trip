# MCD — plan&trip

Modèle conceptuel de données de l'application, selon la méthode Merise.
Les données purement techniques (numéros de version pour les modifications simultanées, gestion des sessions, cache de géocodage) ne figurent pas dans le MCD : elles n'apparaissent que dans le schéma SQL.

---

## 1. Entités

L'identifiant de chaque entité est en **gras**.

**UTILISATEUR** (**id_utilisateur**, email, mot_de_passe_hache, nom_affiche, biographie, destinations_preferees, transport_prefere, style_voyage, avatar, couleur, plan, plan_periodicite, plan_depuis, cree_le, modifie_le, supprime_le)

**VOYAGE** (**id_voyage**, nom, description, couverture, cree_le, modifie_le)

**MEMBRE** (role, rejoint_le, plafond_budget, partage_position, derniere_latitude, derniere_longitude, derniere_position_le, statut_trajet, statut_modifie_le)
Identifiant relatif : un membre est identifié par son UTILISATEUR et son VOYAGE.

**INVITATION** (**id_invitation**, code, role, expire_le, revoquee_le, cree_le)

**ETAPE** (**id_etape**, position, lieu, pays, latitude, longitude, fuseau_horaire, arrivee_le, depart_le, heure_arrivee_connue, heure_depart_connue, notes, cree_le, modifie_le)

**TRANSPORT** (**id_transport**, type, depart_le, arrivee_le, reference, notes, cree_le, modifie_le)

**ACTIVITE** (**id_activite**, nom, categorie, debut_le, fin_le, adresse, notes, cree_le, modifie_le)

**DEPENSE** (**id_depense**, libelle, montant, devise, categorie, sous_categorie, cochee, reference_reservation, adresse, notes, depense_le, cree_le, modifie_le)

**DEPENSE_PARTAGEE** (**id_depense_partagee**, libelle, montant, devise, categorie, depense_le, cree_le, modifie_le)

**TODO** (**id_todo**, contenu, visibilite, faite_le, cree_le, modifie_le)

**MESSAGE** (**id_message**, contenu, envoye_le)

**Valeurs possibles**

| Propriété | Valeurs |
|---|---|
| plan | gratuit, pro |
| plan_periodicite | mensuelle, annuelle |
| role (MEMBRE) | propriétaire, éditeur, lecteur |
| role (INVITATION) | éditeur, lecteur |
| statut_trajet | aucun, en route, arrivé |
| type (TRANSPORT), transport_prefere | avion, train, bus, ferry, taxi, voiture, autre |
| categorie (ACTIVITE) | culture, aventure, détente |
| categorie (DEPENSE, DEPENSE_PARTAGEE) | transport, visa, assurance, équipement, hébergement, repas, activité |
| sous_categorie (DEPENSE) | transport : avion, train, bus, ferry, taxi, voiture (location et carburant), autre ; équipement : achat, à emporter, location ; activité : tournée, musée, attraction ; autres catégories : aucune |
| visibilite (TODO) | privé, partagé |
| devise | euro |
| destinations_preferees, style_voyage | texte libre |
| couverture (VOYAGE) | nom d'une image de la galerie fournie avec l'application |

Les montants sont exprimés en centimes d'euro.

---

## 2. Associations

Cardinalités notées `(min,max)` du côté de chaque entité. `(1,1) R` marque le lien qui identifie une entité à identifiant relatif.

| Association | Entité et cardinalité | Entité et cardinalité | Attribut |
|---|---|---|---|
| PARTICIPER | MEMBRE (1,1) R | UTILISATEUR (0,n) | |
| REGROUPER | MEMBRE (1,1) R | VOYAGE (1,n) | |
| ETRE_COPIE_DE | VOYAGE copie (0,1) | VOYAGE d'origine (0,n) | |
| OUVRIR | INVITATION (1,1) | VOYAGE (0,n) | |
| EMETTRE | INVITATION (1,1) | UTILISATEUR (0,n) | |
| COMPOSER | ETAPE (1,1) | VOYAGE (0,n) | |
| PARTIR_DE | TRANSPORT (1,1) | ETAPE (0,n) | |
| ARRIVER_A | TRANSPORT (0,1) | ETAPE (0,n) | |
| SE_DEROULER | ACTIVITE (1,1) | ETAPE (0,n) | |
| VISER | MEMBRE (0,1) | ETAPE (0,n) | |
| ENGAGER | DEPENSE (1,1) | MEMBRE (0,n) | |
| CONCERNER_ETAPE | DEPENSE (0,1) | ETAPE (0,n) | |
| CONCERNER_TRANSPORT | DEPENSE (0,1) | TRANSPORT (0,n) | |
| CONCERNER_ACTIVITE | DEPENSE (0,1) | ACTIVITE (0,n) | |
| AVANCER | DEPENSE_PARTAGEE (1,1) | UTILISATEUR (0,n) | |
| RELEVER_DE | DEPENSE_PARTAGEE (1,1) | VOYAGE (0,n) | |
| PARTAGER | DEPENSE_PARTAGEE (1,n) | UTILISATEUR (0,n) | part |
| REDIGER | TODO (1,1) | UTILISATEUR (0,n) | |
| FIGURER_DANS | TODO (1,1) | VOYAGE (0,n) | |
| COCHER | TODO (0,1) | UTILISATEUR (0,n) | |
| ECRIRE | MESSAGE (1,1) | UTILISATEUR (0,n) | |
| PUBLIER_DANS | MESSAGE (1,1) | VOYAGE (0,n) | |

**Contraintes entre associations**
- **Exclusion** entre CONCERNER_ETAPE, CONCERNER_TRANSPORT et CONCERNER_ACTIVITE : une dépense participe à une seule de ces associations au plus.
- **Inclusion** : l'étape d'arrivée d'un transport (ARRIVER_A) appartient au même voyage que son étape de départ (PARTIR_DE).
- **Inclusion** : l'étape visée par un membre (VISER) appartient au voyage de ce membre.
- **Inclusion** : l'élément concerné par une dépense (étape, transport ou activité) appartient au voyage du membre qui l'engage.
- **Inclusion** : le payeur (AVANCER) et les participants (PARTAGER) d'une dépense partagée sont membres du voyage (RELEVER_DE) au moment de l'enregistrement.
- **Inclusion** : l'auteur d'un todo (REDIGER), la personne qui le coche (COCHER), l'auteur d'un message (ECRIRE) et le créateur d'une invitation (EMETTRE) sont membres du voyage concerné au moment de l'action.

---

## 3. Règles de gestion

**Comptes**
- **RG01** Une adresse e-mail ne peut appartenir qu'à un seul compte actif.
- **RG02** Un utilisateur a un plan, gratuit ou pro. Le plan pro a une périodicité (mensuelle ou annuelle) et une date de début.
- **RG35** Un utilisateur a une couleur : bleu, jaune, vert ou rose. Deux utilisateurs peuvent avoir la même. Elle est gardée après l'anonymisation, car elle n'identifie personne.
- **RG03** Un utilisateur qui supprime son compte n'est pas effacé : il est anonymisé (nom « Utilisateur supprimé », e-mail, mot de passe, biographie, préférences et avatar effacés). Son e-mail redevient disponible.
- **RG04** Changer de mot de passe ou supprimer son compte déconnecte toutes ses sessions.

**Voyages et membres**
- **RG05** Un voyage a au moins un membre. Un utilisateur peut être membre de zéro ou plusieurs voyages, et au plus une fois du même voyage à un instant donné. Un membre parti ou exclu peut revenir avec une nouvelle invitation.
- **RG06** Chaque membre a un seul rôle : propriétaire, éditeur ou lecteur. Un voyage a exactement un propriétaire.
- **RG07** Le propriétaire peut transférer la propriété à un autre membre. L'ancien propriétaire devient alors éditeur. S'il quitte le voyage ou supprime son compte, le plus ancien éditeur devient propriétaire, à défaut le plus ancien lecteur. S'il ne reste aucun membre, le voyage est supprimé.
- **RG08** Les dates d'un voyage ne sont pas saisies : elles sont déduites de ses étapes (première arrivée, dernier départ).
- **RG09** Seul le propriétaire peut supprimer un voyage. La suppression d'un voyage entraîne celle de tout son contenu : membres, invitations, étapes, transports, activités, dépenses, todos et messages.
- **RG10** Un voyage peut être la copie d'au plus un autre voyage, jamais de lui-même. Un voyage peut être copié plusieurs fois. Si le voyage d'origine est supprimé, la copie est conservée.
- **RG34** Un voyage a une image de couverture, choisie dans la galerie de l'application. Sans choix, une image par défaut est utilisée. Une copie garde la couverture du voyage d'origine.
- **RG11** Quand un membre quitte un voyage ou en est exclu, ses données privées liées à ce voyage sont supprimées : dépenses personnelles, plafond de budget, todos privés, position et statut. Ses messages, ses todos partagés et ses dépenses partagées sont conservés.

**Plans**
- **RG12** Les limites d'un voyage dépendent du plan de son propriétaire.
- **RG13** Un utilisateur au plan gratuit peut être propriétaire d'au plus 3 voyages, copies comprises. Un voyage dont le propriétaire est au plan gratuit compte au plus 5 membres, propriétaire compris. Le plan pro n'a pas de limite. La carte temps réel (positions et statuts de trajet) n'est disponible que dans les voyages dont le propriétaire est au plan pro.
- **RG14** Un passage au plan gratuit ou un transfert vers un propriétaire au plan gratuit ne supprime aucune donnée : seuls les nouveaux ajouts au-delà des limites sont refusés.

**Invitations**
- **RG15** Une invitation concerne un seul voyage et est créée par un seul utilisateur. Elle a un code unique, un rôle (éditeur ou lecteur), une date d'expiration postérieure à sa création, et peut être révoquée.
- **RG16** Quand le créateur d'une invitation quitte le voyage, en est exclu ou devient lecteur, ses invitations encore valides sont révoquées.

**Itinéraire**
- **RG17** Une étape appartient à un seul voyage. Un voyage a zéro ou plusieurs étapes, chacune avec une position unique dans le voyage.
- **RG18** Les dates d'arrivée et de départ d'une étape sont facultatives. Si les deux sont renseignées, le départ est après l'arrivée. L'heure est facultative : sans elle, l'arrivée compte dès le début du jour et le départ jusqu'à sa fin.
- **RG19** Un transport part d'une seule étape et arrive à zéro ou une étape. Sans étape d'arrivée, c'est un transport local. L'étape d'arrivée est différente de l'étape de départ et appartient au même voyage. Si ses deux horaires sont renseignés, l'arrivée est après le départ.
- **RG20** Une activité se déroule dans une seule étape. Si ses deux horaires sont renseignés, la fin est après le début.
- **RG21** La suppression d'une étape entraîne celle de ses activités et des transports qui partent d'elle ou y arrivent.

**Budget**
- **RG22** Une dépense personnelle appartient à un seul membre et n'est visible que par lui.
- **RG23** Une dépense personnelle peut concerner au plus un élément de l'itinéraire du même voyage : une étape, un transport ou une activité. Si cet élément est supprimé, la dépense est conservée.
- **RG24** Une dépense partagée est avancée par un seul utilisateur, relève d'un seul voyage et est partagée entre un ou plusieurs participants. Le payeur peut faire partie des participants ou non.
- **RG25** Chaque participant a une part. La somme des parts est égale au montant de la dépense.
- **RG26** Une dépense partagée n'est visible que par son payeur et ses participants. Seul le payeur peut la modifier ou la supprimer.
- **RG27** Les montants sont exprimés en euros. Une dépense personnelle peut valoir 0 € (affaires à emporter) ; une dépense partagée a un montant strictement positif, comme un plafond.

**Notes et messages**
- **RG28** Un todo est rédigé par un seul utilisateur dans un seul voyage. Un todo privé n'est visible que par son auteur ; un todo partagé est visible par tous les membres.
- **RG29** Un todo coché indique qui l'a coché et quand. Un todo décoché n'a ni l'un ni l'autre.
- **RG30** Un message est écrit par un seul utilisateur dans un seul voyage et est visible par tous les membres.

**Carte et temps réel**
- **RG31** Un membre n'a une position que s'il a accepté de la partager pour ce voyage. Seule la dernière position connue est conservée.
- **RG32** Un membre a un statut de trajet : aucun, en route ou arrivé. En route ou arrivé, le statut vise une étape du même voyage ; sans statut, il ne vise aucune étape.
- **RG33** Les positions sont effacées à la fin du voyage, ou quand elles ont plus de 30 jours.
