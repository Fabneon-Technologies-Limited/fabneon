export default defineEventHandler(async (event) => {
  requirePermission(event, 'careers.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE careers SET title=?, department=?, type=?, location=?, experience=?, salary_range=?, description=?, requirements=?, is_active=?, sort_order=? WHERE id=?`,
    [b.title, b.department || 'Engineering', b.type || 'Full-Time', b.location || 'Rajshahi / Remote BD', b.experience || '2+ Years', b.salary_range || '', b.description || '', JSON.stringify(b.requirements || []), b.is_active !== false, Number(b.sort_order || 0), id]
  )
  await logActivity(event, 'updated', 'career', id, { title: b.title })
  return { success: true }
})
