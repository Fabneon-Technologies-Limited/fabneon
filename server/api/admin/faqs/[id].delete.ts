export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM faqs WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'faq', id)
  return { success: true }
})
