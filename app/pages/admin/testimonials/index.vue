<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data: revData, refresh } = await useFetch<any>('/api/admin/testimonials')
const { data: prodData } = await useFetch<any>('/api/admin/products')

const reviews = computed(() => revData.value?.testimonials || [])
const products = computed(() => prodData.value?.products || [])
const productFilter = ref<string>('all')

const filteredReviews = computed(() => {
  if (productFilter.value === 'all') return reviews.value
  if (productFilter.value === 'general') return reviews.value.filter((r: any) => !r.product_id)
  return reviews.value.filter((r: any) => String(r.product_id) === productFilter.value)
})

const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const form = ref<any>({
  product_id: null, client_name: '', client_designation: '', company_name: '',
  location: 'Rajshahi, Bangladesh', client_photo: '', title: '', content: '',
  rating: 5, verified_purchase: true, is_featured: true, sort_order: 0,
})

const openNew = () => {
  editingId.value = null
  form.value = { product_id: products.value[0]?.id || null, client_name: '', client_designation: '', company_name: '', location: 'Rajshahi, Bangladesh', client_photo: '', title: '', content: '', rating: 5, verified_purchase: true, is_featured: true, sort_order: 0 }
  modalOpen.value = true
}

const openEdit = (r: any) => {
  editingId.value = r.id
  form.value = { ...r, verified_purchase: Boolean(r.verified_purchase), is_featured: Boolean(r.is_featured) }
  modalOpen.value = true
}

const saveReview = async () => {
  saving.value = true
  try {
    if (editingId.value) {
      await $fetch(`/api/admin/testimonials/${editingId.value}`, { method: 'PUT', body: form.value })
    } else {
      await $fetch('/api/admin/testimonials', { method: 'POST', body: form.value })
    }
    toast.success('Review saved & Product Schema/llms.txt synced!')
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save review')
  } finally {
    saving.value = false
  }
}

const removeReview = async (r: any) => {
  if (!confirm(`Delete review by ${r.client_name}?`)) return
  await $fetch(`/api/admin/testimonials/${r.id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Product-Wise Reviews &amp; Testimonials</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Assign verified 5-star reviews to specific products (e.g. FabPharma, RepairSoft) to rank #1 in Google &amp; AI search.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <AdminUiSelect
          v-model="productFilter"
          :options="[
            { label: 'All Products & Corporate', value: 'all' },
            { label: 'Corporate / General Only', value: 'general' },
            ...products.map((p: any) => ({ label: p.name, value: String(p.id) })),
          ]"
        />
        <AdminUiButton @click="openNew">+ Add Product Review</AdminUiButton>
      </div>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Reviewer</th><th>Product</th><th>Headline &amp; Quote</th><th>Rating</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="r in filteredReviews" :key="r.id">
              <td>
                <div class="font-bold text-xs">{{ r.client_name }}</div>
                <div class="text-[11px] text-[var(--admin-text-muted)]">{{ r.company_name }} • {{ r.location }}</div>
              </td>
              <td>
                <span v-if="r.product_name" class="status-badge status-new">{{ r.product_name }}</span>
                <span v-else class="status-badge status-archived">General</span>
              </td>
              <td class="max-w-md">
                <div class="font-bold text-xs">{{ r.title }}</div>
                <div class="text-xs text-[var(--admin-text-muted)] truncate">{{ r.content }}</div>
              </td>
              <td>
                <span v-if="r.rating >= 1 && r.rating <= 5" class="text-amber-400 font-bold text-xs">{{ '★'.repeat(r.rating) }}</span>
                <span v-else class="text-xs text-[var(--admin-text-muted)]">Unrated</span>
              </td>
              <td class="space-x-2">
                <button @click="openEdit(r)" class="btn btn-secondary text-xs py-1 px-3 cursor-pointer">Edit</button>
                <button @click="removeReview(r)" class="text-xs text-red-400 cursor-pointer">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <AdminUiModal
      v-model="modalOpen"
      :title="editingId ? 'Edit Product Review' : 'Add Product-Wise Review'"
      subtitle="Automatically updates Product AggregateRating JSON-LD & llms.txt"
      size="lg"
    >
      <form id="review-form" @submit.prevent="saveReview" class="space-y-4">
        <AdminUiSelect
          v-model="form.product_id"
          label="Assigned Product (SEO Schema ItemReviewed)"
          :options="[
            { label: 'General / Company-Wide Testimonial', value: null },
            ...products.map((p: any) => ({ label: p.name, value: p.id })),
          ]"
        />
        <div class="grid sm:grid-cols-2 gap-3">
          <AdminUiInput v-model="form.client_name" label="Client Name" required />
          <AdminUiInput v-model="form.client_designation" label="Designation" />
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          <AdminUiInput v-model="form.company_name" label="Company / Pharmacy / Institute" />
          <AdminUiInput v-model="form.location" label="City / Country" />
        </div>
        <AdminUiInput v-model="form.title" label="Review Headline" placeholder='e.g. "Best Pharmacy Software in Bangladesh"' />
        <AdminUiInput v-model="form.content" type="textarea" label="Detailed Review Quote" :rows="4" required />
        <div class="grid sm:grid-cols-3 gap-3 items-center">
          <AdminUiSelect
            v-model="form.rating"
            label="Star Rating (1–5 or Unrated)"
            :options="[
              { label: 'No Star Rating (Unrated)', value: null },
              { label: '5 Stars ★★★★★', value: 5 },
              { label: '4 Stars ★★★★', value: 4 },
              { label: '3 Stars ★★★', value: 3 },
              { label: '2 Stars ★★', value: 2 },
              { label: '1 Star ★', value: 1 },
            ]"
          />
          <label class="flex items-center gap-2 text-xs pt-5 cursor-pointer">
            <input type="checkbox" v-model="form.verified_purchase" /> Verified Client
          </label>
          <label class="flex items-center gap-2 text-xs pt-5 cursor-pointer">
            <input type="checkbox" v-model="form.is_featured" /> Featured on Home
          </label>
        </div>
        <div>
          <label class="form-label">Client Photo</label>
          <AdminImageUpload v-model="form.client_photo" />
        </div>
      </form>
      <template #footer>
        <AdminUiButton variant="secondary" @click="modalOpen = false">Cancel</AdminUiButton>
        <AdminUiButton type="submit" form="review-form" :loading="saving" @click="saveReview">Save Review</AdminUiButton>
      </template>
    </AdminUiModal>
  </div>
</template>
