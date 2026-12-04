<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
const toast = useToast()

const { data: userData, refresh: refreshUsers } = await useFetch<any>('/api/admin/users')
const { data: sysData } = await useFetch<any>('/api/admin/system/logs')

const users = computed(() => userData.value?.users || [])
const roles = computed(() => userData.value?.roles || [])
const logs = computed(() => sysData.value?.logs || [])
const emails = computed(() => sysData.value?.emails || [])
const subscribers = computed(() => sysData.value?.subscribers || [])

const tab = ref<'users' | 'logs' | 'emails' | 'subscribers'>('users')
const newModal = ref(false)
const newForm = ref({ name: '', email: '', username: '', password: '', role_id: 2 })

const createAdmin = async () => {
  try {
    await $fetch('/api/admin/users', { method: 'POST', body: newForm.value })
    toast.success('Admin user created!')
    newModal.value = false
    await refreshUsers()
  } catch (err: any) {
    toast.error(err?.data?.message || 'Failed')
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Users, Audit Logs &amp; Subscribers</h1>
      <button @click="newModal = true" class="btn btn-primary text-xs py-2.5 px-5 cursor-pointer">+ Add Admin User</button>
    </div>

    <div class="flex flex-wrap gap-2 mb-6">
      <button v-for="t in ['users', 'logs', 'emails', 'subscribers']" :key="t" @click="tab = t as any"
        class="px-4 py-2 rounded-full text-xs font-bold capitalize border cursor-pointer"
        :class="tab === t ? 'bg-[var(--admin-primary)] text-white border-[var(--admin-primary)]' : 'bg-[var(--admin-surface)] border-[var(--admin-border)]'">
        {{ t }}
      </button>
    </div>

    <div v-if="tab === 'users'" class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td class="font-bold">{{ u.name }}</td>
              <td class="text-xs">{{ u.email }}</td>
              <td><span class="status-badge status-new">{{ u.role_name }}</span></td>
              <td><button @click="async () => { await $fetch(`/api/admin/users/${u.id}`, { method: 'DELETE' }); refreshUsers() }" class="text-xs text-red-400 cursor-pointer">Delete</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else-if="tab === 'logs'" class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Admin</th><th>Action</th><th>Entity</th><th>Date</th></tr></thead>
          <tbody>
            <tr v-for="l in logs" :key="l.id">
              <td class="font-bold text-xs">{{ l.admin_name || 'System' }}</td>
              <td class="text-xs">{{ l.action }}</td>
              <td class="text-xs font-mono">{{ l.entity_type }} #{{ l.entity_id }}</td>
              <td class="text-xs text-[var(--admin-text-muted)]">{{ new Date(l.created_at).toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else-if="tab === 'emails'" class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Recipient</th><th>Subject</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            <tr v-for="e in emails" :key="e.id">
              <td class="text-xs font-bold">{{ e.recipient }}</td>
              <td class="text-xs">{{ e.subject }}</td>
              <td><span class="status-badge" :class="`status-${e.status}`">{{ e.status }}</span></td>
              <td class="text-xs text-[var(--admin-text-muted)]">{{ new Date(e.created_at).toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="admin-card p-0">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Email</th><th>Status</th><th>Joined</th></tr></thead>
          <tbody>
            <tr v-for="s in subscribers" :key="s.id">
              <td class="text-xs font-bold">{{ s.email }}</td>
              <td><span class="status-badge status-published">{{ s.status }}</span></td>
              <td class="text-xs text-[var(--admin-text-muted)]">{{ new Date(s.created_at).toLocaleDateString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="newModal" class="fixed inset-0 z-[9999] bg-black/75 flex items-center justify-center p-4" @click.self="newModal = false">
        <div class="w-full max-w-md admin-card p-6">
          <h3 class="text-lg font-bold mb-4">Add Admin User</h3>
          <form @submit.prevent="createAdmin" class="space-y-3">
            <div><label class="form-label">Name</label><input v-model="newForm.name" required class="form-control" /></div>
            <div><label class="form-label">Email</label><input v-model="newForm.email" type="email" required class="form-control" /></div>
            <div><label class="form-label">Password</label><input v-model="newForm.password" type="password" required class="form-control" /></div>
            <div>
              <label class="form-label">Role</label>
              <select v-model="newForm.role_id" class="form-control">
                <option v-for="r in roles" :key="r.id" :value="r.id">{{ r.name }}</option>
              </select>
            </div>
            <div class="flex justify-end"><button type="submit" class="btn btn-primary text-xs py-2 px-5 cursor-pointer">Create</button></div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
