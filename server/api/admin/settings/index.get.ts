export default defineEventHandler(async (event) => {
  requirePermission(event, 'settings.read')
  const rows = await dbQuery<any[]>('SELECT setting_key, setting_value FROM settings')
  const settings: Record<string, string> = {}
  rows.forEach((r: any) => { settings[r.setting_key] = r.setting_value })
  return { settings }
})
