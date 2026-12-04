export default defineEventHandler(async (event) => {
  requirePermission(event, 'dashboard.read')

  const formData = await readMultipartFormData(event)
  if (!formData || !formData.length) {
    throw createError({ statusCode: 400, message: 'No file uploaded' })
  }

  const file = formData.find(f => f.name === 'file')
  if (!file || !file.data) {
    throw createError({ statusCode: 400, message: 'Invalid file upload field' })
  }

  const originalName = file.filename || 'upload.png'
  const url = await optimizeAndSaveFile(file.data, originalName, 'uploads')

  await logActivity(event, 'uploaded', 'file', null, { url, originalName })

  return {
    success: true,
    url,
    filename: originalName,
  }
})
