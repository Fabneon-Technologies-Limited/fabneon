<script setup lang="ts">
const { blogs, pageMeta } = useSiteData()
const meta = computed(() => pageMeta.value.blog || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Engineering Blog & Industry Benchmarks | Fabneon Technologies Limited'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'Blog',
      '@id': 'https://fabneon.com/blog#blog',
      name: 'Fabneon Technologies Engineering Blog & Insights',
      publisher: { '@id': 'https://fabneon.com/#corporation' },
      blogPost: blogs.value.map((post: any) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `https://fabneon.com/blog/${post.slug}`,
        datePublished: post.published_at,
      })),
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-purple mb-3">Blog &amp; Insights</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Engineering <span class="text-gradient">Articles &amp; Benchmarks</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Technical deep-dives on Bangladesh's software ecosystem, Applied AI architectures, DRM video security, and sub-second e-commerce systems.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <NuxtLink
          v-for="post in blogs"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] overflow-hidden flex flex-col justify-between hover:border-[var(--brand-purple)]/60 transition-all no-underline text-inherit"
        >
          <div>
            <img v-if="post.cover_image" :src="post.cover_image" :alt="post.title" class="w-full h-48 object-cover" loading="lazy" />
            <div class="p-6">
              <div class="flex items-center justify-between text-[11px] font-bold text-[var(--brand-purple-light)] mb-2">
                <span>{{ post.category }}</span>
                <span>{{ post.read_time }}</span>
              </div>
              <h2 class="text-xl font-bold mb-2 text-[var(--text-primary)]">{{ post.title }}</h2>
              <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{{ post.excerpt }}</p>
            </div>
          </div>
          <div class="px-6 pb-6 pt-3 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{{ post.author_name }}</span>
            <span class="font-bold text-[var(--brand-teal-light)]">Read Article &rarr;</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
