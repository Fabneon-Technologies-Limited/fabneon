<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const statusFilter = ref('all')
const { data, refresh } = await useFetch<any>(() => `/api/admin/inquiries?status=${statusFilter.value}`)
const inquiries = computed(() => data.value?.inquiries || [])

const replyModal = ref(false)
const replyForm = ref({ inquiryId: 0, to: '', subject: '', message: '' })
const sendingReply = ref(false)

const updateStatus = async (inq: any, status: string) => {
  await $fetch(`/api/admin/inquiries/${inq.id}`, { method: 'PATCH', body: { status, admin_notes: inq.admin_notes } })
  toast.success(`Updated status to ${status}`)
  await refresh()
}

const openReply = (inq: any) => {
  replyForm.value = {
    inquiryId: inq.id,
    to: inq.email,
    subject: `Re: Fabneon Consultation — ${inq.solution_type || inq.service_interest || 'Your Inquiry'}`,
    message: `Hello ${inq.name},\n\nThank you for contacting Fabneon Technologies Limited regarding ${inq.solution_type || 'your project'}.\n\nBest regards,\nMahfuz Ahmad\nFabneon Technologies Limited`,
  }
  replyModal.value = true
}

const sendReply = async () => {
  sendingReply.value = true
  try {
    await $fetch('/api/admin/inquiries/reply', { method: 'POST', body: replyForm.value })
    toast.success('Email reply dispatched & inquiry marked Replied!')
    replyModal.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to send reply')
  } finally {
    sendingReply.value = false
  }
}

const waLink = (phone: string) => {
  if (!phone) return null
  let clean = phone.replace(/\D/g, '')
  if (clean.startsWith('01') && clean.length === 11) clean = '88' + clean
  return `https://wa.me/${clean}`
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Inquiries &amp; Quotation Requests CRM</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Every Turnstile-verified contact &amp; quotation submission from the public website.</p>
      </div>
      <select v-model="statusFilter" class="form-control text-xs w-auto">
        <option value="all">All Leads</option>
        <option value="new">New</option>
        <option value="read">Read</option>
        <option value="replied">Replied</option>
        <option value="quoted">Quoted</option>
        <option value="won">Won</option>
        <option value="archived">Archived</option>
      </select>
    </div>

    <div class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Client</th><th>Type &amp; Scope</th><th>Message</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-if="!inquiries.length"><td colspan="5" class="text-center py-8 text-xs text-[var(--admin-text-muted)]">No inquiries match this filter.</td></tr>
            <tr v-for="i in inquiries" :key="i.id">
              <td>
                <div class="font-bold text-xs">{{ i.name }}</div>
                <div class="text-[11px] text-[var(--admin-text-muted)]">{{ i.email }}</div>
                <div v-if="i.phone" class="text-[11px] text-[var(--admin-primary)]">{{ i.phone }}</div>
                <div v-if="i.company" class="text-[10px] text-[var(--admin-text-muted)]">{{ i.company }}</div>
              </td>
              <td class="text-xs">
                <span class="status-badge status-new mb-1">{{ i.type }}</span>
                <div class="font-semibold">{{ i.solution_type || i.service_interest || '-' }}</div>
                <div v-if="i.project_scale" class="text-[11px] text-[var(--admin-text-muted)]">{{ i.project_scale }} • {{ i.timeline }}</div>
              </td>
              <td class="text-xs max-w-xs">{{ i.message }}</td>
              <td>
                <select :value="i.status" @change="updateStatus(i, ($event.target as HTMLSelectElement).value)" class="form-control text-xs py-1">
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="quoted">Quoted</option>
                  <option value="won">Won</option>
                  <option value="archived">Archived</option>
                </select>
              </td>
              <td class="space-y-1.5">
                <div class="flex gap-1.5">
                  <button @click="openReply(i)" class="btn btn-primary text-[11px] py-1 px-2.5 cursor-pointer">Reply Email</button>
                  <a v-if="waLink(i.phone)" :href="waLink(i.phone)!" target="_blank" class="px-2.5 py-1 rounded text-[11px] font-bold bg-[#25D366]/20 text-[#25D366]">WhatsApp</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="replyModal" class="fixed inset-0 z-[9999] bg-black/75 flex items-center justify-center p-4" @click.self="replyModal = false">
        <div class="w-full max-w-lg admin-card p-6">
          <h3 class="text-lg font-bold mb-4">Send Email Reply</h3>
          <form @submit.prevent="sendReply" class="space-y-3">
            <div><label class="form-label">To</label><input v-model="replyForm.to" type="email" required class="form-control" /></div>
            <div><label class="form-label">Subject</label><input v-model="replyForm.subject" type="text" required class="form-control" /></div>
            <div><label class="form-label">Message</label><textarea v-model="replyForm.message" rows="6" required class="form-control"></textarea></div>
            <div class="flex justify-end gap-2">
              <button type="button" @click="replyModal = false" class="btn btn-secondary text-xs py-2 px-4 cursor-pointer">Cancel</button>
              <button type="submit" :disabled="sendingReply" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">{{ sendingReply ? 'Sending...' : 'Send Email' }}</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
