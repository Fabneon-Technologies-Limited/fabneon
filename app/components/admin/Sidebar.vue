<script setup lang="ts">
const props = defineProps<{ collapsed: boolean }>()
const emit = defineEmits(['navigate'])
const route = useRoute()
const colorMode = useColorMode()
const { hasPermission } = useAuth()
const searchQuery = ref('')

const logoSrc = computed(() => (colorMode.value === 'dark' ? '/fabneon_logo_dark.png' : '/fabneon_logo_light.png'))

const groups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', icon: '📊', to: '/admin', perm: 'dashboard.read', exact: true },
    ],
  },
  {
    label: 'CRM & Lead Pipeline',
    items: [
      { label: 'Inquiries & Quotes', icon: '💬', to: '/admin/inquiries', perm: 'inquiries.read' },
      { label: 'Client Proposals', icon: '📋', to: '/admin/proposals', perm: 'proposals.read' },
    ],
  },
  {
    label: 'Website Content (CMS)',
    items: [
      { label: 'Hero & Home Content', icon: '🏠', to: '/admin/content/landing', perm: 'content.read' },
      { label: 'Blog & Insights', icon: '✍️', to: '/admin/blog', perm: 'blog.read' },
      { label: 'Case Studies', icon: '📁', to: '/admin/case-studies', perm: 'case_studies.read' },
      { label: 'Client Portfolio', icon: '🖼️', to: '/admin/portfolio', perm: 'content.read' },
      { label: 'Products (FabPharma+)', icon: '📦', to: '/admin/products', perm: 'products.read' },
      { label: 'Product-Wise Reviews', icon: '⭐', to: '/admin/testimonials', perm: 'testimonials.read' },
    ],
  },
  {
    label: 'Services, AI & Team',
    items: [
      { label: 'Software, AI & Industries', icon: '🤖', to: '/admin/services', perm: 'services.read' },
      { label: 'Team & FAQs', icon: '👥', to: '/admin/team', perm: 'team.read' },
      { label: 'Careers & Applicants', icon: '💼', to: '/admin/careers', perm: 'careers.read' },
    ],
  },
  {
    label: 'SEO, GEO & Administration',
    items: [
      { label: 'SEO, Meta & llms.txt', icon: '🚀', to: '/admin/content/seo', perm: 'content.read' },
      { label: 'Global Settings', icon: '⚙️', to: '/admin/settings', perm: 'settings.read' },
      { label: 'Users, Logs & Emails', icon: '🛡️', to: '/admin/users', perm: ['users.read', 'activity.read'] },
    ],
  },
]

const filteredGroups = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return groups
    .map(g => ({
      ...g,
      items: g.items.filter(i => hasPermission(i.perm) && (!q || i.label.toLowerCase().includes(q))),
    }))
    .filter(g => g.items.length > 0)
})

const isActive = (item: any) => (item.exact ? route.path === item.to : route.path.startsWith(item.to))
</script>

<template>
  <aside class="admin-sidebar" :class="{ collapsed }">
    <NuxtLink to="/admin" class="sidebar-logo">
      <img v-if="!collapsed" :src="logoSrc" alt="Fabneon Admin" class="h-7 w-auto" />
      <span v-else class="text-gradient font-black">FN</span>
    </NuxtLink>

    <div v-if="!collapsed" class="p-3">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search CMS modules..."
        class="form-control text-xs py-2"
      />
    </div>

    <nav class="sidebar-nav">
      <div v-for="(g, idx) in filteredGroups" :key="idx" class="nav-group">
        <div v-if="!collapsed" class="nav-label">{{ g.label }}</div>
        <NuxtLink
          v-for="item in g.items"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="{ active: isActive(item) }"
          :title="collapsed ? item.label : ''"
          @click="emit('navigate')"
        >
          <span>{{ item.icon }}</span>
          <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
        </NuxtLink>
      </div>
    </nav>
  </aside>
</template>
