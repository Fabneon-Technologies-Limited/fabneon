<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data } = await useFetch<any>('/api/admin/settings')
const form = ref<Record<string, string>>({ ...(data.value?.settings || {}) })
const saving = ref(false)

const saveSettings = async () => {
  saving.value = true
  try {
    await $fetch('/api/admin/settings', { method: 'POST', body: form.value })
    toast.success('Global Settings saved & llms.txt synced!')
  } catch {
    toast.error('Failed to save settings')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Global Website &amp; Reachability Settings</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Phone, WhatsApp, Corporate Email, Brand Motto &amp; Social Graph synced across every button and page.</p>
      </div>
      <button @click="saveSettings" :disabled="saving" class="btn btn-primary text-xs py-2.5 px-6 cursor-pointer">{{ saving ? 'Saving...' : 'Save Settings' }}</button>
    </div>

    <form @submit.prevent="saveSettings" class="admin-card space-y-6">
      <div class="grid md:grid-cols-2 gap-4">
        <div><label class="form-label">Company Name</label><input v-model="form.site_name" class="form-control" /></div>
        <div><label class="form-label">Brand Motto / Tagline</label><input v-model="form.brand_tagline" class="form-control" /></div>
        <div><label class="form-label">Contact Email</label><input v-model="form.contact_email" type="email" class="form-control" /></div>
        <div><label class="form-label">Admin Notification Email</label><input v-model="form.admin_notification_email" type="email" class="form-control" /></div>
        <div><label class="form-label">Direct Call Phone</label><input v-model="form.contact_phone" class="form-control" /></div>
        <div><label class="form-label">WhatsApp Number (digits with country code e.g. 8801569149839)</label><input v-model="form.whatsapp_number" class="form-control" /></div>
        <div><label class="form-label">Office Address</label><input v-model="form.address" class="form-control" /></div>
        <div><label class="form-label">Office Hours</label><input v-model="form.office_hours" class="form-control" /></div>
        <div><label class="form-label">LinkedIn URL</label><input v-model="form.linkedin_url" class="form-control" /></div>
        <div><label class="form-label">GitHub URL</label><input v-model="form.github_url" class="form-control" /></div>
      </div>

      <div class="pt-4 border-t border-[var(--admin-border)] space-y-4">
        <h3 class="text-sm font-bold">Global Fallback SEO</h3>
        <div><label class="form-label">Default SEO Title</label><input v-model="form.seo_title" class="form-control" /></div>
        <div><label class="form-label">Default SEO Description</label><textarea v-model="form.seo_description" rows="2" class="form-control"></textarea></div>
        <div><label class="form-label">Global Keywords</label><textarea v-model="form.seo_keywords" rows="2" class="form-control text-xs"></textarea></div>
      </div>
    </form>
  </div>
</template>
