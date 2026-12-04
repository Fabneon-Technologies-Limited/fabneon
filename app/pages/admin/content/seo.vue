<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data: metaData, refresh } = await useFetch<any>('/api/admin/page-meta')
const { data: llmsData, refresh: refreshLlms } = await useFetch<any>('/api/admin/seo/llms')

const pages = computed(() => metaData.value?.pages || [])
const selectedSlug = ref('home')
const form = ref({ meta_title: '', meta_description: '', meta_keywords: '', og_image: '' })
const saving = ref(false)
const syncing = ref(false)

watch([pages, selectedSlug], () => {
  const found = pages.value.find((p: any) => p.page_slug === selectedSlug.value)
  if (found) {
    form.value = {
      meta_title: found.meta_title || '',
      meta_description: found.meta_description || '',
      meta_keywords: found.meta_keywords || '',
      og_image: found.og_image || '',
    }
  }
}, { immediate: true })

const saveMeta = async () => {
  saving.value = true
  try {
    await $fetch(`/api/admin/page-meta/${selectedSlug.value}`, { method: 'PUT', body: form.value })
    toast.success(`Saved SEO Meta for /${selectedSlug.value === 'home' ? '' : selectedSlug.value}`)
    await refresh()
  } catch (err: any) {
    toast.error('Failed to save SEO Meta')
  } finally {
    saving.value = false
  }
}

const syncLlmsAndPing = async (ping: boolean) => {
  syncing.value = true
  try {
    const res = await $fetch<any>('/api/admin/seo/llms', {
      method: 'POST',
      body: { pingIndexNow: ping },
    })
    await refreshLlms()
    toast.success(ping ? `Synced llms.txt & IndexNow ping (${res.indexNowOk ? 'OK' : 'Queued'})` : 'Regenerated llms.txt & llms-full.txt!')
  } catch {
    toast.error('Sync failed')
  } finally {
    syncing.value = false
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">SEO, GEO &amp; AI Command Center</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Control per-page Meta tags, live llms.txt &amp; llms-full.txt generation, and IndexNow pings.</p>
      </div>
      <div class="flex gap-2">
        <button @click="syncLlmsAndPing(false)" :disabled="syncing" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Regenerate llms.txt</button>
        <button @click="syncLlmsAndPing(true)" :disabled="syncing" class="btn btn-primary text-xs py-2 px-4 cursor-pointer">Sync + Ping IndexNow</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 admin-card">
        <h2 class="text-base font-bold mb-4">Per-Page SEO Meta Editor</h2>
        <div class="flex flex-wrap gap-1.5 mb-5">
          <button
            v-for="p in pages"
            :key="p.page_slug"
            @click="selectedSlug = p.page_slug"
            class="px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer"
            :class="selectedSlug === p.page_slug ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-bg)] border-[var(--admin-border)]'"
          >
            /{{ p.page_slug === 'home' ? '' : p.page_slug }}
          </button>
        </div>

        <form @submit.prevent="saveMeta" class="space-y-4">
          <div class="form-group">
            <label class="form-label">Meta Title</label>
            <input v-model="form.meta_title" type="text" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Meta Description</label>
            <textarea v-model="form.meta_description" rows="3" class="form-control"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">SEO Keywords (comma separated)</label>
            <textarea v-model="form.meta_keywords" rows="2" class="form-control text-xs font-mono"></textarea>
          </div>
          <button type="submit" :disabled="saving" class="btn btn-primary text-xs py-2.5 px-6 cursor-pointer">
            {{ saving ? 'Saving...' : 'Save SEO Meta' }}
          </button>
        </form>
      </div>

      <div class="lg:col-span-5 admin-card">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-base font-bold m-0">Live AI Index Preview (/llms.txt)</h2>
          <a href="/llms-full.txt" target="_blank" class="text-xs text-[var(--admin-primary)] font-mono">Open Full ↗</a>
        </div>
        <p class="text-xs text-[var(--admin-text-muted)] mb-3">Automatically reflects every new blog post, FabPharma product review, and case study.</p>
        <pre class="p-3 rounded-xl bg-[var(--admin-bg)] border border-[var(--admin-border)] text-[11px] font-mono overflow-auto max-h-[420px] whitespace-pre-wrap">{{ llmsData?.llms || '' }}</pre>
      </div>
    </div>
  </div>
</template>
