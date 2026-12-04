<script setup lang="ts">
const route = useRoute()
const colorMode = useColorMode()
const { settings, products, cleanPhone, whatsappUrl } = useSiteData()

const isScrolled = ref(false)
const mobileOpen = ref(false)
const openDropdown = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const isDark = computed(() => colorMode.value === 'dark')
const logoSrc = computed(() => (isDark.value ? '/fabneon_logo_dark.png' : '/fabneon_logo_light.png'))

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const showMenu = (name: string) => {
  if (closeTimer) clearTimeout(closeTimer)
  openDropdown.value = name
}

const hideMenu = () => {
  closeTimer = setTimeout(() => {
    openDropdown.value = null
  }, 150)
}

watch(() => route.fullPath, () => {
  mobileOpen.value = false
  openDropdown.value = null
})

onMounted(() => {
  const onScroll = () => { isScrolled.value = window.scrollY > 24 }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-[1000] transition-all duration-300"
    :class="isScrolled
      ? 'bg-[var(--bg-nav-scrolled)]/95 backdrop-blur-xl border-b border-[var(--border-muted)] shadow-lg'
      : 'bg-[var(--bg-primary)]/70 backdrop-blur-md border-b border-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="flex items-center gap-2.5 flex-shrink-0 group">
        <img
          :src="logoSrc"
          :alt="settings.site_name || 'Fabneon Technologies Limited'"
          class="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
          width="150"
          height="36"
        />
      </NuxtLink>

      <!-- Desktop Multi-Page Navigation (Clean, Premium, Uncluttered) -->
      <nav class="hidden lg:flex items-center gap-1">
        <NuxtLink
          to="/"
          class="nav-item-link"
          :class="{ 'is-active': route.path === '/' }"
        >
          Home
        </NuxtLink>

        <!-- Solutions Mega Dropdown -->
        <div class="relative" @mouseenter="showMenu('solutions')" @mouseleave="hideMenu">
          <button
            type="button"
            class="nav-item-link flex items-center gap-1 cursor-pointer"
            :class="{ 'is-active': ['/software-development', '/ai-solutions', '/industries'].some(p => route.path.startsWith(p)) }"
          >
            <span>Solutions</span>
            <svg class="w-3.5 h-3.5 opacity-70 transition-transform" :class="{ 'rotate-180': openDropdown === 'solutions' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div
            v-if="openDropdown === 'solutions'"
            class="absolute top-full left-0 mt-2 w-80 p-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl backdrop-blur-2xl"
          >
            <NuxtLink to="/ai-solutions" class="dropdown-card">
              <div class="dropdown-title text-[var(--brand-purple-light)]">Applied AI Solutions</div>
              <div class="dropdown-sub">Chatbots, Automation, AI ERP, OCR & BI Dashboards</div>
            </NuxtLink>
            <NuxtLink to="/software-development" class="dropdown-card">
              <div class="dropdown-title text-[var(--brand-teal-light)]">Software Development</div>
              <div class="dropdown-sub">Enterprise Cloud SaaS, POS, Mobile & API Ecosystems</div>
            </NuxtLink>
            <NuxtLink to="/industries" class="dropdown-card">
              <div class="dropdown-title text-[var(--brand-gold)]">Industries Served</div>
              <div class="dropdown-sub">Pharmacy, E-Commerce, Manufacturing & Education</div>
            </NuxtLink>
          </div>
        </div>

        <!-- Products Dropdown -->
        <div class="relative" @mouseenter="showMenu('products')" @mouseleave="hideMenu">
          <NuxtLink
            to="/products"
            class="nav-item-link flex items-center gap-1"
            :class="{ 'is-active': route.path.startsWith('/products') }"
          >
            <span>Products</span>
            <svg class="w-3.5 h-3.5 opacity-70 transition-transform" :class="{ 'rotate-180': openDropdown === 'products' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </NuxtLink>

          <div
            v-if="openDropdown === 'products'"
            class="absolute top-full left-0 mt-2 w-80 p-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl backdrop-blur-2xl"
          >
            <NuxtLink to="/products" class="dropdown-card border-b border-[var(--border-muted)] mb-1">
              <div class="dropdown-title">All Proprietary Products</div>
              <div class="dropdown-sub">Compare ratings, demos & verified customer reviews</div>
            </NuxtLink>
            <NuxtLink
              v-for="prod in products.slice(0, 4)"
              :key="prod.slug"
              :to="`/products/${prod.slug}`"
              class="dropdown-card flex items-center justify-between"
            >
              <div>
                <div class="dropdown-title">{{ prod.name }}</div>
                <div class="dropdown-sub">{{ prod.category }}</div>
              </div>
              <span class="text-[11px] font-bold text-amber-400">★ {{ prod.avgRating }}</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Work Dropdown -->
        <div class="relative" @mouseenter="showMenu('work')" @mouseleave="hideMenu">
          <button
            type="button"
            class="nav-item-link flex items-center gap-1 cursor-pointer"
            :class="{ 'is-active': route.path.startsWith('/case-stud') || route.path.startsWith('/portfolio') }"
          >
            <span>Work</span>
            <svg class="w-3.5 h-3.5 opacity-70 transition-transform" :class="{ 'rotate-180': openDropdown === 'work' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div
            v-if="openDropdown === 'work'"
            class="absolute top-full left-0 mt-2 w-72 p-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl backdrop-blur-2xl"
          >
            <NuxtLink to="/case-studies" class="dropdown-card">
              <div class="dropdown-title">Enterprise Case Studies</div>
              <div class="dropdown-sub">GKITI BTEB 23415, FabPharma, iTrust & measurable ROI</div>
            </NuxtLink>
            <NuxtLink to="/portfolio" class="dropdown-card">
              <div class="dropdown-title">Client Project Portfolio</div>
              <div class="dropdown-sub">11+ live systems deployed across 40+ countries</div>
            </NuxtLink>
          </div>
        </div>

        <NuxtLink
          to="/blog"
          class="nav-item-link"
          :class="{ 'is-active': route.path.startsWith('/blog') }"
        >
          Insights
        </NuxtLink>

        <!-- Company Dropdown -->
        <div class="relative" @mouseenter="showMenu('company')" @mouseleave="hideMenu">
          <button
            type="button"
            class="nav-item-link flex items-center gap-1 cursor-pointer"
            :class="{ 'is-active': ['/about', '/careers', '/contact'].some(p => route.path.startsWith(p)) }"
          >
            <span>Company</span>
            <svg class="w-3.5 h-3.5 opacity-70 transition-transform" :class="{ 'rotate-180': openDropdown === 'company' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div
            v-if="openDropdown === 'company'"
            class="absolute top-full right-0 mt-2 w-64 p-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl backdrop-blur-2xl"
          >
            <NuxtLink to="/about" class="dropdown-card">
              <div class="dropdown-title">About Fabneon</div>
              <div class="dropdown-sub">Founded 2024 • Rajshahi Engineering Hub</div>
            </NuxtLink>
            <NuxtLink to="/careers" class="dropdown-card">
              <div class="dropdown-title">Careers <span class="text-[10px] text-emerald-400 font-bold ml-1">Hiring</span></div>
              <div class="dropdown-sub">Join our engineers & AI lab</div>
            </NuxtLink>
            <NuxtLink to="/contact" class="dropdown-card">
              <div class="dropdown-title">Contact & Quotation</div>
              <div class="dropdown-sub">Consult with our lead architects</div>
            </NuxtLink>
          </div>
        </div>
      </nav>

      <!-- Right Action Buttons -->
      <div class="flex items-center gap-2.5 flex-shrink-0">
        <!-- Direct Call Icon Button (Desktop) -->
        <a
          :href="`tel:${cleanPhone}`"
          class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[var(--border-muted)] text-[var(--text-secondary)] hover:text-[var(--brand-teal-light)] hover:border-[var(--brand-teal)]/50 transition-all"
          title="Call Fabneon Directly"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>Call</span>
        </a>

        <!-- Direct WhatsApp Icon Button -->
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/25 transition-all"
          title="Direct WhatsApp Chat"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          <span class="hidden md:inline">WhatsApp</span>
        </a>

        <!-- Theme Switcher -->
        <button
          @click="toggleTheme"
          class="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-muted)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--brand-teal)] transition-all cursor-pointer"
          :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          aria-label="Toggle theme"
        >
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </button>

        <!-- Primary CTA -->
        <NuxtLink to="/contact" class="hidden sm:inline-flex btn btn-primary py-2 px-4 rounded-full text-xs font-bold">
          Get Quote
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          @click="mobileOpen = !mobileOpen"
          class="lg:hidden w-9 h-9 rounded-lg border border-[var(--border-muted)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
          aria-label="Menu"
        >
          <svg v-if="!mobileOpen" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Multi-Page Drawer -->
    <div
      v-if="mobileOpen"
      class="lg:hidden bg-[var(--bg-secondary)] border-b border-[var(--border-muted)] px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto shadow-2xl"
    >
      <div class="grid grid-cols-2 gap-2">
        <NuxtLink to="/" class="mobile-nav-item">Home</NuxtLink>
        <NuxtLink to="/about" class="mobile-nav-item">About Fabneon</NuxtLink>
        <NuxtLink to="/ai-solutions" class="mobile-nav-item">AI Solutions</NuxtLink>
        <NuxtLink to="/software-development" class="mobile-nav-item">Software Dev</NuxtLink>
        <NuxtLink to="/products" class="mobile-nav-item">Products & Reviews</NuxtLink>
        <NuxtLink to="/industries" class="mobile-nav-item">Industries</NuxtLink>
        <NuxtLink to="/case-studies" class="mobile-nav-item">Case Studies</NuxtLink>
        <NuxtLink to="/portfolio" class="mobile-nav-item">Portfolio</NuxtLink>
        <NuxtLink to="/blog" class="mobile-nav-item">Blog & Insights</NuxtLink>
        <NuxtLink to="/careers" class="mobile-nav-item">Careers</NuxtLink>
      </div>

      <div class="pt-3 border-t border-[var(--border-muted)] flex flex-col gap-2">
        <div class="grid grid-cols-2 gap-2">
          <a :href="`tel:${cleanPhone}`" class="btn btn-secondary text-xs py-2.5 justify-center">Call Now</a>
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="py-2.5 px-3 rounded-lg text-xs font-bold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 text-center">WhatsApp</a>
        </div>
        <NuxtLink to="/contact" class="btn btn-primary w-full py-3 text-xs font-bold text-center justify-center">
          Consult &amp; Get Quotation
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav-item-link {
  padding: 0.48rem 0.9rem;
  border-radius: 9999px;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
  background: transparent;
  border: none;
}

.nav-item-link:hover,
.nav-item-link.is-active {
  color: var(--text-primary);
  background: rgba(0, 163, 196, 0.12);
}

.dropdown-card {
  display: block;
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  text-decoration: none;
  transition: background 0.15s ease;
}

.dropdown-card:hover {
  background: rgba(255, 255, 255, 0.05);
}

[data-theme="light"] .dropdown-card:hover {
  background: rgba(0, 0, 0, 0.04);
}

.dropdown-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-primary);
}

.dropdown-sub {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.mobile-nav-item {
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  background: var(--bg-primary);
  border: 1px solid var(--border-muted);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
}
</style>
