export default defineEventHandler(async (event) => {
  const admin = requirePermission(event, 'content.edit')
  const key = getRouterParam(event, 'key')
  const body = await readBody(event)

  await dbExecute(
    `INSERT INTO site_content (page_key, content, updated_by)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE content = VALUES(content), updated_by = VALUES(updated_by)`,
    [key, JSON.stringify(body.content || {}), admin.id]
  )

  await logActivity(event, 'updated_content', 'site_content', null, { page_key: key })
  syncStaticLlmsFiles().catch(() => {})

  return { success: true }
})
