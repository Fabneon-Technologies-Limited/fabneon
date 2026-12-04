export default defineEventHandler(async (event) => {
  requirePermission(event, 'users.read')
  const users = await dbQuery<any[]>(
    `SELECT a.id, a.email, a.username, a.name, a.role_id, a.created_at, r.name AS role_name
     FROM admins a
     LEFT JOIN roles r ON a.role_id = r.id
     ORDER BY a.id ASC`
  )
  const roles = await dbQuery<any[]>('SELECT * FROM roles ORDER BY id ASC')
  return { users, roles }
})
