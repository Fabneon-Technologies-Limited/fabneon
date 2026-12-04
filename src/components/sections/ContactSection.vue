<script setup lang="ts">
import { ref, computed } from 'vue';
import { projectTypes, projectScales, projectTimelines } from '../../data/siteContent';

const activeTab = ref<'quote' | 'direct'>('quote');

// Quotation Estimator State
const selectedType = ref(projectTypes[0].id);
const selectedScale = ref(projectScales[1].id);
const selectedTimeline = ref(projectTimelines[1].id);

const quoteName = ref('');
const quoteEmail = ref('');
const quoteNotes = ref('');

// Direct Contact Form State
const contactForm = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const isContactSubmitting = ref(false);
const contactSent = ref(false);

const activeTypeObj = computed(() => projectTypes.find(t => t.id === selectedType.value) || projectTypes[0]);
const activeScaleObj = computed(() => projectScales.find(s => s.id === selectedScale.value) || projectScales[1]);
const activeTimelineObj = computed(() => projectTimelines.find(t => t.id === selectedTimeline.value) || projectTimelines[1]);

// Submission Handler for Instant Quotation
const handleQuoteSubmit = () => {
  if (!quoteName.value.trim() || !quoteEmail.value.trim()) return;
  isContactSubmitting.value = true;

  const recipient = 'contact@fabneon.com';
  const mailSubject = encodeURIComponent(`[Quotation Request] ${activeTypeObj.value.label} — ${activeScaleObj.value.label}`);
  const mailBody = encodeURIComponent(
    `Hello Fabneon Engineering Team,\n\n` +
    `I would like to request a formal quotation and technical consultation for:\n\n` +
    `• Solution Type: ${activeTypeObj.value.label} (${activeTypeObj.value.subtitle})\n` +
    `• Target Scale: ${activeScaleObj.value.label} (${activeScaleObj.value.subtitle})\n` +
    `• Desired Timeline: ${activeTimelineObj.value.label}\n\n` +
    `Client Name: ${quoteName.value}\n` +
    `Client Email: ${quoteEmail.value}\n` +
    `Additional Notes / Requirements:\n${quoteNotes.value || 'None specified'}\n\n` +
    `---\n` +
    `Requested via Fabneon Official Quotation Builder (https://fabneon.com)`
  );

  const mailtoUri = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  const a = document.createElement('a');
  a.href = mailtoUri;
  a.click();

  setTimeout(() => {
    isContactSubmitting.value = false;
    contactSent.value = true;
  }, 400);
};

// WhatsApp Quotation Quick Link
const quoteWhatsAppUri = computed(() => {
  const text = encodeURIComponent(
    `Hello Fabneon Architects! I would like a quotation for:\n` +
    `• Solution: ${activeTypeObj.value.label}\n` +
    `• Scale: ${activeScaleObj.value.label}\n` +
    `• Timeline: ${activeTimelineObj.value.label}\n` +
    `Client Name: ${quoteName.value || 'Prospective Client'}`
  );
  return `https://wa.me/8801569149839?text=${text}`;
});

// Standard Direct Contact Submit
const handleDirectSubmit = () => {
  if (!contactForm.value.name.trim() || !contactForm.value.email.trim() || !contactForm.value.message.trim()) return;
  isContactSubmitting.value = true;
  
  const recipient = 'contact@fabneon.com';
  const mailSubject = encodeURIComponent(`[Fabneon Enterprise Inquiry] ${contactForm.value.subject || 'Project Consultation'}`);
  const mailBody = encodeURIComponent(
    `Hello Fabneon Engineering Team,\n\n` +
    `Client Name: ${contactForm.value.name}\n` +
    `Client Email: ${contactForm.value.email}\n` +
    `Project Scope: ${contactForm.value.subject || 'Not Specified'}\n\n` +
    `Project Requirements:\n${contactForm.value.message}\n\n` +
    `---\n` +
    `Sent from Fabneon Official Portal (https://fabneon.com)`
  );

  const mailtoUri = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  const a = document.createElement('a');
  a.href = mailtoUri;
  a.click();

  setTimeout(() => {
    isContactSubmitting.value = false;
    contactSent.value = true;
  }, 400);
};

const resetForm = () => {
  contactSent.value = false;
};
</script>

<template>
  <section class="section relative overflow-hidden" id="contact" style="padding-top: 5.5rem; padding-bottom: 5.5rem; scroll-margin-top: 110px;">
    <!-- Background atmospheric glow -->
    <div class="absolute top-1/3 -left-48 w-96 h-96 bg-[var(--brand-teal)]/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="container relative z-10">
      <div class="contact-grid grid lg:grid-cols-12 gap-12 items-start">
        <!-- Left Column: Corporate Information & Channels (5 cols) -->
        <div class="lg:col-span-5 flex flex-col justify-center">
          <div class="badge badge-teal mb-4 self-start inline-flex items-center gap-1.5 px-3 py-1 text-xs">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            Clear Quotation &amp; Consultation
          </div>

          <h2 class="mb-4 text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            Consult With Our <span class="text-gradient">Architects</span>
          </h2>

          <p class="mb-8 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Empowering Businesses Through Intelligent Software and AI Innovation. Connect directly with our lead engineers in Rajshahi to scope your enterprise ERP, SaaS product, or custom applied AI solution.
          </p>

          <!-- Direct Channels -->
          <div class="space-y-6 mb-8">
            <div class="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)] flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
              </div>
              <div>
                <div class="text-xs text-[var(--text-muted)] font-semibold uppercase">Official Email</div>
                <a href="mailto:contact@fabneon.com" class="text-sm sm:text-base font-bold text-[var(--text-primary)] hover:text-[var(--brand-teal-light)] transition-colors">
                  contact@fabneon.com
                </a>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--brand-purple)]/15 text-[var(--brand-purple-light)] flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <div class="text-xs text-[var(--text-muted)] font-semibold uppercase">Direct Phone</div>
                <a href="tel:+8801569149839" class="text-sm sm:text-base font-bold text-[var(--text-primary)] hover:text-[var(--brand-purple-light)] transition-colors">
                  +8801569-149839
                </a>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500/15 text-emerald-400 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </div>
              <div>
                <div class="text-xs text-[var(--text-muted)] font-semibold uppercase">Corporate WhatsApp</div>
                <a href="https://wa.me/8801569149839" target="_blank" rel="noopener noreferrer" class="text-sm sm:text-base font-bold text-emerald-400 hover:underline">
                  Chat With Lead Architect
                </a>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--brand-gold)]/15 text-[var(--brand-gold)] flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <div class="text-xs text-[var(--text-muted)] font-semibold uppercase">Engineering Center</div>
                <span class="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  Rajshahi, Bangladesh
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Interactive Quotation Builder & Consultation Form (7 cols) -->
        <div class="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl">
          <!-- Mode Switcher -->
          <div class="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 mb-8">
            <button
              type="button"
              @click="activeTab = 'quote'"
              class="flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center"
              :class="activeTab === 'quote' 
                ? 'bg-[#6B3FA0] text-white shadow-md' 
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'"
            >
              Instant Quotation Estimator
            </button>
            <button
              type="button"
              @click="activeTab = 'direct'"
              class="flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center"
              :class="activeTab === 'direct' 
                ? 'bg-[#6B3FA0] text-white shadow-md' 
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'"
            >
              Direct Consultation Message
            </button>
          </div>

          <!-- SUCCESS STATE -->
          <div v-if="contactSent" class="text-center py-12">
            <div class="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 class="text-2xl font-bold mb-2 text-[var(--text-primary)]">Inquiry Dispatched!</h3>
            <p class="text-sm text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
              Your inquiry has been formulated. Our engineering team at <strong>contact@fabneon.com</strong> will review your technical requirements and respond with a formal quotation within 24 hours.
            </p>
            <div class="flex flex-wrap justify-center gap-3">
              <a :href="quoteWhatsAppUri" target="_blank" rel="noopener noreferrer" class="btn btn-primary text-xs sm:text-sm">
                Confirm via WhatsApp
              </a>
              <button @click="resetForm" class="btn btn-secondary text-xs sm:text-sm cursor-pointer">
                Configure Another Scope
              </button>
            </div>
          </div>

          <!-- TAB 1: INSTANT QUOTATION ESTIMATOR -->
          <div v-else-if="activeTab === 'quote'">
            <div class="mb-6">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-2.5">
                1. Select Desired Solution Architecture
              </label>
              <div class="grid sm:grid-cols-2 gap-2.5">
                <button
                  v-for="pType in projectTypes"
                  :key="pType.id"
                  @click="selectedType = pType.id"
                  type="button"
                  class="p-3.5 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between relative"
                  :class="selectedType === pType.id 
                    ? 'border-2 border-[#00D2B4] bg-[#00D2B4]/15 shadow-[0_0_16px_rgba(0,210,180,0.25)] ring-1 ring-[#00D2B4]' 
                    : 'border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#16181D] hover:border-slate-400 dark:hover:border-slate-600'"
                >
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{{ pType.label }}</div>
                    <span v-if="selectedType === pType.id" class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#00D2B4] text-[#042f2e] flex-shrink-0">✓ Selected</span>
                  </div>
                  <div class="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">{{ pType.subtitle }}</div>
                </button>
              </div>
            </div>

            <div class="mb-6">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-2.5">
                2. Select Deployment Scale
              </label>
              <div class="grid sm:grid-cols-3 gap-2.5">
                <button
                  v-for="scale in projectScales"
                  :key="scale.id"
                  @click="selectedScale = scale.id"
                  type="button"
                  class="p-3.5 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between relative"
                  :class="selectedScale === scale.id 
                    ? 'border-2 border-[#A855F7] bg-[#A855F7]/15 shadow-[0_0_16px_rgba(168,85,247,0.25)] ring-1 ring-[#A855F7]' 
                    : 'border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#16181D] hover:border-slate-400 dark:hover:border-slate-600'"
                >
                  <div class="flex items-center justify-between gap-1 mb-1">
                    <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{{ scale.label }}</div>
                    <span v-if="selectedScale === scale.id" class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#A855F7] text-white flex-shrink-0">✓</span>
                  </div>
                  <div class="text-[10px] text-slate-600 dark:text-slate-400 leading-tight">{{ scale.subtitle }}</div>
                </button>
              </div>
            </div>

            <div class="mb-6">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-2.5">
                3. Target Timeline
              </label>
              <div class="grid sm:grid-cols-3 gap-2.5">
                <button
                  v-for="tl in projectTimelines"
                  :key="tl.id"
                  @click="selectedTimeline = tl.id"
                  type="button"
                  class="p-3.5 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between relative"
                  :class="selectedTimeline === tl.id 
                    ? 'border-2 border-[#EAB308] bg-[#EAB308]/15 shadow-[0_0_16px_rgba(234,179,8,0.25)] ring-1 ring-[#EAB308]' 
                    : 'border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#16181D] hover:border-slate-400 dark:hover:border-slate-600'"
                >
                  <div class="flex items-center justify-between gap-1 mb-1">
                    <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{{ tl.label }}</div>
                    <span v-if="selectedTimeline === tl.id" class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#EAB308] text-black flex-shrink-0">✓</span>
                  </div>
                  <div class="text-[10px] text-slate-600 dark:text-slate-400 leading-tight">{{ tl.subtitle }}</div>
                </button>
              </div>
            </div>

            <!-- Client Contact Inputs -->
            <form @submit.prevent="handleQuoteSubmit" class="space-y-4 pt-4 border-t border-[var(--border-muted)]">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Full Name</label>
                  <input 
                    type="text" 
                    v-model="quoteName" 
                    required 
                    placeholder="e.g. Tariqul Islam"
                    class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Business Email</label>
                  <input 
                    type="email" 
                    v-model="quoteEmail" 
                    required 
                    placeholder="e.g. tariqul@enterprise.com"
                    class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Specific Workflow Notes (Optional)</label>
                <textarea 
                  v-model="quoteNotes" 
                  rows="3" 
                  placeholder="Specify user concurrency, legacy systems to migrate, or specialized API integrations..."
                  class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0] resize-none"
                ></textarea>
              </div>

              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  type="submit" 
                  :disabled="isContactSubmitting"
                  class="btn btn-primary flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{{ isContactSubmitting ? 'Formatting Quotation...' : 'Request Formal Quotation' }}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
                <a 
                  :href="quoteWhatsAppUri" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-secondary py-3 px-6 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          <!-- TAB 2: DIRECT CONSULTATION FORM -->
          <div v-else-if="activeTab === 'direct'">
            <form @submit.prevent="handleDirectSubmit" class="space-y-4">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Full Name</label>
                  <input 
                    type="text" 
                    v-model="contactForm.name" 
                    required 
                    placeholder="e.g. Nazmul Hasan"
                    class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Business Email</label>
                  <input 
                    type="email" 
                    v-model="contactForm.email" 
                    required 
                    placeholder="e.g. nazmul@apex.com"
                    class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Project Scope / Subject</label>
                <input 
                  type="text" 
                  v-model="contactForm.subject" 
                  required 
                  placeholder="e.g. Enterprise ERP Architecture & AI Automation"
                  class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Detailed Technical Requirements</label>
                <textarea 
                  v-model="contactForm.message" 
                  rows="5" 
                  required
                  placeholder="Tell us about your business workflow, transaction volume, pain points, and target launch timeline..."
                  class="w-full p-3 rounded-lg bg-white dark:bg-[#0E0F12] border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#6B3FA0] resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                :disabled="isContactSubmitting"
                class="btn btn-primary w-full py-3.5 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{{ isContactSubmitting ? 'Opening Mail Client...' : 'Send Consultation Inquiry' }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pre-Footer CTA -->
  <section class="section cta-section pb-0">
    <div class="container">
      <div class="cta-banner text-center shadow-2xl">
        <div class="cta-banner-bg"></div>
        <div class="cta-banner-content mx-auto flex flex-col items-center justify-center">
          <div class="badge badge-purple mb-4">Empowering Innovation</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-4">Empowering Businesses Through Intelligent Software &amp; AI</h2>
          <p class="lead mb-8 max-w-xl text-sm sm:text-base">Let's build something extraordinary together. Our software architects and AI researchers are ready to transform your commercial operations.</p>
          <a href="#contact" class="btn btn-primary btn-lg magnetic" style="border-radius: 50px;">Start Formal Consultation</a>
        </div>
      </div>
    </div>
  </section>
</template>
