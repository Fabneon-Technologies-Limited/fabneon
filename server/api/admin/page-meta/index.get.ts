export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.read')
  const pages = await dbQuery<any[]>('SELECT * FROM page_meta ORDER BY id ASC')
  return { pages }
})
