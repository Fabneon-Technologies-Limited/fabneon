<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()
const { data, refresh } = await useFetch<any>('/api/admin/portfolio')
const items = computed(() => data.value?.items || [])

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const form = ref<any>({ title: '', description: '', image_path: '', link: '#contact', badge: '', sort_order: 0 })

const openNew = () => { editingId.value = null; form.value = { title: '', description: '', image_path: '', link: '#contact', badge: 'Enterprise', sort_order: 0 }; modalOpen.value = true }
const openEdit = (i: any) => { editingId.value = i.id; form.value = { ...i }; modalOpen.value = true }

const saveItem = async () => {
  if (editingId.value) await $fetch(`/api/admin/portfolio/${editingId.value}`, { method: 'PUT', body: form.value })
  else await $fetch('/api/admin/portfolio', { method: 'POST', body: form.value })
  toast.success('Portfolio updated!')
  modalOpen.value = false
  await refresh()
}

const removeItem = async (i: any) => {
  if (!confirm(`Delete "${i.title}"?`)) return
  await $fetch(`/api/admin/portfolio/${i.id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Client Portfolio Manager</h1>
      <button @click="openNew" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Add Project</button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="i in items" :key="i.id" class="admin-card flex flex-col justify-between">
        <div>
          <img v-if="i.image_path" :src="i.image_path" class="w-full h-36 object-cover rounded-xl mb-3" />
          <div class="text-[11px] font-bold text-[var(--admin-primary)] mb-1">{{ i.badge }}</div>
          <h3 class="text-sm font-bold mb-1">{{ i.title }}</h3>
          <p class="text-xs text-[var(--admin-text-muted)] mb-4">{{ i.description }}</p>
        </div>
        <div class="flex justify-between pt-3 border-t border-[var(--admin-border)]">
          <button @click="openEdit(i)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
          <button @click="removeItem(i)" class="text-xs text-red-400 cursor-pointer">Delete</button>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-lg admin-card p-6">
          <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Edit' : 'New' }} Portfolio Project</h2>
          <form @submit.prevent="saveItem" class="space-y-3.5">
            <div><label class="form-label">Project Title *</label><input v-model="form.title" required class="form-control" /></div>
            <div><label class="form-label">Badge</label><input v-model="form.badge" class="form-control" /></div>
            <div><label class="form-label">Link (URL or #case-studies)</label><input v-model="form.link" class="form-control" /></div>
            <div><label class="form-label">Description</label><textarea v-model="form.description" rows="3" class="form-control"></textarea></div>
            <div><label class="form-label">Project Image</label><AdminImageUpload v-model="form.image_path" /></div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="modalOpen = false" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Cancel</button>
              <button type="submit" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
