// Remembers that this browser has had the gift popup. The cookie is set here rather
// than in the page because Safari deletes page-set cookies and localStorage after
// 7 days without a visit; 400 days is the longest browsers allow.
export async function POST() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : ""
  return new Response(null, {
    status: 204,
    headers: {
      "Set-Cookie": `gracelife-gift-seen=1; Path=/; Max-Age=${400 * 24 * 60 * 60}; SameSite=Lax${secure}`,
    },
  })
}
