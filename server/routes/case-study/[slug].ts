export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug') || ''
  const cleanSlug = slug.replace(/[^a-zA-Z0-9_-]/g, '')
  return sendRedirect(event, `/case-studies/${cleanSlug}`, 301)
})
