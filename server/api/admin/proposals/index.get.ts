export default defineEventHandler(async (event) => {
  requirePermission(event, 'proposals.read')
  const proposals = await dbQuery<any[]>('SELECT * FROM proposals ORDER BY created_at DESC')
  return {
    proposals: proposals.map((p: any) => ({
      ...p,
      scope_items: safeJsonParse<any[]>(p.scope_items, []),
    })),
  }
})
