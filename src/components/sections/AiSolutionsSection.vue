<script setup lang="ts">
import { ref } from 'vue';
import { aiSolutions, type AISolution } from '../../data/siteContent';
import BorderGlow from '../BorderGlow.vue';
import { scrollToTarget } from '../../composables/useAppRouter';

const selectedSolution = ref<AISolution>(aiSolutions[0]);

const selectSolution = (sol: AISolution) => {
  selectedSolution.value = sol;
};
</script>

<template>
  <section class="section relative overflow-hidden" id="ai-solutions" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <!-- Background atmospheric glow -->
    <div class="absolute top-1/4 -left-48 w-96 h-96 bg-[var(--brand-purple)]/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-1/4 -right-48 w-96 h-96 bg-[var(--brand-teal)]/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="container relative z-10">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <div class="badge badge-purple mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 0 1 10 10h-10V2z"></path><path d="M12 12 2.1 12.5"></path></svg>
          Applied Artificial Intelligence
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Intelligent <span class="text-gradient">AI Solutions</span> For Modern Enterprises
        </h2>
        <p class="lead text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          Empowering Businesses Through Intelligent Software and AI Innovation. We engineer custom-trained conversational agents, autonomous back-office workflows, and predictive machine learning models tailored for Bangladesh and global markets.
        </p>
      </div>

      <!-- Quick Solution Selector Pills (6 Core AI Capabilities) -->
      <div class="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 max-w-4xl mx-auto">
        <button
          v-for="sol in aiSolutions"
          :key="sol.id"
          @click="selectSolution(sol)"
          class="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer border"
          :class="selectedSolution.id === sol.id 
            ? 'bg-[var(--brand-purple)] text-white border-[var(--brand-purple)] shadow-[0_0_20px_rgba(139,92,246,0.35)] scale-105' 
            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-muted)] hover:border-[var(--brand-purple)]/50 hover:text-white'"
        >
          <span class="w-2 h-2 rounded-full" :class="selectedSolution.id === sol.id ? 'bg-white' : 'bg-[var(--brand-purple)]'"></span>
          <span>{{ sol.title }}</span>
        </button>
      </div>

      <!-- Detailed Active AI Solution Interactive Card -->
      <div class="grid lg:grid-cols-12 gap-8 items-stretch">
        <!-- Left: Feature Details & Target Market (7 cols) -->
        <div class="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-xl relative overflow-hidden">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] border border-[var(--brand-teal)]/30">
                Target: {{ selectedSolution.targetAudience }}
              </span>
              <span class="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                {{ selectedSolution.badge }}
              </span>
            </div>

            <h3 class="text-2xl sm:text-3xl font-extrabold mb-3 text-[var(--text-primary)]">
              {{ selectedSolution.title }}
            </h3>

            <p class="text-sm sm:text-base text-[var(--text-secondary)] mb-6 leading-relaxed">
              {{ selectedSolution.description }}
            </p>

            <!-- Key Architectural Features -->
            <div class="space-y-3 mb-6">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Core Capabilities</h4>
              <div 
                v-for="(feat, idx) in selectedSolution.features" 
                :key="idx"
                class="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
              >
                <div class="w-5 h-5 rounded-full bg-[var(--brand-purple)]/20 text-[var(--brand-purple-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span>{{ feat }}</span>
              </div>
            </div>
          </div>

          <!-- Metrics and Real World Client Project -->
          <div class="pt-6 border-t border-[var(--border-muted)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div class="text-xs text-[var(--text-muted)] mb-1">Measurable Impact:</div>
              <div class="text-xs sm:text-sm font-bold text-[var(--brand-teal-light)]">
                {{ selectedSolution.metrics }}
              </div>
            </div>
            <a 
              href="#contact" 
              class="btn btn-primary btn-sm flex-shrink-0"
              @click.prevent="scrollToTarget('contact')"
            >
              Consult On {{ selectedSolution.title }}
            </a>
          </div>
        </div>

        <!-- Right: Interactive Demonstration & Architecture Simulator (5 cols) -->
        <div class="lg:col-span-5 flex flex-col rounded-2xl bg-[#090b10] border border-white/10 p-6 shadow-2xl relative overflow-hidden">
          <div class="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-xs font-bold uppercase tracking-wider text-white/90">
                {{ selectedSolution.interactiveDemo.badge }}
              </span>
            </div>
            <span class="text-[11px] text-white/60 font-mono">Real-Time Simulator</span>
          </div>

          <!-- Interactive Simulator Console -->
          <div class="flex-1 flex flex-col justify-between space-y-4">
            <div>
              <div class="text-xs font-semibold text-white/70 mb-1.5 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-[var(--brand-gold)]"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
                Input Context / Query:
              </div>
              <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white/90 font-mono leading-relaxed">
                "{{ selectedSolution.interactiveDemo.samplePrompt }}"
              </div>
            </div>

            <div>
              <div class="text-xs font-semibold text-white/70 mb-1.5 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-400"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                AI Reasoning & Execution:
              </div>
              <div class="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs sm:text-sm text-emerald-200 leading-relaxed font-sans">
                {{ selectedSolution.interactiveDemo.sampleResponse }}
              </div>
            </div>

            <!-- Key Metric Box -->
            <div class="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
              <div class="p-3 rounded-lg bg-white/5 text-center">
                <div class="text-[11px] text-white/60 mb-0.5">{{ selectedSolution.interactiveDemo.metricLabel }}</div>
                <div class="text-lg font-extrabold text-white">{{ selectedSolution.interactiveDemo.metricValue }}</div>
              </div>
              <div class="p-3 rounded-lg bg-white/5 text-center">
                <div class="text-[11px] text-white/60 mb-0.5">Deployment Ready</div>
                <div class="text-lg font-extrabold text-[var(--brand-teal-light)]">100% Cloud API</div>
              </div>
            </div>

            <!-- Technology Stack Badges -->
            <div class="pt-2">
              <div class="text-[11px] uppercase tracking-wider text-white/50 mb-2 font-mono">Engineered With</div>
              <div class="flex flex-wrap gap-1.5">
                <span 
                  v-for="tech in selectedSolution.techStack" 
                  :key="tech"
                  class="px-2.5 py-1 rounded-md text-[11px] bg-white/10 text-white/80 font-mono"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid of All 6 AI Solutions Cards -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        <BorderGlow 
          v-for="sol in aiSolutions" 
          :key="sol.id"
          className="p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
          @click="selectSolution(sol)"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-purple)]/15 text-[var(--brand-purple-light)] border border-[var(--brand-purple)]/25">
                {{ sol.targetAudience }}
              </span>
              <span class="text-[11px] font-mono text-[var(--text-muted)]">{{ sol.badge }}</span>
            </div>
            <h4 class="text-lg font-bold mb-2 text-[var(--text-primary)]">{{ sol.title }}</h4>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              {{ sol.summary }}
            </p>
          </div>

          <div class="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between">
            <span class="text-xs font-semibold text-[var(--brand-teal-light)]">View Live Simulator &rarr;</span>
            <span class="text-[11px] text-[var(--text-muted)]">Sub-second Latency</span>
          </div>
        </BorderGlow>
      </div>
    </div>
  </section>
</template>
