export default defineEventHandler(async (event) => {
  requirePermission(event, 'team.read')
  const team = await dbQuery<any[]>('SELECT * FROM team_members ORDER BY sort_order ASC, id DESC')
  return { team }
})
