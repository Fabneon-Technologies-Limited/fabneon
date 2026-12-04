export async function verifyTurnstileToken(token: string | undefined | null, ip: string): Promise<boolean> {
  const config = useRuntimeConfig()
  const secret = config.turnstileSecretKey

  // If Turnstile secret is not configured in .env yet (e.g. local XAMPP dev), allow gracefully
  if (!secret) {
    return true
  }

  if (!token) {
    return false
  }

  try {
    const res = await $fetch<any>('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: {
        secret,
        response: token,
        remoteip: ip,
      },
    })
    return Boolean(res?.success)
  } catch (err) {
    console.error('[Turnstile] Verification request failed:', err)
    return false
  }
}
