import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendWelcomeEmail(to: string) {
  await resend.emails.send({
    from: 'MyApp <noreply@myapp.com>',
    to,
    subject: 'Welcome Bro!',
    html: '<p>Thank you for registering! 🎉</p>',
  })
}
