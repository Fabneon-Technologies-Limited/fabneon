<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data, pending, refresh } = await useFetch<any>('/api/admin/dashboard')
const stats = computed(() => data.value?.stats || {})
const inquiries = computed(() => data.value?.recentInquiries || [])
const activity = computed(() => data.value?.recentActivity || [])
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Fabneon Command Dashboard</h1>
        <p class="text-xs text-[var(--admin-text-muted)] mt-1">Real-time CRM leads, CMS inventory, product ratings &amp; AI/SEO sync</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink to="/admin/content/seo" class="btn btn-secondary text-xs py-2 px-4">Sync llms.txt &amp; IndexNow</NuxtLink>
        <NuxtLink to="/admin/blog" class="btn btn-primary text-xs py-2 px-4">+ Write Blog Post</NuxtLink>
      </div>
    </div>

    <!-- KPI Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="admin-card">
        <div class="text-xs text-[var(--admin-text-muted)] font-mono uppercase mb-1">New Inquiries</div>
        <div class="text-3xl font-extrabold text-[var(--admin-primary)]">{{ stats.newInquiries || 0 }}</div>
        <div class="text-[11px] text-[var(--admin-text-muted)] mt-1">{{ stats.totalQuotations || 0 }} Quotation Requests</div>
      </div>
      <div class="admin-card">
        <div class="text-xs text-[var(--admin-text-muted)] font-mono uppercase mb-1">Product Reviews</div>
        <div class="text-3xl font-extrabold text-amber-400">★ {{ stats.avgRating || 5.0 }}</div>
        <div class="text-[11px] text-[var(--admin-text-muted)] mt-1">{{ stats.totalReviews || 0 }} Verified Reviews across {{ stats.activeProducts || 0 }} Products</div>
      </div>
      <div class="admin-card">
        <div class="text-xs text-[var(--admin-text-muted)] font-mono uppercase mb-1">Published Content</div>
        <div class="text-3xl font-extrabold text-emerald-400">{{ (stats.publishedBlogs || 0) + (stats.activeCaseStudies || 0) }}</div>
        <div class="text-[11px] text-[var(--admin-text-muted)] mt-1">{{ stats.publishedBlogs || 0 }} Blogs • {{ stats.activeCaseStudies || 0 }} Case Studies</div>
      </div>
      <div class="admin-card">
        <div class="text-xs text-[var(--admin-text-muted)] font-mono uppercase mb-1">Careers &amp; Subscribers</div>
        <div class="text-3xl font-extrabold text-purple-400">{{ stats.newApplications || 0 }}</div>
        <div class="text-[11px] text-[var(--admin-text-muted)] mt-1">New Applicants • {{ stats.subscribers || 0 }} Subscribers</div>
      </div>
    </div>

    <!-- Recent Inquiries + Activity -->
    <div class="grid lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 admin-card">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold m-0">Recent Inquiries &amp; Quotations</h2>
          <NuxtLink to="/admin/inquiries" class="text-xs font-bold text-[var(--admin-primary)]">Manage All &rarr;</NuxtLink>
        </div>
        <div class="admin-table-container">
          <table class="admin-table">
            <thead>
              <tr><th>Client</th><th>Solution</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr v-if="!inquiries.length"><td colspan="3" class="text-center text-xs text-[var(--admin-text-muted)] py-6">No inquiries yet.</td></tr>
              <tr v-for="inq in inquiries" :key="inq.id">
                <td>
                  <div class="font-bold text-xs">{{ inq.name }}</div>
                  <div class="text-[11px] text-[var(--admin-text-muted)]">{{ inq.email }}</div>
                </td>
                <td class="text-xs">{{ inq.solution_type || inq.service_interest || 'General' }}</td>
                <td><span class="status-badge" :class="`status-${inq.status}`">{{ inq.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-5 admin-card">
        <h2 class="text-base font-bold mb-4">Recent CMS Activity</h2>
        <div class="space-y-3">
          <div v-if="!activity.length" class="text-xs text-[var(--admin-text-muted)]">No activity recorded yet.</div>
          <div v-for="act in activity" :key="act.id" class="p-3 rounded-xl bg-[var(--admin-bg)] border border-[var(--admin-border)] text-xs flex items-center justify-between">
            <div>
              <strong>{{ act.admin_name || 'System' }}</strong> {{ act.action }} <span class="text-[var(--admin-primary)]">{{ act.entity_type }}</span>
            </div>
            <span class="text-[10px] text-[var(--admin-text-muted)] font-mono">{{ new Date(act.created_at).toLocaleDateString() }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
