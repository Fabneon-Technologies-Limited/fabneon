export default defineEventHandler(async (event) => {
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  const slug = getRouterParam(event, 'slug')
  const rows = await dbQuery<any[]>('SELECT * FROM proposals WHERE slug = ? LIMIT 1', [slug])
  if (!rows.length) {
    throw createError({ statusCode: 404, message: 'Proposal not found' })
  }
  const prop = rows[0]
  return {
    proposal: {
      ...prop,
      scope_items: safeJsonParse<any[]>(prop.scope_items, []),
    },
  }
})
