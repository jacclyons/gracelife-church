/** Weekly gatherings and major events, shown as text on the calendar page. */
export const REGULAR_GATHERINGS = [
  { name: "Sunday School", day: "Sundays", time: "9:00 AM" },
  { name: "Sunday Worship", day: "Sundays", time: "10:00 – 11:20 AM" },
  { name: "Bible Study", day: "Wednesdays", time: "6:00 PM" },
] as const

type ChurchEvent = {
  name: string
  /** ISO start and end with the Central offset: -06:00 in winter, -05:00 in summer. */
  start: string
  end: string
}

/** Edit this list to add events. Each one drops off the page after it ends. */
const EVENTS: ChurchEvent[] = [
  {
    name: "Membership Information Class",
    start: "2027-01-10T11:30:00-06:00",
    end: "2027-01-10T14:30:00-06:00",
  },
  {
    name: "Sunday School Kickoff Breakfast",
    start: "2027-01-24T09:00:00-06:00",
    end: "2027-01-24T09:45:00-06:00",
  },
  {
    name: "Weekly Sunday School Resumes",
    start: "2027-01-31T09:00:00-06:00",
    end: "2027-01-31T09:45:00-06:00",
  },
  {
    name: "Member Meeting",
    start: "2027-01-31T11:45:00-06:00",
    end: "2027-01-31T12:45:00-06:00",
  },
]

const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
})
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "numeric",
  minute: "2-digit",
})

export function getUpcomingEvents(now = new Date()) {
  return EVENTS.filter((event) => new Date(event.end) > now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .map((event) => ({
      ...event,
      date: dateFormat.format(new Date(event.start)),
      time: `${timeFormat.format(new Date(event.start))} – ${timeFormat.format(new Date(event.end))}`,
    }))
}
