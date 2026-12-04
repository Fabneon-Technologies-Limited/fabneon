<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data, refresh } = await useFetch<any>('/api/admin/products')
const products = computed(() => data.value?.products || [])

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const form = ref<any>({
  name: '', slug: '', tagline: '', badge: '', category: '', description: '',
  image_path: '', live_url: '', featuresText: '', metricsJson: '[]',
  seo_title: '', seo_description: '', seo_keywords: '', sort_order: 0,
})

const openNew = () => {
  editingId.value = null
  form.value = { name: '', slug: '', tagline: '', badge: '', category: '', description: '', image_path: '', live_url: '', featuresText: '', metricsJson: '[{"label":"Uptime","value":"99.9%"}]', seo_title: '', seo_description: '', seo_keywords: '', sort_order: 0 }
  modalOpen.value = true
}

const openEdit = (p: any) => {
  editingId.value = p.id
  form.value = {
    ...p,
    featuresText: (p.features || []).join('\n'),
    metricsJson: JSON.stringify(p.metrics || [], null, 2),
  }
  modalOpen.value = true
}

const saveProduct = async () => {
  saving.value = true
  try {
    const payload = {
      ...form.value,
      slug: form.value.slug || form.value.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      features: form.value.featuresText.split('\n').map((s: string) => s.trim()).filter(Boolean),
      metrics: JSON.parse(form.value.metricsJson || '[]'),
    }
    if (editingId.value) {
      await $fetch(`/api/admin/products/${editingId.value}`, { method: 'PUT', body: payload })
    } else {
      await $fetch('/api/admin/products', { method: 'POST', body: payload })
    }
    toast.success('Product updated & Schema/llms.txt refreshed!')
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save product')
  } finally {
    saving.value = false
  }
}

const removeProduct = async (p: any) => {
  if (!confirm(`Delete product "${p.name}"?`)) return
  await $fetch(`/api/admin/products/${p.id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Flagship Products Manager</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Manage FabPharma, RepairSoft, Centraio, MMS &amp; product-level SEO schema.</p>
      </div>
      <button @click="openNew" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Add Product</button>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Product</th><th>Category</th><th>Verified Rating</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="p in products" :key="p.id">
              <td>
                <div class="font-bold">{{ p.name }}</div>
                <div class="text-[11px] font-mono text-[var(--admin-text-muted)]">/products/{{ p.slug }}</div>
              </td>
              <td class="text-xs">{{ p.category }}</td>
              <td class="text-xs font-bold text-amber-400">★ {{ p.avgRating }} ({{ p.reviewCount }} reviews)</td>
              <td class="space-x-2">
                <button @click="openEdit(p)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
                <button @click="removeProduct(p)" class="text-xs text-red-400 cursor-pointer">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-3xl max-h-[90vh] overflow-y-auto admin-card p-6 sm:p-8">
          <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Edit Product' : 'New Product' }}</h2>
          <form @submit.prevent="saveProduct" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Name *</label><input v-model="form.name" required class="form-control" /></div>
              <div><label class="form-label">Slug *</label><input v-model="form.slug" required class="form-control font-mono text-xs" /></div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">Tagline</label><input v-model="form.tagline" class="form-control" /></div>
              <div><label class="form-label">Category</label><input v-model="form.category" class="form-control" /></div>
            </div>
            <div><label class="form-label">Description *</label><textarea v-model="form.description" rows="3" required class="form-control"></textarea></div>
            <div><label class="form-label">Features (one per line)</label><textarea v-model="form.featuresText" rows="4" class="form-control text-xs"></textarea></div>
            <div><label class="form-label">Metrics JSON</label><textarea v-model="form.metricsJson" rows="3" class="form-control font-mono text-xs"></textarea></div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="form-label">SEO Title</label><input v-model="form.seo_title" class="form-control text-xs" /></div>
              <div><label class="form-label">Live URL</label><input v-model="form.live_url" class="form-control text-xs" /></div>
            </div>
            <div><label class="form-label">SEO Keywords</label><input v-model="form.seo_keywords" class="form-control text-xs" /></div>
            <div><label class="form-label">Product Image</label><AdminImageUpload v-model="form.image_path" /></div>
            <div class="flex justify-end gap-3">
              <button type="button" @click="modalOpen = false" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Cancel</button>
              <button type="submit" :disabled="saving" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">{{ saving ? 'Saving...' : 'Save Product' }}</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
