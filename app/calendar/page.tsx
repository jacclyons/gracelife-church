import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Aurora } from "@/components/ambient"
import { getUpcomingEvents, REGULAR_GATHERINGS } from "@/lib/church-events"

// Rebuild hourly so past events drop off without a deploy.
export const revalidate = 3600

export const metadata: Metadata = {
  title: { absolute: "Church Calendar and Events | GraceLife, Decatur, AL" },
  description:
    "GraceLife Church calendar — confessional Reformed Baptist congregation in Decatur, AL: Lord's Day worship, Sunday School, mid-week Bible study, and church life.",
  alternates: { canonical: "/calendar" },
}

export default function CalendarPage() {
  const events = getUpcomingEvents()

  return (
    <main className="min-h-screen">
      <Header />
      
      <PageHero title="Calendar" />

      <section className="relative py-20 md:py-28 px-6 bg-[#F5F3EE]">
        <Aurora />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-5xl mx-auto mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl text-[#2C4061] mb-8">Regular Gatherings</h2>
            <ul className="grid gap-5 md:grid-cols-3">
              {REGULAR_GATHERINGS.map((gathering) => (
                <li
                  key={gathering.name}
                  className="bg-white/70 backdrop-blur-sm rounded-3xl p-7 md:p-8 shadow-[0_20px_50px_-30px_rgba(44,64,97,0.35)] border border-white"
                >
                  <h3 className="text-2xl text-[#2C4061] mb-3">{gathering.name}</h3>
                  <p className="text-[#5D5D5D] leading-relaxed">
                    {gathering.day}, {gathering.time}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg text-[#5D5D5D] leading-relaxed">
              We gather at 1311 19th Ave SE, Decatur, AL 35601.
            </p>

            {events.length > 0 && (
              <>
                <h2 className="text-4xl md:text-5xl text-[#2C4061] mt-16 mb-8">Upcoming Events</h2>
                <ul className="grid gap-5 sm:grid-cols-2">
                  {events.map((event) => (
                    <li
                      key={event.start + event.name}
                      className="bg-white/70 backdrop-blur-sm rounded-3xl p-7 md:p-8 shadow-[0_20px_50px_-30px_rgba(44,64,97,0.35)] border border-white"
                    >
                      <h3 className="text-2xl text-[#2C4061] mb-3">{event.name}</h3>
                      <p className="text-[#5D5D5D] leading-relaxed">
                        <time dateTime={event.start}>{event.date}</time>
                        <br />
                        {event.time}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Calendar Embed */}
          <div className="w-full rounded-3xl overflow-hidden bg-white p-2 md:p-4 shadow-[0_30px_60px_-35px_rgba(44,64,97,0.45)]" data-reveal>
            <iframe
              src="https://calendar.google.com/calendar/embed?src=gracelifedecatur%40gmail.com&ctz=America%2FChicago"
              style={{ border: 0 }}
              width="100%"
              height="600"
              frameBorder="0"
              scrolling="no"
              className="w-full h-[600px] md:h-[700px] lg:h-[800px]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

