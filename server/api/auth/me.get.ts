export default defineEventHandler(async (event) => {
  const admin = await getAuthenticatedAdmin(event)
  if (!admin) {
    throw createError({ statusCode: 401, message: 'Not authenticated' })
  }
  return { user: admin }
})
