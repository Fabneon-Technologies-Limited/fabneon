export default defineEventHandler(async (event) => {
  requirePermission(event, 'dashboard.read')
  await dbExecute('UPDATE notifications SET is_read = TRUE WHERE is_read = FALSE')
  return { success: true }
})
