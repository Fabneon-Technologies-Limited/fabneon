<script setup lang="ts">
import { ref } from 'vue'

const hero = ref<HTMLElement | null>(null)

const updateSpotlight = (event: MouseEvent) => {
  if (!hero.value) return
  const bounds = hero.value.getBoundingClientRect()
  hero.value.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
  hero.value.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}
</script>

<template>
  <section id="home" ref="hero" class="hero-section" @mousemove="updateSpotlight">
    <div class="hero-grid"></div>
    <div class="hero-orb hero-orb--one"></div>
    <div class="hero-orb hero-orb--two"></div>

    <div class="site-container hero-layout">
      <div class="hero-copy reveal">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          Product design & software engineering
        </div>
        <h1>
          Complex software.<br />
          <em>Surprisingly simple.</em>
        </h1>
        <p class="hero-intro">
          Fabneon turns demanding operations into clear, useful digital products—from ERP platforms to custom business software.
        </p>
        <div class="hero-actions">
          <a class="button button--primary" href="#contact">
            Tell us what you’re building
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4" /></svg>
          </a>
          <a class="text-link" href="#work">
            Explore selected work
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div class="hero-footnote">
          <span>Designed in Bangladesh</span>
          <span class="hero-footnote-line"></span>
          <span>Built for ambitious teams</span>
        </div>
      </div>

      <div class="hero-showcase reveal reveal--delay" aria-label="A selection of Fabneon product interfaces">
        <div class="showcase-halo"></div>
        <article class="product-window product-window--back">
          <img src="/assets/images/proj_erp.png" alt="ERP analytics interface" />
        </article>
        <article class="product-window product-window--middle">
          <img src="/assets/images/proj_school.png" alt="School management interface" />
        </article>
        <article class="product-window product-window--front">
          <div class="window-bar">
            <span></span><span></span><span></span>
            <small>Live product system</small>
          </div>
          <img src="/assets/images/proj_pos.png" alt="Point of sale analytics interface" />
        </article>
        <div class="floating-note floating-note--top">
          <span class="note-icon">✦</span>
          Thoughtful by default
        </div>
        <div class="floating-note floating-note--bottom">
          <strong>01</strong>
          <span>One connected<br />operating view</span>
        </div>
      </div>
    </div>

    <div class="site-container hero-ribbon reveal">
      <p>Where we create the most value</p>
      <div class="ribbon-items">
        <span>ERP & operations</span>
        <span>Custom platforms</span>
        <span>Product UX</span>
        <span>Systems modernization</span>
      </div>
    </div>
  </section>
</template>
