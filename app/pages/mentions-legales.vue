<script setup lang="ts">
definePageMeta({ layout: 'public' })
</script>

<template>
  <LegalPage
    title="Mentions légales"
    description="Éditeur, hébergeur et crédits photo du site plan&amp;trip."
    updated-at="16 décembre 2026"
  >
    <LegalSection title="Éditeur">
      <p>
        Le site plan&amp;trip est édité par Nicolas Thaï, étudiant en BUT MMI.
        Nicolas Thaï est aussi responsable de la publication.
      </p>
      <p>
        C'est un projet étudiant, sans activité commerciale.
      </p>
    </LegalSection>

    <LegalSection title="Contact">
      <p>
        Pour toute question, écris à <LegalContact />.
      </p>
    </LegalSection>

    <LegalSection title="Hébergeur">
      <p>
        Le site est hébergé par <a href="https://www.ovhcloud.com/fr/">OVHcloud</a>.
      </p>
      <address class="not-italic">
        OVH SAS<br>
        2 rue Kellermann, 59100 Roubaix, France<br>
        RCS Lille Métropole 424 761 419
      </address>
    </LegalSection>

    <LegalSection title="Propriété intellectuelle">
      <p>
        Le nom, le logo, les textes et le code du site appartiennent à leur auteur.
        Demande son accord avant de les réutiliser.
      </p>
      <p>
        Les contenus que tu ajoutes à tes voyages restent à toi.
      </p>
    </LegalSection>

    <LegalSection title="Photos">
      <p
        v-for="credit in PHOTO_CREDITS"
        :key="credit.place"
      >
        Photo de {{ credit.place }} recadrée, par <a :href="credit.source">{{ credit.author }}</a>,
        licence <a :href="credit.license">CC BY-SA 4.0</a>.
      </p>
      <p>
        Les autres photos sont libres de droits.
      </p>
    </LegalSection>
  </LegalPage>
</template>
