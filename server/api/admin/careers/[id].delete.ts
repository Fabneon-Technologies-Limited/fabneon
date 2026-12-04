export default defineEventHandler(async (event) => {
  requirePermission(event, 'careers.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM careers WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'career', id)
  return { success: true }
})
