export default defineEventHandler(async (event) => {
  requirePermission(event, 'activity.read')
  const [logs, emails, subscribers, notifications] = await Promise.all([
    dbQuery<any[]>(
      `SELECT al.*, a.name AS admin_name
       FROM activity_log al
       LEFT JOIN admins a ON al.admin_id = a.id
       ORDER BY al.created_at DESC LIMIT 100`
    ),
    dbQuery<any[]>('SELECT * FROM email_logs ORDER BY created_at DESC LIMIT 100'),
    dbQuery<any[]>('SELECT * FROM subscribers ORDER BY created_at DESC LIMIT 200'),
    dbQuery<any[]>('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 30'),
  ])
  return { logs, emails, subscribers, notifications }
})
