export default defineEventHandler(async (event) => {
  requirePermission(event, 'services.create')
  const b = await readBody(event)
  const slug = (b.slug || b.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const res = await dbExecute(
    `INSERT INTO services (slug, title, badge, category, target_audience, summary, description, icon, color, image_path, capabilities, ai_capabilities, metrics, real_world_project, tech_stack, simulator_demo, is_featured, sort_order, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug, b.title, b.badge || '', b.category || 'software', b.target_audience || '',
      b.summary || '', b.description || '', b.icon || 'code', b.color || 'var(--brand-teal)', b.image_path || null,
      JSON.stringify(b.capabilities || []), JSON.stringify(b.ai_capabilities || []),
      b.metrics || '', b.real_world_project || '', JSON.stringify(b.tech_stack || []),
      JSON.stringify(b.simulator_demo || {}), b.is_featured !== false, Number(b.sort_order || 0), b.is_active !== false
    ]
  )
  await logActivity(event, 'created', 'service', res.insertId, { title: b.title, category: b.category })
  syncStaticLlmsFiles().catch(() => {})
  return { success: true, id: res.insertId }
})
