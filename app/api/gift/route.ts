import { after } from "next/server"
import { saveGiftContact } from "@/lib/mailchimp"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : ""
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  // Runs once the reply is sent: the envelope opens right away, and a Mailchimp
  // problem never costs someone their gift.
  after(async () => {
    try {
      await saveGiftContact(email)
    } catch (error) {
      console.error("Gift signup was not saved to Mailchimp:", error)
    }
  })

  return Response.json({ ok: true })
}
