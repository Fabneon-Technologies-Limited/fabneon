<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data, refresh } = await useFetch<any>('/api/admin/blog')
const posts = computed(() => data.value?.posts || [])

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const form = ref({
  title: '', slug: '', subtitle: '', excerpt: '', body: '',
  category: 'Engineering', tags: '', read_time: '5 min read',
  cover_image: '', status: 'published', is_featured: false,
  seo_title: '', seo_description: '',
})

const openNew = () => {
  editingId.value = null
  form.value = { title: '', slug: '', subtitle: '', excerpt: '', body: '', category: 'Engineering', tags: '', read_time: '5 min read', cover_image: '', status: 'published', is_featured: false, seo_title: '', seo_description: '' }
  modalOpen.value = true
}

const openEdit = (p: any) => {
  editingId.value = p.id
  form.value = { ...p, is_featured: Boolean(p.is_featured) }
  modalOpen.value = true
}

const autoSlug = () => {
  if (!form.value.slug && form.value.title) {
    form.value.slug = form.value.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
}

const savePost = async () => {
  saving.value = true
  try {
    if (editingId.value) {
      await $fetch(`/api/admin/blog/${editingId.value}`, { method: 'PUT', body: form.value })
      toast.success('Blog post updated & llms.txt synced!')
    } else {
      await $fetch('/api/admin/blog', { method: 'POST', body: form.value })
      toast.success('Blog post published & IndexNow notified!')
    }
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save blog post')
  } finally {
    saving.value = false
  }
}

const removePost = async (p: any) => {
  if (!confirm(`Delete blog "${p.title}"?`)) return
  await $fetch(`/api/admin/blog/${p.id}`, { method: 'DELETE' })
  toast.success('Deleted')
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Blog &amp; Insights Studio</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Publish SEO/GEO articles directly with automatic JSON-LD &amp; llms.txt synchronization.</p>
      </div>
      <button @click="openNew" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ New Blog Post</button>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead>
            <tr><th>Title</th><th>Category</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in posts" :key="p.id">
              <td>
                <div class="font-bold">{{ p.title }}</div>
                <div class="text-[11px] font-mono text-[var(--admin-text-muted)]">/blog/{{ p.slug }}</div>
              </td>
              <td class="text-xs">{{ p.category }}</td>
              <td><span class="status-badge" :class="`status-${p.status}`">{{ p.status }}</span></td>
              <td class="space-x-2">
                <button @click="openEdit(p)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
                <button @click="removePost(p)" class="text-xs text-red-400 hover:underline cursor-pointer">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-4xl max-h-[90vh] overflow-y-auto admin-card p-6 sm:p-8">
          <div class="flex justify-between items-center mb-5">
            <h2 class="text-xl font-bold m-0">{{ editingId ? 'Edit Blog Post' : 'Create New Blog Post' }}</h2>
            <button @click="modalOpen = false" class="text-xl cursor-pointer">&times;</button>
          </div>
          <form @submit.prevent="savePost" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="form-label">Title *</label>
                <input v-model="form.title" @blur="autoSlug" type="text" required class="form-control" />
              </div>
              <div>
                <label class="form-label">URL Slug *</label>
                <input v-model="form.slug" type="text" required class="form-control font-mono text-xs" />
              </div>
            </div>
            <div>
              <label class="form-label">Subtitle</label>
              <input v-model="form.subtitle" type="text" class="form-control" />
            </div>
            <div>
              <label class="form-label">Excerpt (Used in Meta Description &amp; Cards)</label>
              <textarea v-model="form.excerpt" rows="2" class="form-control"></textarea>
            </div>
            <div>
              <label class="form-label">Article Content *</label>
              <AdminRichTextEditor v-model="form.body" />
            </div>
            <div class="grid sm:grid-cols-3 gap-4">
              <div>
                <label class="form-label">Category</label>
                <input v-model="form.category" type="text" class="form-control" />
              </div>
              <div>
                <label class="form-label">Read Time</label>
                <input v-model="form.read_time" type="text" class="form-control" />
              </div>
              <div>
                <label class="form-label">Status</label>
                <select v-model="form.status" class="form-control">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div>
              <label class="form-label">SEO Tags (comma separated)</label>
              <input v-model="form.tags" type="text" class="form-control text-xs" />
            </div>
            <div>
              <label class="form-label">Cover Image</label>
              <AdminImageUpload v-model="form.cover_image" />
            </div>
            <div class="flex justify-end gap-3 pt-4">
              <button type="button" @click="modalOpen = false" class="btn btn-secondary text-xs py-2.5 px-4 cursor-pointer">Cancel</button>
              <button type="submit" :disabled="saving" class="btn btn-primary text-xs py-2.5 px-6 cursor-pointer">{{ saving ? 'Saving...' : 'Publish & Sync' }}</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
