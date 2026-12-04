export default defineEventHandler(async (event) => {
  requirePermission(event, 'case_studies.create')
  const b = await readBody(event)
  const slug = (b.slug || b.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const res = await dbExecute(
    `INSERT INTO case_studies (slug, title, subtitle, client, badge, badge_color, founder_note, year_range, image_path, live_url, summary, short_desc, highlights, key_stats, gov_verification, problem, solution, architecture, testimonial, bento_image_1, bento_image_2, bento_image_3, video_url, is_featured, sort_order, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug, b.title, b.subtitle || '', b.client || '', b.badge || '', b.badge_color || 'teal',
      b.founder_note || '', b.year_range || '2025 – 2026', b.image_path || null, b.live_url || null,
      b.summary || '', b.short_desc || '',
      JSON.stringify(b.highlights || []), JSON.stringify(b.key_stats || []),
      b.gov_verification ? JSON.stringify(b.gov_verification) : null,
      JSON.stringify(b.problem || {}), JSON.stringify(b.solution || {}),
      JSON.stringify(b.architecture || {}), b.testimonial ? JSON.stringify(b.testimonial) : null,
      b.bento_image_1 || null, b.bento_image_2 || null, b.bento_image_3 || null, b.video_url || null,
      b.is_featured !== false, Number(b.sort_order || 0), b.is_active !== false
    ]
  )

  await logActivity(event, 'created', 'case_study', res.insertId, { title: b.title })
  syncStaticLlmsFiles().catch(() => {})
  pingIndexNow([`https://fabneon.com/case-studies/${slug}`]).catch(() => {})
  return { success: true, id: res.insertId, slug }
})
