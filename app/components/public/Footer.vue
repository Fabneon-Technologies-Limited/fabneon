<script setup lang="ts">
const { settings, products, cleanPhone, whatsappUrl } = useSiteData()
const toast = useToast()

const subEmail = ref('')
const subscribing = ref(false)

const handleSubscribe = async () => {
  if (!subEmail.value.trim()) return
  subscribing.value = true
  try {
    const res = await $fetch<any>('/api/public/subscribe', {
      method: 'POST',
      body: { email: subEmail.value.trim() },
    })
    toast.success(res.message || 'Subscribed!')
    subEmail.value = ''
  } catch (err: any) {
    toast.error(err?.data?.message || 'Subscription failed')
  } finally {
    subscribing.value = false
  }
}
</script>

<template>
  <footer class="footer border-t border-[var(--border-muted)] bg-[var(--bg-secondary)]">
    <div class="container">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <!-- Brand & Reachability -->
        <div class="lg:col-span-2">
          <NuxtLink to="/" class="logo font-bold text-2xl flex items-center gap-2.5 mb-3 no-underline text-[var(--text-primary)]">
            <img src="/fabneon_logo_only.png" alt="Fabneon Technologies Limited" class="h-8 w-auto" width="32" height="32" />
            <span>Fabneon</span>
          </NuxtLink>
          <p class="text-sm font-semibold text-[var(--brand-teal-light)] mb-2">
            {{ settings.brand_tagline || 'Empowering Businesses Through Intelligent Software and AI Innovation.' }}
          </p>
          <p class="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed mb-4">
            <strong>{{ settings.site_name || 'Fabneon Technologies Limited' }}</strong> — Founded in {{ settings.founding_year || '2024' }} in {{ settings.address || 'Rajshahi, Bangladesh' }}. Architecting enterprise ERPs, cloud SaaS operating systems, and applied AI solutions across 40+ countries.
          </p>

          <!-- Direct Reach Buttons -->
          <div class="flex flex-wrap gap-2 mb-5">
            <a :href="`tel:${cleanPhone}`" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-primary)] border border-[var(--border-muted)] text-[var(--text-primary)] hover:border-[var(--brand-teal)] transition-colors">
              Call {{ settings.contact_phone || '+8801569-149839' }}
            </a>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/25 transition-colors">
              WhatsApp Direct
            </a>
          </div>

          <form @submit.prevent="handleSubscribe" class="flex gap-2 max-w-sm">
            <input
              v-model="subEmail"
              type="email"
              required
              placeholder="Subscribe to engineering updates"
              class="flex-1 px-3 py-2 rounded-lg text-xs bg-[var(--bg-primary)] border border-[var(--border-muted)] text-[var(--text-primary)]"
            />
            <button type="submit" :disabled="subscribing" class="btn btn-primary px-4 py-2 text-xs rounded-lg cursor-pointer">
              {{ subscribing ? '...' : 'Join' }}
            </button>
          </form>
        </div>

        <!-- Products -->
        <div>
          <h3 class="text-[var(--text-primary)] font-semibold text-xs mb-4 uppercase tracking-wider font-mono">Flagship Products</h3>
          <div class="flex flex-col space-y-2 text-xs sm:text-sm">
            <NuxtLink
              v-for="prod in products"
              :key="prod.slug"
              :to="`/products/${prod.slug}`"
              class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)] transition-colors"
            >
              {{ prod.name }}
            </NuxtLink>
            <NuxtLink to="/products" class="text-[var(--brand-gold)] font-semibold">All Products &amp; Reviews</NuxtLink>
          </div>
        </div>

        <!-- Solutions -->
        <div>
          <h3 class="text-[var(--text-primary)] font-semibold text-xs mb-4 uppercase tracking-wider font-mono">Solutions</h3>
          <div class="flex flex-col space-y-2 text-xs sm:text-sm">
            <NuxtLink to="/ai-solutions" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Applied AI Solutions</NuxtLink>
            <NuxtLink to="/software-development" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Software Development</NuxtLink>
            <NuxtLink to="/industries" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Industries Served</NuxtLink>
            <NuxtLink to="/case-studies" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Case Studies</NuxtLink>
            <NuxtLink to="/portfolio" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Client Portfolio</NuxtLink>
          </div>
        </div>

        <!-- Company -->
        <div>
          <h3 class="text-[var(--text-primary)] font-semibold text-xs mb-4 uppercase tracking-wider font-mono">Company</h3>
          <div class="flex flex-col space-y-2 text-xs sm:text-sm">
            <NuxtLink to="/about" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">About Fabneon</NuxtLink>
            <NuxtLink to="/blog" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Blog &amp; Insights</NuxtLink>
            <NuxtLink to="/careers" class="text-[var(--brand-teal-light)] font-semibold">Careers (Hiring)</NuxtLink>
            <NuxtLink to="/contact" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">Contact &amp; Quotation</NuxtLink>
            <a :href="settings.linkedin_url || 'https://www.linkedin.com/company/144157565/'" target="_blank" rel="noopener noreferrer" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">LinkedIn</a>
            <a :href="settings.github_url || 'https://github.com/Fabneon-Technologies-Limited'" target="_blank" rel="noopener noreferrer" class="text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)]">GitHub</a>
          </div>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-[var(--border-muted)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-[var(--text-muted)] text-xs">&copy; 2024–2026 {{ settings.site_name || 'Fabneon Technologies Limited' }}. All rights reserved.</p>
        <div class="flex items-center gap-6">
          <NuxtLink to="/privacy" class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)]">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms" class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)]">Terms of Service</NuxtLink>
          <a href="/llms.txt" class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)] font-mono">llms.txt</a>
        </div>
      </div>
    </div>
  </footer>
</template>
