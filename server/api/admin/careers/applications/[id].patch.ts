export default defineEventHandler(async (event) => {
  requirePermission(event, 'careers.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute('UPDATE job_applications SET status = ?, admin_notes = ? WHERE id = ?', [b.status || 'new', b.admin_notes || '', id])
  return { success: true }
})
