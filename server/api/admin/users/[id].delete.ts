export default defineEventHandler(async (event) => {
  const current = requirePermission(event, 'users.edit')
  const id = Number(getRouterParam(event, 'id'))
  if (current.id === id) {
    throw createError({ statusCode: 400, message: 'Cannot delete your own active admin account' })
  }
  await dbExecute('DELETE FROM admins WHERE id = ?', [id])
  return { success: true }
})
