export default defineEventHandler(async (event) => {
  requirePermission(event, 'proposals.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE proposals SET title=?, client_name=?, client_email=?, client_phone=?, company=?, summary=?, scope_items=?, total_amount=?, currency=?, status=?, valid_until=?, notes=? WHERE id=?`,
    [
      b.title, b.client_name, b.client_email, b.client_phone || null, b.company || null,
      b.summary || '', JSON.stringify(b.scope_items || []), Number(b.total_amount || 0),
      b.currency || 'BDT', b.status || 'draft', b.valid_until || null, b.notes || '', id
    ]
  )
  await logActivity(event, 'updated', 'proposal', id, { status: b.status })
  return { success: true }
})
