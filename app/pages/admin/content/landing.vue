<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const activeTab = ref<'hero' | 'about' | 'stats' | 'legal'>('hero')
const saving = ref(false)

const { data: landingRes } = await useFetch<any>('/api/admin/content/landing')
const { data: legalRes } = await useFetch<any>('/api/admin/content/legal')

const landing = ref<any>(JSON.parse(JSON.stringify(landingRes.value?.content || { hero: { cards: [] }, about: { stats: [] }, impactStats: [] })))
const legal = ref<any>(JSON.parse(JSON.stringify(legalRes.value?.content || { privacy_title: '', privacy_body: '', terms_title: '', terms_body: '' })))

const addHeroCard = () => {
  if (!landing.value.hero.cards) landing.value.hero.cards = []
  landing.value.hero.cards.push({ image: '', badge: '', title: '', description: '' })
}

const saveAll = async () => {
  saving.value = true
  try {
    await Promise.all([
      $fetch('/api/admin/content/landing', { method: 'PUT', body: { content: landing.value } }),
      $fetch('/api/admin/content/legal', { method: 'PUT', body: { content: legal.value } }),
    ])
    toast.success('Hero, Landing & Legal content saved!')
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Hero Banners &amp; Home Content CMS</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Update Hero headline, 3D showcase banners, About narrative, Impact numbers, and Legal pages.</p>
      </div>
      <button @click="saveAll" :disabled="saving" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">
        {{ saving ? 'Saving...' : 'Save All Changes' }}
      </button>
    </div>

    <div class="flex flex-wrap gap-2 mb-6">
      <button v-for="t in ['hero', 'about', 'stats', 'legal']" :key="t" @click="activeTab = t as any"
        class="px-4 py-2 rounded-full text-xs font-bold capitalize border cursor-pointer"
        :class="activeTab === t ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-surface)] border-[var(--admin-border)]'">
        {{ t === 'hero' ? 'Hero & Banners' : t === 'about' ? 'About Narrative' : t === 'stats' ? 'Impact Stats' : 'Privacy & Terms' }}
      </button>
    </div>

    <div class="admin-card">
      <!-- HERO -->
      <div v-if="activeTab === 'hero'" class="space-y-4">
        <div class="form-group">
          <label class="form-label">Hero Badge</label>
          <input v-model="landing.hero.badge" type="text" class="form-control" />
        </div>
        <div class="form-group">
          <label class="form-label">Hero Title (HTML span allowed)</label>
          <textarea v-model="landing.hero.title" rows="2" class="form-control font-mono text-xs"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Hero Subtitle</label>
          <textarea v-model="landing.hero.subtitle" rows="3" class="form-control"></textarea>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label">Primary CTA Label</label>
            <input v-model="landing.hero.primaryCtaText" type="text" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Primary CTA Link</label>
            <input v-model="landing.hero.primaryCtaLink" type="text" class="form-control" />
          </div>
        </div>

        <div class="pt-4 border-t border-[var(--admin-border)]">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-bold m-0">Hero 3D Showcase Banner Cards</h3>
            <button @click="addHeroCard" class="btn btn-secondary text-xs py-1.5 px-3 cursor-pointer">+ Add Card</button>
          </div>
          <div class="grid md:grid-cols-3 gap-4">
            <div v-for="(c, idx) in landing.hero.cards" :key="idx" class="p-4 rounded-xl bg-[var(--admin-bg)] border border-[var(--admin-border)] space-y-2.5">
              <div class="flex justify-between text-xs font-bold">
                <span>Banner Card {{ Number(idx) + 1 }}</span>
                <button @click="landing.hero.cards.splice(idx, 1)" class="text-red-400 cursor-pointer">Remove</button>
              </div>
              <input v-model="c.badge" type="text" placeholder="Badge" class="form-control text-xs" />
              <input v-model="c.title" type="text" placeholder="Title" class="form-control text-xs" />
              <textarea v-model="c.description" rows="2" placeholder="Description" class="form-control text-xs"></textarea>
              <AdminImageUpload v-model="c.image" />
            </div>
          </div>
        </div>
      </div>

      <!-- ABOUT -->
      <div v-if="activeTab === 'about'" class="space-y-4">
        <div class="form-group">
          <label class="form-label">About Badge</label>
          <input v-model="landing.about.badge" type="text" class="form-control" />
        </div>
        <div class="form-group">
          <label class="form-label">About Headline</label>
          <textarea v-model="landing.about.title" rows="2" class="form-control"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Lead Paragraph</label>
          <textarea v-model="landing.about.lead" rows="3" class="form-control"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Body Paragraph</label>
          <textarea v-model="landing.about.body" rows="3" class="form-control"></textarea>
        </div>
      </div>

      <!-- STATS -->
      <div v-if="activeTab === 'stats'" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="(st, idx) in landing.impactStats" :key="idx" class="p-4 rounded-xl bg-[var(--admin-bg)] border border-[var(--admin-border)] space-y-2">
          <label class="form-label">Stat {{ Number(idx) + 1 }} Value</label>
          <input v-model="st.value" type="number" step="any" class="form-control text-xs" />
          <label class="form-label">Suffix (e.g. +, %)</label>
          <input v-model="st.suffix" type="text" class="form-control text-xs" />
          <label class="form-label">Label</label>
          <input v-model="st.label" type="text" class="form-control text-xs" />
        </div>
      </div>

      <!-- LEGAL -->
      <div v-if="activeTab === 'legal'" class="space-y-6">
        <div>
          <label class="form-label">Privacy Policy Title</label>
          <input v-model="legal.privacy_title" type="text" class="form-control mb-3" />
          <AdminRichTextEditor v-model="legal.privacy_body" />
        </div>
        <div>
          <label class="form-label">Terms &amp; Conditions Title</label>
          <input v-model="legal.terms_title" type="text" class="form-control mb-3" />
          <AdminRichTextEditor v-model="legal.terms_body" />
        </div>
      </div>
    </div>
  </div>
</template>
