<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data, error } = await useFetch<any>(`/api/public/case-studies/${slug}`)
if (error.value) {
  const status = error.value.statusCode || 500
  throw createError({
    statusCode: status >= 500 ? 503 : 404,
    message: status >= 500 ? 'Case study temporarily unavailable' : 'Case study not found',
  })
}
if (!data.value?.caseStudy) {
  throw createError({ statusCode: 404, message: 'Case study not found' })
}

const cs = computed(() => data.value.caseStudy)
const others = computed(() => data.value.others || [])

useFabneonSeo({
  title: computed(() => `${cs.value.title} — Case Study | Fabneon Technologies Limited`),
  description: computed(() => cs.value.short_desc || cs.value.summary),
  image: computed(() => cs.value.image_path),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'Article',
      headline: `${cs.value.title}: ${cs.value.subtitle}`,
      description: cs.value.short_desc || cs.value.summary,
      image: cs.value.image_path ? `https://fabneon.com${cs.value.image_path}` : 'https://fabneon.com/og-image.png',
      author: { '@id': 'https://fabneon.com/#corporation' },
      publisher: { '@id': 'https://fabneon.com/#corporation' },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/case-studies' },
      { name: cs.value.title, path: `/case-studies/${cs.value.slug}` },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container max-w-5xl">
      <div class="mb-6">
        <NuxtLink to="/case-studies" class="text-xs font-semibold text-[var(--brand-teal-light)] hover:underline">&larr; All Case Studies</NuxtLink>
      </div>

      <div class="mb-8">
        <div class="flex flex-wrap items-center gap-3 mb-3">
          <span class="badge badge-teal">{{ cs.badge }}</span>
          <span class="text-xs font-mono text-[var(--text-muted)]">{{ cs.client }}</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-3">{{ cs.title }} Case Study: {{ cs.subtitle }}</h1>
        <p class="text-base sm:text-lg text-[var(--brand-teal-light)] font-semibold mb-4">{{ cs.client }} • {{ cs.year_range }}</p>
        <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{{ cs.summary }}</p>
      </div>

      <img :src="cs.image_path" :alt="cs.title" class="w-full max-h-[460px] object-cover rounded-3xl border border-white/10 mb-10 shadow-2xl" />

      <!-- Measurable Stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div v-for="(s, idx) in cs.key_stats" :key="idx" class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
          <div class="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">{{ s.value }}</div>
          <div class="text-xs font-bold mb-0.5">{{ s.label }}</div>
          <div class="text-[11px] text-[var(--text-muted)]">{{ s.desc }}</div>
        </div>
      </div>

      <!-- Govt Verification Badge (e.g. GKITI BTEB 23415) -->
      <div v-if="cs.gov_verification" class="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 mb-10">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">{{ cs.gov_verification.label }} • {{ cs.gov_verification.code }}</div>
        <div class="text-base font-bold mb-1">{{ cs.gov_verification.authority }}</div>
        <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-2">{{ cs.gov_verification.details }}</p>
        <a :href="cs.gov_verification.url" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-emerald-400 underline">Verify Official Registry &rarr;</a>
      </div>

      <!-- Problem & Solution -->
      <div class="grid md:grid-cols-2 gap-6 mb-10">
        <div class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
          <h2 class="text-xl font-bold mb-2 text-rose-400">The Challenge: {{ cs.problem?.title }}</h2>
          <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-4">{{ cs.problem?.description }}</p>
          <ul class="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
            <li v-for="(pt, i) in (cs.problem?.points || [])" :key="i">{{ pt }}</li>
          </ul>
        </div>
        <div class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
          <h2 class="text-xl font-bold mb-2 text-emerald-400">Fabneon Solution: {{ cs.solution?.title }}</h2>
          <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-4">{{ cs.solution?.description }}</p>
          <ul class="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
            <li v-for="(pt, i) in (cs.solution?.points || [])" :key="i">{{ pt }}</li>
          </ul>
        </div>
      </div>

      <!-- Architecture & Stack -->
      <div class="p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] mb-10">
        <h2 class="text-xl font-bold mb-2">System Architecture</h2>
        <p class="text-sm text-[var(--text-secondary)] mb-4">{{ cs.architecture?.overview }}</p>
        <div class="flex flex-wrap gap-2 mb-6">
          <span v-for="t in (cs.architecture?.stack || [])" :key="t" class="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-primary)] border border-[var(--border-muted)]">{{ t }}</span>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
          <div v-for="(f, i) in (cs.architecture?.features || [])" :key="i" class="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)]">
            <div class="text-sm font-bold mb-1">{{ f.title }}</div>
            <div class="text-xs text-[var(--text-secondary)]">{{ f.desc }}</div>
          </div>
        </div>
      </div>

      <!-- Client Testimonial -->
      <div v-if="cs.testimonial" class="p-6 sm:p-8 rounded-2xl bg-[var(--brand-purple)]/10 border border-[var(--brand-purple)]/30 mb-12">
        <p class="text-base sm:text-lg italic mb-3">"{{ cs.testimonial.quote }}"</p>
        <div class="text-xs font-bold">{{ cs.testimonial.author }} — <span class="text-[var(--text-muted)] font-normal">{{ cs.testimonial.role }}</span></div>
      </div>

      <!-- Next Case Studies -->
      <div v-if="others.length">
        <h3 class="text-lg font-bold mb-4">More Case Studies</h3>
        <div class="grid sm:grid-cols-2 gap-4">
          <NuxtLink v-for="o in others.slice(0, 2)" :key="o.slug" :to="`/case-studies/${o.slug}`" class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] hover:border-[var(--brand-teal)] no-underline text-inherit">
            <div class="text-xs text-[var(--brand-teal-light)] font-bold">{{ o.badge }}</div>
            <div class="font-bold text-base">{{ o.title }}</div>
            <div class="text-xs text-[var(--text-muted)]">{{ o.short_desc }}</div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
