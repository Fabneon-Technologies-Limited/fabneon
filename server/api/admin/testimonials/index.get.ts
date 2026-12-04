export default defineEventHandler(async (event) => {
  requirePermission(event, 'testimonials.read')
  const rows = await dbQuery<any[]>(
    `SELECT t.*, p.name AS product_name, p.slug AS product_slug
     FROM testimonials t
     LEFT JOIN products p ON t.product_id = p.id
     ORDER BY t.sort_order ASC, t.created_at DESC`
  )
  return { testimonials: rows }
})
