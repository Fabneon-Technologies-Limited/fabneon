<script setup lang="ts">
const colorMode = useColorMode()

watchEffect(() => {
  if (import.meta.client) {
    document.documentElement.setAttribute('data-theme', colorMode.value || 'dark')
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
