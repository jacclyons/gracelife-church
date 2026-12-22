import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RefTagger } from "@/components/ref-tagger"
import { Aurora, Waves } from "@/components/ambient"
import { Scripture } from "@/components/scripture"
import {
  COUNSELING_MORE_INFO_PATH,
  COUNSELING_PORTAL_LABEL as CARE_PORTAL_LABEL,
  COUNSELING_PORTAL_URL as CARE_PORTAL_URL,
  counselingJsonLd,
} from "@/lib/counseling-seo"
import { BookOpen, ArrowRight, HandHeart, Church } from "lucide-react"

/**
 * Latin cross. Lucide's `Cross` is a Greek cross (plus-shaped) and reads as a
 * medical symbol, so this is drawn to match lucide's stroke conventions.
 */
function CrossIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.5 2h5v4.5H20v5h-5.5V22h-5V11.5H4v-5h5.5Z" />
    </svg>
  )
}

const heartBehindIt = [
  {
    title: "God Has Given Us Help",
    paragraphs: [
      "We believe God has not left His people without that help. He has given us His Word, His Spirit, and His church.",
      "Biblical counseling is simply the conviction that these are enough: that Scripture actually speaks to the struggles people carry through the door, and that God uses ordinary conversations shaped by His Word to change hearts.",
    ],
  },
  {
    title: "We Listen First",
    paragraphs: [
      "This is not advice-giving, and it is not a lecture. Counseling begins with careful listening.",
      "A good counselor asks a great many questions before offering much of an answer, because loving someone well requires understanding them well (Proverbs\u00a018:13). Only then does the counselor bring Scripture to bear on what is actually there.",
    ],
  },
  {
    title: "The Heart Is the Goal",
    paragraphs: [
      "And the goal is not behavior management. Behavior matters, but the heart is where real change happens: what you love, what you fear, what you trust, what you are convinced is true about God.",
      "When the heart is met by the gospel, the rest follows. Our aim is that you would find Christ sufficient, and be transformed by His Spirit into His likeness.",
    ],
  },
]

const commitments = [
  {
    icon: <BookOpen className="w-7 h-7" />,
    title: "Scripture Is Sufficient",
    body: "God's Word is not a supplement to real help. It is the help. Scripture speaks to the exact struggles people bring into a counseling room, and it is living and active enough to reach the heart.",
    verse:
      "All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness, that the man of God may be complete, equipped for every good work.",
    reference: "2 Timothy 3:16-17",
  },
  {
    icon: <CrossIcon className="w-7 h-7" />,
    title: "Christ, Not Therapy",
    body: "We don’t try to relate you to ourselves for healing, but to Jesus Christ. Lasting change comes from the Spirit’s work through the Gospel, the renewing of our mind through the truth of scripture, not the counselor’s cleverness.",
    verse:
      "Do not be conformed to this world, but be transformed by the renewal of your mind.",
    reference: "Romans 12:2",
  },
  {
    icon: <Church className="w-7 h-7" />,
    title: "Care Within the Church",
    body: "You were never meant to change alone. Counseling here is tied to the life of a local congregation: preaching, prayer, ordinary friendship, and the people who will still be there when counseling ends.",
    verse: "Bear one another's burdens, and so fulfill the law of Christ.",
    reference: "Galatians 6:2",
  },
  {
    icon: <HandHeart className="w-7 h-7" />,
    title: "Honest About Real Life",
    body: "Biblical counseling does not wave away hard things. Grief, abuse, depression, addiction, medication, and physical illness are taken seriously, understood biblically, and met with truth and compassion.",
    verse: "Rejoice with those who rejoice, weep with those who weep.",
    reference: "Romans 12:15",
  },
]

const counselors = [
  {
    name: "Parker Smith",
    detail: "ACBC certified, marriage and reconciliation",
  },
  {
    name: "Rebekah Higgins",
    detail: "IBCD certified, pursuing ACBC certification",
  },
]

export default function CounselingPage() {
  return (
    <main>
      {/* Structured data: the counseling service, FAQ, and breadcrumb */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(counselingJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      {/* Turns the Scripture references below into hover-to-read ESV links */}
      <RefTagger />
      <Header />

      {/* Hero Banner */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-32 md:pb-44 px-6 bg-[#2C4061]">
        <Aurora tone="dark" />
        <div className="relative max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
          <h1 className="sr-only">GraceLife Biblical Counseling in Decatur, Alabama</h1>
          {/* The logo art is a single navy color, so it would disappear against this
              navy banner. Paint it as a mask instead to render the same file in cream. */}
          <div
            role="img"
            aria-label="GraceLife Biblical Counseling — Come to me, all who labor and are heavy laden, and I will give you rest. Matthew 11:28"
            className="w-full max-w-3xl mx-auto aspect-[3643/1223] bg-[#F5F3EE]"
            style={{
              WebkitMaskImage: "url('/counseling/biblical-counseling-logo.svg')",
              maskImage: "url('/counseling/biblical-counseling-logo.svg')",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
          <p className="mt-6 md:mt-8 text-center font-serif text-lg md:text-2xl text-[#F5F3EE]/80">
            The biblical counseling ministry of GraceLife Church in Decatur, Alabama
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <a
              href={CARE_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#F5F3EE] text-[#2C4061] px-8 sm:px-9 py-4 rounded-full font-medium hover:bg-white transition-colors"
            >
              {CARE_PORTAL_LABEL}
              <ArrowRight className="w-4 h-4" />
            </a>
            {/* What it is and isn't, how it works, and crisis numbers live on the second page */}
            <Link
              href={COUNSELING_MORE_INFO_PATH}
              className="inline-flex items-center justify-center gap-2 border border-[#F5F3EE]/40 text-[#F5F3EE] px-8 sm:px-9 py-4 rounded-full font-medium hover:bg-[#F5F3EE]/10 transition-colors"
            >
              More Info
            </Link>
          </div>
        </div>
        <Waves />
      </section>

      {/* The Heart Behind It */}
      <section id="what-is-biblical-counseling" className="relative py-20 md:py-28 px-6 bg-[#F5F3EE]">
        <div className="relative max-w-6xl mx-auto text-center">
          {/* Opening: the need, beside the photo */}
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-2 items-center">
            <div data-reveal>
              <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-8">The Heart Behind It</h2>
              <p className="text-lg md:text-xl text-[#5D5D5D] leading-[1.8] mb-8">
                Life in a fallen world breaks people. Marriages grow cold, grief settles in and
                won&rsquo;t lift, anger surfaces in ways we swore it never would, anxiety tightens
                its grip, and old sin patterns prove far more stubborn than we expected. Sooner or
                later, most of us need someone to sit down with us and help.
              </p>
              <Scripture reference="Psalm 34:18" align="center">
                The <span className="uppercase text-[0.85em] tracking-wide">Lord</span> is near to
                the brokenhearted and saves the crushed in spirit.
              </Scripture>
            </div>
            <div
              className="relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgba(44,64,97,0.45)]"
              data-reveal
            >
              <Image
                src="/support.jpg"
                alt="One hand reaching down toward another open, outstretched hand"
                fill
                // Wider than the box: the tall crop shows only about half the photo's width
                sizes="(min-width: 1200px) 1020px, (min-width: 1024px) 85vw, 110vw"
                quality={90}
                className="object-cover object-[55%_50%]"
              />
            </div>
          </div>

          {/* What we believe, how we listen, what we aim for */}
          <div className="mt-16 md:mt-24 grid gap-12 lg:gap-12 lg:grid-cols-3" data-reveal-group>
            {heartBehindIt.map((item) => (
              <div key={item.title} className="border-t-2 border-[#629E82] pt-6">
                <h3 className="text-2xl md:text-3xl text-[#2C4061] mb-4">{item.title}</h3>
                <div className="space-y-4 text-lg text-[#5D5D5D] leading-[1.75]">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Closing: the ground it all stands on */}
          <div
            className="relative overflow-hidden mt-16 md:mt-24 rounded-3xl bg-[#2C4061] px-7 py-12 sm:p-14 md:p-20"
            data-reveal
          >
            <Aurora tone="dark" />
            <div className="relative max-w-3xl mx-auto">
              <p className="font-serif text-[#F5F3EE] text-2xl md:text-4xl leading-snug mb-10 md:mb-12">
                You are worse off than you dare admit, and more loved than you ever dared hope.
                That is the ground every counseling conversation here stands on.
              </p>
              <Scripture reference="Matthew 11:28-30" tone="onDark" align="center">
                Come to me, all who labor and are heavy laden, and I will give you rest. Take my
                yoke upon you, and learn from me, for I am gentle and lowly in heart, and you will
                find rest for your souls. For my yoke is easy, and my burden is light.
              </Scripture>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Committed To */}
      {/* Fades in from cream and back out, so it blends with the sections around it */}
      <section
        id="commitments"
        className="relative py-20 md:py-28 px-6 bg-[linear-gradient(to_bottom,#F5F3EE,#FFFFFF_20rem,#FFFFFF_calc(100%_-_20rem),#F5F3EE)]"
      >
        <Aurora />
        <div className="relative max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-12 md:mb-16" data-reveal>
            What We&rsquo;re Committed To
          </h2>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2" data-reveal-group>
            {commitments.map((item) => (
              <div
                key={item.title}
                className="bg-[#F5F3EE]/80 backdrop-blur-sm rounded-3xl p-7 sm:p-10 border border-white shadow-[0_25px_60px_-35px_rgba(44,64,97,0.35)]"
              >
                <div className="flex flex-col items-center gap-4 mb-5">
                  <span className="w-12 h-12 rounded-full bg-white text-[#2C4061] flex items-center justify-center flex-shrink-0 [&_svg]:w-6 [&_svg]:h-6">
                    {item.icon}
                  </span>
                  <h3 className="text-2xl md:text-3xl text-[#2C4061]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[#5D5D5D] leading-[1.8]">{item.body}</p>
                <p className="mt-6 pt-6 border-t border-[#2C4061]/10 font-serif text-lg text-[#2C4061]/80 leading-relaxed">
                  &ldquo;{item.verse}&rdquo;{" "}
                  <span className="block mt-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#3F7660]">
                    {item.reference}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who You'll Meet With */}
      <section id="who-youll-meet-with" className="relative py-20 md:py-28 px-6 bg-[#F5F3EE]">
        <div className="relative max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-12 md:mb-16" data-reveal>
            Who You&rsquo;ll Meet With
          </h2>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2" data-reveal-group>
            {counselors.map((counselor) => (
              <div
                key={counselor.name}
                className="bg-white/90 rounded-3xl p-7 sm:p-10 border border-white shadow-[0_25px_60px_-35px_rgba(44,64,97,0.35)]"
              >
                <h3 className="text-2xl md:text-3xl text-[#2C4061] mb-3">{counselor.name}</h3>
                <p className="text-[#5D5D5D] leading-[1.8]">{counselor.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 md:mt-12 text-lg text-[#5D5D5D] leading-[1.8]" data-reveal>
            We&rsquo;re a small and growing ministry, so we&rsquo;ll connect you with the right
            person as we have room.
          </p>

          <div className="mt-10 md:mt-12 flex items-center justify-center gap-10 sm:gap-16" data-reveal>
            <Image
              src="/ibcd-logo.png"
              alt="Institute of Biblical Counseling and Discipleship (IBCD)"
              width={2880}
              height={1241}
              sizes="186px"
              className="h-16 sm:h-20 w-auto"
            />
            <Image
              src="/ACBC-logo.svg"
              alt="Association of Certified Biblical Counselors (ACBC)"
              width={301}
              height={309}
              className="h-28 sm:h-32 w-auto"
            />
          </div>
        </div>
      </section>

      {/* Who It's For & Cost */}
      <section id="who-its-for" className="relative py-20 md:py-28 px-6 bg-[#F5F3EE]">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center md:bg-fixed"
          style={{ backgroundImage: "url('/counseling/bg2.jpg')" }}
          aria-hidden="true"
        />
        {/* Wash to soften the sky behind the cards; solid at both ends to blend into the
            sections above and below */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#F5F3EE,rgb(245_243_238/0.4)_20rem,rgb(245_243_238/0.4)_calc(100%_-_16rem),#F5F3EE)]"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto grid gap-8 md:grid-cols-2 text-center" data-reveal-group>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-7 sm:p-10 shadow-[0_30px_70px_-35px_rgba(44,64,97,0.45)] border border-white">
            <h3 className="text-3xl md:text-4xl text-[#2C4061] mb-6">Who It&rsquo;s For</h3>
            <div className="space-y-4 text-[#5D5D5D] leading-[1.8]">
              <p>
                Counseling is available to members, regular attenders, and active participants of
                GraceLife Church. We simply ask that you be involved in the community of faith
                during the duration of care. Where we have capacity, we also serve those from other
                churches.
              </p>
              <p>
                If you attend elsewhere, we&rsquo;ll ask you to bring an{" "}
                <strong className="text-[#2C4061]">advocate</strong> from your own church: a
                leader or someone in spiritual leadership there (for women, a woman in that role).
                We believe your home church should remain the primary place you are cared for.
              </p>
              <p>
                For counselees under 18, we require parents to be involved in sessions, homework,
                and accountability.
              </p>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-7 sm:p-10 shadow-[0_30px_70px_-35px_rgba(44,64,97,0.45)] border border-white">
            <h3 className="text-3xl md:text-4xl text-[#2C4061] mb-6">What It Costs</h3>
            <div className="space-y-4 text-[#5D5D5D] leading-[1.8]">
              <p>
                <strong className="text-[#2C4061]">Free</strong> for members, regular attenders,
                and active participants of GraceLife Church. You may need to purchase study
                materials for your own use.
              </p>
              <p>
                For those who remain members or attenders of another church, a suggested{" "}
                <strong className="text-[#2C4061]">donation of $60 per session</strong> helps
                offset facility and administrative costs. Donations go directly to GraceLife
                Church and are not tax-deductible.
              </p>
              <p className="text-[#2C4061] font-medium">
                Financial hardship options are available on request. No one is turned away because
                they cannot pay.
              </p>
              <Scripture reference="Matthew 10:8" align="center" className="pt-1">
                You received without paying; give without pay.
              </Scripture>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="relative py-24 md:py-36 px-6 bg-[#F5F3EE]">
        <Aurora />
        <div className="relative max-w-3xl mx-auto text-center" data-reveal>
          <h2 className="text-4xl md:text-6xl text-[#2C4061] mb-8">
            Take the First Step
          </h2>
          <p className="text-lg text-[#5D5D5D] leading-[1.8] mb-10">
            You don&rsquo;t need to have it figured out or know how to explain it. Send us a note,
            and we&rsquo;ll go from there.
          </p>

          <Scripture reference="Hebrews 4:16" align="center" className="mb-10 max-w-2xl mx-auto">
            Let us then with confidence draw near to the throne of grace, that we may receive mercy
            and find grace to help in time of need.
          </Scripture>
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
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-[#2C4061]/25 text-[#2C4061] px-8 sm:px-9 py-4 rounded-full font-medium hover:bg-[#2C4061]/5 transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <div className="text-[#5D5D5D] mt-6">
            <a
              href="mailto:Parker@gracelifedecatur.org?subject=Biblical%20Counseling"
              className="inline-block underline px-3 py-2 rounded-lg hover:text-[#2C4061] hover:bg-[#2C4061]/5 transition-colors break-all"
            >
              Parker@gracelifedecatur.org
            </a>
          </div>
          <div className="text-[#5D5D5D] mt-6">
            <a
              href="tel:12563553790"
              className="inline-block underline px-3 py-2 rounded-lg hover:text-[#2C4061] hover:bg-[#2C4061]/5 transition-colors"
            >
              (256) 355-3790
            </a>
            <address className="mt-1 not-italic">1311 19th Ave SE, Decatur, AL 35601</address>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
