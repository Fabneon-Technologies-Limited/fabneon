<script setup lang="ts">
const route = useRoute()
await navigateTo(`/case-studies/${route.params.slug}`, { redirectCode: 301 })
</script>
<template><div /></template>
