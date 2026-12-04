<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const activeCat = ref<'ai-solution' | 'software' | 'industry'>('ai-solution')
const { data, refresh } = await useFetch<any>('/api/admin/services')
const filtered = computed(() => (data.value?.services || []).filter((s: any) => s.category === activeCat.value))

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const form = ref<any>({})

const openNew = () => {
  editingId.value = null
  form.value = { title: '', slug: '', badge: '', category: activeCat.value, target_audience: '', summary: '', description: '', capabilitiesText: '', metrics: '', real_world_project: '', techStackText: '', sort_order: 0 }
  modalOpen.value = true
}

const openEdit = (s: any) => {
  editingId.value = s.id
  form.value = {
    ...s,
    capabilitiesText: (s.capabilities || []).join('\n'),
    techStackText: (s.tech_stack || []).join(', '),
  }
  modalOpen.value = true
}

const saveItem = async () => {
  saving.value = true
  try {
    const payload = {
      ...form.value,
      capabilities: form.value.capabilitiesText.split('\n').map((x: string) => x.trim()).filter(Boolean),
      tech_stack: form.value.techStackText.split(',').map((x: string) => x.trim()).filter(Boolean),
    }
    if (editingId.value) {
      await $fetch(`/api/admin/services/${editingId.value}`, { method: 'PUT', body: payload })
    } else {
      await $fetch('/api/admin/services', { method: 'POST', body: payload })
    }
    toast.success('Saved & synced!')
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Save failed')
  } finally {
    saving.value = false
  }
}

const removeItem = async (s: any) => {
  if (!confirm(`Delete "${s.title}"?`)) return
  await $fetch(`/api/admin/services/${s.id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Software, AI Solutions &amp; Industries</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Manage all Applied AI offerings, Software Engineering pillars, and Target Industry cards.</p>
      </div>
      <button @click="openNew" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Add Item</button>
    </div>

    <div class="flex flex-wrap gap-2 mb-6">
      <button @click="activeCat = 'ai-solution'" class="px-4 py-2 rounded-full text-xs font-bold border cursor-pointer" :class="activeCat === 'ai-solution' ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-surface)] border-[var(--admin-border)]'">Applied AI Solutions</button>
      <button @click="activeCat = 'software'" class="px-4 py-2 rounded-full text-xs font-bold border cursor-pointer" :class="activeCat === 'software' ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-surface)] border-[var(--admin-border)]'">Software Development</button>
      <button @click="activeCat = 'industry'" class="px-4 py-2 rounded-full text-xs font-bold border cursor-pointer" :class="activeCat === 'industry' ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-surface)] border-[var(--admin-border)]'">Industries Served</button>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Title</th><th>Target / Badge</th><th>Metrics / ROI</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="s in filtered" :key="s.id">
              <td><div class="font-bold">{{ s.title }}</div><div class="text-xs text-[var(--admin-text-muted)]">{{ s.summary }}</div></td>
              <td class="text-xs">{{ s.target_audience || s.badge }}</td>
              <td class="text-xs text-[var(--admin-primary)]">{{ s.metrics }}</td>
              <td class="space-x-2">
                <button @click="openEdit(s)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
                <button @click="removeItem(s)" class="text-xs text-red-400 cursor-pointer">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-card p-6 sm:p-8">
          <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Edit' : 'Create' }} {{ activeCat }}</h2>
          <form @submit.prevent="saveItem" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Title *</label><input v-model="form.title" required class="form-control" /></div>
              <div><label class="form-label">Target Audience / Badge</label><input v-model="form.target_audience" class="form-control" /></div>
            </div>
            <div><label class="form-label">Short Summary</label><textarea v-model="form.summary" rows="2" class="form-control"></textarea></div>
            <div><label class="form-label">Full Description</label><textarea v-model="form.description" rows="3" class="form-control"></textarea></div>
            <div><label class="form-label">Capabilities (one per line)</label><textarea v-model="form.capabilitiesText" rows="4" class="form-control text-xs"></textarea></div>
            <div><label class="form-label">Measurable Metrics / ROI</label><input v-model="form.metrics" class="form-control text-xs" /></div>
            <div><label class="form-label">Tech Stack (comma separated)</label><input v-model="form.techStackText" class="form-control text-xs" /></div>
            <div class="flex justify-end gap-3">
              <button type="button" @click="modalOpen = false" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Cancel</button>
              <button type="submit" :disabled="saving" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
