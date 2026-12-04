<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()
const { data, refresh } = await useFetch<any>('/api/admin/careers')
const jobs = computed(() => data.value?.jobs || [])
const apps = computed(() => data.value?.applications || [])

const tab = ref<'jobs' | 'apps'>('jobs')
const modalOpen = ref(false)
const saving = ref(false)
const form = ref<any>({})

const openNew = () => {
  form.value = { title: '', department: 'Engineering', type: 'Full-Time', location: 'Rajshahi / Remote BD', experience: '2+ Years', description: '', reqText: '' }
  modalOpen.value = true
}
const openEdit = (j: any) => {
  form.value = { ...j, reqText: (j.requirements || []).join('\n') }
  modalOpen.value = true
}

const saveJob = async () => {
  saving.value = true
  try {
    const payload = { ...form.value, requirements: form.value.reqText.split('\n').map((s: string) => s.trim()).filter(Boolean) }
    if (form.value.id) await $fetch(`/api/admin/careers/${form.value.id}`, { method: 'PUT', body: payload })
    else await $fetch('/api/admin/careers', { method: 'POST', body: payload })
    toast.success('Career listing saved!')
    modalOpen.value = false
    await refresh()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed to save job')
  } finally {
    saving.value = false
  }
}

const deleteJob = async (id: number) => {
  if (!confirm('Delete this job posting?')) return
  await $fetch(`/api/admin/careers/${id}`, { method: 'DELETE' })
  toast.success('Job deleted')
  await refresh()
}

const updateAppStatus = async (id: number, status: string) => {
  await $fetch(`/api/admin/careers/applications/${id}`, { method: 'PATCH', body: { status } })
  toast.success('Applicant status updated')
  await refresh()
}
</script>

<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Careers &amp; Candidate Pipeline</h1>
      <AdminUiButton @click="openNew">+ Post Job Opening</AdminUiButton>
    </div>

    <div class="flex gap-2 mb-6">
      <AdminUiButton :variant="tab === 'jobs' ? 'primary' : 'secondary'" @click="tab = 'jobs'">Open Positions ({{ jobs.length }})</AdminUiButton>
      <AdminUiButton :variant="tab === 'apps' ? 'primary' : 'secondary'" @click="tab = 'apps'">Applications ({{ apps.length }})</AdminUiButton>
    </div>

    <div v-if="tab === 'jobs'" class="space-y-4">
      <div v-for="j in jobs" :key="j.id" class="admin-card flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div class="font-bold text-base">{{ j.title }}</div>
          <div class="text-xs text-[var(--admin-text-muted)]">{{ j.department }} • {{ j.location }} • {{ j.experience }}</div>
        </div>
        <div class="flex gap-2">
          <AdminUiButton variant="secondary" size="xs" @click="openEdit(j)">Edit</AdminUiButton>
          <AdminUiButton variant="danger" size="xs" @click="deleteJob(j.id)">Delete</AdminUiButton>
        </div>
      </div>
    </div>

    <div v-else class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Candidate</th><th>Position</th><th>Portfolio / Notes</th><th>Status</th></tr></thead>
          <tbody>
            <tr v-if="!apps.length"><td colspan="4" class="text-center py-8 text-xs text-[var(--admin-text-muted)]">No job applications yet.</td></tr>
            <tr v-for="a in apps" :key="a.id">
              <td><div class="font-bold text-xs">{{ a.name }}</div><div class="text-[11px] text-[var(--admin-text-muted)]">{{ a.email }} • {{ a.phone }}</div></td>
              <td class="text-xs">{{ a.job_title }}</td>
              <td class="text-xs"><a v-if="a.portfolio_url" :href="a.portfolio_url" target="_blank" class="text-[var(--admin-primary)] underline">Portfolio ↗</a><div class="text-[11px] text-[var(--admin-text-muted)]">{{ a.cover_letter }}</div></td>
              <td>
                <AdminUiSelect
                  :model-value="a.status"
                  @update:model-value="val => updateAppStatus(a.id, val)"
                  :options="[
                    { label: 'New', value: 'new' },
                    { label: 'Shortlisted', value: 'shortlisted' },
                    { label: 'Interviewed', value: 'interviewed' },
                    { label: 'Hired', value: 'hired' },
                    { label: 'Rejected', value: 'rejected' },
                  ]"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <AdminUiModal
      v-model="modalOpen"
      :title="form.id ? 'Edit Job Posting' : 'New Job Posting'"
      subtitle="Published to /careers and JobPosting JSON-LD"
      size="lg"
    >
      <form id="job-form" @submit.prevent="saveJob" class="space-y-4">
        <AdminUiInput v-model="form.title" label="Job Title" required placeholder="e.g. Senior Full-Stack Engineer" />
        <div class="grid sm:grid-cols-2 gap-3">
          <AdminUiInput v-model="form.department" label="Department" placeholder="Engineering" />
          <AdminUiInput v-model="form.experience" label="Experience" placeholder="2+ Years" />
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          <AdminUiSelect
            v-model="form.type"
            label="Employment Type"
            :options="['Full-Time', 'Part-Time', 'Contract', 'Internship']"
          />
          <AdminUiInput v-model="form.location" label="Location" placeholder="Rajshahi / Remote BD" />
        </div>
        <AdminUiInput v-model="form.description" type="textarea" label="Role Description" :rows="3" />
        <AdminUiInput v-model="form.reqText" type="textarea" label="Requirements (one per line)" :rows="4" />
      </form>
      <template #footer>
        <AdminUiButton variant="secondary" @click="modalOpen = false">Cancel</AdminUiButton>
        <AdminUiButton type="submit" form="job-form" :loading="saving" @click="saveJob">Save Job</AdminUiButton>
      </template>
    </AdminUiModal>
  </div>
</template>
