<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits<{
  navigateHome: [hash: string]
}>()

const menuOpen = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Studio', href: '#studio' },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}

const closeMenu = () => {
  menuOpen.value = false
}

const navigate = (hash: string) => {
  closeMenu()
  emit('navigateHome', hash)
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled }">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="nav-shell">
      <a class="brand" href="#home" aria-label="Fabneon home" @click.prevent="navigate('#home')">
        <img src="/fabneon_logo_dark.png" alt="Fabneon" />
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a v-for="link in links" :key="link.href" :href="link.href" @click.prevent="navigate(link.href)">{{ link.label }}</a>
      </nav>

      <div class="nav-actions">
        <a class="nav-cta" href="#contact" @click.prevent="navigate('#contact')">
          Start a project
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11M11 6l4 4-4 4" />
          </svg>
        </a>
        <button
          class="menu-button"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <nav
      id="mobile-navigation"
      class="mobile-nav"
      :class="{ 'mobile-nav--open': menuOpen }"
      aria-label="Mobile navigation"
    >
      <a v-for="link in links" :key="link.href" :href="link.href" @click.prevent="navigate(link.href)">
        {{ link.label }}
      </a>
      <a href="#contact" @click.prevent="navigate('#contact')">Start a project</a>
    </nav>
  </header>
</template>
