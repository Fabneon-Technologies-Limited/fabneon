<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';

const props = withDefaults(defineProps<{
  theme: 'light' | 'dark';
  currentPage?: string;
}>(), {
  currentPage: 'home'
});

const emit = defineEmits<{
  (e: 'toggle-theme'): void;
  (e: 'navigate', page: string): void;
}>();

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const openDropdown = ref<string | null>(null);
let closeTimer: any = null;

const logoSrc = computed(() => 
  props.theme === 'dark' ? '/fabneon_logo_dark.png' : '/fabneon_logo_light.png'
);

const showDropdown = (name: string) => {
  if (closeTimer) clearTimeout(closeTimer);
  openDropdown.value = name;
};

const hideDropdown = () => {
  closeTimer = setTimeout(() => {
    openDropdown.value = null;
  }, 160);
};

const handlePageNav = (page: string) => {
  isMobileMenuOpen.value = false;
  openDropdown.value = null;
  emit('navigate', page);
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 30;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <div class="pill-nav-wrapper">
    <header class="pill-nav" :class="{ 'is-scrolled': isScrolled }">
      <div class="nav-container">
        
        <!-- Brand Logo -->
        <a href="/" class="nav-brand" @click.prevent="handlePageNav('home')">
          <img :src="logoSrc" alt="Fabneon Technologies Limited — Premier Software Company Logo" class="nav-logo-img" width="150" height="36" />
        </a>

        <!-- Desktop Multi-Page Grouped Navigation -->
        <nav class="nav-menu">
          <button 
            type="button"
            class="pill-link"
            :class="{ 'active': currentPage === 'home' }"
            @click="handlePageNav('home')"
          >
            Home
          </button>

          <!-- Solutions Dropdown -->
          <div class="nav-dropdown-wrapper" @mouseenter="showDropdown('solutions')" @mouseleave="hideDropdown">
            <button 
              type="button"
              class="pill-link flex items-center gap-1 cursor-pointer"
              :class="{ 'active': ['services', 'ai-solutions', 'industries'].includes(currentPage || '') }"
            >
              <span>Solutions</span>
              <svg class="w-3 h-3 transition-transform" :class="{ 'rotate-180': openDropdown === 'solutions' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </button>

            <div v-if="openDropdown === 'solutions'" class="nav-dropdown-menu">
              <button type="button" @click="handlePageNav('ai-solutions')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-purple-light)]">Applied AI Solutions</div>
                <div class="dropdown-item-sub">Chatbots, RPA, AI ERP, Document OCR & Dashboards</div>
              </button>
              <button type="button" @click="handlePageNav('services')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-teal-light)]">Software Development</div>
                <div class="dropdown-item-sub">Enterprise Cloud SaaS, POS, Microservices & APIs</div>
              </button>
              <button type="button" @click="handlePageNav('industries')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-gold)]">Industries Served</div>
                <div class="dropdown-item-sub">Pharmacy, E-Commerce, Repair Labs & EdTech</div>
              </button>
            </div>
          </div>

          <!-- Products Dropdown -->
          <div class="nav-dropdown-wrapper" @mouseenter="showDropdown('products')" @mouseleave="hideDropdown">
            <button 
              type="button"
              class="pill-link flex items-center gap-1 cursor-pointer"
              :class="{ 'active': currentPage === 'products' }"
              @click="handlePageNav('products')"
            >
              <span>Products</span>
              <svg class="w-3 h-3 transition-transform" :class="{ 'rotate-180': openDropdown === 'products' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </button>

            <div v-if="openDropdown === 'products'" class="nav-dropdown-menu">
              <button type="button" @click="handlePageNav('products')" class="dropdown-item border-b border-[var(--border-muted)] pb-2 mb-1">
                <div class="dropdown-item-title">All Products &amp; Verified Reviews</div>
                <div class="dropdown-item-sub">Compare ratings, architecture &amp; live demos</div>
              </button>
              <button type="button" @click="handlePageNav('products')" class="dropdown-item">
                <div class="flex items-center justify-between">
                  <div class="dropdown-item-title">FabPharma AI OS</div>
                  <span class="text-[10px] font-bold text-amber-400">★ 5.0</span>
                </div>
                <div class="dropdown-item-sub">Best Pharmacy Software with proactive AI expiry radar</div>
              </button>
              <button type="button" @click="handlePageNav('products')" class="dropdown-item">
                <div class="flex items-center justify-between">
                  <div class="dropdown-item-title">RepairSoft</div>
                  <span class="text-[10px] font-bold text-amber-400">★ 4.9</span>
                </div>
                <div class="dropdown-item-sub">Electronics workshop repair OS &amp; parts inventory</div>
              </button>
            </div>
          </div>

          <!-- Case Studies Link -->
          <button 
            type="button"
            class="pill-link"
            :class="{ 'active': ['case-studies', 'case-study'].includes(currentPage || '') }"
            @click="handlePageNav('case-studies')"
          >
            Case Studies
          </button>

          <!-- Company Dropdown -->
          <div class="nav-dropdown-wrapper" @mouseenter="showDropdown('company')" @mouseleave="hideDropdown">
            <button 
              type="button"
              class="pill-link flex items-center gap-1 cursor-pointer"
              :class="{ 'active': ['about', 'blog', 'blog-post', 'careers'].includes(currentPage || '') }"
            >
              <span>Company</span>
              <svg class="w-3 h-3 transition-transform" :class="{ 'rotate-180': openDropdown === 'company' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </button>

            <div v-if="openDropdown === 'company'" class="nav-dropdown-menu">
              <button type="button" @click="handlePageNav('about')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-teal-light)]">About Fabneon</div>
                <div class="dropdown-item-sub">Founders story, Rajshahi engineering center &amp; values</div>
              </button>
              <button type="button" @click="handlePageNav('blog')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-purple-light)]">Engineering Blog</div>
                <div class="dropdown-item-sub">Architecture blueprints, database scaling &amp; AI research</div>
              </button>
              <button type="button" @click="handlePageNav('careers')" class="dropdown-item">
                <div class="dropdown-item-title text-[var(--brand-gold)]">Careers &amp; Open Roles</div>
                <div class="dropdown-item-sub">Join our engineering hub in Rajshahi</div>
              </button>
            </div>
          </div>

          <!-- Contact Link -->
          <button 
            type="button"
            class="pill-link"
            :class="{ 'active': currentPage === 'contact' }"
            @click="handlePageNav('contact')"
          >
            Contact
          </button>
        </nav>

        <!-- Actions & Mobile Toggle -->
        <div class="nav-actions-wrapper">
          <!-- WhatsApp Quick Contact -->
          <a 
            href="https://wa.me/8801569149839" 
            target="_blank" 
            rel="noopener noreferrer"
            class="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/25 transition-colors"
            title="Chat directly with Lead Architect on WhatsApp"
          >
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            <span>WhatsApp</span>
          </a>

          <!-- Theme Switcher -->
          <button 
            class="theme-toggle" 
            @click="emit('toggle-theme')" 
            :title="theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            aria-label="Toggle Theme"
          >
            <svg v-if="theme === 'dark'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          </button>

          <!-- Desktop CTA Button -->
          <button type="button" class="nav-cta-btn cursor-pointer" @click="handlePageNav('contact')">
            <span>Start Project</span>
          </button>

          <!-- Mobile Hamburger -->
          <button class="mobile-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen" :class="{ 'is-open': isMobileMenuOpen }" aria-label="Toggle Menu">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>

      </div>

      <!-- Mobile Dropdown Navigation -->
      <div class="mobile-menu" :class="{ 'is-open': isMobileMenuOpen }">
        <nav class="mobile-nav">
          <button type="button" class="mobile-link text-left" @click="handlePageNav('home')">Home</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('about')">About Fabneon</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('ai-solutions')">Applied AI Solutions</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('services')">Software Development</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('products')">Proprietary Products &amp; Reviews</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('case-studies')">Enterprise Case Studies</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('industries')">Industries Served</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('blog')">Engineering Blog</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('careers')">Careers</button>
          <button type="button" class="mobile-link text-left" @click="handlePageNav('contact')">Contact &amp; Quotation</button>
          <a href="https://wa.me/8801569149839" target="_blank" rel="noopener noreferrer" class="mobile-cta-btn bg-[#25D366] text-black">
            WhatsApp Live Chat
          </a>
          <button type="button" class="mobile-cta-btn mt-2 cursor-pointer" @click="handlePageNav('contact')">
            Start Project
          </button>
        </nav>
      </div>
    </header>
  </div>
</template>

<style scoped>
.nav-dropdown-wrapper {
  position: relative;
}

.nav-dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 0.6rem;
  width: 290px;
  padding: 0.5rem;
  border-radius: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  z-index: 100;
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
}

[data-theme='dark'] .nav-dropdown-menu {
  background: rgba(22, 24, 29, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

[data-theme='light'] .nav-dropdown-menu {
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
}

.dropdown-item {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border-radius: 0.75rem;
  text-align: left;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

[data-theme='dark'] .dropdown-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

[data-theme='light'] .dropdown-item:hover {
  background: rgba(0, 0, 0, 0.04);
}

.dropdown-item-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.15rem;
}

.dropdown-item-sub {
  font-size: 0.7rem;
  color: var(--text-muted);
  line-height: 1.25;
}

.pill-nav-wrapper {
  position: fixed;
  top: 1.25rem;
  left: 0.75rem;
  right: 0.75rem;
  width: auto;
  max-width: 1320px;
  margin: 0 auto;
  z-index: 1000;
  pointer-events: none;
}

.pill-nav {
  pointer-events: auto;
  width: 100%;
  height: 60px;
  border-radius: 9999px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}

[data-theme='dark'] .pill-nav {
  background: rgba(13, 15, 20, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.04);
}

[data-theme='light'] .pill-nav {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02);
}

.pill-nav.is-scrolled {
  transform: translateY(-2px);
  box-shadow: 0 16px 45px rgba(0, 0, 0, 0.55);
}

[data-theme='dark'] .pill-nav.is-scrolled {
  background: rgba(13, 15, 20, 0.96);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 45px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06);
}

[data-theme='light'] .pill-nav.is-scrolled {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 0 16px 45px rgba(0, 0, 0, 0.14), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.nav-container {
  height: 100%;
  width: 100%;
  padding: 0 0.85rem 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

/* Brand Logo */
.nav-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}

.nav-logo-img {
  height: 32px;
  width: auto;
  object-fit: contain;
  transition: transform 0.25s ease;
}

.nav-brand:hover .nav-logo-img {
  transform: scale(1.04);
}

/* Center Menu */
.nav-menu {
  display: none;
}

@media (min-width: 960px) {
  .nav-menu {
    display: flex;
    align-items: center;
    gap: 0.1rem;
    padding: 0.2rem;
    border-radius: 9999px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .nav-menu::-webkit-scrollbar {
    display: none;
  }
  
  [data-theme='dark'] .nav-menu {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  
  [data-theme='light'] .nav-menu {
    background: rgba(0, 0, 0, 0.03);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }
}

.pill-link {
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  padding: 0.35rem 0.62rem;
  border-radius: 9999px;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  display: inline-block;
  line-height: 1.2;
}

.pill-link:hover {
  color: var(--text-primary);
}

[data-theme='dark'] .pill-link:hover {
  background: rgba(255, 255, 255, 0.05);
}
[data-theme='light'] .pill-link:hover {
  background: rgba(0, 0, 0, 0.04);
}

.pill-link.active {
  color: var(--text-primary);
  font-weight: 600;
}

[data-theme='dark'] .pill-link.active {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.11);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

[data-theme='light'] .pill-link.active {
  color: #0b0c0e;
  background: rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

/* Right Actions */
.nav-actions-wrapper {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
}

.theme-toggle {
  background: transparent;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  flex-shrink: 0;
}

[data-theme='dark'] .theme-toggle {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
[data-theme='light'] .theme-toggle {
  background: rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.theme-toggle:hover {
  color: var(--brand-gold);
  transform: rotate(20deg);
  border-color: rgba(255, 215, 0, 0.4);
}

/* CTA Button */
.nav-cta-btn {
  display: none;
}

@media (min-width: 960px) {
  .nav-cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    flex-shrink: 0;
    height: 38px;
    padding: 0 1.25rem;
    background: var(--gradient-signature);
    color: #ffffff;
    font-weight: 600;
    font-size: 0.86rem;
    line-height: 1;
    text-decoration: none;
    border-radius: 9999px;
    box-shadow: 0 4px 14px rgba(0, 90, 107, 0.28);
    transition: all 0.25s ease;
  }

  .nav-cta-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(0, 90, 107, 0.4);
    filter: brightness(1.08);
  }
}

/* Mobile Toggle */
.mobile-toggle {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  width: 36px;
  height: 36px;
  background: transparent;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
}

[data-theme='dark'] .mobile-toggle {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
[data-theme='light'] .mobile-toggle {
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

@media (min-width: 960px) {
  .mobile-toggle {
    display: none;
  }
}

.mobile-toggle .bar {
  display: block;
  width: 16px;
  height: 2px;
  background-color: var(--text-primary);
  border-radius: 2px;
  transition: all 0.25s ease;
}

.mobile-toggle.is-open .bar:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}
.mobile-toggle.is-open .bar:nth-child(2) {
  opacity: 0;
}
.mobile-toggle.is-open .bar:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

/* Mobile Dropdown Menu */
.mobile-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  visibility: hidden;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
}

[data-theme='dark'] .mobile-menu {
  background: rgba(14, 16, 21, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
[data-theme='light'] .mobile-menu {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.mobile-menu.is-open {
  max-height: 480px;
  opacity: 1;
  visibility: visible;
}

.mobile-nav {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.mobile-link {
  color: var(--text-secondary);
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  padding: 0.7rem 1rem;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.mobile-link:hover {
  color: var(--text-primary);
}

[data-theme='dark'] .mobile-link:hover {
  background: rgba(255, 255, 255, 0.05);
}
[data-theme='light'] .mobile-link:hover {
  background: rgba(0, 0, 0, 0.04);
}

.mobile-cta-btn {
  margin-top: 0.75rem;
  display: block;
  text-align: center;
  padding: 0.85rem;
  background: var(--gradient-signature);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 14px;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0, 90, 107, 0.3);
}
</style>
