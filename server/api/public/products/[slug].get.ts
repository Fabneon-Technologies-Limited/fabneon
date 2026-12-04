export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const rows = await dbQuery<any[]>('SELECT * FROM products WHERE slug = ? AND is_active = TRUE LIMIT 1', [slug])
  if (!rows.length) {
    throw createError({ statusCode: 404, message: 'Product not found' })
  }

  const p = rows[0]
  const reviewsRows = await dbQuery<any[]>(
    'SELECT * FROM testimonials WHERE product_id = ? ORDER BY is_featured DESC, sort_order ASC, created_at DESC',
    [p.id]
  )
  const { reviewCount, verifiedCount, avgRating } = computeReviewStats(reviewsRows)

  return {
    product: {
      ...p,
      features: safeJsonParse<string[]>(p.features, []),
      metrics: safeJsonParse<any[]>(p.metrics, []),
      tech_stack: safeJsonParse<string[]>(p.tech_stack, []),
      reviews: reviewsRows.map((r: any) => ({
        ...r,
        verified_purchase: Boolean(r.verified_purchase),
      })),
      reviewCount,
      verifiedCount,
      avgRating,
    },
  }
})
