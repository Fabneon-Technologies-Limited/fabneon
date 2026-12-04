<script setup lang="ts">
const { content } = useSiteData()
const legal = computed(() => content.value.legal || {})
useFabneonSeo({
  title: 'Privacy Policy | Fabneon Technologies Limited',
  description: 'Read the Privacy Policy of Fabneon Technologies Limited detailing how client inquiry data, enterprise records, and analytics are protected.',
})
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container max-w-4xl">
      <h1 class="text-3xl sm:text-4xl font-extrabold mb-6">{{ legal.privacy_title || 'Privacy Policy — Fabneon Technologies Limited' }}</h1>
      <div class="prose prose-invert max-w-none text-sm sm:text-base text-[var(--text-secondary)] space-y-4" v-html="legal.privacy_body"></div>
    </div>
  </div>
</template>
