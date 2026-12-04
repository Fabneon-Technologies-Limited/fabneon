export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.read')
  const faqs = await dbQuery<any[]>('SELECT * FROM faqs ORDER BY sort_order ASC, id DESC')
  return { faqs }
})
