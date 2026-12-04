export default defineEventHandler(async (event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/admin')) return

  const admin = await getAuthenticatedAdmin(event)
  if (!admin) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'Authentication required. Please log in.',
    })
  }
  event.context.admin = admin
})
