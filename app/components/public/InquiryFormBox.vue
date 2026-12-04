<script setup lang="ts">
const props = withDefaults(defineProps<{
  compact?: boolean
  defaultSolution?: string
}>(), {
  compact: false,
  defaultSolution: 'AI Customer Support Chatbot',
})

const emit = defineEmits(['submitted'])
const toast = useToast()
const runtimeConfig = useRuntimeConfig()
const { whatsappUrl, cleanPhone, settings } = useSiteData()

const mode = ref<'quotation' | 'contact'>('quotation')
const solutionOptions = [
  'AI Customer Support Chatbot',
  'AI Business Automation / RPA',
  'AI-Powered Custom ERP',
  'FabPharma Pharmacy Software',
  'RepairSoft Workshop OS',
  'AI Education Assistant / Campus OS',
  'AI Document Processing (OCR)',
  'AI Analytics Dashboard',
  'Custom Enterprise Web / Mobile Software',
]

const scaleOptions = ['Startup / Growing Business', 'SME / Multi-Branch', 'Large Enterprise / Institution']
const timelineOptions = ['Urgent (< 4 Weeks)', 'Standard (1–3 Months)', 'Phased (3–6 Months)']

const form = ref({
  website: '', // honeypot
  name: '',
  email: '',
  phone: '',
  company: '',
  solution_type: props.defaultSolution,
  project_scale: scaleOptions[1],
  timeline: timelineOptions[1],
  message: '',
})

const turnstileToken = ref<string | null>(null)
const turnstileContainer = ref<HTMLElement | null>(null)
const submitting = ref(false)
const sent = ref(false)

onMounted(() => {
  const siteKey = runtimeConfig.public.turnstileSiteKey
  if (siteKey && turnstileContainer.value && (window as any).turnstile) {
    ;(window as any).turnstile.render(turnstileContainer.value, {
      sitekey: siteKey,
      callback: (token: string) => { turnstileToken.value = token },
      'expired-callback': () => { turnstileToken.value = null },
    })
  }
})

const handleSubmit = async () => {
  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    toast.error('Please fill in your name, email, and project details.')
    return
  }
  submitting.value = true
  try {
    const res = await $fetch<any>('/api/public/inquiry', {
      method: 'POST',
      body: {
        ...form.value,
        type: mode.value,
        service_interest: form.value.solution_type,
        turnstileToken: turnstileToken.value,
      },
    })
    sent.value = true
    toast.success(res.message || 'Inquiry sent successfully!')
    emit('submitted', res)
  } catch (err: any) {
    toast.error(err?.data?.message || 'Submission failed. Please call or WhatsApp us directly.')
  } finally {
    submitting.value = false
  }
}

const reset = () => {
  sent.value = false
  form.value.message = ''
}
</script>

<template>
  <div>
    <!-- Mode Tabs -->
    <div class="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 mb-6">
      <button
        type="button"
        @click="mode = 'quotation'"
        class="flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center"
        :class="mode === 'quotation' 
          ? 'bg-[#6B3FA0] text-white shadow-md' 
          : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'"
      >
        Instant Quotation Builder
      </button>
      <button
        type="button"
        @click="mode = 'contact'"
        class="flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center"
        :class="mode === 'contact' 
          ? 'bg-[#6B3FA0] text-white shadow-md' 
          : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'"
      >
        Direct Inquiry Form
      </button>
    </div>

    <!-- Success Screen -->
    <div v-if="sent" class="text-center py-8 px-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
      <div class="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h4 class="text-xl font-extrabold text-[var(--text-primary)] mb-2">Inquiry Logged Successfully!</h4>
      <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-5 max-w-md mx-auto">
        Our engineering leads have been notified at <strong>{{ settings.contact_email || 'contact@fabneon.com' }}</strong>. Want an immediate live reply?
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-full text-xs font-bold bg-[#25D366] text-[#052e16]">
          Chat on WhatsApp Now
        </a>
        <a :href="`tel:${cleanPhone}`" class="btn btn-secondary text-xs py-2.5 px-5">
          Call {{ settings.contact_phone || '+8801569-149839' }}
        </a>
        <button type="button" @click="reset" class="text-xs underline text-[var(--text-muted)] cursor-pointer">
          Send another
        </button>
      </div>
    </div>

    <!-- Form -->
    <form v-else @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Honeypot hidden from real users -->
      <div style="position: absolute; left: -9999px; opacity: 0; pointer-events: none;" aria-hidden="true">
        <input v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div v-if="mode === 'quotation'" class="space-y-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Solution / Product</label>
          <select v-model="form.solution_type" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]">
            <option v-for="opt in solutionOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
        <div v-if="!compact" class="grid sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Organization Scale</label>
            <select v-model="form.project_scale" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]">
              <option v-for="s in scaleOptions" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Target Timeline</label>
            <select v-model="form.timeline" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]">
              <option v-for="t in timelineOptions" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Full Name *</label>
          <input v-model="form.name" type="text" required placeholder="e.g. Tariqul Islam" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Email Address *</label>
          <input v-model="form.email" type="email" required placeholder="client@company.com" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]" />
        </div>
      </div>

      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Phone / WhatsApp</label>
          <input v-model="form.phone" type="tel" placeholder="+8801XXXXXXXXX" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Company / Pharmacy / Institute</label>
          <input v-model="form.company" type="text" placeholder="Organization name" class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)]" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Project Requirements *</label>
        <textarea v-model="form.message" :rows="compact ? 3 : 4" required placeholder="Describe your workflow, target users, and software or AI requirements..." class="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] text-sm text-[var(--text-primary)] resize-none"></textarea>
      </div>

      <!-- Cloudflare Turnstile Container (Auto-mounts when TURNSTILE_SITE_KEY is configured) -->
      <div v-if="runtimeConfig.public.turnstileSiteKey" ref="turnstileContainer" class="my-2"></div>

      <div class="flex flex-col sm:flex-row gap-3 pt-1">
        <button type="submit" :disabled="submitting" class="btn btn-primary flex-1 py-3.5 text-sm font-bold justify-center cursor-pointer">
          <span>{{ submitting ? 'Sending Securely...' : (mode === 'quotation' ? 'Request Formal Quotation' : 'Send Inquiry') }}</span>
        </button>
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 text-center flex items-center justify-center gap-1.5">
          <span>WhatsApp</span>
        </a>
        <a :href="`tel:${cleanPhone}`" class="btn btn-secondary py-3.5 px-5 text-xs sm:text-sm font-bold text-center flex items-center justify-center">
          <span>Call</span>
        </a>
      </div>
    </form>
  </div>
</template>
