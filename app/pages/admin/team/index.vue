<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data: teamRes, refresh: refreshTeam } = await useFetch<any>('/api/admin/team')
const { data: faqRes, refresh: refreshFaqs } = await useFetch<any>('/api/admin/faqs')

const team = computed(() => teamRes.value?.team || [])
const faqs = computed(() => faqRes.value?.faqs || [])

const teamModal = ref(false)
const teamForm = ref<any>({})
const savingTeam = ref(false)

const faqModal = ref(false)
const faqForm = ref<any>({})
const savingFaq = ref(false)

const openTeamModal = (member?: any) => {
  teamForm.value = member
    ? { ...member }
    : { name: '', role: '', bio: '', image_path: '', color_class: 'text-[var(--brand-teal)]', sort_order: team.value.length + 1 }
  teamModal.value = true
}

const saveTeam = async () => {
  savingTeam.value = true
  try {
    if (teamForm.value.id) await $fetch(`/api/admin/team/${teamForm.value.id}`, { method: 'PUT', body: teamForm.value })
    else await $fetch('/api/admin/team', { method: 'POST', body: teamForm.value })
    toast.success('Team updated!')
    teamModal.value = false
    await refreshTeam()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save team member')
  } finally {
    savingTeam.value = false
  }
}

const deleteTeam = async (id: number) => {
  if (!confirm('Remove this team member?')) return
  await $fetch(`/api/admin/team/${id}`, { method: 'DELETE' })
  toast.success('Team member removed')
  await refreshTeam()
}

const openFaqModal = (faq?: any) => {
  faqForm.value = faq ? { ...faq } : { question: '', answer: '', sort_order: faqs.value.length + 1 }
  faqModal.value = true
}

const saveFaq = async () => {
  savingFaq.value = true
  try {
    if (faqForm.value.id) await $fetch(`/api/admin/faqs/${faqForm.value.id}`, { method: 'PUT', body: faqForm.value })
    else await $fetch('/api/admin/faqs', { method: 'POST', body: faqForm.value })
    toast.success('FAQ updated!')
    faqModal.value = false
    await refreshFaqs()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save FAQ')
  } finally {
    savingFaq.value = false
  }
}

const deleteFaq = async (id: number) => {
  if (!confirm('Delete this FAQ?')) return
  await $fetch(`/api/admin/faqs/${id}`, { method: 'DELETE' })
  toast.success('FAQ deleted')
  await refreshFaqs()
}
</script>

<template>
  <div class="space-y-8">
    <!-- TEAM -->
    <div>
      <div class="page-header">
        <h1 class="page-title">Team Members</h1>
        <AdminUiButton @click="openTeamModal()">+ Add Member</AdminUiButton>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="m in team" :key="m.id" class="admin-card text-center">
          <img v-if="m.image_path" :src="m.image_path" :alt="m.name" class="w-20 h-20 rounded-full object-cover mx-auto mb-3 border border-[var(--admin-border)]" />
          <div class="font-bold text-sm">{{ m.name }}</div>
          <div class="text-xs text-[var(--admin-primary)] mb-4">{{ m.role }}</div>
          <div class="flex justify-center gap-2">
            <AdminUiButton variant="secondary" size="xs" @click="openTeamModal(m)">Edit</AdminUiButton>
            <AdminUiButton variant="danger" size="xs" @click="deleteTeam(m.id)">Delete</AdminUiButton>
          </div>
        </div>
      </div>
    </div>

    <!-- FAQS -->
    <div>
      <div class="page-header">
        <h2 class="text-xl font-extrabold m-0">Frequently Asked Questions (FAQPage Schema)</h2>
        <AdminUiButton @click="openFaqModal()">+ Add FAQ</AdminUiButton>
      </div>
      <div class="space-y-3">
        <div v-for="f in faqs" :key="f.id" class="admin-card flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <div class="font-bold text-sm mb-1">{{ f.question }}</div>
            <div class="text-xs text-[var(--admin-text-muted)] leading-relaxed">{{ f.answer }}</div>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <AdminUiButton variant="secondary" size="xs" @click="openFaqModal(f)">Edit</AdminUiButton>
            <AdminUiButton variant="danger" size="xs" @click="deleteFaq(f.id)">Delete</AdminUiButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Reusable Team Modal -->
    <AdminUiModal
      v-model="teamModal"
      :title="teamForm.id ? 'Edit Team Member' : 'Add Team Member'"
      subtitle="Visible on About page & Organization Schema"
      size="md"
    >
      <form id="team-form" @submit.prevent="saveTeam" class="space-y-4">
        <AdminUiInput v-model="teamForm.name" label="Full Name" placeholder="e.g. Mahfuz Ahmad" required />
        <AdminUiInput v-model="teamForm.role" label="Role / Designation" placeholder="e.g. Senior Software Engineer" required />
        <AdminUiSelect
          v-model="teamForm.color_class"
          label="Accent Color"
          :options="[
            { label: 'Teal Accent', value: 'text-[var(--brand-teal)]' },
            { label: 'Gold Accent', value: 'text-[var(--brand-gold)]' },
            { label: 'Purple Accent', value: 'text-[var(--brand-purple)]' },
          ]"
        />
        <AdminUiInput v-model="teamForm.bio" type="textarea" label="Short Bio" :rows="3" placeholder="Brief engineering background..." />
        <div>
          <label class="form-label">Profile Photo</label>
          <AdminImageUpload v-model="teamForm.image_path" />
        </div>
      </form>
      <template #footer>
        <AdminUiButton variant="secondary" @click="teamModal = false">Cancel</AdminUiButton>
        <AdminUiButton type="submit" form="team-form" :loading="savingTeam" @click="saveTeam">Save Member</AdminUiButton>
      </template>
    </AdminUiModal>

    <!-- Reusable FAQ Modal -->
    <AdminUiModal
      v-model="faqModal"
      :title="faqForm.id ? 'Edit FAQ' : 'Add FAQ'"
      subtitle="Synced with homepage FAQ section & FAQPage JSON-LD"
      size="lg"
    >
      <form id="faq-form" @submit.prevent="saveFaq" class="space-y-4">
        <AdminUiInput v-model="faqForm.question" label="Question" required placeholder="e.g. Does Fabneon build custom software?" />
        <AdminUiInput v-model="faqForm.answer" type="textarea" label="Answer" :rows="4" required placeholder="Provide a clear, factual answer..." />
      </form>
      <template #footer>
        <AdminUiButton variant="secondary" @click="faqModal = false">Cancel</AdminUiButton>
        <AdminUiButton type="submit" form="faq-form" :loading="savingFaq" @click="saveFaq">Save FAQ</AdminUiButton>
      </template>
    </AdminUiModal>
  </div>
</template>
