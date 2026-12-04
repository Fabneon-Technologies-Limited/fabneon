export default defineEventHandler(async (event) => {
  requirePermission(event, 'team.create')
  const b = await readBody(event)
  const res = await dbExecute(
    `INSERT INTO team_members (name, role, bio, image_path, object_position, linkedin_url, github_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [b.name, b.role, b.bio || '', b.image_path || null, b.object_position || '50% 25%', b.linkedin_url || null, b.github_url || null, Number(b.sort_order || 0), b.is_active !== false]
  )
  await logActivity(event, 'created', 'team_member', res.insertId, { name: b.name })
  return { success: true, id: res.insertId }
})
