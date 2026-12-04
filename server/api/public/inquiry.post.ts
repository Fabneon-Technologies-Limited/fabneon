import { z } from 'zod'

const inquirySchema = z.object({
  website: z.string().optional(), // honeypot
  turnstileToken: z.string().optional().nullable(),
  type: z.enum(['contact', 'quotation']).default('contact'),
  name: z.string().min(1, 'Name is required').max(150),
  email: z.string().email('Valid email address is required').max(255),
  phone: z.string().max(30).optional().nullable(),
  company: z.string().max(200).optional().nullable(),
  service_interest: z.string().max(255).optional().nullable(),
  solution_type: z.string().max(200).optional().nullable(),
  project_scale: z.string().max(150).optional().nullable(),
  timeline: z.string().max(150).optional().nullable(),
  message: z.string().min(5, 'Please share a brief description of at least 5 characters').max(5000),
})

export default defineEventHandler(async (event) => {
  const ip = getClientIp(event)
  if (!checkRateLimit(`inquiry:${ip}`, 5, 10 * 60 * 1000)) {
    throw createError({ statusCode: 429, message: 'Too many requests. Please try again in a few minutes or contact us via WhatsApp.' })
  }

  const rawBody = await readBody(event)
  const parsed = inquirySchema.safeParse(rawBody)
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'Validation failed',
    })
  }

  const body = parsed.data

  // Silent honeypot reject for dumb bots
  if (body.website && body.website.trim().length > 0) {
    return { success: true, message: 'Inquiry submitted successfully' }
  }

  // Cloudflare Turnstile verification
  const turnstileOk = await verifyTurnstileToken(body.turnstileToken, ip)
  if (!turnstileOk) {
    throw createError({
      statusCode: 400,
      message: 'Human verification failed. Please complete the security check and retry.',
    })
  }

  const result = await dbExecute(
    `INSERT INTO inquiries (type, name, email, phone, company, service_interest, solution_type, project_scale, timeline, message, ip_address, turnstile_verified, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
    [
      body.type,
      body.name,
      body.email,
      body.phone || null,
      body.company || null,
      body.service_interest || body.solution_type || null,
      body.solution_type || null,
      body.project_scale || null,
      body.timeline || null,
      body.message,
      ip,
      turnstileOk,
    ]
  )

  await notifyAdmin({
    type: body.type,
    title: `New ${body.type === 'quotation' ? 'Quotation Request' : 'Inquiry'} from ${body.name}`,
    message: `${body.name} (${body.email}${body.phone ? ' | ' + body.phone : ''}) submitted a ${body.type}.`,
    entity_id: result.insertId,
  })

  sendInquiryNotification(body).catch(console.error)

  return {
    success: true,
    id: result.insertId,
    message: 'Thank you! Your inquiry has been received. Our architects will respond within 24 hours.',
  }
})
