<script setup lang="ts">
import '~/assets/css/admin.css'

useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const collapsed = ref(false)
const toggleSidebar = () => { collapsed.value = !collapsed.value }
const closeMobile = () => {
  if (import.meta.client && window.innerWidth < 1024) collapsed.value = true
}

onMounted(() => {
  if (window.innerWidth < 1024) collapsed.value = true
})
</script>

<template>
  <div class="admin-body">
    <div class="admin-layout">
      <div v-if="!collapsed" class="admin-sidebar-overlay lg:hidden" @click="collapsed = true"></div>
      <AdminSidebar :collapsed="collapsed" @navigate="closeMobile" />
      <main class="admin-main">
        <AdminHeader :collapsed="collapsed" @toggle-sidebar="toggleSidebar" />
        <div class="admin-content">
          <slot />
        </div>
      </main>
    </div>
    <UiToastContainer />
  </div>
</template>
