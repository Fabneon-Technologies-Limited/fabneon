export default defineSitemapEventHandler(async () => {
  const cache = useStorage('cache')

  try {
    const dynamicUrls = await fetchDynamicSitemapUrls()
    const fullSitemap = [...STATIC_SITEMAP_URLS, ...dynamicUrls]
    await cache.setItem('sitemap_urls_last_good', fullSitemap).catch(() => {})
    return fullSitemap
  } catch {
    // Serve last complete sitemap during temporary DB outages instead of silently shrinking
    const cached = await cache.getItem<any[]>('sitemap_urls_last_good').catch(() => null)
    if (cached && cached.length > STATIC_SITEMAP_URLS.length) {
      return cached
    }
    throw createError({ statusCode: 503, message: 'Sitemap temporarily unavailable during database outage' })
  }
})
