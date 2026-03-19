interface Env {
  DB: D1Database
  RESEND_API_KEY: string
  NOTIFICATION_EMAIL: string
}

interface SubmitBody {
  name?: string
  email?: string
  phone?: string
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context

  let body: SubmitBody
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request body' }, 400)
  }

  const name = body.name?.trim()
  const email = body.email?.trim()
  const phone = body.phone?.trim() || null

  if (!name || !email) {
    return json({ error: 'Name and email are required' }, 400)
  }

  // Store in D1
  try {
    await env.DB.prepare(
      'INSERT INTO leads (name, email, phone, submitted_at) VALUES (?, ?, ?, ?)'
    )
      .bind(name, email, phone, new Date().toISOString())
      .run()
  } catch (err) {
    console.error('D1 insert failed:', err)
    return json({ error: 'Failed to save your submission. Please try again.' }, 500)
  }

  // Send notification email via Resend (non-fatal — lead is already saved)
  if (env.RESEND_API_KEY && env.NOTIFICATION_EMAIL) {
    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'GetSaltEase Leads <noreply@getsaltease.com>',
          to: env.NOTIFICATION_EMAIL,
          subject: `New lead: ${name}`,
          html: `
            <h2>New GetSaltEase lead</h2>
            <table cellpadding="6">
              <tr><td><strong>Name</strong></td><td>${esc(name)}</td></tr>
              <tr><td><strong>Email</strong></td><td>${esc(email)}</td></tr>
              <tr><td><strong>Phone</strong></td><td>${phone ? esc(phone) : 'Not provided'}</td></tr>
              <tr><td><strong>Submitted</strong></td><td>${new Date().toLocaleString('en-US', { timeZone: 'America/Denver' })} MT</td></tr>
            </table>
          `,
        }),
      })
    } catch (err) {
      console.error('Resend notification failed (lead is saved):', err)
    }
  }

  return json({ ok: true }, 200)
}

function json(body: object, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}
