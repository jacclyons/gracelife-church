import type React from "react"
import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { siApplepodcasts, siFacebook, siSpotify, siYoutube } from "simple-icons/icons"
import { Aurora, Waves } from "@/components/ambient"

const GIVE_URL = "https://gracelife-church-426203.churchcenter.com/giving"

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=GraceLife+Church+1311+19th+Ave+SE+Decatur+AL+35601"

const linkColumns = [
  {
    title: "Our Church",
    links: [
      { label: "About", href: "/about" },
      { label: "What to Expect", href: "/what-to-expect" },
      { label: "Statement of Faith", href: "/about/statement-of-faith" },
      { label: "Calendar", href: "/calendar" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Grow",
    links: [
      { label: "Sermons", href: "/resources/sermons" },
      { label: "Resources", href: "/resources" },
      { label: "Pastor's Pen", href: "https://accordingtoorder.substack.com/" },
      { label: "Biblical Counseling", href: "/biblical-counseling" },
      { label: "Shirts and Pens", href: "https://gracelifedecatur.printful.me/" },
    ],
  },
]

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/GraceLifeChurchDecatur/", icon: siFacebook },
  { label: "YouTube", href: "https://www.youtube.com/@gracelifechurchdecatur", icon: siYoutube },
  {
    label: "Apple Podcasts",
    href: "https://podcasts.apple.com/us/podcast/gracelife-church-podcast/id1676514693",
    icon: siApplepodcasts,
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/show/5NAtfGfB9BEs5LCk1tnvd1?si=d46394a47b654587",
    icon: siSpotify,
  },
]

const linkClass = "text-[#F5F3EE]/80 hover:text-[#F5F3EE] transition-colors"

/** Internal paths use the router; everything else opens in a new tab. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  )
}

/** The logo files are a single navy color, so paint them as a mask in cream. */
function CreamLogo({ src, className }: { src: string; className: string }) {
  const mask = `url('${src}') center / contain no-repeat`
  return (
    <span
      className={`block w-full bg-[#F5F3EE] ${className}`}
      style={{ WebkitMask: mask, mask }}
    />
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#2C4061] text-[#F5F3EE]">
      {/* Waves rise out of whatever section sits above the footer */}
      <Waves fill="#2C4061" className="absolute inset-x-0 bottom-full" />
      {/* Faded in from the top so the glow never meets the solid wave in a seam */}
      <Aurora tone="dark" className="[mask-image:linear-gradient(to_bottom,transparent,#000_35%)]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.4fr] gap-x-8 gap-y-12 lg:gap-x-12 text-center lg:text-left">
          {/* Church and counseling logos */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start">
            <Link
              href="/"
              aria-label="GraceLife Church"
              className="block w-64 md:w-72 hover:opacity-85 transition-opacity"
            >
              <CreamLogo src="/Full-Logo-GraceLife.svg" className="aspect-[3643/977]" />
            </Link>
            <Link
              href="/biblical-counseling"
              aria-label="GraceLife Biblical Counseling"
              className="block w-64 md:w-72 mt-8 pt-8 border-t border-[#F5F3EE]/15 hover:opacity-85 transition-opacity"
            >
              <CreamLogo
                src="/counseling/noText-biblical-counseling-logo.svg"
                className="aspect-[15180/3891]"
              />
            </Link>
          </div>

          {/* Site links */}
          {linkColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-xl mb-5">{column.title}</h3>
              <ul className="space-y-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Times and contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xl mb-5">Visit Us</h3>
            <address className="not-italic text-sm text-[#F5F3EE]/80 inline-block text-left space-y-4">
              <div className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="space-y-2">
                  <p>
                    <span className="block font-medium text-[#F5F3EE]">Sunday School</span>
                    9:00 AM
                  </p>
                  <p>
                    <span className="block font-medium text-[#F5F3EE]">Sunday Worship</span>
                    10:00 AM - 11:20 AM
                  </p>
                  <p>
                    <span className="block font-medium text-[#F5F3EE]">Wednesday Bible Study</span>
                    6:00 PM
                  </p>
                </div>
              </div>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex gap-3 ${linkClass}`}
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>
                  1311 19th Ave SE
                  <br />
                  Decatur, AL 35601
                </span>
              </a>
              <a href="tel:12563553790" className={`flex gap-3 ${linkClass}`}>
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                (256) 355-3790
              </a>
              <a href="mailto:gracelifedecatur@gmail.com" className={`flex gap-3 ${linkClass}`}>
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                gracelifedecatur@gmail.com
              </a>
            </address>
          </div>
        </div>

        {/* Tagline, socials, giving */}
        <div className="border-t border-[#F5F3EE]/15 mt-14 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="font-serif text-lg text-[#F5F3EE]/80">Find Grace · Find Truth · Find Life</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`p-2.5 rounded-full hover:bg-[#F5F3EE]/10 ${linkClass}`}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    <path d={social.icon.path} />
                  </svg>
                </a>
              ))}
            </div>
            <a
              href={GIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#F5F3EE] text-[#2C4061] px-7 py-2.5 text-sm font-medium hover:bg-white transition-colors"
            >
              Give
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[#F5F3EE]/60 text-xs tracking-wide">
          © {currentYear} GraceLife Church. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
