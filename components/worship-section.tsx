import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock, MapPin } from "lucide-react"
import { siApple, siGooglemaps } from "simple-icons"
import { Waves } from "@/components/ambient"

const maps = [
  { label: "Google Maps", href: "https://maps.app.goo.gl/e3xLrBoh9hHnTPSX6", icon: siGooglemaps },
  { label: "Apple Maps", href: "https://maps.apple/p/yf0ay2tLnTHrLI", icon: siApple },
]

/** Words sit on solid navy and the photo keeps its own side, so neither covers the other. */
export function WorshipSection() {
  return (
    <section className="relative overflow-hidden bg-[#2C4061] text-[#F5F3EE]">
      {/* Photo: above the text on phones, filling the right side on large screens */}
      <div className="relative h-80 sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%] [mask-image:linear-gradient(to_bottom,#000_65%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,#000_35%)]">
        <Image
          src="/sunday-morning.png"
          alt="Preaching from the pulpit at GraceLife Church"
          fill
          sizes="(min-width: 1024px) 100vw, 150vw"
          quality={90}
          className="object-cover object-[48%_50%] brightness-125"
        />
        <div className="absolute inset-0 bg-[#2C4061]/25" aria-hidden="true" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-6 pb-32 lg:pt-32 lg:pb-48">
        <div className="lg:w-[46%] text-center lg:text-left" data-reveal>
          <h2 className="text-5xl sm:text-6xl xl:text-7xl mb-10">Sunday Worship</h2>

          <div className="inline-block text-left space-y-8">
            <div className="flex gap-4">
              <Clock className="w-6 h-6 mt-1 flex-shrink-0 text-[#9CC5B1]" aria-hidden="true" />
              <dl className="flex flex-wrap gap-x-10 gap-y-5">
                <div>
                  <dt className="text-[#F5F3EE]/80">Worship</dt>
                  <dd className="text-2xl font-medium">10:00 – 11:20 AM</dd>
                </div>
                <div>
                  <dt className="text-[#F5F3EE]/80">Sunday School</dt>
                  <dd className="text-2xl font-medium">9:00 AM</dd>
                </div>
                <div>
                  <dt className="text-[#F5F3EE]/80">Wednesday Bible Study</dt>
                  <dd className="text-2xl font-medium">6:00 PM</dd>
                </div>
              </dl>
            </div>

            <div className="flex gap-4">
              <MapPin className="w-6 h-6 mt-1 flex-shrink-0 text-[#9CC5B1]" aria-hidden="true" />
              <div>
                <address className="not-italic text-xl leading-relaxed">
                  1311 19th Ave SE
                  <br />
                  Decatur, AL 35601
                </address>
                <div className="flex flex-wrap gap-3 mt-4">
                  {maps.map((map) => (
                    <a
                      key={map.label}
                      href={map.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/30 px-4 py-2 text-sm hover:bg-[#F5F3EE]/10 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                        <path d={map.icon.path} />
                      </svg>
                      {map.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/what-to-expect"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F3EE] text-[#2C4061] px-9 py-4 font-medium hover:bg-white transition-colors"
            >
              What to Expect
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <Waves />
    </section>
  )
}
