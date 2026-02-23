<script setup>
useHead({
  meta: [
    { name: 'referrer', content: 'no-referrer' }
  ]
})
</script>

<template>
  <v-app>
    <div>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </v-app>
</template>