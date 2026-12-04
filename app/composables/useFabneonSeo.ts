export function useFabneonSeo(opts: {
  title: MaybeRefOrGetter<string>
  description?: MaybeRefOrGetter<string>
  keywords?: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string>
  type?: string
  url?: MaybeRefOrGetter<string>
  noindex?: boolean
}) {
  const route = useRoute()
  const baseUrl = 'https://fabneon.com'

  const resolvedTitle = computed(() => toValue(opts.title) || 'Fabneon Technologies Limited')
  const resolvedDesc = computed(() => toValue(opts.description) || 'Empowering Businesses Through Intelligent Software and AI Innovation.')
  const resolvedKeywords = computed(() => toValue(opts.keywords) || '')
  const resolvedUrl = computed(() => toValue(opts.url) || `${baseUrl}${route.path === '/' ? '/' : route.path.replace(/\/$/, '')}`)
  const resolvedImage = computed(() => {
    const img = toValue(opts.image)
    if (!img) return `${baseUrl}/og-image.png`
    if (img.startsWith('http')) return img
    return `${baseUrl}${img.startsWith('/') ? '' : '/'}${img}`
  })
  const robotsValue = opts.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  useSeoMeta({
    title: resolvedTitle,
    description: resolvedDesc,
    keywords: resolvedKeywords,
    robots: robotsValue,
    ogTitle: resolvedTitle,
    ogDescription: resolvedDesc,
    ogImage: resolvedImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: resolvedTitle,
    ogType: (opts.type || 'website') as any,
    ogUrl: resolvedUrl,
    ogSiteName: 'Fabneon Technologies Limited',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: resolvedTitle,
    twitterDescription: resolvedDesc,
    twitterImage: resolvedImage,
    twitterImageAlt: resolvedTitle,
  })

  useHead({
    link: [
      { rel: 'canonical', href: resolvedUrl },
      { rel: 'alternate', hreflang: 'en-BD', href: resolvedUrl },
      { rel: 'alternate', hreflang: 'en', href: resolvedUrl },
      { rel: 'alternate', hreflang: 'x-default', href: resolvedUrl },
    ],
  })
}

export function useFabneonJsonLd(schema: MaybeRefOrGetter<Record<string, any>>) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: computed(() => JSON.stringify(toValue(schema))),
      },
    ],
  })
}
