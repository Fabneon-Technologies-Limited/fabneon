import { z } from 'zod'

const loginSchema = z.object({
  identifier: z.string().min(1, 'Email or username is required'),
  password: z.string().min(1, 'Password is required'),
})

export default defineEventHandler(async (event) => {
  const ip = getClientIp(event)
  if (!checkRateLimit(`login:${ip}`, 10, 60000)) {
    throw createError({ statusCode: 429, message: 'Too many login attempts. Please wait a minute.' })
  }

  const body = await readBody(event)
  const parsed = loginSchema.safeParse(body)
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message || 'Invalid credentials' })
  }

  const { identifier, password } = parsed.data
  if (!checkRateLimit(`login_id:${identifier.toLowerCase()}`, 5, 300000)) {
    throw createError({ statusCode: 429, message: 'Too many failed attempts for this account. Please wait 5 minutes.' })
  }
  const rows = await dbQuery<any[]>(
    `SELECT a.*, r.name AS role_name, r.is_system
     FROM admins a
     LEFT JOIN roles r ON a.role_id = r.id
     WHERE a.email = ? OR a.username = ?
     LIMIT 1`,
    [identifier, identifier]
  )

  if (!rows.length) {
    throw createError({ statusCode: 401, message: 'Invalid email or password' })
  }

  const admin = rows[0]
  const valid = await verifyPassword(password, admin.password_hash)
  if (!valid) {
    throw createError({ statusCode: 401, message: 'Invalid email or password' })
  }

  const token = generateSessionToken()
  const config = useRuntimeConfig()
  const expiryHours = config.sessionExpiryHours || 24

  await dbExecute(
    `UPDATE admins SET session_token = ?, session_expires = DATE_ADD(NOW(), INTERVAL ? HOUR) WHERE id = ?`,
    [token, expiryHours, admin.id]
  )

  setSessionCookie(event, token)

  let permissions: string[] = []
  if (admin.role_id) {
    const permRows = await dbQuery<any[]>('SELECT permission_key FROM role_permissions WHERE role_id = ?', [admin.role_id])
    permissions = permRows.map(p => p.permission_key)
  }

  await dbExecute(
    `INSERT INTO activity_log (admin_id, action, entity_type, entity_id) VALUES (?, 'logged_in', 'admin', ?)`,
    [admin.id, admin.id]
  ).catch(() => {})

  return {
    success: true,
    user: {
      id: admin.id,
      email: admin.email,
      username: admin.username,
      name: admin.name,
      profile_photo: admin.profile_photo,
      role_id: admin.role_id,
      role_name: admin.role_name || 'Super Admin',
      is_super_admin: Boolean(admin.is_system) || admin.role_name === 'Super Admin',
      permissions,
    },
  }
})
