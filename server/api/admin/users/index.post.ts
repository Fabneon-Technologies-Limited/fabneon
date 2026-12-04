export default defineEventHandler(async (event) => {
  requirePermission(event, 'users.edit')
  const b = await readBody(event)
  if (!b.email || !b.password || !b.name) {
    throw createError({ statusCode: 400, message: 'Name, email, and password are required' })
  }
  const hash = await hashPassword(b.password)
  const res = await dbExecute(
    `INSERT INTO admins (email, username, password_hash, name, role_id) VALUES (?, ?, ?, ?, ?)`,
    [b.email, b.username || null, hash, b.name, Number(b.role_id || 2)]
  )
  await logActivity(event, 'created', 'admin_user', res.insertId, { email: b.email })
  return { success: true, id: res.insertId }
})
