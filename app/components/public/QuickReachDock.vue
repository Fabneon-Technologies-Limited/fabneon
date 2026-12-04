<script setup lang="ts">
const { settings, cleanPhone, whatsappUrl } = useSiteData()
const showInquiryModal = ref(false)

watch(showInquiryModal, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})
</script>

<template>
  <!-- Persistent Sticky Floating Client Reachability Dock -->
  <div class="fixed bottom-5 right-5 z-[950] flex flex-col items-end gap-2.5">
    <!-- Direct WhatsApp -->
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-[#052e16] font-bold text-xs shadow-xl hover:scale-105 transition-transform"
      title="Chat on WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      <span class="hidden sm:inline">WhatsApp Us</span>
    </a>

    <!-- Direct Call -->
    <a
      :href="`tel:${cleanPhone}`"
      class="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--brand-teal)]/50 text-[var(--text-primary)] font-bold text-xs shadow-xl hover:scale-105 transition-transform backdrop-blur-md"
      :title="`Call ${settings.contact_phone || '+8801569-149839'}`"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="text-[var(--brand-teal-light)]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      <span class="hidden sm:inline">Direct Call</span>
    </a>

    <!-- Send Inquiry Modal Trigger -->
    <button
      type="button"
      @click="showInquiryModal = true"
      class="btn btn-primary flex items-center gap-2 px-4 py-3 rounded-full font-bold text-xs shadow-2xl hover:scale-105 transition-transform cursor-pointer"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <span>Send Inquiry</span>
    </button>
  </div>

  <!-- Quick Inquiry & Quotation Modal -->
  <Teleport to="body">
    <div
      v-if="showInquiryModal"
      class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      @click.self="showInquiryModal = false"
    >
      <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] p-6 sm:p-8 shadow-2xl relative">
        <button
          @click="showInquiryModal = false"
          class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[var(--text-primary)] hover:bg-white/20 cursor-pointer"
          aria-label="Close"
        >
          &times;
        </button>

        <div class="mb-5">
          <div class="badge badge-teal text-xs mb-2">Fast Response &lt; 24 Hours</div>
          <h3 class="text-2xl font-extrabold text-[var(--text-primary)]">Send Inquiry or Request Quotation</h3>
          <p class="text-xs sm:text-sm text-[var(--text-secondary)]">Reach our architects directly — stored securely with instant notification.</p>
        </div>

        <PublicInquiryFormBox compact @submitted="() => {}" />
      </div>
    </div>
  </Teleport>
</template>
