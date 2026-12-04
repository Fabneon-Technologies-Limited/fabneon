export default defineEventHandler(async (event) => {
  requirePermission(event, 'content.read')
  const [llms, llmsFull] = await Promise.all([
    generateLlmsContent(false),
    generateLlmsContent(true),
  ])
  return { llms, llmsFull }
})
