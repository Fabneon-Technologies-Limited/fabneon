<script setup lang="ts">
import { flagshipProducts } from '../../data/siteContent';
import BorderGlow from '../BorderGlow.vue';
import { scrollToTarget } from '../../composables/useAppRouter';
</script>

<template>
  <section class="section section-alt relative overflow-hidden" id="products" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <div class="container relative z-10">
      <!-- Section Header -->
      <div class="section-header text-center mb-14">
        <div class="badge badge-gold mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>
          Proprietary Software Systems
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Flagship <span class="text-gradient">SaaS &amp; ERP Products</span>
        </h2>
        <p class="lead text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          Proven, production-tested operating systems engineered by Fabneon Technologies Limited. From hardware repair labs to multi-branch pharmacies and academic campuses.
        </p>
      </div>

      <!-- Flagship Products Grid -->
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-10">
        <BorderGlow
          v-for="product in flagshipProducts"
          :key="product.id"
          className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-2xl"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div>
            <!-- Header Badges -->
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-gold)]/15 text-[var(--brand-gold)] border border-[var(--brand-gold)]/30">
                {{ product.badge }}
              </span>
              <span class="text-xs font-semibold text-[var(--text-muted)] font-mono">
                {{ product.category }}
              </span>
            </div>

            <!-- Title & Tagline -->
            <h3 class="text-2xl sm:text-3xl font-extrabold mb-2 text-[var(--text-primary)]">
              {{ product.name }}
            </h3>
            <p class="text-xs sm:text-sm font-semibold text-[var(--brand-teal-light)] mb-4">
              {{ product.tagline }}
            </p>

            <!-- Product Visual Mockup / Screen Preview -->
            <div class="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-6 border border-white/10 group">
              <img 
                :src="product.image" 
                :alt="`${product.name} — Fabneon Technologies Limited`"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width="600"
                height="320"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0E0F12] via-[#0E0F12]/40 to-transparent"></div>
              
              <!-- Live Indicator Overlay -->
              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-black/75 backdrop-blur-md text-white border border-white/15 flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  High-Throughput Architecture
                </span>
                <span v-if="product.liveUrl" class="px-2.5 py-1 rounded-md text-[11px] font-mono bg-black/75 backdrop-blur-md text-[var(--brand-teal-light)] border border-white/15">
                  Live Production URL
                </span>
              </div>
            </div>

            <!-- Description -->
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              {{ product.description }}
            </p>

            <!-- Feature Checkpoints -->
            <div class="space-y-2.5 mb-8">
              <div 
                v-for="(feature, fIdx) in product.features" 
                :key="fIdx"
                class="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
              >
                <div class="w-4 h-4 rounded-full bg-[var(--brand-teal)]/20 text-[var(--brand-teal-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span>{{ feature }}</span>
              </div>
            </div>
          </div>

          <!-- Metrics Strip & Action CTA -->
          <div>
            <!-- Measurable Performance Metrics Grid -->
            <div class="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] mb-6 text-center">
              <div v-for="(metric, mIdx) in product.metrics" :key="mIdx">
                <div class="text-[10px] sm:text-[11px] text-[var(--text-muted)] mb-0.5">{{ metric.label }}</div>
                <div class="text-sm sm:text-base font-extrabold text-[var(--text-primary)]">{{ metric.value }}</div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-3">
              <a 
                v-if="product.liveUrl" 
                :href="product.liveUrl" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="btn btn-primary flex-1 text-center justify-center text-xs sm:text-sm py-3 font-semibold"
              >
                Launch {{ product.name }} &rarr;
              </a>
              <a 
                v-else
                href="#contact"
                class="btn btn-primary flex-1 text-center justify-center text-xs sm:text-sm py-3 font-semibold"
                @click.prevent="scrollToTarget('contact')"
              >
                Request Product Demo
              </a>
              <a 
                href="#case-studies" 
                class="btn btn-secondary text-xs sm:text-sm py-3 px-4 font-semibold"
                @click.prevent="scrollToTarget('case-studies')"
              >
                Case Study
              </a>
            </div>
          </div>
        </BorderGlow>
      </div>
    </div>
  </section>
</template>
