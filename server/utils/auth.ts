import bcrypt from 'bcryptjs'
import { nanoid } from 'nanoid'
import type { H3Event } from 'h3'

const SALT_ROUNDS = 12
const TOKEN_LENGTH = 64
const COOKIE_NAME = 'fabneon-session'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateSessionToken(): string {
  return nanoid(TOKEN_LENGTH)
}

export function setSessionCookie(event: H3Event, token: string): void {
  const config = useRuntimeConfig()
  const maxAge = config.sessionExpiryHours * 60 * 60
  const isHttps = getRequestProtocol(event, { xForwardedProto: true }) === 'https'

  setCookie(event, COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    maxAge,
    path: '/',
  })
}

export function getSessionCookie(event: H3Event): string | undefined {
  return getCookie(event, COOKIE_NAME)
}

export function clearSessionCookie(event: H3Event): void {
  const isHttps = getRequestProtocol(event, { xForwardedProto: true }) === 'https'
  deleteCookie(event, COOKIE_NAME, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    path: '/',
  })
}

export interface AdminUser {
  id: number
  email: string
  username: string | null
  name: string
  profile_photo: string | null
  role_id: number | null
  role_name: string
  is_super_admin: boolean
  permissions: string[]
}

export async function validateSession(token: string): Promise<AdminUser | null> {
  if (!token) return null

  const cache = useStorage('cache')
  const cacheKey = `fabneon_session:${token}`
  const cached = await cache.getItem<{ user: AdminUser; expiresAt: number }>(cacheKey)
  if (cached && Date.now() < cached.expiresAt) {
    return cached.user
  }

  try {
    const rows = await dbQuery<any[]>(
      `SELECT a.id, a.email, a.username, a.name, a.profile_photo, a.role_id,
              r.name AS role_name, r.is_system
       FROM admins a
       LEFT JOIN roles r ON a.role_id = r.id
       WHERE a.session_token = ? AND a.session_expires > NOW()
       LIMIT 1`,
      [token]
    )

    if (!rows.length) return null
    const admin = rows[0]

    let permissions: string[] = []
    if (admin.role_id) {
      const permRows = await dbQuery<any[]>(
        'SELECT permission_key FROM role_permissions WHERE role_id = ?',
        [admin.role_id]
      )
      permissions = permRows.map(p => p.permission_key)
    }

    const user: AdminUser = {
      id: admin.id,
      email: admin.email,
      username: admin.username,
      name: admin.name,
      profile_photo: admin.profile_photo,
      role_id: admin.role_id,
      role_name: admin.role_name || 'Super Admin',
      is_super_admin: Boolean(admin.is_system) || admin.role_name === 'Super Admin',
      permissions,
    }

    await cache.setItem(cacheKey, { user, expiresAt: Date.now() + 60 * 1000 })
    return user
  } catch (err) {
    console.error('[Auth] Session validation error:', err)
    return null
  }
}

export async function invalidateSessionCache(token?: string | null): Promise<void> {
  if (!token) return
  const cache = useStorage('cache')
  await cache.removeItem(`fabneon_session:${token}`)
}

export async function getAuthenticatedAdmin(event: H3Event): Promise<AdminUser | null> {
  if (event.context.admin) return event.context.admin as AdminUser
  const token = getSessionCookie(event)
  if (!token) return null
  const admin = await validateSession(token)
  if (admin) event.context.admin = admin
  return admin
}

export function requirePermission(event: H3Event, permission: string): AdminUser {
  const admin = event.context.admin as AdminUser | undefined
  if (!admin) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
  if (admin.is_super_admin || admin.permissions.includes(permission) || admin.permissions.includes('*')) {
    return admin
  }
  throw createError({ statusCode: 403, message: `Forbidden: Missing permission ${permission}` })
}
