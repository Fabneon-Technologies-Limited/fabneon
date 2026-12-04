export default defineEventHandler(async (event) => {
  const admin = requirePermission(event, 'inquiries.edit')
  const b = await readBody(event)
  if (!b.to || !b.subject || !b.message) {
    throw createError({ statusCode: 400, message: 'Recipient, subject, and message are required' })
  }
  const res = await sendMailMessage({
    to: b.to,
    subject: b.subject,
    html: `<div style="font-family: Inter, Arial, sans-serif; line-height: 1.6;">${String(b.message).replace(/\n/g, '<br/>')}</div>`,
    sentByAdminId: admin.id,
  })
  if (b.inquiryId) {
    await dbExecute("UPDATE inquiries SET status = 'replied' WHERE id = ?", [Number(b.inquiryId)]).catch(() => {})
  }
  await logActivity(event, 'sent_reply_email', 'inquiry', b.inquiryId || null, { to: b.to })
  return { success: true, ...res }
})
