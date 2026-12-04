<script setup lang="ts">
const { settings, pageMeta, cleanPhone, whatsappUrl } = useSiteData()
const meta = computed(() => pageMeta.value.contact || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Contact & Instant Quotation | Fabneon Technologies Limited'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'ContactPage',
      '@id': 'https://fabneon.com/contact#webpage',
      url: 'https://fabneon.com/contact',
      name: 'Contact Fabneon Technologies Limited & Get Instant Quotation',
      mainEntity: { '@id': 'https://fabneon.com/#corporation' },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  ],
}))
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-3">Maximum Reachability</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Consult &amp; Get An <span class="text-gradient">Instant Quotation</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Empowering Businesses Through Intelligent Software and AI Innovation. Reach our architects directly by phone, WhatsApp, or secure online inquiry.
        </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 space-y-4">
          <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
            <div class="text-xs uppercase font-bold text-[var(--text-muted)] mb-1">Direct Corporate Phone</div>
            <a :href="`tel:${cleanPhone}`" class="text-lg font-extrabold text-[var(--brand-teal-light)] block mb-2">{{ settings.contact_phone || '+8801569-149839' }}</a>
            <a :href="`tel:${cleanPhone}`" class="btn btn-secondary btn-sm">Tap to Call Immediately</a>
          </div>

          <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[#25D366]/30">
            <div class="text-xs uppercase font-bold text-[#25D366] mb-1">Corporate WhatsApp</div>
            <p class="text-xs text-[var(--text-secondary)] mb-3">Instant chat with our Lead Solutions Architect in Rajshahi.</p>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-bold bg-[#25D366] text-[#052e16] inline-block">
              Chat on WhatsApp &rarr;
            </a>
          </div>

          <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
            <div class="text-xs uppercase font-bold text-[var(--text-muted)] mb-1">Official Email</div>
            <a :href="`mailto:${settings.contact_email || 'contact@fabneon.com'}`" class="text-base font-bold text-[var(--text-primary)]">{{ settings.contact_email || 'contact@fabneon.com' }}</a>
          </div>

          <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
            <div class="text-xs uppercase font-bold text-[var(--text-muted)] mb-1">Engineering Center</div>
            <div class="text-base font-bold">{{ settings.address || 'Rajshahi, Bangladesh' }}</div>
            <div class="text-xs text-[var(--text-muted)] mt-1">{{ settings.office_hours || 'Saturday – Thursday: 9:00 AM – 7:00 PM (GMT+6)' }}</div>
          </div>
        </div>

        <div class="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl">
          <PublicInquiryFormBox />
        </div>
      </div>
    </div>
  </div>
</template>
