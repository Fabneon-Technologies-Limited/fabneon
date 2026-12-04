<script setup lang="ts">
const { portfolio, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value.portfolio || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Client Portfolio & Live Deployments | Fabneon Technologies Limited'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'CollectionPage',
      '@id': 'https://fabneon.com/portfolio#webpage',
      name: 'Client Portfolio by Fabneon Technologies Limited',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: portfolio.value.map((item: any, idx: number) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.title,
          description: item.description,
        })),
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-purple mb-3">Our Work</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Real Client <span class="text-gradient">Projects &amp; Deployments</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Mission-critical enterprise platforms, ERPs, e-commerce engines, and government-accredited training ecosystems deployed worldwide.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="item in portfolio"
          :key="item.id"
          class="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] overflow-hidden flex flex-col justify-between hover:border-[var(--brand-teal)]/50 transition-all"
        >
          <div>
            <img :src="item.image_path" :alt="item.title" class="w-full h-48 object-cover" loading="lazy" />
            <div class="p-6">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] mb-3 inline-block">{{ item.badge }}</span>
              <h2 class="text-lg font-bold mb-2">{{ item.title }}</h2>
              <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
          <div class="px-6 pb-6 pt-3 border-t border-[var(--border-muted)] flex items-center justify-between text-xs">
            <a
              v-if="item.link && item.link.startsWith('http')"
              :href="item.link"
              target="_blank"
              rel="noopener noreferrer"
              class="font-bold text-[var(--brand-teal-light)] hover:underline"
            >
              Visit Live Project &rarr;
            </a>
            <NuxtLink v-else to="/case-studies" class="font-bold text-[var(--brand-teal-light)] hover:underline">
              Explore Architecture &rarr;
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
