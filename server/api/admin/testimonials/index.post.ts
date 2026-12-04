export default defineEventHandler(async (event) => {
  requirePermission(event, 'testimonials.create')
  const b = await readBody(event)
  const rating = normalizeTestimonialRating(b.rating)
  const res = await dbExecute(
    `INSERT INTO testimonials (product_id, client_name, client_designation, company_name, location, client_photo, title, content, rating, verified_purchase, is_featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      b.product_id ? Number(b.product_id) : null,
      b.client_name, b.client_designation || '', b.company_name || '', b.location || 'Bangladesh',
      b.client_photo || null, b.title || '', b.content, rating,
      b.verified_purchase !== false, b.is_featured !== false, Number(b.sort_order || 0)
    ]
  )
  await logActivity(event, 'created', 'testimonial', res.insertId, { client: b.client_name, product_id: b.product_id })
  syncStaticLlmsFiles().catch(() => {})
  pingIndexNow(['https://fabneon.com/products', 'https://fabneon.com/']).catch(() => {})
  return { success: true, id: res.insertId }
})
