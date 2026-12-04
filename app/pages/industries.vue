<script setup lang="ts">
const { industries, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value.industries || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Industries Served | Pharmacy, E-Commerce, Manufacturing & EdTech | Fabneon'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'CollectionPage',
      '@id': 'https://fabneon.com/industries#webpage',
      name: 'Industries Served by Fabneon Technologies Limited',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: industries.value.map((ind: any, idx: number) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: ind.title,
          description: ind.description || ind.summary,
        })),
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-purple mb-3">Industry Verticals</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Tailored Software &amp; AI For <span class="text-gradient">Your Industry</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Domain-engineered enterprise software and applied AI automation solving high-cost bottlenecks across Bangladesh and global markets.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UiBorderGlow
          v-for="ind in industries"
          :key="ind.id"
          className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div>
            <h2 class="text-xl font-extrabold mb-2">{{ ind.title }}</h2>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{{ ind.description }}</p>

            <div class="mb-4">
              <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-teal-light)] mb-2 font-mono">Software Infrastructure</div>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="(cap, idx) in ind.capabilities" :key="idx" class="px-2 py-0.5 rounded text-[11px] bg-[var(--bg-primary)] border border-[var(--border-muted)]">{{ cap }}</span>
              </div>
            </div>

            <div class="mb-6">
              <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-purple-light)] mb-2 font-mono">Applied AI Automation</div>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="(aiCap, idx) in ind.ai_capabilities" :key="idx" class="px-2 py-0.5 rounded text-[11px] bg-[var(--brand-purple)]/15 border border-[var(--brand-purple)]/25">{{ aiCap }}</span>
              </div>
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--border-muted)]">
            <div class="text-[11px] text-[var(--text-muted)] mb-1">Measurable ROI:</div>
            <div class="text-xs font-semibold text-[var(--brand-gold)] mb-3">{{ ind.metrics }}</div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-[var(--text-muted)] font-mono text-[11px]">{{ ind.real_world_project }}</span>
              <NuxtLink to="/contact" class="font-bold text-[var(--brand-teal-light)] hover:underline">Inquire &rarr;</NuxtLink>
            </div>
          </div>
        </UiBorderGlow>
      </div>
    </div>
  </div>
</template>
