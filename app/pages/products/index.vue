<script setup lang="ts">
const { products, pageMeta, settings, softwareServices, aiSolutions } = useSiteData()
const meta = computed(() => pageMeta.value.products || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Flagship SaaS & ERP Products (FabPharma, RepairSoft, Centraio) | Fabneon'),
  description: computed(() => meta.value.meta_description || 'Explore verified software products by Fabneon with real customer reviews: FabPharma Pharmacy Software, RepairSoft Workshop OS, Centraio Campus ERP, and MMS.'),
  keywords: computed(() => meta.value.meta_keywords || 'Best Pharmacy Software in Bangladesh, FabPharma ERP, RepairSoft, Centraio'),
})

useFabneonJsonLd(() =>
  buildOrganizationGraph({
    settings: settings.value,
    products: products.value,
    aiSolutions: aiSolutions.value,
    softwareServices: softwareServices.value,
  })
)
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-gold mb-3">Proprietary Software Products</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Enterprise <span class="text-gradient">Products &amp; Verified Reviews</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Purpose-built operating systems trusted across pharmacies, electronics labs, universities, and academies — backed by real verified customer reviews.
        </p>
      </div>

      <div class="space-y-12">
        <div
          v-for="prod in products"
          :key="prod.id"
          class="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] p-6 sm:p-10 shadow-2xl"
        >
          <div class="grid lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-5">
              <img :src="prod.image_path" :alt="prod.name" class="w-full h-64 object-cover rounded-2xl border border-white/10 mb-5" />
              <div class="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-center">
                <div v-for="(m, idx) in prod.metrics" :key="idx">
                  <div class="text-[11px] text-[var(--text-muted)]">{{ m.label }}</div>
                  <div class="text-base font-extrabold text-[var(--text-primary)]">{{ m.value }}</div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-7">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-gold)]/15 text-[var(--brand-gold)]">{{ prod.badge }}</span>
                <span v-if="prod.reviewCount > 0 && prod.avgRating !== null" class="text-sm font-bold text-amber-400">★ {{ prod.avgRating }} / 5.0 ({{ prod.reviewCount }} {{ prod.reviewCount === 1 ? 'Review' : 'Reviews' }})</span>
              </div>

              <h2 class="text-2xl sm:text-3xl font-extrabold mb-2">{{ prod.name }}</h2>
              <p class="text-sm font-semibold text-[var(--brand-teal-light)] mb-4">{{ prod.tagline }}</p>
              <p class="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{{ prod.description }}</p>

              <div class="grid sm:grid-cols-2 gap-2.5 mb-6">
                <div v-for="(f, i) in prod.features" :key="i" class="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <span class="text-emerald-400 font-bold">✓</span>
                  <span>{{ f }}</span>
                </div>
              </div>

              <!-- Product-specific Customer Reviews -->
              <div v-if="prod.reviews?.length" class="space-y-3 mb-6">
                <h3 class="text-xs uppercase tracking-wider font-mono text-[var(--text-muted)]">Verified {{ prod.name }} Customer Reviews</h3>
                <div v-for="rev in prod.reviews.slice(0, 2)" :key="rev.id" class="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)]">
                  <div class="flex items-center justify-between text-xs mb-1">
                    <strong class="text-[var(--text-primary)]">{{ rev.title || 'Verified Review' }}</strong>
                    <span v-if="rev.rating >= 1 && rev.rating <= 5" class="text-amber-400 font-bold">{{ '★'.repeat(rev.rating) }}</span>
                  </div>
                  <p class="text-xs text-[var(--text-secondary)] mb-2">"{{ rev.content }}"</p>
                  <div class="text-[11px] text-[var(--text-muted)]">
                    {{ rev.client_name }} — {{ rev.client_designation }}, {{ rev.company_name }} ({{ rev.location }})
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap gap-3">
                <NuxtLink :to="`/products/${prod.slug}`" class="btn btn-primary text-xs sm:text-sm py-3 px-6">
                  View Full {{ prod.name }} Details &amp; All Reviews &rarr;
                </NuxtLink>
                <a v-if="prod.live_url && prod.live_url.startsWith('http')" :href="prod.live_url" target="_blank" rel="noopener noreferrer" class="btn btn-secondary text-xs sm:text-sm py-3 px-6">
                  Launch Live App
                </a>
                <NuxtLink to="/contact" class="btn btn-outline-purple text-xs sm:text-sm py-3 px-6">
                  Request Demo / Quote
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
