<script setup lang="ts">
const { caseStudies, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value['case-studies'] || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Enterprise Case Studies & Measurable Results | Fabneon Technologies Limited'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'CollectionPage',
      '@id': 'https://fabneon.com/case-studies#webpage',
      name: 'Enterprise Case Studies by Fabneon Technologies Limited',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: caseStudies.value.map((cs: any, idx: number) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: cs.title,
          url: `https://fabneon.com/case-studies/${cs.slug}`,
        })),
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/case-studies' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-3">Case Studies</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Verified Deployments &amp; <span class="text-gradient">Measurable Results</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Architecture blueprints, solved commercial problems, and real production ROI across EdTech, Healthcare, Repair Labs, and E-Commerce.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div
          v-for="cs in caseStudies"
          :key="cs.slug"
          class="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] overflow-hidden flex flex-col justify-between shadow-xl hover:border-[var(--brand-teal)]/50 transition-all"
        >
          <div>
            <img :src="cs.image_path" :alt="cs.title" class="w-full h-56 object-cover" loading="lazy" />
            <div class="p-6 sm:p-8">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)]">{{ cs.badge }}</span>
                <span class="text-xs font-mono text-[var(--text-muted)]">{{ cs.year_range }}</span>
              </div>
              <h2 class="text-2xl font-extrabold mb-1">{{ cs.title }}</h2>
              <p class="text-xs font-semibold text-[var(--brand-purple-light)] mb-3">{{ cs.subtitle }}</p>
              <p class="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{{ cs.short_desc }}</p>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                <div v-for="(stat, idx) in (cs.key_stats || []).slice(0, 4)" :key="idx" class="p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-center">
                  <div class="text-base font-extrabold text-[var(--text-primary)]">{{ stat.value }}</div>
                  <div class="text-[10px] text-[var(--text-muted)] leading-tight">{{ stat.label }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="px-6 sm:px-8 pb-6 sm:pb-8 flex flex-wrap gap-3">
            <NuxtLink :to="`/case-studies/${cs.slug}`" class="btn btn-primary flex-1 text-xs py-3 justify-center">
              Read Full Case Study &rarr;
            </NuxtLink>
            <a v-if="cs.live_url && cs.live_url.startsWith('http')" :href="cs.live_url" target="_blank" rel="noopener noreferrer" class="btn btn-secondary text-xs py-3 px-4">
              Visit Site
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
