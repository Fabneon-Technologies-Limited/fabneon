<script setup lang="ts">
const emit = defineEmits<{
  (e: 'navigate', page: 'home' | 'terms' | 'privacy'): void;
}>();
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <!-- Brand & Slogan -->
        <div class="footer-brand lg:col-span-2">
          <div class="logo font-bold text-2xl flex items-center gap-2 mb-3">
            <img src="/fabneon_logo_only.png" alt="Fabneon Technologies Limited Official Logo" class="h-8 w-auto" width="32" height="32" />
            <span>Fabneon</span>
          </div>
          <p class="text-sm font-semibold text-[var(--brand-teal-light)] mb-2">
            Empowering Businesses Through Intelligent Software and AI Innovation.
          </p>
          <p class="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed mb-4">
            <strong>Fabneon Technologies Limited</strong> is a registered software and AI innovation company based in Rajshahi, Bangladesh. We architect mission-critical enterprise ERPs, cloud SaaS systems (RepairSoft, FabPharma), and custom applied AI agents across Bangladesh and 40+ countries.
          </p>
          <div class="text-xs text-[var(--text-muted)] font-mono">
            Engineering Hub: Rajshahi, Bangladesh • Est. 2024
          </div>
        </div>

        <!-- Flagship Products -->
        <div class="footer-links-group">
          <h3 class="text-[var(--text-primary)] font-semibold text-sm mb-4 uppercase tracking-wider font-mono">Proprietary Products</h3>
          <div class="footer-links flex flex-col space-y-2 text-xs sm:text-sm">
            <a href="https://repairsoft.fabneon.com" target="_blank" rel="noopener noreferrer">RepairSoft</a>
            <a href="#products">FabPharma Healthcare ERP</a>
            <a href="#products">Centraio Campus Cloud OS</a>
            <a href="#products">MMS Residential Academy</a>
            <a href="#case-studies">GKITI Video DRM Platform</a>
          </div>
        </div>

        <!-- Applied AI Solutions -->
        <div class="footer-links-group">
          <h3 class="text-[var(--text-primary)] font-semibold text-sm mb-4 uppercase tracking-wider font-mono">AI Solutions</h3>
          <div class="footer-links flex flex-col space-y-2 text-xs sm:text-sm">
            <a href="#ai-solutions">Customer Support Chatbot</a>
            <a href="#ai-solutions">AI Business Automation</a>
            <a href="#ai-solutions">AI-Powered ERP</a>
            <a href="#ai-solutions">AI Education Assistant</a>
            <a href="#ai-solutions">AI Document Processing</a>
            <a href="#ai-solutions">AI Analytics Dashboard</a>
          </div>
        </div>

        <!-- Navigation & Careers -->
        <div class="footer-links-group">
          <h3 class="text-[var(--text-primary)] font-semibold text-sm mb-4 uppercase tracking-wider font-mono">Company &amp; Careers</h3>
          <div class="footer-links flex flex-col space-y-2 text-xs sm:text-sm">
            <a href="#about">About Fabneon</a>
            <a href="#software-development">Software Development</a>
            <a href="#portfolio">Featured Portfolio</a>
            <a href="#industries">Industries Served</a>
            <a href="#careers" class="text-[var(--brand-teal-light)] font-bold">Careers (Hiring!)</a>
            <a href="#contact">Quotation &amp; Consultation</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom mt-12 pt-6 border-t border-[var(--border-muted)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-[var(--text-muted)] text-xs">&copy; 2024–2026 Fabneon Technologies Limited. All rights reserved.</p>
        <div class="footer-bottom-links flex items-center gap-6">
          <a href="/privacy" @click.prevent="emit('navigate', 'privacy')"
            class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)] transition-colors">Privacy Policy</a>
          <a href="/terms" @click.prevent="emit('navigate', 'terms')"
            class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)] transition-colors">Terms of Service</a>
          <a href="https://github.com/Fabneon-Technologies-Limited" target="_blank" rel="noopener noreferrer"
            class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)] transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/company/144157565/" target="_blank" rel="noopener noreferrer"
            class="text-[var(--text-muted)] text-xs hover:text-[var(--brand-teal-light)] transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>
  </footer>
</template>
