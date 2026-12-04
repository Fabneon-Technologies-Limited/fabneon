export default defineEventHandler(async (event) => {
  requirePermission(event, 'team.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM team_members WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'team_member', id)
  return { success: true }
})
