export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const b = await readBody(event)
  const res = await dbExecute(
    `INSERT INTO faqs (question, answer, category, sort_order, is_active) VALUES (?, ?, ?, ?, ?)`,
    [b.question, b.answer, b.category || 'General', Number(b.sort_order || 0), b.is_active !== false]
  )
  await logActivity(event, 'created', 'faq', res.insertId)
  return { success: true, id: res.insertId }
})
