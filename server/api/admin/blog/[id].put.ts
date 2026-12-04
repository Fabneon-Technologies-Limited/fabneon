export default defineEventHandler(async (event) => {
  requirePermission(event, 'blog.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  const pubDate = b.published_at ? new Date(b.published_at) : new Date()

  await dbExecute(
    `UPDATE blog_posts SET slug=?, title=?, subtitle=?, excerpt=?, body=?, category=?, tags=?, read_time=?, cover_image=?, author_name=?, author_role=?, seo_title=?, seo_description=?, status=?, is_featured=?, published_at=? WHERE id=?`,
    [
      b.slug, b.title, b.subtitle || '', b.excerpt || '', b.body || '', b.category || 'Engineering',
      b.tags || '', b.read_time || '5 min read', b.cover_image || null,
      b.author_name || 'Fabneon Engineering Team', b.author_role || 'Enterprise Architecture Office',
      b.seo_title || `${b.title} | Fabneon Insights`, b.seo_description || b.excerpt || '',
      b.status || 'published', Boolean(b.is_featured), pubDate, id
    ]
  )

  await logActivity(event, 'updated', 'blog_post', id, { title: b.title })
  syncStaticLlmsFiles().catch(() => {})
  if (b.status === 'published') {
    pingIndexNow([`https://fabneon.com/blog/${b.slug}`]).catch(() => {})
  }
  return { success: true }
})
