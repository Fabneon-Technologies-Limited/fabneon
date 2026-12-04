export default defineEventHandler(async () => {
  const [
    settingsRows,
    contentRows,
    metaRows,
    productsRows,
    reviewsRows,
    servicesRows,
    caseStudiesRows,
    portfolioRows,
    blogRows,
    teamRows,
    partnersRows,
    faqsRows,
    careersRows,
  ] = await Promise.all([
    dbQuery<any[]>('SELECT setting_key, setting_value FROM settings'),
    dbQuery<any[]>('SELECT page_key, content FROM site_content'),
    dbQuery<any[]>('SELECT page_slug, meta_title, meta_description, meta_keywords, og_image FROM page_meta'),
    dbQuery<any[]>('SELECT * FROM products WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>(
      `SELECT t.*, p.name AS product_name, p.slug AS product_slug
       FROM testimonials t
       LEFT JOIN products p ON t.product_id = p.id
       ORDER BY t.is_featured DESC, t.sort_order ASC, t.created_at DESC`
    ),
    dbQuery<any[]>('SELECT * FROM services WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>('SELECT * FROM case_studies WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>('SELECT * FROM portfolio_items WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>("SELECT id, slug, title, subtitle, excerpt, category, tags, read_time, cover_image, author_name, author_role, author_avatar, is_featured, published_at FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC"),
    dbQuery<any[]>('SELECT * FROM team_members WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>('SELECT * FROM partners WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>('SELECT * FROM faqs WHERE is_active = TRUE ORDER BY sort_order ASC'),
    dbQuery<any[]>('SELECT * FROM careers WHERE is_active = TRUE ORDER BY sort_order ASC'),
  ])

  const settings: Record<string, string> = {}
  settingsRows.forEach((r: any) => { settings[r.setting_key] = r.setting_value })

  const content: Record<string, any> = {}
  contentRows.forEach((r: any) => { content[r.page_key] = safeJsonParse(r.content, {}) })

  const pageMeta: Record<string, any> = {}
  metaRows.forEach((r: any) => { pageMeta[r.page_slug] = r })

  const reviews = reviewsRows.map((r: any) => ({
    ...r,
    verified_purchase: Boolean(r.verified_purchase),
    is_featured: Boolean(r.is_featured),
  }))

  const products = productsRows.map((p: any) => {
    const prodReviews = reviews.filter((r: any) => r.product_id === p.id)
    const { reviewCount, verifiedCount, avgRating } = computeReviewStats(prodReviews)
    return {
      ...p,
      features: safeJsonParse<string[]>(p.features, []),
      metrics: safeJsonParse<any[]>(p.metrics, []),
      tech_stack: safeJsonParse<string[]>(p.tech_stack, []),
      reviews: prodReviews,
      reviewCount,
      verifiedCount,
      avgRating,
    }
  })

  const servicesAll = servicesRows.map((s: any) => ({
    ...s,
    capabilities: safeJsonParse<string[]>(s.capabilities, []),
    ai_capabilities: safeJsonParse<string[]>(s.ai_capabilities, []),
    tech_stack: safeJsonParse<string[]>(s.tech_stack, []),
    simulator_demo: safeJsonParse<any>(s.simulator_demo, {}),
  }))

  const caseStudies = caseStudiesRows.map((c: any) => ({
    ...c,
    highlights: safeJsonParse<string[]>(c.highlights, []),
    key_stats: safeJsonParse<any[]>(c.key_stats, []),
    gov_verification: safeJsonParse<any>(c.gov_verification, null),
    problem: safeJsonParse<any>(c.problem, {}),
    solution: safeJsonParse<any>(c.solution, {}),
    architecture: safeJsonParse<any>(c.architecture, {}),
    testimonial: safeJsonParse<any>(c.testimonial, null),
  }))

  const blogs = blogRows.map((b: any) => ({
    ...b,
    tagsList: (b.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean),
  }))

  const careers = careersRows.map((c: any) => ({
    ...c,
    requirements: safeJsonParse<string[]>(c.requirements, []),
  }))

  return {
    settings,
    content,
    pageMeta,
    products,
    reviews,
    softwareServices: servicesAll.filter((s: any) => s.category === 'software'),
    aiSolutions: servicesAll.filter((s: any) => s.category === 'ai-solution'),
    industries: servicesAll.filter((s: any) => s.category === 'industry'),
    caseStudies,
    portfolio: portfolioRows,
    blogs,
    team: teamRows,
    partners: partnersRows,
    faqs: faqsRows,
    careers,
  }
})
