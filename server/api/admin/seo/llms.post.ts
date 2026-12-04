export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.edit')
  const body = await readBody(event)
  await syncStaticLlmsFiles()

  let indexNowOk = false
  if (body?.pingIndexNow) {
    const urls = Array.isArray(body.urls) && body.urls.length
      ? body.urls
      : [
          'https://fabneon.com/',
          'https://fabneon.com/about',
          'https://fabneon.com/software-development',
          'https://fabneon.com/ai-solutions',
          'https://fabneon.com/products',
          'https://fabneon.com/products/fabpharma',
          'https://fabneon.com/products/repairsoft',
          'https://fabneon.com/products/centraio',
          'https://fabneon.com/case-studies',
          'https://fabneon.com/industries',
          'https://fabneon.com/blog',
          'https://fabneon.com/careers',
          'https://fabneon.com/contact',
          'https://fabneon.com/llms.txt',
          'https://fabneon.com/llms-full.txt',
        ]
    indexNowOk = await pingIndexNow(urls)
  }

  await logActivity(event, 'synced_seo_llms', 'seo', null, { indexNowOk })
  return { success: true, indexNowOk }
})
