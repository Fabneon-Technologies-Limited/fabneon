import { z } from 'zod'

export default defineEventHandler(async (event) => {
  const ip = getClientIp(event)
  if (!checkRateLimit(`subscribe:${ip}`, 5, 60000)) {
    throw createError({ statusCode: 429, message: 'Too many requests' })
  }
  const body = await readBody(event)
  const parsed = z.object({ email: z.string().email() }).safeParse(body)
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: 'Valid email is required' })
  }

  await dbExecute(
    `INSERT INTO subscribers (email, status) VALUES (?, 'active') ON DUPLICATE KEY UPDATE status = 'active'`,
    [parsed.data.email]
  )

  return { success: true, message: 'Subscribed to Fabneon engineering updates!' }
})
