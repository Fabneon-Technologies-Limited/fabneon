export default defineEventHandler(async (event) => {
  requirePermission(event, 'settings.edit')
  const body = await readBody<Record<string, string>>(event)

  for (const [key, value] of Object.entries(body)) {
    await dbExecute(
      `INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [key, String(value ?? '')]
    )
  }

  await logActivity(event, 'updated_settings', 'settings', null, { keys: Object.keys(body).length })
  syncStaticLlmsFiles().catch(() => {})

  return { success: true }
})
