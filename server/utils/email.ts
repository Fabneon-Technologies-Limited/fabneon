import nodemailer from 'nodemailer'

export async function sendMailMessage(opts: {
  to: string
  subject: string
  html: string
  sentByAdminId?: number | null
}) {
  const config = useRuntimeConfig()

  if (!config.smtpHost || !config.smtpUser || !config.smtpPass) {
    console.log(`[EmailMock] To: ${opts.to} | Subject: ${opts.subject}`)
    await dbExecute(
      `INSERT INTO email_logs (recipient, subject, body, status, error_message, sent_by)
       VALUES (?, ?, ?, 'sent', 'SMTP not configured (logged locally)', ?)`,
      [opts.to, opts.subject, opts.html, opts.sentByAdminId || null]
    ).catch(() => {})
    return { mocked: true }
  }

  try {
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: Number(config.smtpPort) || 587,
      secure: Number(config.smtpPort) === 465,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    })

    await transporter.sendMail({
      from: `"Fabneon Technologies Limited" <${config.fromEmail || config.smtpUser}>`,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
    })

    await dbExecute(
      `INSERT INTO email_logs (recipient, subject, body, status, sent_by)
       VALUES (?, ?, ?, 'sent', ?)`,
      [opts.to, opts.subject, opts.html, opts.sentByAdminId || null]
    ).catch(() => {})

    return { sent: true }
  } catch (err: any) {
    console.error('[Email Error]:', err.message)
    await dbExecute(
      `INSERT INTO email_logs (recipient, subject, body, status, error_message, sent_by)
       VALUES (?, ?, ?, 'failed', ?, ?)`,
      [opts.to, opts.subject, opts.html, err.message, opts.sentByAdminId || null]
    ).catch(() => {})
    return { sent: false, error: err.message }
  }
}

export async function sendInquiryNotification(inquiry: {
  type: string
  name: string
  email: string
  phone?: string | null
  company?: string | null
  solution_type?: string | null
  project_scale?: string | null
  timeline?: string | null
  message: string
}) {
  const config = useRuntimeConfig()
  const adminRows = await dbQuery<any[]>("SELECT setting_value FROM settings WHERE setting_key = 'admin_notification_email' LIMIT 1").catch(() => [])
  const adminEmail = adminRows[0]?.setting_value || config.adminEmail || 'contact@fabneon.com'

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0E0F12; color: #FFFFFF; padding: 24px; border-radius: 12px; border: 1px solid #242730;">
      <h2 style="color: #00A3C4; margin-top: 0;">New ${inquiry.type === 'quotation' ? 'Quotation Request' : 'Client Inquiry'} — Fabneon</h2>
      <p><strong>Name:</strong> ${inquiry.name}</p>
      <p><strong>Email:</strong> ${inquiry.email}</p>
      <p><strong>Phone:</strong> ${inquiry.phone || 'Not provided'}</p>
      ${inquiry.company ? `<p><strong>Company:</strong> ${inquiry.company}</p>` : ''}
      ${inquiry.solution_type ? `<p><strong>Solution:</strong> ${inquiry.solution_type}</p>` : ''}
      ${inquiry.project_scale ? `<p><strong>Scale:</strong> ${inquiry.project_scale}</p>` : ''}
      ${inquiry.timeline ? `<p><strong>Timeline:</strong> ${inquiry.timeline}</p>` : ''}
      <hr style="border-color: #242730; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${inquiry.message}</p>
    </div>
  `
  await sendMailMessage({
    to: adminEmail,
    subject: `[Fabneon ${inquiry.type === 'quotation' ? 'Quote' : 'Inquiry'}] ${inquiry.name} — ${inquiry.solution_type || 'Consultation'}`,
    html,
  })
}
