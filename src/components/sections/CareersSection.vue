<script setup lang="ts">
import { careerPositions } from '../../data/siteContent';
import BorderGlow from '../BorderGlow.vue';
</script>

<template>
  <section class="section section-alt relative overflow-hidden" id="careers" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <div class="container relative z-10">
      <!-- Section Header -->
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>
          Join Our Engineering Team
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Build The Future At <span class="text-gradient">Fabneon</span>
        </h2>
        <p class="lead text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          We are engineering the backbone of modern enterprise software and applied AI. Headquartered in Rajshahi with remote-friendly culture across Bangladesh, we look for builders who obsess over craft and speed.
        </p>
      </div>

      <!-- Engineering Culture & Perks Highlights -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
          <div class="w-10 h-10 rounded-full bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          </div>
          <h4 class="font-bold text-sm mb-1 text-[var(--text-primary)]">Engineering First</h4>
          <p class="text-xs text-[var(--text-secondary)]">Zero bureaucracy. Direct impact on production systems serving thousands daily.</p>
        </div>

        <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
          <div class="w-10 h-10 rounded-full bg-[var(--brand-purple)]/15 text-[var(--brand-purple-light)] flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 0 1 10 10h-10V2z"></path><path d="M12 12 2.1 12.5"></path></svg>
          </div>
          <h4 class="font-bold text-sm mb-1 text-[var(--text-primary)]">AI Research Lab</h4>
          <p class="text-xs text-[var(--text-secondary)]">Dedicated compute budget to experiment with state-of-the-art open-source LLMs.</p>
        </div>

        <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
          <div class="w-10 h-10 rounded-full bg-[var(--brand-gold)]/15 text-[var(--brand-gold)] flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
          </div>
          <h4 class="font-bold text-sm mb-1 text-[var(--text-primary)]">Competitive Pay</h4>
          <p class="text-xs text-[var(--text-secondary)]">Top-tier compensation packages, project milestone bonuses, and tech allowances.</p>
        </div>

        <div class="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
          <div class="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
          <h4 class="font-bold text-sm mb-1 text-[var(--text-primary)]">Rajshahi &amp; Remote</h4>
          <p class="text-xs text-[var(--text-secondary)]">Work from our modern Rajshahi tech office or anywhere across Bangladesh.</p>
        </div>
      </div>

      <!-- Open Positions List -->
      <div class="space-y-6">
        <h3 class="text-xl font-bold mb-4 text-[var(--text-primary)]">Current Open Positions (3)</h3>

        <BorderGlow
          v-for="pos in careerPositions"
          :key="pos.id"
          className="rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div class="flex-1">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] border border-[var(--brand-teal)]/30">
                {{ pos.department }}
              </span>
              <span class="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[var(--bg-primary)] border border-[var(--border-muted)] text-[var(--text-muted)]">
                {{ pos.type }}
              </span>
              <span class="text-xs text-[var(--text-muted)] font-mono">
                {{ pos.experience }}
              </span>
            </div>

            <h4 class="text-xl font-extrabold text-[var(--text-primary)] mb-2">
              {{ pos.title }}
            </h4>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4 max-w-2xl">
              {{ pos.description }}
            </p>

            <div class="flex flex-wrap gap-2">
              <span 
                v-for="(req, rIdx) in pos.requirements" 
                :key="rIdx"
                class="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-[var(--brand-purple)]"></span>
                <span>{{ req }}</span>
              </span>
            </div>
          </div>

          <div class="flex-shrink-0 flex flex-col sm:flex-row md:flex-col gap-3">
            <a 
              :href="`mailto:careers@fabneon.com?subject=[Job Application] ${encodeURIComponent(pos.title)}&body=Hello Fabneon Team,%0D%0A%0D%0AI am applying for the ${encodeURIComponent(pos.title)} position.%0D%0A%0D%0AGitHub / Portfolio: %0D%0AYears of Experience: %0D%0AAttached Resume / CV:%0D%0A%0D%0AThank you!`"
              class="btn btn-primary text-xs sm:text-sm font-semibold py-2.5 px-6 text-center"
            >
              Apply via Email
            </a>
            <a 
              href="https://wa.me/8801569149839" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn btn-secondary text-xs sm:text-sm font-semibold py-2.5 px-4 text-center inline-flex items-center justify-center gap-1.5"
            >
              <span>Quick WhatsApp</span>
            </a>
          </div>
        </BorderGlow>
      </div>

      <!-- General Application Note -->
      <div class="mt-10 p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-center max-w-2xl mx-auto">
        <h4 class="font-bold text-sm text-[var(--text-primary)] mb-1">Don't see your exact role?</h4>
        <p class="text-xs text-[var(--text-secondary)] mb-4">
          We are always looking for exceptional engineers, systems architects, and AI researchers. Send your GitHub or portfolio to <a href="mailto:careers@fabneon.com" class="text-[var(--brand-teal-light)] font-bold hover:underline">careers@fabneon.com</a>.
        </p>
      </div>
    </div>
  </section>
</template>
