export default defineEventHandler(async (event) => {
  requirePermission(event, 'services.read')
  const q = getQuery(event)
  let rows: any[]
  if (q.category) {
    rows = await dbQuery<any[]>('SELECT * FROM services WHERE category = ? ORDER BY sort_order ASC, id DESC', [q.category])
  } else {
    rows = await dbQuery<any[]>('SELECT * FROM services ORDER BY category ASC, sort_order ASC, id DESC')
  }
  return {
    services: rows.map((s: any) => ({
      ...s,
      capabilities: safeJsonParse<string[]>(s.capabilities, []),
      ai_capabilities: safeJsonParse<string[]>(s.ai_capabilities, []),
      tech_stack: safeJsonParse<string[]>(s.tech_stack, []),
      simulator_demo: safeJsonParse<any>(s.simulator_demo, {}),
    })),
  }
})
