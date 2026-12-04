export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('beforeResponse', async (event, response) => {
    const path = event.path.split('?')[0]
    if (path !== '/sitemap.xml') return
    if (event.node.res.statusCode !== 200) return

    const body = typeof response.body === 'string'
      ? response.body
      : Buffer.isBuffer(response.body)
        ? response.body.toString('utf-8')
        : null

    if (body && body.includes('<urlset') && body.includes('/products/')) {
      await useStorage('cache').setItem('sitemap_xml_last_good', body).catch(() => {})
    }
  })
})
