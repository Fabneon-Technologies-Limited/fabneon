export default defineEventHandler(async (event) => {
  const admin = requirePermission(event, 'blog.create')
  const b = await readBody(event)
  const slug = (b.slug || b.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const pubDate = b.published_at ? new Date(b.published_at) : new Date()

  const res = await dbExecute(
    `INSERT INTO blog_posts (slug, title, subtitle, excerpt, body, category, tags, read_time, cover_image, author_name, author_role, seo_title, seo_description, status, is_featured, author_id, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug, b.title, b.subtitle || '', b.excerpt || '', b.body || '', b.category || 'Engineering',
      b.tags || '', b.read_time || '5 min read', b.cover_image || null,
      b.author_name || admin.name, b.author_role || 'Enterprise Architecture Office',
      b.seo_title || `${b.title} | Fabneon Insights`, b.seo_description || b.excerpt || '',
      b.status || 'published', Boolean(b.is_featured), admin.id, pubDate
    ]
  )

  await logActivity(event, 'created', 'blog_post', res.insertId, { title: b.title, slug })
  syncStaticLlmsFiles().catch(() => {})
  if (b.status === 'published') {
    pingIndexNow([`https://fabneon.com/blog/${slug}`, 'https://fabneon.com/blog']).catch(() => {})
  }
  return { success: true, id: res.insertId, slug }
})
