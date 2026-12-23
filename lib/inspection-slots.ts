// Shared slot logic for the inspection booking calendar.
// Business hours: every day, 9am-6pm Europe/London wall-clock time.

export const PACKAGE_DURATIONS_MIN = {
  standard: 60,
  premium: 90,
  // The EV battery health check on its own, without an inspection.
  ev: 60,
  // An independent report on a fault after garage work or a dealer sale: diagnostic scan with live data, photos and video.
  mechanical: 90,
} as const

// Slots inside this window are still shown to customers, but must be confirmed by message first.
// The checkout API also enforces this as a backstop so a short-notice slot cannot be paid for directly.
export const MIN_BOOKING_NOTICE_HOURS = 24

export type PackageKey = keyof typeof PACKAGE_DURATIONS_MIN
export const PACKAGE_KEYS = Object.keys(PACKAGE_DURATIONS_MIN) as PackageKey[]

export function isPackageKey(value: unknown): value is PackageKey {
  return PACKAGE_KEYS.includes(value as PackageKey)
}

const BUSINESS_START_HOUR = 9
const BUSINESS_END_HOUR = 18
const LOOKAHEAD_DAYS = 30
// Appointments start on the hour.
const SLOT_INTERVAL_MIN = 60
const LONDON_TZ = "Europe/London"

// One London clock for the whole file. Building a formatter is the slow part of reading a UK time, and this file used
// to build two for every time it checked, for every slot against every blocked day: about 39,000 a calendar load once
// eight days were blocked, which made the booking calendar take four seconds to appear (27 Nov 2026).
const londonClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: LONDON_TZ,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  weekday: "short",
})

// The date and time in the UK at an instant. `month` counts from 0, as Date.UTC does.
function londonClockParts(instant: Date) {
  const values: Record<string, string> = {}
  for (const part of londonClock.formatToParts(instant)) values[part.type] = part.value
  return {
    year: Number(values.year),
    month: Number(values.month) - 1,
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
    weekday: values.weekday,
  }
}

// Sunday appointments are by request. They are shown to customers like any other time, but have to be agreed with
// Henry by message before they can be paid for, the same as a time inside MIN_BOOKING_NOTICE_HOURS. The checkout API
// enforces it too.
export function isSundaySlot(slotStart: string): boolean {
  return londonClockParts(new Date(slotStart)).weekday === "Sun"
}

export interface Slot {
  start: string
  end: string
}

export function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return new Date(aStart).getTime() < new Date(bEnd).getTime() && new Date(bStart).getTime() < new Date(aEnd).getTime()
}

// Henry is one person driving between jobs, so every booking keeps this much time clear after it (and a new booking
// has to end this long before an existing one starts). Starts stay on the hour: with a 90 minute gap, a 10am standard
// inspection (10 to 11) leaves 1pm as the next free start.
export const GAP_BETWEEN_BOOKINGS_MIN = 90

// True when a slot would clash with a booking, counting the travel gap on either side.
export function clashesWithBooking(slotStart: string, slotEnd: string, bookingStart: string, bookingEnd: string): boolean {
  const gap = GAP_BETWEEN_BOOKINGS_MIN * 60000
  return (
    new Date(slotStart).getTime() < new Date(bookingEnd).getTime() + gap &&
    new Date(bookingStart).getTime() < new Date(slotEnd).getTime() + gap
  )
}

// Times Henry has taken out of the diary, in Europe/London wall-clock time. An appointment is only offered (and only
// sold) if it is finished before a blocked stretch starts, or starts after it ends, so the block works like an early
// close or a late start on that day. No travel gap is added around it.
//
// The other inspection sites read this site's free times before they offer one, so a block here takes the same times
// off Epping Car Buyer and Stamford Car Buyer too. To open a time again, delete its line.
const BLOCKED_TIMES: { date: string; from: string; to: string }[] = [
  // Wednesday 23 December is open for 10am and 2pm only (Henry, 22 Dec 2026). 10:00 to 11:30 and 14:00 to 15:30 fit a Premium (90 minutes).
  { date: "2026-12-23", from: "09:00", to: "10:00" },
  { date: "2026-12-23", from: "11:30", to: "14:00" },
  { date: "2026-12-23", from: "15:30", to: "18:00" },
  // Thursday 24 to Thursday 31 December 2026, all day (Henry, 23 Dec 2026: "Out from Christmas Eve ... up until 1 January", then "available from 1 January"). First day back is Friday 1 January.
  { date: "2026-12-24", from: "09:00", to: "18:00" },
  { date: "2026-12-25", from: "09:00", to: "18:00" },
  { date: "2026-12-26", from: "09:00", to: "18:00" },
  { date: "2026-12-27", from: "09:00", to: "18:00" },
  { date: "2026-12-28", from: "09:00", to: "18:00" },
  { date: "2026-12-29", from: "09:00", to: "18:00" },
  { date: "2026-12-30", from: "09:00", to: "18:00" },
  { date: "2026-12-31", from: "09:00", to: "18:00" },
]

// Each block as a start and end instant, worked out the first time it is needed and kept.
let blockedRanges: { start: number; end: number }[] | null = null

function getBlockedRanges() {
  if (!blockedRanges) {
    blockedRanges = BLOCKED_TIMES.map((block) => {
      const [year, month, day] = block.date.split("-").map(Number)
      const [fromHour, fromMinute] = block.from.split(":").map(Number)
      const [toHour, toMinute] = block.to.split(":").map(Number)
      return {
        start: londonWallTimeToUTC(year, month - 1, day, fromHour, fromMinute).getTime(),
        end: londonWallTimeToUTC(year, month - 1, day, toHour, toMinute).getTime(),
      }
    })
  }
  return blockedRanges
}

export function isBlockedSlot(slotStart: string, slotEnd: string): boolean {
  const start = new Date(slotStart).getTime()
  const end = new Date(slotEnd).getTime()
  // The same test as rangesOverlap, on instants.
  return getBlockedRanges().some((block) => start < block.end && block.start < end)
}

// How far UK time is ahead of UTC at an instant, in minutes: 0 in winter, 60 in British Summer Time.
function londonOffsetMinutes(instant: Date): number {
  const { year, month, day, hour, minute } = londonClockParts(instant)
  const wholeMinute = Math.floor(instant.getTime() / 60000) * 60000
  return Math.round((Date.UTC(year, month, day, hour, minute) - wholeMinute) / 60000)
}

function londonWallTimeToUTC(year: number, month: number, day: number, hour: number, minute: number): Date {
  const naiveUTCGuess = new Date(Date.UTC(year, month, day, hour, minute))
  const offset = londonOffsetMinutes(naiveUTCGuess)
  return new Date(naiveUTCGuess.getTime() - offset * 60000)
}

function londonDateParts(instant: Date) {
  const { year, month, day, weekday } = londonClockParts(instant)
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  return { year, month, day, weekday: weekdayMap[weekday] ?? -1 }
}

export function generateAllSlots(packageKey: PackageKey, fromDate: Date = new Date()): Slot[] {
  const durationMin = PACKAGE_DURATIONS_MIN[packageKey]
  const slots: Slot[] = []

  for (let dayOffset = 0; dayOffset < LOOKAHEAD_DAYS; dayOffset++) {
    const probe = new Date(fromDate.getTime() + dayOffset * 24 * 60 * 60 * 1000)
    const { year, month, day } = londonDateParts(probe)
    const closing = londonWallTimeToUTC(year, month, day, BUSINESS_END_HOUR, 0)

    for (let minutesFromStart = 0; ; minutesFromStart += SLOT_INTERVAL_MIN) {
      const slotStart = londonWallTimeToUTC(year, month, day, BUSINESS_START_HOUR, minutesFromStart)
      const slotEnd = new Date(slotStart.getTime() + durationMin * 60000)

      if (slotEnd > closing) break
      if (isBlockedSlot(slotStart.toISOString(), slotEnd.toISOString())) continue
      if (slotStart.getTime() > fromDate.getTime()) {
        slots.push({ start: slotStart.toISOString(), end: slotEnd.toISOString() })
      }
    }
  }

  return slots
}
