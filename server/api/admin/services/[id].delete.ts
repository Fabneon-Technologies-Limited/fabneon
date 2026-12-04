export default defineEventHandler(async (event) => {
  requirePermission(event, 'services.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM services WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'service', id)
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
