export default defineEventHandler(async (event) => {
  requirePermission(event, 'case_studies.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)

  await dbExecute(
    `UPDATE case_studies SET slug=?, title=?, subtitle=?, client=?, badge=?, badge_color=?, founder_note=?, year_range=?, image_path=?, live_url=?, summary=?, short_desc=?, highlights=?, key_stats=?, gov_verification=?, problem=?, solution=?, architecture=?, testimonial=?, bento_image_1=?, bento_image_2=?, bento_image_3=?, video_url=?, is_featured=?, sort_order=?, is_active=? WHERE id=?`,
    [
      b.slug, b.title, b.subtitle || '', b.client || '', b.badge || '', b.badge_color || 'teal',
      b.founder_note || '', b.year_range || '2025 – 2026', b.image_path || null, b.live_url || null,
      b.summary || '', b.short_desc || '',
      JSON.stringify(b.highlights || []), JSON.stringify(b.key_stats || []),
      b.gov_verification ? JSON.stringify(b.gov_verification) : null,
      JSON.stringify(b.problem || {}), JSON.stringify(b.solution || {}),
      JSON.stringify(b.architecture || {}), b.testimonial ? JSON.stringify(b.testimonial) : null,
      b.bento_image_1 || null, b.bento_image_2 || null, b.bento_image_3 || null, b.video_url || null,
      Boolean(b.is_featured), Number(b.sort_order || 0), b.is_active !== false, id
    ]
  )

  await logActivity(event, 'updated', 'case_study', id, { title: b.title })
  syncStaticLlmsFiles().catch(() => {})
  pingIndexNow([`https://fabneon.com/case-studies/${b.slug}`, 'https://fabneon.com/case-studies']).catch(() => {})
  return { success: true }
})
