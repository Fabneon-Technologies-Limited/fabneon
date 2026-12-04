export default defineEventHandler(async (event) => {
  requirePermission(event, 'products.read')
  const products = await dbQuery<any[]>('SELECT * FROM products ORDER BY sort_order ASC, id DESC')
  const reviews = await dbQuery<any[]>('SELECT product_id, COUNT(*) AS cnt, AVG(rating) AS avg_rating FROM testimonials GROUP BY product_id')
  const revMap = new Map<number, any>()
  reviews.forEach((r: any) => { if (r.product_id) revMap.set(r.product_id, r) })

  return {
    products: products.map((p: any) => ({
      ...p,
      features: safeJsonParse<string[]>(p.features, []),
      metrics: safeJsonParse<any[]>(p.metrics, []),
      tech_stack: safeJsonParse<string[]>(p.tech_stack, []),
      reviewCount: revMap.get(p.id)?.cnt || 0,
      avgRating: Number(Number(revMap.get(p.id)?.avg_rating || 5).toFixed(1)),
    })),
  }
})
