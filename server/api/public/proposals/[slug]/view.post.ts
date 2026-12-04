export default defineEventHandler(async (event) => {
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  const slug = getRouterParam(event, 'slug')
  const rows = await dbQuery<any[]>('SELECT id, status FROM proposals WHERE slug = ? LIMIT 1', [slug])
  if (!rows.length) {
    throw createError({ statusCode: 404, message: 'Proposal not found' })
  }
  if (rows[0].status === 'sent') {
    await dbExecute("UPDATE proposals SET status = 'viewed' WHERE id = ?", [rows[0].id]).catch(() => {})
    return { success: true, status: 'viewed' }
  }
  return { success: true, status: rows[0].status }
})
