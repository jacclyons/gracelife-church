import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { RefTagger } from "@/components/ref-tagger"
import { Aurora, Waves } from "@/components/ambient"
import { Scripture } from "@/components/scripture"
import { CHURCH_PHONE, SITE_NAME } from "@/lib/site-seo"
import {
  COUNSELING_EMAIL,
  COUNSELING_MORE_INFO_DESCRIPTION,
  COUNSELING_MORE_INFO_PATH,
  COUNSELING_MORE_INFO_TITLE,
  COUNSELING_OG_IMAGE,
  COUNSELING_OG_IMAGE_ALT,
  COUNSELING_PATH,
  COUNSELING_PORTAL_LABEL as CARE_PORTAL_LABEL,
  COUNSELING_PORTAL_URL as CARE_PORTAL_URL,
  counselingMoreInfoJsonLd,
} from "@/lib/counseling-seo"
import { ArrowLeft, ArrowRight, Check, Phone, X } from "lucide-react"

const FULL_TITLE = `${COUNSELING_MORE_INFO_TITLE} | ${SITE_NAME}`

// The counseling layout's openGraph/twitter/canonical point at the main page, and
// those keys are replaced wholesale, so every field is restated here. Its plain
// string title also drops the root "%s | GraceLife Church" template, hence absolute.
export const metadata: Metadata = {
  title: { absolute: FULL_TITLE },
  description: COUNSELING_MORE_INFO_DESCRIPTION,
  alternates: { canonical: COUNSELING_MORE_INFO_PATH },
  openGraph: {
    title: FULL_TITLE,
    description: COUNSELING_MORE_INFO_DESCRIPTION,
    url: COUNSELING_MORE_INFO_PATH,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    countryName: "United States",
    emails: [COUNSELING_EMAIL],
    phoneNumbers: [CHURCH_PHONE],
    images: [
      {
        url: COUNSELING_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: COUNSELING_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: COUNSELING_MORE_INFO_DESCRIPTION,
    images: [{ url: COUNSELING_OG_IMAGE, alt: COUNSELING_OG_IMAGE_ALT }],
  },
}

const onThisPage = [
  { label: "What It Is", href: "#what-it-is" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "If You Are In Danger", href: "#crisis", icon: <Phone className="w-4 h-4" /> },
]

const whatItIs = [
  {
    title: "Careful Listening",
    detail: "Many questions before much of an answer, so counsel fits your actual life.",
  },
  {
    title: "Intensely Practical",
    detail: "Real work between sessions, not just conversation in the room.",
  },
  {
    title: "A Ministry of the Church",
    detail: "Free to members, regular attenders, and active participants.",
  },
  {
    title: "Confidential",
    detail: "Carefully guarded, within the limits we state up front.",
  },
  {
    title: "A Season, Not a Fixture",
    detail: "Aimed at an end, leading back into the ordinary life of discipleship.",
  },
]

const whatItIsnt = [
  {
    title: "Licensed Psychotherapy",
    detail: "We are not mental health professionals or health care providers.",
  },
  {
    title: "Medical Care",
    detail: "We give no medical advice, and never advise changing a medication.",
  },
  {
    title: "Legal or Financial Counsel",
    detail: "For those matters, please see an independent professional.",
  },
  {
    title: "A Dismissal of Suffering",
    detail: "Real pain, physical illness, and trauma are taken seriously here.",
  },
  {
    title: "An Emergency Service",
    detail: "When someone is in danger, call 911 or 988 first, then tell us.",
  },
]

const process = [
  {
    step: "01",
    title: "Reach Out",
    body: "Contact the church office and let us know you'd like counseling. There's no polished way to ask. A short email is enough.",
  },
  {
    step: "02",
    title: "Personal Data Inventory",
    body: "You'll fill out our intake form before your first session. It helps your counselor understand your history and your situation before you sit down.",
  },
  {
    step: "03",
    title: "Informed Consent",
    body: "Before counseling begins, you'll read and sign the Informed Consent Agreement, so nothing about how we counsel is a surprise to you.",
  },
  {
    step: "04",
    title: "Weekly Sessions",
    body: "You'll meet with a counselor, usually weekly. Sessions involve listening, Scripture, prayer, and homework to work through between meetings. A trainee may observe, and an advocate may attend with you.",
  },
  {
    step: "05",
    title: "Conclusion & Discipleship",
    body: "Counseling is a season, not a permanent arrangement. When it concludes, the goal is that you keep growing in the ordinary life of the church.",
  },
]

export default function CounselingMoreInfoPage() {
  return (
    <main>
      {/* Structured data: this page's FAQ, breadcrumb, and the steps below */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(counselingMoreInfoJsonLd(process)).replace(/</g, "\\u003c"),
        }}
      />
      {/* Turns the Scripture references below into hover-to-read ESV links */}
      <RefTagger />
      <Header />

      <PageHero title="Before You Begin">
        <p>
          What biblical counseling at GraceLife is and isn&rsquo;t, how the process works from the
          first email to the last session, and where to turn if you are in danger.
        </p>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap justify-center gap-3 text-base">
          {onThisPage.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/30 px-5 py-2 text-[#F5F3EE] hover:bg-[#F5F3EE]/10 transition-colors"
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* What It Is / What It Isn't */}
      <section id="what-it-is" className="relative pt-20 md:pt-28 pb-36 md:pb-48 px-6 bg-[#F5F3EE]">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center md:bg-fixed"
          style={{ backgroundImage: "url('/counseling/bg3.jpg')" }}
          aria-hidden="true"
        />
        {/* Wash so the heading and closing note stay readable over the sun; solid at
            the top so the hero's waves flow straight into it */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#F5F3EE] via-[#F5F3EE]/80 to-[#F5F3EE]/80"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-10" data-reveal>
            What Counseling Here Is, and What It Isn&rsquo;t
          </h2>

          <Scripture
            reference="Colossians 3:16"
            align="center"
            className="mb-14 max-w-3xl mx-auto bg-[#F5F3EE]/85 backdrop-blur-sm rounded-3xl py-5 px-6"
          >
            Let the word of Christ dwell in you richly, teaching and admonishing one another in all
            wisdom.
          </Scripture>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2" data-reveal-group>
            {/* What It Is */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-[0_30px_70px_-35px_rgba(44,64,97,0.45)] border border-white overflow-hidden">
              <div className="flex items-center justify-center gap-3 px-6 md:px-8 py-5 bg-[#629E82]/10 border-b border-[#2C4061]/8">
                <span className="w-9 h-9 rounded-full bg-[#629E82] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <h3 className="text-2xl md:text-3xl text-[#2C4061]">What It Is</h3>
              </div>
              <ul className="divide-y divide-[#2C4061]/8">
                {whatItIs.map((item) => (
                  <li key={item.title} className="flex flex-col items-center gap-2 px-6 md:px-8 py-5">
                    <Check className="w-4 h-4 text-[#629E82] flex-shrink-0" strokeWidth={3} />
                    <div>
                      <p className="font-semibold text-[#2C4061]">{item.title}</p>
                      <p className="text-sm text-[#5D5D5D] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* What It Isn't */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-[0_30px_70px_-35px_rgba(44,64,97,0.45)] border border-white overflow-hidden">
              <div className="flex items-center justify-center gap-3 px-6 md:px-8 py-5 bg-[#A45E59]/10 border-b border-[#2C4061]/8">
                <span className="w-9 h-9 rounded-full bg-[#A45E59] text-white flex items-center justify-center flex-shrink-0">
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <h3 className="text-2xl md:text-3xl text-[#2C4061]">
                  What It Isn&rsquo;t
                </h3>
              </div>
              <ul className="divide-y divide-[#2C4061]/8">
                {whatItIsnt.map((item) => (
                  <li key={item.title} className="flex flex-col items-center gap-2 px-6 md:px-8 py-5">
                    <X className="w-4 h-4 text-[#A45E59] flex-shrink-0" strokeWidth={3} />
                    <div>
                      <p className="font-semibold text-[#2C4061]">{item.title}</p>
                      <p className="text-sm text-[#5D5D5D] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-[#5D5D5D] leading-[1.8] mt-8 max-w-3xl mx-auto bg-[#F5F3EE]/85 backdrop-blur-sm rounded-3xl border border-white p-7" data-reveal>
            We are certified through the{" "}
            <strong className="text-[#2C4061]">ACBC</strong> (Association of Certified Biblical
            Counselors) or <strong className="text-[#2C4061]">IBCD</strong> (Institute of Biblical
            Counseling and Discipleship), or are working toward certification under supervision.
            They are not licensed psychotherapists or mental health professionals, and should not
            be expected to follow the methods of such specialists.
          </p>
        </div>
        <Waves fill="#2C4061" />
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative overflow-hidden pt-16 md:pt-20 pb-36 md:pb-48 px-6 bg-[#2C4061]">
        <Aurora tone="dark" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl text-[#F5F3EE] mb-6" data-reveal>How It Works</h2>
          <p className="text-lg text-[#F5F3EE]/80 leading-[1.8] mb-10 max-w-2xl mx-auto" data-reveal>
            Nothing about the process is meant to be mysterious. Here is what to expect from the
            first email to the last session.
          </p>

          <Scripture reference="James 1:22" tone="onDark" align="center" className="mb-14 max-w-2xl mx-auto">
            But be doers of the word, and not hearers only, deceiving yourselves.
          </Scripture>

          <div className="space-y-5" data-reveal-group>
            {process.map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center gap-4 bg-white/[0.06] backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white/10"
              >
                <span className="font-serif text-3xl md:text-4xl text-[#F5F3EE]/40 leading-none">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-2xl md:text-3xl text-[#F5F3EE] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#F5F3EE]/80 leading-[1.8]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* White, to meet the top of the crisis section's gradient */}
        <Waves fill="#FFFFFF" />
      </section>

      {/* If You Are In Danger */}
      <section id="crisis" className="py-20 md:py-28 px-6 bg-gradient-to-b from-white to-[#F5F3EE]">
        <div className="max-w-4xl mx-auto bg-[#A45E59]/[0.07] border-t-4 border-[#A45E59] rounded-3xl p-7 sm:p-10 md:p-12 text-center" data-reveal>
          <div className="flex flex-col items-center gap-3 mb-4">
            <Phone className="w-7 h-7 text-[#A45E59] flex-shrink-0" />
            <h2 className="text-3xl md:text-4xl text-[#2C4061]">
              If You Are In Danger
            </h2>
          </div>
          <p className="text-[#5D5D5D] leading-relaxed mb-6">
            Counseling is not an emergency service. If you or someone you love is in immediate
            danger, or is at risk of harming themselves or someone else, please call for help
            right now. Then tell us, because we want to walk with you through it.
          </p>
          {/* Each number is its own tappable row so it's easy to hit on a phone */}
          <ul className="space-y-2">
            {[
              { label: "Emergency", number: "911", tel: "911" },
              { label: "Suicide & Crisis Lifeline", number: "988", tel: "988", note: "call or text" },
              {
                label: "Alabama Domestic Violence Hotline",
                number: "1-800-500-1119",
                tel: "18005001119",
              },
              { label: "Morgan County DHR", number: "(256) 301-8800", tel: "12563018800" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={`tel:${item.tel}`}
                  className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 bg-white/70 rounded-2xl px-5 py-3.5 hover:bg-white transition-colors"
                >
                  <span className="font-semibold text-[#2C4061]">{item.label}:</span>
                  <span className="text-[#A45E59] font-semibold underline">{item.number}</span>
                  {item.note && (
                    <span className="text-sm text-[#5D5D5D]">({item.note})</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <Scripture reference="Psalm 46:1" align="center" className="mt-6">
            God is our refuge and strength, a very present help in trouble.
          </Scripture>

          <p className="text-sm text-[#5D5D5D]/90 leading-relaxed mt-6">
            We follow written protocols for domestic abuse, child abuse reporting,
            and risk of harm to self or others, in keeping with Alabama law and our duty to
            protect the vulnerable.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="relative py-24 md:py-36 px-6 bg-[#F5F3EE]">
        <Aurora />
        <div className="relative max-w-3xl mx-auto text-center" data-reveal>
          <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-8">
            Ready When You Are
          </h2>
          <p className="text-lg text-[#5D5D5D] leading-[1.8] mb-10">
            You don&rsquo;t need to have it figured out. Request care through our portal, or reach
            out to the church office, and we&rsquo;ll go from there.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <a
              href={CARE_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#2C4061] text-[#F5F3EE] px-8 sm:px-9 py-4 rounded-full font-medium hover:bg-[#3b5479] transition-colors"
            >
              {CARE_PORTAL_LABEL}
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href={COUNSELING_PATH}
              className="inline-flex items-center justify-center gap-2 border border-[#2C4061]/25 text-[#2C4061] px-8 sm:px-9 py-4 rounded-full font-medium hover:bg-[#2C4061]/5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Biblical Counseling
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
