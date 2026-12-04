export default defineEventHandler(async (event) => {
  requirePermission(event, 'blog.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM blog_posts WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'blog_post', id)
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
