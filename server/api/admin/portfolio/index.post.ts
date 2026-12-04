export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const b = await readBody(event)
  const res = await dbExecute(
    `INSERT INTO portfolio_items (title, description, image_path, link, badge, category, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [b.title, b.description || '', b.image_path || null, b.link || '#contact', b.badge || '', b.category || 'Enterprise', Number(b.sort_order || 0), b.is_active !== false]
  )
  await logActivity(event, 'created', 'portfolio', res.insertId, { title: b.title })
  return { success: true, id: res.insertId }
})
