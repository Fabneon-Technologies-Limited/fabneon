export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE portfolio_items SET title=?, description=?, image_path=?, link=?, badge=?, category=?, sort_order=?, is_active=? WHERE id=?`,
    [b.title, b.description || '', b.image_path || null, b.link || '#contact', b.badge || '', b.category || 'Enterprise', Number(b.sort_order || 0), b.is_active !== false, id]
  )
  await logActivity(event, 'updated', 'portfolio', id, { title: b.title })
  return { success: true }
})
