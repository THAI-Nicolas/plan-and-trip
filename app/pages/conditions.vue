<script setup lang="ts">
definePageMeta({ layout: 'public' })
</script>

<template>
  <LegalPage
    title="Conditions d'utilisation"
    description="Règles d'utilisation de plan&amp;trip, compte, contenus et plan Pro."
    updated-at="16 décembre 2026"
  >
    <LegalSection title="Service">
      <p>
        plan&amp;trip permet de préparer un voyage, seul ou en groupe.
        Créer un compte vaut accord avec ces conditions.
      </p>
      <p>
        C'est un projet étudiant.
        Le service peut changer, être interrompu ou s'arrêter.
      </p>
    </LegalSection>

    <LegalSection title="Compte">
      <p>
        Tu dois avoir au moins 15 ans, ou l'accord d'un parent.
        Garde ton mot de passe pour toi.
      </p>
    </LegalSection>

    <LegalSection title="Contenus">
      <p>
        Tes contenus restent à toi.
        Les membres de tes voyages peuvent les voir et les copier.
      </p>
      <p>
        N'ajoute rien d'illégal, de blessant ou qui porte atteinte à une autre personne.
        Un compte qui ne respecte pas cette règle peut être supprimé.
      </p>
    </LegalSection>

    <LegalSection title="Plan Pro">
      <p>
        Le paiement du plan Pro est simulé.
        Aucune carte bancaire n'est demandée et aucune somme n'est prélevée.
      </p>
    </LegalSection>

    <LegalSection title="Suppression du compte">
      <p>
        Pour supprimer ton compte, écris à <LegalContact /> depuis ton adresse d'inscription.
      </p>
      <p>
        La page <NuxtLink to="/confidentialite">Confidentialité</NuxtLink> explique ce que deviennent tes données.
      </p>
    </LegalSection>

    <LegalSection title="Responsabilité">
      <p>
        Vérifie toujours les horaires, les prix et les formalités auprès des professionnels concernés.
        Garde aussi une copie de tes informations importantes.
      </p>
      <p>
        Nous ne pouvons pas garantir que le service fonctionne sans erreur ni coupure.
      </p>
    </LegalSection>

    <LegalSection title="Droit applicable">
      <p>
        Ces conditions suivent le droit français.
      </p>
    </LegalSection>
  </LegalPage>
</template>
