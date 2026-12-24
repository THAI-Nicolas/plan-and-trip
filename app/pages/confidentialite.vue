<script setup lang="ts">
definePageMeta({ layout: 'public' })
</script>

<template>
  <LegalPage
    title="Confidentialité"
    description="Données enregistrées par plan&amp;trip, durée de conservation et droits sur tes données."
    updated-at="24 décembre 2026"
  >
    <LegalSection title="Responsable de tes données">
      <p>
        {{ PUBLISHER.name }} ({{ PUBLISHER.tradeName }}), éditeur de plan&amp;trip, est responsable de tes données.
        Pour toute question, écris à <LegalContact />.
      </p>
    </LegalSection>

    <LegalSection title="Données enregistrées">
      <ul>
        <li>Ton nom affiché et ton adresse e-mail</li>
        <li>Ton mot de passe, sous une forme chiffrée que personne ne peut lire</li>
        <li>Les informations facultatives de ton profil, comme ta photo ou tes préférences de voyage</li>
        <li>Tes voyages et tout ce que tu y ajoutes</li>
        <li>Ton adresse IP, les pages ouvertes et les lieux cherchés, dans les journaux du serveur</li>
      </ul>
    </LegalSection>

    <LegalSection title="Utilisation">
      <p>
        Ces données servent à faire fonctionner ton compte et tes voyages, selon les conditions d'utilisation.
        Elles ne sont ni vendues, ni utilisées pour de la publicité.
      </p>
      <p>
        Ton adresse IP sert à bloquer les tentatives de connexion trop nombreuses.
        Les journaux du serveur aident à trouver les pannes et les attaques.
        Ils protègent les comptes, dans l'intérêt de tous.
      </p>
    </LegalSection>

    <LegalSection title="Accès à tes données">
      <p>
        Les membres d'un voyage voient son contenu, ton nom et ta photo.
        Tes dépenses personnelles et tes tâches restent visibles par toi seul.
        Ton lien d'invitation montre ton nom, celui du voyage et le nombre de membres.
        Il faut un compte pour l'ouvrir.
      </p>
      <p>
        Les données sont stockées chez <NuxtLink to="/mentions-legales">notre hébergeur</NuxtLink>.
      </p>
      <p>
        Quand tu cherches un lieu, notre serveur envoie le texte tapé à Photon.
        Ce service appartient à komoot, une société allemande.
        Il ne reçoit ni ton nom, ni ton e-mail, ni ton adresse IP.
      </p>
      <p>
        Si tu nous écris, ton message passe par notre messagerie, Infomaniak, en Suisse.
        La Commission européenne reconnaît que ce pays protège bien les données.
      </p>
    </LegalSection>

    <LegalSection title="Durée de conservation">
      <p>
        Les données de ton compte sont gardées jusqu'à sa suppression.
        Une copie de sauvegarde est faite chaque nuit, puis effacée après environ deux semaines.
        Une donnée supprimée peut donc y rester jusque-là.
      </p>
      <p>
        Le blocage des connexions oublie ton adresse IP après une heure au plus.
        Les journaux du serveur sont effacés après environ deux semaines.
      </p>
      <p>
        Les lieux trouvés sont gardés environ 30 jours pour accélérer les recherches suivantes.
        Ils ne sont pas reliés à ton compte.
      </p>
      <p>
        Après la suppression, tes dépenses partagées et tes messages restent visibles sans ton nom.
        Les comptes des autres membres restent ainsi justes.
      </p>
    </LegalSection>

    <LegalSection title="Tes droits">
      <p>
        Tu peux consulter, corriger, récupérer ou supprimer tes données.
        Tu peux aussi t'opposer à leur utilisation ou la limiter.
      </p>
      <p>
        Ton profil se modifie dans ton compte.
        Pour le reste, écris à <LegalContact />, la réponse arrive sous un mois.
      </p>
      <p>
        Si la réponse ne te convient pas, tu peux <a href="https://www.cnil.fr/fr/plaintes">adresser une plainte à la CNIL</a>.
      </p>
    </LegalSection>

    <LegalSection title="Cookie">
      <p>
        Un seul cookie est utilisé, pour garder ta connexion ouverte pendant 30 jours.
        Il est indispensable, donc ton accord n'est pas demandé.
      </p>
      <p>
        Ton navigateur retient aussi que tu as déjà vu l'accueil, jusqu'à la fermeture de l'onglet.
      </p>
    </LegalSection>
  </LegalPage>
</template>
