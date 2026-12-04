<script setup lang="ts">
import '~/assets/css/admin.css'

definePageMeta({ layout: false })
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const { login } = useAuth()
const toast = useToast()
const identifier = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    await login(identifier.value, password.value)
    toast.success('Welcome to Fabneon Admin CMS!')
    await navigateTo('/admin')
  } catch (err: any) {
    errorMsg.value = err?.data?.message || 'Invalid credentials'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-body min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md admin-card p-8 shadow-2xl">
      <div class="text-center mb-8">
        <img src="/fabneon_logo_dark.png" alt="Fabneon" class="h-9 mx-auto mb-3" />
        <h1 class="text-2xl font-extrabold">Fabneon CMS Admin</h1>
        <p class="text-xs text-[var(--admin-text-muted)]">Sign in to manage blogs, products, reviews, hero &amp; SEO</p>
      </div>

      <div v-if="errorMsg" class="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-400">
        {{ errorMsg }}
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="form-group">
          <label class="form-label">Admin Email or Username</label>
          <input v-model="identifier" type="text" required autocomplete="username" class="form-control" placeholder="Enter email or username" />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input v-model="password" type="password" required autocomplete="current-password" class="form-control" placeholder="Enter password" />
        </div>
        <button type="submit" :disabled="loading" class="btn btn-primary w-full py-3 text-sm font-bold justify-center cursor-pointer">
          {{ loading ? 'Authenticating...' : 'Sign In to Admin Panel' }}
        </button>
      </form>

      <div class="text-center mt-6">
        <NuxtLink to="/" class="text-xs text-[var(--admin-text-muted)] hover:text-[var(--admin-primary)]">&larr; Return to Public Website</NuxtLink>
      </div>
    </div>
    <UiToastContainer />
  </div>
</template>
