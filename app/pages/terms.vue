<script setup lang="ts">
const { content } = useSiteData()
const legal = computed(() => content.value.legal || {})
useFabneonSeo({
  title: 'Terms & Conditions | Fabneon Technologies Limited',
  description: 'Review the Terms and Conditions governing software licensing, custom enterprise engineering, and SLA engagements with Fabneon Technologies Limited.',
})
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container max-w-4xl">
      <h1 class="text-3xl sm:text-4xl font-extrabold mb-6">{{ legal.terms_title || 'Terms & Conditions — Fabneon Technologies Limited' }}</h1>
      <div class="prose prose-invert max-w-none text-sm sm:text-base text-[var(--text-secondary)] space-y-4" v-html="legal.terms_body"></div>
    </div>
  </div>
</template>
