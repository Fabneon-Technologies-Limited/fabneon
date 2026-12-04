import type { H3Event } from 'h3'

export async function logActivity(
  event: H3Event,
  action: string,
  entityType: string | null = null,
  entityId: number | null = null,
  details: Record<string, any> | null = null
) {
  try {
    const admin = event.context.admin
    await dbExecute(
      `INSERT INTO activity_log (admin_id, action, entity_type, entity_id, details)
       VALUES (?, ?, ?, ?, ?)`,
      [admin?.id || null, action, entityType, entityId, details ? JSON.stringify(details) : null]
    )
  } catch (err) {
    console.error('[ActivityLog] Error:', err)
  }
}

export async function notifyAdmin(payload: {
  type: string
  title: string
  message: string
  entity_id?: number | null
}) {
  try {
    await dbExecute(
      `INSERT INTO notifications (type, title, message, entity_id) VALUES (?, ?, ?, ?)`,
      [payload.type, payload.title, payload.message, payload.entity_id || null]
    )
  } catch (err) {
    console.error('[NotifyAdmin] Error:', err)
  }
}
