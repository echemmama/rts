import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

interface ContactFormData {
  name: string
  company: string
  phone: string
  service: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()
    const { name, company, phone, service, message } = body

    // Validation
    if (!name || !phone || !service || !message) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      )
    }

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED === "true",
      },
    })

    // Email content for RTS
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2d5a45; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #2d5a45; }
            .value { margin-top: 5px; }
            .footer { background: #eee; padding: 15px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">Nouvelle demande de contact</h1>
              <p style="margin: 5px 0 0 0;">Site web RTS</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Nom complet</div>
                <div class="value">${name}</div>
              </div>
              ${company ? `
              <div class="field">
                <div class="label">Entreprise</div>
                <div class="value">${company}</div>
              </div>
              ` : ""}
              <div class="field">
                <div class="label">Téléphone</div>
                <div class="value">${phone}</div>
              </div>
              <div class="field">
                <div class="label">Service demandé</div>
                <div class="value">${service}</div>
              </div>
              <div class="field">
                <div class="label">Message</div>
                <div class="value" style="white-space: pre-wrap;">${message}</div>
              </div>
            </div>
            <div class="footer">
              Ce message a été envoyé depuis le formulaire de contact du site RTS.
            </div>
          </div>
        </body>
      </html>
    `

    const textContent = `
Nouvelle demande de contact - Site web RTS

Nom complet: ${name}
${company ? `Entreprise: ${company}` : ""}
Téléphone: ${phone}
Service demandé: ${service}

Message:
${message}

---
Ce message a été envoyé depuis le formulaire de contact du site RTS.
    `

    // Send email to RTS
    await transporter.sendMail({
      from: `"Site RTS" <${process.env.SMTP_USER}>`,
      to: "contacter.rts@gmail.com",
      replyTo: `"${name}" <${process.env.SMTP_USER}>`,
      subject: `[RTS] Nouvelle demande - ${service}`,
      text: textContent,
      html: htmlContent,
    })

    // Send confirmation email to client (if email provided via phone field check)
    // Note: Since the form doesn't have an email field, we skip client confirmation

    return NextResponse.json(
      { success: true, message: "Votre message a été envoyé avec succès." },
      { status: 200 }
    )
  } catch (error) {
    console.error("Email sending error:", error)
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer." },
      { status: 500 }
    )
  }
}
