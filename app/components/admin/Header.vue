<script setup lang="ts">
const props = defineProps<{ collapsed: boolean }>()
const emit = defineEmits(['toggle-sidebar'])
const colorMode = useColorMode()
const { user, logout } = useAuth()

const isDark = computed(() => colorMode.value === 'dark')
const toggleTheme = () => { colorMode.preference = isDark.value ? 'light' : 'dark' }
</script>

<template>
  <header class="admin-header">
    <div class="flex items-center gap-3">
      <button
        @click="emit('toggle-sidebar')"
        class="w-9 h-9 rounded-lg border border-[var(--admin-border)] flex items-center justify-center text-[var(--admin-text-main)] hover:border-[var(--admin-primary)] cursor-pointer"
        title="Toggle Sidebar"
      >
        ☰
      </button>
      <NuxtLink to="/" target="_blank" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-[var(--admin-border)] text-[var(--admin-text-muted)] hover:text-[var(--admin-primary)] no-underline">
        View Public Site ↗
      </NuxtLink>
    </div>

    <div class="flex items-center gap-3">
      <button
        @click="toggleTheme"
        class="w-9 h-9 rounded-full border border-[var(--admin-border)] flex items-center justify-center cursor-pointer text-sm"
        title="Switch Theme"
      >
        {{ isDark ? '☀️' : '🌙' }}
      </button>

      <div v-if="user" class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--admin-bg)] border border-[var(--admin-border)]">
        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
        <span class="text-xs font-bold">{{ user.name }}</span>
        <span class="text-[10px] font-mono text-[var(--admin-text-muted)]">({{ user.role_name }})</span>
      </div>

      <button @click="logout" class="px-3 py-1.5 rounded-lg text-xs font-bold border border-red-500/30 text-red-400 hover:bg-red-500/10 cursor-pointer">
        Logout
      </button>
    </div>
  </header>
</template>
