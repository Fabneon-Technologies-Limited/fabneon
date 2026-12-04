export default defineEventHandler(async (event) => {
  requirePermission(event, 'products.delete')
  const id = Number(getRouterParam(event, 'id'))
  await dbExecute('DELETE FROM products WHERE id = ?', [id])
  await logActivity(event, 'deleted', 'product', id)
  syncStaticLlmsFiles().catch(() => {})
  return { success: true }
})
