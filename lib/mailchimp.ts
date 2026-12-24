import { createHash } from "node:crypto"

/**
 * What a brand-new gift contact becomes in Mailchimp:
 *   "transactional"  saved, but NOT subscribed to the newsletter
 *   "subscribed"     gets the newsletter (the note in gift-popup.tsx tells them so)
 *   "pending"        gets the newsletter after confirming by email
 * People already in the audience keep the status they have, so someone who
 * unsubscribed is never signed back up.
 */
const NEW_CONTACT_STATUS: "transactional" | "subscribed" | "pending" = "subscribed"
/**
 * A Mailchimp automation is meant to email the cards when this tag is added, so rename
 * it in both places. That email is emails/gift-cards.html, pasted into Mailchimp by hand.
 */
const GIFT_TAG = "Gift cards"

/** Adds or finds the contact, then tags it. Throws if Mailchimp doesn't accept it. */
export async function saveGiftContact(email: string) {
  const apiKey = process.env.MAILCHIMP_API_KEY?.trim()
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID?.trim()
  const server = apiKey?.split("-")[1]
  if (!apiKey || !audienceId || !server) {
    throw new Error("MAILCHIMP_API_KEY or MAILCHIMP_AUDIENCE_ID is missing or incomplete")
  }

  // Mailchimp identifies a contact by the MD5 of its lowercase address.
  const contactId = createHash("md5").update(email.toLowerCase()).digest("hex")
  const contactUrl = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members/${contactId}`

  const send = async (method: "PUT" | "POST", url: string, body: object) => {
    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Basic ${Buffer.from(`gracelife:${apiKey}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      // Only the title: Mailchimp's detail text can include the person's address.
      const problem = await response.json().catch(() => null)
      throw new Error(`Mailchimp ${response.status}: ${problem?.title ?? "unknown error"}`)
    }
  }

  await send("PUT", contactUrl, { email_address: email, status_if_new: NEW_CONTACT_STATUS })
  await send("POST", `${contactUrl}/tags`, { tags: [{ name: GIFT_TAG, status: "active" }] })
}
