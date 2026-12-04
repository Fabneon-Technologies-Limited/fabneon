<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
const { data, error } = await useFetch<any>(`/api/public/proposals/${slug}`)
if (error.value) {
  const status = error.value.statusCode || 500
  throw createError({
    statusCode: status >= 500 ? 503 : 404,
    message: status >= 500 ? 'Proposal temporarily unavailable' : 'Proposal not found',
  })
}
if (!data.value?.proposal) {
  throw createError({ statusCode: 404, message: 'Proposal not found' })
}
const prop = computed(() => data.value.proposal)
const opened = ref(prop.value?.status !== 'sent')
const opening = ref(false)

useFabneonSeo({
  title: computed(() => `${prop.value.title} — Official Proposal | Fabneon`),
  noindex: true,
})

const openProposal = async () => {
  opening.value = true
  try {
    if (prop.value?.status === 'sent') {
      const res = await $fetch<any>(`/api/public/proposals/${slug}/view`, { method: 'POST' })
      if (res?.status) prop.value.status = res.status
    }
    opened.value = true
  } finally {
    opening.value = false
  }
}
</script>

<template>
  <div class="py-16 md:py-20">
    <div class="container max-w-4xl">
      <div class="p-8 sm:p-10 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--border-muted)]">
          <div>
            <div class="text-xs font-mono uppercase text-[var(--brand-teal-light)] mb-1">Official Commercial Proposal</div>
            <h1 class="text-2xl sm:text-3xl font-extrabold">{{ prop.title }}</h1>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-[var(--brand-purple)]/20 text-[var(--brand-purple-light)]">{{ prop.status }}</span>
        </div>

        <div v-if="!opened" class="text-center py-10">
          <p class="text-sm text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
            This commercial proposal was prepared for <strong>{{ prop.client_name }}</strong>. Click below to open and review the deliverable scope and investment summary.
          </p>
          <button
            type="button"
            :disabled="opening"
            @click="openProposal"
            class="btn btn-primary px-8 py-3.5 text-sm font-bold cursor-pointer"
          >
            {{ opening ? 'Opening Proposal...' : 'Open Proposal' }}
          </button>
        </div>

        <template v-else>
          <div class="grid sm:grid-cols-2 gap-4 mb-8 text-sm">
            <div><strong>Prepared For:</strong> {{ prop.client_name }} ({{ prop.company || 'Client' }})</div>
            <div><strong>Email:</strong> {{ prop.client_email }}</div>
          </div>

          <p class="text-sm text-[var(--text-secondary)] mb-8 whitespace-pre-wrap">{{ prop.summary }}</p>

          <div class="space-y-3 mb-8">
            <h2 class="text-lg font-bold">Deliverable Scope</h2>
            <div v-for="(item, idx) in prop.scope_items" :key="idx" class="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] flex items-center justify-between">
              <div>
                <div class="font-bold text-sm">{{ item.title }}</div>
                <div class="text-xs text-[var(--text-muted)]">{{ item.desc }}</div>
              </div>
              <div class="font-mono font-bold text-sm">{{ prop.currency }} {{ Number(item.amount || 0).toLocaleString() }}</div>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-[var(--brand-teal)]/10 border border-[var(--brand-teal)]/30 flex items-center justify-between">
            <span class="font-bold text-base">Total Project Investment</span>
            <span class="text-2xl font-extrabold text-[var(--brand-teal-light)]">{{ prop.currency }} {{ Number(prop.total_amount || 0).toLocaleString() }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
