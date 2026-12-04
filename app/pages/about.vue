<script setup lang="ts">
const { content, team, pageMeta, settings } = useSiteData()
const meta = computed(() => pageMeta.value.about || {})
const about = computed(() => content.value.landing?.about || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'About Fabneon Technologies Limited | Rajshahi Software & AI Engineering Hub'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'AboutPage',
      '@id': 'https://fabneon.com/about#webpage',
      url: 'https://fabneon.com/about',
      name: 'About Fabneon Technologies Limited',
      description: meta.value.meta_description || 'Founded in 2024 in Rajshahi, Bangladesh under Mahfuz Ahmad.',
      about: { '@id': 'https://fabneon.com/#corporation' },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'About Fabneon', path: '/about' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="grid lg:grid-cols-12 gap-12 items-center mb-16">
        <div class="lg:col-span-7">
          <div class="badge badge-teal mb-4">{{ about.badge || 'About Fabneon Technologies Limited' }}</div>
          <h1
            class="text-3xl sm:text-5xl font-extrabold mb-6 leading-tight"
            v-html="about.title || 'Empowering Businesses Through <span class=\'text-gradient\'>Intelligent Software & AI</span>'"
          ></h1>
          <p class="text-base sm:text-lg text-[var(--text-secondary)] mb-5 leading-relaxed">{{ about.lead }}</p>
          <p class="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed">{{ about.body }}</p>

          <div class="grid sm:grid-cols-3 gap-4 mb-8">
            <div v-for="(s, idx) in (about.stats || [])" :key="idx" class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="text-2xl font-extrabold text-[var(--brand-teal-light)]">{{ s.value }}</div>
              <div class="text-xs text-[var(--text-muted)] uppercase font-semibold">{{ s.label }}</div>
            </div>
          </div>

          <div class="flex flex-wrap gap-3">
            <NuxtLink to="/case-studies" class="btn btn-primary">Explore Case Studies</NuxtLink>
            <NuxtLink to="/contact" class="btn btn-secondary">Consult With Our Team</NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="text-xs uppercase font-mono tracking-wider text-[var(--text-muted)] mb-4">Engineering Leadership &amp; Team</div>
          <div class="w-full h-[400px] relative flex items-center justify-center">
            <UiHeroCarousel
              :items="team.map((m: any) => ({
                id: m.id,
                name: m.name,
                role: m.role,
                image: m.image_path,
                colorClass: m.color_class,
                shadowClass: m.shadow_class,
                objectPosition: m.object_position
              }))"
            />
          </div>
        </div>
      </div>

      <!-- Core Leadership Team Grid -->
      <div class="pt-12 border-t border-[var(--border-muted)]">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-center mb-2">Engineering Leadership</h2>
        <p class="text-xs sm:text-sm text-[var(--text-muted)] text-center mb-10">The founding engineers architecting high-concurrency systems at Fabneon</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="m in team" :key="m.id" class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center shadow-lg hover:border-[var(--brand-teal)]/50 transition-all">
            <img
              :src="m.image_path"
              :alt="m.name"
              class="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-2 border-[var(--brand-teal)] shadow-md"
              :style="{ objectPosition: m.object_position || '50% 20%' }"
            />
            <h3 class="text-xl font-bold mb-1">{{ m.name }}</h3>
            <p class="text-xs font-bold text-[var(--brand-teal-light)] mb-3">{{ m.role }}</p>
            <p v-if="m.bio" class="text-xs text-[var(--text-secondary)] leading-relaxed">{{ m.bio }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
