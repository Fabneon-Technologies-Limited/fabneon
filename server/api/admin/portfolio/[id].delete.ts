export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM portfolio_items WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'portfolio', id)
  return { success: true }
})
