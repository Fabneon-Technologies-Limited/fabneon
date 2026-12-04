export default defineEventHandler(async (event) => {
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  setHeader(event, 'Access-Control-Allow-Origin', '*')
  setHeader(event, 'X-Robots-Tag', 'all')
  setHeader(event, 'Cache-Control', 'public, max-age=1800')
  return await generateLlmsContent(false)
})
