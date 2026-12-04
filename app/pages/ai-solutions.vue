<script setup lang="ts">
const { aiSolutions, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value['ai-solutions'] || {})
const selected = ref<any>(null)
const activeSol = computed(() => selected.value || aiSolutions.value[0] || null)

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Applied AI Solutions | Chatbots, Business Automation, AI ERP & OCR | Fabneon'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'Service',
      '@id': 'https://fabneon.com/ai-solutions#service',
      name: 'Applied AI Solutions (Chatbots, RPA, AI ERP, OCR & Analytics)',
      provider: { '@id': 'https://fabneon.com/#corporation' },
      areaServed: ['Rajshahi', 'Dhaka', 'Bangladesh', 'Worldwide'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Applied Artificial Intelligence Capabilities',
        itemListElement: aiSolutions.value.map((sol: any) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: sol.title,
            serviceType: sol.target_audience,
            description: sol.description || sol.summary,
          },
        })),
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'AI Solutions', path: '/ai-solutions' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-12">
        <div class="badge badge-purple mb-3">Applied Artificial Intelligence</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Intelligent <span class="text-gradient">AI Solutions</span> For Businesses
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Empowering Businesses Through Intelligent Software and AI Innovation — production AI agents engineered for measurable ROI.
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-2 mb-10">
        <button
          v-for="sol in aiSolutions"
          :key="sol.id"
          @click="selected = sol"
          class="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
          :class="activeSol?.id === sol.id
            ? 'bg-[var(--brand-purple)] text-white border-[var(--brand-purple)] shadow-lg'
            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-muted)]'"
        >
          {{ sol.title }}
        </button>
      </div>

      <div v-if="activeSol" class="grid lg:grid-cols-12 gap-8 mb-16">
        <div class="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
          <div class="flex items-center justify-between mb-4">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)]">Target: {{ activeSol.target_audience }}</span>
            <span class="text-xs font-mono text-[var(--text-muted)]">{{ activeSol.badge }}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold mb-3">{{ activeSol.title }}</h2>
          <p class="text-sm sm:text-base text-[var(--text-secondary)] mb-6 leading-relaxed">{{ activeSol.description }}</p>
          <div class="space-y-3 mb-6">
            <div v-for="(feat, idx) in activeSol.capabilities" :key="idx" class="flex items-start gap-2.5 text-sm">
              <span class="text-emerald-400 font-bold">✓</span>
              <span>{{ feat }}</span>
            </div>
          </div>
          <div class="pt-4 border-t border-[var(--border-muted)] flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs sm:text-sm font-bold text-[var(--brand-teal-light)]">{{ activeSol.metrics }}</div>
            <NuxtLink to="/contact" class="btn btn-primary btn-sm">Request AI Consultation</NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-5 p-6 rounded-2xl bg-[#090b10] border border-white/10 text-white flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <span class="text-xs font-bold uppercase text-emerald-400">● {{ activeSol.simulator_demo?.badge }}</span>
              <span class="text-[11px] font-mono text-white/50">{{ activeSol.simulator_demo?.metricValue }}</span>
            </div>
            <div class="text-xs text-white/60 mb-1">Sample Query / Trigger:</div>
            <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono mb-4">"{{ activeSol.simulator_demo?.samplePrompt }}"</div>
            <div class="text-xs text-white/60 mb-1">AI Output &amp; Action:</div>
            <div class="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed mb-4">
              {{ activeSol.simulator_demo?.sampleResponse }}
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="t in activeSol.tech_stack" :key="t" class="px-2.5 py-1 rounded bg-white/10 text-[11px] font-mono">{{ t }}</span>
          </div>
        </div>
      </div>

      <!-- All 6 AI Cards Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <UiBorderGlow
          v-for="sol in aiSolutions"
          :key="sol.id"
          className="p-6 rounded-2xl flex flex-col justify-between cursor-pointer"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
          @click="selected = sol"
        >
          <div>
            <div class="text-[11px] font-bold text-[var(--brand-purple-light)] mb-2">{{ sol.target_audience }}</div>
            <h3 class="text-lg font-bold mb-2">{{ sol.title }}</h3>
            <p class="text-xs text-[var(--text-secondary)] mb-4">{{ sol.summary }}</p>
          </div>
          <div class="text-xs font-semibold text-[var(--brand-teal-light)] pt-3 border-t border-[var(--border-muted)]">
            {{ sol.metrics }}
          </div>
        </UiBorderGlow>
      </div>
    </div>
  </div>
</template>
