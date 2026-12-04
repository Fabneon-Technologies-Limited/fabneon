export default defineEventHandler(async (event) => {
  requirePermission(event, 'inquiries.read')
  const q = getQuery(event)
  let sql = 'SELECT * FROM inquiries'
  const params: any[] = []
  if (q.status && q.status !== 'all') {
    sql += ' WHERE status = ?'
    params.push(q.status)
  }
  sql += ' ORDER BY created_at DESC LIMIT 200'
  const inquiries = await dbQuery<any[]>(sql, params)
  return { inquiries }
})
