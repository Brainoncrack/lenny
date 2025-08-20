import emailjs from "@emailjs/browser"

// EmailJS configuration
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "your_service_id"
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "your_template_id"
const EMAILJS_AUTO_REPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTO_REPLY_TEMPLATE_ID || "your_auto_reply_template_id"
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "your_public_key"

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY)

export interface EmailData {
  name: string
  email: string
  ticketTier: string
  paymentMethod: string
  paymentProofUrl?: string
  message?: string
}

export const sendReservationEmail = async (data: EmailData): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: "Ticketa Team",
      from_name: data.name,
      from_email: data.email,
      ticket_tier: data.ticketTier,
      payment_method: data.paymentMethod,
      payment_proof_url: data.paymentProofUrl || "No proof uploaded",
      message: data.message || "No additional message",
      reply_to: data.email,
    }

    const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)

    console.log("[v0] EmailJS response:", response)
    return response.status === 200
  } catch (error) {
    console.error("[v0] EmailJS error:", error)
    return false
  }
}

// Auto-reply email function
export const sendAutoReplyEmail = async (customerEmail: string, customerName: string, ticket_Tier: string): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: customerName,
      from_name: customerName,
      from_email: customerEmail,
      now: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      customer_portal_url: "https://ticketa.com/portal", // Replace with actual portal URL
      year: new Date().getFullYear(),
      support_email: "support@ticketa.com",
      reply_to: "noreply@ticketa.com"
    }

    const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTO_REPLY_TEMPLATE_ID, templateParams)

    console.log("[v0] Auto-reply EmailJS response:", response)
    return response.status === 200
  } catch (error) {
    console.error("[v0] Auto-reply EmailJS error:", error)
    return false
  }
}

// Email template for EmailJS dashboard (Main Reservation):
/*
<body class="bg" style="background:#f6f6f6; margin:0; padding:0;">

  <div style="display:none; overflow:hidden; line-height:1px; opacity:0; max-height:0; max-width:0;">
    We’ve received your reservation for {{ticket_tier}}. Our team will review your payment and notify you soon.
  </div>

  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
    <tr>
      <td align="center" style="padding:30px 12px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" class="container" style="width:600px; max-width:600px;">
         
          <!-- Header -->
          <tr>
            <td align="center" class="px" style="padding:20px 24px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span class="text" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; letter-spacing:2px; color:#111111; text-transform:uppercase;">
                      <strong style="padding:8px 0; border-bottom:3px solid #d4af37;">Ticketa</strong>
                      <span style="color:#7a7a7a;">&nbsp;•&nbsp;Lenny Kravitz Exclusive</span>
                    </span>
                  </td>
                  <td align="right">
                    <span class="muted" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; color:#777777;">
                      {{now}}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td class="px" style="padding:0 24px 24px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" class="card" style="background:#ffffff; border:1px solid #eaeaea; border-radius:10px; overflow:hidden;">
               
                <!-- Title -->
                <tr>
                  <td style="background:#111111; padding:18px 20px;">
                    <h1 class="text" style="margin:0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:18px; line-height:24px; letter-spacing:1px; color:#ffffff;">
                      Reservation Received – {{ticket_tier}}
                    </h1>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding:24px 20px;">
                    <p class="text" style="margin:0 0 14px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:15px; line-height:22px; color:#111111;">
                      Hi {{from_name}},
                    </p>
                    <p class="text" style="margin:0 0 18px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:15px; line-height:22px; color:#111111;">
                      Thank you for reserving your spot for the <strong>{{ticket_tier}}</strong> package.  
                      We’ve successfully received your details and payment proof.
                    </p>

                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #eaeaea; border-radius:8px; margin:16px 0;">
                      <tr>
                        <td style="padding:14px;">
                          <p class="muted" style="margin:0 0 6px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; color:#777777; letter-spacing:.6px; text-transform:uppercase;">
                            Reservation Summary
                          </p>
                          <p class="text" style="margin:0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; color:#111111;">
                            <strong>Name:</strong> {{from_name}}<br>
                            <strong>Email:</strong> {{from_email}}<br>
                            <strong>Ticket Tier:</strong> {{ticket_tier}}<br>
                            <strong>Payment Method:</strong> {{payment_method}}
                          </p>
                        </td>
                      </tr>
                    </table>

                    <p class="text" style="margin:0 0 14px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; color:#111111;">
                      Our team will now **verify your payment**. Once confirmed, you’ll receive a follow-up email with your official ticket and access details.  
                    </p>

                    <p class="muted" style="margin:0 0 18px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:13px; color:#777777;">
                      This process may take up to 24–48 hours. If there’s an issue with your proof of payment, we’ll reach out directly.
                    </p>

                    <!-- Call to action -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="left" style="margin:16px 0 6px;">
                      <tr>
                        <td bgcolor="#d4af37" class="button" style="border-radius:6px;">
                          <a href="{{customer_portal_url}}"
                             style="display:inline-block; padding:12px 18px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; font-weight:600; text-decoration:none; color:#111111; background:#d4af37; border-radius:6px;">
                            View Reservation Status
                          </a>
                        </td>
                      </tr>
                    </table>

                    <p class="text" style="clear:both; margin:24px 0 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; color:#111111;">
                      Best regards,<br>
                      <strong>Ticketa Support Team</strong>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" class="px" style="padding:0 24px 30px;">
              <p class="muted" style="margin:10px 0 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; color:#777777;">
                © {{year}} Ticketa. All rights reserved.
              </p>
              <p class="muted" style="margin:6px 0 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; color:#777777;">
                For questions, contact us at <a href="mailto:{{support_email}}" style="color:#7a7a7a; text-decoration:underline;">{{support_email}}</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
*/