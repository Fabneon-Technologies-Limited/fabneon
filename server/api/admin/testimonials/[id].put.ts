export default defineEventHandler(async (event) => {
  requirePermission(event, 'testimonials.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  const rating = normalizeTestimonialRating(b.rating)
  await dbExecute(
    `UPDATE testimonials SET product_id=?, client_name=?, client_designation=?, company_name=?, location=?, client_photo=?, title=?, content=?, rating=?, verified_purchase=?, is_featured=?, sort_order=? WHERE id=?`,
    [
      b.product_id ? Number(b.product_id) : null,
      b.client_name, b.client_designation || '', b.company_name || '', b.location || 'Bangladesh',
      b.client_photo || null, b.title || '', b.content, rating,
      Boolean(b.verified_purchase), Boolean(b.is_featured), Number(b.sort_order || 0), id
    ]
  )
  await logActivity(event, 'updated', 'testimonial', id, { client: b.client_name })
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
