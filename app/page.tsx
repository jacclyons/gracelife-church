import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { WorshipSection } from "@/components/worship-section"
import { StatementSection } from "@/components/statement-section"
import { TheologicalSection } from "@/components/theological-section"
import { SubscribeSection } from "@/components/subscribe-section"
import { Footer } from "@/components/footer"
import { Aurora } from "@/components/ambient"
import { getSiteUrl, SEO_LONG_DESCRIPTION, SEO_TAGLINE, SITE_NAME } from "@/lib/site-seo"

const HOME_TITLE = `${SITE_NAME} | Reformed Baptist Church in Decatur, AL`

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  alternates: { canonical: "/" },
  // A page's openGraph/twitter replace the layout's entirely, so every field is restated here.
  openGraph: {
    title: HOME_TITLE,
    description: SEO_LONG_DESCRIPTION,
    url: getSiteUrl(),
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/ogimage.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — ${SEO_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SEO_LONG_DESCRIPTION,
    images: ["/ogimage.png"],
  },
}

export default function Page() {
  return (
    <main>
      <Header />
      <HeroSection />
      <WorshipSection />
      {/* One cream canvas with drifting glows behind the lighter sections */}
      <div className="relative bg-[#F5F3EE]">
        <Aurora />
        <div className="relative">
          <StatementSection />
          <TheologicalSection />
          <SubscribeSection />
        </div>
      </div>
      <Footer />
    </main>
  )
}
