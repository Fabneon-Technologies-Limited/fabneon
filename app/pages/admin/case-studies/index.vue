<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data, refresh } = await useFetch<any>('/api/admin/case-studies')
const studies = computed(() => data.value?.studies || [])

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const form = ref<any>({
  title: '', slug: '', subtitle: '', client: '', badge: '', year_range: '2025 – 2026',
  image_path: '', live_url: '', summary: '', short_desc: '',
  highlightsText: '', statsJson: '[]', problemText: '', solutionText: '', stackText: '', sort_order: 0,
})

const openNew = () => {
  editingId.value = null
  form.value = { title: '', slug: '', subtitle: '', client: '', badge: '', year_range: '2025 – 2026', image_path: '', live_url: '', summary: '', short_desc: '', highlightsText: '', statsJson: '[{"value":"99.9%","label":"Uptime","desc":"Cloud SLA"}]', problemText: '', solutionText: '', stackText: 'Nuxt 4, MySQL, Tailwind CSS', sort_order: 0 }
  modalOpen.value = true
}

const openEdit = (c: any) => {
  editingId.value = c.id
  form.value = {
    ...c,
    highlightsText: (c.highlights || []).join(', '),
    statsJson: JSON.stringify(c.key_stats || [], null, 2),
    problemText: c.problem?.description || '',
    solutionText: c.solution?.description || '',
    stackText: (c.architecture?.stack || []).join(', '),
  }
  modalOpen.value = true
}

const saveStudy = async () => {
  saving.value = true
  try {
    const payload = {
      ...form.value,
      highlights: form.value.highlightsText.split(',').map((s: string) => s.trim()).filter(Boolean),
      key_stats: JSON.parse(form.value.statsJson || '[]'),
      problem: { ...(form.value.problem || {}), title: form.value.problem?.title || 'Commercial Challenge', description: form.value.problemText },
      solution: { ...(form.value.solution || {}), title: form.value.solution?.title || 'Fabneon Architecture', description: form.value.solutionText },
      architecture: { ...(form.value.architecture || {}), stack: form.value.stackText.split(',').map((s: string) => s.trim()).filter(Boolean) },
    }
    if (editingId.value) {
      await $fetch(`/api/admin/case-studies/${editingId.value}`, { method: 'PUT', body: payload })
    } else {
      await $fetch('/api/admin/case-studies', { method: 'POST', body: payload })
    }
    toast.success('Case study saved!')
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Check JSON format & required fields')
  } finally {
    saving.value = false
  }
}

const removeStudy = async (c: any) => {
  if (!confirm(`Delete "${c.title}"?`)) return
  await $fetch(`/api/admin/case-studies/${c.id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Case Studies Manager</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Showcase real client deployments, measurable metrics &amp; architecture stacks.</p>
      </div>
      <button @click="openNew" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Add Case Study</button>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Title</th><th>Client</th><th>Badge</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="c in studies" :key="c.id">
              <td>
                <div class="font-bold">{{ c.title }}</div>
                <div class="text-[11px] font-mono text-[var(--admin-text-muted)]">/case-studies/{{ c.slug }}</div>
              </td>
              <td class="text-xs">{{ c.client }}</td>
              <td class="text-xs">{{ c.badge }}</td>
              <td class="space-x-2">
                <button @click="openEdit(c)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
                <button @click="removeStudy(c)" class="text-xs text-red-400 cursor-pointer">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-3xl max-h-[90vh] overflow-y-auto admin-card p-6 sm:p-8">
          <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Edit Case Study' : 'New Case Study' }}</h2>
          <form @submit.prevent="saveStudy" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Title *</label><input v-model="form.title" required class="form-control" /></div>
              <div><label class="form-label">Slug</label><input v-model="form.slug" class="form-control font-mono text-xs" /></div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Subtitle</label><input v-model="form.subtitle" class="form-control" /></div>
              <div><label class="form-label">Client</label><input v-model="form.client" class="form-control" /></div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Badge</label><input v-model="form.badge" class="form-control" /></div>
              <div><label class="form-label">Live URL</label><input v-model="form.live_url" class="form-control" /></div>
            </div>
            <div><label class="form-label">Short Description</label><textarea v-model="form.short_desc" rows="2" class="form-control"></textarea></div>
            <div><label class="form-label">Executive Summary</label><textarea v-model="form.summary" rows="3" class="form-control"></textarea></div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Problem Summary</label><textarea v-model="form.problemText" rows="3" class="form-control"></textarea></div>
              <div><label class="form-label">Solution Summary</label><textarea v-model="form.solutionText" rows="3" class="form-control"></textarea></div>
            </div>
            <div><label class="form-label">Tech Stack (comma separated)</label><input v-model="form.stackText" class="form-control text-xs" /></div>
            <div><label class="form-label">Key Stats JSON Array</label><textarea v-model="form.statsJson" rows="4" class="form-control font-mono text-xs"></textarea></div>
            <div><label class="form-label">Featured Image</label><AdminImageUpload v-model="form.image_path" /></div>
            <div class="flex justify-end gap-3">
              <button type="button" @click="modalOpen = false" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Cancel</button>
              <button type="submit" :disabled="saving" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">{{ saving ? 'Saving...' : 'Save' }}</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
