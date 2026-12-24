/**
 * Upcoming exhibition shown in the welcome popup (src/components/layout/event-popup.tsx).
 * The popup stops appearing by itself once `endsAt` has passed.
 */
export const upcomingEvent = {
  id: "acetech-hyderabad-2027",
  name: "ACETECH",
  edition: "Hyderabad 2027",
  hall: "1",
  stall: "C 11",
  dateLabel: "22 – 24 Jan 2027",
  /** Doors open on the first day (IST). */
  startsAt: "2027-01-22T10:00:00+05:30",
  /** After this moment the popup is no longer shown (IST). */
  endsAt: "2027-01-24T23:59:59+05:30",
  venue: "HITEX Exhibition Center",
  city: "Hyderabad",
  website: "https://acetechexpo.com/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=HITEX+Exhibition+Center+Hyderabad",
  calendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent("M-FORM at ACETECH Hyderabad — Hall 1, Stall C 11") +
    "&dates=20270122/20270125" +
    "&location=" + encodeURIComponent("HITEX Exhibition Center, Hyderabad") +
    "&details=" + encodeURIComponent("Visit M-FORM Aluminium Formwork at Hall 1, Stall C 11. https://mformindia.org"),
} as const;
