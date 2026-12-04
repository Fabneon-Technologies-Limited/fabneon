<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data, error } = await useFetch<any>(`/api/public/blog/${slug}`)
if (error.value) {
  const status = error.value.statusCode || 500
  throw createError({
    statusCode: status >= 500 ? 503 : 404,
    message: status >= 500 ? 'Article temporarily unavailable' : 'Article not found',
  })
}
if (!data.value?.post) {
  throw createError({ statusCode: 404, message: 'Article not found' })
}

const post = computed(() => data.value.post)
const related = computed(() => data.value.related || [])

useFabneonSeo({
  title: computed(() => post.value.seo_title || `${post.value.title} | Fabneon Insights`),
  description: computed(() => post.value.seo_description || post.value.excerpt),
  keywords: computed(() => post.value.tags),
  image: computed(() => post.value.cover_image),
  type: 'article',
})

useFabneonJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildCorporationRef(),
    {
      '@type': 'BlogPosting',
      headline: post.value.title,
      description: post.value.excerpt,
      image: post.value.cover_image ? `https://fabneon.com${post.value.cover_image}` : 'https://fabneon.com/og-image.png',
      datePublished: post.value.published_at,
      dateModified: post.value.updated_at || post.value.published_at,
      author: { '@type': 'Person', name: post.value.author_name || 'Mahfuz Ahmad' },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://fabneon.com/#corporation',
        name: 'Fabneon Technologies Limited',
        logo: { '@type': 'ImageObject', url: 'https://fabneon.com/fabneon_logo_dark.png' },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://fabneon.com/blog/${post.value.slug}`,
      },
    },
    buildBreadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.value.title, path: `/blog/${post.value.slug}` },
    ]),
  ],
}))
</script>

<template>
  <article class="py-16 md:py-20">
    <div class="container max-w-4xl">
      <div class="mb-6">
        <NuxtLink to="/blog" class="text-xs font-semibold text-[var(--brand-teal-light)] hover:underline">&larr; Back to Blog &amp; Insights</NuxtLink>
      </div>

      <div class="mb-8">
        <div class="flex flex-wrap items-center gap-3 mb-3">
          <span class="badge badge-purple">{{ post.category }}</span>
          <span class="text-xs text-[var(--text-muted)]">{{ post.read_time }}</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold leading-tight mb-4">{{ post.title }}</h1>
        <p class="text-base sm:text-lg text-[var(--text-secondary)] mb-5">{{ post.subtitle }}</p>
        <div class="flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <img :src="post.author_avatar || '/fabneon_logo_only.png'" alt="Author" class="w-8 h-8 rounded-full" />
          <div>
            <strong class="text-[var(--text-primary)]">{{ post.author_name }}</strong> • {{ post.author_role }}
          </div>
        </div>
      </div>

      <img v-if="post.cover_image" :src="post.cover_image" :alt="post.title" class="w-full max-h-[440px] object-cover rounded-3xl border border-white/10 mb-10 shadow-xl" />

      <div class="prose prose-invert max-w-none text-sm sm:text-base leading-relaxed space-y-4 blog-article-body" v-html="post.body"></div>

      <div v-if="post.tagsList?.length" class="flex flex-wrap gap-2 mt-10 pt-6 border-t border-[var(--border-muted)]">
        <span v-for="t in post.tagsList" :key="t" class="px-3 py-1 rounded-full text-xs bg-[var(--bg-secondary)] border border-[var(--border-muted)]">#{{ t }}</span>
      </div>

      <!-- Consultation Box -->
      <div class="mt-12 p-6 sm:p-8 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)]">
        <h3 class="text-xl font-bold mb-2">Discuss This Architecture With Fabneon Engineers</h3>
        <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-5">Want similar performance, security, or AI capabilities in your organization?</p>
        <PublicInquiryFormBox compact />
      </div>

      <div v-if="related.length" class="mt-12">
        <h3 class="text-lg font-bold mb-4">Related Articles</h3>
        <div class="grid sm:grid-cols-3 gap-4">
          <NuxtLink v-for="r in related" :key="r.slug" :to="`/blog/${r.slug}`" class="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] no-underline text-inherit hover:border-[var(--brand-purple)]">
            <div class="text-[11px] text-[var(--brand-purple-light)] font-bold mb-1">{{ r.category }}</div>
            <div class="text-sm font-bold">{{ r.title }}</div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.blog-article-body :deep(h2) { font-size: 1.5rem; font-weight: 800; margin-top: 2rem; margin-bottom: 0.75rem; color: var(--text-primary); }
.blog-article-body :deep(h3) { font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--brand-teal-light); }
.blog-article-body :deep(h4) { font-size: 1.05rem; font-weight: 700; margin-top: 1.25rem; margin-bottom: 0.4rem; }
.blog-article-body :deep(ul), .blog-article-body :deep(ol) { padding-left: 1.5rem; margin-bottom: 1rem; color: var(--text-secondary); }
.blog-article-body :deep(li) { margin-bottom: 0.4rem; }
.blog-article-body :deep(p) { color: var(--text-secondary); margin-bottom: 1rem; }
</style>
