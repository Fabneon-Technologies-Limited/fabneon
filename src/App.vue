<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import StudioSection from './components/StudioSection.vue'
import ContactSection from './components/ContactSection.vue'
import TermsAndConditions from './components/TermsAndConditions.vue'
import PrivacyPolicy from './components/PrivacyPolicy.vue'

const currentPage = ref<'home' | 'terms' | 'privacy'>('home')
const currentYear = new Date().getFullYear()
let revealObserver: IntersectionObserver | null = null

const setupReveal = () => {
  revealObserver?.disconnect()

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'))
    return
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )

  document.querySelectorAll('.reveal').forEach((element) => revealObserver?.observe(element))
}

const navigateTo = (page: 'home' | 'terms' | 'privacy') => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'auto' })
}

const navigateHome = async (hash: string) => {
  currentPage.value = 'home'
  await nextTick()
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(setupReveal)
onBeforeUnmount(() => revealObserver?.disconnect())
watch(currentPage, async () => {
  await nextTick()
  if (currentPage.value === 'home') setupReveal()
})
</script>

<template>
  <div class="app-shell">
    <SiteNav @navigate-home="navigateHome" />

    <main v-if="currentPage === 'home'" id="main-content">
      <HeroSection />
      <WorkSection />
      <StudioSection />
      <ContactSection />
    </main>

    <TermsAndConditions v-else-if="currentPage === 'terms'" @back="navigateTo('home')" />
    <PrivacyPolicy v-else @back="navigateTo('home')" />

    <footer class="site-footer">
      <div class="site-container footer-main">
        <div class="footer-brand">
          <a href="#home" aria-label="Fabneon home" @click.prevent="navigateHome('#home')">
            <img src="/fabneon_logo_dark.png" alt="Fabneon" />
          </a>
          <p>Clear digital products for complex business operations.</p>
        </div>
        <div class="footer-column">
          <span>Explore</span>
          <a href="#work" @click.prevent="navigateHome('#work')">Selected work</a>
          <a href="#capabilities" @click.prevent="navigateHome('#capabilities')">Capabilities</a>
          <a href="#studio" @click.prevent="navigateHome('#studio')">The studio</a>
        </div>
        <div class="footer-column">
          <span>Connect</span>
          <a href="mailto:business@fabneon.com">Email us</a>
          <a href="tel:+8801569149839">Call Fabneon</a>
          <a href="https://www.linkedin.com/company/fabneon" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
        <div class="footer-signoff">
          <span>Have a complicated idea?</span>
          <a href="#contact" @click.prevent="navigateHome('#contact')">Let’s make it feel simple. <b>↗</b></a>
        </div>
      </div>
      <div class="site-container footer-bottom">
        <p>© {{ currentYear }} Fabneon. Rajshahi, Bangladesh.</p>
        <div>
          <button type="button" @click="navigateTo('privacy')">Privacy</button>
          <button type="button" @click="navigateTo('terms')">Terms</button>
        </div>
      </div>
    </footer>
  </div>
</template>
