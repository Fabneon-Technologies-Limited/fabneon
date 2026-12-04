export default defineEventHandler(async (event) => {
  requirePermission(event, 'case_studies.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM case_studies WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'case_study', id)
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
