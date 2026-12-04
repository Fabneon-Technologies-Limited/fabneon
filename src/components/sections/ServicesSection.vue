<script setup lang="ts">
import BorderGlow from '../BorderGlow.vue';
import { scrollToTarget } from '../../composables/useAppRouter';

const softwareServices = [
  {
    title: 'Custom Enterprise Software',
    badge: 'Mission-Critical Architecture',
    color: 'var(--brand-teal)',
    description: 'Tailored enterprise software designed for high-throughput transactional environments. Engineered with modular clean architecture, domain-driven design, and sub-second query latency.',
    capabilities: ['Sub-second PostgreSQL & Redis Ledgers', 'High-Concurrency Event Queues', 'Custom Business Logic Automation', 'Strict Role-Based Access Control (RBAC)']
  },
  {
    title: 'Cloud SaaS & Microservices',
    badge: 'Multi-Tenant Scale',
    color: 'var(--brand-purple)',
    description: 'Scalable multi-tenant cloud platforms engineered to serve thousands of concurrent businesses. Zero-downtime deployment pipelines with automated horizontal autoscaling.',
    capabilities: ['Multi-Tenant Tenant Isolation', 'Docker & Kubernetes Orchestration', 'Automated Daily Backups & Disaster Recovery', 'Subscription Billing & Usage Metering']
  },
  {
    title: 'AI-Integrated ERP Systems',
    badge: 'Intelligent Operations',
    color: 'var(--brand-gold)',
    description: 'End-to-end Enterprise Resource Planning systems connecting multi-branch inventories, double-entry financial accounting, supplier purchase orders, and predictive AI analytics.',
    capabilities: ['Real-Time Double-Entry Ledgers', 'Multi-Warehouse FIFO/LIFO Tracking', 'Automated WhatsApp & SMS Alerts', 'Predictive Stockout Forecasting']
  },
  {
    title: 'High-Speed Retail POS & Hardware OS',
    badge: 'Sub-Second Billing',
    color: 'var(--brand-teal)',
    description: 'Point of sale software built for high-stress retail counters. Offline-first synchronization with instant thermal ESC/POS receipt generation and barcode hardware integration.',
    capabilities: ['Sub-second Barcode & SKU Lookup', 'Thermal Receipt Printing (ESC/POS)', 'Offline-First Local SQLite Caching', 'Automated Daily Cashier Drawer Balance']
  },
  {
    title: 'Cross-Platform Mobile Applications',
    badge: 'iOS & Android Native',
    color: 'var(--brand-purple)',
    description: 'Fluid 60fps native and Flutter mobile applications engineered for enterprise workflows. Features real-time GPS telemetry, push notifications, and offline caching.',
    capabilities: ['Flutter Cross-Platform Architecture', 'Live Geolocation & Fleet Telemetry', 'Forensic Watermark Video DRM', 'Biometric Fingerprint & Face Auth']
  },
  {
    title: 'API Ecosystems & Security Audits',
    badge: 'Enterprise Security',
    color: 'var(--brand-gold)',
    description: 'High-security REST and GraphQL API gateways with granular rate limiting, OAuth2/JWT security tokens, bank-grade encryption, and automated vulnerability audits.',
    capabilities: ['Payment Gateway Integrations (bKash/Nagad/SSL)', 'Zero-Trust API Gateway Architecture', 'Automated Penetration & Stress Testing', 'GDPR & ISO Standard Security Audits']
  }
];
</script>

<template>
  <section class="section relative overflow-hidden" id="software-development" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <!-- Supporting alias anchor for existing #services bookmarks -->
    <div id="services" style="position: absolute; top: -110px;"></div>

    <div class="container relative z-10">
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          Enterprise Engineering
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Full-Lifecycle <span class="text-gradient">Software Development</span>
        </h2>
        <p class="lead text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          Empowering Businesses Through Intelligent Software and AI Innovation. We architect resilient systems built to handle millions of transactions with sub-second response times.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <BorderGlow 
          v-for="(svc, idx) in softwareServices" 
          :key="idx"
          className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl" 
          backgroundColor="var(--bg-secondary)" 
          :animated="true"
        >
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] border border-[var(--brand-teal)]/25">
                {{ svc.badge }}
              </span>
              <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5" :style="{ color: svc.color }">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"></path></svg>
              </div>
            </div>

            <h3 class="text-xl font-extrabold text-[var(--text-primary)] mb-2">
              {{ svc.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
              {{ svc.description }}
            </p>

            <div class="space-y-2 mb-6">
              <div 
                v-for="(cap, cIdx) in svc.capabilities" 
                :key="cIdx"
                class="flex items-start gap-2 text-xs text-[var(--text-muted)]"
              >
                <div class="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span>{{ cap }}</span>
              </div>
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs">
            <span class="text-[var(--text-muted)] font-mono text-[11px]">Production SLA: 99.98%</span>
            <a 
              href="#contact" 
              class="font-bold text-[var(--brand-teal-light)] hover:underline cursor-pointer"
              @click.prevent="scrollToTarget('contact')"
            >
              Inquire &rarr;
            </a>
          </div>
        </BorderGlow>
      </div>
    </div>
  </section>
</template>
