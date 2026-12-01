import { SERVICE_AREA } from "@/lib/areas/service-area"

// The parts of the inspections page that differ between this site and the Epping and Stamford Car Buyer sites
// it was copied from. 01992 245660 (Air Landline) takes calls and WhatsApp.
export const SITE = {
  brand: "Pro Vehicle Inspections",
  area: SERVICE_AREA.long,
  serves: SERVICE_AREA.long,
  whatsapp: "https://wa.me/441992245660",
  phoneDisplay: "01992 245660",
  // The business's Google profile, from Henry's own share link (1 December 2026). The button under the reviews
  // opens it, and the business schema names it.
  googleReviews: "https://share.google/KZvjoKoGyXK6tn0PC",
}
