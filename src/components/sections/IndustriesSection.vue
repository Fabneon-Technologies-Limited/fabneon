<script setup lang="ts">
import { targetIndustries } from '../../data/siteContent';
import BorderGlow from '../BorderGlow.vue';
import { scrollToTarget } from '../../composables/useAppRouter';
</script>

<template>
  <section class="section relative overflow-hidden" id="industries" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <div class="container relative z-10">
      <!-- Section Header -->
      <div class="section-header text-center mb-14">
        <div class="badge badge-purple mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path></svg>
          Industry Verticals
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Tailored For <span class="text-gradient">Specialized Industries</span>
        </h2>
        <p class="lead text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          We combine domain-specific business logic with state-of-the-art AI automation. See how our bespoke architectures solve critical bottlenecks in your sector.
        </p>
      </div>

      <!-- Industries Grid (6 Verticals) -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <BorderGlow
          v-for="industry in targetIndustries"
          :key="industry.id"
          className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div>
            <!-- Header Icon & Name -->
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-xl font-extrabold text-[var(--text-primary)]">
                {{ industry.name }}
              </h3>
              <span class="w-10 h-10 rounded-xl bg-[var(--brand-purple)]/15 text-[var(--brand-purple-light)] flex items-center justify-center flex-shrink-0">
                <svg v-if="industry.icon === 'shopping-cart'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                <svg v-else-if="industry.icon === 'factory'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
                <svg v-else-if="industry.icon === 'graduation-cap'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-.838L12.83 2.18a2 2 0 0 0-1.66 0L2.6 10.084a1 1 0 0 0 0 1.832l8.57 7.908a2 2 0 0 0 1.66 0l8.57-7.908a1 1 0 0 0 .02-.994Z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>
                <svg v-else-if="industry.icon === 'activity'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                <svg v-else-if="industry.icon === 'briefcase'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
              </span>
            </div>

            <!-- Description -->
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
              {{ industry.description }}
            </p>

            <!-- Software Capabilities -->
            <div class="mb-4">
              <div class="text-[11px] uppercase font-bold tracking-wider text-[var(--brand-teal-light)] mb-2 font-mono">
                Software Infrastructure
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span 
                  v-for="(cap, cIdx) in industry.softwareCapabilities" 
                  :key="cIdx"
                  class="px-2 py-0.5 rounded text-[11px] bg-[var(--bg-primary)] border border-[var(--border-muted)] text-[var(--text-secondary)]"
                >
                  {{ cap }}
                </span>
              </div>
            </div>

            <!-- AI Innovations -->
            <div class="mb-6">
              <div class="text-[11px] uppercase font-bold tracking-wider text-[var(--brand-purple-light)] mb-2 font-mono">
                Applied AI Automation
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span 
                  v-for="(aiCap, aIdx) in industry.aiCapabilities" 
                  :key="aIdx"
                  class="px-2 py-0.5 rounded text-[11px] bg-[var(--brand-purple)]/10 border border-[var(--brand-purple)]/25 text-white/90"
                >
                  {{ aiCap }}
                </span>
              </div>
            </div>
          </div>

          <!-- ROI Footer -->
          <div class="pt-4 border-t border-[var(--border-muted)]">
            <div class="text-[11px] text-[var(--text-muted)] mb-1">Measurable Client ROI:</div>
            <div class="text-xs font-semibold text-[var(--brand-gold)] mb-3">
              {{ industry.measurableROI }}
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-[var(--text-muted)] font-mono text-[11px]">Real Work: {{ industry.caseStudyRef }}</span>
              <a 
                href="#contact" 
                class="font-bold text-[var(--brand-teal-light)] hover:underline cursor-pointer"
                @click.prevent="scrollToTarget('contact')"
              >
                Inquire &rarr;
              </a>
            </div>
          </div>
        </BorderGlow>
      </div>
    </div>
  </section>
</template>
