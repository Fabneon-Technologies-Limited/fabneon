export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const rows = await dbQuery<any[]>(
    'SELECT * FROM case_studies WHERE slug = ? AND is_active = TRUE LIMIT 1',
    [slug]
  )
  if (!rows.length) {
    throw createError({ statusCode: 404, message: 'Case study not found' })
  }
  const c = rows[0]
  const all = await dbQuery<any[]>(
    'SELECT id, slug, title, subtitle, badge, image_path, short_desc FROM case_studies WHERE is_active = TRUE ORDER BY sort_order ASC'
  )
  return {
    caseStudy: {
      ...c,
      highlights: safeJsonParse<string[]>(c.highlights, []),
      key_stats: safeJsonParse<any[]>(c.key_stats, []),
      gov_verification: safeJsonParse<any>(c.gov_verification, null),
      problem: safeJsonParse<any>(c.problem, {}),
      solution: safeJsonParse<any>(c.solution, {}),
      architecture: safeJsonParse<any>(c.architecture, {}),
      testimonial: safeJsonParse<any>(c.testimonial, null),
    },
    others: all.filter((x: any) => x.slug !== slug),
  }
})
