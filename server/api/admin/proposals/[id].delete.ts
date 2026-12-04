export default defineEventHandler(async (event) => {
  requirePermission(event, 'proposals.edit')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM proposals WHERE id = ?', [id])
  return { success: true }
})
