export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.read')
  const items = await dbQuery<any[]>('SELECT * FROM portfolio_items ORDER BY sort_order ASC, id DESC')
  return { items }
})
