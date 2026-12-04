export default defineEventHandler(async (event) => {
  requirePermission(event, 'testimonials.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM testimonials WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'testimonial', id)
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
