import { z } from 'zod'

const applySchema = z.object({
  website: z.string().optional(),
  turnstileToken: z.string().optional().nullable(),
  name: z.string().min(1, 'Name is required').max(150),
  email: z.string().email('Valid email is required'),
  phone: z.string().max(30).optional().nullable(),
  portfolio_url: z.string().max(500).optional().nullable(),
  cover_letter: z.string().max(5000).optional().nullable(),
})

export default defineEventHandler(async (event) => {
  const ip = getClientIp(event)
  if (!checkRateLimit(`apply:${ip}`, 5, 10 * 60 * 1000)) {
    throw createError({ statusCode: 429, message: 'Too many applications. Please wait a few minutes.' })
  }

  const careerId = Number(getRouterParam(event, 'id'))
  const jobs = await dbQuery<any[]>('SELECT id, title FROM careers WHERE id = ? AND is_active = TRUE LIMIT 1', [careerId])
  if (!jobs.length) {
    throw createError({ statusCode: 404, message: 'Career position not found or closed' })
  }

  const rawBody = await readBody(event)
  const parsed = applySchema.safeParse(rawBody)
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message || 'Invalid application' })
  }
  const body = parsed.data
  if (body.website) return { success: true }

  const ok = await verifyTurnstileToken(body.turnstileToken, ip)
  if (!ok) {
    throw createError({ statusCode: 400, message: 'Security verification failed' })
  }

  const res = await dbExecute(
    `INSERT INTO job_applications (career_id, name, email, phone, portfolio_url, cover_letter, status)
     VALUES (?, ?, ?, ?, ?, ?, 'new')`,
    [careerId, body.name, body.email, body.phone || null, body.portfolio_url || null, body.cover_letter || null]
  )

  await notifyAdmin({
    type: 'career',
    title: `New Application for ${jobs[0].title}`,
    message: `${body.name} (${body.email}) applied for ${jobs[0].title}.`,
    entity_id: res.insertId,
  })

  return { success: true, message: 'Application submitted! Our engineering team will review your profile.' }
})
