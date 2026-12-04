<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()
const { data, refresh } = await useFetch<any>('/api/admin/proposals')
const proposals = computed(() => data.value?.proposals || [])

const modalOpen = ref(false)
const form = ref<any>({ title: '', client_name: '', client_email: '', client_phone: '', company: '', summary: '', scopeJson: '[{"title":"Core Platform","desc":"Architecture & UI","amount":120000}]', total_amount: 120000, currency: 'BDT', status: 'sent' })

const saveProposal = async () => {
  const payload = { ...form.value, scope_items: JSON.parse(form.value.scopeJson || '[]') }
  if (form.value.id) await $fetch(`/api/admin/proposals/${form.value.id}`, { method: 'PUT', body: payload })
  else await $fetch('/api/admin/proposals', { method: 'POST', body: payload })
  toast.success('Proposal saved!')
  modalOpen.value = false
  await refresh()
}

const copyLink = (slug: string) => {
  navigator.clipboard.writeText(`${window.location.origin}/proposal/${slug}`)
  toast.success('Public proposal URL copied!')
}
</script>

<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Client Proposals</h1>
      <button @click="form = { title: '', client_name: '', client_email: '', company: '', summary: '', scopeJson: '[]', total_amount: 0, currency: 'BDT', status: 'sent' }; modalOpen = true" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Create Proposal</button>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Title</th><th>Client</th><th>Amount</th><th>Status</th><th>Share</th></tr></thead>
          <tbody>
            <tr v-if="!proposals.length"><td colspan="5" class="text-center py-8 text-xs text-[var(--admin-text-muted)]">No proposals created yet.</td></tr>
            <tr v-for="p in proposals" :key="p.id">
              <td class="font-bold text-xs">{{ p.title }}</td>
              <td class="text-xs">{{ p.client_name }} ({{ p.company }})</td>
              <td class="font-mono text-xs font-bold">{{ p.currency }} {{ Number(p.total_amount).toLocaleString() }}</td>
              <td><span class="status-badge" :class="`status-${p.status}`">{{ p.status }}</span></td>
              <td class="space-x-2">
                <button @click="copyLink(p.slug)" class="btn btn-secondary text-xs py-1 px-2.5 cursor-pointer">Copy Link</button>
                <NuxtLink :to="`/proposal/${p.slug}`" target="_blank" class="text-xs text-[var(--admin-primary)]">View ↗</NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="modalOpen" class="fixed inset-0 z-[9999] bg-black/75 flex items-center justify-center p-4" @click.self="modalOpen = false">
        <div class="w-full max-w-xl admin-card p-6">
          <h2 class="text-xl font-bold mb-4">Create Shareable Client Proposal</h2>
          <form @submit.prevent="saveProposal" class="space-y-3">
            <div><label class="form-label">Proposal Title *</label><input v-model="form.title" required class="form-control" /></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="form-label">Client Name *</label><input v-model="form.client_name" required class="form-control" /></div>
              <div><label class="form-label">Client Email *</label><input v-model="form.client_email" type="email" required class="form-control" /></div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="form-label">Company</label><input v-model="form.company" class="form-control" /></div>
              <div><label class="form-label">Total Amount</label><input v-model="form.total_amount" type="number" class="form-control" /></div>
            </div>
            <div><label class="form-label">Executive Summary</label><textarea v-model="form.summary" rows="2" class="form-control"></textarea></div>
            <div><label class="form-label">Scope Items JSON</label><textarea v-model="form.scopeJson" rows="3" class="form-control font-mono text-xs"></textarea></div>
            <div class="flex justify-end gap-2"><button type="submit" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">Save Proposal</button></div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
