export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const rows = await dbQuery<any[]>(
    "SELECT * FROM blog_posts WHERE slug = ? AND status = 'published' LIMIT 1",
    [slug]
  )
  if (!rows.length) {
    throw createError({ statusCode: 404, message: 'Blog post not found' })
  }
  const post = rows[0]
  const related = await dbQuery<any[]>(
    "SELECT id, slug, title, subtitle, excerpt, category, read_time, cover_image, published_at FROM blog_posts WHERE status = 'published' AND slug != ? ORDER BY published_at DESC LIMIT 3",
    [slug]
  )
  return {
    post: {
      ...post,
      tagsList: (post.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean),
    },
    related,
  }
})
