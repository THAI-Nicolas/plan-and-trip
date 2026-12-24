<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { contactEmail } = useRuntimeConfig().public

const publisher = [
  { label: 'Nom', value: PUBLISHER.name },
  { label: 'Nom commercial', value: PUBLISHER.tradeName },
  { label: 'Forme juridique', value: PUBLISHER.legalForm },
  { label: 'Adresse', value: PUBLISHER.address },
  { label: 'Numéro RNE', value: PUBLISHER.rne },
  { label: 'SIRET', value: PUBLISHER.siret },
  { label: 'E-mail', value: contactEmail, to: `mailto:${contactEmail}` },
  { label: 'Téléphone', value: PUBLISHER.phone, to: PUBLISHER.phoneLink },
  { label: 'Directeur de la publication', value: PUBLISHER.name }
]

const host = [
  { label: 'Nom', value: HOST.name },
  { label: 'Adresse', value: HOST.address },
  { label: 'Immatriculation', value: HOST.registration },
  { label: 'Téléphone', value: HOST.phone, to: HOST.phoneLink }
]
</script>

<template>
  <LegalPage
    title="Mentions légales"
    description="Éditeur, hébergeur et crédits du site plan&amp;trip."
    updated-at="24 décembre 2026"
  >
    <LegalSection title="Éditeur">
      <LegalDetails :items="publisher" />
      <p>
        plan&amp;trip est aussi présenté dans le cadre du BUT MMI.
        Rien n'y est vendu.
      </p>
    </LegalSection>

    <LegalSection title="Hébergeur">
      <LegalDetails :items="host" />
    </LegalSection>

    <LegalSection title="Propriété intellectuelle">
      <p>
        Le nom, le logo, les textes et le code du site appartiennent à {{ PUBLISHER.name }}.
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

    <LegalSection title="Lieux">
      <p>
        La recherche de lieux utilise les données des <a href="https://www.openstreetmap.org/copyright">contributeurs d'OpenStreetMap</a>, sous licence ODbL.
      </p>
    </LegalSection>
  </LegalPage>
</template>
