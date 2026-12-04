export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE faqs SET question=?, answer=?, category=?, sort_order=?, is_active=? WHERE id=?`,
    [b.question, b.answer, b.category || 'General', Number(b.sort_order || 0), b.is_active !== false, id]
  )
  await logActivity(event, 'updated', 'faq', id)
  return { success: true }
})
