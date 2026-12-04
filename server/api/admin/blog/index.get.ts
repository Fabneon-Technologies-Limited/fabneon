export default defineEventHandler(async (event) => {
  requirePermission(event, 'blog.read')
  const posts = await dbQuery<any[]>('SELECT * FROM blog_posts ORDER BY published_at DESC, id DESC')
  return { posts }
})
