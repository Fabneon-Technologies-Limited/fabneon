import { nanoid } from 'nanoid'

export default defineEventHandler(async (event) => {
  requirePermission(event, 'proposals.create')
  const b = await readBody(event)
  const slug = b.slug || `fabneon-${nanoid(8)}`
  const res = await dbExecute(
    `INSERT INTO proposals (slug, title, client_name, client_email, client_phone, company, summary, scope_items, total_amount, currency, status, valid_until, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug, b.title, b.client_name, b.client_email, b.client_phone || null, b.company || null,
      b.summary || '', JSON.stringify(b.scope_items || []), Number(b.total_amount || 0),
      b.currency || 'BDT', b.status || 'draft', b.valid_until || null, b.notes || ''
    ]
  )
  await logActivity(event, 'created', 'proposal', res.insertId, { title: b.title, slug })
  return { success: true, id: res.insertId, slug }
})
