<script setup lang="ts">
import HeroCarousel from '../HeroCarousel.vue';
import { teamMembers } from '../../data/siteContent';
import { scrollToTarget } from '../../composables/useAppRouter';
</script>

<template>
  <section class="section section-alt relative overflow-hidden" id="about" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <!-- Background subtle radial lights -->
    <div class="absolute -top-32 right-0 w-96 h-96 bg-[var(--brand-teal)]/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="container relative z-10">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- Left Side: Brand Story, Leadership & Architectural Values (7 cols) -->
        <div class="lg:col-span-7 text-left">
          <div class="badge badge-teal mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            About Fabneon Technologies Limited
          </div>
          
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Empowering Businesses Through <br class="hidden sm:inline">
            <span class="text-gradient">Intelligent Software &amp; AI</span>
          </h2>

          <p class="lead text-base sm:text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
            Founded in <strong>2024</strong> and headquartered in <strong>Rajshahi, Bangladesh</strong>, <strong>Fabneon Technologies Limited</strong> was established to bridge the gap between high-level engineering and real-world commercial impact. Under the leadership of <strong>Mahfuz Ahmad</strong> (Founder &amp; Lead Engineer), we engineer mission-critical enterprise ERPs, cloud SaaS operating systems, and production applied AI pipelines.
          </p>

          <p class="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed">
            We don't build generic brochureware. We build sovereign software systems that manage millions in daily commerce, protect intellectual property with forensic video DRM for government-accredited academies (such as Global Knowledge Institute — BTEB Code 23415), and eliminate pharmaceutical waste through proactive AI batch radars.
          </p>

          <!-- Core Pillars Grid -->
          <div class="grid sm:grid-cols-3 gap-4 mb-8">
            <div class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="text-2xl font-extrabold text-[var(--brand-teal-light)] mb-1">2024</div>
              <div class="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">Founding Year</div>
            </div>
            <div class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="text-2xl font-extrabold text-[var(--brand-purple-light)] mb-1">Rajshahi</div>
              <div class="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">Engineering Center</div>
            </div>
            <div class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="text-2xl font-extrabold text-[var(--brand-gold)] mb-1">40+</div>
              <div class="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">Global Reach</div>
            </div>
          </div>

          <!-- Quick Action Buttons -->
          <div class="flex flex-wrap gap-4">
            <a 
              href="#case-studies" 
              class="btn btn-primary"
              @click.prevent="scrollToTarget('case-studies')"
            >
              Explore Client Results
            </a>
            <a 
              href="#contact" 
              class="btn btn-secondary"
              @click.prevent="scrollToTarget('contact')"
            >
              Consult With Our Team
            </a>
          </div>
        </div>

        <!-- Right Side: Coverflow Team Carousel & Leadership (5 cols) -->
        <div class="lg:col-span-5 flex flex-col justify-center items-center relative w-full">
          <div class="text-center mb-4">
            <span class="text-xs uppercase tracking-wider font-bold text-[var(--text-muted)] font-mono">
              Engineering Leadership &amp; Talent
            </span>
          </div>
          <div class="flex justify-center items-center h-[380px] sm:h-[420px] relative w-full">
            <HeroCarousel :items="teamMembers" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
