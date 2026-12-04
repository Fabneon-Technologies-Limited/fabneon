export interface SitemapDynamicRow {
  loc: string
  lastmod?: string
  changefreq: string
  priority: number
}

export const STATIC_SITEMAP_URLS: SitemapDynamicRow[] = [
  { loc: '/', changefreq: 'daily', priority: 1.0 },
  { loc: '/about', changefreq: 'monthly', priority: 0.8 },
  { loc: '/software-development', changefreq: 'weekly', priority: 0.9 },
  { loc: '/ai-solutions', changefreq: 'weekly', priority: 0.95 },
  { loc: '/products', changefreq: 'weekly', priority: 0.95 },
  { loc: '/portfolio', changefreq: 'weekly', priority: 0.85 },
  { loc: '/case-studies', changefreq: 'weekly', priority: 0.9 },
  { loc: '/industries', changefreq: 'weekly', priority: 0.9 },
  { loc: '/blog', changefreq: 'daily', priority: 0.9 },
  { loc: '/careers', changefreq: 'weekly', priority: 0.75 },
  { loc: '/contact', changefreq: 'monthly', priority: 0.85 },
  { loc: '/privacy', changefreq: 'yearly', priority: 0.3 },
  { loc: '/terms', changefreq: 'yearly', priority: 0.3 },
]

/**
 * Queries all dynamic sitemap content tables (products, case studies, published blog posts).
 * Throws if any required table or connection is unavailable.
 */
export async function fetchDynamicSitemapUrls(): Promise<SitemapDynamicRow[]> {
  const [products, studies, posts] = await Promise.all([
    dbQuery<any[]>('SELECT slug, updated_at FROM products WHERE is_active = TRUE'),
    dbQuery<any[]>('SELECT slug, updated_at FROM case_studies WHERE is_active = TRUE'),
    dbQuery<any[]>("SELECT slug, updated_at FROM blog_posts WHERE status = 'published'"),
  ])

  const dynamicUrls: SitemapDynamicRow[] = []

  for (const p of products) {
    dynamicUrls.push({
      loc: `/products/${p.slug}`,
      lastmod: p.updated_at ? new Date(p.updated_at).toISOString() : undefined,
      changefreq: 'weekly',
      priority: 0.95,
    })
  }

  for (const cs of studies) {
    dynamicUrls.push({
      loc: `/case-studies/${cs.slug}`,
      lastmod: cs.updated_at ? new Date(cs.updated_at).toISOString() : undefined,
      changefreq: 'weekly',
      priority: 0.9,
    })
  }

  for (const b of posts) {
    dynamicUrls.push({
      loc: `/blog/${b.slug}`,
      lastmod: b.updated_at ? new Date(b.updated_at).toISOString() : undefined,
      changefreq: 'weekly',
      priority: 0.85,
    })
  }

  return dynamicUrls
}
