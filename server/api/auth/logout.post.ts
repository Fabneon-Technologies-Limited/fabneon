export default defineEventHandler(async (event) => {
  const token = getSessionCookie(event)
  if (token) {
    await invalidateSessionCache(token)
    await dbExecute(`UPDATE admins SET session_token = NULL, session_expires = NULL WHERE session_token = ?`, [token]).catch(() => {})
  }
  clearSessionCookie(event)
  return { success: true }
})
