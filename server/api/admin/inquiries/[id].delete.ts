export default defineEventHandler(async (event) => {
  requirePermission(event, 'inquiries.edit')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM inquiries WHERE id = ?', [id])
  return { success: true }
})
