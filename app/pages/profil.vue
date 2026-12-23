<script setup lang="ts">
useHead({ title: 'Profil' })

const { data: profile, error, updateProfile, changeEmail, changePassword, changeAvatar, removeAvatar, changeColor } = useProfile()
const { data: user, error: userError } = useCurrentUser()
</script>

<template>
  <div>
    <h1>Profil</h1>

    <UAlert
      v-if="error || userError"
      color="error"
      variant="subtle"
      role="alert"
      title="Ton profil ne s'affiche pas. Recharge la page."
      class="mt-6"
    />
    <div
      v-else-if="profile && user"
      class="divide-y divide-default"
    >
      <ProfileAvatar
        :user="user"
        :save="changeAvatar"
        :remove="removeAvatar"
      />
      <ProfileColor
        :user="user"
        :save="changeColor"
      />
      <ProfileInfoForm
        :profile="profile"
        :save="updateProfile"
      />
      <ProfileEmailForm
        :email="user.email"
        :save="changeEmail"
      />
      <ProfilePasswordForm
        :email="user.email"
        :save="changePassword"
      />
    </div>
  </div>
</template>
