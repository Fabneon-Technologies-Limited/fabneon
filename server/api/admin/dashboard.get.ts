export default defineEventHandler(async (event) => {
  requirePermission(event, 'dashboard.read')

  const [
    inquiriesRes,
    quotesRes,
    blogsRes,
    studiesRes,
    productsRes,
    reviewsRes,
    appsRes,
    subsRes,
    recentInquiries,
    recentActivity,
    unreadNotifs,
    funnelRows,
  ] = await Promise.all([
    dbQuery<any[]>("SELECT COUNT(*) AS cnt FROM inquiries WHERE status = 'new'"),
    dbQuery<any[]>("SELECT COUNT(*) AS cnt FROM inquiries WHERE type = 'quotation'"),
    dbQuery<any[]>("SELECT COUNT(*) AS cnt FROM blog_posts WHERE status = 'published'"),
    dbQuery<any[]>('SELECT COUNT(*) AS cnt FROM case_studies WHERE is_active = TRUE'),
    dbQuery<any[]>('SELECT COUNT(*) AS cnt FROM products WHERE is_active = TRUE'),
    dbQuery<any[]>('SELECT COUNT(*) AS cnt, COALESCE(AVG(rating), 5.0) AS avg_rating FROM testimonials'),
    dbQuery<any[]>("SELECT COUNT(*) AS cnt FROM job_applications WHERE status = 'new'"),
    dbQuery<any[]>("SELECT COUNT(*) AS cnt FROM subscribers WHERE status = 'active'"),
    dbQuery<any[]>('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 6'),
    dbQuery<any[]>(
      `SELECT al.*, a.name AS admin_name
       FROM activity_log al
       LEFT JOIN admins a ON al.admin_id = a.id
       ORDER BY al.created_at DESC LIMIT 10`
    ),
    dbQuery<any[]>('SELECT COUNT(*) AS cnt FROM notifications WHERE is_read = FALSE'),
    dbQuery<any[]>('SELECT status, COUNT(*) AS count FROM inquiries GROUP BY status'),
  ])

  return {
    stats: {
      newInquiries: inquiriesRes[0]?.cnt || 0,
      totalQuotations: quotesRes[0]?.cnt || 0,
      publishedBlogs: blogsRes[0]?.cnt || 0,
      activeCaseStudies: studiesRes[0]?.cnt || 0,
      activeProducts: productsRes[0]?.cnt || 0,
      totalReviews: reviewsRes[0]?.cnt || 0,
      avgRating: Number(Number(reviewsRes[0]?.avg_rating || 5).toFixed(1)),
      newApplications: appsRes[0]?.cnt || 0,
      subscribers: subsRes[0]?.cnt || 0,
      unreadNotifications: unreadNotifs[0]?.cnt || 0,
    },
    recentInquiries,
    recentActivity,
    inquiryFunnel: funnelRows,
  }
})
