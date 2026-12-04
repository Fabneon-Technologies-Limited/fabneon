export default defineEventHandler(async (event) => {
  requirePermission(event, 'products.edit')
  const id = Number(getRouterParam(event, 'id'))
  const b = await readBody(event)
  await dbExecute(
    `UPDATE products SET slug=?, name=?, tagline=?, badge=?, category=?, short_description=?, description=?, image_path=?, live_url=?, features=?, metrics=?, tech_stack=?, demo_action=?, seo_title=?, seo_description=?, seo_keywords=?, is_featured=?, sort_order=?, is_active=? WHERE id=?`,
    [
      b.slug, b.name, b.tagline || '', b.badge || '', b.category || '', b.short_description || b.tagline || '',
      b.description || '', b.image_path || null, b.live_url || null,
      JSON.stringify(b.features || []), JSON.stringify(b.metrics || []), JSON.stringify(b.tech_stack || []),
      b.demo_action || 'quote', b.seo_title || '', b.seo_description || '', b.seo_keywords || '',
      Boolean(b.is_featured), Number(b.sort_order || 0), b.is_active !== false, id
    ]
  )
  await logActivity(event, 'updated', 'product', id, { name: b.name })
  syncStaticLlmsFiles().catch(() => {})
  pingIndexNow([`https://fabneon.com/products/${b.slug}`, 'https://fabneon.com/products']).catch(() => {})
  return { success: true }
})
