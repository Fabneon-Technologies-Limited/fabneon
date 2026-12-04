export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const slug = getRouterParam(event, 'slug')
  const body = await readBody(event)

  await dbExecute(
    `INSERT INTO page_meta (page_slug, meta_title, meta_description, meta_keywords, og_image)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description), meta_keywords = VALUES(meta_keywords), og_image = VALUES(og_image)`,
    [slug, body.meta_title || '', body.meta_description || '', body.meta_keywords || '', body.og_image || null]
  )

  await logActivity(event, 'updated_seo', 'page_meta', null, { slug })
  return { success: true }
})
