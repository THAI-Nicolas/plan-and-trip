<script setup lang="ts">
useHead({ title: 'Profil' })

const { data: profile, error, updateProfile } = useProfile()
</script>

<template>
  <div>
    <h1>Profil</h1>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Ton profil ne s'affiche pas. Recharge la page."
      class="mt-6"
    />
    <div
      v-else-if="profile"
      class="divide-y divide-default"
    >
      <UiFormSection title="Informations">
        <ProfileInfoForm
          :profile="profile"
          :save="updateProfile"
        />
      </UiFormSection>
    </div>
  </div>
</template>
