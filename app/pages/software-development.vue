<script setup lang="ts">
const { softwareServices, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value['software-development'] || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Custom Enterprise Software Development | Fabneon Technologies Limited'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'Service',
      '@id': 'https://fabneon.com/software-development#service',
      name: 'Custom Enterprise Software Development & Cloud ERP Engineering',
      provider: { '@id': 'https://fabneon.com/#corporation' },
      areaServed: ['Rajshahi', 'Dhaka', 'Bangladesh', 'Worldwide'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Engineering Services',
        itemListElement: softwareServices.value.map((svc: any) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: svc.title,
            description: svc.description || svc.summary,
          },
        })),
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Software Development', path: '/software-development' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-3">Enterprise Engineering</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Full-Lifecycle <span class="text-gradient">Software Development</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Empowering Businesses Through Intelligent Software and AI Innovation. Resilient architectures built for sub-second speed and 99.98% uptime.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <UiBorderGlow
          v-for="svc in softwareServices"
          :key="svc.id"
          className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] mb-3 inline-block">{{ svc.badge }}</span>
            <h2 class="text-xl font-extrabold mb-2">{{ svc.title }}</h2>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-5 leading-relaxed">{{ svc.description }}</p>
            <div class="space-y-2 mb-6">
              <div v-for="(cap, idx) in svc.capabilities" :key="idx" class="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                <span class="text-emerald-400 font-bold">✓</span>
                <span>{{ cap }}</span>
              </div>
            </div>
          </div>
          <div class="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs">
            <span class="font-mono text-[var(--text-muted)]">SLA: 99.98%</span>
            <NuxtLink to="/contact" class="font-bold text-[var(--brand-teal-light)] hover:underline">Get Quote &rarr;</NuxtLink>
          </div>
        </UiBorderGlow>
      </div>
    </div>
  </div>
</template>
