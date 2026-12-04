<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data, error } = await useFetch<any>(`/api/public/products/${slug}`)
if (error.value) {
  const status = error.value.statusCode || 500
  throw createError({
    statusCode: status >= 500 ? 503 : 404,
    message: status >= 500 ? 'Product data temporarily unavailable' : 'Product not found',
  })
}
if (!data.value?.product) {
  throw createError({ statusCode: 404, message: 'Product not found' })
}

const prod = computed(() => data.value.product)
const { settings } = useSiteData()

useFabneonSeo({
  title: computed(() => prod.value.seo_title || `${prod.value.name} — ${prod.value.tagline} | Fabneon`),
  description: computed(() => prod.value.seo_description || prod.value.description),
  keywords: computed(() => prod.value.seo_keywords || `${prod.value.name}, Fabneon Technologies Limited`),
  image: computed(() => prod.value.image_path),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'Corporation'],
      '@id': 'https://fabneon.com/#corporation',
      name: settings.value.site_name || 'Fabneon Technologies Limited',
      url: 'https://fabneon.com',
    },
    buildProductSchemaNode(prod.value),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fabneon.com/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://fabneon.com/products' },
        { '@type': 'ListItem', position: 3, name: prod.value.name, item: `https://fabneon.com/products/${prod.value.slug}` },
      ],
    },
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="mb-6">
        <NuxtLink to="/products" class="text-xs font-semibold text-[var(--brand-teal-light)] hover:underline">&larr; Back to All Products</NuxtLink>
      </div>

      <div class="grid lg:grid-cols-12 gap-10 items-start mb-16">
        <div class="lg:col-span-7">
          <div class="flex flex-wrap items-center gap-3 mb-4">
            <span class="badge badge-gold">{{ prod.badge }}</span>
            <span v-if="prod.reviewCount > 0 && prod.avgRating !== null" class="text-sm font-bold text-amber-400">★ {{ prod.avgRating }} / 5.0 ({{ prod.reviewCount }} {{ prod.reviewCount === 1 ? 'Review' : 'Reviews' }} • {{ prod.verifiedCount || 0 }} Verified)</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold mb-3">{{ prod.name }} — {{ prod.category }}</h1>
          <p class="text-base sm:text-lg font-semibold text-[var(--brand-teal-light)] mb-5">{{ prod.tagline }}</p>
          <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">{{ prod.description }}</p>

          <div class="grid grid-cols-3 gap-3 mb-8">
            <div v-for="(m, idx) in prod.metrics" :key="idx" class="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
              <div class="text-2xl font-extrabold text-gradient">{{ m.value }}</div>
              <div class="text-xs text-[var(--text-muted)]">{{ m.label }}</div>
            </div>
          </div>

          <h2 class="text-xl font-bold mb-4">Key Capabilities &amp; Architecture</h2>
          <div class="grid sm:grid-cols-2 gap-3 mb-8">
            <div v-for="(f, idx) in prod.features" :key="idx" class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] flex items-start gap-2.5 text-sm">
              <span class="text-emerald-400 font-bold">✓</span>
              <span>{{ f }}</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <img :src="prod.image_path" :alt="prod.name" class="w-full rounded-2xl border border-white/10 shadow-2xl" />
          <div class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
            <h3 class="text-lg font-bold mb-2">Book a Live Demo of {{ prod.name }}</h3>
            <p class="text-xs text-[var(--text-secondary)] mb-4">Get pricing, deployment roadmap, or live sandbox access directly from our engineers.</p>
            <PublicInquiryFormBox compact :default-solution="prod.name" />
          </div>
        </div>
      </div>

      <!-- Product-Specific Customer Reviews (AI & Google Search Indexed) -->
      <div class="pt-12 border-t border-[var(--border-muted)]">
        <div class="mb-8">
          <div class="badge badge-teal mb-2">Client Feedback</div>
          <h2 class="text-2xl sm:text-3xl font-extrabold">Customer Reviews for {{ prod.name }}</h2>
          <p v-if="prod.reviewCount > 0 && prod.avgRating !== null" class="text-sm text-[var(--text-secondary)]">
            Average Rating: <strong class="text-amber-400">{{ prod.avgRating }} / 5.0</strong> across {{ prod.reviewCount }} {{ prod.reviewCount === 1 ? 'review' : 'reviews' }} ({{ prod.verifiedCount || 0 }} verified).
          </p>
          <p v-else class="text-sm text-[var(--text-muted)]">
            No published customer reviews for {{ prod.name }} yet.
          </p>
        </div>

        <div v-if="prod.reviews?.length" class="grid md:grid-cols-2 gap-6">
          <div v-for="rev in prod.reviews" :key="rev.id" class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
            <div class="flex items-center justify-between mb-3">
              <span v-if="rev.rating" class="text-amber-400 font-bold">{{ '★'.repeat(Number(rev.rating)) }}</span>
              <span v-else class="text-xs text-[var(--text-muted)]">Unrated</span>
              <span v-if="rev.verified_purchase" class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Verified Deployment</span>
            </div>
            <h3 v-if="rev.title" class="text-base font-bold mb-2">{{ rev.title }}</h3>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">"{{ rev.content }}"</p>
            <div class="flex items-center gap-3 pt-3 border-t border-[var(--border-muted)]">
              <img v-if="rev.client_photo" :src="rev.client_photo" :alt="rev.client_name" class="w-10 h-10 rounded-full object-cover" />
              <div>
                <div class="text-xs font-bold">{{ rev.client_name }}</div>
                <div class="text-[11px] text-[var(--text-muted)]">{{ rev.client_designation }} — {{ rev.company_name }} ({{ rev.location }})</div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-sm text-[var(--text-muted)]">
          No published reviews yet. Contact our engineering team for live deployment references.
        </div>
      </div>
    </div>
  </div>
</template>
