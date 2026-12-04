export default defineEventHandler(async (event) => {
  requirePermission(event, 'careers.create')
  const b = await readBody(event)
  const res = await dbExecute(
    `INSERT INTO careers (title, department, type, location, experience, salary_range, description, requirements, is_active, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [b.title, b.department || 'Engineering', b.type || 'Full-Time', b.location || 'Rajshahi / Remote BD', b.experience || '2+ Years', b.salary_range || '', b.description || '', JSON.stringify(b.requirements || []), b.is_active !== false, Number(b.sort_order || 0)]
  )
  await logActivity(event, 'created', 'career', res.insertId, { title: b.title })
  return { success: true, id: res.insertId }
})
