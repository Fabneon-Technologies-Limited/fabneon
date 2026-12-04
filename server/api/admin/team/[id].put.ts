export default defineEventHandler(async (event) => {
  requirePermission(event, 'team.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE team_members SET name=?, role=?, bio=?, image_path=?, object_position=?, linkedin_url=?, github_url=?, sort_order=?, is_active=? WHERE id=?`,
    [b.name, b.role, b.bio || '', b.image_path || null, b.object_position || '50% 25%', b.linkedin_url || null, b.github_url || null, Number(b.sort_order || 0), b.is_active !== false, id]
  )
  await logActivity(event, 'updated', 'team_member', id, { name: b.name })
  return { success: true }
})
