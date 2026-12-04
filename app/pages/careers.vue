<script setup lang="ts">
const { careers, pageMeta, whatsappUrl } = useSiteData()
const toast = useToast()
const meta = computed(() => pageMeta.value.careers || {})

useFabneonSeo({
  title: computed(() => meta.value.meta_title || 'Careers at Fabneon Technologies Limited | Rajshahi & Remote Bangladesh'),
  description: computed(() => meta.value.meta_description),
  keywords: computed(() => meta.value.meta_keywords),
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    ...careers.value.map((job: any) => ({
      '@type': 'JobPosting',
      title: job.title,
      description: job.description,
      employmentType: job.type?.toUpperCase().includes('FULL') ? 'FULL_TIME' : 'CONTRACTOR',
      hiringOrganization: { '@id': 'https://fabneon.com/#corporation' },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Rajshahi',
          addressRegion: 'Rajshahi Division',
          addressCountry: 'BD',
        },
      },
    })),
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Careers', path: '/careers' },
    ]),
  ],
}))

const selectedJob = ref<any>(null)
const appForm = ref({
  website: '',
  name: '',
  email: '',
  phone: '',
  portfolio_url: '',
  cover_letter: '',
})
const applying = ref(false)

const openApply = (job: any) => {
  selectedJob.value = job
}

const submitApplication = async () => {
  if (!selectedJob.value) return
  applying.value = true
  try {
    const res = await $fetch<any>(`/api/public/careers/${selectedJob.value.id}/apply`, {
      method: 'POST',
      body: appForm.value,
    })
    toast.success(res.message || 'Application submitted!')
    selectedJob.value = null
    appForm.value = { website: '', name: '', email: '', phone: '', portfolio_url: '', cover_letter: '' }
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to submit application')
  } finally {
    applying.value = false
  }
}
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container">
      <div class="section-header text-center mb-14">
        <div class="badge badge-teal mb-3">Join Our Engineering Team</div>
        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          Build The Future At <span class="text-gradient">Fabneon</span>
        </h1>
        <p class="lead text-base sm:text-lg max-w-2xl mx-auto">
          Headquartered in Rajshahi with remote-friendly culture across Bangladesh. Join builders obsessed with clean systems architecture and applied AI.
        </p>
      </div>

      <div class="space-y-6 max-w-5xl mx-auto">
        <UiBorderGlow
          v-for="job in careers"
          :key="job.id"
          className="rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-8"
          backgroundColor="var(--bg-secondary)"
          :animated="true"
        >
          <div class="flex-1 space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)]">{{ job.department }}</span>
              <span class="px-3 py-1 rounded-full text-xs bg-[var(--bg-primary)] border border-[var(--border-muted)]">{{ job.type }}</span>
              <span class="text-xs font-mono text-[var(--text-muted)]">{{ job.location }} • {{ job.experience }}</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold">{{ job.title }}</h2>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">{{ job.description }}</p>
            <div class="space-y-2 pt-1">
              <div v-for="(req, idx) in job.requirements" :key="idx" class="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                <span class="text-[var(--brand-purple-light)] font-bold">•</span>
                <span>{{ req }}</span>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3 flex-shrink-0 md:w-52 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[var(--border-muted)] md:pl-6">
            <button @click="openApply(job)" class="btn btn-primary text-xs sm:text-sm py-3 px-6 w-full justify-center cursor-pointer">
              Apply Now
            </button>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-secondary text-xs py-2.5 px-4 text-center w-full justify-center">
              Ask on WhatsApp
            </a>
          </div>
        </UiBorderGlow>
      </div>
    </div>

    <!-- Job Application Modal -->
    <Teleport to="body">
      <div v-if="selectedJob" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4" @click.self="selectedJob = null">
        <div class="w-full max-w-lg rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] p-6 sm:p-8 relative">
          <button @click="selectedJob = null" class="absolute top-4 right-4 text-xl text-[var(--text-muted)] cursor-pointer">&times;</button>
          <h3 class="text-xl font-extrabold mb-1">Apply: {{ selectedJob.title }}</h3>
          <p class="text-xs text-[var(--text-muted)] mb-5">{{ selectedJob.location }} • {{ selectedJob.type }}</p>

          <form @submit.prevent="submitApplication" class="space-y-3.5">
            <input v-model="appForm.website" type="text" style="display:none" tabindex="-1" />
            <div>
              <label class="form-label">Full Name *</label>
              <input v-model="appForm.name" type="text" required class="form-control" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="form-label">Email *</label>
                <input v-model="appForm.email" type="email" required class="form-control" />
              </div>
              <div>
                <label class="form-label">Phone</label>
                <input v-model="appForm.phone" type="tel" class="form-control" />
              </div>
            </div>
            <div>
              <label class="form-label">GitHub / Portfolio URL</label>
              <input v-model="appForm.portfolio_url" type="url" placeholder="https://github.com/..." class="form-control" />
            </div>
            <div>
              <label class="form-label">Why Fabneon? / Summary of Experience</label>
              <textarea v-model="appForm.cover_letter" rows="3" class="form-control"></textarea>
            </div>
            <button type="submit" :disabled="applying" class="btn btn-primary w-full py-3 text-sm font-bold justify-center cursor-pointer">
              {{ applying ? 'Submitting...' : 'Submit Application' }}
            </button>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
