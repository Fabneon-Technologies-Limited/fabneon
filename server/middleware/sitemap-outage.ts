export default defineEventHandler(async (event) => {
  const path = event.path.split('?')[0]
  if (path !== '/sitemap.xml') return

  const cache = useStorage('cache')
  try {
    // Verify the actual product, case-study, and article tables are queryable,
    // not just DB connectivity (SELECT 1), so missing/unavailable tables cannot
    // cause @nuxtjs/sitemap to emit a partial static-only 200 response.
    await fetchDynamicSitemapUrls()
  } catch {
    const cachedXml = await cache.getItem<string>('sitemap_xml_last_good').catch(() => null)
    if (cachedXml && cachedXml.includes('<urlset') && cachedXml.includes('/products/')) {
      setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
      setHeader(event, 'X-Sitemap-Cache', 'fallback-outage')
      return cachedXml
    }
    throw createError({
      statusCode: 503,
      statusMessage: 'Service Unavailable',
      message: 'Sitemap temporarily unavailable during database outage',
    })
  }
})
