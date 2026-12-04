export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.read')
  const key = getRouterParam(event, 'key')
  const rows = await dbQuery<any[]>('SELECT page_key, content, updated_at FROM site_content WHERE page_key = ? LIMIT 1', [key])
  if (!rows.length) {
    return { page_key: key, content: {} }
  }
  return {
    page_key: rows[0].page_key,
    content: safeJsonParse(rows[0].content, {}),
    updated_at: rows[0].updated_at,
  }
})
