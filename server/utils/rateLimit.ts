const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

export function checkRateLimit(ip: string, maxRequests: number = 8, windowMs: number = 60000): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count += 1
  return true
}

export function getClientIp(event: any): string {
  const cfIp = getHeader(event, 'cf-connecting-ip')
  if (cfIp) return cfIp
  const xff = getHeader(event, 'x-forwarded-for')
  if (xff) return xff.split(',')[0].trim()
  return event.node?.req?.socket?.remoteAddress || 'unknown'
}

setInterval(() => {
  const now = Date.now()
  for (const [ip, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) rateLimitMap.delete(ip)
  }
}, 5 * 60 * 1000)
