"use client"

import { PaperPlane } from "@/components/paper-plane"

const SIGNUP_URL = "https://eepurl.com/iXzmp-"

export function SubscribeSection() {
  // The window is left for the visitor to close: Mailchimp is another site, so this
  // page can't tell when they have finished signing up.
  const handleSubscribe = () => {
    const width = 600
    const height = 700
    const left = (window.innerWidth - width) / 2
    const top = (window.innerHeight - height) / 2

    const popup = window.open(
      SIGNUP_URL,
      "mailchimpSignup",
      `width=${width},height=${height},left=${left},top=${top},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    )

    if (!popup) {
      alert("Please allow popups for this site to open the signup form.")
    }
  }

  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto text-center" data-reveal>
        <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-10">
          Stay Connected
        </h2>

        <div className="flex justify-center mb-10">
          <PaperPlane className="w-full max-w-lg h-auto" />
        </div>
        
        <button
          onClick={handleSubscribe}
          className="px-9 py-4 bg-[#2C4061] rounded-full text-[#F5F3EE] text-base font-medium hover:bg-[#3b5479] transition-colors"
        >
          Subscribe To Our Newsletter
        </button>
      </div>
    </section>
  )
}
