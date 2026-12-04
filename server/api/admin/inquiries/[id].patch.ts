export default defineEventHandler(async (event) => {
  requirePermission(event, 'inquiries.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute('UPDATE inquiries SET status = ?, admin_notes = ? WHERE id = ?', [b.status || 'read', b.admin_notes || '', id])
  await logActivity(event, 'updated_inquiry', 'inquiry', id, { status: b.status })
  return { success: true }
})
